#!/usr/bin/env node
/* ------------------------------------------------------------
   safka-sync.mjs
   يسحب منتجات صفقة من الـAPI العام بتاعهم، يختار اللي على هوية
   المتجر (صوتيات / شواحن وإضاءة / ساعات / إكسسوارات)، ويكتب
   data/products.json + data/products.embed.js.

   التشغيل:
     SAFKA_API_KEY=... node scripts/safka-sync.mjs            # كتابة فعلية
     SAFKA_API_KEY=... node scripts/safka-sync.mjs --dry-run  # تقرير بس
     node scripts/safka-sync.mjs --fixture /tmp/fixture.json  # اختبار بدون مفتاح

   ما بيكتبش أي ملف لو السحب فشل أو النتيجة فاضية.
   ------------------------------------------------------------ */
import { readFile, writeFile } from "node:fs/promises";

const API_BASE = process.env.SAFKA_API_BASE || "https://api.safka-eg.com";
const API_KEY = process.env.SAFKA_API_KEY || "";
const PAGE_SIZE = 50;
const MAX_PAGES = 40;

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const LIST = args.includes("--list");
const fixtureIdx = args.indexOf("--fixture");
const FIXTURE = fixtureIdx >= 0 ? args[fixtureIdx + 1] : null;

const PATHS = {
  products: new URL("../data/products.json", import.meta.url),
  config: new URL("../data/safka.config.json", import.meta.url),
  picks: new URL("../data/safka.picks.json", import.meta.url),
  embed: new URL("../data/products.embed.js", import.meta.url),
};

const AR_MAP = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ة": "ه", "ى": "ي", "ؤ": "و", "ئ": "ي", "ـ": "" };
function norm(s) {
  return String(s || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱةىؤئـ]/g, (c) => AR_MAP[c] || c)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}
/* كلمة إنجليزي لازم تكون لوحدها (عشان led ما تتلقطش جوه AMOLED)،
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
const hasAny = (hay, words) => words.some((w) => wordHit(hay, w));

function roundPrice(v, step) {
  const s = Number(step) || 1;
  const n = Number(v) || 0;
  return Math.ceil(n / s) * s;
}

function cleanText(s) {
  return String(s || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* أي سطر فيه كلام داخلي لصفقة (العمولة / سعر مقترح) بيتشال قبل ما يظهر للعميل */
function publicDescription(p) {
  const raw = cleanText(p.description);
  const lines = raw
    .split(/(?<=[.!؟])\s+/)
    .filter((ln) => !/عمولتك|سعر البيع المقترح|العموله/.test(ln));
  return lines.join(" ").slice(0, 700);
}

function taglineFrom(desc, name) {
  const first = (desc || "").split(/(?<=[.!؟])\s+/)[0] || "";
  const t = first.length > 8 ? first : name;
  return t.length > 80 ? t.slice(0, 78).trim() + "…" : t;
}

const CATS = ["audio", "power", "watches", "accessories"];
function pickCategory(p, cfg) {
  const nameHay = norm([p.name, (p.properties || []).map((x) => x.key).join(" ")].join(" "));
  const fullHay = norm([p.name, p.description, (p.properties || []).map((x) => x.key).join(" ")].join(" "));
  for (const cat of CATS) if (hasAny(nameHay, cfg.categories[cat] || [])) return cat;
  for (const cat of CATS) if (hasAny(fullHay, cfg.categories[cat] || [])) return cat;
  return null;
}

function mapProduct(p, cfg, category) {
  const images = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
  if (!images.length) return null;
  const base = Number(p.sale_price) || 0;
  if (!base) return null;
  const price = roundPrice(base + (Number(cfg.markup) || 0), cfg.round_to);

  const desc = publicDescription(p);
  const variants = (p.properties || []).map((v) => {
    const item = { label: "الخيار", value: cleanText(v.key) };
    if (Number(v.sale_price) && Number(v.sale_price) !== base) {
      item.value = cleanText(v.key) + " — " + roundPrice(Number(v.sale_price) + (Number(cfg.markup) || 0), cfg.round_to) + " ج.م";
    }
    if (v.is_available === false) item.value += " (غير متوفر حالياً)";
    return item;
  }).filter((v) => v.value);

  return {
    id: "sk-" + String(p._id || p.barcode || Math.random().toString(36).slice(2)),
    sku: String(p.barcode || ""),
    source: "safka",
    name: cleanText(p.name),
    category,
    price,
    image: images[0],
    gallery: images.slice(0, 4),
    tagline: taglineFrom(desc, cleanText(p.name)),
    description: desc,
    specs: variants.slice(0, 4),
  };
}

