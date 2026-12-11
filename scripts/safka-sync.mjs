#!/usr/bin/env node
/* ------------------------------------------------------------
   safka-sync.mjs — مزامنة كتالوج صفقة مع المتجر

   بينشر المنتجات اللي في data/safka.picks.json بس (اختيار صاحب المتجر)،
   بيسحبها من الـAPI العام بتاع صفقة، ويكتب data/products.json
   و data/products.embed.js.

   التشغيل:
     node scripts/safka-sync.mjs --list                 # قائمة العروض للاختيار
     node scripts/safka-sync.mjs --dry-run              # تقرير بدون كتابة
     node scripts/safka-sync.mjs                        # نشر فعلي
     node scripts/safka-sync.mjs --self-test            # فحص السكربت نفسه

   آمن للتشغيل التلقائي:
   - مفتاح من SAFKA_API_KEY (ما بيتكتبش في أي ملف ولا في اللوج).
   - فشل السحب أو مفيش منتجات مختارة = مفيش أي تعديل على الموقع.
   - الكتابة على ملف مؤقت وبعدين استبدال، فمفيش ملف نصه.
   - لو الناتج زي الملف الموجود، ما بيكتبش حاجة أصلاً.

   أكواد الخروج: 0 تمام (بما فيها "مفيش تغيير") · 2 المفتاح مرفوض أو
   الواجهة مقفولة · 3 مفيش منتجات مختارة · 1 خطأ تاني.
   ------------------------------------------------------------ */
import { readFile, writeFile, rename } from "node:fs/promises";

const API_BASE = process.env.SAFKA_API_BASE || "https://api.safka-eg.com";
const API_KEY = process.env.SAFKA_API_KEY || "";
const PAGE_SIZE = 50;
const MAX_PAGES = 40;
const REQ_TIMEOUT_MS = 30000;
const RETRIES = 3;

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const LIST = args.includes("--list");
const SELF_TEST = args.includes("--self-test");
const fixtureIdx = args.indexOf("--fixture");
const FIXTURE = fixtureIdx >= 0 ? args[fixtureIdx + 1] : null;

const PATHS = {
  products: new URL("../data/products.json", import.meta.url),
  config: new URL("../data/safka.config.json", import.meta.url),
  picks: new URL("../data/safka.picks.json", import.meta.url),
  embed: new URL("../data/products.embed.js", import.meta.url),
};

const CATS = ["audio", "power", "watches", "accessories"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
class Fatal extends Error {}

/* ---------- تطبيع النص ---------- */
const AR_MAP = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ة": "ه", "ى": "ي", "ؤ": "و", "ئ": "ي", "ـ": "" };
function norm(s) {
  return String(s || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱةىؤئـ]/g, (c) => AR_MAP[c] || c)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}
/* الكلمة الإنجليزي لازم تكون لوحدها (led ما تتلقطش جوه AMOLED)،
   والكلمة العربي بتتلقط كجزء من الكلمة لأن الصيغ بتتغير. */
function wordHit(hay, word) {
  const n = norm(word);
  if (!n) return false;
  if (/^[a-z0-9 .+-]+$/.test(n)) {
    const esc = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^|[^a-z0-9])" + esc + "([^a-z0-9]|$)").test(hay);
  }
  return hay.indexOf(n) !== -1;
}
const hasAny = (hay, words) => (words || []).some((w) => wordHit(hay, w));

