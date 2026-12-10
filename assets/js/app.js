/* ============================================================
   KM Store — سكربت المتجر
   بيقرأ data/products.json ويرسم الصفحات. مفيش أي منتج متكتوب هنا.
   ============================================================ */
(function () {
  "use strict";

  var DATA = null;
  var page = document.body.getAttribute("data-page") || "home";
  var query = new URLSearchParams(location.search);
  var WA_PATH = "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15h-.01c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.22.84.86-3.14-.2-.32a8.19 8.19 0 0 1-1.26-4.35c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.21 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.17-.48-.29z";
  var ICON = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + WA_PATH + '"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h10v9H3zM13 10h4l4 3.5V16h-8z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 10v4M18 10v4"/></svg>',
    ret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/></svg>'
  };

  /* ---------- أدوات ---------- */
  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function fmt(n) {
    try { return new Intl.NumberFormat("ar-EG-u-nu-latn", { maximumFractionDigits: 0 }).format(n); }
    catch (e) { return String(n); }
  }
  function money(v) { return fmt(Number(v) || 0) + " " + (DATA.shop.currency_label || ""); }
  function discount(p) {
    if (!p.old_price || p.old_price <= p.price) return 0;
    return Math.round((1 - p.price / p.old_price) * 100);
  }
  function countLabel(n) {
    var f = { zero: "مفيش منتجات", one: "منتج واحد", two: "منتجان", few: n + " منتجات", many: n + " منتج", other: n + " منتج" };
    try { return f[new Intl.PluralRules("ar").select(n)] || n + " منتج"; } catch (e) { return n + " منتج"; }
  }
  function byId(id) { for (var i = 0; i < DATA.products.length; i++) if (DATA.products[i].id === id) return DATA.products[i]; return null; }
  function catName(id) { for (var i = 0; i < DATA.categories.length; i++) if (DATA.categories[i].id === id) return DATA.categories[i].name; return ""; }
  function waLink(p) {
    var n = String(DATA.shop.whatsapp_number || "").replace(/\D/g, "");
    var t = "مرحبًا، عايز أطلب: " + p.name + " — " + money(p.price);
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(t);
  }
  function payLink(p) { return (p && p.payment_link) || (DATA.shop.payment && DATA.shop.payment.paymob_link) || ""; }
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
  }
  function matches(p, q) {
    if (!q) return true;
    var hay = norm(p.name + " " + (p.tagline || "") + " " + (p.description || "") + " " + catName(p.category));
    return norm(q).split(" ").every(function (w) { return hay.indexOf(w) !== -1; });
  }
  function trustIcon(name) { return ICON[name] || ICON.truck; }
  function trustHTML() {
    return (DATA.shop.trust || []).map(function (t) {
      return '<div class="trust-item">' + trustIcon(t.icon) + "<div><b>" + esc(t.title) + "</b><span>" + esc(t.text) + "</span></div></div>";
    }).join("");
  }

  /* ---------- كروت ---------- */
  function ratingHTML(p) {
    if (!p.rating) return "";
    return '<div class="rating">' + ICON.star + "<b>" + Number(p.rating).toFixed(1) + "</b>" +
      (p.reviews ? "<span>(" + fmt(p.reviews) + ")</span>" : "") + "</div>";
  }
  function priceHTML(p, small) {
    var d = discount(p);
    return '<div class="price"><span class="price-now">' + fmt(p.price) + ' <span class="price-cur">' + esc(DATA.shop.currency_label) + "</span></span>" +
      (d ? '<span class="price-old">' + fmt(p.old_price) + "</span>" : "") + "</div>";
  }
  function cardHTML(p) {
    var d = discount(p);
    var badge = d ? '<span class="badge">خصم <span dir="ltr">' + d + "%</span></span>"
      : (p.badge ? '<span class="badge badge--ink">' + esc(p.badge) + "</span>" : "");
    return '<a class="card" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="card-media">' + badge +
        '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" width="400" height="400">' +
      "</div>" +
      '<div class="card-body">' +
        '<div class="card-name">' + esc(p.name) + "</div>" +
        ratingHTML(p) + priceHTML(p) +
      "</div></a>";
  }
  function gridHTML(list) { return list.map(cardHTML).join(""); }

  /* ---------- الهيدر والفوتر ---------- */
  function chrome() {
    var s = DATA.shop;
    document.querySelectorAll("[data-logo]").forEach(function (el) {
      el.innerHTML = '<img class="logo-img logo-img-light" src="assets/img/logo-mark.svg" alt="" width="44" height="28">' +
        '<img class="logo-img logo-img-dark" src="assets/img/logo-mark-white.svg" alt="" width="44" height="28">' +
        '<span class="logo-name">' + esc(s.name) + "</span>";
    });
    document.querySelectorAll("[data-announce]").forEach(function (el) { el.textContent = s.announcement || ""; });
    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      el.href = "https://wa.me/" + String(s.whatsapp_number || "").replace(/\D/g, "");
    });
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll("[data-trust]").forEach(function (el) { el.innerHTML = trustHTML(); });
    document.querySelectorAll("[data-foot-cats]").forEach(function (el) {
      el.innerHTML = DATA.categories.map(function (c) {
        return '<li><a href="category.html?cat=' + encodeURIComponent(c.id) + '">' + esc(c.name) + "</a></li>";
      }).join("") + '<li><a href="category.html">كل المنتجات</a></li>';
    });
  }

  /* ---------- الرئيسية ---------- */
  function home() {
    var s = DATA.shop, hero = s.hero || {};
    document.title = s.name + " — " + s.tagline;
    var h = document.getElementById("hero");
    if (h) h.innerHTML =
      '<div class="hero-inner">' +
        '<div class="hero-copy">' +
          '<span class="hero-eyebrow">' + esc(hero.eyebrow || "") + "</span>" +
          "<h1>" + esc(hero.title || s.tagline) + "</h1>" +
          "<p>" + esc(hero.text || "") + "</p>" +
          '<a class="hero-cta" href="' + esc(hero.cta_href || "#deals") + '">' + esc(hero.cta || "اتفرج") + ICON.arrow + "</a>" +
        "</div>" +
        '<div class="hero-media">' +
          (hero.badge ? '<div class="hero-discount">' + esc(hero.badge) + "</div>" : "") +
          '<div class="hero-shot"><img src="' + esc(hero.image || DATA.products[0].image) + '" alt="" width="600" height="600"></div>' +
        "</div>" +
      "</div>";

    var cats = document.getElementById("cats");
    if (cats) cats.innerHTML = DATA.categories.map(function (c) {
      var n = DATA.products.filter(function (p) { return p.category === c.id; }).length;
      return '<a class="cat-tile" href="category.html?cat=' + encodeURIComponent(c.id) + '">' +
        '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" loading="lazy" width="300" height="200">' +
        "<b>" + esc(c.name) + " · " + n + "</b></a>";
    }).join("");

    var deals = DATA.products.filter(function (p) { return discount(p) > 0; })
      .sort(function (a, b) { return discount(b) - discount(a); });
    var dHost = document.getElementById("deals");
    if (dHost) dHost.innerHTML = '<div class="row">' + gridHTML(deals) + "</div>";

    var best = DATA.products.filter(function (p) { return p.bestseller; });
    var bHost = document.getElementById("best");
    if (bHost) bHost.innerHTML = '<div class="grid">' + gridHTML(best) + "</div>";

    var all = document.getElementById("all");
    var count = document.querySelector("[data-count]");
    function paint(q) {
      var list = DATA.products.filter(function (p) { return matches(p, q); });
      if (all) all.innerHTML = list.length ? '<div class="grid">' + gridHTML(list) + "</div>"
        : '<p class="empty">مفيش نتائج للبحث ده. جرّب كلمة تانية أو <a href="index.html">شوف كل المنتجات</a>.</p>';
      if (count) count.textContent = countLabel(list.length);
      ["deals-sec", "best-sec"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.style.display = q ? "none" : "";
      });
    }
    var input = document.getElementById("q");
    if (input) {
      var initial = query.get("q");
      if (initial) input.value = initial;
      input.addEventListener("input", function () { paint(input.value.trim()); });
      var form = input.closest("form");
      if (form) form.addEventListener("submit", function (e) { e.preventDefault(); paint(input.value.trim()); });
    }
    paint(input ? input.value.trim() : "");
  }

  /* ---------- صفحة القسم ---------- */
  function category() {
    var id = query.get("cat") || "all";
    var name = id === "all" ? "كل المنتجات" : catName(id);
    if (!name) { id = "all"; name = "كل المنتجات"; }
    document.title = name + " — " + DATA.shop.name;
    var t = document.querySelector("[data-title]");
    if (t) t.textContent = name;
    var tc = document.querySelector("[data-crumb-cat-name]");
    if (tc) tc.textContent = name;
    var chips = document.getElementById("chips");
    if (chips) chips.innerHTML = [{ id: "all", name: "الكل" }].concat(DATA.categories).map(function (c) {
      return '<a class="chip" href="category.html' + (c.id === "all" ? "" : "?cat=" + encodeURIComponent(c.id)) + '"' +
        (c.id === id ? ' aria-current="true"' : "") + ">" + esc(c.name) + "</a>";
    }).join("");
    var host = document.getElementById("grid");
    var count = document.querySelector("[data-count]");
    var base = DATA.products.filter(function (p) { return id === "all" || p.category === id; });
    var input = document.getElementById("q");
    function paint() {
      var q = input ? input.value.trim() : "";
      var list = base.filter(function (p) { return matches(p, q); });
      if (host) host.innerHTML = list.length ? gridHTML(list)
        : '<p class="empty">مفيش منتجات في القسم ده لسه. <a href="index.html">ارجع للرئيسية</a>.</p>';
      if (count) count.textContent = countLabel(list.length);
    }
    if (input) {
      input.addEventListener("input", paint);
      var form = input.closest("form");
      if (form) form.addEventListener("submit", function (e) { e.preventDefault(); paint(); });
    }
    paint();
  }

  /* ---------- صفحة المنتج ---------- */
  function product() {
    var p = byId(query.get("id"));
    var host = document.getElementById("pdp");
    var bar = document.getElementById("buybar");
    if (!p) {
      document.title = "المنتج غير موجود — " + DATA.shop.name;
      if (host) host.innerHTML = '<p class="empty">المنتج ده مش موجود أو اتشال. <a href="index.html">ارجع للرئيسية</a>.</p>';
      if (bar) bar.remove();
      return;
    }
    document.title = p.name + " — " + DATA.shop.name;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", p.name + " — " + (p.tagline || "") + " " + money(p.price));

    var d = discount(p), gallery = (p.gallery && p.gallery.length ? p.gallery : [p.image]);
    var stars = "";
    var r = Math.round((p.rating || 0) * 2) / 2;
    for (var i = 1; i <= 5; i++) stars += '<span class="' + (i <= r ? "" : "off") + '">' + ICON.star + "</span>";

    var specs = (p.specs || []).map(function (sp) {
      return '<div class="spec-row"><dt>' + esc(sp.label) + "</dt><dd>" + esc(sp.value) + "</dd></div>";
    }).join("");

    var trust = trustHTML();

    if (host) host.innerHTML =
      '<div class="gallery">' +
        '<div class="gallery-main"><img id="galleryMain" src="' + esc(gallery[0]) + '" alt="' + esc(p.name) + '" width="800" height="800"></div>' +
        (gallery.length > 1 ? '<div class="thumbs" role="tablist" aria-label="صور المنتج">' + gallery.map(function (g, i) {
          return '<button class="thumb" type="button" role="tab" aria-selected="' + (i === 0) + '" data-src="' + esc(g) + '"><img src="' + esc(g) + '" alt="" loading="lazy" width="120" height="120"></button>';
        }).join("") + "</div>" : "") +
      "</div>" +
      '<div class="pdp-info">' +
        '<div class="pdp-cat">' + esc(catName(p.category)) + "</div>" +
        '<h1 class="pdp-title">' + esc(p.name) + "</h1>" +
        (p.tagline ? '<p class="pdp-tag">' + esc(p.tagline) + "</p>" : "") +
        '<div class="rating-block"><span class="stars">' + stars + "</span><b>" + Number(p.rating || 0).toFixed(1) + "</b>" +
          (p.reviews ? '<span>(' + fmt(p.reviews) + " تقييم)</span>" : "") +
          '<span class="dot"></span><span class="stock">متوفر</span></div>' +
        '<div class="price-box"><span class="price-now">' + fmt(p.price) + ' <span class="price-cur">' + esc(DATA.shop.currency_label) + "</span></span>" +
          (d ? '<span class="price-old">' + fmt(p.old_price) + "</span><span class=\"save\">وفّر <span dir=\"ltr\">" + d + "%</span></span>" : "") + "</div>" +
        (p.description ? '<p class="pdp-desc">' + esc(p.description) + "</p>" : "") +
        (pay ? "" : '<p class="pay-note">الدفع الإلكتروني هيتضاف قبل التشغيل. اطلب على واتساب دلوقتي.</p>') +
        (specs ? '<div class="specs"><h2>المواصفات</h2><dl>' + specs + "</dl></div>" : "") +
        '<div class="pdp-trust">' + trust + "</div>" +
      "</div>";

    var thumbs = host ? host.querySelectorAll(".thumb") : [];
    thumbs.forEach(function (b) {
      b.addEventListener("click", function () {
        var img = document.getElementById("galleryMain");
        if (img) img.src = b.getAttribute("data-src");
        thumbs.forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      });
    });

    var pay = payLink(p);
    if (bar) {
      bar.innerHTML = '<div class="wrap buybar-inner">' +
        '<div class="buybar-price"><span class="now">' + fmt(p.price) + " " + esc(DATA.shop.currency_label) + "</span>" +
          (d ? '<span class="old">' + fmt(p.old_price) + "</span>" : "") + "</div>" +
        '<div class="buybar-actions">' +
          '<a class="btn btn-wa" href="' + esc(waLink(p)) + '" target="_blank" rel="noopener">' + ICON.wa + "اطلب على واتساب</a>" +
          (pay ? '<a class="btn btn-pay" href="' + esc(pay) + '" target="_blank" rel="noopener">ادفع</a>'
               : '<button class="btn btn-pay" type="button" disabled title="هيتضاف قبل التشغيل">ادفع</button>') +
        "</div></div>" +
        '';
    }

    var crumb = document.querySelector("[data-crumb-cat]");
    if (crumb) { crumb.textContent = catName(p.category); crumb.href = "category.html?cat=" + encodeURIComponent(p.category); }
    var crumbName = document.querySelector("[data-crumb-name]");
    if (crumbName) crumbName.textContent = p.name;
  }

  /* ---------- الثيم ---------- */
  function theme() {
    var btn = document.getElementById("themeToggle");
    var root = document.documentElement;
    function cur() { return root.getAttribute("data-theme") || "light"; }
    function sync() {
      if (!btn) return;
      var dark = cur() === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "الوضع النهاري" : "الوضع الليلي");
    }
    if (btn) btn.addEventListener("click", function () {
      var next = cur() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("rif-theme", next); } catch (e) {}
      sync();
    });
    sync();
  }

  /* ---------- تحميل البيانات ---------- */
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = function () { rej(new Error("script")); };
      document.head.appendChild(s);
    });
  }
  function loadData() {
    return fetch("data/products.json", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function () {
        return loadScript("data/products.embed.js").then(function () {
          if (!window.__SHOP_DATA__) throw new Error("no data");
          return window.__SHOP_DATA__;
        });
      });
  }

  function boot() {
    chrome();
    if (page === "product") product();
    else if (page === "category") category();
    else home();
    var form = document.getElementById("searchForm");
    if (form && page === "product") form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = document.getElementById("q").value.trim();
      location.href = "index.html" + (v ? "?q=" + encodeURIComponent(v) : "");
    });
  }

  theme();
  loadData().then(function (d) { DATA = d; boot(); })
    .catch(function () {
      var h = document.getElementById("pdp") || document.getElementById("grid");
      if (h) h.innerHTML = '<p class="empty">تعذّر تحميل بيانات المنتجات.</p>';
    });
})();
