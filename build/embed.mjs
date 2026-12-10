/* ------------------------------------------------------------
   بيولّد data/products.embed.js من data/products.json
   السبب: لو فتحت الصفحات بالدبل كليك (file://) المتصفح بيمنع
   قراءة ملفات JSON، فالنسخة دي بتخلّي الموقع يشتغل أوفلاين.
   بعد أي تعديل في products.json شغّل:  node build/embed.mjs
   (مش محتاج تشغّله لو الموقع مرفوع على استضافة.)
   ------------------------------------------------------------ */
import { readFile, writeFile } from "node:fs/promises";

const src = new URL("../data/products.json", import.meta.url);
const dest = new URL("../data/products.embed.js", import.meta.url);

const data = JSON.parse(await readFile(src, "utf8"));

const banner =
  "/* ملف مولّد تلقائيًا من data/products.json — متعدّلوش بإيدك.\n" +
  "   لتحديثه: node build/embed.mjs\n" +
  "   وظيفته الوحيدة إن الصفحات تشتغل لما تفتحها من الديسك بدون سيرفر. */\n";

await writeFile(dest, banner + "window.__SHOP_DATA__ = " + JSON.stringify(data, null, 2) + ";\n", "utf8");
console.log("wrote data/products.embed.js");