/* ---------- أدوات ---------- */
function roundPrice(v, step) {
  const s = Number(step) || 1;
  return Math.ceil((Number(v) || 0) / s) * s;
}
function cleanText(s) {
  return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
/* أي كلام داخلي لصفقة (عمولة / سعر مقترح) بيتشال قبل ما يظهر للعميل */
function publicDescription(p) {
  return cleanText(p.description)
    .split(/(?<=[.!؟])\s+/)
    .filter((ln) => !/عمولتك|سعر البيع المقترح|العموله/.test(ln))
    .join(" ")
    .slice(0, 700);
}
function taglineFrom(desc, name) {
  const first = (desc || "").split(/(?<=[.!؟])\s+/)[0] || "";
  const t = first.length > 8 ? first : name;
  return t.length > 80 ? t.slice(0, 78).trim() + "…" : t;
}

/* ---------- التصنيف ---------- */
function pickCategory(p, cfg) {
  const nameHay = norm([p.name, (p.properties || []).map((x) => x.key).join(" ")].join(" "));
  const fullHay = norm([p.name, p.description, (p.properties || []).map((x) => x.key).join(" ")].join(" "));
  for (const cat of CATS) if (hasAny(nameHay, cfg.categories[cat])) return cat;
  for (const cat of CATS) if (hasAny(fullHay, cfg.categories[cat])) return cat;
  return null;
}

/* ---------- تحويل منتج صفقة لشكل المتجر ---------- */
function mapProduct(p, cfg, category) {
  const images = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
  const base = Number(p.sale_price) || 0;
  if (!images.length || !base) return null;
  const price = roundPrice(base + (Number(cfg.markup) || 0), cfg.round_to);
  const desc = publicDescription(p);
  const specs = (p.properties || []).map((v) => {
    let value = cleanText(v.key);
    if (Number(v.sale_price) && Number(v.sale_price) !== base) {
      value += " — " + roundPrice(Number(v.sale_price) + (Number(cfg.markup) || 0), cfg.round_to) + " ج.م";
    }
    if (v.is_available === false) value += " (غير متوفر حالياً)";
    return { label: "الخيار", value };
  }).filter((v) => v.value);

  return {
    id: "sk-" + String(p._id || p.barcode),
    sku: String(p.barcode || ""),
    source: "safka",
    name: cleanText(p.name),
    category,
    price,
    image: images[0],
    gallery: images.slice(0, 4),
    tagline: taglineFrom(desc, cleanText(p.name)),
    description: desc,
    specs: specs.slice(0, 4),
  };
}

/* ---------- السحب من صفقة ---------- */
async function fetchPage(page) {
  const url = `${API_BASE}/api/v1/public/products?page=${page}&size=${PAGE_SIZE}`;
  let lastErr;
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "api-safka-key": API_KEY, Accept: "application/json" },
        signal: AbortSignal.timeout(REQ_TIMEOUT_MS),
      });
      if (res.status === 401 || res.status === 403) {
        const body = await res.text().catch(() => "");
        throw new Fatal(`المفتاح مرفوض أو الواجهة العامة مقفولة على الحساب (${res.status}). ${body.slice(0, 200)}`);
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !Array.isArray(json.data)) throw new Error("رد غير متوقع من الواجهة");
      return json;
    } catch (e) {
      if (e instanceof Fatal) throw e;
      lastErr = e;
      if (attempt < RETRIES) await sleep(1500 * attempt);
    }
  }
  throw lastErr;
}

async function fetchAll() {
  if (FIXTURE) {
    const raw = JSON.parse(await readFile(FIXTURE, "utf8"));
    return Array.isArray(raw) ? raw : raw.data || [];
  }
  if (!API_KEY) throw new Fatal("SAFKA_API_KEY مش موجود في البيئة");
  const all = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const json = await fetchPage(page);
    all.push(...json.data);
    const pages = Number(json.pages) || 0;
    if (!json.data.length || page >= pages) break;
    await sleep(300);
  }
  return all;
}

/* ---------- الاختيار ---------- */
function buildPicksIndex(picks) {
  const idx = new Map();
  for (const p of picks || []) {
    if (p.id) idx.set(String(p.id), p);
    if (p.barcode) idx.set(String(p.barcode), p);
  }
  return idx;
}

function buildSelection(rows, cfg, picks) {
  const mode = cfg.selection_mode || "curated";
  const pickIdx = buildPicksIndex(picks);
  const out = { picked: [], blocked: [], warnings: [], unmapped: [], notPicked: [], missing: [], perCat: {}, mode };
  const seen = new Set();
  const usedPicks = new Set();
  const forceExc = (cfg.force_exclude || []).map(String);

  for (const p of rows) {
    const key = String(p._id || p.barcode || "");
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const barcode = String(p.barcode || "");
    const pick = pickIdx.get(key) || (barcode ? pickIdx.get(barcode) : null);
    if (pick) { usedPicks.add(String(pick.id || "")); usedPicks.add(String(pick.barcode || "")); }
    if (pick && pick.hidden === true) continue;
    if (forceExc.includes(key) || forceExc.includes(barcode)) { out.blocked.push(p); continue; }

    const autoCat = pickCategory(p, cfg);
    const offIdentity = hasAny(norm([p.name, p.description].join(" ")), cfg.blocked_words);
    if (!pick && offIdentity) { out.blocked.push(p); continue; }
    if (pick && offIdentity) out.warnings.push(p);

    if (mode === "curated" && !pick) {
      (autoCat ? out.notPicked : out.unmapped).push(p);
      continue;
    }
    if (!autoCat && !pick) { out.unmapped.push(p); continue; }

    const price = Number(p.sale_price) || 0;
    if (price < (cfg.min_price || 0) || price > (cfg.max_price || Infinity)) { out.blocked.push(p); continue; }

    const category = (pick && cfg.categories[pick.category] ? pick.category : null) || autoCat || "accessories";
    out.perCat[category] = out.perCat[category] || 0;
    if (out.perCat[category] >= (cfg.max_per_category || 24)) continue;

    const mapped = mapProduct(p, cfg, category);
    if (!mapped) continue;
    if (pick && Number(pick.price) > 0) mapped.price = Number(pick.price);
    out.perCat[category]++;
    out.picked.push(mapped);
  }

  for (const p of picks || []) {
    const id = String(p.id || p.barcode || "");
    if (id && !usedPicks.has(id)) out.missing.push(p);
  }
  return out;
}