async function fetchAll() {
  if (FIXTURE) {
    const raw = JSON.parse(await readFile(FIXTURE, "utf8"));
    return Array.isArray(raw) ? raw : raw.data || [];
  }
  if (!API_KEY) throw new Error("SAFKA_API_KEY مش موجود");
  const all = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = `${API_BASE}/api/v1/public/products?page=${page}&size=${PAGE_SIZE}`;
    const res = await fetch(url, { headers: { "api-safka-key": API_KEY, Accept: "application/json" } });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Safka API ${res.status}: ${body.slice(0, 300)}`);
    }
    const json = await res.json();
    const rows = Array.isArray(json.data) ? json.data : [];
    all.push(...rows);
    const pages = Number(json.pages) || 0;
    if (!rows.length || page >= pages) break;
  }
  return all;
}

/* الاختيار بقى بقائمة يختارها صاحب المتجر (data/safka.picks.json).
   الفلتر بالكلمات شغال كضمانة: بيمنع أي حاجة مش إلكترونيات تتسحب حتى لو
   اتكتبت بالغلط في القائمة، وبيبني قائمة العروض اللي بيتختار منها. */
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
  const blocked = [];
  const warnings = [];
  const unmapped = [];
  const notPicked = [];
  const picked = [];
  const missing = [];
  const perCat = {};
  const seen = new Set();
  const forceExc = (cfg.force_exclude || []).map(String);
  const usedPicks = new Set();

  for (const p of rows) {
    const key = String(p._id || p.barcode || "");
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const barcode = String(p.barcode || "");
    const pick = pickIdx.get(key) || (barcode ? pickIdx.get(barcode) : null);
    if (pick) { usedPicks.add(String(pick.id || "")); usedPicks.add(String(pick.barcode || "")); }
    if (pick && pick.hidden === true) continue;
    if (forceExc.includes(key) || forceExc.includes(barcode)) { blocked.push(p); continue; }

    const autoCat = pickCategory(p, cfg);
    const hay = norm([p.name, p.description].join(" "));
    const offIdentity = hasAny(hay, cfg.blocked_words || []);
    if (!pick && offIdentity) { blocked.push(p); continue; }
    if (pick && offIdentity) warnings.push(p);

    if (mode === "curated" && !pick) {
      if (autoCat) notPicked.push(p); else unmapped.push(p);
      continue;
    }
    if (!autoCat && !pick) { unmapped.push(p); continue; }

    const price = Number(p.sale_price) || 0;
    if (price < (cfg.min_price || 0) || price > (cfg.max_price || Infinity)) { blocked.push(p); continue; }

    const category = (pick && cfg.categories[pick.category] ? pick.category : null) || autoCat || "accessories";
    perCat[category] = perCat[category] || 0;
    if (perCat[category] >= (cfg.max_per_category || 24)) continue;

    const mapped = mapProduct(p, cfg, category);
    if (!mapped) continue;
    if (pick && Number(pick.price) > 0) mapped.price = Number(pick.price);
    perCat[category]++;
    picked.push(mapped);
  }

  for (const p of picks || []) {
    const id = String(p.id || p.barcode || "");
    if (id && !usedPicks.has(id)) missing.push(p);
  }
  return { picked, blocked, warnings, unmapped, notPicked, missing, perCat, mode };
}

function report(rows, sel, cfg) {
  const lines = [];
  lines.push(`منتجات صفقة اللي وصلت: ${rows.length}  |  الوضع: ${sel.mode === "curated" ? "قائمة مختارة" : "كل المطابق"}`);
  lines.push(`هيتنشر: ${sel.picked.length}  |  مختارة ومش موجودة في الكتالوج: ${sel.missing.length}  |  مرفوض: ${sel.blocked.length}`);
  if (sel.mode === "curated") {
    lines.push(`على هوية المتجر بس مش مختار: ${sel.notPicked.length}  |  مش إلكترونيات: ${sel.unmapped.length}`);
  }
  if (sel.picked.length) {
    lines.push("هيتنشر:");
    sel.picked.forEach((p) => lines.push(`  - [${p.category}] ${p.name} — ${p.price} ج.م`));
  }
  if (sel.warnings && sel.warnings.length) {
    lines.push("⚠️ مختار مع إنه مش على هوية المتجر (اتنشر لأنك اخترته بنفسك):");
    sel.warnings.forEach((p) => lines.push(`  - ${cleanText(p.name)}`));
  }
  if (sel.missing.length) {
    lines.push("مختار في القائمة بس مش لاقيه في كتالوج صفقة (شاله أو غيّر الكود):");
    sel.missing.forEach((p) => lines.push(`  - ${p.id || p.barcode}`));
  }
  return lines.join("\n");
}

/* قائمة العروض: كل اللي على هوية المتجر مع الكود والسعر، عشان يختار منها */
function catalogueListing(rows, cfg, picks) {
  const pickIdx = buildPicksIndex(picks);
  const out = [];
  for (const p of rows) {
    const cat = pickCategory(p, cfg);
    if (!cat) continue;
    if (hasAny(norm([p.name, p.description].join(" ")), cfg.blocked_words || [])) continue;
    const key = String(p._id || "");
    const chosen = pickIdx.has(key) || (p.barcode && pickIdx.has(String(p.barcode)));
    out.push({ cat, chosen, name: cleanText(p.name), price: Number(p.sale_price) || 0, id: key, barcode: String(p.barcode || "") });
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

async function main() {
  const cfg = JSON.parse(await readFile(PATHS.config, "utf8"));
  if (cfg.enabled === false) { console.log("المزامنة متوقفة من data/safka.config.json"); return; }

  const picks = (JSON.parse(await readFile(PATHS.picks, "utf8")).products) || [];

  const rows = await fetchAll();

  if (LIST) {
    console.log(printCatalogue(catalogueListing(rows, cfg, picks)));
    console.log(`\n--list: ${rows.length} منتج في كتالوج صفقة، مفيش أي ملف اتكتب.`);
    return;
  }

  const sel = buildSelection(rows, cfg, picks);
  console.log(report(rows, sel, cfg));

  if (DRY) { console.log("\n--dry-run: مفيش أي ملف اتكتب."); return; }
  if (!sel.picked.length) {
    console.log("\nمفيش منتجات مختارة موجودة في الكتالوج — مفيش أي تعديل على الموقع.");
    return;
  }

  const data = JSON.parse(await readFile(PATHS.products, "utf8"));
  const manual = (data.products || []).filter((p) => p && p.manual === true);
  data.products = sel.picked.concat(manual);
  data._notes = data._notes || {};
  data._notes.safka_sync = "قسم products بيتجدد تلقائياً من كتالوج صفقة (scripts/safka-sync.mjs). أي منتج عايزه يفضل ثابت حط فيه manual: true.";
  data._notes.last_sync = new Date().toISOString();

  await writeFile(PATHS.products, JSON.stringify(data, null, 2) + "\n", "utf8");
  const banner =
    "/* ملف مولّد تلقائيًا من data/products.json — متعدّلوش بإيدك.\n" +
    "   لتحديثه: node build/embed.mjs\n" +
    "   وظيفته الوحيدة إن الصفحات تشتغل لما تفتحها من الديسك بدون سيرفر. */\n";
  await writeFile(PATHS.embed, banner + "window.__SHOP_DATA__ = " + JSON.stringify(data, null, 2) + ";\n", "utf8");
  console.log(`\nاتكتب: ${sel.picked.length} منتج في data/products.json و data/products.embed.js`);
}

main().catch((e) => { console.error("فشل: " + e.message); process.exit(1); });