/* ---------- التقارير ---------- */
function report(rows, sel) {
  const lines = [];
  lines.push(`منتجات صفقة اللي وصلت: ${rows.length}  |  الوضع: ${sel.mode === "curated" ? "قائمة مختارة" : "كل المطابق"}`);
  lines.push(`هيتنشر: ${sel.picked.length}  |  مختارة ومش موجودة في الكتالوج: ${sel.missing.length}  |  مرفوض: ${sel.blocked.length}`);
  if (sel.mode === "curated") lines.push(`على هوية المتجر بس مش مختار: ${sel.notPicked.length}  |  مش إلكترونيات: ${sel.unmapped.length}`);
  if (sel.picked.length) {
    lines.push("هيتنشر:");
    sel.picked.forEach((p) => lines.push(`  - [${p.category}] ${p.name} — ${p.price} ج.م`));
  }
  if (sel.warnings.length) {
    lines.push("⚠️ مختار مع إنه مش على هوية المتجر (اتنشر لأنك اخترته بنفسك):");
    sel.warnings.forEach((p) => lines.push(`  - ${cleanText(p.name)}`));
  }
  if (sel.missing.length) {
    lines.push("مختار في القائمة بس مش لاقيه في كتالوج صفقة:");
    sel.missing.forEach((p) => lines.push(`  - ${p.id || p.barcode}`));
  }
  return lines.join("\n");
}

function catalogueListing(rows, cfg, picks) {
  const pickIdx = buildPicksIndex(picks);
  const out = [];
  for (const p of rows) {
    const cat = pickCategory(p, cfg);
    if (!cat) continue;
    if (hasAny(norm([p.name, p.description].join(" ")), cfg.blocked_words)) continue;
    const key = String(p._id || "");
    out.push({
      cat,
      chosen: pickIdx.has(key) || (p.barcode && pickIdx.has(String(p.barcode))),
      name: cleanText(p.name),
      price: Number(p.sale_price) || 0,
      id: key,
      barcode: String(p.barcode || ""),
    });
  }
  out.sort((a, b) => a.cat.localeCompare(b.cat) || a.price - b.price);
  return out;
}

function printCatalogue(list) {
  const byCat = {};
  list.forEach((x) => { (byCat[x.cat] = byCat[x.cat] || []).push(x); });
  const lines = [];
  for (const cat of CATS) {
    const rows = byCat[cat] || [];
    lines.push(`\n## ${cat} (${rows.length})`);
    rows.forEach((x) => lines.push(`${x.chosen ? "[✓]" : "[ ]"} ${x.name} — ${x.price} ج.م — ${x.id}${x.barcode ? " / " + x.barcode : ""}`));
  }
  return lines.join("\n");
}

/* ---------- كتابة آمنة ---------- */
async function writeAtomic(path, content) {
  const tmp = new URL(path.href + ".tmp");
  await writeFile(tmp, content, "utf8");
  await rename(tmp, path);
}

/* ---------- فحص السكربت ---------- */
async function selfTest() {
  const cfg = {
    selection_mode: "curated", max_per_category: 24, round_to: 5, markup: 0,
    min_price: 50, max_price: 100000,
    categories: { audio: ["سماعه"], power: ["شاحن"], watches: ["ساعه"], accessories: ["كيبورد"] },
    blocked_words: ["لعبه", "كريم"],
  };
  const rows = [
    { _id: "a1", name: "سماعة بلوتوث", barcode: "B1", sale_price: 450, image: "https://x/1.webp",
      description: "سماعة لاسلكية. عمولتك 120", properties: [{ key: "أسود", value: 300, sale_price: 450 }] },
    { _id: "a2", name: "لعبة أطفال", barcode: "B2", sale_price: 180, image: "https://x/2.webp", description: "لعبة" },
    { _id: "a3", name: "شاحن سريع", barcode: "B3", sale_price: 220, image: "https://x/3.webp", description: "شاحن" },
    { _id: "a4", name: "كريم بشرة", barcode: "B4", sale_price: 90, image: "https://x/4.webp", description: "كريم" },
  ];
  const picks = [{ id: "a1" }, { barcode: "B2", category: "accessories" }, { id: "zzz" }];
  const sel = buildSelection(rows, cfg, picks);
  const problems = [];
  if (sel.picked.length !== 2) problems.push(`المفروض ينشر 2، نشر ${sel.picked.length}`);
  if (!sel.picked.some((p) => p.id === "sk-a1")) problems.push("المنتج المختار a1 مش موجود");
  if (sel.picked.some((p) => p.id === "sk-a3")) problems.push("منتج مش مختار اتسحب");
  if (sel.picked.some((p) => p.id === "sk-a4")) problems.push("منتج مرفوض بالكلمات اتسحب");
  if (!sel.warnings.length) problems.push("مفيش تحذير على المنتج المختار بره الهوية");
  if (!sel.missing.some((m) => m.id === "zzz")) problems.push("المختار الغائب مش متبلّغ عنه");
  const text = JSON.stringify(sel.picked);
  if (/عمولتك|سعر البيع المقترح/.test(text)) problems.push("كلام العمولة اتسرّب");
  if (/"value":\s*300/.test(text)) problems.push("تكلفة صفقة اتسرّبت");

  const empty = buildSelection(rows, cfg, []);
  if (empty.picked.length) problems.push("قائمة فاضية نشرت منتجات");

  if (problems.length) {
    console.log("فشل الفحص:\n - " + problems.join("\n - "));
    return 1;
  }
  console.log("الفحص تمام: الاختيار، المنع، التحذيرات، ومنع تسريب العمولة والتكلفة كلهم شغالين.");
  return 0;
}

/* ---------- التشغيل ---------- */
async function main() {
  if (SELF_TEST) return selfTest();

  const cfg = JSON.parse(await readFile(PATHS.config, "utf8"));
  if (cfg.enabled === false) { console.log("المزامنة متوقفة من data/safka.config.json"); return 0; }

  const picks = (JSON.parse(await readFile(PATHS.picks, "utf8")).products) || [];
  const rows = await fetchAll();

  if (LIST) {
    console.log(printCatalogue(catalogueListing(rows, cfg, picks)));
    console.log(`\n--list: ${rows.length} منتج في كتالوج صفقة، مفيش أي ملف اتكتب.`);
    return 0;
  }

  const sel = buildSelection(rows, cfg, picks);
  console.log(report(rows, sel));

  if (DRY) { console.log("\n--dry-run: مفيش أي ملف اتكتب."); return 0; }
  if (!sel.picked.length) {
    console.log("\nمفيش منتجات مختارة موجودة في الكتالوج — مفيش أي تعديل على الموقع.");
    return 3;
  }

  const data = JSON.parse(await readFile(PATHS.products, "utf8"));
  const manual = (data.products || []).filter((p) => p && p.manual === true);
  const nextProducts = sel.picked.concat(manual);
  const same = JSON.stringify(data.products || []) === JSON.stringify(nextProducts);
  if (same) {
    console.log("\nمفيش أي تغيير في الكتالوج — مفيش كتابة.");
    return 0;
  }
  data.products = nextProducts;
  data._notes = data._notes || {};
  data._notes.safka_sync = "قسم products بيتجدد من كتالوج صفقة (scripts/safka-sync.mjs) للمنتجات اللي في data/safka.picks.json. أي منتج فيه manual: true مش بيتلمس.";
  data._notes.last_sync = new Date().toISOString();
  const productsJson = JSON.stringify(data, null, 2) + "\n";

  const banner =
    "/* ملف مولّد تلقائيًا من data/products.json — متعدّلوش بإيدك.\n" +
    "   لتحديثه: node build/embed.mjs\n" +
    "   وظيفته الوحيدة إن الصفحات تشتغل لما تفتحها من الديسك بدون سيرفر. */\n";
  await writeAtomic(PATHS.products, productsJson);
  await writeAtomic(PATHS.embed, banner + "window.__SHOP_DATA__ = " + JSON.stringify(data, null, 2) + ";\n");
  console.log(`\nاتكتب: ${sel.picked.length} منتج في data/products.json و data/products.embed.js`);
  return 0;
}

main()
  .then((code) => { process.exitCode = code || 0; })
  .catch((e) => {
    console.error("فشل: " + e.message);
    process.exitCode = e instanceof Fatal ? 2 : 1;
  });
