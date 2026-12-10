// اطلاعات تماس. مقدار خالی یعنی آن ردیف نمایش داده نمی‌شود.
var INFO = {
  clinic: "مطب دکتر مساوات",
  opening: "افتتاح کلینیک پایدار: ۳۰ آذر ۱۴۰۵",   // بعد از افتتاح خالی شود
  phone: "",
  whatsapp: "989057392125",
  instagram: "dr.niloofarmosavat",
  instagramClinic: "Paydarvetclinic",   // اینستاگرام کلینیک پایدار (فقط نمایش در صفحهٔ تماس)
  bale: "dr_niloofar_mosavat",
  hours: "",
  address: "خیابان پایدارفرد، نبش بوستان پنجم، کلینیک پایدار",
  homeVisit: "منظریه، اختیاریه، پایدارفرد، پاسداران، بلوار کاوه، قیطریه (با هماهنگی قبلی)",
  neshan: "",
  balad: "",
  wheelApi: "https://script.google.com/macros/s/AKfycbzo2VYI-uF9SoyoMkgMbCnM5s5-zOvsPJDp4Ea9C2GHmeBEsJMoVhlbccVgtnpqx_TM/exec",   // آدرس Apps Script چرخ؛ خالی یعنی چرخ محلی
  sheetApi: "https://script.google.com/macros/s/AKfycbzo2VYI-uF9SoyoMkgMbCnM5s5-zOvsPJDp4Ea9C2GHmeBEsJMoVhlbccVgtnpqx_TM/exec"    // همان آدرس برای همگام‌سازی شناسنامه؛ خالی یعنی فقط روی خود گوشی
};
var mapQuery = "مطب دکتر مساوات";
var gmaps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery);
var waText = encodeURIComponent("سلام، برای گرفتن نوبت پیام می‌دم.");
var waLink = INFO.whatsapp ? "https://wa.me/" + INFO.whatsapp + "?text=" + waText : "";

document.querySelectorAll("[data-book]").forEach(function (a) {
  if (waLink) { a.href = waLink; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-go"); }
});

var host = document.getElementById("contact-rows");
if (host) {
  var rows = [
    { label: "کلینیک", key: "clinic" },
    { label: "🚧 به‌زودی", key: "opening" },
    { label: "نشانی", key: "address" },
    { label: "ساعت کاری کلینیک", key: "hours" },
    { label: "اینستاگرام کلینیک", key: "instagramClinic", link: function (v) { return "https://instagram.com/" + v; }, text: function (v) { return "@" + v; } },
    { label: "ویزیت تخصصی در منزل یا محل", key: "homeVisit" },
    { label: "مسیریابی", key: "gmaps", value: "", link: function (v) { return v; }, text: function () { return "باز کردن در گوگل مپ"; } },
    { label: "نشان", key: "neshan", link: function (v) { return v; }, text: function () { return "مسیریابی در نشان"; } },
    { label: "بلد", key: "balad", link: function (v) { return v; }, text: function () { return "مسیریابی در بلد"; } },
    { label: "تلفن", key: "phone", link: function (v) { return "tel:" + v; } }
  ];
  rows.forEach(function (r) {
    var v = r.value || INFO[r.key];
    if (!v) return;
    var el = document.createElement("div");
    el.className = "row";
    var small = document.createElement("small");
    small.textContent = r.label;
    el.appendChild(small);
    var val;
    if (r.link) {
      val = document.createElement("a");
      val.href = r.link(v);
      val.target = "_blank";
      val.rel = "noopener";
      val.textContent = r.text ? r.text(v) : v;
    } else {
      val = document.createElement("span");
      val.textContent = v;
    }
    val.className = "val";
    if (r.ltr) { val.dir = "ltr"; val.style.textAlign = "right"; }
    el.appendChild(val);
    host.appendChild(el);
  });
}

// لوگوی پیام‌رسان‌ها (برای پنجره‌های انتخاب)
var BRAND = (function () {
  var uid = 0;
  return {
    "واتساپ": { cls: "m-wa", logo: function () { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>'; } },
    "بله": { cls: "m-bale", logo: function () { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1a8fe3" d="M12 3C6.5 3 3 6.6 3 11c0 2.3 1 4.3 2.7 5.7L5 21l4.2-2c.9.2 1.8.3 2.8.3 5.5 0 9-3.6 9-8S17.5 3 12 3z"/><path d="M8.3 11.2l2.5 2.5 4.8-4.8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; } },
    "اینستاگرام": { cls: "m-ig", logo: function () {
      var id = "igs" + (++uid);
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".3" stop-color="#fa7e1e"/><stop offset=".55" stop-color="#d62976"/><stop offset=".8" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="url(#' + id + ')" stroke-width="2.1"/><circle cx="12" cy="12" r="4" fill="none" stroke="url(#' + id + ')" stroke-width="2.1"/><circle cx="17.2" cy="6.8" r="1.2" fill="url(#' + id + ')"/></svg>';
    } }
  };
})();

// تاریخ و ساعت برای فرم‌ها (تاریخ شمسی، ۱۴ روز آینده). ساعت شروع هر روز از برنامهٔ کلینیک می‌آید.
var WHEN = (function () {
  var fmt;
  try { fmt = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday: "long", day: "numeric", month: "long" }); }
  catch (e) { fmt = new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long" }); }
  var nf = new Intl.NumberFormat("fa-IR", { useGrouping: false, minimumIntegerDigits: 2 });
  var wd = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  var KEY = { Sat: "sat", Sun: "sun", Mon: "mon", Tue: "tue", Wed: "wed", Thu: "thu", Fri: "fri" };
  function days() {
    var out = [], d = new Date();
    if (d.getHours() >= 20) d.setDate(d.getDate() + 1);
    for (var k = 0; k < 14; k++) {
      var x = new Date(d.getTime()); x.setDate(d.getDate() + k);
      var pp = {}; fmt.formatToParts(x).forEach(function (q) { pp[q.type] = q.value; });
      out.push({ label: [pp.weekday, pp.day, pp.month].filter(Boolean).join(" "), key: KEY[wd.format(x)] });
    }
    return out;
  }
  function t(h) { var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return nf.format(hh) + ":" + nf.format(mm); }
  function hours(from) { var out = []; for (var h = from; h <= 20.5; h += 0.5) out.push(t(h)); return out; }
  function put(sel, list, first) {
    if (!sel) return;
    sel.innerHTML = "";
    var o0 = document.createElement("option"); o0.value = ""; o0.textContent = first; sel.appendChild(o0);
    list.forEach(function (it) {
      var o = document.createElement("option");
      var label = typeof it === "string" ? it : it.label;
      o.value = label; o.textContent = label;
      if (it.key) o.setAttribute("data-key", it.key);
      sel.appendChild(o);
    });
  }
  // ساعت شروع ویزیت در هر روز (روزهای حضور دکتر از SCHEDULE)
  function startFor(key) {
    var r = typeof SCHEDULE !== "undefined" ? SCHEDULE.inperson[key] : null;
    return (Array.isArray(r) && r.length && r[0][0]) || 11;
  }
  function hintFor(key) {
    var r = typeof SCHEDULE !== "undefined" ? SCHEDULE.inperson[key] : null;
    if (Array.isArray(r) && r.length) return "زمان نهایی را دکتر در پیام تأیید می‌کند.";
    return "زمان نهایی را دکتر در پیام تأیید می‌کند.";
  }
  function link(dateSel, hourSel, hintEl) {
    if (!dateSel || !hourSel) return;
    put(dateSel, days(), "انتخاب تاریخ");
    put(hourSel, hours(11), "انتخاب ساعت");
    dateSel.addEventListener("change", function () {
      var o = dateSel.options[dateSel.selectedIndex], k = o && o.getAttribute("data-key");
      put(hourSel, hours(k ? startFor(k) : 11), "انتخاب ساعت");
      if (hintEl) hintEl.textContent = k ? hintFor(k) : "";
    });
  }
  return { link: link };
})();
WHEN.link(document.getElementById("bk-date"), document.getElementById("bk-hour"), document.getElementById("bk-hint"));
WHEN.link(document.getElementById("sh-date"), document.getElementById("sh-hour"), null);

// فرم نوبت: ساخت پیام آماده برای واتساپ
var bk = document.getElementById("bk-form");
if (bk) {
  var send = document.getElementById("bk-send");
  var bkText = "";
  var baleBtn = document.getElementById("bk-bale");
  var copied = document.getElementById("bk-copied");
  document.querySelectorAll("#bk-form [data-logo]").forEach(function (s) { var br = BRAND[s.getAttribute("data-logo")]; if (br) s.innerHTML = br.logo(); });
  if (baleBtn) {
    if (!INFO.bale) baleBtn.hidden = true;
    baleBtn.addEventListener("click", function () {
      build();
      var done = function () { if (copied) copied.hidden = false; };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(bkText).then(done, done);
        else { var t = document.createElement("textarea"); t.value = bkText; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(t); done(); }
      } catch (e) { done(); }
      window.open("https://ble.ir/" + INFO.bale, "_blank", "noopener");
    });
  }
  var val = function (id) { return (document.getElementById(id).value || "").trim(); };
  var build = function () {
    var lines = ["سلام دکتر مساوات، می‌خوام نوبت بگیرم."];
    if (val("bk-name")) lines.push("نام: " + val("bk-name"));
    var pet = [val("bk-type"), val("bk-pet")].filter(Boolean).join(" - ");
    if (pet) lines.push("پت: " + pet);
    if (val("bk-service")) lines.push("خدمت: " + val("bk-service"));
    if (val("bk-date")) lines.push("تاریخ پیشنهادی: " + val("bk-date") + (val("bk-hour") ? "، ساعت " + val("bk-hour") : ""));
    else if (val("bk-hour")) lines.push("ساعت پیشنهادی: " + val("bk-hour"));
    if (val("bk-note")) lines.push("توضیح: " + val("bk-note"));
    if (window.__promo) lines.push("🎁 تخفیف روز دامپزشک (۲۰٪ ویزیت و مشاورهٔ رایگان)");
    bkText = lines.join("\n");
    if (INFO.whatsapp) send.href = "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(bkText);
  };
  window.__bkBuild = build;
  if (/[?&]promo=/.test(location.search)) { window.__promo = true; }
  bk.addEventListener("input", build);
  bk.addEventListener("change", build);
  build();
}

// نمایش بزرگ عکس‌ها
(function () {
  var lb = document.getElementById("lb");
  if (!lb) return;
  var body = lb.querySelector(".lb-body");
  var items = [], idx = -1, lastFocus = null;

  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".ph video").forEach(function (v) { v.removeAttribute("autoplay"); try { v.pause(); } catch (e) {} });
  }

  function render() {
    var a = items[idx], el;
    body.innerHTML = "";
    if (a.getAttribute("data-type") === "video") {
      el = document.createElement("video");
      el.src = a.getAttribute("data-src");
      el.poster = a.getAttribute("data-poster") || "";
      el.muted = true; el.loop = true; el.autoplay = true; el.playsInline = true;
      el.setAttribute("playsinline", ""); el.setAttribute("muted", "");
      var p = el.play(); if (p && p.catch) p.catch(function () {});
    } else {
      el = document.createElement("img");
      el.src = a.getAttribute("href");
    }
    el.setAttribute("alt", a.getAttribute("data-alt") || "");
    body.appendChild(el);
    lb.setAttribute("data-single", items.length > 1 ? "0" : "1");
  }
  function open(a) {
    items = [].slice.call(document.querySelectorAll('.ph[data-group="' + a.getAttribute("data-group") + '"]'));
    idx = items.indexOf(a);
    lastFocus = document.activeElement;
    render();
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lb.querySelector(".lb-x").focus();
  }
  function close() {
    lb.hidden = true; body.innerHTML = "";
    document.body.classList.remove("lb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function step(d) { if (items.length < 2) return; idx = (idx + d + items.length) % items.length; render(); }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var a = t.closest ? t.closest(".ph") : null;
    if (a) { e.preventDefault(); open(a); return; }
    if (lb.hidden) return;
    if (t.closest(".lb-x") || t === lb || t === body) close();
    else if (t.closest(".lb-prev")) step(-1);
    else if (t.closest(".lb-next")) step(1);
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(-1);
    else if (e.key === "ArrowLeft") step(1);
  });
})();

// پرسیدن سؤال دربارهٔ یک موضوع در واتساپ
document.querySelectorAll("[data-ask]").forEach(function (a) {
  if (!INFO.whatsapp) return;
  var topic = a.getAttribute("data-ask");
  var short = topic.split(/[:؟?]/)[0].trim();
  var text = topic.indexOf("سؤال عمومی") === 0 ? "سلام دکتر مساوات، یک سؤال دربارهٔ پتم دارم." : "سلام دکتر مساوات، دربارهٔ «" + short + "» سؤال دارم.";
  a.href = "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(text);
  a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-go");
});

// لینک‌های پایین صفحه
document.querySelectorAll("[data-ig]").forEach(function (a) {
  if (INFO.instagram) { a.href = "https://instagram.com/" + INFO.instagram; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-go"); }
});
document.querySelectorAll("[data-map]").forEach(function (a) {
  a.href = INFO.neshan || gmaps; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-go");
});

document.querySelectorAll("[data-bale]").forEach(function (a) {
  if (INFO.bale) { a.href = "https://ble.ir/" + INFO.bale; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("data-go"); }
  else { a.hidden = true; }
});

// اسلایدر عکس‌ها (عکس وسط واضح، بقیه محو)
(function () {
  var s = document.getElementById("slider");
  if (!s) return;
  var vp = s.querySelector(".viewport"), track = s.querySelector(".track");
  var slides = [].slice.call(s.querySelectorAll(".slide")), dots = [].slice.call(s.querySelectorAll(".dot"));
  var i = 0, timer = null, startX = null, dx = 0, moved = false;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function layout() {
    var sw = slides[0].offsetWidth, gap = parseFloat(getComputedStyle(track).columnGap) || 12;
    var total = slides.length * sw + (slides.length - 1) * gap, vw = vp.clientWidth;
    var tx = vw / 2 - (i * (sw + gap) + sw / 2);
    if (total <= vw) tx = (vw - total) / 2;
    else tx = Math.min(0, Math.max(vw - total, tx));
    track.style.transform = "translateX(" + tx + "px)";
  }
  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (sl, k) {
      sl.classList.toggle("is-active", k === i);
      var v = sl.querySelector("video");
      if (v) { if (k === i) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { try { v.pause(); } catch (e) {} } }
    });
    dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
    layout();
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function start() { stop(); if (!reduce) timer = setInterval(function () { var lb = document.getElementById("lb"); if (lb && !lb.hidden) return; go(i + 1); }, 4500); }
  s.querySelector(".s-prev").addEventListener("click", function () { go(i - 1); start(); });
  s.querySelector(".s-next").addEventListener("click", function () { go(i + 1); start(); });
  dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); start(); }); });
  vp.addEventListener("pointerdown", function (e) { startX = e.clientX; dx = 0; moved = false; stop(); });
  vp.addEventListener("pointermove", function (e) { if (startX === null) return; dx = e.clientX - startX; if (Math.abs(dx) > 8) moved = true; });
  function end() { if (startX === null) return; if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1); startX = null; start(); }
  vp.addEventListener("pointerup", end);
  vp.addEventListener("pointercancel", end);
  vp.addEventListener("pointerleave", function () { if (startX !== null) end(); });
  vp.addEventListener("click", function (e) {
    var sl = e.target.closest ? e.target.closest(".slide") : null;
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
    if (sl && !sl.classList.contains("is-active")) { e.preventDefault(); e.stopPropagation(); go(slides.indexOf(sl)); start(); }
  }, true);
  s.addEventListener("mouseenter", stop);
  s.addEventListener("mouseleave", start);
  s.addEventListener("focusin", stop);
  s.addEventListener("focusout", start);
  window.addEventListener("resize", layout);
  window.addEventListener("load", layout);
  go(0); start();
})();

// ویزیت آنلاین: انتخاب پیام‌رسان
(function () {
  var sh = document.getElementById("sheet");
  if (!sh) return;
  var list = sh.querySelector(".sheet-list");
  var baseMsg = "سلام دکتر مساوات، می‌خوام ویزیت آنلاین بگیرم.";
  function msgNow() {
    var d = (document.getElementById("sh-date") || {}).value, h = (document.getElementById("sh-hour") || {}).value;
    if (!d && !h) return baseMsg;
    return baseMsg + "\nزمان پیشنهادی: " + (d || "") + (h ? "، ساعت " + h : "");
  }
  var msg = baseMsg;
  var opts = [];
  if (INFO.whatsapp) opts.push({ t: "واتساپ", wa: true, u: "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(msg), n: "پیام آماده می‌شود" });
  if (INFO.bale) opts.push({ t: "بله", u: "https://ble.ir/" + INFO.bale, n: "پیام را خودتان بنویسید", alt: true });
  if (INFO.instagram) opts.push({ t: "اینستاگرام", u: "https://ig.me/m/" + INFO.instagram, n: "پیام مستقیم", alt: true });
  opts.forEach(function (o) {
    var a = document.createElement("a");
    var br = BRAND[o.t];
    a.className = "sheet-opt m-btn " + (br ? br.cls : "");
    a.href = o.u; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<span class="m-ic">' + (br ? br.logo() : "") + '</span><span class="m-t"><b></b><small></small></span>';
    a.querySelector("b").textContent = o.t;
    a.querySelector("small").textContent = o.n;
    list.appendChild(a);
    if (o.wa) o.el = a;
  });
  function refreshWa() {
    opts.forEach(function (o) { if (o.wa && o.el) o.el.href = "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(msgNow()); });
  }
  ["sh-date", "sh-hour"].forEach(function (id) { var el = document.getElementById(id); if (el) el.addEventListener("change", refreshWa); });
  function open() { sh.hidden = false; document.body.classList.add("lb-open"); }
  function close() { sh.hidden = true; document.body.classList.remove("lb-open"); }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest && t.closest("[data-online]")) { e.preventDefault(); open(); return; }
    if (!sh.hidden && (t === sh || (t.closest && t.closest(".sheet-x")))) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sh.hidden) close(); });
})();

// فرم نظر: ساخت پیام آماده برای واتساپ
(function () {
  var sh = document.getElementById("rsheet");
  if (!sh) return;
  var stars = [].slice.call(sh.querySelectorAll("#rv-stars button"));
  var rating = 5;
  var fa = ["۱", "۲", "۳", "۴", "۵"];
  function paint() { stars.forEach(function (b) { b.classList.toggle("on", parseInt(b.getAttribute("data-v"), 10) <= rating); }); }
  function build() {
    var name = document.getElementById("rv-name").value.trim();
    var who = document.getElementById("rv-who").value;
    var text = document.getElementById("rv-text").value.trim();
    var ok = document.getElementById("rv-ok").checked;
    var lines = ["سلام، می‌خوام نظرم رو دربارهٔ دکتر مساوات بنویسم."];
    lines.push("امتیاز: " + fa[rating - 1] + " از ۵");
    if (name) lines.push("نام: " + name);
    if (who) lines.push("پت: " + who);
    if (text) lines.push("نظر: " + text);
    lines.push(ok ? "اجازه می‌دهم نظرم با اسم کوچک در سایت نمایش داده شود." : "لطفاً نظرم در سایت نمایش داده نشود.");
    if (INFO.whatsapp) document.getElementById("rv-send").href = "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }
  function open() { sh.hidden = false; document.body.classList.add("lb-open"); build(); }
  function close() { sh.hidden = true; document.body.classList.remove("lb-open"); }
  stars.forEach(function (b) { b.addEventListener("click", function () { rating = parseInt(b.getAttribute("data-v"), 10); paint(); build(); }); });
  sh.addEventListener("input", build);
  sh.addEventListener("change", build);
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest && t.closest("[data-review]")) { e.preventDefault(); open(); return; }
    if (!sh.hidden && (t === sh || (t.closest && t.closest(".sheet-x") && sh.contains(t)))) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sh.hidden) close(); });
  paint();
})();

// نیاز به مشاوره: انتخاب پیام‌رسان
(function () {
  var sh = document.getElementById("csheet");
  if (!sh) return;
  var list = sh.querySelector(".sheet-list");
  var opts = [];
  if (INFO.whatsapp) opts.push({ t: "واتساپ", u: "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent("سلام، نیاز به مشاوره دارم."), n: "پیام آماده می‌شود" });
  if (INFO.bale) opts.push({ t: "بله", u: "https://ble.ir/" + INFO.bale, n: "پیام را خودتان بنویسید", alt: true });
  if (INFO.instagram) opts.push({ t: "اینستاگرام", u: "https://ig.me/m/" + INFO.instagram, n: "پیام مستقیم", alt: true });
  opts.forEach(function (o) {
    var a = document.createElement("a");
    var br = BRAND[o.t];
    a.className = "sheet-opt m-btn " + (br ? br.cls : "");
    a.href = o.u; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = '<span class="m-ic">' + (br ? br.logo() : "") + '</span><span class="m-t"><b></b><small></small></span>';
    a.querySelector("b").textContent = o.t;
    a.querySelector("small").textContent = o.n;
    list.appendChild(a);
  });
  function open() { sh.hidden = false; document.body.classList.add("lb-open"); }
  function close() { sh.hidden = true; document.body.classList.remove("lb-open"); }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest && t.closest("[data-consult]")) { e.preventDefault(); open(); return; }
    if (!sh.hidden && (t === sh || (t.closest && t.closest(".sheet-x") && sh.contains(t)))) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sh.hidden) close(); });
})();

// برنامهٔ ساعت ویزیت. ساعت‌ها به‌صورت [شروع، پایان] و ۲۴ ساعته نوشته می‌شود (مثلاً [15, 21] یا [16.5, 20]).
// هر روز می‌تواند چند بازه داشته باشد: [[9, 12], [16, 20]].
// مقدارهای ویژه: "appt" یعنی فقط با وقت قبلی، "auto" یعنی با هماهنگی در پیام، null یعنی نیست.
var SCHEDULE = {
  inperson: { sat: "appt", sun: [[11, 21]], mon: "appt", tue: [[15, 21]], wed: "appt", thu: "appt", fri: [[15, 21]] },
  online:   { sat: "appt", sun: "auto", mon: "appt", tue: "auto", wed: "appt", thu: "appt", fri: "auto" }
};
var DAY_ORDER = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];
var DAY_NAME = { sat: "شنبه", sun: "یکشنبه", mon: "دوشنبه", tue: "سه‌شنبه", wed: "چهارشنبه", thu: "پنجشنبه", fri: "جمعه" };

(function () {
  var cards = document.querySelectorAll(".today-card");
  if (!cards.length) return;
  var tz = "Asia/Tehran", df, nf;
  try {
    df = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" });
    nf = new Intl.NumberFormat("fa-IR", { useGrouping: false, minimumIntegerDigits: 2 });
  } catch (e) { return; }
  var wdFmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short" });
  var hmFmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "numeric", hour12: false });
  var KEY = { Sat: "sat", Sun: "sun", Mon: "mon", Tue: "tue", Wed: "wed", Thu: "thu", Fri: "fri" };

  function t(h) { var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return nf.format(hh) + ":" + nf.format(mm); }
  function ranges(r) { return r.map(function (x) { return "از " + t(x[0]) + " تا " + t(x[1]); }).join(" و "); }
  function now() {
    var d = new Date(), p = {};
    hmFmt.formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    return { date: d, key: KEY[wdFmt.format(d)], h: (parseInt(p.hour, 10) % 24) + parseInt(p.minute, 10) / 60 };
  }
  function isOpen(r, h) { return Array.isArray(r) && r.some(function (x) { return h >= x[0] && h < x[1]; }); }
  function inText(v, today) {
    if (Array.isArray(v)) return (today ? "امروز " : "") + ranges(v);
    if (v === "appt") return today ? "امروز فقط با وقت قبلی" : "با وقت قبلی";
    return today ? "امروز ویزیت حضوری ندارد" : "تعطیل";
  }
  function onText(v, today) {
    if (Array.isArray(v)) return (today ? "امروز " : "") + ranges(v);
    if (v === "auto") return today ? "با هماهنگی در پیام" : "با هماهنگی";
    if (v === "appt") return today ? "امروز آنلاین، با وقت قبلی" : "با وقت قبلی";
    return today ? "امروز ویزیت آنلاین ندارد" : "—";
  }

  function render() {
    var n = now();
    var inV = SCHEDULE.inperson[n.key], onV = SCHEDULE.online[n.key];
    var parts = {}; df.formatToParts(n.date).forEach(function (x) { parts[x.type] = x.value; });
    var dateText = [parts.weekday, parts.day, parts.month, parts.year].filter(Boolean).join(" ");
    cards.forEach(function (c) {
      c.querySelector(".tc-date").textContent = dateText;
      var ci = c.querySelector(".tc-in"); if (ci) ci.textContent = inText(inV, true);
      c.querySelector(".tc-on").textContent = onText(onV, true);
      var open = isOpen(inV, n.h);
      var st = c.querySelector(".tc-state") || document.createElement("span");
      if (open) st.textContent = "اکنون در کلینیک هستند";
      else if (Array.isArray(inV)) st.textContent = "اکنون خارج از شیفت";
      else st.textContent = "امروز با وقت قبلی";
      c.classList.toggle("is-open", open);
      var tb = c.querySelector(".tc-table tbody");
      if (tb && !tb.children.length) {
        DAY_ORDER.forEach(function (k) {
          var tr = document.createElement("tr"); tr.setAttribute("data-day", k);
          [DAY_NAME[k], inText(SCHEDULE.inperson[k], false), onText(SCHEDULE.online[k], false)].forEach(function (txt) {
            var td = document.createElement("td"); td.textContent = txt; tr.appendChild(td);
          });
          tb.appendChild(tr);
        });
      }
      if (tb) [].forEach.call(tb.children, function (tr) { tr.classList.toggle("is-today", tr.getAttribute("data-day") === n.key); });
    });
  }
  render();
  setInterval(render, 30000);
})();

// نوار متحرک تاریخ و ساعت (فقط صفحهٔ اصلی). از چپ به راست حرکت می‌کند و با لمس یا موس می‌ایستد.
(function () {
  var bars = document.querySelectorAll(".datebar[data-mq]");
  if (!bars.length) return;
  var tz = "Asia/Tehran", df, nf, wd, hm;
  try {
    df = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" });
    nf = new Intl.NumberFormat("fa-IR", { useGrouping: false, minimumIntegerDigits: 2 });
    wd = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short" });
    hm = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "numeric", hour12: false });
  } catch (e) { return; }
  var KEY = { Sat: "sat", Sun: "sun", Mon: "mon", Tue: "tue", Wed: "wed", Thu: "thu", Fri: "fri" };
  function t(h) { var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return nf.format(hh) + ":" + nf.format(mm); }
  function items() {
    var d = new Date(), p = {}, q = {};
    df.formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    hm.formatToParts(d).forEach(function (x) { q[x.type] = x.value; });
    var h = (parseInt(q.hour, 10) % 24) + parseInt(q.minute, 10) / 60;
    var key = KEY[wd.format(d)];
    var v = (typeof SCHEDULE !== "undefined" && SCHEDULE.inperson) ? SCHEDULE.inperson[key] : null;
    var clinic;
    if (Array.isArray(v)) {
      var open = v.some(function (x) { return h >= x[0] && h < x[1]; });
      var span = v.map(function (x) { return "از " + t(x[0]) + " تا " + t(x[1]); }).join(" و ");
      clinic = (open ? "اکنون در کلینیک هستند · " : "ویزیت حضوری امروز ") + span;
    } else clinic = "امروز ویزیت حضوری فقط با وقت قبلی";
    return [
      "امروز " + [p.weekday, p.day, p.month, p.year].filter(Boolean).join(" ") + " ساعت " + nf.format(parseInt(q.hour, 10) % 24) + ":" + nf.format(parseInt(q.minute, 10))
    ];
  }
  function group(list) {
    return '<span class="mq-g">' + list.map(function (x) { return '<span class="mq-i">' + x + "</span>"; }).join('<span class="mq-sep" aria-hidden="true">•</span>') + '</span>';
  }
  function render() {
    var g = group(items());
    [].forEach.call(bars, function (bar) {
      var tr = bar.querySelector(".mq-track");
      if (tr) tr.innerHTML = g + g + g + g;
    });
  }
  render();
  setInterval(render, 30000);
})();

// تاریخ و روز امروز در نوار زیر منو
(function () {
  var els = document.querySelectorAll(".db-date");
  if (!els.length) return;
  var df;
  try { df = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: "Asia/Tehran", weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
  catch (e) { [].forEach.call(document.querySelectorAll(".datebar"), function (b) { b.hidden = true; }); return; }
  function tick() {
    var p = {}; df.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var t = [p.weekday, p.day, p.month, p.year].filter(Boolean).join(" ");
    [].forEach.call(els, function (e) { e.textContent = t; });
  }
  tick();
  setInterval(tick, 60000);
})();

// دکمه‌های پیام‌رسان در صفحهٔ تماس
document.querySelectorAll("[data-msg]").forEach(function (a) {
  var k = a.getAttribute("data-msg"), u = "";
  if (k === "whatsapp" && INFO.whatsapp) u = "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent("سلام دکتر مساوات، می‌خوام نوبت بگیرم.");
  if (k === "bale" && INFO.bale) u = "https://ble.ir/" + INFO.bale;
  if (k === "instagram" && INFO.instagram) u = "https://instagram.com/" + INFO.instagram;
  if (u) { a.href = u; a.removeAttribute("data-go"); } else { a.hidden = true; }
});

(function(){try{var y=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{year:"numeric",timeZone:"Asia/Tehran"}).format(new Date());document.querySelectorAll("[data-year]").forEach(function(e){e.textContent=y;});}catch(e){}})();

// جلوگیری از ذخیرهٔ ساده و اتفاقی عکس‌ها (فقط روی عکس‌ها)
(function () {
  var sel = ".ph, .photo, .slider, .gallery, #lb, .vid";
  document.addEventListener("contextmenu", function (e) {
    if (e.target.closest && e.target.closest(sel)) e.preventDefault();
  });
  document.addEventListener("copy", function (e) {
    var n = window.getSelection && window.getSelection().anchorNode;
    n = n && (n.nodeType === 1 ? n : n.parentElement);
    if (n && n.closest && n.closest(sel)) e.preventDefault();
  });
  document.addEventListener("selectstart", function (e) {
    var n = e.target && (e.target.nodeType === 1 ? e.target : e.target.parentElement);
    if (n && n.closest && n.closest(sel)) e.preventDefault();
  });
  document.addEventListener("dragstart", function (e) {
    if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO" || (e.target.closest && e.target.closest(sel))) e.preventDefault();
  });
  document.querySelectorAll("video").forEach(function (v) {
    v.setAttribute("controlslist", "nodownload noplaybackrate");
    v.setAttribute("disablepictureinpicture", "");
  });
})();

// پر کردن خودکار «خدمت» در فرم نوبت از آدرس (مثلاً booking.html?service=واکسیناسیون)
(function () {
  try {
    var sel = document.getElementById("bk-service");
    var m = /[?&]service=([^&]+)/.exec(location.search);
    if (!sel || !m) return;
    var want = decodeURIComponent(m[1]);
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].text === want || sel.options[i].value === want) { sel.selectedIndex = i; sel.dispatchEvent(new Event("change", { bubbles: true })); break; }
    }
  } catch (e) {}
})();

// پوستر ویژهٔ روز دامپزشک: فقط در روز مشخص‌شده (به وقت تهران)، یک بار در هر بازدید، چند ثانیه می‌ماند
(function () {
  var PROMO = { from: "2026-10-05", to: "2026-10-06", showAt: 900, stay: 9000 };
  try {
    var today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(new Date());
    var force = window.PROMO_FORCE || /[?&]promo=test/.test(location.search);
    if (!force && (today < PROMO.from || today > PROMO.to)) return;
    var lastDay = (today === PROMO.to);
    var seen = false, claimed = false;
    try { seen = sessionStorage.getItem("promoSeen") === today; } catch (e) {}
    try { claimed = localStorage.getItem("promoClaimed") === PROMO.to; } catch (e) {}
    // اگر کاربر دکمهٔ تخفیف را زده، دیگر نمایش داده نمی‌شود؛ وگرنه در هر بار ورود به سایت دوباره می‌آید
    if ((claimed || seen) && !force) return;
    window.__promoActive = true;
    var spa = !!document.getElementById("pg-booking");
    var el = document.createElement("div");
    el.className = "promo-poster";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "تبریک روز دامپزشک");
    el.hidden = true;
    el.innerHTML =
      '<button type="button" class="pp-x" aria-label="بستن">×</button>' +
      '<svg class="pp-paw" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><ellipse cx="13" cy="21" rx="5" ry="6.5"/><ellipse cx="22" cy="12" rx="5" ry="6.5"/><ellipse cx="34" cy="12" rx="5" ry="6.5"/><ellipse cx="43" cy="21" rx="4.5" ry="6"/><path d="M28 24c-7 0-14 7-14 13 0 4 3 6 7 6 3 0 4-1 7-1s4 1 7 1c4 0 7-2 7-6 0-6-7-13-14-13z"/></svg>' +
      '<b class="pp-title">روز دامپزشک مبارک 🐾</b>' +
      '<p class="pp-msg">دامپزشکی یعنی عشق؛ یعنی نجات یک جان کوچک. این روز را به همهٔ همکاران دامپزشک تبریک می‌گوییم.</p>' +
      '<div class="pp-offer"><span>هدیه به پت‌های شما</span><strong>۲۰٪ تخفیف ویزیت + مشاورهٔ رایگان</strong><small>' + (lastDay ? "فقط امروز، تا پایان شب" : "تا فردا شب") + '</small></div>' +
      '<a class="pp-btn" data-promo href="' + (spa ? "#booking" : "booking.html?promo=1") + '"' + (spa ? ' data-go="booking"' : "") + '>گرفتن نوبت با تخفیف</a>';
    document.body.appendChild(el);
    var timer;
    function hide() {
      clearTimeout(timer);
      el.classList.remove("show");
      setTimeout(function () { el.hidden = true; }, 500);
      try { sessionStorage.setItem("promoSeen", today); } catch (e) {}
    }
    el.querySelector(".pp-x").addEventListener("click", hide);
    el.querySelector(".pp-btn").addEventListener("click", function () {
      window.__promo = true;
      try { localStorage.setItem("promoClaimed", PROMO.to); } catch (e) {}
      if (window.__bkBuild) window.__bkBuild();
      hide();
    }, true);
    setTimeout(function () {
      el.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("show"); }); });
      timer = setTimeout(hide, PROMO.stay);
    }, PROMO.showAt);
  } catch (e) {}
})();

// حباب کوتاه کنار دکمهٔ مشاوره: چند ثانیه بعد از ورود نشان داده می‌شود و بسته می‌شود
(function () {
  var fab = document.querySelector(".fab");
  if (!fab || window.__promoActive) return;
  var seen = false;
  try { seen = sessionStorage.getItem("bubbleSeen") === "1"; } catch (e) {}
  if (seen) return;
  var b = document.createElement("div");
  b.className = "fab-bubble";
  b.setAttribute("role", "status");
  b.hidden = true;
  b.innerHTML = '<span>سؤال دارید؟ از دکتر بپرسید</span><button type="button" aria-label="بستن">×</button>';
  document.body.appendChild(b);
  var timer;
  function place() {
    var r = fab.getBoundingClientRect();
    b.style.left = (r.right + 10) + "px";
    b.style.bottom = (window.innerHeight - r.bottom + (r.height - 40) / 2) + "px";
    b.style.maxWidth = Math.max(140, window.innerWidth - r.right - 26) + "px";
  }
  function hide(remember) {
    clearTimeout(timer);
    b.classList.remove("show");
    setTimeout(function () { b.hidden = true; }, 300);
    if (remember) { try { sessionStorage.setItem("bubbleSeen", "1"); } catch (e) {} }
  }
  b.querySelector("button").addEventListener("click", function () { hide(true); });
  fab.addEventListener("click", function () { hide(true); });
  setTimeout(function () {
    var sheet = document.querySelector(".sheet:not([hidden])");
    if (sheet) return;
    place(); b.hidden = false;
    requestAnimationFrame(function () { b.classList.add("show"); });
    timer = setTimeout(function () { hide(true); }, 3000);
  }, 2000);
})();

// ظاهر شدن آرام بخش‌ها با اسکرول (فقط وقتی مرورگر پشتیبانی کند و کاربر «کاهش حرکت» را نخواسته باشد)
(function () {
  try {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var sel = ".page-head, section > h2, section > .sub, .solo.banner, .svc-row, .rv-row, .grid.five, .grid.two, .agrid, .group, .today-card, .about, .expl, .cta, .note, .msgr, .book-grid, .article h2, .acard, .step, .gallery .ph, .contact .row, .rv-cta, .askbox, .tip";
    var els = [].slice.call(document.querySelectorAll(sel)).filter(function (e) {
      // عناصر تو در تو یا داخل ردیف‌های اسکرول افقی جدا انیمیشن نگیرند
      var p = e.parentElement;
      while (p) { if (p.classList && p.classList.contains("reveal")) return false; p = p.parentElement; }
      return true;
    });
    if (!els.length) return;
    document.documentElement.classList.add("rv-on");
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        if (!en.isIntersecting) return;
        var e = en.target; io.unobserve(e);
        e.classList.add("in");
        setTimeout(function () { e.classList.remove("reveal", "in"); e.style.removeProperty("--d"); }, 900);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    var groups = new Map();
    els.forEach(function (e) {
      e.classList.add("reveal");
      var k = e.parentElement, n = groups.get(k) || 0;
      if (/(^|\s)(acard|step|ph|row)(\s|$)/.test(e.className)) e.style.setProperty("--d", Math.min(n, 5) * 0.08 + "s");
      groups.set(k, n + 1);
      io.observe(e);
    });
    // اگر به هر دلیل چیزی دیده نشد (مثلاً ابزار بدون اسکرول)، بعد از چند ثانیه همه را نشان بده
    setTimeout(function () { els.forEach(function (e) { e.classList.add("in"); }); }, 6000);
  } catch (e) {}
})();

// شمارندهٔ کلیک روی دکمه‌های مهم (با GoatCounter؛ اگر بارگذاری نشده باشد هیچ اتفاقی نمی‌افتد)
(function () {
  function count(name) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a, button") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "", n = null;
    if (a.hasAttribute("data-promo")) n = "click-promo";
    else if (a.id === "bk-bale") n = "click-bale-from-booking";
    else if (a.hasAttribute("data-consult")) n = "click-consult-button";
    else if (a.hasAttribute("data-online")) n = "click-online-visit-button";
    else if (/wa\.me/.test(h)) n = "click-whatsapp";
    else if (/ble\.ir/.test(h)) n = "click-bale";
    else if (/hossein\.tallachiyan/.test(h)) n = "click-designer";
    else if (/ig\.me|instagram\.com/.test(h)) n = "click-instagram";
    else if (/^tel:/.test(h)) n = "click-phone";
    else if (/nshn\.ir/.test(h)) n = "click-neshan";
    else if (/google\.com\/maps/.test(h)) n = "click-google-maps";
    else if (/booking\.html|#booking/.test(h)) n = "click-booking-page";
    if (n) count(n);
  }, true);
})();

// آلبوم: «دیدن بیشتر»، فیلتر بیماری‌ها و پنجرهٔ پروندهٔ بیماری
(function () {
  var cs = document.getElementById("casheet");
  document.addEventListener("click", function (e) {
    var t = e.target, el;
    if (!t.closest) return;
    if ((el = t.closest("[data-more]"))) {
      var wrap = el.previousElementSibling;
      if (wrap) wrap.classList.add("open");
      el.hidden = true;
      return;
    }
    if ((el = t.closest(".chip[data-tag]"))) {
      var tag = el.getAttribute("data-tag"), chips = el.parentNode;
      var cb = el.closest(".grp-box"); if (cb) cb.classList.add("used");
      [].forEach.call(chips.querySelectorAll(".chip"), function (c) { c.classList.toggle("on", c === el); });
      var grid = (cb || chips).nextElementSibling;
      if (grid && grid.classList.contains("grp-sub")) grid = grid.nextElementSibling;
      if (grid) {
        grid.classList.toggle("filtered", !!tag);
        [].forEach.call(grid.querySelectorAll(".ccard, .acard"), function (c) { c.classList.toggle("tag-h", !!tag && c.getAttribute("data-tag") !== tag); });
        var em = grid.nextElementSibling;
        if (em && em.classList.contains("cempty")) em.hidden = grid.querySelectorAll(".ccard:not(.tag-h)").length > 0;
      }
      return;
    }
    if (cs && (el = t.closest("[data-case]"))) {
      var d = el.parentNode.querySelector(".case-detail");
      var body = cs.querySelector(".cs-body");
      body.innerHTML = d.innerHTML;
      [].forEach.call(body.querySelectorAll(".dph"), function (p) { p.classList.add("ph"); });
      cs.hidden = false; document.body.classList.add("lb-open");
      return;
    }
    if (cs && !cs.hidden && (t === cs || (t.closest(".sheet-x") && cs.contains(t)))) {
      cs.hidden = true; document.body.classList.remove("lb-open");
      cs.querySelector(".cs-body").innerHTML = "";
    }
  });
  document.addEventListener("keydown", function (e) {
    var lb = document.getElementById("lb");
    if (e.key === "Escape" && cs && !cs.hidden && (!lb || lb.hidden)) {
      cs.hidden = true; document.body.classList.remove("lb-open");
      cs.querySelector(".cs-body").innerHTML = "";
    }
  });
})();

// تصویر حساس: تار تا وقتی بیننده «نمایش» را بزند
(function () {
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".sens-btn") : null;
    if (!b) return;
    var w = b.parentNode, ph = w.querySelector(".ph");
    w.classList.add("on");
    if (ph && ph.getAttribute("data-g")) ph.setAttribute("data-group", ph.getAttribute("data-g"));
    b.parentNode.removeChild(b);
  });
})();

// سرفصل‌های مقاله: رفتن به بخش مورد نظر (بدون تغییر آدرس صفحه)
(function () {
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".toc-b") : null;
    if (!b) return;
    var root = b.closest(".pg") || document;
    var t = root.querySelector('[id="' + b.getAttribute("data-scroll") + '"]');
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();

// دسته‌بندی مقاله‌ها: گونه ← دسته ← مقاله‌ها
(function () {
  var sec = document.getElementById("articles-all");
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t.closest) return;
    var chip = t.closest(".grp-chips:not(.case-chips) .chip"), tile = t.closest("button.cat-tile"), back = t.closest(".back-cats");
    if (!chip && !tile && !back) return;
    var root = (chip || tile || back).closest("section") || document;
    var chips = root.querySelector(".grp-chips"), head = root.querySelector(".list-head"), list = root.querySelector(".agrid[data-list]");
    var panels = root.querySelectorAll(".cat-panel");
    function curGrp() { return chips.querySelector(".chip.on").getAttribute("data-grp"); }
    function homeList() { if (head.nextSibling !== list) head.parentNode.insertBefore(list, head.nextSibling); }
    function showPanel(g) {
      homeList();
      [].forEach.call(panels, function (p) { p.hidden = p.getAttribute("data-grp-panel") !== g; });
      head.hidden = true; list.hidden = true;
      [].forEach.call(root.querySelectorAll("button.cat-tile.open"), function (x) { x.classList.remove("open"); });
    }
    if (chip && chip.classList.contains("on")) {
      homeList();
      try { sessionStorage.removeItem("learnState"); } catch (err) {}
      chip.classList.remove("on");
      [].forEach.call(panels, function (p) { p.hidden = true; });
      head.hidden = true; list.hidden = true;
      return;
    }
    if (chip) {
      var gb = chips.closest(".grp-box"); if (gb) gb.classList.add("used");
      [].forEach.call(chips.querySelectorAll(".chip"), function (c) { c.classList.toggle("on", c === chip); });
      showPanel(chip.getAttribute("data-grp"));
      try { sessionStorage.setItem("learnState", JSON.stringify({ g: chip.getAttribute("data-grp") })); } catch (err) {}
    } else if (back) {
      showPanel(curGrp());
    } else if (tile) {
      var g = curGrp(), cat = tile.getAttribute("data-cat");
      var wasOpen = tile.classList.contains("open");
      [].forEach.call(root.querySelectorAll("button.cat-tile"), function (x) { x.classList.remove("open"); });
      head.hidden = true;
      if (wasOpen) { list.hidden = true; homeList(); try { sessionStorage.setItem("learnState", JSON.stringify({ g: g })); } catch (err) {} return; }
      tile.classList.add("open");
      [].forEach.call(list.querySelectorAll(".acard"), function (c) {
        var ok = c.getAttribute("data-group") === g && c.getAttribute("data-topic") === cat;
        c.classList.toggle("grp-h", !ok);
      });
      list.hidden = false;
      list.setAttribute("data-n", String(list.querySelectorAll(".acard:not(.grp-h)").length));
      tile.parentNode.insertBefore(list, tile.nextSibling);
      try { tile.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (err) {}
      try { sessionStorage.setItem("learnState", JSON.stringify({ g: g, c: cat })); } catch (err) {}
    }
  });
})();

// برگشت از مقاله: گونه و دسته‌ای که باز بود دوباره باز می‌شود
(function () {
  function go() {
    var sec = document.getElementById("articles-all"); if (!sec || !sec.querySelector(".grp-chips")) return;
    var st = null; try { st = JSON.parse(sessionStorage.getItem("learnState") || "null"); } catch (err) {}
    if (!st || !st.g) return;
    var chip = sec.querySelector('.grp-chips .chip[data-grp="' + st.g + '"]'); if (!chip || chip.classList.contains("on")) return;
    chip.click();
    if (st.c) { var t = sec.querySelector('.cat-panel:not([hidden]) button.cat-tile[data-cat="' + st.c + '"]'); if (t) t.click(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  window.addEventListener("pageshow", function (e) { if (e.persisted) return; });
})();

// نوار عکس‌ها: کشیدن با موس (با انگشت خودش اسکرول می‌شود)
(function () {
  document.querySelectorAll("[data-strip]").forEach(function (el) {
    var down = false, sx = 0, ss = 0, moved = false;
    el.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; sx = e.clientX; ss = el.scrollLeft; el.classList.add("drag");
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = ss - dx;
    });
    window.addEventListener("pointerup", function () { if (!down) return; down = false; el.classList.remove("drag"); });
    el.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    el.addEventListener("dragstart", function (e) { e.preventDefault(); });
  });
})();

// هدیه به کوچولوها: اعلان کوچک ← پنجرهٔ چرخ
(function () {
  var root = document.querySelector("[data-gift]"); if (!root) return;
  document.body.appendChild(root); root.hidden = false;
  var toast = root.querySelector("[data-gift-toast]"), fab = root.querySelector("[data-gift-fab]"), modal = root.querySelector("[data-wheel-modal]");
  var box = root.querySelector("[data-wheel]"), rot = box.querySelector("[data-wheel-rot]"), btn = box.querySelector("[data-wheel-spin]"), res = box.querySelector("[data-wheel-res]");
  var SEGS = ["free", "d10", "consult", "d20", "retry", "d30"];
  var WEIGHTS = { free: 2, consult: 10, d10: 28, d20: 15, d30: 5, retry: 40 };
  var NAMES = { free: "ویزیت رایگان", consult: "مشاورهٔ آنلاین رایگان", d10: "۱۰٪ تخفیف ویزیت", d20: "۲۰٪ تخفیف ویزیت", d30: "۳۰٪ تخفیف ویزیت" };
  var KEY = "dm_wheel", DKEY = "dm_gift_dismiss", DAY = 86400000, VALID = 7 * DAY, SNOOZE = 7 * DAY, DELAY = 10000;
  var cur = 0, busy = false, timer = null;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "null") || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function fa(n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }); }
  function faDate(t) { try { return new Date(t).toLocaleDateString("fa-IR"); } catch (e) { return ""; } }
  function snoozed() { try { return Number(localStorage.getItem(DKEY) || 0) > Date.now(); } catch (e) { return false; } }
  function snooze() { try { localStorage.setItem(DKEY, String(Date.now() + SNOOZE)); } catch (e) {} }
  function pick(noRetry) {
    var ids = Object.keys(WEIGHTS).filter(function (k) { return !(noRetry && k === "retry"); });
    var sum = ids.reduce(function (a, k) { return a + WEIGHTS[k]; }, 0), r = Math.random() * sum;
    for (var i = 0; i < ids.length; i++) { r -= WEIGHTS[ids[i]]; if (r < 0) return ids[i]; }
    return ids[ids.length - 1];
  }
  function show(p) {
    res.hidden = false;
    if (p.id === "retry") { res.innerHTML = "<b>این بار نشد!</b><span>یک شانس دیگر دارید. دوباره بچرخانید.</span>"; return; }
    var html = "<b>تبریک! برندهٔ " + NAMES[p.id] + " شدید 🎉</b><span>کد جایزه: <bdi class=\"wheel-code\">" + p.code + "</bdi> · اعتبار تا " + faDate(p.exp) + "</span>";
    if (INFO.whatsapp) {
      var t = "سلام دکتر مساوات، در «هدیه به کوچولوها» سایت برندهٔ «" + NAMES[p.id] + "» شدم. کد جایزه: " + p.code + " (اعتبار تا " + faDate(p.exp) + ").";
      html += '<a class="btn small" target="_blank" rel="noopener" href="https://wa.me/' + INFO.whatsapp + "?text=" + encodeURIComponent(t) + '">دریافت جایزه از واتساپ</a>';
    }
    res.innerHTML = html;
  }
  function lock(msg) { btn.disabled = true; btn.textContent = msg; }
  function openModal() {
    clearTimeout(timer); toast.hidden = true; fab.hidden = true; modal.hidden = false; document.documentElement.classList.add("gift-open");
    try { btn.focus({ preventScroll: true }); } catch (e) {}
  }
  function closeAll() {
    if (busy) return;
    modal.hidden = true; toast.hidden = true; fab.hidden = false; document.documentElement.classList.remove("gift-open"); snooze();
  }
  var st = load(), now = Date.now();
  if (st.prize && st.prize.exp > now && st.prize.id !== "retry") show(st.prize);
  var usedToday = st.day === today() && st.used && !st.retry;
  if (usedToday) lock("فردا دوباره بچرخانید");
  // اعلان خودکار فقط وقتی لازم است
  if (usedToday || snoozed()) fab.hidden = false;
  else timer = setTimeout(function () { if (modal.hidden) toast.hidden = false; }, DELAY);
  root.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest("[data-gift-open]") || t.closest("[data-gift-fab]")) return openModal();
    if (t.closest("[data-gift-dismiss]")) return closeAll();
    if (t === modal) return closeAll();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeAll(); });
  function devId() {
    try { var d = localStorage.getItem("dm_dev"); if (!d) { d = Math.random().toString(36).slice(2, 14) + Date.now().toString(36); localStorage.setItem("dm_dev", d); } return d; } catch (e) { return "x" + Date.now().toString(36); }
  }
  function spinTo(id, make, remote) {
    var idxs = []; SEGS.forEach(function (x, i) { if (x === id) idxs.push(i); });
    var seg = idxs[Math.floor(Math.random() * idxs.length)], center = (seg + 0.5) * (360 / SEGS.length);
    var jitter = (Math.random() - 0.5) * 24;
    cur = cur + 360 * 6 + ((360 - ((cur + center + jitter) % 360)) % 360);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rot.style.transition = reduce ? "none" : "transform 4.6s cubic-bezier(.12,.6,.1,1)";
    rot.style.transform = "rotate(" + cur + "deg)";
    var done = function () {
      var prize = make();
      save({ day: today(), used: 1, retry: id === "retry" ? 1 : 0, prize: prize }); show(prize); busy = false;
      if (id === "retry") { btn.disabled = false; btn.textContent = "دوباره بچرخان"; } else lock("فردا دوباره بچرخانید");
    };
    if (reduce) done(); else setTimeout(done, 4800);
  }
  function localSpin(second) {
    var id = pick(second);
    spinTo(id, function () { return { id: id, code: "DL-" + fa(Math.floor(1000 + Math.random() * 9000)), exp: Date.now() + VALID }; });
  }
  function callApi(second) {
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
    return fetch(INFO.wheelApi + (INFO.wheelApi.indexOf("?") > -1 ? "&" : "?") + "action=spin&dev=" + encodeURIComponent(devId()), ctl ? { signal: ctl.signal } : {})
      .then(function (r) { clearTimeout(to); return r.json(); });
  }
  btn.addEventListener("click", function () {
    if (busy) return; var s = load();
    if (s.day === today() && s.used && !s.retry) return lock("فردا دوباره بچرخانید");
    var second = s.day === today() && s.used && s.retry;
    busy = true; btn.disabled = true; res.hidden = true;
    if (!INFO.wheelApi || !window.fetch) return localSpin(second);
    var label = btn.textContent; btn.textContent = "لحظه‌ای صبر کنید…";
    callApi(second).then(function (d) {
      btn.textContent = label;
      if (d && d.ok) return spinTo(d.id, function () { return { id: d.id, code: d.code, exp: d.exp }; });
      if (d && d.reason === "done") { busy = false; if (d.id && d.code) { save({ day: today(), used: 1, retry: 0, prize: { id: d.id, code: d.code, exp: d.exp } }); show({ id: d.id, code: d.code, exp: d.exp }); } return lock("فردا دوباره بچرخانید"); }
      if (d && d.reason === "busy") { busy = false; btn.disabled = false; res.hidden = false; res.innerHTML = "<b>امروز ظرفیت چرخ پر شد</b><span>فردا دوباره امتحان کنید.</span>"; return; }
      localSpin(second);
    }).catch(function () { btn.textContent = label; localSpin(second); });
  });
})();

// ابزارها: دکمه‌های انتخابی
document.addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest(".seg button") : null; if (!b) return;
  [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle("on", x === b); });
});
function toolNum(s) {
  return parseFloat(String(s || "").replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); }).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[٫,،]/g, "."));
}
function toolFa(n) { return String(n).replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; }).replace(".", "٫"); }

// ماشین‌حساب جیرهٔ غذایی
(function () {
  var root = document.querySelector("[data-diet]"); if (!root) return;
  var res = root.querySelector("[data-diet-res]"), ft = root.querySelector("#d-ft"), kcBox = root.querySelector("[data-kc]");
  function seg(name) { var b = root.querySelector('[data-seg="' + name + '"] .on'); return b ? b.getAttribute("data-v") : ""; }
  function v(id) { return root.querySelector("#" + id).value; }
  ft.addEventListener("change", function () { kcBox.hidden = ft.value !== "custom"; });
  root.querySelector("[data-diet-go]").addEventListener("click", function () {
    var sp = seg("sp"), neu = seg("neu") === "1", age = v("d-age"), act = v("d-act"), bc = v("d-bc"), w = toolNum(v("d-w"));
    res.hidden = false;
    if (!(w > 0)) { res.innerHTML = "<b>وزن را وارد کنید</b><span>وزن پت را به کیلوگرم بنویسید.</span>"; return; }
    var kc = ft.value === "custom" ? toolNum(v("d-kc")) : Number(ft.value);
    if (!(kc >= 30)) { res.innerHTML = "<b>انرژی غذا را وارد کنید</b><span>عدد کیلوکالری در ۱۰۰ گرم را از روی بستهٔ غذا بنویسید.</span>"; return; }
    var over = bc === "over" || bc === "obese";
    var bw = bc === "over" ? w * 0.9 : bc === "obese" ? w * 0.8 : w;
    var rer = bw < 2 ? 30 * bw + 70 : 70 * Math.pow(bw, 0.75), f;
    if (sp === "dog") f = age === "p4" ? 3.0 : age === "grow" ? 2.0 : age === "adult" ? (neu ? 1.6 : 1.8) : (neu ? 1.4 : 1.6);
    else f = age === "p4" ? 2.5 : age === "grow" ? 2.0 : age === "adult" ? (neu ? 1.2 : 1.4) : (neu ? 1.1 : 1.2);
    if (over) f = sp === "dog" ? 1.0 : 0.8;
    else if (age === "adult" || age === "senior") { if (act === "low") f *= 0.9; if (act === "high") f *= 1.15; }
    var kcal = rer * f; if (bc === "thin") kcal *= 1.1;
    var g = kcal / kc * 100, lo = g * 0.9, hi = g * 1.1;
    var meals = age === "p4" ? 4 : age === "grow" ? 3 : (sp === "dog" ? 2 : 3);
    var r = function (x) { return toolFa(Math.round(x / 5) * 5); };
    var notes = ["وزن پت را هر ۲ تا ۴ هفته بگیرید و اگر بالا یا پایین رفت، مقدار را حدود ۱۰٪ تنظیم کنید.", "اگر تنقلات می‌دهید، حدود ۱۰٪ انرژی روزانه را از غذای اصلی کم کنید."];
    if (over) notes.unshift("برای کاهش وزن، مقدار بر پایهٔ وزن هدف تقریبی حساب شد. وزن هدف و سرعت کاهش را با دکتر مشخص کنید؛ گرسنگی دادن، به‌ویژه به گربه، خطرناک است.");
    if (bc === "thin") notes.unshift("پت لاغر ابتدا باید معاینه شود تا بیماری پشت لاغری نباشد.");
    if (age === "p4") notes.unshift("تولهٔ زیر ۴ ماه را در ۳ تا ۴ وعده غذا بدهید و رشدش را کنترل کنید.");
    var perMeal = g / meals;
    res.innerHTML = '<span class="tr-k">مقدار تقریبی غذا در روز</span><b class="tr-n">حدود ' + r(g) + ' گرم</b><span>(بین ' + r(lo) + ' تا ' + r(hi) + ' گرم)</span>' +
      '<span>انرژی روزانه: حدود ' + toolFa(Math.round(kcal / 10) * 10) + ' کیلوکالری</span>' +
      '<span>پیشنهاد: ' + toolFa(meals) + ' وعده، هر وعده حدود ' + r(perMeal) + ' گرم</span>' +
      '<ul class="plain tr-notes">' + notes.map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ul>";
    if (INFO.whatsapp) {
      var t = "سلام دکتر مساوات، با ماشین‌حساب جیرهٔ سایت برای " + (sp === "dog" ? "سگ" : "گربه") + " " + toolFa(w) + " کیلویی حدود " + r(g) + " گرم غذا در روز درآمد. ممکن است نظرتان را بگویید؟";
      res.innerHTML += '<a class="btn small" target="_blank" rel="noopener" href="https://wa.me/' + INFO.whatsapp + "?text=" + encodeURIComponent(t) + '">پرسیدن از دکتر دربارهٔ این مقدار</a>';
    }
  });
})();

// دفترچهٔ سلامت پت
(function () {
  var root = document.querySelector("[data-hb]"); if (!root) return;
  // دکتر و مراجع حافظهٔ جدا دارند: پت‌هایی که دکتر در این مرورگر باز می‌کند روی صفحهٔ عمومی دفترچه دیده نمی‌شود
  try { if (window.navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)) document.documentElement.classList.add("hb-standalone"); } catch (e) {}
  var ISDRP = document.body.classList.contains("hb-drpage"), KEY = ISDRP ? "dm_hb_drdb" : "dm_hb", TMPKEY = "dm_hb_tmp";
  var MON = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
  var PLACES = ["مطب دکتر مساوات", "کلینیک ژیوان، تجریش", "کلینیک ژیوان، هروی", "تهران پت کلینیک، تهرانپارس", "ویزیت در منزل"];
  var DOG_VT = ["۴گانه سگ", "۵گانه سگ", "۶گانه سگ", "۷گانه سگ", "۸گانه سگ", "۹گانه سگ", "۱۰گانه سگ", "هاری", "بوردتلا (سرفهٔ کنل)", "لپتوسپیروز", "کرونا ویروس سگ"];
  var CAT_VT = ["۳گانه گربه", "۴گانه گربه", "هاری"];
  var CAT_VT_LEGACY = ["۳گانه گربه (FVRCP)", "۴گانه گربه", "لوسمی گربه (FeLV)", "هاری", "کلامیدیا گربه"];   // فقط برای سازگاری لینک‌های قدیمی
  var DOG_VB = ["Nobivac", "Vanguard", "Eurican", "Hexadog", "Duramune", "Recombitek", "Biocan", "Canigen", "Rabisin", "Defensor"];
  var CAT_VB = ["Nobivac Tricat", "Biofel", "Felocell", "Purevax", "Feligen", "Eurifel", "Rabisin", "Defensor"];
  var INT_B = ["Drontal", "Milbemax", "Panacur", "Caniverm", "Pyrantel (ژنریک)"];
  var EXT_B = ["Frontline", "Advantix", "Bravecto", "NexGard", "Simparica", "Revolution", "Seresto", "Broadline"];
  var WTIC = '<svg class="hb-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3.5" width="18" height="17" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 9.2a4 4 0 0 1 8 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 9.2l1.7-1.9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><text x="12" y="17.2" text-anchor="middle" font-size="6" font-weight="700" fill="currentColor" font-family="sans-serif">kg</text></svg>';
  var DRUGS = ["Pimobendan", "Furosemide", "Enalapril", "Benazepril", "Spironolactone", "Amoxicillin", "Amoxicillin-Clavulanate", "Cephalexin", "Metronidazole", "Doxycycline", "Prednisolone", "Meloxicam", "Omeprazole", "Famotidine", "Ondansetron", "Maropitant", "Gabapentin", "Levothyroxine"];
  var FREQ = ["روزی ۱ بار", "روزی ۲ بار", "روزی ۳ بار", "روزی ۴ بار", "یک روز در میان", "هفته‌ای یک بار", "در صورت نیاز"];
  var HOW = ["با غذا", "ناشتا", "نیم ساعت قبل از غذا", "بعد از غذا", "هر زمان"];
  var DUR = ["۳ روز", "۵ روز", "۷ روز", "۱۰ روز", "۱۴ روز", "۲۱ روز", "۱ ماه", "۳ ماه", "دائمی"];
  var DURD = { "۳ روز": 3, "۵ روز": 5, "۷ روز": 7, "۱۰ روز": 10, "۱۴ روز": 14, "۲۱ روز": 21, "۱ ماه": 30, "۳ ماه": 90 };
  function F(id, label, o) { o = o || {}; o.id = id; o.label = label; return o; }
  function bySp(d, c) { return function (sp) { return sp === "سگ" ? d : sp === "گربه" ? c : []; }; }
  function fx(l) { return function () { return l; }; }
  // هر نوع: فیلدهای مناسب خودش (req: الزامی)
  var CFG = {
    "واکسن": { ic: "💉", k: "vax", title: "واکسیناسیون", f: [F("name", "نوع واکسن", { sel: bySp(DOG_VT, CAT_VT), req: 1, ph: "نام یا نوع واکسن" }), F("brand", "برند واکسن", { sel: bySp(DOG_VB, CAT_VB), req: 1, ph: "نام برند" }), F("serial", "سریال‌نامبر (Lot / Batch)", { req: 1, ltr: 1, ph: "مثلاً A12345" })] },
    "ضدانگل داخلی": { ic: "🪱", k: "par", f: [F("name", "نوع دارو", { sel: fx(["قرص", "شربت یا سوسپانسیون", "قطرهٔ پشتی", "خمیر یا پودر", "تزریقی"]) }), F("brand", "برند", { sel: fx(INT_B), ph: "نام برند" }), F("serial", "سریال‌نامبر (Lot / Batch)", { ltr: 1, ph: "مثلاً A12345" }), F("extra", "دوز")] },
    "ضدانگل خارجی (کک و کنه)": { ic: "🛡️", k: "par", f: [F("name", "نوع محصول", { sel: fx(["قطرهٔ پشتی", "قرص", "اسپری", "قلاده", "شامپوی ضدانگل"]) }), F("brand", "برند", { sel: fx(EXT_B), ph: "نام برند" }), F("serial", "سریال‌نامبر (Lot / Batch)", { ltr: 1, ph: "مثلاً A12345" })] },
    "ویزیت": { ic: "🩺", k: "vis", f: [F("name", "دلیل مراجعه", { sel: fx(["معاینهٔ عمومی", "چکاپ سالانه", "بیماری یا مشکل", "کنترل بعد از درمان", "مشاورهٔ آنلاین", "ویزیت در منزل"]) }), F("place", "محل ویزیت", { sel: fx(PLACES), ph: "نام کلینیک یا دامپزشک" }), F("extra", "توضیح (علامت یا تشخیص)")] },
    "وزن": { ic: WTIC, k: "wt", weight: true, f: [F("extra", "توضیح")] },
    "دارو": { ic: "💊", k: "oth", noNext: true, dateLabel: "تاریخ شروع مصرف", f: [F("name", "نام دارو", { sel: fx(DRUGS), req: 1, ph: "نام دارو" }), F("extra", "دوز مصرف", { req: 1, ph: "مثلاً ۲.۵ mg یا ۱ قرص" }), F("freq", "دفعات مصرف", { sel: fx(FREQ), req: 1 }), F("how", "نحوه مصرف", { sel: fx(HOW) }), F("dur", "مدت مصرف", { sel: fx(DUR), req: 1 })] },
    "عقیم‌سازی": { ic: "✂️", k: "vis", f: [F("name", "نوع", { sel: fx(["عقیم‌سازی ماده", "اخته (نر)"]) }), F("place", "کلینیک یا جراح", { sel: fx(PLACES), ph: "نام کلینیک یا جراح" }), F("extra", "توضیح")] },
    "آزمایش": { ic: "🧪", k: "vis", f: [F("name", "نوع آزمایش", { sel: fx(["آزمایش خون", "آزمایش ادرار", "آزمایش مدفوع", "تست سریع", "سونوگرافی یا رادیوگرافی"]) }), F("extra", "نتیجه یا یادداشت")] },
    "سایر": { ic: "📝", k: "oth", f: [F("name", "عنوان", { req: 1 }), F("extra", "توضیح")] }
  };
  var ORDER = ["واکسن", "ضدانگل داخلی", "ضدانگل خارجی (کک و کنه)", "ویزیت", "وزن", "دارو", "عقیم‌سازی", "آزمایش", "سایر"];
  function tl(t) { return (cfg(t).title || t).replace(" (کک و کنه)", ""); }
  var qrLib = (function () { var qrcode=function(){var t=function(t,r){var e=t,n=c[r],o=null,a=0,u=null,i=[],f={},g=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(a=4*e+17),l(0,0),l(a-7,0),l(0,a-7),s(),h(),d(t,r),e>=7&&v(t),null==u&&(u=w(e,n,i)),p(u,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||a<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||a<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<a-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<a-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=A.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var a=t[r],u=t[n];if(null==o[a][u])for(var i=-2;i<=2;i+=1)for(var f=-2;f<=2;f+=1)o[a+i][u+f]=-2==i||2==i||-2==f||2==f||0==i&&0==f}},v=function(t){for(var r=A.getBCHTypeNumber(e),n=0;n<18;n+=1){var u=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+a-8-3]=u}for(n=0;n<18;n+=1){u=!t&&1==(r>>n&1);o[n%3+a-8-3][Math.floor(n/3)]=u}},d=function(t,r){for(var e=n<<3|r,u=A.getBCHTypeInfo(e),i=0;i<15;i+=1){var f=!t&&1==(u>>i&1);i<6?o[i][8]=f:i<8?o[i+1][8]=f:o[a-15+i][8]=f}for(i=0;i<15;i+=1){f=!t&&1==(u>>i&1);i<8?o[8][a-i-1]=f:i<9?o[8][15-i-1+1]=f:o[8][15-i-1]=f}o[a-8][8]=!t},p=function(t,r){for(var e=-1,n=a-1,u=7,i=0,f=A.getMaskFunction(r),g=a-1;g>0;g-=2)for(6==g&&(g-=1);;){for(var c=0;c<2;c+=1)if(null==o[n][g-c]){var l=!1;i<t.length&&(l=1==(t[i]>>>u&1)),f(n,g-c)&&(l=!l),o[n][g-c]=l,-1==(u-=1)&&(i+=1,u=7)}if((n+=e)<0||a<=n){n-=e,e=-e;break}}},w=function(t,r,e){for(var n=M.getRSBlocks(t,r),o=C(),a=0;a<e.length;a+=1){var u=e[a];o.put(u.getMode(),4),o.put(u.getLength(),A.getLengthInBits(u.getMode(),t)),u.write(o)}var i=0;for(a=0;a<n.length;a+=1)i+=n[a].dataCount;if(o.getLengthInBits()>8*i)throw"code length overflow. ("+o.getLengthInBits()+">"+8*i+")";for(o.getLengthInBits()+4<=8*i&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*i||(o.put(236,8),o.getLengthInBits()>=8*i));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,a=new Array(r.length),u=new Array(r.length),i=0;i<r.length;i+=1){var f=r[i].dataCount,g=r[i].totalCount-f;n=Math.max(n,f),o=Math.max(o,g),a[i]=new Array(f);for(var c=0;c<a[i].length;c+=1)a[i][c]=255&t.getBuffer()[c+e];e+=f;var l=A.getErrorCorrectPolynomial(g),h=b(a[i],l.getLength()-1).mod(l);for(u[i]=new Array(l.getLength()-1),c=0;c<u[i].length;c+=1){var s=c+h.getLength()-u[i].length;u[i][c]=s>=0?h.getAt(s):0}}var v=0;for(c=0;c<r.length;c+=1)v+=r[c].totalCount;var d=new Array(v),p=0;for(c=0;c<n;c+=1)for(i=0;i<r.length;i+=1)c<a[i].length&&(d[p]=a[i][c],p+=1);for(c=0;c<o;c+=1)for(i=0;i<r.length;i+=1)c<u[i].length&&(d[p]=u[i][c],p+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=L(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=D(t);break;case"Kanji":e=qrKanji(t);break;default:throw"mode:"+r}i.push(e),u=null},f.isDark=function(t,r){if(t<0||a<=t||r<0||a<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return a},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=M.getRSBlocks(t,n),o=C(),a=0;a<i.length;a++){var u=i[a];o.put(u.getMode(),4),o.put(u.getLength(),A.getLengthInBits(u.getMode(),t)),u.write(o)}var c=0;for(a=0;a<r.length;a++)c+=r[a].dataCount;if(o.getLengthInBits()<=8*c)break}e=t}g(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){g(!0,e);var n=A.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var a,u,i,g,c=f.getModuleCount()*t+2*r,l="";for(g="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+c+'px" height="'+c+'px"',l+=' viewBox="0 0 '+c+" "+c+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+k([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+k(n.id)+'">'+k(n.text)+"</title>":"",l+=e.text?'<description id="'+k(e.id)+'">'+k(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',u=0;u<f.getModuleCount();u+=1)for(i=u*t+r,a=0;a<f.getModuleCount();a+=1)f.isDark(u,a)&&(l+="M"+(a*t+r)+","+i+g);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return createDataURL(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var a=Math.floor((r-n)/t),u=Math.floor((e-n)/t);return f.isDark(u,a)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=k(e),o+='"'),o+="/>"};var k=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,a,u=1*f.getModuleCount()+2*t,i=t,g=u-t,c={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<u;r+=2){for(n=Math.floor((r-i)/1),o=Math.floor((r+1-i)/1),e=0;e<u;e+=1)a="█",i<=e&&e<g&&i<=r&&r<g&&f.isDark(n,Math.floor((e-i)/1))&&(a=" "),i<=e&&e<g&&i<=r+1&&r+1<g&&f.isDark(o,Math.floor((e-i)/1))?a+=" ":a+="█",h+=t<1&&r+1>=g?l[a]:c[a];h+="\n"}return u%2&&t>0?h.substring(0,h.length-u-1)+Array(u+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,a,u=f.getModuleCount()*t+2*r,i=r,g=u-r,c=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<u;e+=1){for(o=Math.floor((e-i)/t),s="",n=0;n<u;n+=1)a=1,i<=n&&n<g&&i<=e&&e<g&&f.isDark(o,Math.floor((n-i)/t))&&(a=0),s+=a?c:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=base64DecodeInputStream(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,a={};;){var u=e.read();if(-1==u)break;var i=n(),f=n()<<8|n();a[String.fromCharCode(u<<8|i)]=f,o+=1}if(o!=r)throw o+" != "+r;return a}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var a=t.charCodeAt(o);if(a<128)r.push(a);else{var u=e[t.charAt(o)];"number"==typeof u?(255&u)==u?r.push(u):(r.push(u>>>8),r.push(255&u)):r.push(n)}}return r}};var r,e,n,o,a,u=1,i=2,f=4,g=8,c={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,p=5,w=6,k=7,A=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,a=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;a(r)-a(e)>=0;)r^=e<<a(r)-a(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;a(r)-a(n)>=0;)r^=n<<a(r)-a(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case p:return function(t,r){return t*r%2+t*r%3==0};case w:return function(t,r){return(t*r%2+t*r%3)%2==0};case k:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=b([1],0),e=0;e<t;e+=1)r=r.multiply(b([1,y.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case u:return 10;case i:return 9;case f:case g:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case u:return 12;case i:return 11;case f:return 16;case g:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case u:return 14;case i:return 13;case f:return 16;case g:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var a=0,u=t.isDark(n,o),i=-1;i<=1;i+=1)if(!(n+i<0||r<=n+i))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==i&&0==f||u==t.isDark(n+i,o+f)&&(a+=1);a>5&&(e+=3+a-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var g=0;t.isDark(n,o)&&(g+=1),t.isDark(n+1,o)&&(g+=1),t.isDark(n,o+1)&&(g+=1),t.isDark(n+1,o+1)&&(g+=1),0!=g&&4!=g||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var c=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(c+=1);return e+=Math.abs(100*c/r/r-50)/5*10},o),y=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function b(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=y.gexp(y.glog(n.getAt(e))+y.glog(t.getAt(o)));return b(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=y.glog(n.getAt(0))-y.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=y.gexp(y.glog(t.getAt(o))+r);return b(e,0).mod(t)}};return n}var M=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case c.L:return t[4*(r-1)+0];case c.M:return t[4*(r-1)+1];case c.Q:return t[4*(r-1)+2];case c.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var a=o.length/3,u=[],i=0;i<a;i+=1)for(var f=o[3*i+0],g=o[3*i+1],l=o[3*i+2],h=0;h<f;h+=1)u.push(r(g,l));return u},e}(),C=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},L=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+a(t.charAt(e));return r},a=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=i,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},D=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)};; return qrcode; })();
  qrLib.stringToBytes = qrLib.stringToBytesFuncs["UTF-8"];
  var STAT = ["واکسن", "ضدانگل داخلی", "ضدانگل خارجی (کک و کنه)", "ویزیت"];
  var TABS = [["به تفکیک نوع", null], ["واکسن", ["واکسن"]], ["ضدانگل", ["ضدانگل داخلی", "ضدانگل خارجی (کک و کنه)"]], ["ویزیت", ["ویزیت"]], ["آزمایش", ["آزمایش"]], ["عقیم‌سازی", ["عقیم‌سازی"]], ["دارو", ["دارو"]], ["وزن", ["وزن"]], ["سایر", ["سایر"]]];
  var SPEN = { "سگ": "Dog", "گربه": "Cat", "پرنده": "Bird", "دیگر": "Other" };
  var BRE = [["ژرمن شپرد", "German Shepherd"], ["گلدن", "Golden Retriever"], ["لابرادور", "Labrador Retriever"], ["هاسکی", "Husky"], ["پاگ", "Pug"], ["پودل", "Poodle"], ["شیتزو", "Shih Tzu"], ["پامرانین", "Pomeranian"], ["اسپیتز", "Spitz"], ["چیواوا", "Chihuahua"], ["یورکشایر", "Yorkshire Terrier"], ["بولداگ", "Bulldog"], ["روتوایلر", "Rottweiler"], ["دوبرمن", "Doberman"], ["مالتیز", "Maltese"], ["کوکر", "Cocker Spaniel"], ["بیگل", "Beagle"], ["سامویید", "Samoyed"], ["تریر", "Terrier"], ["شیرازی", "Persian"], ["پرشین", "Persian"], ["هیمالیایی", "Himalayan"], ["اسکاتیش", "Scottish Fold"], ["بریتیش", "British Shorthair"], ["سیامی", "Siamese"], ["مین کون", "Maine Coon"], ["بنگال", "Bengal"], ["رگدال", "Ragdoll"], ["آنگورا", "Turkish Angora"], ["DSH", "Domestic Shorthair"], ["بومی", "Domestic Shorthair"], ["خیابانی", "Domestic Shorthair"], ["مخلوط", "Mixed"], ["خورشیدی", "Sun Conure"], ["کاسکو", "African Grey"], ["عروس هلندی", "Cockatiel"], ["مرغ عشق", "Lovebird"], ["مینا", "Myna"], ["قناری", "Canary"], ["فنچ", "Finch"], ["کاکادو", "Cockatoo"], ["ماکائو", "Macaw"]];
  function normFa(s) { return String(s || "").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u200f]/g, "").replace(/\s+/g, " ").trim(); }
  var BR = {
    "سگ": [["ژرمن شپرد", "German Shepherd"], ["گلدن ریتریور", "Golden Retriever"], ["لابرادور", "Labrador Retriever"], ["هاسکی", "Husky"], ["پاگ", "Pug"], ["پودل", "Poodle"], ["شیتزو", "Shih Tzu"], ["پامرانین", "Pomeranian"], ["اسپیتز", "Spitz"], ["چیواوا", "Chihuahua"], ["یورکشایر", "Yorkshire Terrier"], ["بولداگ", "Bulldog"], ["روتوایلر", "Rottweiler"], ["دوبرمن", "Doberman"], ["مالتیز", "Maltese"], ["کوکر اسپانیل", "Cocker Spaniel"], ["بیگل", "Beagle"], ["سامویید", "Samoyed"], ["تریر", "Terrier"], ["مخلوط", "Mixed Breed"]],
    "گربه": [["شیرازی (پرشین)", "Persian"], ["هیمالیایی", "Himalayan"], ["اسکاتیش فولد", "Scottish Fold"], ["بریتیش شورت‌هر", "British Shorthair"], ["سیامی", "Siamese"], ["مین‌کون", "Maine Coon"], ["بنگال", "Bengal"], ["رگدال", "Ragdoll"], ["آنگورا", "Turkish Angora"], ["DSH (بومی خانگی)", "Domestic Shorthair"], ["مخلوط", "Mixed Breed"]],
    "پرنده": [["طوطی خورشیدی", "Sun Conure"], ["کاسکو (خاکستری آفریقایی)", "African Grey"], ["عروس هلندی", "Cockatiel"], ["مرغ عشق", "Lovebird"], ["مینا", "Myna"], ["قناری", "Canary"], ["فنچ", "Finch"], ["کاکادو", "Cockatoo"], ["ماکائو", "Macaw"]],
    "دیگر": []
  };
  function breedEn(s) { var n0 = normFa(s), k, i; for (k in BR) for (i = 0; i < BR[k].length; i++) if (normFa(BR[k][i][0]) === n0) return BR[k][i][1]; return breedEn0(s); }
  function breedEn0(s) { var n = normFa(s); if (!n) return ""; for (var i = 0; i < BRE.length; i++) if (n.indexOf(normFa(BRE[i][0])) > -1) return BRE[i][1]; return ""; }
  var SPE = { "سگ": "🐶", "گربه": "🐱", "پرنده": "🐦", "دیگر": "🐾" };
  var curType = "واکسن", curTab = 0, xTouched = false, editId = null, showAll = false, asc = false, JD = {};
  function q(s) { return root.querySelector(s) || (/drbar|drbadge|drbtn|clock/.test(s) ? document.querySelector(s) : null); }
  document.addEventListener("click", function (e) { var hb = e.target.closest && e.target.closest(".hb-staffhdr [data-hb-drbtn]"); if (hb) { var gb = root.querySelector("[data-hb-drgate] [data-hb-drbtn]"); if (gb) gb.click(); } });
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // حریم خصوصی: صفحهٔ دکتر فقط در sessionStorage (تا بستن تب) نگه می‌دارد؛ در صفحهٔ عمومی، پت‌های «نمایش موقت» هم فقط تا بستن تب می‌مانند
  function readStore(st, key) { try { var d = JSON.parse(st.getItem(key) || "null"); if (d && d.pets && d.recs) return d; } catch (e) {} return null; }
  function load() {
    if (ISDRP) {
      var s = readStore(sessionStorage, KEY);
      if (!s) {   // بار اول بعد از این به‌روزرسانی: کپی‌های قدیمی پاک می‌شوند و فقط پت‌های ذخیره‌نشده روی سرور نگه داشته می‌شوند
        var lg = readStore(localStorage, "dm_hb_drdb") || readStore(localStorage, "dm_hb"); s = { pets: [], recs: [], cur: null, mem: {} };
        if (lg) { s.pets = lg.pets.filter(function (p) { return !(p.srv && p.srv.code); }); s.recs = lg.recs.filter(function (r) { return s.pets.some(function (p) { return p.id === r.pet; }); }); s.mem = lg.mem || {}; s.cur = s.pets[0] ? s.pets[0].id : null; }
        try { localStorage.removeItem("dm_hb_drdb"); localStorage.removeItem("dm_hb"); } catch (e) {}
      }
      s.pets.forEach(function (p) { p.tmp = 1; }); return s;
    }
    var d = readStore(localStorage, KEY) || { pets: [], recs: [], cur: null }, t = readStore(sessionStorage, TMPKEY);
    if (t) { t.pets.forEach(function (p) { p.tmp = 1; d.pets.push(p); }); d.recs = d.recs.concat(t.recs); if (!d.cur) d.cur = t.cur; }
    return d;
  }
  var db = load();
  function save() {
    try {
      if (ISDRP) { sessionStorage.setItem(KEY, JSON.stringify(db)); return; }
      var tids = {}; db.pets.forEach(function (p) { if (p.tmp) tids[p.id] = 1; });
      localStorage.setItem(KEY, JSON.stringify({ pets: db.pets.filter(function (p) { return !p.tmp; }), recs: db.recs.filter(function (r) { return !tids[r.pet]; }), cur: tids[db.cur] ? null : db.cur, mem: db.mem }));
      sessionStorage.setItem(TMPKEY, JSON.stringify({ pets: db.pets.filter(function (p) { return p.tmp; }), recs: db.recs.filter(function (r) { return tids[r.pet]; }), cur: tids[db.cur] ? db.cur : null }));
    } catch (e) { alert("ذخیره‌سازی در این مرورگر ممکن نیست."); }
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function ymd(d) { var p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
  function utc(s) { var a = s.split("-"); return Date.UTC(+a[0], +a[1] - 1, +a[2], 12); }
  function iso(ms) { var d = new Date(ms); var p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()); }
  function fd(s) { try { return new Date(utc(s)).toLocaleDateString("fa-IR", { timeZone: "UTC" }); } catch (e) { return s; } }
  function days(s) { return Math.round((utc(s) - utc(ymd(new Date()))) / 86400000); }
  // ---- تقویم شمسی با Intl ----
  var PF = new Intl.DateTimeFormat("en-u-ca-persian-nu-latn", { timeZone: "UTC", year: "numeric", month: "numeric", day: "numeric" });
  function g2j(s) { var o = {}; PF.formatToParts(new Date(utc(s))).forEach(function (p) { if (p.type === "year" || p.type === "month" || p.type === "day" || p.type === "relatedYear") o[p.type] = parseInt(p.value, 10); }); return [o.relatedYear || o.year, o.month, o.day]; }
  var F1 = {};
  function farv1(jy) { if (F1[jy]) return F1[jy]; var base = Date.UTC(jy + 621, 2, 17, 12); for (var k = 0; k < 8; k++) { var t = base + k * 86400000, j = g2j(iso(t)); if (j[0] === jy && j[1] === 1 && j[2] === 1) return (F1[jy] = t); } return (F1[jy] = Date.UTC(jy + 621, 2, 21, 12)); }
  function jLen(jy, jm) { return jm <= 6 ? 31 : jm <= 11 ? 30 : (farv1(jy + 1) - farv1(jy)) / 86400000 === 366 ? 30 : 29; }
  function j2g(jy, jm, jd) { return iso(farv1(jy) + ((jm <= 7 ? (jm - 1) * 31 : 186 + (jm - 7) * 30) + jd - 1) * 86400000); }
  function jToday() { return g2j(ymd(new Date())); }
  function addMonths(s, n) { var j = g2j(s || ymd(new Date())), m = j[1] - 1 + n, y = j[0] + Math.floor(m / 12); m = ((m % 12) + 12) % 12 + 1; return j2g(y, m, Math.min(j[2], jLen(y, m))); }
  function addDays(s, n) { return iso(utc(s || ymd(new Date())) + n * 86400000); }
  // ---- ورودی تاریخ شمسی ----
  function initJd(el, o) {
    o = o || {}; var cy = jToday()[0], y0 = o.minY != null ? cy + o.minY : cy - 3, y1 = cy + (o.maxY != null ? o.maxY : 5);
    var opt = o.optional ? '<option value="">—</option>' : "";
    var ys = opt, ms = opt;
    for (var y = y1; y >= y0; y--) ys += '<option value="' + y + '">' + toolFa(y) + "</option>";
    for (var m = 1; m <= 12; m++) ms += '<option value="' + m + '">' + MON[m - 1] + "</option>";
    el.innerHTML = '<select data-d aria-label="روز"></select><select data-m aria-label="ماه">' + ms + '</select><select data-y aria-label="سال">' + ys + "</select>";
    var sy = el.querySelector("[data-y]"), sm = el.querySelector("[data-m]"), sd = el.querySelector("[data-d]");
    function days_() { var y = +sy.value, m = +sm.value, cur = sd.value, n = y && m ? jLen(y, m) : 31, h = o.optional ? '<option value="">—</option>' : ""; for (var d = 1; d <= n; d++) h += '<option value="' + d + '">' + toolFa(d) + "</option>"; sd.innerHTML = h; if (cur && +cur <= n) sd.value = cur; }
    sy.addEventListener("change", days_); sm.addEventListener("change", days_); days_();
    var api = {
      get: function () { return sy.value && sm.value && sd.value ? j2g(+sy.value, +sm.value, +sd.value) : ""; },
      set: function (s) { if (!s) { sy.value = ""; sm.value = ""; days_(); sd.value = ""; return; } var j = g2j(s); sy.value = j[0]; sm.value = j[1]; days_(); sd.value = j[2]; },
      on: function (fn) { [sy, sm, sd].forEach(function (x) { x.addEventListener("change", fn); }); }
    };
    return api;
  }
  function curPet() { return db.pets.filter(function (p) { return p.id === db.cur; })[0] || db.pets[0]; }
  function dl(name, text, type) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function when(n) {
    if (n === 0) return "امروز"; if (n > 0) return toolFa(n) + " روز دیگر";
    var a = -n; if (a < 60) return toolFa(a) + " روز گذشته";
    var y = Math.floor(a / 365), m = Math.round((a % 365) / 30); if (m === 12) { y++; m = 0; }
    return (y ? toolFa(y) + " سال" : "") + (y && m ? " و " : "") + (m ? toolFa(m) + " ماه" : "") + " گذشته";
  }
  function cfg(t) { return CFG[t] || CFG["سایر"]; }
  function ageText(b) {
    if (!b) return ""; var d = -days(b); if (d < 0) return "";
    if (d < 60) return toolFa(Math.max(1, Math.round(d / 7))) + " هفته";
    var m = Math.floor(d / 30.4); if (m < 24) return toolFa(m) + " ماه";
    var y = Math.floor(m / 12), r = m % 12; return toolFa(y) + " سال" + (r ? " و " + toolFa(r) + " ماه" : "");
  }
  function suggest(type, dateStr, pet) {
    var young = false; if (pet && pet.birth) { var ad = Math.round((utc(dateStr) - utc(pet.birth)) / 86400000); young = ad >= 0 && ad < 112; }
    var sp = pet ? pet.species : "";
    if (type === "واکسن") { if (sp === "پرنده" || sp === "دیگر") return null; return young ? { d: 28, t: "۴ هفته بعد (دوز بعدی در دورهٔ توله یا بچه‌گربه)" } : { d: 365, t: "۱ سال بعد (یادآور سالانه)" }; }
    if (type === "ضدانگل داخلی") return young ? { d: 30, t: "۱ ماه بعد" } : { d: 90, t: "۳ ماه بعد" };
    if (type === "ضدانگل خارجی (کک و کنه)") return { d: 30, t: "۱ ماه بعد" };
    if (type === "وزن") return { d: 21, t: "۳ هفته بعد", manual: true };
    if (type === "عقیم‌سازی") return { d: 14, t: "۲ هفته بعد (کنترل زخم)" };
    return null;
  }
  // ---- برنامهٔ واکسن توله و بچه‌گربه ----
  function buildPlan(pet) {
    var dog = pet.species === "سگ", out = [], b = pet.birth; if (!b || (!dog && pet.species !== "گربه")) return out;
    var vac = dog ? [[8, "چندگانه سگ، نوبت اول"], [12, "چندگانه سگ، نوبت دوم"], [16, "چندگانه سگ، نوبت سوم"], [16, "هاری"], [52, "یادآور سالانه (چندگانه و هاری)"]]
      : [[8, "سه‌گانه گربه، نوبت اول"], [12, "سه‌گانه گربه، نوبت دوم"], [16, "سه‌گانه گربه، نوبت سوم"], [16, "هاری"], [52, "یادآور سالانه (سه‌گانه و هاری)"]];
    vac.forEach(function (v) { out.push({ id: uid(), type: "واکسن", label: v[1], date: addDays(b, v[0] * 7), done: false }); });
    [2, 4, 6, 8, 12, 16, 20, 24].forEach(function (w) { out.push({ id: uid(), type: "ضدانگل داخلی", label: "ضدانگل داخلی (دوره‌ای)", date: addDays(b, w * 7), done: false }); });
    var lim = addDays(ymd(new Date()), -14);
    return out.filter(function (x) { return x.date >= lim; });
  }
  function avatar(p, cls) { return p.photo ? '<img class="' + cls + '" src="' + p.photo + '" alt="' + esc(p.name) + '">' : '<span class="' + cls + '">' + (SPE[p.species] || "🐾") + "</span>"; }
  var GM = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function enDate(s) { var p = s.split("-"); return +p[2] + " " + GM[+p[1] - 1] + " " + p[0]; }
  function fl(s) { var j = g2j(s); return j[0] + "/" + j[1] + "/" + j[2]; }
  function qrText(cp) {
    function last(t, n) { return db.recs.filter(function (r) { return r.pet === cp.id && r.type === t; }).sort(function (x, y) { return x.date < y.date ? 1 : -1; }).slice(0, n); }
    function line(r) { return "- " + [r.brand, r.name || tl(r.type)].filter(Boolean).join(" · ") + (r.serial ? " Lot:" + r.serial : "") + (r.extra && !r.serial ? " (" + String(r.extra).slice(0, 24) + ")" : "") + ": " + fl(r.date) + " / " + r.date; }
    function nextOf(t) { var n = allRem().filter(function (r) { return r.pet === cp.id && r.type === t; })[0]; return n ? n.date : ""; }
    var lw = last("وزن", 1)[0], be = cp.breedEn || breedEn(cp.breed), o = [];
    o.push("HEALTH RECORD | شناسنامه سلامت" + (srvOf(cp) ? " | ID " + cp.srv.code + (cp.srv.auth ? " | Auth " + cp.srv.auth : "") : ""), cp.name + (cp.en ? " / " + cp.en : "") + ((cp.owner || cp.guardian) ? " | Guardian/سرپرست: " + (cp.owner || cp.guardian) : "") + "", (SPEN[cp.species] || cp.species || "") + (cp.breed ? " | " + cp.breed + (be ? " / " + be : "") : ""));
    if (cp.birth) o.push("Birth/تولد: " + fl(cp.birth) + " (" + cp.birth + ")");
    if (lw) o.push("Weight/وزن: " + lw.weight + " kg (" + lw.date + ")");
    [["واکسن", "Vaccines/واکسن", 3], ["ضدانگل داخلی", "Deworming/ضدانگل داخلی", 2], ["ضدانگل خارجی (کک و کنه)", "Flea-tick/ضدانگل خارجی", 2]].forEach(function (x) {
      var rs = last(x[0], x[2]); if (!rs.length) return; o.push(x[1] + ":"); rs.forEach(function (r) { o.push(line(r)); });
      var nd = nextOf(x[0]); if (nd) o.push("  Next/بعدی: " + fl(nd) + " / " + nd);
    });
    var v = last("ویزیت", 1)[0]; if (v) { o.push("Last visit/آخرین ویزیت: " + fl(v.date) + " / " + v.date); var nv = nextOf("ویزیت"); if (nv) o.push("  Next/بعدی: " + fl(nv)); }
    o.push("Dr. Niloofar Mosavat DVM", "drniloofarmosavat.ir");
    return o.join("\n");
  }
  function qrSvg(text) {
    var q; for (var t = text; t.length > 60; t = t.slice(0, -40)) { try { q = qrLib(0, "L"); q.addData(t, "Byte"); q.make(); break; } catch (e) { q = null; } }
    if (!q) return ""; var n = q.getModuleCount(), d = "", r, c;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (q.isDark(r, c)) d += "M" + (c + 3) + " " + (r + 3) + "h1v1h-1z";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + 6) + " " + (n + 6) + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }
  // QR جلد: به صفحهٔ اصالت‌سنجی می‌رود (کدها محرمانه نیستند)؛ برای پتی که روی سرور نیست، همان خلاصهٔ متنی
  function coverQr(cp) {
    var sv = srvOf(cp);
    if (sv) { var u = qrFromText("https://drniloofarmosavat.ir/verify.html?c=" + encodeURIComponent(sv.code) + (sv.auth ? "&a=" + encodeURIComponent(sv.auth) : "")); if (u) return u; }
    return qrSvg(qrText(cp));
  }
  function renderCover(cp) {
    var lw = db.recs.filter(function (r) { return r.pet === cp.id && r.weight; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0], rows = [];
    var gname = cp.owner || cp.guardian;
    rows.push(["سرپرست / Guardian", gname ? esc(gname) : '<span class="nil">—</span>']);
    function enp(s) { return s ? ' <span class="en">' + esc(s) + "</span>" : ""; }
    if (cp.species) rows.push(["گونه / Species", esc(cp.species) + enp(SPEN[cp.species])]);
    rows.push(["جنسیت / Sex", cp.sex ? esc(cp.sex) + enp(cp.sex === "نر" ? "Male" : "Female") : "نامشخص" + enp("Unknown")]);
    rows.push(["عقیم‌سازی / Neutered", cp.neut ? esc(cp.neut) + enp(cp.neut === "عقیم‌شده" ? "Yes" : "No") : "نامشخص" + enp("Unknown")]);
    var be = cp.breedEn || breedEn(cp.breed);
    if (cp.breed) rows.push(["نژاد / Breed", esc(cp.breed) + enp(be)]);
    if (cp.birth) rows.push(["تولد / Birth", esc(fd(cp.birth)) + enp(enDate(cp.birth))]);
    if (cp.birth && ageText(cp.birth)) rows.push(["سن / Age", esc(ageText(cp.birth))]);
    if (lw) rows.push(["وزن / Weight", toolFa(lw.weight) + " کیلوگرم" + enp(lw.weight + " kg")]);
    q("[data-hb-cover]").innerHTML = '<button type="button" class="hb-qr" data-hb-qr aria-label="نمایش QR شناسنامه">' + coverQr(cp) + '</button><small class="hb-cv-t">شناسنامهٔ سلامت<br><i>Health Record</i></small><div class="hb-cv-ic"><button type="button" class="hb-cv-icb" data-hb-cover-photo aria-label="تغییر عکس پت">' + avatar(cp, "hb-cv-img") + '<span class="hb-cam" aria-hidden="true">📷</span></button></div><b>' + esc(cp.name) + "</b>" + (cp.en ? '<span class="hb-cv-en" dir="ltr">' + esc(cp.en) + "</span>" : "") + (rows.length ? '<dl class="hb-id">' + rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>" : "");
  }
  // همهٔ یادآوری‌ها: نوبت‌های بعدی + برنامهٔ واکسن
  function allRem() {
    var out = [];
    var pm = {}; db.pets.forEach(function (p) { pm[p.id] = p; });
    db.recs.forEach(function (r) { var lc = ((pm[r.pet] || {}).lc || {})[r.id]; if (r.next && !r.closed && !lc && r.type !== "وزن" && !db.recs.some(function (x) { return x.pet === r.pet && x.type === r.type && x.id !== r.id && x.date >= r.next; })) out.push({ id: r.id, kind: "rec", pet: r.pet, type: r.type, label: [r.brand ? "<bdi>" + esc(r.brand) + "</bdi>" : "", r.name ? esc(r.name) : ""].filter(Boolean).join(" · "), html: 1, date: r.next }); });
    db.pets.forEach(function (p) { (p.plan || []).forEach(function (x) { if (!x.done && !(p.lc || {})[x.id]) out.push({ id: x.id, kind: "plan", pet: p.id, type: x.type, label: x.label, date: x.date }); }); });
    return out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }
  function render() {
    var pets = q("[data-hb-pets]"), main = q("[data-hb-main]"), pf = q("[data-hb-petform]");
    var noAcct = q("[data-hb-noacct]"), gate = q("[data-hb-drgate]");
    var dbar = q("[data-hb-drbar]"); if (dbar) dbar.hidden = false;   // نوار بالا همیشه دیده شود (دکمهٔ ورود/خروج)
    if (DRPAGE && srvOn() && !isDr()) { pets.innerHTML = ""; main.hidden = true; pf.hidden = true; if (noAcct) noAcct.hidden = true; if (gate) gate.hidden = false; document.documentElement.classList.remove("hb-has-pet"); return; }
    if (!db.pets.length) { var guest = srvOn() && !isDr(); pets.innerHTML = ""; main.hidden = true; pf.hidden = guest; if (noAcct) noAcct.hidden = !(guest && !DRPAGE); if (gate) gate.hidden = !(guest && DRPAGE); document.documentElement.classList.remove("hb-has-pet"); return; }
    if (noAcct) noAcct.hidden = true; if (gate) gate.hidden = true;
    var cp = curPet(); db.cur = cp.id;
    var hideOthers = linkPetId && !showOthers && !isDr() && db.pets.length > 1 && db.pets.some(function (x) { return x.id === linkPetId; });
    pets.innerHTML = (hideOthers ? db.pets.filter(function (p) { return p.id === linkPetId; }) : db.pets).map(function (p) { return '<button type="button" class="chip' + (p.id === cp.id ? " on" : "") + '" data-hb-pet="' + p.id + '">' + avatar(p, "hb-mini") + " " + esc(p.name) + "</button>"; }).join("") + (hideOthers ? '<button type="button" class="chip hb-others" data-hb-others>پت‌های دیگر من (' + toolFa(db.pets.length - 1) + ")</button>" : "") + (srvOn() && !isDr() ? "" : '<button type="button" class="chip" data-hb-newpet>＋ پت جدید</button>');
    main.hidden = !pf.hidden; if (!pf.hidden) return;
    var smb = q("[data-hb-smsbadge]"); if (smb) { smb.hidden = !isDr(); smb.className = "hb-smsbadge " + (cp.smsok ? "on" : "off"); smb.textContent = cp.smsok ? "📩 پیامک یادآور واکسن و ضدانگل: روشن ✅" : "📩 پیامک یادآور: خاموش (برای روشن‌کردن: ویرایش پت ← تیک رضایت)"; }
    renderCover(cp); var dcl = q("[data-hb-drcall]"); if (dcl) { var dnm = cp.owner || cp.guardian || "", dph = isDr() ? cp.phone || "" : ""; dcl.hidden = !(isDr() && (dnm || dph)); dcl.innerHTML = isDr() ? "<span>👤 سرپرست: <b>" + (dnm ? esc(dnm) : "—") + "</b></span>" + (dph ? '<a class="hb-call" dir="ltr" href="tel:' + esc(dph) + '">📞 ' + esc(dph) + "</a>" : "<small>شماره ثبت نشده</small>") : ""; } var tn = q("[data-hb-tmpnote]"); if (tn) tn.hidden = !(cp.tmp && !ISDRP);
    // کارت برنامهٔ واکسن
    var pl = q("[data-hb-plan]"), young = cp.birth && (cp.species === "سگ" || cp.species === "گربه") && -days(cp.birth) < 400, hasPlan = (cp.plan || []).length;
    if (young && !hasPlan) pl.innerHTML = '<div class="hb-plan-c"><b>برنامهٔ واکسن ' + (cp.species === "سگ" ? "توله‌سگ" : "بچه‌گربه") + "</b><p>با زدن دکمهٔ زیر، تاریخ نوبت‌های واکسن و ضدانگل بر اساس تاریخ تولد حساب می‌شود و به «یادآوری‌ها» اضافه می‌شود. تاریخ‌ها تقریبی‌اند و طبق نظر دامپزشک تنظیم کنید.</p><button type=\"button\" class=\"btn small primary\" data-hb-mkplan>📅 ساخت برنامهٔ واکسن و ضدانگل</button><details class=\"hb-det\"><summary>برنامه شامل چه چیزی است؟</summary><p>واکسن در هفتهٔ ۸، ۱۲ و ۱۶ (" + (cp.species === "سگ" ? "چندگانه سگ" : "سه‌گانه گربه") + ")، هاری در هفتهٔ ۱۶ و یادآور سالانه؛ ضدانگل داخلی در هفته‌های ۲، ۴، ۶، ۸، ۱۲، ۱۶، ۲۰ و ۲۴. بعد از ساخت، هر نوبت با «انجام شد» در دفترچه ثبت می‌شود و می‌توانید آن را به تقویم گوشی اضافه کنید. هر زمان خواستید «حذف برنامه» را بزنید.</p></details></div>";
    else if (!cp.birth && (cp.species === "سگ" || cp.species === "گربه")) pl.innerHTML = '<div class="hb-plan-c"><b>برنامهٔ واکسن توله و بچه‌گربه</b><p>با نوشتن تاریخ تولد، برنامهٔ پیشنهادی ساخته می‌شود.</p><button type="button" class="btn small" data-hb-edit-pet>نوشتن تاریخ تولد</button></div>';
    else pl.innerHTML = hasPlan ? '<div class="hb-plan-c ok"><span>برنامهٔ واکسن ' + (cp.species === "سگ" ? "توله‌سگ" : "بچه‌گربه") + ' فعال است.</span><button type="button" class="hb-lnk" data-hb-delplan>حذف برنامه</button></div>' : "";
    if (srvOn() && !isDr()) pl.innerHTML = "";
    var cpRem = allRem().filter(function (r) { return r.pet === cp.id; }), rl = "", skipV = cp.species === "پرنده" || cp.species === "دیگر", extra = 0;
    STAT.forEach(function (t) {
      if (t === "واکسن" && skipV) return;
      var k = cfg(t), items = cpRem.filter(function (r) { return r.type === t; }), seen = {}, shown = [];
      items.forEach(function (r) { var sk = r.kind === "rec" ? r.label : "plan"; if (showAll || !seen[sk]) { seen[sk] = 1; shown.push(r); } });
      extra += items.length - shown.length;
      if (!shown.length) {
        var had = db.recs.some(function (r) { return r.pet === cp.id && r.type === t; });
        rl += '<div class="hb-r none" data-hb-goto="' + esc(t) + '"><span class="hb-r-ic">' + k.ic + '</span><div class="hb-r-t"><b>' + esc(tl(t)) + (had ? ": نوبت بعدی تعیین نشده" : (locked(t) && t === "ویزیت" ? ": توسط دکتر ثبت می‌شود" : " ثبت نشده")) + "</b></div></div>";
        return;
      }
      shown.forEach(function (r) {
        var n = days(r.date);
        rl += '<div class="hb-r' + (n < 0 ? " late" : n <= 7 ? " soon" : "") + '" data-hb-goto="' + esc(r.type) + '"><span class="hb-r-ic">' + k.ic + '</span><div class="hb-r-t"><b>' + esc(r.type === "واکسن" ? "واکسن" : tl(r.type)) + (r.label ? " · " + (r.html ? r.label : esc(r.label)) : "") + "</b><small>" + fd(r.date) + (n <= 30 ? " · " + (n < 0 ? toolFa(-n) + " روز گذشته" : n === 0 ? "امروز" : toolFa(n) + " روز") : "") + '</small></div><span class="hb-r-b"><button type="button" data-hb-ics="' + r.kind + ":" + r.id + '" title="افزودن به تقویم" aria-label="افزودن به تقویم">📅</button>' + (locked(r.type) ? "" : '<button type="button" data-hb-done="' + r.kind + ":" + r.id + '" title="انجام شد" aria-label="انجام شد">✔</button>') + "</span></div>";
      });
    });
    q("[data-hb-rem]").innerHTML = "<h3>🔔 یادآور</h3>" + rl + (extra > 0 || showAll ? '<div class="hb-more"><button type="button" class="hb-lnk" data-hb-more>' + (showAll ? "فقط نوبت بعدی هر مورد" : "برنامهٔ کامل نوبت‌ها") + "</button></div>" : "");
    renderPages(cp);
    document.documentElement.classList.add("hb-has-pet");
    document.documentElement.classList.toggle("hb-need-srv", srvOn() && !srvOf(cp));
  }
  var OWNER_LOCKED = ["واکسن", "ویزیت", "آزمایش", "عقیم‌سازی", "دارو", "سایر"];   // انواعی که فقط دکتر ثبت می‌کند
  var DR_SALT = "GnOd3U5koVp1Ozi8RTcLbA==", DR_HASH = "b4Ba9BSekt9YN0YQ3iruqAzem9RYjTbLV4PClSZjdFs=";
  function srvOn() { return !!INFO.sheetApi && !!window.fetch; }
  // خواندنی‌ها: اگر ارتباط با گوگل لحظه‌ای قطع بود، یک بار دیگر خودکار امتحان می‌شود
  var API_RETRY = { todayBundle: 1, patList: 1, apList: 1, todayList: 1, qList: 1, invList: 1, svcList: 1, lookup: 1, search: 1, get: 1, petReqList: 1, adoptAdmin: 1, drLogin: 1 };
  var CV = "v1";
  function cUser() { try { var t = tokGet(); return t ? "t" + String(t).slice(0, 24) : ""; } catch (e) { return ""; } }
  function cGet(k) { try { var u = cUser(); if (!u) return null; var o = JSON.parse(localStorage.getItem("dm_hb_c_" + k) || "null"); return o && o.u === u && o.v === CV && Date.now() - o.t < 3 * 86400000 ? o.j : null; } catch (e) { return null; } }
  function cPut(k, j) { try { var u = cUser(); if (!u) return; var sg = JSON.stringify({ t: Date.now(), u: u, v: CV, j: j }); if (sg.length < 1500000) localStorage.setItem("dm_hb_c_" + k, sg); } catch (e) {} }
  function cClear() { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("dm_hb_c_") === 0) localStorage.removeItem(k); }); } catch (e) {} }
  var offNote = 0;
  function offlineNote(j) { if (j && j.ok === false && j.err === "net" && Date.now() - offNote > 30000) { offNote = Date.now(); toast("⚠️ اینترنت قطع یا ضعیف است؛ آخرین داده‌های ذخیره‌شده نشان داده می‌شود و ثبت‌ها انجام نمی‌شود.", 6000); } }
  // نشان‌دادن «در حال انجام»: نوار باریک بالای صفحه برای همهٔ درخواست‌ها، و کادر «لطفاً منتظر بمانید» وسط صفحه برای کارهای ثبت و ارسال
  var BUSY = { n: 0, h: 0, tb: 0, th: 0, tm: 0, tg: 0, bar: null, box: null, iv: 0, w: 0 };
  var HEAVY = /^(drLogin|patSave|patSms|patDel|apSave|apSet|qAdd|qSet|refSave|refDone|refResult|refSet|refSms|refShare|refSvc|invSave|invPay|invVoid|invDisc|msgSend|msgFileSet|msgFree|msgCfgSet|userSave|roleSave|deptSave|itemSave|buySave|buySet|svcSave|stkUse|stkAdj|savePet|saveRec|delRec|deletePet|cfgSet|tplSave|pwChange|petRemind|apRemind|fileUp|eqLogSave)$/;
  var NAVP = "", OLDOPEN = false, DBX = "";
  var BMSG = { invEditOpen: "در حال باز کردن فاکتور", invBack: "در حال بازگشت", mnFill: "در حال ثبت پزشک ویزیت‌ها", patSave: "در حال تشکیل پرونده", savePet: "در حال تشکیل شناسنامه", refSave: "در حال ارسال به بخش", refDone: "در حال ثبت پایان کار بخش", refResult: "در حال ثبت نتیجه", refSet: "در حال ثبت", refSms: "در حال ارسال پیامک", refShare: "در حال ساخت لینک", drLogin: "در حال ورود", apSave: "در حال ثبت نوبت", apSet: "در حال ثبت", qAdd: "در حال افزودن به لیست امروز", qSet: "در حال ثبت", invSave: "در حال ثبت فاکتور", invPay: "در حال ثبت پرداخت", invVoid: "در حال ابطال فاکتور", invDisc: "در حال ثبت تخفیف", msgSend: "در حال ارسال پیامک", patSms: "در حال ارسال پیامک", patDel: "در حال حذف", userSave: "در حال ذخیرهٔ کاربر", roleSave: "در حال ذخیرهٔ نقش", deptSave: "در حال ذخیرهٔ بخش", saveRec: "در حال ثبت سابقه", pwChange: "در حال تغییر رمز", buySave: "در حال ثبت خرید", svcSave: "در حال ذخیرهٔ تعرفه", itemSave: "در حال ذخیره", msgFileSet: "در حال ثبت تنظیم پیام" };
  function busyEl() {
    if (BUSY.bar || !document.body) return;
    var b = document.createElement("div"); b.className = "hb-busybar"; b.hidden = true; b.innerHTML = "<i></i>"; document.body.appendChild(b); BUSY.bar = b;
    var x = document.createElement("div"); x.className = "hb-busybox"; x.hidden = true; x.setAttribute("role", "status"); x.innerHTML = '<div class="hb-busyin"><span class="hb-busysp"></span><div><b data-hb-bt>در حال انجام</b><small>لطفاً منتظر بمانید…</small></div></div>'; document.body.appendChild(x); BUSY.box = x;
  }
  function busyGo(heavy, act) {
    BUSY.n++; if (heavy) { BUSY.h++; if (BUSY.h === 1 || BMSG[act] || BUSY.hold) { BUSY.msg = BUSY.hold || BMSG[act] || (BUSY.ck ? "در حال بارگذاری" : "در حال انجام"); if (BUSY.box && !BUSY.box.hidden && !BUSY.box.classList.contains("hb-busyrd")) BUSY.box.querySelector("[data-hb-bt]").textContent = BUSY.msg + "…"; } } else if (BUSY.n - BUSY.h === 1) BUSY.rd = 1;
    if (heavy && BUSY.h === 1) { clearTimeout(BUSY.th); clearTimeout(BUSY.tm); clearTimeout(BUSY.tg); BUSY.th = setTimeout(function () { busyEl(); if (!BUSY.box || BUSY.h < 1) return; BUSY.box.classList.remove("hb-busyrd"); BUSY.box.querySelector("[data-hb-bt]").textContent = BUSY.msg + "…"; BUSY.box.querySelector("small").textContent = "لطفاً منتظر بمانید…"; BUSY.box.hidden = false; }, 150); BUSY.tm = setTimeout(function () { if (BUSY.box && !BUSY.box.hidden) BUSY.box.querySelector("small").textContent = "کمی طول کشید؛ لطفاً هنوز منتظر بمانید…"; }, 8000); BUSY.tg = setTimeout(function () { BUSY.h = 0; if (BUSY.box) BUSY.box.hidden = true; }, 45000); }
  }
  function busyEnd(heavy) {
    BUSY.n = Math.max(0, BUSY.n - 1); if (heavy) BUSY.h = Math.max(0, BUSY.h - 1);
    if (BUSY.n === 0) { clearTimeout(BUSY.tr); if (BUSY.box && BUSY.box.classList.contains("hb-busyrd")) BUSY.box.hidden = true; }
    if (BUSY.h === 0) { clearTimeout(BUSY.th); clearTimeout(BUSY.tm); clearTimeout(BUSY.tg); if (BUSY.box) BUSY.box.hidden = true; }
    if (BUSY.n === 0) { clearTimeout(BUSY.tb); clearInterval(BUSY.iv); if (BUSY.bar && !BUSY.bar.hidden) { BUSY.bar.firstChild.style.width = "100%"; var bb = BUSY.bar; setTimeout(function () { if (BUSY.n === 0) { bb.hidden = true; bb.firstChild.style.width = "0"; } }, 260); } }
  }
  var CLKT = 0, BGCALL = false;
  document.addEventListener("click", function (e) { var t = e.target; if (t && t.closest && t.closest("button,[data-hb-dtab],[data-hb-grp],[data-hb-secgo],summary,a,[data-hb-ptopen],[data-hb-invfile],[data-hb-dbx]")) CLKT = Date.now(); }, true);
  function api(body) {
    var hv = HEAVY.test(body && body.a || ""), ck = !hv && !BGCALL && Date.now() - CLKT < 1500 && !/^(touch|me|userNames|ping)$/.test(body && body.a || ""); if (ck) { hv = true; BUSY.ck = 1; } busyGo(hv, body && body.a); BUSY.ck = 0;
    return api1(body).then(function (j) { return j && j.ok === false && j.err === "net" && API_RETRY[body.a] ? new Promise(function (r) { setTimeout(r, 1500); }).then(function () { return api1(body); }) : j; }).then(function (j) { busyEnd(hv); return j; }, function (er) { busyEnd(hv); throw er; });
  }
  function api1(body) {
    // آیپد/آیفون قدیمی (iOS ≤ ۱۴): اول روش «اسکریپت» (JSONP) که مثل باز کردن صفحه است؛ اگر نشد، روش معمول
    var enc = JSON.stringify(body);
    if (IOSMODE && enc.length < 6000) return jsonpApi(body, enc).then(function (j) { return j.ok === false && j.err === "net" ? fetchApi(body) : apiPost(j, body); });
    return fetchApi(body);
  }
  var authChk = 0;
  function apiPost(j, body) {   // «دسترسی ندارد» ≠ «ورود نامعتبر»: قبل از خروج، اعتبار ورود با «me» بررسی می‌شود
    if (j && j.ok === false && j.err === "auth" && body.t !== undefined && DRPAGE && localStorage.getItem("dm_hb_dr") === "1") {
      var drop = function () { drDrop("ورود شما از طرف سرور تأیید نشد؛ لطفاً دوباره وارد شوید."); };
      if (body.a === "me") drop(); else if (Date.now() - authChk > 3000) { authChk = Date.now(); fetchApi({ a: "me", t: body.t }).then(function (m) { if (m && m.ok === false && m.err === "auth") drop(); }); }
    } return j; }
  var jpN = 0;
  function jsonpApi(body, enc) {
    return new Promise(function (res) {
      var cb = "__hbjp" + (++jpN) + "_" + Date.now(), sc = document.createElement("script"), done = false;
      var tm = setTimeout(function () { window.__apiErr = "jsonp timeout"; fin({ ok: false, err: "net" }); }, 20000);
      function fin(j) { if (done) return; done = true; clearTimeout(tm); window[cb] = function () {}; if (sc.parentNode) sc.parentNode.removeChild(sc); res(j || { ok: false, err: "net" }); }
      window[cb] = fin; sc.onerror = function () { window.__apiErr = "jsonp load error"; fin({ ok: false, err: "net" }); };
      sc.src = INFO.sheetApi + "?cb=" + cb + "&d=" + encodeURIComponent(enc); (document.head || document.body).appendChild(sc);
    });
  }
  function fetchApi(body) {
    var ctl = window.AbortController ? new AbortController() : null, tm = ctl ? setTimeout(function () { ctl.abort(); }, 40000) : 0;
    return fetch(INFO.sheetApi, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); }).then(function (j) { clearTimeout(tm); return apiPost(j, body); }).catch(function (e) { clearTimeout(tm); window.__apiErr = String((e && e.message) || e); return { ok: false, err: "net" }; });
  }
  function tokGet() { try { var o = JSON.parse(localStorage.getItem("dm_hb_tok") || "null"); return o && o.exp > Date.now() ? o.t : ""; } catch (e) { return ""; } }
  function tokSet(t) { try { if (t) localStorage.setItem("dm_hb_tok", JSON.stringify({ t: t, exp: (Number(String(t).split(".")[0]) || Date.now() + 3 * 86400000) - 60000 })); else localStorage.removeItem("dm_hb_tok"); } catch (e) {} }
  var DRPAGE = document.body.classList.contains("hb-drpage"), SECP = document.body.classList.contains("hb-secpage");
  var drListRun = null, pendingReq = "";
  function grpOf(v) { if (/^dp_/.test(v)) return "clients"; return { buyc: "clients", pdef: "clients", sdef: "clients", psale: "clients", work: "more", shp: "clients", shbuy: "clients", shdef: "clients", shsale: "clients", cash: "clients", cashall: "clients", mine: "clients", msgs: "clients", pharm: "clients", store: "clients", equip: "clients", buy: "clients", refs: "clients", today: "clients", pt: "clients", list: "book", "new": "book", req: "book", code: "book", adopt: "more", svc: "more", rep: SECP ? "clients" : "more", appt: "clients" }[v]; }
  var lastView = "";
  var SECMAP = [["today", "pt", "appt", "refs", "msgs"], ["cash", "cashall", "rep"], ["pharm", "buy", "pdef", "psale"], ["store", "buyc", "sdef", "equip"], ["shp", "shbuy", "shdef", "shsale"], ["list", "req", "code", "new", "adopt"], ["svc", "work"]];
  var SEC_DEF_C = ["today", "patients", "pat_edit", "appts", "inv_view", "inv_pay", "rep_day", "inv_see", "msg_send"];
  function myPerms() { var m = null; try { m = JSON.parse(localStorage.getItem("dm_hb_me") || "null"); } catch (x) {} if (m && m.perms && m.v38) return m.perms; return SECP ? SEC_DEF_C : ["*"]; }
  function can(p) { var ps = myPerms(); return ps.indexOf("*") > -1 || ps.indexOf(p) > -1; }
  function hasDept() { return myPerms().some(function (x) { return x === "*" || /^d_/.test(x); }); }
  var VIEW_PERM = { today: ["today"], pt: ["patients"], appt: ["appts"], rep: ["rep_day", "rep_dr"], svc: ["tariff"], list: ["book"], req: ["book"], code: ["book"], "new": ["book"], adopt: ["adopt"], refs: ["refer", "@dept"], cash: ["inv_view"], cashall: ["inv_view"], mine: ["clinical", "@dept"], msgs: ["msg_send", "msg_cfg"], pharm: ["buy_entry", "stock_mgr"], store: ["buy_entry", "stock_mgr"], equip: ["buy_entry", "stock_mgr"], buy: ["buy_entry", "stock_mgr"], buyc: ["buy_entry", "stock_mgr"], pdef: ["stock_mgr"], sdef: ["stock_mgr"], psale: ["inv_issue", "c_sellph"], shp: ["buy_entry", "stock_mgr", "c_sellsh", "c_defsh", "c_buysh"], shbuy: ["buy_entry", "stock_mgr", "c_buysh"], shdef: ["stock_mgr", "c_defsh"], shsale: ["inv_issue", "c_sellsh"], work: ["c_work", "c_workall", "rep_dr"] };
  function deptsGet() { try { return JSON.parse(localStorage.getItem("dm_hb_depts") || "[]") || []; } catch (x) { return []; } }
  function deptOne(k) { return deptsGet().filter(function (x) { return x.key === k; })[0] || null; }
  function deptIcon(n) { n = String(n || ""); var dd = deptsGet().filter(function (x) { return x.name === n && x.icon; })[0]; if (dd) return dd.icon; return /آزمایش|لب|lab/i.test(n) ? "🧪" : /رادیو|تصویر|سونو|x-?ray/i.test(n) ? "🩻" : /جراح/.test(n) ? "🔪" : /دندان/.test(n) ? "🦷" : /بستری|icu/i.test(n) ? "🛏" : "🏥"; }
  function deptType(k) { var d = deptsGet().filter(function (x) { return x.key === k; })[0]; return d && d.type === "care" ? "care" : "para"; }
  function deptViews(t) { return deptsGet().filter(function (d) { return !t || (d.type === "care" ? "care" : "para") === t; }).map(function (d) { return "dp_" + d.key; }); }
  function deptSync(list) {   // دکمه‌های پنهان هر بخش (برای منو و عنوان)
    list = (list || []).filter(function (d) { return d.active !== false && d.active !== "0"; }).map(function (d) { return { key: d.key, name: d.name, type: d.type === "care" ? "care" : "para", kind: d.kind || "", icon: d.icon || "", sort: d.sort || 0, linkOn: !!d.linkOn }; }).sort(function (a, b) { return (a.sort || 0) - (b.sort || 0); });
    try { localStorage.setItem("dm_hb_depts", JSON.stringify(list)); } catch (x) {}
    var rb = root.querySelector('[data-hb-dtab="refs"]'); if (!rb) return;
    [].forEach.call(root.querySelectorAll('[data-hb-dtab^="dp_"]'), function (b) { b.parentNode.removeChild(b); });
    var after = rb; list.forEach(function (d) { ["", "__a", "__r"].forEach(function (sx) { var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-g", rb.getAttribute("data-g") || ""); b.setAttribute("data-hb-dtab", "dp_" + d.key + sx); b.textContent = DSUBL[sx.slice(2)]; after.parentNode.insertBefore(b, after.nextSibling); after = b; }); });
    for (var si = SECMAP.length - 1; si >= 0; si--) if (SECMAP[si].length && /^dp_/.test(SECMAP[si][0])) SECMAP.splice(si, 1);
    list.forEach(function (d) { SECMAP.push(["dp_" + d.key, "dp_" + d.key + "__a", "dp_" + d.key + "__r"]); });
  }
  function deptName(k) { var d = deptsGet().filter(function (x) { return x.key === k; })[0]; return d ? d.name : ""; }
  function dvKey(v) { return String(v).slice(3).split("__")[0]; }
  function dvSub(v) { return String(v).slice(3).split("__")[1] || ""; }
  var DSUBL = { "": "📅 امروز", a: "👥 همه بیماران", r: "🔁 ارجاعات" };
  function viewOK(v) {
    if (SECP && v === "refs") return false;
    if (/^dp_/.test(v)) {
      var k = dvKey(v); if (!can("d_" + k)) return false; var ps = myPerms(); if (ps.indexOf("*") > -1) return true;
      var t = "c_t_" + k, a = "c_a_" + k, r = "c_r_" + k, any = ps.indexOf(t) > -1 || ps.indexOf(a) > -1 || ps.indexOf(r) > -1; if (!any) return true;
      var sb = dvSub(v); return ps.indexOf(sb === "a" ? a : sb === "r" ? r : t) > -1;
    }
    var need = VIEW_PERM[v]; if (!need) return true; return need.some(function (p) { return p === "@dept" ? hasDept() : can(p); }); }
  function firstView() { var dv = deptViews().filter(viewOK); if (dv.length && !can("today")) return dv[0]; return ["today", "refs", "pharm", "pt", "appt", "rep", "svc", "list", "adopt"].filter(viewOK)[0] || "today"; }
  function secPages(v) { var g = SECMAP.filter(function (a) { return a.indexOf(v) > -1; })[0] || []; return g.filter(function (k) { return root.querySelector('[data-hb-dtab="' + k + '"]') && viewOK(k); }); }
  function dview(v) { try { mkAct(""); } catch (e0) {} var _o0 = root.getAttribute("data-dview"); if (_o0 && _o0 !== v && _o0 !== "pt") NAVP = _o0; if (SECP && ["list", "new", "req", "code", "adopt", "pet"].indexOf(v) > -1) v = "today"; if (isDr() && (VIEW_PERM[v] || /^dp_/.test(v)) && !viewOK(v)) v = firstView(); if (v !== "pet") lastView = v; if (v !== "pt" && v !== "pet") refVisit = null; root.removeAttribute("data-dcollapsed"); root.setAttribute("data-dview", v); try { syncBillMode(); } catch (e9) {} var _g = grpOf(v); if (_g) { root.setAttribute("data-grp", _g); [].forEach.call(root.querySelectorAll("[data-hb-grp]"), function (gb) { gb.classList.toggle("on", gb.getAttribute("data-hb-grp") === _g); }); } try { var TT = { cash: "💰 صندوق · امروز", mine: "📂 بیماران من", msgs: "📩 مرکز پیام", pharm: "💊 موجودی دارو", pdef: "🏷 تعریف کالای دارو", psale: "💳 فروش دارو", shp: "🛍 موجودی پت‌شاپ", shbuy: "🧾 ورود کالای پت‌شاپ", shdef: "🏷 تعریف کالای پت‌شاپ", shsale: "💳 فروش پت‌شاپ", work: "📊 کارکرد", store: "📦 موجودی انبار", sdef: "🏷 تعریف کالای انبار", equip: "🩺 تجهیزات", buy: "🧾 ورود کالای دارو", buyc: "🧾 ورود کالای انبار", refs: "📥 ارجاع‌های من", today: "📅 مراجعین امروز", pt: "👥 همه بیماران", appt: "🗓 نوبت‌ها", rep: "📊 گزارشات", svc: "💰 تعرفه‌ها", adopt: "🏡 واگذاری", list: "📒 شناسنامه‌ها", req: "📒 شناسنامه‌ها", code: "📒 شناسنامه‌ها", new: "📒 شناسنامه‌ها", pet: "📒 شناسنامه‌ها" }, g0 = root.querySelector('[data-hb-grp="clients"]'); if (/^dp_/.test(v)) TT[v] = deptIcon(deptName(dvKey(v))) + " " + deptName(dvKey(v)) + " · " + DSUBL[dvSub(v)]; if (g0 && TT[v]) { g0.textContent = TT[v]; g0.classList.add("on"); g0.setAttribute("data-multi", secPages(v).length > 1 ? "1" : ""); var sm0 = document.querySelector("[data-hb-secm]"); if (sm0) sm0.hidden = true; } } catch (e8) {} try { var vEff = (v === "today" && invFrom && invFrom !== "today" && invOpenId) ? invFrom : v, inCl = secPages("today").indexOf(vEff) > -1, inCa = secPages("cash").indexOf(vEff) > -1, swOn = (inCl || inCa) && viewOK("today") && viewOK("cash"), sw = root.querySelector("[data-hb-tdswtop]"), g1 = root.querySelector('[data-hb-grp="clients"]'); if (sw) sw.hidden = !swOn; root.classList.toggle("hb-swmode", swOn); var pl0 = document.querySelector("[data-hb-plus]"); if (pl0) { pl0.style.visibility = can("appts") || can("pat_edit") || can("today") || can("patients") ? "" : "hidden"; pl0.style.display = ""; } if (swOn && g1) { if (!sw) { sw = document.createElement("div"); sw.className = "hb-tdswtop"; sw.setAttribute("data-hb-tdswtop", ""); g1.parentNode.insertBefore(sw, g1); } var pn0 = ((root.querySelector('[data-hb-dtab="' + vEff + '"]') || {}).textContent || "").replace(/\s+/g, " ").trim(); if (/^dp_/.test(vEff)) pn0 = deptName(dvKey(vEff)) + " · " + DSUBL[dvSub(vEff)]; var pnh = function (on) { return on && pn0 ? "<small>" + esc(pn0) + "</small>" : ""; }; sw.innerHTML = '<button type="button" class="btn ' + (inCl ? "primary hb-fxon" : "ghost") + '" data-hb-fxg="today">' + (inCl ? '<i class="hb-fxdot">●</i> ' : "") + '👥 مراجعین ▾' + pnh(inCl) + '</button><button type="button" class="btn ' + (inCa ? "primary hb-fxon" : "ghost") + '" data-hb-fxg="cash">' + (inCa ? '<i class="hb-fxdot">●</i> ' : "") + '💰 صندوق ▾' + pnh(inCa) + '</button><button type="button" class="btn hb-fxplus" data-hb-fxg="add" aria-label="ثبت جدید">＋</button>'; } } catch (e7) {} if (v === "today" && isDr() && srvOn() && todayBox()) todayLoad(); if (v === "appt" && isDr() && srvOn() && apBox()) apEnter(); if (v === "svc" && isDr() && srvOn()) svcEnter(); if (v === "rep" && isDr() && srvOn()) repEnter(); if (v === "refs" && isDr() && srvOn()) { refDept = ""; refEnter(); } if (v === "msgs" && isDr() && srvOn()) msgsEnter(); if (v === "mine" && isDr() && srvOn()) { mnEmbed = ""; mineEnter(); } try { hdrInit(); if (isDr()) { HC.man = false; hdrSet(v !== "today"); } else hdrSet(false); } catch (e0) {} if (v === "cash" && isDr() && srvOn()) cashEnter(); if (v === "cashall" && isDr() && srvOn()) cashallEnter(); if (/^dp_/.test(v) && isDr() && srvOn()) { refDept = dvKey(v); refSub = dvSub(v); refEnter(); } if (["pharm", "store", "equip", "buy", "buyc", "pdef", "sdef", "psale", "shp", "shbuy", "shdef", "shsale"].indexOf(v) > -1) { stkQ = ""; if (isDr() && srvOn()) stkEnter(v); } if (v === "work" && isDr() && srvOn()) workEnter(); [].forEach.call(root.querySelectorAll("[data-hb-dtab]"), function (b) { b.classList.toggle("on", b.getAttribute("data-hb-dtab") === v); }); if (v === "list" && isDr() && srvOn() && drListRun) drListRun(); if (v === "adopt" && isDr() && srvOn()) adLoad(); if (v === "req" && isDr() && srvOn()) rqLoad(); if (v === "pt" && isDr() && srvOn() && ptBox() && !ptBox().hasAttribute("data-on")) { ptBox().setAttribute("data-on", "1"); ptEnter(); } if (v !== "pt" && ptBox()) ptBox().removeAttribute("data-on"); if (v === "list") tabCounts(); if (v !== "new" && v !== "pet") pendingReq = ""; }
  function purgeDrCache() { cClear(); db.pets = db.pets.filter(function (p) { return !srvOf(p); }); db.recs = db.recs.filter(function (r) { return db.pets.some(function (p) { return p.id === r.pet; }); }); db.cur = db.pets[0] ? db.pets[0].id : null; save(); }
  function drDrop(msg) { try { localStorage.removeItem("dm_hb_dr"); } catch (e) {} purgeDrCache(); tokSet(""); setTimeout(function () { applyRole(); render(); toast(msg); }, 0); }
  function hbAsk(msg, okText, cb) {
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
    m.innerHTML = '<div class="hb-bnbox"><label>' + esc(msg) + '</label><div class="hb-askb"><button type="button" class="btn primary" data-hb-askok>' + esc(okText) + '</button><button type="button" class="btn ghost" data-hb-askno>انصراف</button></div></div>';
    m.addEventListener("click", function (e) { var t = e.target; if (t.closest("[data-hb-askok]")) { m.remove(); cb(); } else if (t.closest("[data-hb-askno]") || t === m) m.remove(); });
    document.body.appendChild(m);
  }
  function hbChoice(msg, btns, noText) {
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
    m.innerHTML = '<div class="hb-bnbox"><label>' + esc(msg) + '</label><div class="hb-askb hb-askc">' + btns.map(function (b, i) { return '<button type="button" class="btn ' + (b.cls || "ghost") + '" data-hb-chi="' + i + '">' + esc(b.t) + "</button>"; }).join("") + (noText ? '<button type="button" class="btn ghost" data-hb-askno>' + esc(noText) + "</button>" : "") + "</div></div>";
    m.addEventListener("click", function (e) { var t = e.target, c = t.closest && t.closest("[data-hb-chi]"); if (c) { m.remove(); btns[+c.getAttribute("data-hb-chi")].cb(); } else if ((t.closest && t.closest("[data-hb-askno]")) || t === m) m.remove(); });
    document.body.appendChild(m);
  }
  function ptRefAsk(pkey) { var pg = ptGroup(pkey), g0 = pg[0]; if (!g0 || !can("refer")) return; refForm(Object.assign({}, g0, ptEff(pg)), ""); }
  function askChangePass() {
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
    m.innerHTML = '<div class="hb-bnbox"><label>🔑 تغییر رمز</label><input type="password" dir="ltr" data-hb-cp0 placeholder="رمز فعلی" autocomplete="current-password"><input type="password" dir="ltr" data-hb-cp1 placeholder="رمز تازه (حداقل ۴ حرف)" autocomplete="new-password"><input type="password" dir="ltr" data-hb-cp2 placeholder="تکرار رمز تازه" autocomplete="new-password"><p class="hb-err" data-hb-cperr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-cpok>ذخیرهٔ رمز</button><button type="button" class="btn ghost" data-hb-askno>انصراف</button></div></div>';
    m.addEventListener("click", function (e) {
      var t = e.target, er = m.querySelector("[data-hb-cperr]"); if (t === m || (t.closest && t.closest("[data-hb-askno]"))) { m.remove(); return; }
      if (!t.closest || !t.closest("[data-hb-cpok]")) return; var o = m.querySelector("[data-hb-cp0]").value, a1 = m.querySelector("[data-hb-cp1]").value, a2 = m.querySelector("[data-hb-cp2]").value;
      if (!o) { er.textContent = "رمز فعلی را بنویسید."; er.hidden = false; return; } if (a1.length < 4) { er.textContent = "رمز تازه حداقل ۴ حرف باشد."; er.hidden = false; return; } if (a1 !== a2) { er.textContent = "دو رمز تازه یکی نیست."; er.hidden = false; return; } if (a1 === o) { er.textContent = "رمز تازه با رمز فعلی یکی است."; er.hidden = false; return; }
      api({ a: "pwChange", t: tokGet(), old: o, pass: a1 }).then(function (j) { if (!j || !j.ok) { er.textContent = j && j.err === "auth" ? "رمز فعلی درست نیست." : j && j.err === "bad" ? "رمز اصلی از این‌جا عوض نمی‌شود؛ با حساب شخصی خودتان وارد شوید." : errMsg(j && j.err); er.hidden = false; return; } m.remove(); toast("✅ رمز شما تغییر کرد.", 5000); });
    });
    document.body.appendChild(m); setTimeout(function () { var f = m.querySelector("[data-hb-cp0]"); if (f) f.focus(); }, 80);
  }
  function askNewPass(oldPw) {
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-npm", "");
    m.innerHTML = '<div class="hb-bnbox"><label>رمز شما موقت است؛ یک رمز تازه برای خودتان بگذارید</label><input type="password" dir="ltr" data-hb-np1 placeholder="رمز تازه (حداقل ۴ حرف)" autocomplete="new-password"><input type="password" dir="ltr" data-hb-np2 placeholder="تکرار رمز تازه" autocomplete="new-password"><p class="hb-err" data-hb-nperr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-npok>ذخیرهٔ رمز</button><button type="button" class="btn ghost" data-hb-npno>بعداً</button></div></div>';
    m.addEventListener("click", function (e) {
      var t = e.target, er = m.querySelector("[data-hb-nperr]"); if (t.closest("[data-hb-npno]")) { m.remove(); return; }
      if (!t.closest("[data-hb-npok]")) return; var a1 = m.querySelector("[data-hb-np1]").value, a2 = m.querySelector("[data-hb-np2]").value;
      if (a1.length < 4) { er.textContent = "رمز حداقل ۴ حرف باشد."; er.hidden = false; return; } if (a1 !== a2) { er.textContent = "دو رمز یکی نیست."; er.hidden = false; return; }
      api({ a: "pwChange", t: tokGet(), old: oldPw, pass: a1 }).then(function (j) { if (!j.ok) { er.textContent = j.err === "auth" ? "رمز فعلی درست نیست؛ دوباره وارد شوید." : errMsg(j.err); er.hidden = false; return; } m.remove(); toast("✅ رمز شما تغییر کرد."); });
    });
    document.body.appendChild(m);
  }
  function meGet() { try { return JSON.parse(localStorage.getItem("dm_hb_me") || "null"); } catch (x) { return null; } }
  function loadSecNames() {
    if (!srvOn()) return; var pwf = q("[data-hb-drpw]"); if (!pwf) return;
    api({ a: "userNames", kind: SECP ? "sec" : "dr" }).then(function (j0) { return j0 && j0.ok ? j0 : (SECP ? api({ a: "secNames" }) : j0); }).then(function (j) {
      if (!j.ok || !j.names || !j.names.length || q("[data-hb-user]")) return;
      var d = document.createElement("div"); d.className = "fld hb-userfld"; d.innerHTML = '<select data-hb-user aria-label="نام کاربر"><option value="">' + (SECP ? "— نام خود را انتخاب کنید —" : "— رمز دکتر (بدون نام)، یا نام را انتخاب کنید —") + '</option>' + j.names.map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + "</option>"; }).join("") + "</select>";
      var host = pwf.closest(".fld") || pwf; host.parentNode.insertBefore(d, host);
      try { var u0 = localStorage.getItem("dm_hb_user"); if (u0) d.querySelector("select").value = u0; } catch (x) {}
    });
  }
  function isDr() { if (!DRPAGE) return false; try { var f = localStorage.getItem("dm_hb_dr") === "1"; if (f && srvOn() && !tokGet()) { drDrop("مدت اعتبار ورود تمام شد؛ لطفاً دوباره وارد شوید."); return false; } return f; } catch (e) { return false; } }
  function srvOf(p) { return p && p.srv && p.srv.code ? p.srv : null; }
  function errMsg(e) { return e === "net" ? "ارتباط با سرور (گوگل) موقتاً برقرار نشد؛ چند لحظه بعد دوباره امتحان کنید." + (/[?&]debug=1/.test(location.search) ? " [" + (window.__apiErr || "?") + "]" : "") : e === "auth" ? "دسترسی مجاز نیست (دوباره وارد شوید یا لینک را بررسی کنید)." : e === "forbidden" ? "این مورد را فقط دکتر ثبت یا تغییر می‌دهد." : e === "file_managed" ? "این پت پرونده دارد؛ واکسن و ضدانگل را از صورتحساب پرونده ثبت کنید." : e === "off" ? "پیام‌های این صاحب پت خاموش است." : e === "done" ? "این پیام قبلاً فرستاده شده است." : e === "locked" ? "ورود موقتاً قفل شد؛ چند دقیقه بعد دوباره تلاش کنید." : "خطای سرور؛ دوباره تلاش کنید."; }
  function setSeg(n, v) { [].forEach.call(q('[data-seg="' + n + '"]').children, function (b) { b.classList.toggle("on", b.getAttribute("data-v") === v); }); }
  function segVal(n) { var b = q('[data-seg="' + n + '"] .on'); return b ? b.getAttribute("data-v") : ""; }
  function toSrvPet(p) { return { code: p.srv && p.srv.code, name: p.name, en: p.en, owner: p.owner, guardian: p.guardian, sex: p.sex || "", neut: p.neut || "", phone: p.phone, smsok: p.smsok ? 1 : 0, species: p.species, breed: p.breed, breedEn: p.breedEn, birth: p.birth, plan: p.plan || [], consent: p.consent ? 1 : 0 }; }
  function toSrvRec(r) { var o = {}; ["id", "type", "date", "name", "brand", "serial", "place", "extra", "freq", "how", "dur", "end", "weight", "next", "closed", "src"].forEach(function (k) { if (r[k]) o[k] = r[k]; }); return o; }
  function normRec(r) { var o = {}; for (var k in r) o[k] = r[k]; o.dr = r.dr ? 1 : 0; o.closed = !!r.closed; return o; }
  function upsertSrv(sp, recs, key) {
    var p = db.pets.filter(function (x) { return (x.srv && x.srv.code === sp.code) || x.id === sp.code; })[0];
    if (!p) { p = { id: sp.code, plan: [] }; db.pets.push(p); }
    ["name", "en", "owner", "guardian", "sex", "neut", "species", "breed", "breedEn", "birth"].forEach(function (k) { p[k] = sp[k] || ""; });
    if (isDr() && sp.phone !== undefined) p.phone = sp.phone || ""; else delete p.phone;
    if (isDr() && sp.smsok !== undefined) p.smsok = !!sp.smsok; else delete p.smsok;
    p.plan = sp.plan || []; p.consent = !!sp.consent; p.srv = { code: sp.code, key: key || (p.srv && p.srv.key) || sp.key || "", auth: sp.auth || (p.srv && p.srv.auth) || "" };
    db.recs = db.recs.filter(function (r) { return r.pet !== p.id; }).concat((recs || []).map(function (r) { var o = normRec(r); o.pet = p.id; return o; }));
    return p;
  }
  var syncing = false;
  function syncCur() {
    var cp = curPet(); if (!cp || !srvOf(cp) || !srvOn() || syncing) return; syncing = true;
    var s = srvOf(cp), dr = isDr();
    api(dr ? { a: "get", t: tokGet(), code: s.code } : { a: "getOwner", code: s.code, key: s.key }).then(function (j) {
      syncing = false; if (!j.ok) return;
      var snap = function () { return JSON.stringify([db.pets.filter(function (x) { return x.id === cp.id; }), db.recs.filter(function (r) { return r.pet === cp.id; })]); }, before = snap();
      upsertSrv(j.pet, j.recs, s.key || j.pet.key);
      if (snap() !== before) { save(); render(); }
    });
  }
  function locked(t) { return !isDr() && OWNER_LOCKED.indexOf(t) > -1; }
  function toast(msg, ms) { var t = document.createElement("div"); t.className = "hb-toast" + (/^[✅📩]/.test(msg) ? " ok" : /^⚠/.test(msg) ? " warn" : ""); t.textContent = msg; t.style.top = (16 + document.querySelectorAll(".hb-toast").length * 58) + "px"; document.body.appendChild(t); ms = ms || (/^[✅📩⚠]/.test(msg) ? 5000 : 3200); setTimeout(function () { t.classList.add("off"); }, ms); setTimeout(function () { t.remove(); }, ms + 600); }
  var landed = false;
  function homeView() {
    var me = meGet() || {}, dk = me.dept ? "dp_" + me.dept : ""; if (dk && deptsGet().some(function (d) { return d.key === me.dept; }) && viewOK(dk)) return dk;
    if (viewOK("today")) return "today"; var o = ["cash", "rep", "refs", "pharm", "pt", "appt"].filter(viewOK)[0]; return o || firstView();
  }
  function homeGo() { var v = homeView(), tb = root.querySelector('[data-hb-dtab="' + v + '"]'); root.removeAttribute("data-dcollapsed"); if (v === root.getAttribute("data-dview")) dview(v); else if (tb) tb.click(); else dview(v); try { window.scrollTo(0, 0); } catch (e) {} }
  function drLanding() { if (!DRPAGE) return; if (!isDr()) { landed = false; return; } if (landed) return; landed = true; if (srvOn() && todayBox()) { var hv = homeView(); dview(hv && hv !== "today" && deptsGet().length ? hv : "today"); } }
  function dispName(n, role) { n = String(n || "").trim(); role = String(role || ""); if (!n) return role.indexOf("دکتر") > -1 ? "دکتر" : ""; return role.indexOf("دکتر") > -1 && !/^(دکتر|دکترا|خانم دکتر|آقای دکتر)(\s|$)/.test(n) ? "دکتر " + n : n; }
  var SHM = { at: 0, busy: 0 };
  function shShort(segs) { return segs.map(function (g) { return toolFa(String(g[0]).replace(/:00$/, "")) + " تا " + toolFa(String(g[1]).replace(/:00$/, "")); }).join(" و "); }
  function shMineText() {
    var me = meGet() || {}, n = me.name; if (!n || !SHM.at) return ""; var e = shEff(n, isoNow()); if (!SH.plans[n] && !e.exc) return "";
    return e.segs.length ? "شیفت امروز: " + shShort(e.segs) : "امروز شیفت ندارید";
  }
  function shMineLoad() {
    if (!isDr() || !srvOn() || !tokGet() || SHM.busy || Date.now() - SHM.at < 10 * 60000) return; var me = meGet() || {}; if (!me.name) return; SHM.busy = 1;
    api({ a: "tblList", t: tokGet(), tbl: "shifts" }).then(function (j) { SHM.busy = 0; SHM.at = Date.now(); if (j && j.ok) { SH.plans = {}; SH.exc = []; (j.items || []).forEach(function (it) { var x = it.x || {}; x._id = it.id; if (x.k === "p" && x.n) SH.plans[x.n] = x; else if (x.k === "x" && x.n) SH.exc.push(x); }); greet(); } });
  }
  function greet() { try { hdrTitleFix(); } catch (e0) {} var bd = q("[data-hb-drbadge]"); if (!bd) return; var nm = "", me = {}; try { me = meGet() || {}; nm = (me.name || "") || (SECP ? localStorage.getItem("dm_hb_user") || "" : ""); } catch (x) {} var shown = nm ? dispName(nm, me.roleName) : ""; bd.textContent = "✅ " + (shown ? shown + " " : "") + "خوش آمدید"; try { shMineLoad(); tickSet(); } catch (x3) {} }
  var HC = { man: false };
  function shLabel(h) { return h < 12 ? "صبح" : h < 16 ? "ظهر" : "عصر"; }
  function shNowText() {
    var me = meGet() || {}, n = me.name; if (!n || !SHM.at || (!SH.plans[n] && !shEff(n, isoNow()).exc)) return "";
    var e = shEff(n, isoNow()); if (!e.segs.length) return "امروز شیفت ندارید";
    var nw = shNow(), cur = e.segs.filter(function (g) { return g[0] <= nw && nw <= g[1]; })[0], nxt = e.segs.filter(function (g) { return g[0] > nw; })[0];
    var hh = function (x) { return toolFa(String(x).replace(/:00$/, "").replace(/^0(\d)/, "$1")); }, one = function (g) { return "از ساعت " + hh(g[0]) + " تا " + hh(g[1]); };
    if (cur) return "شیفت " + shLabel(+cur[0].slice(0, 2)) + ": " + one(cur); if (nxt) return "شیفت امروز: " + one(nxt); return "شیفت امروز شما تمام شد";
  }
  var TK = { i: 0, on: false, msgs: [{ t: "", hold: 1000 }] };
  function tickSet() {
    var td = isoNow(), t = SHD[shDow(td)] + " " + jLabel(td) + " · " + toolFa(shNow()), sh = ""; try { sh = shNowText(); } catch (e) {}
    TK.msgs = [{ t: t, hold: 1500 }].concat(sh ? [{ t: sh, hold: 6500 }] : []);
    if (!TK.on && document.querySelector("[data-hb-tick]")) { TK.on = true; tkStep(); }
  }
  function tkStep() {
    var el = document.querySelector("[data-hb-tick]"); if (!el || !el.parentNode) { TK.on = false; return; }
    var box = el.parentNode, W = box.clientWidth, m = TK.msgs[TK.i % TK.msgs.length]; if (!m || !m.t) { setTimeout(tkStep, 1000); return; }
    el.textContent = m.t; if (!W) { setTimeout(tkStep, 1500); return; }
    var tr = function (v) { el.style.webkitTransition = v; el.style.transition = v; }, tf = function (x) { el.style.webkitTransform = "translateX(" + x + "px)"; el.style.transform = "translateX(" + x + "px)"; };
    tr("none"); tf(0); void el.offsetWidth;
    var w = el.offsetWidth, base = el.getBoundingClientRect().left - box.getBoundingClientRect().left, rest = Math.round((W - w) / 2 - base), TIN = 3200, TOUT = 3000;
    tf(Math.round(-base - w - 8)); void el.offsetWidth;
    setTimeout(function () { var t1 = "transform " + TIN / 1000 + "s ease-out"; tr(t1); tr("-webkit-transform " + TIN / 1000 + "s ease-out, " + t1); tf(rest); }, 30);
    setTimeout(function () { var t2 = "transform " + TOUT / 1000 + "s ease-in"; tr("-webkit-transform " + TOUT / 1000 + "s ease-in, " + t2); tf(Math.round(W - base + 8)); }, 30 + TIN + m.hold);
    setTimeout(function () { TK.i++; tkStep(); }, 30 + TIN + m.hold + TOUT + 100);
  }
  setInterval(function () { try { tickSet(); } catch (e) {} }, 20000);
  function hdrInit() {
    var bar = document.querySelector(".hb-staffhdr .hb-drbar"); if (!bar || bar.getAttribute("data-hc")) return; bar.setAttribute("data-hc", "1");
    var mid = bar.querySelector(".hb-tmid"), bd = bar.querySelector("[data-hb-drbadge]"), ob = bar.querySelector(".hb-drbtn"), tt = bar.querySelector(".hb-ttl");
    if (tt && /کارتابل دکتر|میز پذیرش/.test(tt.firstChild && tt.firstChild.nodeValue || "")) tt.firstChild.nodeValue = "";
    var tag = bar.querySelector(".hb-appnm"); if (tag) { tag.innerHTML = '<span class="hb-fl"><span class="hb-ff hb-lk"><img class="hb-lgi" src="lotus-icon.png" alt=""><b><i>Lotus</i> <em>Assist</em></b></span><span class="hb-fb hb-lk"><img class="hb-lgi" src="lotus-icon.png" alt=""><b><i>Vet</i> <em>Assist</em></b></span></span>'; tag.setAttribute("data-hb-appnm", ""); tag.setAttribute("role", "button"); tag.setAttribute("tabindex", "0"); }
    var tk = document.createElement("div"); tk.className = "hb-tick"; tk.innerHTML = '<span class="hb-tickin" data-hb-tick></span>'; if (mid) mid.appendChild(tk);
    var rc = document.createElement("div"); rc.className = "hb-rcol"; if (bd) rc.appendChild(bd); if (ob) rc.appendChild(ob); bar.insertBefore(rc, bar.firstChild);
    var b = document.createElement("button"); b.type = "button"; b.className = "hb-hcolbtn"; b.setAttribute("data-hb-hcolbtn", ""); b.setAttribute("aria-label", "باز و بسته کردن نوار بالا"); b.textContent = "▾"; bar.appendChild(b);
  }
  function appInfo() {
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", ""); var vv = ""; try { vv = (document.querySelector(".hb-ver, [data-hb-ver]") || {}).textContent || ""; } catch (e) {}
    var prods = [["🩺", "Vet Assist", "مدیریت کلینیک و بیمارستان دامپزشکی", 1], ["🧪", "Lab Assist", "مدیریت آزمایشگاه: پذیرش نمونه، نتیجه و چاپ", 0], ["🍽", "Food Assist", "مدیریت رستوران، آشپزخانه و مواد اولیه", 0], ["🏋️", "Gym Assist", "مدیریت باشگاه: اعضا، اشتراک و حضور", 0]];
    m.innerHTML = '<div class="hb-bnbox hb-appinfo"><div class="hb-aih hb-aihl"><img src="lotus-logo-full.png" alt="Lotus Assist"></div>'
      + '<p class="hb-aip">Lotus مجموعه‌ای از نرم‌افزارهای تخصصی مدیریت کسب‌وکار است. هر نرم‌افزار برای یک صنف ساخته شده، با زبان و فرایند کار همان صنف، تا کار روزانهٔ شما ساده‌تر، دقیق‌تر و قابل گزارش‌گیری شود.</p>'
      + '<p class="hb-aiurl"><a href="https://lotusassist.ir" target="_blank" rel="noopener" dir="ltr">lotusassist.ir</a></p>'
      + '<h5 class="hb-aih5">نرم‌افزارهای Lotus</h5><div class="hb-aprods">' + prods.map(function (x) { return '<div class="hb-apr' + (x[3] ? " on" : "") + '"><span class="hb-api">' + x[0] + "</span><div><b>" + x[1] + (x[3] ? '<em>همین برنامه</em>' : "") + "</b><small>" + x[2] + "</small></div></div>"; }).join("") + "</div>"
      + '<h5 class="hb-aih5">چرا Lotus</h5><ul class="hb-afe"><li><b>🎛 شخصی‌سازی کامل</b><span>بخش‌ها، نقش‌ها و دسترسی‌ها، فرم‌ها، تعرفه‌ها، گزارش‌ها و چاپ‌ها مطابق فرایند کار هر مجموعه تنظیم می‌شود.</span></li><li><b>🕒 پشتیبانی شبانه‌روزی</b><span>تیم پشتیبانی Lotus ۲۴ ساعته و در تمام روزهای هفته کنار شماست.</span></li><li><b>🔐 امنیت و ردیابی</b><span>ورود با نام و رمز شخصی، دسترسی بر اساس نقش، و ثبت همهٔ تغییرات مهم.</span></li><li><b>🖥 آنلاین یا روی سرور داخلی</b><span>می‌تواند آنلاین و از هر دستگاه استفاده شود، یا روی سرور محلی خود مجموعه نصب شود و فقط در شبکهٔ داخلی کار کند.</span></li><li><b>☁️ همیشه به‌روز، از هر دستگاه</b><span>روی گوشی، تبلت و رایانه کار می‌کند و تغییرات همان لحظه به‌روز می‌شود.</span></li></ul>'
      + (vv ? '<p class="hb-aif" dir="ltr">' + esc(vv) + "</p>" : "") + '<p class="hb-aif">این نرم‌افزار توسط تیم <bdi dir="ltr">Lotus</bdi> طراحی و ساخته شده است. برای دیدن نسخهٔ نمایشی (دمو) با تیم Lotus در تماس باشید.</p><p class="hb-aif">کلیه حقوق برنامه <bdi dir="ltr">Vet Assist</bdi> برای شرکت <bdi dir="ltr">Lotus</bdi> محفوظ است.</p><div class="hb-askb"><button type="button" class="btn primary" data-hb-askno>بستن</button></div></div>';
    m.addEventListener("click", function (e) { if (e.target === m || (e.target.closest && e.target.closest("[data-hb-askno]"))) m.remove(); });
    document.body.appendChild(m);
  }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-hb-appnm]")) appInfo(); });
  setInterval(function () { var t = document.querySelector("[data-hb-appnm]"); if (!t || document.hidden) return; t.classList.add("hb-flip"); setTimeout(function () { t.classList.remove("hb-flip"); }, 2300); }, 20000);
  function hdrTitleFix() { var tt = document.querySelector(".hb-staffhdr .hb-drbar .hb-ttl"); if (!tt) return; [].forEach.call(tt.childNodes, function (n) { if (n.nodeType === 3 && /کارتابل دکتر|میز پذیرش/.test(n.nodeValue)) n.nodeValue = ""; }); }
  function hdrSet(c) { document.body.classList.toggle("hb-hcol", !!c); var b = document.querySelector("[data-hb-hcolbtn]"); if (b) b.textContent = c ? "▾" : "▴"; }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hb-hcolbtn]"); if (!b) return; HC.man = true; hdrSet(!document.body.classList.contains("hb-hcol")); });
  function applyRole() { try { hdrInit(); } catch (e0) {} try { if (window.__hbSb) setTimeout(window.__hbSb, 50); } catch (e1) {} greet(); document.documentElement.classList.toggle("hb-dr", isDr()); drLanding(); [].forEach.call(document.querySelectorAll("[data-hb-drbtn]"), function (b) { b.textContent = isDr() ? "خروج" : (SECP ? "ورود" : "ورود دکتر"); }); var bd = q("[data-hb-drbadge]"); if (bd) bd.hidden = !isDr(); if (!editId) { var nw = srvOn() && isDr(); q("[data-hb-pf-title]").textContent = nw ? "صدور شناسنامهٔ جدید" : "شناسنامهٔ پت"; q("[data-hb-save-pet]").textContent = nw ? "صدور شناسنامه" : "ذخیره"; } var nb = q("[data-hb-newbox]"); if (nb) nb.hidden = !(srvOn() && isDr()); var sb = q("[data-hb-searchbox]"); if (sb) sb.hidden = !(srvOn() && isDr()); var vb = q("[data-hb-verifybox]"); if (vb) vb.hidden = !(srvOn() && isDr()); }
  function checkDrPass(pw) {
    if (!window.crypto || !crypto.subtle) return Promise.resolve(false);
    var s = atob(DR_SALT), salt = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) salt[i] = s.charCodeAt(i);
    return crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]).then(function (k) { return crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt, iterations: 100000, hash: "SHA-256" }, k, 256); }).then(function (bits) { return btoa(String.fromCharCode.apply(null, new Uint8Array(bits))) === DR_HASH; }).catch(function () { return false; });
  }
  var curPg = 0, editList = false;
  var PGS = ["مشخصات", "واکسیناسیون", "ضدانگل", "سایر"];
  function recDel(r) { return false ? '<button type="button" class="hb-pdel" data-hb-del="' + r.id + '" aria-label="حذف">✕</button>' : ""; }
  function oldB(r) { return r.src === "old" ? '<span class="hb-oldb">سابقهٔ قبلی</span>' : ""; }
  function pageRows(cp, types, mode) {
    var rs = db.recs.filter(function (r) { return r.pet === cp.id && types.indexOf(r.type) > -1; }).sort(function (x, y) { return x.date < y.date ? 1 : -1; });
    if (!rs.length) return '<p class="hb-pe">' + (mode === "vax" && !isDr() ? "واکسن‌ها توسط دکتر ثبت می‌شود." : "هنوز موردی ثبت نشده است.") + "</p>";
    return rs.map(function (r) {
      var k = cfg(r.type);
      if (mode === "vax" || mode === "par") {
        var main = (r.brand ? "<bdi>" + esc(r.brand) + "</bdi>" + (r.name ? " · " : "") : "") + (r.name ? esc(r.name) : r.brand ? "" : tl(r.type));
        return '<div class="hb-pr">' + recDel(r) + '<div class="hb-pn"><b>' + main + "</b>" + oldB(r) + (mode === "par" ? "<span>" + (r.type === "ضدانگل داخلی" ? "داخلی" : "خارجی") + "</span>" : "") + (r.serial ? '<small dir="ltr">Lot: ' + esc(r.serial) + "</small>" : "") + '</div><div class="hb-pd"><span><i>' + (mode === "vax" ? "تزریق" : "مصرف") + "</i>" + fd(r.date) + "</span><span><i>تکرار</i>" + (r.next ? fd(r.next) : "—") + "</span></div></div>";
      }
      if (r.type === "دارو") {
        var act = r.dur === "دائمی" || (r.end && days(r.end) >= 0), line2 = [r.extra, r.freq, r.how].filter(Boolean).map(esc).join(" · ");
        return '<div class="hb-pr"><div class="hb-pn"><b>' + k.ic + " " + esc(r.name || "دارو") + (act ? ' <span class="hb-act">فعال</span>' : "") + "</b>" + (line2 ? "<small>" + line2 + "</small>" : "") + '</div><div class="hb-pd"><span><i>شروع</i>' + fd(r.date) + "</span><span><i>تا</i>" + (r.dur === "دائمی" ? "دائمی" : r.end ? fd(r.end) : "—") + "</span></div></div>";
      }
      var det = [r.name, r.place, r.extra].filter(Boolean).map(esc).join(" · ") + (r.weight ? (r.name || r.place || r.extra ? " · " : "") + toolFa(r.weight) + " کیلوگرم" : "");
      return '<div class="hb-pr">' + recDel(r) + '<div class="hb-pn"><b>' + k.ic + " " + tl(r.type) + "</b>" + oldB(r) + (!r.dr && (r.type === "سایر" || r.type === "دارو") ? "<span>ثبت سرپرست</span>" : "") + (det ? "<small>" + det + "</small>" : "") + '</div><div class="hb-pd"><span>' + fd(r.date) + "</span></div></div>";
    }).join("");
  }
  function weightChart(cp) {
    var ws = db.recs.filter(function (r) { return r.pet === cp.id && r.weight; }).sort(function (x, y) { return x.date < y.date ? -1 : 1; });
    if (ws.length < 2) return "";
    var vals = ws.map(function (r) { return r.weight; }), mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals), rg = (mx - mn) || 1;
    var pts = ws.map(function (r, i) { return (10 + i * (280 / (ws.length - 1))).toFixed(1) + "," + (60 - ((r.weight - mn) / rg) * 46).toFixed(1); }).join(" ");
    return '<div class="hb-weight"><svg viewBox="0 0 300 70" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="#1f5ea6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><small>روند وزن: از ' + toolFa(vals[0]) + " به " + toolFa(vals[vals.length - 1]) + " کیلوگرم</small></div>";
  }
  function sealBox(cp) {
    var sv = srvOf(cp); if (!sv) return "";
    return '<div class="hb-seal"><b class="hb-seal-t">مهر و اصالت</b><div class="hb-seal-r"><span>شمارهٔ شناسنامه</span><b dir="ltr">' + esc(sv.code) + "</b></div>" + (sv.auth ? '<div class="hb-seal-r"><span>کد اصالت</span><b dir="ltr" class="hb-auth">✓ ' + esc(sv.auth) + "</b></div>" : "") + '<p class="hb-seal-x">این دو کد برای جلوگیری از جعل‌اند. هر کس می‌تواند در سایت بررسی کند که این شناسنامه واقعاً از طرف دکتر مساوات صادر شده است.</p><small>راستی‌آزمایی: drniloofarmosavat.ir/asalat</small></div>';
  }
  function renderPages(cp) {
    function pg(i, title, body) { return '<div class="hb-pg-h">' + title + '</div><div class="hb-pg-b">' + body + "</div>"; }
    q('[data-hb-pg="1"]').innerHTML = pg(1, "💉 واکسیناسیون", pageRows(cp, ["واکسن"], "vax"));
    q('[data-hb-pg="2"]').innerHTML = pg(2, "🪱 ضدانگل داخلی و خارجی", pageRows(cp, ["ضدانگل داخلی", "ضدانگل خارجی (کک و کنه)"], "par"));
    q('[data-hb-pg="3"]').innerHTML = pg(3, "🩺 ویزیت، آزمایش، وزن و سایر", weightChart(cp) + pageRows(cp, ["ویزیت", "آزمایش", "عقیم‌سازی", "دارو", "وزن", "سایر"], "oth") + sealBox(cp));
    q("[data-hb-ptabs]").innerHTML = PGS.map(function (t, i) { return '<button type="button" class="chip' + (i === curPg ? " on" : "") + '" data-hb-pgo="' + i + '">' + t + "</button>"; }).join("");
    q("[data-hb-dots]").innerHTML = PGS.map(function (t, i) { return '<i class="' + (i === curPg ? "on" : "") + '"></i>'; }).join("");
    var tr = q("[data-hb-track]"); try { tr.scrollLeft = (getComputedStyle(tr).direction === "rtl" ? -1 : 1) * curPg * tr.clientWidth; } catch (e0) {} fitTrack();
  }
  // آیفون/آیپد: به‌جای اسکرین scroll-snap، فقط صفحهٔ انتخاب‌شده نشان داده می‌شود و کشیدن انگشت جدا مدیریت می‌شود
  (function () { function hh() { var h = document.querySelector(".hb-staffhdr"); if (h) document.documentElement.style.setProperty("--hdrh", (h.offsetHeight + 6) + "px"); } hh(); window.addEventListener("resize", hh); setTimeout(hh, 600); })();
  var IOSMODE = (function () { var m = /(iPhone|iPad|iPod).*? OS (\d+)_/.exec(navigator.userAgent); return !!(m && Number(m[2]) <= 14); })();   // فقط آیفون/آیپد با iOS ۱۴ و قدیمی‌تر
  if (IOSMODE) document.documentElement.classList.add("hb-ios");
  function iosShow(i) { var tr = q("[data-hb-track]"); if (!tr) return; [].forEach.call(tr.children, function (sl, n) { sl.classList.toggle("hb-on", n === i); }); }
  // آیفون/آیپد قدیمی: پنجره‌های شناور (فرم ثبت، QR، اشتراک، راهنما) درون صفحه و با اسکرول خودکار نشان داده می‌شوند
  if (IOSMODE && window.MutationObserver) {
    // فرم و پنجره‌ها را درست زیر دکمه‌های ثبت سریع می‌گذاریم تا بعد از لمس همان‌جا دیده شوند
    var iosAnchor = q(".hb-dacts") || q(".hb-oacts");
    var iosMods = document.querySelectorAll(".hb-sheet, .hb-qrm, .hb-guide");   // شامل پنجرهٔ ورود (data-hb-drm)
    [].forEach.call(iosMods, function (m) {
      var gate0 = q("[data-hb-drgate]");
      if (m.hasAttribute("data-hb-drm") && gate0 && gate0.parentNode) gate0.parentNode.insertBefore(m, gate0.nextSibling);   // پنجرهٔ ورود: زیر دکمهٔ ورود (نه داخل بخش پنهانِ قبل از ورود)
      else if (iosAnchor && iosAnchor.parentNode && !m.classList.contains("hb-guide")) iosAnchor.parentNode.insertBefore(m, iosAnchor.nextSibling);
      new MutationObserver(function () {
        if (m.hidden) return;
        setTimeout(function () { try { var hd = document.querySelector(".hb-staffhdr"), off = (hd ? hd.offsetHeight : 0) + 16; window.scrollTo(0, Math.max(0, m.getBoundingClientRect().top + (window.pageYOffset || 0) - off)); } catch (e2) {} }, 80);   // زیر نوار ثابت بالا پنهان نشود
      }).observe(m, { attributes: true, attributeFilter: ["hidden"] });
    });
    // آیپد قدیمی: وقتی صفحهٔ ورود نمایش داده می‌شود، کادر رمز همان‌جا باز باشد (بدون نیاز به لمس «ورود»)
    var gateI = q("[data-hb-drgate]"), drmI = q("[data-hb-drm]");
    if (gateI && drmI) {
      var syncI = function () { if (!gateI.hidden) { drmI.hidden = false; drmI.classList.add("hb-inline"); } else if (drmI.classList.contains("hb-inline")) { drmI.hidden = true; drmI.classList.remove("hb-inline"); } };
      new MutationObserver(syncI).observe(gateI, { attributes: true, attributeFilter: ["hidden"] }); setTimeout(syncI, 50);
    }
  }
  function fitTrack() { var tr = q("[data-hb-track]"); if (!tr) return; if (IOSMODE) { tr.style.height = "auto"; iosShow(curPg); return; } var h = 0; [].forEach.call(tr.children, function (s) { h = Math.max(h, s.scrollHeight); }); tr.style.height = h + "px"; }
  window.addEventListener("resize", function () { if (q("[data-hb-track]")) fitTrack(); });
  (function () {
    if (!IOSMODE) return; var tr = q("[data-hb-track]"); if (!tr) return; var x0 = 0, y0 = 0;
    tr.addEventListener("touchstart", function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    tr.addEventListener("touchend", function (e) { var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return; var n = curPg + (dx > 0 ? 1 : -1); if (n < 0 || n >= PGS.length) return; setPg(n); }, { passive: true });
  })();
  function setPg(i) { curPg = i; try { goPg(i); } catch (e1) {} [].forEach.call(q("[data-hb-ptabs]").children, function (c, n) { c.classList.toggle("on", n === i); }); [].forEach.call(q("[data-hb-dots]").children, function (c, n) { c.classList.toggle("on", n === i); }); fitTrack(); }
  // سافاری آیفون/آیپد با scroll-snap و حرکت نرم برنامه‌ای کار نمی‌کند و مدل scrollLeft در راست‌به‌چپ هم بین نسخه‌ها فرق دارد؛
  // پس snap را لحظه‌ای خاموش می‌کنیم و فاصلهٔ واقعی اسلاید تا لبهٔ کارت را اندازه می‌گیریم (مستقل از علامت scrollLeft)
  // منوی همبرگری (☰): بخش‌های فعلی + بخش‌های «به‌زودی» + پروفایل
  (function () {
    if (!DRPAGE) return;
    var bar = document.querySelector(".hb-drbar"); if (!bar) return;
    var hb = document.createElement("button"); hb.type = "button"; hb.className = "hb-hmb"; hb.setAttribute("data-hb-hmb", ""); hb.setAttribute("aria-label", "منو"); hb.textContent = "☰"; bar.insertBefore(hb, bar.firstChild);
    try { var lg = document.querySelector(".hb-staffhdr .brandcol .logo"), tt = bar.querySelector(".hb-ttl"); if (lg && tt && !tt.querySelector(".hb-ttlogo")) { var c2 = lg.cloneNode(true); c2.setAttribute("class", "logo hb-ttlogo"); tt.insertBefore(c2, tt.firstChild); } } catch (e5) {}
    var MG = [["🩺", "مراجعین", ["today", "pt", "appt", "refs", "msgs"]], ["💰", "صندوق", ["cash", "cashall", "rep"]], ["🏥", "بخش‌ها", "depts"], ["💊", "داروخانه", ["pharm", "buy", "pdef", "psale"]], ["📦", "انبار", ["store", "equip", "buyc"]], ["🛍", "پت‌شاپ", ["shp", "shbuy", "shdef", "shsale"]], ["📒", "شناسنامه‌ها", ["list", "req", "code", "new", "adopt"]], ["💰", "مالی", ["svc", "work"]]]; 
    var MS = [];
    function fitM() { var m = document.querySelector("[data-hb-mnu]"), vv = window.visualViewport; if (!m || !vv || document.documentElement.classList.contains("hb-sidebar")) return; m.style.right = "auto"; m.style.bottom = "auto"; m.style.left = vv.offsetLeft + "px"; m.style.top = vv.offsetTop + "px"; m.style.width = vv.width + "px"; m.style.height = vv.height + "px"; }
    if (window.visualViewport) { window.visualViewport.addEventListener("resize", fitM); window.visualViewport.addEventListener("scroll", fitM); }
    function closeM() { var m = document.querySelector("[data-hb-mnu]"); if (m) m.remove(); document.documentElement.classList.remove("hb-mnuopen"); }
    // ---- منوی ثابت کناری در لپ‌تاپ ----
    function sbWide() { try { return DRPAGE && window.matchMedia("(min-width:1000px)").matches; } catch (x) { return false; } }
    function sbHidden() { try { return localStorage.getItem("dm_hb_sbh") === "1"; } catch (x) { return false; } }
    function closeMenu() { if (document.documentElement.classList.contains("hb-sidebar")) return; closeM(); }
    function sbSync(force) {
      var h = document.documentElement, want = sbWide() && !!tokGet() && isDr() && !sbHidden(), has = !!document.querySelector("[data-hb-mnu]");
      if (!want) { if (h.classList.contains("hb-sidebar")) { h.classList.remove("hb-sidebar"); closeM(); } return; }
      if (has && h.classList.contains("hb-sidebar") && !force) return;
      var sc = document.querySelector(".hb-mnuscr"), top = sc ? sc.scrollTop : 0;
      h.classList.add("hb-sidebar"); openM();
      sc = document.querySelector(".hb-mnuscr"); if (sc) sc.scrollTop = top;
    }
    function sbMark() {
      var m = document.querySelector("[data-hb-mnu]"); if (!m) return; var cur = root.getAttribute("data-dview") || "";
      [].forEach.call(m.querySelectorAll("[data-hb-mgo]"), function (b) { b.classList.toggle("on", b.getAttribute("data-hb-mgo") === cur); });
      var on = m.querySelector("[data-hb-mgo].on"); if (!on) return; var el = on.closest("[data-hb-msub]");
      while (el) { el.hidden = false; var id = el.getAttribute("data-hb-msub"), hd = m.querySelector('[data-hb-mg="' + id + '"]'); if (hd) { hd.classList.add("open"); var aw = hd.querySelector(".hb-arw"); if (aw) aw.textContent = "▴"; } el = el.parentElement ? el.parentElement.closest("[data-hb-msub]") : null; }
    }
    window.__hbSb = sbSync;
    try { var sbMq = window.matchMedia("(min-width:1000px)"); (sbMq.addEventListener ? sbMq.addEventListener("change", function () { sbSync(true); }) : sbMq.addListener(function () { sbSync(true); })); } catch (x) {}
    try { new MutationObserver(function () { setTimeout(function () { if (document.documentElement.classList.contains("hb-sidebar")) sbMark(); }, 30); }).observe(root, { attributes: true, attributeFilter: ["data-dview"] }); } catch (x) {}
    setInterval(function () { try { sbSync(); } catch (x) {} }, 3000);

    // ---- پنل مدیریت کاربران ----
    var US = null;
    function usFix(j) { if (j && Array.isArray(j.roles)) { var seen = {}; j.roles = j.roles.filter(function (r) { var k = r.key || r.name; if (seen[k]) return false; seen[k] = 1; return true; }); } return j; }
    function usBody() { return document.querySelector("[data-hb-usbody]"); }
    function usersPanel() {
      var m = document.createElement("div"); m.className = "hb-bnm hb-usm"; m.setAttribute("data-hb-usm", "");
      m.innerHTML = '<div class="hb-usbox"><div class="hb-ush"><b>⚙️ تنظیمات</b><button type="button" class="hb-mx" data-hb-usx aria-label="بستن">✕</button></div><div data-hb-usbody><p class="hb-qmsg">در حال بارگذاری…</p></div></div>';
      document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen"); usLoad();
    }
    function usClose() { var m = document.querySelector("[data-hb-usm]"); if (m) m.remove(); document.documentElement.classList.remove("hb-mnuopen"); }
    function usLoad() { api({ a: "userList", t: tokGet() }).then(function (j) { var b = usBody(); if (!b) return; if (!j.ok) { b.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } US = usFix(j); usList(); if (!usSynced) { usSynced = true; usPermSync(function (ch) { if (ch) usLoad(); }); } }); }
    function usAgo(u) { return u.ago < 0 ? "هنوز وارد نشده" : u.ago <= 300 ? "🟢 آنلاین" : u.ago < 3600 ? toolFa(Math.round(u.ago / 60)) + " دقیقه پیش" : u.ago < 86400 ? toolFa(Math.round(u.ago / 3600)) + " ساعت پیش" : toolFa(Math.round(u.ago / 86400)) + " روز پیش"; }
    function usLegacy() {
      var el = document.querySelector("[data-hb-uslegacy]"); if (!el) return;
      api({ a: "secUsers", t: tokGet() }).then(function (j) {
        if (!j.ok || !(j.items || []).length) { el.innerHTML = ""; return; }
        var mine = (US.items || []).map(function (u) { return u.name; });
        el.innerHTML = '<h4 class="hb-pth2">منشی‌های قدیمی (رمز مشترک)</h4><small class="hb-mut">این‌ها در Script Properties (SEC_USERS) تعریف شده‌اند. برای دسترسی جداگانه، با «＋ کاربر جدید» برای هر کدام کاربر شخصی بسازید؛ وقتی همه ساخته شدند SEC_USERS را پاک کنید.</small>'
          + j.items.map(function (u) { var on = u.ago >= 0 && u.ago <= 300; return '<div class="hb-usr off hb-uslg"><span><b>' + esc(u.name) + "</b> · قدیمی" + (mine.indexOf(u.name) > -1 ? " · ✅ کاربر شخصی هم دارد" : "") + "</span><em>" + (u.ago < 0 ? "هنوز وارد نشده" : on ? "🟢 آنلاین" : u.ago < 3600 ? toolFa(Math.round(u.ago / 60)) + " دقیقه پیش" : u.ago < 86400 ? toolFa(Math.round(u.ago / 3600)) + " ساعت پیش" : toolFa(Math.round(u.ago / 86400)) + " روز پیش") + "</em></div>"; }).join("");
      });
    }
    function usList() {
      var b = usBody(); if (!b) return; setTimeout(usLegacy, 0);
      b.innerHTML = '<div class="hb-usbtns"><button type="button" class="btn primary small" data-hb-usnew>＋ کاربر جدید</button><button type="button" class="btn ghost small" data-hb-usroles>🎭 نقش‌ها</button><button type="button" class="btn ghost small" data-hb-usdepts>🏥 بخش‌ها</button><button type="button" class="btn ghost small" data-hb-usshift>🗓 برنامهٔ کاری</button><button type="button" class="btn ghost small" data-hb-usalert>🔔 هشدار ایمیلی</button><button type="button" class="btn ghost small" data-hb-usaudit>🧾 سابقهٔ تغییرات</button></div>' + (US.items.length ? US.items.map(function (u) { return '<button type="button" class="hb-usr' + (u.active ? "" : " off") + '" data-hb-usedit="' + esc(u.id) + '"><span><b>' + esc(u.name) + "</b> · " + esc(u.roleName) + "</span><em>" + (u.active ? usAgo(u) : "غیرفعال") + "</em></button>"; }).join("") : '<p class="hb-qmsg">هنوز کاربر شخصی تعریف نشده است. با «＋ کاربر جدید» شروع کنید. ورود قبلی با رمز مشترک تا آن زمان کار می‌کند.</p>') + '<div data-hb-uslegacy></div>';
    }
    function usDefs() {
      var LB = { stock_mgr: "📦 انباردار: منوی داروخانه و انبار، تعریف کالا، ثبت و تأیید خرید", buy_entry: "ثبت فاکتور خرید (بعد از تأیید انباردار وارد موجودی می‌شود)", stock_use: "ثبت مصرف دارو و اقلام", inv_see: "دیدن موجودی هنگام فاکتور (منوی داروخانه را باز نمی‌کند)" };
      return (US.defs || Object.keys(US.perms).map(function (k) { return { key: k, label: US.perms[k], group: "" }; })).map(function (d) { return LB[d.key] ? Object.assign({}, d, { label: LB[d.key] }) : d; });
    }
    function usRoleOf(k) { return US.roles.filter(function (r) { return r.key === k; })[0] || { perms: [] }; }
    function usTicks(attr, on, roleP, cur, withDays) {   // فهرست تیک‌ها به تفکیک گروه
      var html = "", last = null;
      usDefs().forEach(function (d) {
        if (d.group !== last) { html += '<div class="hb-usgrp">' + esc(d.group || "") + "</div>"; last = d.group; }
        var chk = on.indexOf(d.key) > -1, fromRole = roleP && roleP.indexOf(d.key) > -1, ex = cur && cur.extra && d.key in cur.extra ? cur.extra[d.key] : null;
        var note = withDays ? (fromRole ? '<small class="hb-usrole"> · از نقش</small>' : chk && ex !== null ? "<small> · " + (ex ? "تا " + jLabel(ex) : "بدون محدودیت") + "</small>" : "") : "";
        html += '<div class="hb-usxr"><label><input type="checkbox" ' + attr + '="' + esc(d.key) + '"' + (chk ? " checked" : "") + "> " + esc(d.label) + note + "</label>" + (withDays ? '<input type="text" inputmode="numeric" dir="ltr" data-hb-usxd="' + esc(d.key) + '" placeholder="روز"' + (fromRole || !chk ? " hidden" : "") + ">" : "") + "</div>";
      });
      return html;
    }
    function usPacks() {
      var ds = (US.depts || []).filter(function (d) { return d.active; }), P = [["صندوق", ["today", "inv_view", "inv_pay", "rep_day"]], ["مراجعین", ["today", "patients", "pat_edit", "appts", "msg_send", "refer"]], ["ثبت مراجعه در پرونده (پزشک)", ["clinical", "patients", "pat_edit", "refer"]]];
      var dk = function (d) { return ["d_" + d.key, "c_t_" + d.key, "c_a_" + d.key, "c_r_" + d.key]; };
      var para = []; ds.filter(function (d) { return d.type !== "care"; }).forEach(function (d) { para = para.concat(dk(d)); }); if (para.length) P.push(["پاراکلینیک (همهٔ بخش‌ها)", para]);
      ds.forEach(function (d) { P.push([(d.icon || deptIcon(d.name)) + " " + d.name + " (امروز، همه بیماران، ارجاعات)", dk(d)]); });
      P.push(["دارو و تجهیزات", ["stock_mgr", "buy_entry", "stock_use", "inv_see"]], ["مالی", ["tariff", "rep_dr"]]);
      return P;
    }
    var usSynced = false;
    function usPermSync(cb) {   // برای هر بخش سه تیک (امروز، همه بیماران، ارجاعات) در «دسترسی‌های سفارشی» ساخته می‌شود
      var ds = (US.depts || []).filter(function (d) { return d.active; });
      api({ a: "cfgGet", t: tokGet() }).then(function (g) {
        var cur = (g && g.ok && g.cfg && g.cfg.perm_defs) || []; if (!Array.isArray(cur)) cur = []; var by = {}; cur.forEach(function (x) { if (x && x.key) by[x.key] = x; }), ch = false;
        ds.forEach(function (d) { [["t", "📅 امروز"], ["a", "👥 همه بیماران"], ["r", "🔁 ارجاعات"]].forEach(function (x) { var k = "c_" + x[0] + "_" + d.key; if (!/^c_[a-z0-9_]{1,24}$/.test(k)) return; var gr = "بخش " + d.name; if (!by[k] || by[k].label !== x[1] || by[k].group !== gr) { by[k] = { key: k, label: x[1], group: gr }; ch = true; } }); });
        if (!by.c_repall || by.c_repall.label !== "📊 گزارش کل درآمد و فروش") { by.c_repall = { key: "c_repall", label: "📊 گزارش کل درآمد و فروش", group: "مالی" }; ch = true; }
        if (!by.c_debtedit || by.c_debtedit.label !== "✏️ ویرایش پرونده‌های بدهکار") { by.c_debtedit = { key: "c_debtedit", label: "✏️ ویرایش پرونده‌های بدهکار", group: "صندوق و فاکتور" }; ch = true; }
        [["c_work", "📊 گزارش کارکرد خودم"], ["c_workall", "📊 گزارش کارکرد همهٔ دکترها"], ["c_addsvc", "➕ افزودن خدمت به فاکتور (به نام دکتر)"], ["c_price", "✏️ تغییر دستی قیمت کالا و خدمات"], ["c_sellph", "💊 فروش دارو (حضوری یا به پرونده)"], ["c_sellsh", "🛍 فروش پت‌شاپ (حضوری یا به پرونده)"], ["c_defsh", "🛍 تعریف کالای پت‌شاپ"], ["c_buysh", "🛍 ثبت فاکتور خرید پت‌شاپ"]].forEach(function (z) { if (!by[z[0]] || by[z[0]].label !== z[1]) { by[z[0]] = { key: z[0], label: z[1], group: "داروخانه و پت‌شاپ" }; ch = true; } });
        if (!ch) { if (cb) cb(false); return; }
        api({ a: "cfgSet", t: tokGet(), key: "perm_defs", val: Object.keys(by).map(function (k) { return by[k]; }) }).then(function () { if (cb) cb(true); });
      });
    }
    function usPackHtml(f) {
      var on = {}; [].forEach.call(f.querySelectorAll("[data-hb-usxp]:checked"), function (c) { on[c.getAttribute("data-hb-usxp")] = 1; });
      return usPacks().map(function (pk, i) { return '<label class="hb-usck hb-uspk"><input type="checkbox" data-hb-uspk="' + i + '"' + (pk[1].every(function (k) { return on[k]; }) ? " checked" : "") + "> " + esc(pk[0]) + "</label>"; }).join("");
    }
    function usForm(u) {
      var b = usBody(); if (!b) return; var cur = u || { id: "", name: "", role: US.roles.filter(function (r) { return r.base === "sec"; })[0] ? "sec" : US.roles[0].key, active: true, extra: {} };
      var rp = usRoleOf(cur.role).perms, on = u ? (cur.perms || rp) : rp;
      b.innerHTML = '<div class="hb-usf" data-hb-usid="' + esc(cur.id) + '"><label>نام و نام خانوادگی<input type="text" maxlength="40" data-hb-usname value="' + esc(cur.name) + '"></label>'
        + '<label>عنوان (مثلاً دکتر، تکنسین، مسئول پذیرش)<input type="text" maxlength="30" data-hb-ustitle value="' + esc(cur.title || "") + '"></label><label>شمارهٔ نظام دامپزشکی / پروانه (برای چاپ)<input type="text" dir="ltr" maxlength="20" data-hb-uslic value="' + esc(cur.lic || "") + '"></label><label>موبایل<input type="text" inputmode="numeric" dir="ltr" maxlength="16" data-hb-usphone value="' + esc(cur.phone || "") + '"></label><label>بخش اصلی (ورود مستقیم)<select data-hb-usdept><option value="">—</option>' + (US.depts || []).filter(function (d) { return d.active; }).map(function (d) { return '<option value="' + esc(d.key) + '"' + (cur.dept === d.key ? " selected" : "") + ">" + esc((d.icon || deptIcon(d.name)) + " " + d.name) + "</option>"; }).join("") + '</select></label>' + (u ? '<label>امضا یا مهر (تصویر، برای چاپ)<input type="file" accept="image/*" data-hb-ussig></label>' : "")
        + '<label>نقش (الگوی اولیهٔ تیک‌ها)<select data-hb-usrole>' + US.roles.map(function (r) { return '<option value="' + esc(r.key) + '"' + (r.key === cur.role ? " selected" : "") + ">" + esc(r.name) + (r.all ? " (همهٔ دسترسی‌ها)" : "") + "</option>"; }).join("") + "</select></label>"
        + '<label>' + (u ? "رمز موقت جدید (فقط اگر رمز را فراموش کرده)" : "رمز موقت (کاربر در اولین ورود عوضش می‌کند)") + '<input type="text" dir="ltr" autocomplete="off" data-hb-uspass placeholder="حداقل ۴ حرف"></label>'
        + (u ? '<label class="hb-usck"><input type="checkbox" data-hb-usact' + (cur.active ? " checked" : "") + "> فعال</label>" : "")
        + '<div class="hb-usex"><b>دسترسی بخش‌ها (میانبر)</b><small>هر کدام را بزنید، تیک‌های لازم آن بخش پایین خودکار زده می‌شود.</small><div class="hb-uspks" data-hb-uspks></div></div>'
        + '<div class="hb-usex"><b>دسترسی‌های این نفر</b><small>هر تیک = یک بخش یا کار. برای تیک‌هایی که جزو نقش نیستند می‌توانید تعداد روز بنویسید (موقت)؛ خالی = بدون محدودیت.</small><div data-hb-usticks>' + usTicks("data-hb-usxp", on, rp, cur, true) + "</div></div>"
        + '<p class="hb-err" data-hb-userr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-ussave>ذخیره</button><button type="button" class="btn ghost" data-hb-usback>برگشت</button></div></div>'; var fx0 = b.querySelector("[data-hb-usid]"), pb0 = b.querySelector("[data-hb-uspks]"); if (fx0 && pb0) pb0.innerHTML = usPackHtml(fx0);
    }
    function usRoles(edit) {
      var b = usBody(); if (!b) return; var cur = edit ? US.roles.filter(function (r) { return r.key === edit; })[0] : null;
      b.innerHTML = '<div class="hb-usbtns"><button type="button" class="btn ghost small" data-hb-usback>→ برگشت</button></div><h4 class="hb-pth2">نقش‌ها</h4>' + US.roles.map(function (r) { return '<button type="button" class="hb-usr" data-hb-usrole2="' + esc(r.key) + '"' + (r.all ? " disabled" : "") + "><span><b>" + esc(r.name) + "</b> · " + (r.base === "sec" ? "صفحهٔ منشی" : "صفحهٔ دکتر") + "</span><em>" + (r.all ? "همهٔ دسترسی‌ها" : "ویرایش") + "</em></button>"; }).join("")
        + '<div class="hb-usf" data-hb-usrk="' + esc(cur ? cur.key : "") + '"><h4 class="hb-pth2">' + (cur ? "ویرایش نقش «" + esc(cur.name) + "»" : "＋ نقش جدید") + '</h4><label>نام نقش<input type="text" maxlength="40" data-hb-rname value="' + esc(cur ? cur.name : "") + '"' + (cur && cur.builtin ? " disabled" : "") + '></label><label>صفحه<select data-hb-rbase' + (cur && cur.builtin ? " disabled" : "") + '><option value="sec"' + (cur && cur.base === "sec" ? " selected" : "") + '>صفحهٔ منشی</option><option value="dr"' + (cur && cur.base === "dr" ? " selected" : "") + ">صفحهٔ دکتر</option></select></label>"
        + '<div class="hb-usex"><b>تیک‌های پیش‌فرض این نقش</b><small>تغییر نقش، تیک‌های افرادی را که جداگانه تنظیم شده‌اند عوض نمی‌کند.</small>' + usTicks("data-hb-rperm", cur ? cur.perms : [], null, null, false) + '</div><p class="hb-err" data-hb-userr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-rsave>ذخیرهٔ نقش</button></div></div>';
    }
    function usAlert(j0) {
      var b = usBody(); if (!b) return;
      var draw = function (j) {
        if (!j.ok) { b.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } var c = j.cfg, hs = "";
        for (var h = 0; h < 24; h++) hs += '<option value="' + h + '"' + (c.hour === h ? " selected" : "") + ">ساعت " + toolFa(h) + "</option>";
        b.innerHTML = '<div class="hb-usbtns"><button type="button" class="btn ghost small" data-hb-usback>→ برگشت</button></div><div class="hb-usf" data-hb-alf><h4 class="hb-pth2">🔔 هشدار ایمیلی روزانه</h4><small class="hb-mut">هر روز در ساعت انتخابی، فهرست کمبودها، اقلام نزدیک انقضا، تاریخ‌گذشته‌ها، تجهیزات در تعمیر و فاکتورهای در انتظار تأیید به این ایمیل فرستاده می‌شود (اگر هشداری نباشد ایمیلی نمی‌آید). در سایت هم با عدد قرمز کنار «دارو و تجهیزات» دیده می‌شود.</small>'
          + '<label>ایمیل<input type="email" dir="ltr" data-al="email" value="' + esc(c.email) + '" placeholder="name@example.com"></label><label>ساعت ارسال<select data-al="hour">' + hs + '</select></label><label>هشدار انقضا، پیش‌فرض چند روز قبل<input type="text" inputmode="numeric" dir="ltr" data-al="exp" value="' + esc(c.expDays) + '"></label><label class="hb-usck"><input type="checkbox" data-al="on"' + (c.on ? " checked" : "") + "> ارسال روزانه فعال باشد</label>"
          + (j.trig === false && c.on ? '<p class="hb-err">زمان‌بندی خودکار هنوز فعال نشده؛ یک بار در Apps Script تابع <b dir="ltr">setupStockAlerts</b> را اجرا و اجازه بدهید.</p>' : "") + (c.last ? '<small class="hb-mut">آخرین ارسال: ' + esc(jLabel(c.last)) + "</small>" : "")
          + '<p class="hb-err" data-hb-userr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-alsave>ذخیره</button><button type="button" class="btn ghost" data-hb-altest>ذخیره و ارسال آزمایشی</button></div></div>';
      };
      if (j0) return draw(j0); b.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>'; api({ a: "alertCfg", t: tokGet() }).then(draw);
    }
    function usAudit(kind) {
      var b = usBody(); if (!b) return; b.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
      api({ a: "auditList", t: tokGet(), kind: kind, limit: 300 }).then(function (j) { b = usBody(); if (!b) return; if (!j.ok) { b.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } b.innerHTML = auditHtml(j.items || [], kind); var sl = b.querySelector("[data-hb-aukind]"); if (sl) sl.addEventListener("change", function () { usAudit(sl.value); }); });
    }
    function norm1(x) { return String(x || "").replace(/\s+/g, " ").trim(); }
    function usDepts(edit) {
      if (US.refRs === undefined) { US.refRs = {}; api({ a: "cfgGet", t: tokGet() }).then(function (g) { US.refRs = (g.cfg && g.cfg.ref_reasons) || {}; usDepts(edit); }); }
      var b = usBody(); if (!b) return; var ds = US.depts || [], cur = edit ? ds.filter(function (d) { return d.key === edit; })[0] : null;
      b.innerHTML = '<div class="hb-usbtns"><button type="button" class="btn ghost small" data-hb-usback>→ برگشت</button></div><h4 class="hb-pth2">بخش‌ها</h4>' + (ds.length ? ds.map(function (d) { return '<button type="button" class="hb-usr' + (d.active ? "" : " off") + '" data-hb-dpedit="' + esc(d.key) + '"><span><b>' + (d.icon || deptIcon(d.name)) + " " + esc(d.name) + "</b> · " + (d.type === "care" ? "درمانی" : d.kind === "lab" ? "آزمایشگاه" : d.kind === "img" ? "تصویربرداری" : "پاراکلینیک") + "</span><em>" + (d.active ? "فعال" : "غیرفعال") + "</em></button>"; }).join("") : '<p class="hb-qmsg">هنوز بخشی تعریف نشده است (مثلاً آزمایشگاه، رادیولوژی، جراحی).</p>')
        + '<div class="hb-usf" data-hb-dpk="' + esc(cur ? cur.key : "") + '"><h4 class="hb-pth2">' + (cur ? "ویرایش بخش" : "＋ بخش جدید") + '</h4><label>نام بخش<input type="text" maxlength="40" data-hb-dpname value="' + esc(cur ? cur.name : "") + '" placeholder="مثلاً آزمایشگاه یا جراحی"></label><label>نوع بخش<select data-hb-dptype>' + [["auto", "🔬 پاراکلینیک (نوع از روی اسم)"], ["lab", "🧪 آزمایشگاه"], ["img", "🩻 تصویربرداری (رادیولوژی، سونو…)"], ["other", "🔬 پاراکلینیک دیگر"], ["care", "🏥 درمانی یا خدماتی (جراحی، دندان، بستری، آرایشگاه…)"]].map(function (o) { var cv = !cur ? "auto" : cur.type === "care" || cur.kind === "care" ? "care" : cur.kind === "lab" ? "lab" : cur.kind === "img" ? "img" : cur.kind === "other" ? "other" : "auto"; return '<option value="' + o[0] + '"' + (cv === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + '</select></label><label>لینک و پیامک جواب برای صاحب پت<select data-hb-dplink><option value="">خودکار (فقط آزمایش و تصویربرداری)</option><option value="1"' + (cur && cur.link === "1" ? " selected" : "") + '>همیشه دارد</option><option value="0"' + (cur && cur.link === "0" ? " selected" : "") + '>ندارد</option></select></label><label>آیکون<input type="text" maxlength="4" data-hb-dpicon value="' + esc(cur ? cur.icon || "" : "") + '" placeholder="مثلاً 🧪"></label><label>ترتیب در منو<input type="text" inputmode="numeric" dir="ltr" data-hb-dpsort value="' + esc(cur ? cur.sort || "" : "") + '" placeholder="۱ = اول"></label>' + (cur ? '<label class="hb-usck"><input type="checkbox" data-hb-dpact' + (cur.active ? " checked" : "") + "> فعال</label>" : "") + '<label>دلیل‌های ارجاع به این بخش (هر خط یک مورد، مثلاً CBC)<textarea rows="5" maxlength="1200" data-hb-dprs placeholder="CBC&#10;CBT&#10;آزمایش ادرار&#10;آزمایش مدفوع">' + esc(((cur && US.refRs && US.refRs[cur.key]) || []).join("\n")) + '</textarea></label><small class="hb-mut">بعد از ساخت بخش، در فرم هر کاربر تیک «کار در بخش» را بزنید تا ارجاع‌های آن بخش را ببیند.</small><p class="hb-err" data-hb-userr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-dpsave>ذخیرهٔ بخش</button>' + (cur ? '<button type="button" class="btn ghost" data-hb-usdepts>بخش جدید</button>' : "") + "</div>" + (cur ? '<button type="button" class="btn ghost hb-bman" data-hb-tpl="' + esc(cur.key) + '">🧪 قالب‌های نتیجهٔ این بخش</button>' : "") + "</div>";
    }
    // ---- قالب‌های نتیجهٔ هر بخش ----
    var TP = null, TPdept = "";
    var TP_TYPES = { num: "عدد", text: "متن", choice: "انتخابی", date: "تاریخ" };
    function usTpls(dk) {
      TPdept = dk; var b = usBody(); if (!b) return; b.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
      api({ a: "tplList", t: tokGet(), all: 1 }).then(function (j) { if (!j.ok) { b.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } TP = j.items || []; usTplList(); });
    }

  function tplStdAdd() { var b = usBody(); if (b) b.innerHTML = '<p class="hb-qmsg">در حال افزودن قالب‌ها…</p>'; tplStdRun(TPdept, function () { usTpls(TPdept); }); }
    function usTplList() {
      var b = usBody(); if (!b) return; var d = (US.depts || []).filter(function (x) { return x.key === TPdept; })[0] || { name: "" }, l = TP.filter(function (t) { return t.dept === TPdept; });
      b.innerHTML = '<div class="hb-usbtns"><button type="button" class="btn ghost small" data-hb-dpedit="' + esc(TPdept) + '">→ برگشت</button><button type="button" class="btn primary small" data-hb-tpnew>＋ قالب جدید</button><button type="button" class="btn ghost small" data-hb-tpstd>⬇️ قالب‌های استاندارد</button></div><h4 class="hb-pth2">🧪 قالب‌های نتیجهٔ ' + esc(d.name) + "</h4>"
        + (l.length ? l.map(function (t) { return '<button type="button" class="hb-usr' + (t.active ? "" : " off") + '" data-hb-tpedit="' + esc(t.id) + '"><span><b>' + esc(t.name) + "</b></span><em>" + toolFa(t.fields.length) + " مورد" + (t.active ? "" : " · غیرفعال") + "</em></button>"; }).join("") : '<p class="hb-qmsg">هنوز قالبی ندارد. مثلاً «CBC» با موارد WBC، RBC، HGB و… بسازید.</p>');
    }
    function tpRow(f) {
      f = f || { label: "", type: "num", unit: "", dog: ["", ""], cat: ["", ""], opts: [] };
      return '<div class="hb-tpr" data-k="' + esc(f.k || "") + '"><div class="hb-tpr1"><input type="text" maxlength="40" data-tp="label" value="' + esc(f.label) + '" placeholder="نام مورد (مثلاً WBC)"><select data-tp="type">' + Object.keys(TP_TYPES).map(function (k) { return '<option value="' + k + '"' + (f.type === k ? " selected" : "") + ">" + TP_TYPES[k] + "</option>"; }).join("") + '</select><button type="button" class="hb-qb" data-hb-tpup aria-label="بالا">↑</button><button type="button" class="hb-qb" data-hb-tpdel aria-label="حذف">✕</button></div>'
        + '<div class="hb-tpr2"' + (f.type === "num" ? "" : " hidden") + '><input type="text" dir="ltr" maxlength="15" data-tp="unit" value="' + esc(f.unit || "") + '" placeholder="واحد"><span>🐶</span><input type="text" dir="ltr" inputmode="decimal" data-tp="d0" value="' + esc(f.dog[0]) + '" placeholder="از"><input type="text" dir="ltr" inputmode="decimal" data-tp="d1" value="' + esc(f.dog[1]) + '" placeholder="تا"><span>🐱</span><input type="text" dir="ltr" inputmode="decimal" data-tp="c0" value="' + esc(f.cat[0]) + '" placeholder="از"><input type="text" dir="ltr" inputmode="decimal" data-tp="c1" value="' + esc(f.cat[1]) + '" placeholder="تا"></div>'
        + '<div class="hb-tpr3"' + (f.type === "choice" ? "" : " hidden") + '><input type="text" data-tp="opts" value="' + esc((f.opts || []).join("، ")) + '" placeholder="گزینه‌ها با ویرگول: منفی، مثبت، مشکوک"></div></div>';
    }
    function usTplForm(t) {
      var b = usBody(); if (!b) return;
      b.innerHTML = '<div class="hb-usf" data-hb-tpid="' + esc(t ? t.id : "") + '"><div class="hb-usbtns"><button type="button" class="btn ghost small" data-hb-tpback>→ برگشت</button></div><label>نام قالب<input type="text" maxlength="40" data-hb-tpname value="' + esc(t ? t.name : "") + '" placeholder="مثلاً CBC"></label>' + (t ? '<label class="hb-usck"><input type="checkbox" data-hb-tpact' + (t.active ? " checked" : "") + "> فعال</label>" : "")
        + '<b class="hb-mut">موارد قالب</b><small class="hb-mut">برای «عدد»: واحد و محدودهٔ نرمال سگ و گربه؛ عدد بیرون از محدوده در فرم نتیجه قرمز می‌شود.</small><div data-hb-tprows>' + (t && t.fields.length ? t.fields.map(tpRow).join("") : tpRow()) + '</div><button type="button" class="btn ghost small" data-hb-tpadd>＋ مورد جدید</button><p class="hb-err" data-hb-userr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-tpsave>ذخیرهٔ قالب</button></div></div>';
    }
    document.addEventListener("change", function (e) { var s0 = e.target; if (!s0.matches || !s0.matches('.hb-tpr [data-tp="type"]')) return; var r = s0.closest(".hb-tpr"); r.querySelector(".hb-tpr2").hidden = s0.value !== "num"; r.querySelector(".hb-tpr3").hidden = s0.value !== "choice"; });
    document.addEventListener("click", function (e) {
      var t = e.target, b; if (!t.closest || !t.closest("[data-hb-usm]")) return;
      if ((b = t.closest("[data-hb-tpl]"))) { usTpls(b.getAttribute("data-hb-tpl")); return; }
      if (t.closest("[data-hb-tpnew]")) { usTplForm(null); return; }
      if (t.closest("[data-hb-tpstd]")) { tplStdAdd(); return; }
      if (t.closest("[data-hb-tpback]")) { usTplList(); return; }
      if ((b = t.closest("[data-hb-tpedit]"))) { var id = b.getAttribute("data-hb-tpedit"); usTplForm(TP.filter(function (x) { return x.id === id; })[0]); return; }
      if (t.closest("[data-hb-tpadd]")) { var rs = document.querySelector("[data-hb-tprows]"); rs.insertAdjacentHTML("beforeend", tpRow()); var li = rs.lastElementChild.querySelector('[data-tp="label"]'); if (li) li.focus(); return; }
      if ((b = t.closest("[data-hb-tpdel]"))) { var r = b.closest(".hb-tpr"); if (r.parentNode.children.length > 1) r.remove(); else [].forEach.call(r.querySelectorAll("input"), function (x) { x.value = ""; }); return; }
      if ((b = t.closest("[data-hb-tpup]"))) { var r2 = b.closest(".hb-tpr"); if (r2.previousElementSibling) r2.parentNode.insertBefore(r2, r2.previousElementSibling); return; }
      if (t.closest("[data-hb-tpsave]")) {
        var f = t.closest("[data-hb-tpid]"), er = f.querySelector("[data-hb-userr]"), act = f.querySelector("[data-hb-tpact]"), g = function (r, k) { var x = r.querySelector('[data-tp="' + k + '"]'); return x ? x.value.trim() : ""; };
        var v = { id: f.getAttribute("data-hb-tpid"), dept: TPdept, name: f.querySelector("[data-hb-tpname]").value.trim(), fields: [] };
        if (act) v.active = act.checked;
        [].forEach.call(f.querySelectorAll(".hb-tpr"), function (r) { var lb = g(r, "label"); if (!lb) return; var n = function (k) { return faDigits2(g(r, k)); }; v.fields.push({ k: r.getAttribute("data-k") || "", label: lb, type: g(r, "type"), unit: g(r, "unit"), dog: [n("d0"), n("d1")], cat: [n("c0"), n("c1")], opts: g(r, "opts").split(/[،,]/).map(function (x) { return x.trim(); }).filter(Boolean) }); });
        if (!v.name) { er.textContent = "نام قالب را بنویسید."; er.hidden = false; return; } if (!v.fields.length) { er.textContent = "حداقل یک مورد بنویسید."; er.hidden = false; return; }
        api({ a: "tplSave", t: tokGet(), v: v }).then(function (j) { if (!j.ok) { er.textContent = US_ERR[j.err] || errMsg(j.err); er.hidden = false; return; } TP = j.items || []; try { window.__hbTplDrop && window.__hbTplDrop(); } catch (x) {} usTplList(); toast("✅ قالب ذخیره شد."); });
      }
    });
    var US_ERR = { dup: "این نام قبلاً ثبت شده است.", weakpass: "رمز حداقل ۴ حرف باشد.", self: "نمی‌توانید خودتان را غیرفعال کنید.", builtin: "نقش‌های ثابت قابل ویرایش نیستند.", bad: "اطلاعات ناقص است." };
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t.closest || !document.querySelector("[data-hb-usm]") || !(t.closest("[data-hb-usm]"))) return; var b;
      if (t.closest("[data-hb-usx]") || t === document.querySelector("[data-hb-usm]")) { usClose(); return; }
      if (t.closest("[data-hb-usnew]")) { usForm(null); return; }
      if (t.closest("[data-hb-usroles]")) { usRoles(""); return; }
      if (t.closest("[data-hb-usdepts]")) { usDepts(""); return; }
      if (t.closest("[data-hb-usshift]")) { shuOpen(); return; }
      if (t.closest("[data-hb-usalert]")) { usAlert(null); return; }
      if (t.closest("[data-hb-usaudit]")) { usAudit(""); return; }
      if (t.closest("[data-hb-alsave]") || t.closest("[data-hb-altest]")) {
        var fa = t.closest("[data-hb-alf]"), era = fa.querySelector("[data-hb-userr]"), test = !!t.closest("[data-hb-altest]");
        var av = { email: fa.querySelector("[data-al=email]").value.trim(), hour: fa.querySelector("[data-al=hour]").value, expDays: faDigits2(fa.querySelector("[data-al=exp]").value) || 90, on: fa.querySelector("[data-al=on]").checked };
        if (av.on && !av.email) { era.textContent = "ایمیل را بنویسید."; era.hidden = false; return; }
        api({ a: "alertCfg", t: tokGet(), v: av }).then(function (j) {
          if (!j.ok) { era.textContent = j.err === "bad" ? "ایمیل درست نیست." : errMsg(j.err); era.hidden = false; return; }
          if (!test) { usAlert(j); toast("✅ تنظیمات هشدار ذخیره شد."); return; }
          api({ a: "alertTest", t: tokGet() }).then(function (k) { usAlert(j); toast(k.ok ? "📩 ایمیل آزمایشی فرستاده شد؛ صندوق ایمیل (و Spam) را ببینید." : "⚠️ ارسال نشد" + (k.err === "noemail" ? ": ایمیل ثبت نشده." : "؛ یک بار تابع setupStockAlerts را در Apps Script اجرا کنید."), 7000); });
        });
        return;
      }
      if ((b = t.closest("[data-hb-dpedit]"))) { usDepts(b.getAttribute("data-hb-dpedit")); return; }
      if (t.closest("[data-hb-dpsave]")) {
        var f3 = t.closest("[data-hb-dpk]"), er3 = f3.querySelector("[data-hb-userr]"), dv = { key: f3.getAttribute("data-hb-dpk"), name: f3.querySelector("[data-hb-dpname]").value.trim() }, da = f3.querySelector("[data-hb-dpact]"), tp = f3.querySelector("[data-hb-dptype]").value, lk = f3.querySelector("[data-hb-dplink]").value;
        if (!dv.name) { er3.textContent = "نام بخش را بنویسید."; er3.hidden = false; return; } if (da) dv.active = da.checked;
        dv.type = tp === "care" ? "care" : "para"; dv.kind = tp === "auto" ? "" : tp; dv.link = lk === "1" ? true : lk === "0" ? false : ""; dv.icon = f3.querySelector("[data-hb-dpicon]").value.trim(); dv.sort = faDigits(f3.querySelector("[data-hb-dpsort]").value) || 0;
        api({ a: "deptSave", t: tokGet(), v: dv }).then(function (j) { if (!j.ok) { er3.textContent = US_ERR[j.err] || errMsg(j.err); er3.hidden = false; return; } US = usFix(j); var dk = ((j.depts || []).filter(function (d) { return norm1(d.name) === norm1(dv.name); })[0] || {}).key || dv.key, ta = f3.querySelector("[data-hb-dprs]"); if (ta && dk) { var lst = ta.value.split(/\n/).map(function (x) { return x.trim().slice(0, 60); }).filter(Boolean).slice(0, 40); api({ a: "cfgGet", t: tokGet() }).then(function (g) { var rr = Object.assign({}, (g.cfg && g.cfg.ref_reasons) || {}); if (lst.length) rr[dk] = lst; else delete rr[dk]; return api({ a: "cfgSet", t: tokGet(), key: "ref_reasons", val: rr }); }).then(function (k) { if (k && k.ok) US.refRs = (k.cfg || {}).ref_reasons || {}; }); } usSynced = false; usList(); usPermSync(function (ch) { if (ch) usLoad(); }); try { deptSync(j.depts || []); } catch (x) {} toast(dv.key ? "✅ بخش با موفقیت ذخیره شد." : "✅ بخش با موفقیت ساخته شد."); });
        return;
      }
      if (t.closest("[data-hb-usback]")) { usList(); return; }
      if ((b = t.closest("[data-hb-usedit]"))) { var id = b.getAttribute("data-hb-usedit"); usForm(US.items.filter(function (u) { return String(u.id) === id; })[0]); return; }
      if ((b = t.closest("[data-hb-usrole2]")) && !b.disabled) { usRoles(b.getAttribute("data-hb-usrole2")); return; }
      if (t.closest("[data-hb-ussave]")) {
        var f = t.closest("[data-hb-usid]"), er = f.querySelector("[data-hb-userr]"), v = { id: f.getAttribute("data-hb-usid"), name: f.querySelector("[data-hb-usname]").value.trim(), role: f.querySelector("[data-hb-usrole]").value, extra: {}, title: f.querySelector("[data-hb-ustitle]").value.trim(), lic: f.querySelector("[data-hb-uslic]").value.trim(), phone: faDigits(f.querySelector("[data-hb-usphone]").value), dept: f.querySelector("[data-hb-usdept]").value }, pw = f.querySelector("[data-hb-uspass]").value.trim(), ac = f.querySelector("[data-hb-usact]");
        if (!v.name) { er.textContent = "نام را بنویسید."; er.hidden = false; return; } if (pw) v.pass = pw; if (ac) v.active = ac.checked;
        v.perms = []; v.days = {}; delete v.extra; var sgf = f.querySelector("[data-hb-ussig]"), sgFile = sgf && sgf.files && sgf.files[0];
        [].forEach.call(f.querySelectorAll("[data-hb-usxp]"), function (c) { if (!c.checked) return; var p = c.getAttribute("data-hb-usxp"), di = f.querySelector('[data-hb-usxd="' + p + '"]'), d = di && !di.hidden ? faDigits(di.value).replace(/\D/g, "") : ""; v.perms.push(p); if (d) v.days[p] = Number(d); });
        api({ a: "userSave", t: tokGet(), v: v }).then(function (j) { if (!j.ok) { er.textContent = US_ERR[j.err] || errMsg(j.err); er.hidden = false; return; } US = usFix(j); usList(); toast(v.id ? "✅ کاربر با موفقیت ذخیره شد." : "✅ کاربر با موفقیت ساخته شد.");
          if (sgFile && v.id) fileAsData(sgFile).then(function (d) { return api({ a: "fileUp", t: tokGet(), ent: "sig", uid: v.id, name: "sig", mime: d.mime, data: d.data }); }).then(function (k) { toast(k && k.ok ? "✅ امضا ذخیره شد." : "⚠️ امضا ذخیره نشد."); }); });
        return;
      }
      if (t.closest("[data-hb-rsave]")) {
        var f2 = t.closest("[data-hb-usrk]"), er2 = f2.querySelector("[data-hb-userr]"), rv = { key: f2.getAttribute("data-hb-usrk"), name: f2.querySelector("[data-hb-rname]").value.trim(), base: f2.querySelector("[data-hb-rbase]").value, perms: [] };
        if (!rv.name) { er2.textContent = "نام نقش را بنویسید."; er2.hidden = false; return; }
        [].forEach.call(f2.querySelectorAll("[data-hb-rperm]"), function (c) { if (c.checked) rv.perms.push(c.getAttribute("data-hb-rperm")); });
        api({ a: "roleSave", t: tokGet(), v: rv }).then(function (j) { if (!j.ok) { er2.textContent = US_ERR[j.err] || errMsg(j.err); er2.hidden = false; return; } US = usFix(j); usList(); toast(rv.key ? "✅ نقش با موفقیت ذخیره شد." : "✅ نقش با موفقیت ساخته شد."); });
      }
    });
    function openM(again) {
      if (!meGet() && !again && srvOn()) { api({ a: "me", t: tokGet() }).then(function (j) { if (j && j.ok) { try { localStorage.setItem("dm_hb_me", JSON.stringify({ name: j.name || "", roleName: j.roleName || "", perms: j.perms || [], id: j.id || "", dept: j.dept || "", v38: "id" in j })); } catch (x) {} } openM(true); }); return; }
      closeM(); var me = meGet() || {}, canUsers = can("users"); var tx = {}, cur = root.getAttribute("data-dview") || "";
      [].forEach.call(root.querySelectorAll("[data-hb-dtab]"), function (b) { var v = b.getAttribute("data-hb-dtab"), t = (b.textContent || "").replace(/\s+/g, " ").trim(); if (t && !tx[v]) tx[v] = t; });
      var items = "";
      var stn = Number(localStorage.getItem("dm_hb_stkn") || 0), rfn = Number(localStorage.getItem("dm_hb_refn") || 0);
      var leaf = function (k, cls, label) { return '<button type="button" class="hb-mi ' + cls + (cur === k ? " on" : "") + '" data-hb-mgo="' + k + '">' + esc(label || tx[k]) + (k === "refs" ? ' <span class="hb-refn" data-hb-refn' + (rfn ? "" : " hidden") + ">" + (rfn ? toolFa(rfn) : "") + "</span>" : "") + "</button>"; };
      var okv = function (k) { return tx[k] && viewOK(k); };
      var hdr = function (id, label, open, badge) { return '<button type="button" class="hb-mi hb-mg' + (open ? " open" : "") + '" data-hb-mg="' + id + '"><span>' + label + (badge ? ' <span class="hb-refn" data-hb-stkn>' + toolFa(badge) + "</span>" : "") + '</span><span class="hb-arw">' + (open ? "▴" : "▾") + "</span></button>"; };
      var internal = can("clinical"), para = deptViews("para").filter(okv), care = deptViews("care").filter(okv);
      MG.forEach(function (g, gi) {
        if (g[2] === "depts") {
          var SX = ["", "__a", "__r"], ds = deptsGet().filter(function (d) { return SX.some(function (x) { return okv("dp_" + d.key + x); }); }).map(function (d, i) { return { d: d, i: i }; }).sort(function (a, b) { var ia = a.d.name === "داخلی" ? 0 : 1, ib = b.d.name === "داخلی" ? 0 : 1; return ia - ib || a.i - b.i; }).map(function (o) { return o.d; }); if (!ds.length) return;
          var curK = /^dp_/.test(cur) ? dvKey(cur) : "", sub = "", paraDone = false, di = 0;
          var dgroup = function (id, d) { var o = curK === d.key; return hdr(id, deptIcon(d.name) + " " + esc(d.name), o) + '<div class="hb-msub hb-msub2" data-hb-msub="' + id + '"' + (o ? "" : " hidden") + ">" + SX.filter(function (x) { return okv("dp_" + d.key + x); }).map(function (x) { return leaf("dp_" + d.key + x, "hb-mis hb-mis2"); }).join("") + "</div>"; };
          ds.forEach(function (d) {
            if (d.type === "care") { sub += dgroup(gi + ".c" + (di++), d); return; }
            if (paraDone) return; paraDone = true; var pl = ds.filter(function (x) { return x.type !== "care"; }), po = pl.some(function (x) { return x.key === curK; });
            sub += hdr(gi + ".p", "🔬 پاراکلینیک", po) + '<div class="hb-msub hb-msub2" data-hb-msub="' + gi + '.p"' + (po ? "" : " hidden") + ">" + pl.map(function (x, i) { return dgroup(gi + ".p.d" + i, x); }).join("") + "</div>";
          });
          var openG = !!curK; items += hdr(String(gi), g[0] + " " + g[1], openG) + '<div class="hb-msub" data-hb-msub="' + gi + '"' + (openG ? "" : " hidden") + ">" + sub + "</div>"; return;
        }
        var av = g[2].filter(okv); if (g[1] === "مراجعین") { var recep = can("today") || can("appts"); av = av.filter(function (k) { return k === "pt" ? (recep || !internal) : k === "refs" ? (!internal && can("patients")) : true; }); } if (!av.length) return;
        if (av.length === 1 && g[1] === "مالی") { items += leaf(av[0], ""); return; }
        var open2 = av.indexOf(cur) > -1, sn = 0; if (av.indexOf("pharm") > -1) sn = STK && STK.alerts ? STK.alerts.filter(function (z) { return (z.kind === "drug" && !alShop(z)) || z.t === "pending"; }).length : stn; else if (av.indexOf("shp") > -1) sn = STK && STK.alerts ? STK.alerts.filter(function (z) { return z.kind === "drug" && alShop(z); }).length : 0; else if (av.indexOf("store") > -1) sn = STK && STK.alerts ? STK.alerts.filter(function (z) { return z.kind === "cons" || z.kind === "equip"; }).length : 0;
        items += hdr(String(gi), g[0] + " " + g[1], open2, sn) + '<div class="hb-msub" data-hb-msub="' + gi + '"' + (open2 ? "" : " hidden") + ">" + av.map(function (k) { return leaf(k, "hb-mis"); }).join("") + "</div>";
      });
      MS.forEach(function (g, gi) {
        items += '<button type="button" class="hb-mi hb-mg hb-misoon" data-hb-mg="s' + gi + '"><span>' + g[0] + " " + g[1] + '</span><span><small>به‌زودی</small> <span class="hb-arw">▾</span></span></button><div class="hb-msub" data-hb-msub="s' + gi + '" hidden>' + g[2].map(function (x) { return '<button type="button" class="hb-mi hb-mis hb-misoon" data-hb-msoon="' + x[1] + '"><span>' + x[0] + " " + x[1] + "</span><small>به‌زودی</small></button>"; }).join("") + "</div>";
      });
      var ver = (document.querySelector(".hb-ver") || {}).textContent || "";
      var mRole = me.roleName || (SECP ? "منشی پذیرش" : "دکتر"), mName = me.name || (SECP ? (function () { try { return localStorage.getItem("dm_hb_user") || ""; } catch (x) { return ""; } })() || "پذیرش کلینیک" : "دکتر نیلوفر مساوات");
      var m = document.createElement("div"); m.className = "hb-mnu"; m.setAttribute("data-hb-mnu", "");
      m.innerHTML = '<div class="hb-mnuov" data-hb-mclose></div><div class="hb-mnup"><div class="hb-mnuh"><b>منو</b><span class="hb-mnuhr"><button type="button" class="hb-mx" data-hb-mclose aria-label="بستن">✕</button></span></div><div class="hb-mnuscr"><button type="button" class="hb-mi hb-mhome" data-hb-mhome>🏠 خانه</button><div class="hb-mnus">بخش‌ها</div>' + items
        + (canUsers ? '<div class="hb-mnus">مدیریت</div><button type="button" class="hb-mi" data-hb-musers>⚙️ تنظیمات</button>' : "") + '</div><div class="hb-mnuft"><div class="hb-mprof" data-hb-mprofbox hidden><div><span>سمت</span><b>' + esc(me.roleName || (SECP ? "منشی پذیرش" : "دکتر")) + "</b></div><div><span>نام</span><b>" + esc(me.name || (SECP ? (function () { try { return localStorage.getItem("dm_hb_user") || ""; } catch (x) { return ""; } })() || "پذیرش کلینیک" : "دکتر نیلوفر مساوات")) + "</b></div><div><span>کلینیک</span><b>کلینیک دکتر مساوات</b></div><div><span>امروز</span><b>" + esc(wdOf(isoNow()) + " " + jLabel(isoNow())) + "</b></div>" + (ver ? "<div><span>نسخه</span><b dir=\"ltr\">" + esc(ver) + "</b></div>" : "") + '<button type="button" class="btn small ghost" data-hb-mchpw>🔑 تغییر رمز</button><button type="button" class="btn small ghost" data-hb-mss>🌙 فعال‌کردن محافظ صفحه</button><button type="button" class="btn small ghost" data-hb-mss="pv">🎞 پیش‌نمایش محافظ‌ها (قبلی/بعدی)</button></div><div class="hb-mufrow" style="display:flex;align-items:center;gap:8px"><button type="button" class="hb-mufoot" data-hb-mprof style="flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:8px;background:transparent;border:0;padding:4px 2px;text-align:right;font-family:inherit;color:#243b5e"><span class="hb-mav">' + esc(String(mName).trim().charAt(0) || "؟") + '</span><span class="hb-mun"><b>' + esc(mName) + '</b><small>' + esc(mRole) + '</small></span><span class="hb-arw">▴</span></button><button type="button" class="hb-mout2" data-hb-mout style="flex:0 0 auto;height:32px;min-height:0;width:auto;padding:0 14px;margin:0;border:0;border-radius:8px;background:#c0392b;color:#fff;font-size:13px;font-weight:700;font-family:inherit">خروج</button></div></div></div>';
      document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen"); menuPlain(m); fitM();
    }
    function menuPlain(m) {
      try { if (document.documentElement.classList.contains("hb-sidebar")) { document.documentElement.classList.remove("hb-mnuopen"); var nm0 = m.querySelector(".hb-mnuh b"); if (nm0) nm0.innerHTML = '<img class="hb-sblogo" src="lotus-logo.png" alt="Lotus Assist">'; } } catch (e0) {}
      try {
        var re = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{2714}\u{2716}-\u{27BF}\uFE0F\u200D]/gu, w = document.createTreeWalker(m.querySelector(".hb-mnup"), NodeFilter.SHOW_TEXT, null), n, l = [];
        while ((n = w.nextNode())) l.push(n);
        l.forEach(function (t) { if (t.parentNode && t.parentNode.closest && t.parentNode.closest(".hb-mx")) return; var v = t.nodeValue.replace(re, "").replace(/^\s+/, ""); if (v !== t.nodeValue) t.nodeValue = v; });
        var IC = { "خانه": "M3 11l9-8 9 8M5 10v10h14V10", "مراجعین": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8", "صندوق": "M2 6h20v12H2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6", "بخش": "M4 21V5l8-2 8 2v16M9 21v-4h6v4M9 9h.01M15 9h.01M9 13h.01M15 13h.01", "داروخانه": "M10.5 20.5l-7-7a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7zM8.5 8.5l7 7", "انبار": "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8", "شناسنامه": "M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h12", "تعرفه": "M3 12V3h9l9 9-9 9zM7.5 7.5h.01", "تنظیمات": "M4 6h16M4 12h16M4 18h16M9 4v4M15 10v4M8 16v4", "پروفایل": "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8" };
        var tg = m.querySelectorAll(".hb-mhome,[data-hb-musers],[data-hb-mprof],.hb-mg:not(.hb-misoon),.hb-mi[data-hb-mgo]:not(.hb-mis)");
        Array.prototype.forEach.call(tg, function (b) {
          if (b.closest(".hb-msub") || b.querySelector(".hb-mic")) return;
          var lab = b.textContent.replace(/[▾▴]/g, "").trim(), d = null;
          Object.keys(IC).forEach(function (k) { if (!d && lab.indexOf(k) === 0) d = IC[k]; });
          if (!d) return;
          var ic = document.createElement("span"); ic.className = "hb-mic"; ic.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
          var sp = b.querySelector(":scope > span:not(.hb-arw):not(.hb-refn)");
          if (!sp) { sp = document.createElement("span"); Array.prototype.slice.call(b.childNodes).forEach(function (n) { if (!(n.nodeType === 1 && n.classList.contains("hb-arw"))) sp.appendChild(n); }); b.insertBefore(sp, b.firstChild); }
          sp.insertBefore(ic, sp.firstChild);
        });
      } catch (e) {}
    }
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t.closest) return;
      if (t.closest("[data-hb-hmb]")) { e.preventDefault(); if (sbWide()) { try { localStorage.setItem("dm_hb_sbh", sbHidden() ? "0" : "1"); } catch (x1) {} sbSync(true); return; } if (document.querySelector("[data-hb-mnu]")) closeM(); else openM(); return; }
      if (!t.closest("[data-hb-mnu]")) return;
      if (t.closest("[data-hb-mclose]")) { closeMenu(); return; }
      var gb = t.closest("[data-hb-mg]"); if (gb) { var id = gb.getAttribute("data-hb-mg"), sub = document.querySelector('[data-hb-msub="' + id + '"]'), was = sub && !sub.hidden, pp = id.split("."), anc = [], keep = function (x) { var i2 = x.getAttribute("data-hb-msub") || x.getAttribute("data-hb-mg"); return anc.indexOf(i2) > -1; }; for (var ak = 1; ak < pp.length; ak++) anc.push(pp.slice(0, ak).join(".")); [].forEach.call(document.querySelectorAll("[data-hb-msub]"), function (x) { if (!keep(x)) x.hidden = true; }); [].forEach.call(document.querySelectorAll("[data-hb-mg]"), function (x) { if (keep(x)) return; x.classList.remove("open"); var w = x.querySelector(".hb-arw"); if (w) w.textContent = "▾"; }); if (sub && !was) { sub.hidden = false; gb.classList.add("open"); var aw = gb.querySelector(".hb-arw"); if (aw) aw.textContent = "▴"; } return; }
      var b; if ((b = t.closest("[data-hb-mgo]"))) { var gv = b.getAttribute("data-hb-mgo"), tb = root.querySelector('[data-hb-dtab="' + gv + '"]'); closeMenu(); if (gv === root.getAttribute("data-dview")) { root.removeAttribute("data-dcollapsed"); if (gv === "pt" && ptMode !== "list") { ptMode = "list"; ptEditV = null; ptShow(); } else dview(gv); } else if (tb) tb.click(); try { window.scrollTo(0, 0); } catch (er) {} return; }
      if ((b = t.closest("[data-hb-msoon]"))) { toast("🔜 " + b.getAttribute("data-hb-msoon") + " به‌زودی اضافه می‌شود.", 2600); return; }
      if (t.closest("[data-hb-musers]")) { closeM(); usersPanel(); return; }
      if (t.closest("[data-hb-msec]")) {
        var sb = document.querySelector("[data-hb-msecbox]"); if (!sb) return; sb.hidden = !sb.hidden; if (sb.hidden) return; sb.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
        api({ a: "secUsers", t: tokGet() }).then(function (j) {
          if (!j.ok) { sb.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; }
          if (!(j.items || []).length) { sb.innerHTML = '<p class="hb-qmsg">منشی ثبت نشده است. در Script Properties مقدار SEC_USERS را بسازید.</p>'; return; }
          sb.innerHTML = j.items.map(function (u) { var on = u.ago >= 0 && u.ago <= 300, t = u.ago < 0 ? "هنوز وارد نشده" : on ? "آنلاین" : u.ago < 3600 ? toolFa(Math.round(u.ago / 60)) + " دقیقه پیش" : u.ago < 86400 ? toolFa(Math.round(u.ago / 3600)) + " ساعت پیش" : toolFa(Math.round(u.ago / 86400)) + " روز پیش"; return "<div><span>" + (on ? "🟢 " : "⚪ ") + esc(u.name) + "</span><b>" + t + "</b></div>"; }).join("");
        });
        return;
      }
      if (t.closest("[data-hb-mhome]")) { closeMenu(); homeGo(); return; }
      if (t.closest("[data-hb-mchpw]")) { closeM(); askChangePass(); return; }
      if ((b = t.closest("[data-hb-mss]"))) { var pvm = b.getAttribute("data-hb-mss") === "pv"; closeMenu(); setTimeout(function () { if (window.__hbSsStart) window.__hbSsStart(pvm); }, 150); return; }
      if (t.closest("[data-hb-mprof]")) { var pb = document.querySelector("[data-hb-mprofbox]"); if (pb) pb.hidden = !pb.hidden; return; }
      if (t.closest("[data-hb-mout]")) { closeMenu(); var ob = document.querySelector(".hb-staffhdr [data-hb-drbtn]"); if (ob) ob.click(); }
    });
    document.addEventListener("change", function (e) {
      var sl = e.target; if (sl.matches && sl.matches("[data-hb-uspk]")) { var fp = sl.closest("[data-hb-usid]"), pk = usPacks()[+sl.getAttribute("data-hb-uspk")]; if (fp && pk) { pk[1].forEach(function (k) { var c = fp.querySelector('[data-hb-usxp="' + k + '"]'); if (c) { c.checked = sl.checked; c.dispatchEvent(new Event("change", { bubbles: true })); } }); var bx2 = fp.querySelector("[data-hb-uspks]"); if (bx2) bx2.innerHTML = usPackHtml(fp); } return; }
      if (sl.matches && sl.matches("[data-hb-usxp]")) { var fq = sl.closest("[data-hb-usid]"), bq = fq && fq.querySelector("[data-hb-uspks]"); if (bq) bq.innerHTML = usPackHtml(fq); }
      if (sl.matches && sl.matches("[data-hb-usxp]")) { var f9 = sl.closest("[data-hb-usid]"), di9 = f9 && f9.querySelector('[data-hb-usxd="' + sl.getAttribute("data-hb-usxp") + '"]'), rl9 = sl.parentNode.querySelector(".hb-usrole"); if (di9 && !rl9) di9.hidden = !sl.checked; return; }
      if (!sl.matches || !sl.matches("[data-hb-usrole]") || !US) return; var f = sl.closest("[data-hb-usid]"), bx = f && f.querySelector("[data-hb-usticks]"); if (!bx) return;
      var u = US.items.filter(function (x) { return String(x.id) === f.getAttribute("data-hb-usid"); })[0], rp = usRoleOf(sl.value).perms; bx.innerHTML = usTicks("data-hb-usxp", rp, rp, u && u.role === sl.value ? u : null, true); var pb = f.querySelector("[data-hb-uspks]"); if (pb) pb.innerHTML = usPackHtml(f);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeM(); });
    // عنوان قابل لمس: لیست صفحه‌های همان بخش
    var n0 = document.querySelector("[data-hb-nav1]");
    if (n0) {
      var sm = document.createElement("div"); sm.className = "hb-secm"; sm.setAttribute("data-hb-secm", ""); sm.hidden = true; n0.appendChild(sm);
      document.addEventListener("click", function (e) {
        var t = e.target; if (!t.closest) return; var tb = t.closest("[data-hb-nav1] [data-hb-grp]"), go = t.closest("[data-hb-secgo]"), fx = t.closest("[data-hb-fxg]");
        if (fx) { e.stopPropagation(); e.preventDefault(); var k0 = fx.getAttribute("data-hb-fxg"), cur2 = root.getAttribute("data-dview") || "", pg2 = k0 === "add" ? [] : secPages(k0); if (!sm.hidden && sm.getAttribute("data-fx") === k0) { sm.hidden = true; return; } sm.setAttribute("data-fx", k0); sm.innerHTML = pg2.map(function (k) { var b = root.querySelector('[data-hb-dtab="' + k + '"]'); return '<button type="button" class="hb-secgo' + (k === cur2 ? " on" : "") + '" data-hb-secgo="' + k + '">' + esc((b.textContent || "").replace(/\s+/g, " ").trim()) + "</button>"; }).join(""); if (k0 === "add") sm.innerHTML = '<button type="button" class="hb-secgo hb-secadd" data-hb-fxadd="ap">＋ ثبت نوبت</button><button type="button" class="hb-secgo hb-secadd" data-hb-fxadd="pt">＋ ثبت بیمار جدید</button>'; sm.hidden = false; return; }
        var fa = t.closest("[data-hb-fxadd]"); if (fa) { e.stopPropagation(); sm.hidden = true; var tg2 = root.querySelector(fa.getAttribute("data-hb-fxadd") === "ap" ? "[data-hb-apnewtop]" : "[data-hb-ptnewtop]"); if (tg2) tg2.click(); return; }
        if (go) { e.stopPropagation(); sm.hidden = true; var tab = root.querySelector('[data-hb-dtab="' + go.getAttribute("data-hb-secgo") + '"]'); if (tab) tab.click(); return; }
        if (tb) {
          e.stopPropagation(); e.preventDefault(); var cur = root.getAttribute("data-dview") || "", pg = secPages(cur);
          if (pg.length < 2) { sm.hidden = true; return; }
          if (!sm.hidden) { sm.hidden = true; return; }
          sm.innerHTML = pg.map(function (k) { var b = root.querySelector('[data-hb-dtab="' + k + '"]'); return '<button type="button" class="hb-secgo' + (k === cur ? " on" : "") + '" data-hb-secgo="' + k + '">' + esc((b.textContent || "").replace(/\s+/g, " ").trim()) + "</button>"; }).join("");
          sm.hidden = false; return;
        }
        if (!t.closest("[data-hb-secm]")) sm.hidden = true;
      }, true);
    }
    // دکمهٔ ＋ کنار عنوان: ثبت نوبت / ثبت بیمار جدید
    var n1 = document.querySelector("[data-hb-nav1]");
    if (n1) {
      var pl = document.createElement("button"); pl.type = "button"; pl.className = "hb-plus"; pl.setAttribute("data-hb-plus", ""); pl.setAttribute("aria-label", "ثبت جدید"); pl.textContent = "＋";
      var pm = document.createElement("div"); pm.className = "hb-plusm"; pm.setAttribute("data-hb-plusm", ""); pm.hidden = true;
      pm.innerHTML = '<button type="button" data-hb-plgo="ap">＋ ثبت نوبت</button><button type="button" data-hb-plgo="pt">＋ ثبت بیمار جدید</button>';
      var plPerm = function () { var a1 = can("appts") || can("today"), a2 = can("pat_edit") || can("patients"); pm.querySelector('[data-hb-plgo="ap"]').hidden = !a1; pm.querySelector('[data-hb-plgo="pt"]').hidden = !a2; pl.style.visibility = a1 || a2 ? "" : "hidden"; };
      plPerm(); pl.addEventListener("click", plPerm, true);
      n1.appendChild(pl); n1.appendChild(pm);
      document.addEventListener("click", function (e) {
        var t = e.target; if (!t.closest) return; var g = t.closest("[data-hb-plgo]");
        if (t.closest("[data-hb-plus]")) { pm.hidden = !pm.hidden; return; }
        if (g) { pm.hidden = true; var tg = root.querySelector(g.getAttribute("data-hb-plgo") === "ap" ? "[data-hb-apnewtop]" : "[data-hb-ptnewtop]"); if (tg) tg.click(); return; }
        if (!t.closest("[data-hb-plusm]")) pm.hidden = true;
      });
    }
    document.addEventListener("touchend", function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute("data-hb-mclose") && t.classList.contains("hb-mnuov")) { e.preventDefault(); closeM(); } });
  })();
  // مرورگرهای بدون فونت ایموجی (مثل ویندوز ۷): ایموجی‌ها به‌جای مربع خالی حذف شوند
  (function () {
    function emojiOK() {
      try {
        var c = document.createElement("canvas"); c.width = c.height = 28; var x = c.getContext("2d"); x.textBaseline = "top"; x.font = "22px sans-serif"; x.fillText("\uD83D\uDE00", 0, 0);
        var d = x.getImageData(0, 0, 28, 28).data, i; for (i = 0; i < d.length; i += 4) if (d[i + 3] > 40 && (Math.abs(d[i] - d[i + 1]) > 24 || Math.abs(d[i + 1] - d[i + 2]) > 24)) return true; return false;
      } catch (e) { return true; }
    }
    var force = /[?&]noemoji=1/.test(location.search);
    if (!force && emojiOK()) return;
    var RX; try { RX = new RegExp("[\\u{1F000}-\\u{1FAFF}\\u2705\\u26A0\\u270F\\u23ED\\u2B50\\u274C\\u2764\\uFE0F\\u200D]\\s?", "gu"); } catch (e1) { RX = /[\uD83C-\uD83E][\uDC00-\uDFFF]\s?|[\u2705\u26A0\u270F\u23ED\u2B50\u274C\u2764\uFE0F\u200D]\s?/g; }
    document.documentElement.classList.add("hb-noemoji");
    function clean(n) {
      if (!n) return; var t;
      if (n.nodeType === 3) { t = n.nodeValue; if (t && RX.test(t)) { RX.lastIndex = 0; n.nodeValue = t.replace(RX, ""); } RX.lastIndex = 0; return; }
      if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) return;
      if (n.hasAttribute && n.hasAttribute("placeholder")) { var ph = n.getAttribute("placeholder"); if (RX.test(ph)) n.setAttribute("placeholder", ph.replace(RX, "")); RX.lastIndex = 0; }
      var w = document.createTreeWalker(n, 4, null, false), nd, list = []; while ((nd = w.nextNode())) list.push(nd); list.forEach(clean);
      var ph2 = n.querySelectorAll ? n.querySelectorAll("[placeholder]") : []; [].forEach.call(ph2, function (e) { var v = e.getAttribute("placeholder"); if (RX.test(v)) e.setAttribute("placeholder", v.replace(RX, "")); RX.lastIndex = 0; });
    }
    var pend = false, q2 = [];
    function flush() { pend = false; var l = q2; q2 = []; l.forEach(clean); }
    function start() {
      clean(document.body);
      try { new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === "characterData") q2.push(m.target); else [].forEach.call(m.addedNodes, function (a) { q2.push(a); }); }); if (!pend) { pend = true; (window.requestAnimationFrame || setTimeout)(flush, 16); } }).observe(document.body, { childList: true, characterData: true, subtree: true }); } catch (e2) {}
    }
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  })();
  (function () { try { var sc = document.querySelector('script[src*="app.js?v="]'), v = sc ? sc.getAttribute("src").split("v=")[1] : ""; var el = document.createElement("p"); el.className = "hb-ver"; el.setAttribute("dir", "ltr"); el.textContent = "v" + v; root.appendChild(el); } catch (e) {} })();
  function goPg(i) {
    if (IOSMODE) { iosShow(i); return; }
    var tr = q("[data-hb-track]"), sl = tr.children[i]; if (!sl) return;
    tr.style.scrollSnapType = "none"; tr.style.scrollBehavior = "auto";
    function gap() { return sl.getBoundingClientRect().left - tr.getBoundingClientRect().left; }
    var d = gap();
    if (Math.abs(d) > 2) {
      var before = tr.scrollLeft; tr.scrollLeft = before + d;
      if (Math.abs(gap()) >= Math.abs(d) - 1) tr.scrollLeft = before - d;
    }
    setTimeout(function () { tr.style.scrollSnapType = ""; if (Math.abs(gap()) > 2) { var b2 = tr.scrollLeft, d3 = gap(); tr.scrollLeft = b2 + d3; if (Math.abs(gap()) >= Math.abs(d3) - 1) tr.scrollLeft = b2 - d3; } }, 150);
  }
  (function () {
    var tr = q("[data-hb-track]"), raf = 0; if (!tr) return;
    tr.addEventListener("scroll", function () {
      if (raf) return; raf = requestAnimationFrame(function () {
        raf = 0; var i = Math.max(0, Math.min(PGS.length - 1, Math.round(Math.abs(tr.scrollLeft) / (tr.clientWidth || 1))));
        if (i !== curPg) { curPg = i; fitTrack(); [].forEach.call(q("[data-hb-ptabs]").children, function (c, n) { c.classList.toggle("on", n === i); }); [].forEach.call(q("[data-hb-dots]").children, function (c, n) { c.classList.toggle("on", n === i); }); }
      });
    }, { passive: true });
  })();
  // ---- برگهٔ ثبت: فیلدها بر پایهٔ نوع ----
  var editRecId = null, keepNext = false, lastSrc = "", linkPetId = null, showOthers = false;
  var sheetQuick = false, OTHER_TYPES = ["وزن", "دارو", "آزمایش", "عقیم‌سازی", "سایر"];
  function sheetHead() {
    var card = q(".hb-sheet-card"), h = q("[data-hb-sheet-title]"); if (!card || !h) return;
    var cp = curPet(), nm = cp ? cp.name : "", ttl;
    if (editRecId) ttl = "✏️ ویرایش ثبت"; else if (sheetQuick) ttl = (cfg(curType).ic || "") + " ثبت " + tl(curType); else ttl = isDr() ? "＋ ثبت‌های دیگر" : "ثبت در دفترچه";
    h.textContent = ttl + (nm && !editRecId ? " · " + nm : "");
    card.className = card.className.replace(/\s*ty-\w+/g, "") + " ty-" + (editRecId ? "edit" : sheetQuick ? (cfg(curType).k || "oth") : "oth");
  }
  function renderTypes() {
    var avail = ORDER.filter(function (t) { return !locked(t); });
    if (isDr() && !sheetQuick && !editRecId) { var oth = avail.filter(function (t) { return OTHER_TYPES.indexOf(t) > -1; }); if (oth.length) avail = oth; if (avail.indexOf(curType) < 0) curType = avail[0]; }
    var sel = '<div class="fld"' + (sheetQuick && !editRecId ? " data-hb-tselw hidden" : "") + '><label for="hb-tsel">نوع خدمت</label><select id="hb-tsel" data-hb-tsel' + (editRecId ? " disabled" : "") + ">" + avail.map(function (t) { return '<option value="' + esc(t) + '"' + (t === curType ? " selected" : "") + ">" + tl(t) + "</option>"; }).join("") + "</select></div>";
    q("[data-hb-types]").innerHTML = (sheetQuick && !editRecId ? '<div class="hb-chtype"><button type="button" class="hb-lnk" data-hb-chtype>تغییر نوع</button></div>' : "") + sel;
    sheetHead();
  }
  function showTab(w) {
    q("[data-hb-newwrap]").hidden = w !== "new"; q("[data-hb-hist]").hidden = w !== "hist";
    [].forEach.call(q("[data-hb-stabs]").children, function (c) { c.classList.toggle("on", c.getAttribute("data-hb-stab") === w); });
    if (w === "hist") renderHist();
  }
  function histMain(r) { var m = [r.brand ? "<bdi>" + esc(r.brand) + "</bdi>" : "", r.name ? esc(r.name) : ""].filter(Boolean).join(" · "); return m ? " · " + m : ""; }
  function renderHist() {
    var cp = curPet(), rs = db.recs.filter(function (r) { return r.pet === cp.id; }).sort(function (x, y) { return x.date < y.date ? 1 : -1; });
    q("[data-hb-hist]").innerHTML = rs.length ? rs.map(function (r) {
      var can = isDr() || !r.dr, ed = can && !locked(r.type);
      return '<div class="hb-hr"><span class="hb-hr-ic">' + cfg(r.type).ic + '</span><div class="hb-hr-t"><b>' + esc(tl(r.type)) + histMain(r) + "</b><small>" + fd(r.date) + '</small></div><span class="hb-hr-b">' + (ed ? '<button type="button" data-hb-redit="' + r.id + '" aria-label="ویرایش">✏️</button>' : "") + (can ? '<button type="button" data-hb-rdel="' + r.id + '" aria-label="حذف">🗑</button>' : '<span class="hb-lock" title="ثبت دکتر">🔒</span>') + "</span></div>";
    }).join("") : '<p class="hb-pe2">هنوز چیزی ثبت نشده است.</p>';
  }
  function startEdit(id) {
    var r = db.recs.filter(function (x) { return x.id === id; })[0]; if (!r || locked(r.type) || (r.dr && !isDr())) return;
    editRecId = id; curType = r.type; showTab("new"); renderTypes(); renderFields();
    var c = cfg(r.type); c.f.forEach(function (f) {
      var v = r[f.id] || "", el = q("#hb-f-" + f.id); if (!el) return;
      if (el.tagName === "SELECT") { var has = [].some.call(el.options, function (o) { return o.value === v; }); if (v && !has) { el.value = "__o"; var o2 = q("#" + el.id + "-o"); o2.hidden = false; o2.value = v; } else el.value = v; } else el.value = v;
    });
    if (c.weight && q("#hb-w")) q("#hb-w").value = r.weight || "";
    JD.d.set(r.date); JD.x.set(r.next || ""); xTouched = true; updateSug(); if (q("#hb-src")) q("#hb-src").value = r.src || "";
    q("[data-hb-save]").textContent = "ذخیره تغییرات";
  }
  function fieldHtml(f, sp) {
    var opts = f.sel ? f.sel(sp).concat(((db.mem || {})[curType + "|" + f.id] || []).filter(function (m) { return f.sel(sp).indexOf(m) < 0; })) : [], id = "hb-f-" + f.id, lab = f.label + (f.req ? ' <b class="hb-rq">*</b>' : ' <small>(اختیاری)</small>');
    if (opts.length) return '<div class="fld" data-f="' + f.id + '"><label for="' + id + '">' + lab + '</label><select id="' + id + '" data-hb-sel><option value="">انتخاب کنید…</option>' + opts.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join("") + '<option value="__o">سایر (می‌نویسم)</option></select><input id="' + id + '-o" type="text" maxlength="90" hidden placeholder="' + esc(f.ph || "بنویسید") + '"></div>';
    return '<div class="fld" data-f="' + f.id + '"><label for="' + id + '">' + lab + '</label><input id="' + id + '" type="text" maxlength="90"' + (f.ltr ? ' dir="ltr"' : "") + ' placeholder="' + esc(f.ph || "") + '"></div>';
  }
  function fieldVal(f) { var el = q("#hb-f-" + f.id); if (!el) return ""; if (el.tagName === "SELECT") return el.value === "__o" ? q("#" + el.id + "-o").value.trim() : el.value; return el.value.trim(); }
  function renderFields() {
    var c = cfg(curType), cp = curPet(), sp = cp ? cp.species : "", h = "";
    c.f.forEach(function (f) { h += fieldHtml(f, sp); });
    if (c.weight) h = '<div class="fld"><label for="hb-w">وزن (کیلوگرم) <b class="hb-rq">*</b></label><input id="hb-w" type="number" inputmode="decimal" step="0.1" min="0.05" max="90"></div>' + h;
    h += '<div class="fld"><label>' + (c.dateLabel || "تاریخ (شمسی)") + '</label><div class="jd" data-jd="d"></div></div>';
    h += '<div class="fld hb-srcf"><label for="hb-src">منبع ثبت</label><select id="hb-src"><option value="">ثبت در این کلینیک</option><option value="old">سابقهٔ قبلی (بر اساس گفتهٔ صاحب یا دفترچهٔ کاغذی)</option></select></div>';
    if (!c.weight && !c.noNext) h += '<div class="fld"><label>تاریخ تکرار / نوبت بعدی <small>(اختیاری)</small></label><div class="jd" data-jd="x"></div><p class="hb-sug" data-hb-sug hidden></p><div class="hb-quick"><button type="button" data-hb-add="1">+۱ ماه</button><button type="button" data-hb-add="3">+۳ ماه</button><button type="button" data-hb-add="12">+۱ سال</button><button type="button" data-hb-clear>بدون نوبت</button></div></div>';
    q("[data-hb-sf]").innerHTML = h; q("[data-hb-err]").hidden = true;
    JD.d = initJd(q('[data-jd="d"]'), { minY: -30, maxY: 0 }); JD.x = (c.weight || c.noNext) ? { get: function () { return ""; }, set: function () {}, on: function () {} } : initJd(q('[data-jd="x"]'), { optional: true, minY: -30, maxY: 6 });
    JD.d.set(ymd(new Date())); JD.d.on(function () { xTouched = false; updateSug(); }); JD.x.on(function () { xTouched = true; });
    if (lastSrc && q("#hb-src")) q("#hb-src").value = lastSrc;
    updateSug();
  }
  function updateSug() {
    var el = q("[data-hb-sug]"); if (!el) return; var cp = curPet(), d = JD.d.get() || ymd(new Date()), s = suggest(curType, d, cp);
    if (!s) { el.hidden = true; return; }
    var nd = addDays(d, s.d); el.hidden = false;
    el.innerHTML = "پیشنهاد: " + fd(nd) + " (" + s.t + "؛ تقریبی و طبق نظر دامپزشک)" + (s.manual ? ' <button type="button" data-hb-usesug="' + nd + '">یادآوری بگذار</button>' : "");
    if (!xTouched && !s.manual) JD.x.set(nd);
  }
  function openSheet() { editRecId = null; if (locked(curType)) curType = ORDER.filter(function (t) { return !locked(t); })[0]; xTouched = false; showTab("new"); renderTypes(); renderFields(); q("[data-hb-save]").textContent = "ثبت"; q("[data-hb-sheet]").hidden = false; document.documentElement.classList.add("gift-open"); }
  function closeSheet() { editRecId = null; q("[data-hb-sheet]").hidden = true; document.documentElement.classList.remove("gift-open"); }
  var formPhoto = "";
  function showPhoto() { var b = q("[data-hb-photo]"); b.innerHTML = formPhoto ? '<img src="' + formPhoto + '" alt="">' : "🐾"; q("[data-hb-photo-del]").hidden = !formPhoto; }
  // ---- برش و اندازهٔ عکس ----
  var CR = null;
  function cropDraw() {
    var c = q("[data-hb-cropc]"), x = c.getContext("2d"), V = c.width, s = CR.s0 * CR.z, w = CR.im.width * s, h = CR.im.height * s;
    var mx = Math.max(0, (w - V) / 2), my = Math.max(0, (h - V) / 2); CR.ox = Math.max(-mx, Math.min(mx, CR.ox)); CR.oy = Math.max(-my, Math.min(my, CR.oy));
    x.fillStyle = "#111"; x.fillRect(0, 0, V, V); x.drawImage(CR.im, V / 2 + CR.ox - w / 2, V / 2 + CR.oy - h / 2, w, h);
  }
  function cropPhoto(f, cb) {
    if (!f) return; var rd = new FileReader();
    rd.onload = function () {
      var im = new Image(); im.onload = function () {
        var c = q("[data-hb-cropc]"); CR = { im: im, s0: c.width / Math.min(im.width, im.height), z: 1, ox: 0, oy: 0, cb: cb, pts: {}, pd: 0 };
        q("[data-hb-cropz]").value = 1; cropDraw(); q("[data-hb-cropm]").hidden = false; document.documentElement.classList.add("gift-open");
      }; im.src = rd.result;
    };
    rd.readAsDataURL(f);
  }
  (function () {
    var c = q("[data-hb-cropc]"), zr = q("[data-hb-cropz]"); if (!c) return;
    function k() { return c.width / c.getBoundingClientRect().width; }
    function dist() { var p = Object.keys(CR.pts).map(function (i) { return CR.pts[i]; }); return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); }
    c.addEventListener("pointerdown", function (e) { if (!CR) return; c.setPointerCapture(e.pointerId); CR.pts[e.pointerId] = { x: e.clientX, y: e.clientY }; if (Object.keys(CR.pts).length === 2) CR.pd = dist(); });
    c.addEventListener("pointermove", function (e) {
      if (!CR || !CR.pts[e.pointerId]) return; var n = Object.keys(CR.pts).length, p = CR.pts[e.pointerId];
      if (n === 1) { CR.ox += (e.clientX - p.x) * k(); CR.oy += (e.clientY - p.y) * k(); p.x = e.clientX; p.y = e.clientY; }
      else { p.x = e.clientX; p.y = e.clientY; var d = dist(); if (CR.pd) CR.z = Math.max(1, Math.min(4, CR.z * d / CR.pd)); CR.pd = d; zr.value = CR.z; }
      cropDraw();
    });
    function up(e) { if (CR) { delete CR.pts[e.pointerId]; CR.pd = 0; } }
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    c.addEventListener("wheel", function (e) { if (!CR) return; e.preventDefault(); CR.z = Math.max(1, Math.min(4, CR.z * (e.deltaY < 0 ? 1.08 : 0.93))); zr.value = CR.z; cropDraw(); }, { passive: false });
    zr.addEventListener("input", function () { if (CR) { CR.z = Number(zr.value); cropDraw(); } });
  })();
  function cropSave() {
    if (!CR) return; var c = q("[data-hb-cropc]"), V = c.width, O = 480, f = O / V, o = document.createElement("canvas"); o.width = o.height = O;
    var s = CR.s0 * CR.z * f, w = CR.im.width * s, h = CR.im.height * s, x = o.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, O, O); x.drawImage(CR.im, O / 2 + CR.ox * f - w / 2, O / 2 + CR.oy * f - h / 2, w, h);
    var d = o.toDataURL("image/jpeg", .85), cb = CR.cb; CR = null; q("[data-hb-cropm]").hidden = true; document.documentElement.classList.remove("gift-open"); cb(d);
  }
  function resizePhoto(f, cb) {
    if (!f) return; var rd = new FileReader();
    rd.onload = function () { var im = new Image(); im.onload = function () { var s = 320, w = im.width, h = im.height, m = Math.min(w, h), cv = document.createElement("canvas"); cv.width = cv.height = s; cv.getContext("2d").drawImage(im, (w - m) / 2, (h - m) / 2, m, m, 0, 0, s, s); cb(cv.toDataURL("image/jpeg", .82)); }; im.src = rd.result; };
    rd.readAsDataURL(f);
  }
  function readPhoto(f) {
    if (!f) return; var rd = new FileReader();
    rd.onload = function () { var im = new Image(); im.onload = function () { var s = 320, w = im.width, h = im.height, m = Math.min(w, h), cv = document.createElement("canvas"); cv.width = cv.height = s; cv.getContext("2d").drawImage(im, (w - m) / 2, (h - m) / 2, m, m, 0, 0, s, s); formPhoto = cv.toDataURL("image/jpeg", .82); showPhoto(); }; im.src = rd.result; };
    rd.readAsDataURL(f);
  }
  function fillBreeds(sp, cur) {
    var s = q("#hb-pbr"), list = BR[sp] || [], has = list.some(function (x) { return x[0] === cur; });
    s.innerHTML = '<option value="">انتخاب کنید…</option>' + list.map(function (x) { return "<option>" + esc(x[0]) + "</option>"; }).join("") + '<option value="__o">سایر (می‌نویسم)</option>';
    var o = q("#hb-pbro"); o.hidden = true; o.value = "";
    if (cur && has) s.value = cur; else if (cur) { s.value = "__o"; o.hidden = false; o.value = cur; } else s.value = "";
  }
  function getBreed() { var s = q("#hb-pbr"); return s.value === "__o" ? q("#hb-pbro").value.trim() : s.value; }
  function petForm(p) {
    q("[data-hb-petform]").classList.remove("photoonly");
    editId = p ? p.id : null; q("[data-hb-pf-title]").textContent = p ? "ویرایش شناسنامه" : srvOn() && isDr() ? "صدور شناسنامهٔ جدید" : "شناسنامهٔ پت"; q("[data-hb-save-pet]").textContent = !p && srvOn() && isDr() ? "صدور شناسنامه" : "ذخیره";
    q("#hb-pn").value = p ? p.name : ""; q("#hb-pe").value = p && p.en || ""; q("#hb-po").value = p && p.owner || ""; q("#hb-pg").value = p && p.guardian || "";  q("#hb-pbe").value = p && p.breedEn || ""; q("#hb-pbe").setAttribute("data-auto", p && p.breedEn ? "" : "1"); JD.pb.set(p ? p.birth : ""); q("#hb-ph").value = p && p.phone || ""; if (q("#hb-psms")) q("#hb-psms").checked = p ? !!p.smsok : true; setSeg("hbsx", p && p.sex || ""); setSeg("hbne", p && p.neut || ""); formPhoto = p && p.photo || ""; showPhoto();
    var segs = q('[data-seg="hbsp"]').children; [].forEach.call(segs, function (b) { b.classList.toggle("on", p ? b.getAttribute("data-v") === p.species : b.getAttribute("data-v") === "سگ"); });
    fillBreeds(p ? p.species : "سگ", p ? p.breed : "");
    q("[data-hb-petform]").hidden = false; q("[data-hb-main]").hidden = true;
  }
  JD.pb = initJd(q('[data-jd="pb"]'), { optional: true, minY: -30, maxY: 0 });
  root.addEventListener("change", function (e) { var s = e.target; if (s && s.hasAttribute && s.hasAttribute("data-hb-tsel")) { curType = s.value; xTouched = false; renderFields(); sheetHead(); return; } if (s && s.hasAttribute && s.hasAttribute("data-hb-sel")) { var o = q("#" + s.id + "-o"); if (o) { o.hidden = s.value !== "__o"; if (!o.hidden) o.focus(); } } });
  q("#hb-pbr").addEventListener("change", function () { var o = q("#hb-pbro"); o.hidden = this.value !== "__o"; if (!o.hidden) o.focus(); var e = q("#hb-pbe"); if (e.getAttribute("data-auto") === "1") e.value = breedEn(getBreed()); });
  (function () {
    var sq = q("[data-hb-q]"), tm = 0; if (!sq) return;
    function run() { var box = q("[data-hb-qres]"); box.innerHTML = '<p class="hb-qmsg">در حال جستجو…</p>'; api({ a: "search", t: tokGet(), q: sq.value }).then(function (j) { if (!j.ok) { box.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } box.innerHTML = j.pets.length ? j.pets.map(function (p) { return '<div class="hb-qrw"><button type="button" class="hb-qr1" data-hb-qopen="' + esc(p.code) + '"><b>' + esc(p.name) + (p.en ? " · " + esc(p.en) : "") + "</b><small>" + esc((p.owner ? p.owner + " · " : "") + p.code) + "</small></button>" + (p.phone ? '<a class="hb-call hb-callq" dir="ltr" href="tel:' + esc(p.phone) + '">📞 ' + esc(p.phone) + "</a>" : "") + "</div>"; }).join("") : '<p class="hb-qmsg">موردی پیدا نشد.</p>'; var lo = db.pets.filter(function (p) { return !srvOf(p); }); if (lo.length) box.innerHTML += '<p class="hb-qmsg hb-qlo">فقط روی این دستگاه (هنوز روی سرور ذخیره نشده):</p>' + lo.map(function (p) { return '<button type="button" class="hb-qr1" data-hb-lopen="' + esc(p.id) + '"><b>' + esc(p.name) + "</b><small>" + esc(p.owner || "") + "</small></button>"; }).join(""); }); }
    drListRun = run;
    sq.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(run, 350); });
    sq.addEventListener("focus", function () { if (!q("[data-hb-qres]").innerHTML) run(); });
  })();
  q("#hb-pbro").addEventListener("input", function () { var e = q("#hb-pbe"); if (e.getAttribute("data-auto") === "1") e.value = breedEn(this.value); });
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest('[data-seg="hbsp"] button')) setTimeout(function () { var on = q('[data-seg="hbsp"] .on'); fillBreeds(on ? on.getAttribute("data-v") : "سگ", ""); q("#hb-pbe").value = ""; q("#hb-pbe").setAttribute("data-auto", "1"); }, 0); });
  q("#hb-pbe").addEventListener("input", function () { this.setAttribute("data-auto", ""); });
  q("[data-hb-file]").addEventListener("change", function () { var inp = this; cropPhoto(inp.files[0], function (d) { formPhoto = d; showPhoto(); }); inp.value = ""; });
  q("[data-hb-file2]").addEventListener("change", function () { var inp = this; cropPhoto(inp.files[0], function (d) { var cp = curPet(); if (cp) { cp.photo = d; save(); render(); } }); inp.value = ""; });
  // جمع‌شدن سربرگ سایت هنگام پایین رفتن
  (function () { var hd = document.querySelector("header.top"), ly = window.scrollY; if (!hd || !document.body.classList.contains("hb-page") || document.body.classList.contains("hb-drpage")) return; window.addEventListener("scroll", function () { var y = window.scrollY; if (y > ly + 6 && y > 90) hd.classList.add("fold"); else if (y < ly - 6 || y < 40) hd.classList.remove("fold"); ly = y; }, { passive: true }); })();
  // ---- ارسال شناسنامه برای سرپرست (لینک) و دریافت ----
  function b64u(bytes) { var s = "", i; for (i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function unb64u(t) { t = t.replace(/-/g, "+").replace(/_/g, "/"); while (t.length % 4) t += "="; var s = atob(t), b = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
  function pipe(bytes, S) { var st = new S("deflate-raw"), w = st.writable.getWriter(); w.write(bytes); w.close(); return new Response(st.readable).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  function packShare(obj) {
    var bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (window.CompressionStream) return pipe(bytes, window.CompressionStream).then(function (c) { return "2" + b64u(c); });
    return Promise.resolve("1" + b64u(bytes));
  }
  function unpackShare(str) {
    var m = str.charAt(0), bytes = unb64u(str.slice(1));
    var p = m === "2" ? (window.DecompressionStream ? pipe(bytes, window.DecompressionStream) : Promise.reject(new Error("no"))) : Promise.resolve(bytes);
    return p.then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
  }
  var DICT = [].concat(DOG_VT, CAT_VT_LEGACY, DOG_VB, CAT_VB, INT_B, EXT_B, PLACES, DRUGS, FREQ, HOW, DUR);
  function dEnc(s) { if (!s) return ""; var i = DICT.indexOf(s); return i > -1 ? "~" + i.toString(36) : s; }
  function dDec(s) { if (typeof s !== "string") return ""; if (/^~[0-9a-z]+$/.test(s)) { var v = DICT[parseInt(s.slice(1), 36)]; return v == null ? "" : v; } return s; }
  function dayN(s) { var p = s.split("-"); return Math.round((Date.UTC(+p[0], +p[1] - 1, +p[2]) - Date.UTC(2020, 0, 1)) / 864e5); }
  function dayD(n) { var d = new Date(Date.UTC(2020, 0, 1) + (+n || 0) * 864e5); return d.getUTCFullYear() + "-" + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + d.getUTCDate()).slice(-2); }
  function shareData(cp) {
    var recs = db.recs.filter(function (x) { return x.pet === cp.id; }).map(function (x) {
      var r = [ORDER.indexOf(x.type), dayN(x.date), dEnc(x.name), dEnc(x.brand), x.serial || "", dEnc(x.place), x.extra || "", x.weight || 0, x.next ? dayN(x.next) : 0, (x.dr ? 1 : 0) | (isDr() ? 1 : 0) | (x.closed ? 2 : 0), dEnc(x.freq), dEnc(x.how), dEnc(x.dur), x.end ? dayN(x.end) : 0];
      while (r.length > 3 && (r[r.length - 1] === "" || r[r.length - 1] === 0)) r.pop(); return r;
    });
    var plan = (cp.plan || []).map(function (x) { return [ORDER.indexOf(x.type), dayN(x.date), x.label || "", x.done ? 1 : 0]; });
    return [2, cp.id, cp.name, cp.en || "", cp.owner || "", cp.guardian || "", Object.keys(SPE).indexOf(cp.species), cp.breed || "", cp.breedEn || "", cp.birth ? dayN(cp.birth) : 0, plan, recs, cp.sex || "", cp.neut || ""];
  }
  function expandShare(a) {
    var p = { id: a[1], name: a[2], en: a[3], owner: a[4], guardian: a[5], species: Object.keys(SPE)[a[6]] || "دیگر", breed: a[7], breedEn: a[8], birth: a[9] ? dayD(a[9]) : "", sex: a[12] === "نر" || a[12] === "ماده" ? a[12] : "", neut: a[13] === "عقیم‌شده" || a[13] === "عقیم‌نشده" ? a[13] : "", plan: [] };
    (a[10] || []).forEach(function (x) { if (ORDER[x[0]]) p.plan.push({ type: ORDER[x[0]], date: dayD(x[1]), label: x[2], done: !!x[3] }); });
    var r = (a[11] || []).filter(function (x) { return ORDER[x[0]]; }).map(function (x) { var fl = x[9] || 0; return { type: ORDER[x[0]], date: dayD(x[1]), name: dDec(x[2]), brand: dDec(x[3]), serial: x[4], place: dDec(x[5]), extra: x[6], weight: x[7], next: x[8] ? dayD(x[8]) : "", closed: !!(fl & 2), d: fl & 1 ? 1 : 0, freq: dDec(x[10]), how: dDec(x[11]), dur: dDec(x[12]), end: x[13] ? dayD(x[13]) : "" }; });
    return { v: 1, p: p, r: r };
  }
  function cleanStr(v, n) { return typeof v === "string" ? v.slice(0, n || 120) : ""; }
  function cleanDate(v) { return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : ""; }
  function sanitizeShare(d) {
    if (Array.isArray(d)) d = expandShare(d);
    if (!d || d.v !== 1 || !d.p || !Array.isArray(d.r)) throw new Error("bad");
    var p = d.p, pet = { id: /^[a-z0-9]{3,30}$/.test(p.id || "") ? p.id : uid(), name: cleanStr(p.name, 30), en: cleanStr(p.en, 30), owner: cleanStr(p.owner, 40), guardian: cleanStr(p.guardian, 40), species: SPE[p.species] ? p.species : "دیگر", breed: cleanStr(p.breed, 40), breedEn: cleanStr(p.breedEn, 40), birth: cleanDate(p.birth), sex: p.sex === "نر" || p.sex === "ماده" ? p.sex : "", neut: p.neut === "عقیم‌شده" || p.neut === "عقیم‌نشده" ? p.neut : "", plan: [] };
    if (!pet.name) throw new Error("bad");
    (Array.isArray(p.plan) ? p.plan : []).slice(0, 60).forEach(function (x) { if (x && CFG[x.type] && cleanDate(x.date)) pet.plan.push({ id: /^[a-z0-9]{3,30}$/.test(x.id || "") ? x.id : uid(), type: x.type, label: cleanStr(x.label, 90), date: x.date, done: !!x.done }); });
    var recs = []; d.r.slice(0, 400).forEach(function (x) { if (!x || !CFG[x.type] || !cleanDate(x.date)) return; var w = Number(x.weight) || 0; recs.push({ id: /^[a-z0-9]{3,30}$/.test(x.id || "") ? x.id : uid(), pet: pet.id, type: x.type, date: x.date, name: cleanStr(x.name, 90), brand: cleanStr(x.brand, 60), serial: cleanStr(x.serial, 60), place: cleanStr(x.place, 90), extra: cleanStr(x.extra, 90), freq: cleanStr(x.freq, 40), how: cleanStr(x.how, 40), dur: cleanStr(x.dur, 20), end: cleanDate(x.end), weight: w > 0 && w < 200 ? w : 0, next: cleanDate(x.next), closed: !!x.closed, dr: x.d === 1 ? 1 : 0 }); });
    return { pet: pet, recs: recs };
  }
  function faDigits(s) { return String(s || "").replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; }).replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/\D/g, ""); }
  function waNum(s) { var d = faDigits(s); if (!d) return ""; if (d.indexOf("00") === 0) d = d.slice(2); if (d.charAt(0) === "0") d = "98" + d.slice(1); else if (d.length === 10 && d.charAt(0) === "9") d = "98" + d; return d; }
  var shareLink = "";
  function shareMsg() { var cp = curPet(); return "📒 شناسنامهٔ سلامت «" + cp.name + "»\nدکتر نیلوفر مساوات\n\nبا این لینک شناسنامه را ببینید و «ذخیره در این گوشی» را بزنید:\n" + shareLink; }
  function qrFromText(text) {
    try { var qq = qrLib(0, "M"); qq.addData(text, "Byte"); qq.make(); var n = qq.getModuleCount(), d = "", r, c; for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (qq.isDark(r, c)) d += "M" + (c + 4) + " " + (r + 4) + "h1v1h-1z"; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + 8) + " " + (n + 8) + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>'; } catch (e) { return ""; }
  }
  function savePng(sv, name) {
    if (!sv) return; var im2 = new Image(), url = URL.createObjectURL(new Blob([sv.outerHTML.replace(/^<svg /, '<svg width="800" height="800" ')], { type: "image/svg+xml" }));
    im2.onload = function () { var cv = document.createElement("canvas"); cv.width = cv.height = 800; var cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, 800, 800); cx.imageSmoothingEnabled = false; cx.drawImage(im2, 0, 0, 800, 800); cv.toBlob(function (bl) { var l = document.createElement("a"); l.href = URL.createObjectURL(bl); l.download = name; document.body.appendChild(l); l.click(); setTimeout(function () { l.remove(); }, 500); }); };
    im2.src = url;
  }
  function openShare() {
    var cp = curPet(); if (!cp) return; shareLink = ""; q("[data-hb-shqr]").innerHTML = ""; q("[data-hb-shlink]").value = "در حال ساخت لینک…"; q("[data-hb-shm]").hidden = false; document.documentElement.classList.add("gift-open");
    if (srvOf(cp) && srvOn()) { shareLink = (/^https?:/.test(location.protocol) ? location.href.replace(/[^\/?#]*([?#].*)?$/, "") + "p?" + cp.srv.code + "." + cp.srv.key : location.href.replace(/#.*$/, "") + "#p=" + cp.srv.code + "." + cp.srv.key); q("[data-hb-shlink]").value = shareMsg(); q("[data-hb-shlen]").textContent = toolFa(shareLink.length) + " نویسه · لینک زنده (همیشه آخرین وضعیت)"; q("[data-hb-shqr]").innerHTML = qrFromText(shareLink); return; }
    packShare(shareData(cp)).then(function (s) { shareLink = location.href.replace(/#.*$/, "") + "#share=" + s; q("[data-hb-shlink]").value = shareMsg(); q("[data-hb-shlen]").textContent = toolFa(shareLink.length) + " نویسه"; var qs = qrFromText(shareLink); q("[data-hb-shqr]").innerHTML = qs || "<p class=\"hb-shnote\">لینک برای QR بیش از حد بلند است؛ از لینک یا واتساپ استفاده کنید.</p>"; }).catch(function () { q("[data-hb-shlink]").value = "ساخت لینک در این مرورگر ممکن نشد."; });
  }
  function closeModal(sel) { q(sel).hidden = true; document.documentElement.classList.remove("gift-open"); }
  var pendingImport = null;
  // آیکون صفحهٔ اصلی باید دقیقاً همین نشانی (با کد شناسنامه) را باز کند؛ پس مانیفست ثابت (که آدرس را به صفحهٔ اصلی دفترچه برمی‌گرداند) برداشته می‌شود
  function linkAsApp(nm) {
    try {
      var mf = document.querySelector('link[rel="manifest"]'); if (mf) mf.parentNode.removeChild(mf);
      [["apple-mobile-web-app-capable", "yes"], ["mobile-web-app-capable", "yes"], ["apple-mobile-web-app-title", nm ? "شناسنامهٔ " + nm : "شناسنامهٔ پت"]].forEach(function (x) { var m = document.querySelector('meta[name="' + x[0] + '"]'); if (!m) { m = document.createElement("meta"); m.name = x[0]; document.head.appendChild(m); } m.content = x[1]; });
    } catch (e) {}
  }
  function checkImport() {
    if (location.hash === "#nolink") { try { history.replaceState(null, "", location.pathname); } catch (x) {} alert("این لینک ناقص باز شد: بخش آخر لینک (که کد شناسنامه در آن است) نرسیده است. بعضی برنامه‌های اسکن QR یا مرورگرهای داخل اپ آن را حذف می‌کنند. QR را با دوربین اصلی گوشی اسکن کنید، یا «فقط لینک» را از دکتر بگیرید و در مرورگر (سافاری یا کروم) باز کنید."); return; }
    var ml = /^#p=([A-Za-z0-9\-]{3,20})\.([A-Za-z0-9]{10,40})$/.exec(location.hash || "") || /^\?p=([A-Za-z0-9\-]{3,20})\.([A-Za-z0-9]{10,40})$/.exec(location.search || "");
    if (ml) {
      if (!srvOn()) { alert("این لینک زنده به سرور نیاز دارد که هنوز فعال نشده است."); return; }
      api({ a: "getOwner", code: ml[1], key: ml[2] }).then(function (j) {
        if (!j.ok) { alert(j.err === "auth" ? "این لینک معتبر نیست یا باطل شده است. از دکتر لینک تازه بخواهید." : errMsg(j.err)); return; }
        // لینک را که باز کنند، شناسنامه همان لحظه نمایش داده می‌شود (موقت)؛ با دکمهٔ «ذخیره در این گوشی» ماندگار می‌شود
        var existed = db.pets.some(function (x) { return x.srv && x.srv.code === j.pet.code && !x.tmp; });
        var pi0 = upsertSrv(j.pet, j.recs, ml[2]); if (!existed) pi0.tmp = 1; db.cur = pi0.id; linkPetId = pi0.id; showOthers = false; q("[data-hb-petform]").hidden = true; save();
        // نشانی (همراه با کد) را در نوار آدرس نگه می‌داریم تا «افزودن به صفحهٔ اصلی» همین شناسنامه را باز کند
        // آیفون بخش # را برای آیکون صفحهٔ اصلی نگه نمی‌دارد؛ پس کد را به بخش ? منتقل می‌کنیم
        try { history.replaceState(null, "", location.pathname + "?p=" + ml[1] + "." + ml[2]); } catch (xr) {}
        linkAsApp(j.pet.name);
        render(); try { window.scrollTo(0, 0); } catch (x2) {}
      });
      return;
    }
    var m = /^#share=([\w-]+)$/.exec(location.hash || ""); if (!m) return;
    unpackShare(m[1]).then(sanitizeShare).then(function (x) {
      pendingImport = x; var cnt = function (t) { return x.recs.filter(function (r) { return r.type === t; }).length; };
      var info = [cnt("واکسن") ? toolFa(cnt("واکسن")) + " واکسیناسیون" : "", (cnt("ضدانگل داخلی") + cnt("ضدانگل خارجی (کک و کنه)")) ? toolFa(cnt("ضدانگل داخلی") + cnt("ضدانگل خارجی (کک و کنه)")) + " ضدانگل" : "", cnt("ویزیت") ? toolFa(cnt("ویزیت")) + " ویزیت" : ""].filter(Boolean).join("، ") || "بدون سابقهٔ ثبت‌شده";
      q("[data-hb-impinfo]").innerHTML = "<b>" + esc(x.pet.name) + "</b>" + (x.pet.owner ? "<small>صاحب: " + esc(x.pet.owner) + "</small>" : "") + "<small>" + esc(info) + "</small>";
      q("[data-hb-impm]").hidden = false; document.documentElement.classList.add("gift-open");
    }).catch(function () { alert("این لینک شناسنامه معتبر نیست یا در این مرورگر باز نمی‌شود."); });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.documentElement.classList.contains("hb-present")) { document.documentElement.classList.remove("hb-present"); render(); } if (e.key === "Escape" && !q("[data-hb-sheet]").hidden) closeSheet(); });

  root.addEventListener("click", function (e) {
    var t = e.target, b;
    if (t === q("[data-hb-sheet]")) return closeSheet();
    if (t.closest("[data-hb-close]")) return closeSheet();
    if (t.closest("[data-hb-chtype]")) { var tw = q("[data-hb-tselw]"); if (tw) tw.hidden = false; var cb = t.closest("[data-hb-chtype]"); cb.hidden = true; return; }
    if (t.closest("[data-hb-open]")) { sheetQuick = false; return openSheet(); }
    if ((b = t.closest("[data-hb-goto]")) && !t.closest("button")) { var gt = b.getAttribute("data-hb-goto"); setPg(gt === "واکسن" ? 1 : /ضدانگل/.test(gt) ? 2 : 3); q("[data-hb-ptabs]").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if ((b = t.closest("[data-hb-opt]"))) { [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle("on", x === b); }); var n = q("#hb-n"); if (n) n.value = b.getAttribute("data-hb-opt"); return; }
    if ((b = t.closest("[data-hb-tab]"))) { curTab = Number(b.getAttribute("data-hb-tab")); return render(); }
    if (t.closest("[data-hb-others]")) { showOthers = true; render(); return; }
    if ((b = t.closest("[data-hb-pet]"))) { showOthers = true; db.cur = b.getAttribute("data-hb-pet"); q("[data-hb-petform]").hidden = true; save(); render(); return syncCur(); }
    if ((b = t.closest("[data-hb-dtab]"))) {
      var dv = b.getAttribute("data-hb-dtab");
      if (dv === root.getAttribute("data-dview")) {   // زدن تب فعال: برگشت به فهرست، یا جمع/باز کردن
        if (dv === "pt" && ptMode !== "list") { ptMode = "list"; ptEditV = null; ptShow(); root.removeAttribute("data-dcollapsed"); return; }
        if (root.getAttribute("data-dcollapsed") === "1") root.removeAttribute("data-dcollapsed"); else root.setAttribute("data-dcollapsed", "1");
        return;
      }
      dview(dv); if (dv === "new") { petForm(null); } else q("[data-hb-petform]").hidden = true; return; }
    if (t.closest("[data-hb-back]")) { q("[data-hb-petform]").hidden = true; dview(lastView || "list"); return; }
    if ((b = t.closest("[data-hb-lopen]"))) { db.cur = b.getAttribute("data-hb-lopen"); q("[data-hb-petform]").hidden = true; save(); render(); dview("pet"); return; }
    if (t.closest("[data-hb-addhome]")) { var gd = q("[data-hb-guide]"); if (gd) gd.hidden = false; return; }
    if (t.closest("[data-hb-guide-x]") || t.matches("[data-hb-guide]")) { var gd2 = q("[data-hb-guide]"); if (gd2) gd2.hidden = true; return; }
    if (t.closest("[data-hb-keep]")) { if (!confirm("ذخیره در مرورگر چه فرقی با مراحل بالا دارد؟\n\n• مراحل بالا (افزودن به صفحهٔ اصلی) یک آیکون روی گوشی می‌سازد که با یک لمس شناسنامه را باز می‌کند.\n• ذخیره در مرورگر فقط شناسنامه را در همین مرورگر نگه می‌دارد و آیکونی نمی‌سازد؛ باید دوباره سایت را باز کنید. اگر اطلاعات مرورگر پاک شود، از بین می‌رود.\n\nادامه و ذخیره در مرورگر؟")) return; var kp = curPet(); if (kp) { delete kp.tmp; save(); render(); toast("✅ ذخیره شد. دفعهٔ بعد در همین مرورگر drniloofarmosavat.ir/shenasname را باز کنید"); } return; }
    if (t.closest("[data-hb-wipe]")) {
      if (!confirm("همهٔ شناسنامه‌هایی که روی این دستگاه ذخیره شده پاک شود؟ (روی سرور چیزی پاک نمی‌شود و با لینک دوباره می‌توانید اضافه کنید.)")) return;
      db.pets = []; db.recs = []; db.cur = null; db.mem = {}; save(); try { sessionStorage.removeItem(TMPKEY); } catch (e) {} q("[data-hb-petform]").hidden = true; render(); toast("پاک شد"); return;
    }
    if (t.closest("[data-hb-newpet]")) { petForm(null); var pf0 = q("[data-hb-petform]"); if (pf0 && pf0.scrollIntoView) pf0.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (t.closest("[data-hb-eye]")) { var pw0 = q("[data-hb-drpw]"); pw0.type = pw0.type === "password" ? "text" : "password"; return; }
    if (t.closest("[data-hb-edit-pet]")) { var pe = curPet(); petForm(pe); q("[data-hb-petform]").classList.toggle("photoonly", srvOn() && !isDr()); q("[data-hb-pf-title]").textContent = srvOn() && !isDr() ? "تغییر عکس پت" : "ویرایش شناسنامه"; return; }
    if (t.closest("[data-hb-cancel-pet]")) { var wasEd = !!editId; q("[data-hb-petform]").hidden = true; if (isDr()) dview(wasEd ? "pet" : "list"); return render(); }
    if (t.closest("[data-hb-cover-photo]")) { var cpp = curPet(); if (t.closest(".hb-cam") || !cpp || !cpp.photo) return q("[data-hb-file2]").click(); q("[data-hb-viewimg]").src = cpp.photo; q("[data-hb-viewm]").hidden = false; document.documentElement.classList.add("gift-open"); return; }
    if (t.closest("[data-hb-view-change]")) { q("[data-hb-viewm]").hidden = true; document.documentElement.classList.remove("gift-open"); return q("[data-hb-file2]").click(); }
    if (t.closest("[data-hb-view-close]") || t === q("[data-hb-viewm]")) { q("[data-hb-viewm]").hidden = true; document.documentElement.classList.remove("gift-open"); return; }
    if (t.closest("[data-hb-crop-ok]")) return cropSave();
    if (t.closest("[data-hb-crop-x]") || t === q("[data-hb-cropm]")) { CR = null; q("[data-hb-cropm]").hidden = true; document.documentElement.classList.remove("gift-open"); return; }
    if (t.closest("[data-hb-photo]") || t.closest("[data-hb-photo-add]")) return q("[data-hb-file]").click();
    if (t.closest("[data-hb-photo-del]")) { formPhoto = ""; return showPhoto(); }
    if (t.closest("[data-hb-save-pet]")) {
      var n2 = q("#hb-pn").value.trim(); if (!n2) { q("#hb-pn").focus(); return; }
      var sp = q('[data-seg="hbsp"] .on'), spv = sp ? sp.getAttribute("data-v") : "", bd = JD.pb.get(), ep0 = editId ? db.pets.filter(function (x) { return x.id === editId; })[0] : null;
      var fv = { smsok: q("#hb-psms") && q("#hb-psms").checked ? 1 : 0, phone: q("#hb-ph").value.trim().replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); }).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }), sex: segVal("hbsx"), neut: segVal("hbne"), name: n2, en: q("#hb-pe").value.trim(), owner: q("#hb-po").value.trim(), guardian: q("#hb-pg").value.trim(), breed: getBreed(), breedEn: q("#hb-pbe").value.trim(), species: spv, birth: bd };
      var perr = q("[data-hb-perr]"); perr.hidden = true;
      var useSrv = srvOn() && isDr() && (!ep0 || srvOf(ep0));
      if (srvOn() && ep0 && !isDr()) {   // سرپرست فقط عکس را عوض می‌کند
        ep0.photo = formPhoto; editId = null; q("[data-hb-petform]").hidden = true; save(); return render();
      }
      if (useSrv) {
        var cons = q("#hb-pcons").checked; if (!ep0 && !cons) { perr.textContent = "گرفتن رضایت سرپرست لازم است."; perr.hidden = false; return; }
        var pin = {}; for (var kp in fv) pin[kp] = fv[kp]; pin.code = ep0 ? ep0.srv.code : ""; pin.plan = ep0 ? ep0.plan || [] : []; pin.consent = cons || (ep0 && ep0.consent) ? 1 : 0;
        var sbtn = t.closest("[data-hb-save-pet]"); sbtn.disabled = true;
        api({ a: "savePet", t: tokGet(), pet: pin }).then(function (j) {
          sbtn.disabled = false; if (!j.ok) { perr.textContent = errMsg(j.err); perr.hidden = false; return; }
          var recs = ep0 ? db.recs.filter(function (r) { return r.pet === ep0.id; }) : [], pp = upsertSrv(j.pet, recs, j.pet.key);
          pp.photo = formPhoto || (ep0 && ep0.photo) || ""; db.cur = pp.id; editId = null; q("[data-hb-petform]").hidden = true; save(); if (!ep0 && pendingReq) { api({ a: "petReqSet", t: tokGet(), id: pendingReq, status: "done", code: j.pet.code }); pendingReq = ""; }
          render(); dview("pet");
          toast(ep0 ? "✅ اطلاعات " + (pp.name || "") + " ذخیره شد" : "✅ شناسنامهٔ " + (pp.name || "") + " صادر شد · شمارهٔ " + j.pet.code);
        });
        return;
      }
      if (ep0) { for (var k4 in fv) ep0[k4] = fv[k4]; ep0.photo = formPhoto; }
      else { var p = { id: uid(), plan: [], photo: formPhoto }; for (var k5 in fv) p[k5] = fv[k5]; db.pets.push(p); db.cur = p.id; }
      editId = null; q("[data-hb-petform]").hidden = true; save(); return render();
    }
    if (t.closest("[data-hb-mkplan]")) { var cp2 = curPet(); cp2.plan = buildPlan(cp2); save(); return render(); }
    if (t.closest("[data-hb-delplan]")) { if (confirm("برنامهٔ پیشنهادی حذف شود؟")) { curPet().plan = []; save(); render(); } return; }
    if ((b = t.closest("[data-hb-open-type]"))) { if (locked(b.getAttribute("data-hb-open-type"))) return; curType = b.getAttribute("data-hb-open-type"); sheetQuick = true; openSheet(); return; }
    if (t.closest("[data-hb-sort]")) { asc = !asc; return render(); }
    if ((b = t.closest("[data-hb-pgo]"))) return setPg(Number(b.getAttribute("data-hb-pgo")));
    if (t.closest("[data-hb-present]")) { editList = false; document.documentElement.classList.add("hb-present"); render(); window.scrollTo(0, 0); return; }
    if (t.closest("[data-hb-present-x]")) { document.documentElement.classList.remove("hb-present"); render(); return; }
    if (t.closest("[data-hb-vgo]") || t.closest("[data-hb-vuse]")) {
      var vuse = !!t.closest("[data-hb-vuse]"), vc = q("[data-hb-vcode]").value.trim().toUpperCase(), vr = q("[data-hb-vres]"); if (!vc) { q("[data-hb-vcode]").focus(); return; }
      vr.innerHTML = '<p class="hb-qmsg">در حال بررسی…</p>';
      api({ a: vuse ? "useCode" : "verifyCode", t: tokGet(), code: vc }).then(function (j) {
        if (j.err === "net" || j.err === "auth" || j.err === "server") { vr.innerHTML = '<div class="hb-vbox bad"><b>' + esc(errMsg(j.err)) + "</b></div>"; return; }
        var st = j.status, ex = j.exp ? new Date(j.exp).toLocaleDateString("fa-IR") : "", lab = esc(j.label || "");
        var msg = { valid: ["ok", "کد معتبر است ✓", "جایزه: <b>" + lab + "</b><br>اعتبار تا: " + ex], usedNow: ["ok", "ثبت شد: استفاده شد ✓", "جایزه: <b>" + lab + "</b>"], used: ["bad", "قبلاً استفاده شده", "جایزه: <b>" + lab + "</b>" + (j.usedAt ? "<br>زمان استفاده: " + esc(j.usedAt) : "")], expired: ["bad", "منقضی شده", "جایزه: <b>" + lab + "</b><br>اعتبار تا: " + ex], fake: ["bad", "کد جعلی", "امضای کد با سرور نمی‌خواند."], notfound: ["bad", "کد پیدا نشد", "این کد در شیت ثبت نشده است."], bad: ["bad", "قالب کد درست نیست", "قالب درست: DM-1234-ABCD"] }[st] || ["bad", "نتیجهٔ نامشخص", ""];
        vr.innerHTML = '<div class="hb-vbox ' + msg[0] + '"><b>' + msg[1] + "</b><p>" + msg[2] + "</p>" + (st === "valid" ? '<button type="button" class="btn small primary" data-hb-vuse>ثبت به‌عنوان استفاده‌شده</button>' : "") + "</div>";
      });
      return;
    }
    if ((b = t.closest("[data-hb-qopen]"))) {
      var qc = b.getAttribute("data-hb-qopen"); b.disabled = true; touchLog("pet", qc, (b.querySelector("b") || {}).textContent);
      api({ a: "get", t: tokGet(), code: qc }).then(function (j) { b.disabled = false; if (!j.ok) return alert(errMsg(j.err)); var p = upsertSrv(j.pet, j.recs, j.pet.key); db.cur = p.id; q("[data-hb-petform]").hidden = true; save(); render(); dview("pet"); });
      return;
    }
    if (t.closest("[data-hb-tosrv]")) {
      var cpm = curPet(); if (!cpm || srvOf(cpm) || !srvOn() || !isDr()) return;
      if (!confirm("رضایت سرپرست برای ذخیرهٔ اطلاعات روی سرور گرفته شده است؟")) return;
      var btn = t.closest("[data-hb-tosrv]"); btn.disabled = true; btn.textContent = "در حال ذخیره…";
      var pin = toSrvPet(cpm); pin.consent = 1;
      api({ a: "savePet", t: tokGet(), pet: pin }).then(function (j) {
        if (!j.ok) { btn.disabled = false; btn.textContent = "☁️ ذخیره روی سرور"; return alert(errMsg(j.err)); }
        var recs = db.recs.filter(function (r) { return r.pet === cpm.id; }), i = 0;
        (function next() {
          if (i >= recs.length) { cpm.srv = { code: j.pet.code, key: j.pet.key }; cpm.consent = true; save(); btn.disabled = false; btn.textContent = "☁️ ذخیره روی سرور"; return render(); }
          api({ a: "saveRec", t: tokGet(), code: j.pet.code, rec: toSrvRec(recs[i++]) }).then(function (r) { if (!r.ok) { btn.disabled = false; return alert(errMsg(r.err)); } next(); });
        })();
      });
      return;
    }
    if (t.closest("[data-hb-share]")) return isDr() ? openShare() : undefined;
    if (t.closest("[data-hb-drbtn]")) {
      if (isDr()) { hbAsk(SECP ? "از پنل منشی خارج می‌شوید؟" : "از پنل دکتر خارج می‌شوید؟", "بله، خروج", function () { try { attOut(); } catch (x0) {} try { localStorage.removeItem("dm_hb_dr"); localStorage.removeItem("dm_hb_me"); } catch (x) {} purgeDrCache(); tokSet(""); applyRole(); render(); }); return; }
      q("[data-hb-drm]").hidden = false; document.documentElement.classList.add("gift-open"); q("[data-hb-drpw]").value = ""; q("[data-hb-drpw]").type = "password"; q("[data-hb-drerr]").hidden = true; q("[data-hb-drpw]").focus(); loadSecNames(); return;
    }
    if (t.closest("[data-hb-dr-close]") || t === q("[data-hb-drm]")) return closeModal("[data-hb-drm]");
    if (t.closest("[data-hb-dr-ok]")) {
      var pw = q("[data-hb-drpw]").value.trim(), er0 = q("[data-hb-drerr]"), fin0 = function () { try { localStorage.setItem("dm_hb_dr", "1"); } catch (x) {} closeModal("[data-hb-drm]"); curType = "واکسن"; applyRole(); render(); if (!(DRPAGE && srvOn() && todayBox())) dview("list"); toast(SECP ? "خوش آمدید 👋" : "خوش آمدید خانم دکتر 👩‍⚕️"); };
      if (srvOn()) api({ a: "drLogin", pass: pw, user: (q("[data-hb-user]") || {}).value || "", rem: q("[data-hb-remember]").checked ? 1 : 0 }).then(function (j) { if (!j.ok) { er0.textContent = j.err === "auth" ? "رمز درست نیست." : errMsg(j.err); er0.hidden = false; return; } if (j.role === "sec" && !SECP) { er0.textContent = "این رمز مخصوص منشی است؛ از صفحهٔ منشی وارد شوید."; er0.hidden = false; return; } if (j.role === "mgr") { er0.textContent = "این رمز مدیر است؛ صفحهٔ مدیر هنوز ساخته نشده است."; er0.hidden = false; return; } tokSet(j.t); try { localStorage.setItem("dm_hb_user", j.user || ""); localStorage.setItem("dm_hb_me", JSON.stringify({ name: j.user || "", roleName: j.roleName || "", perms: j.perms || [] })); } catch (x) {} fin0(); setTimeout(meRefresh, 300); if (j.must) setTimeout(function () { askNewPass(pw); }, 400); });
      else checkDrPass(pw).then(function (ok) { if (!ok) { er0.textContent = "رمز درست نیست."; er0.hidden = false; return; } fin0(); });
      return;
    }
    if (t.closest("[data-hb-sh-close]") || t === q("[data-hb-shm]")) return closeModal("[data-hb-shm]");
    if (t.closest("[data-hb-sh-copy]") || t.closest("[data-hb-sh-copylink]")) {
      if (!shareLink) return; var onlyLink = !!t.closest("[data-hb-sh-copylink]"), txt = onlyLink ? shareLink : shareMsg(), bt = t.closest("button");
      var tmp = q("[data-hb-shlink]"); try { navigator.clipboard.writeText(txt).catch(function () { tmp.select(); document.execCommand("copy"); }); } catch (x) { tmp.select(); document.execCommand("copy"); }
      var old = bt.textContent; bt.textContent = "کپی شد ✓"; setTimeout(function () { bt.textContent = old; }, 1800); return;
    }
    if (t.closest("[data-hb-sh-wa]")) { if (!shareLink) return; var num = waNum(q("[data-hb-shnum]").value); window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(shareMsg()), "_blank", "noopener"); return; }
    if (t.closest("[data-hb-imp-no]") || t === q("[data-hb-impm]")) { pendingImport = null; closeModal("[data-hb-impm]"); try { history.replaceState(null, "", location.pathname); } catch (x) {} return; }
    if (t.closest("[data-hb-imp-yes]") || t.closest("[data-hb-imp-tmp]")) {
      var tmpMode = !!t.closest("[data-hb-imp-tmp]");
      if (pendingImport && pendingImport.live) {
        var lv = pendingImport.live, pl0 = upsertSrv(lv.pet, lv.recs, lv.key); db.cur = pl0.id; if (tmpMode) pl0.tmp = 1; else delete pl0.tmp; q("[data-hb-petform]").hidden = true; save(); pendingImport = null; closeModal("[data-hb-impm]"); try { history.replaceState(null, "", location.pathname); } catch (x) {} return render();
      }
      if (!pendingImport) return; var pi = pendingImport, ex = db.pets.filter(function (p) { return p.id === pi.pet.id; })[0];
      if (ex && !confirm("این پت قبلاً در دفترچهٔ شما هست. با اطلاعات جدید به‌روز شود؟")) return;
      if (ex) { pi.pet.photo = ex.photo || ""; db.pets = db.pets.map(function (p) { return p.id === pi.pet.id ? pi.pet : p; }); db.recs = db.recs.filter(function (r) { return r.pet !== pi.pet.id; }); } else db.pets.push(pi.pet);
      if (tmpMode) pi.pet.tmp = 1; else delete pi.pet.tmp;
      db.recs = db.recs.concat(pi.recs); db.cur = pi.pet.id; q("[data-hb-petform]").hidden = true; save(); pendingImport = null; closeModal("[data-hb-impm]"); try { history.replaceState(null, "", location.pathname); } catch (x) {} return render();
    }
    if (t.closest("[data-hb-qr]")) { var cq = curPet(); q("[data-hb-qrbox]").innerHTML = coverQr(cq); q("[data-hb-qrm]").hidden = false; document.documentElement.classList.add("gift-open"); return; }
    if (t.closest("[data-hb-qr-close]") || t === q("[data-hb-qrm]")) { q("[data-hb-qrm]").hidden = true; document.documentElement.classList.remove("gift-open"); return; }
    if (t.closest("[data-hb-qr-save]")) return savePng(q("[data-hb-qrbox] svg"), "qr-" + (curPet().en || "pet") + ".png");
    if (t.closest("[data-hb-shqr-save]")) return savePng(q("[data-hb-shqr] svg"), "share-" + (curPet().en || "pet") + ".png");
    if (t.closest("[data-hb-more]")) { showAll = !showAll; return render(); }
    if (t.closest("[data-hb-save]") || t.closest("[data-hb-saveno]")) {
      keepNext = !!t.closest("[data-hb-saveno]");
      var ed = editRecId ? db.recs.filter(function (r) { return r.id === editRecId; })[0] : null;
      if (locked(curType) || (editRecId && !ed)) return;
      var cp = curPet(); if (!cp) return; var d = JD.d.get(); if (!d) return; var c = cfg(curType), er = q("[data-hb-err]"), vals = {};
      var w = c.weight ? toolNum((q("#hb-w") || {}).value) : 0;
      if (c.weight && !(w > 0)) { er.textContent = "وزن را وارد کنید."; er.hidden = false; q("#hb-w").focus(); return; }
      for (var fi = 0; fi < c.f.length; fi++) { var ff = c.f[fi]; vals[ff.id] = fieldVal(ff); if (ff.req && !vals[ff.id]) { er.textContent = "«" + ff.label.replace(" (Lot / Batch)", "") + "» الزامی است."; er.hidden = false; var el0 = q("#hb-f-" + ff.id); if (el0) { el0.focus(); if (el0.tagName === "SELECT" && el0.value === "__o") q("#" + el0.id + "-o").focus(); } return; } }
      var nx = JD.x.get(), nm = vals.name || "", end = DURD[vals.dur] ? addDays(d, DURD[vals.dur]) : "";
      db.mem = db.mem || {};
      c.f.forEach(function (f) { var el = q("#hb-f-" + f.id); if (el && el.tagName === "SELECT" && el.value === "__o" && vals[f.id]) { var mk = curType + "|" + f.id; if (f.sel(cp.species).indexOf(vals[f.id]) < 0) { db.mem[mk] = db.mem[mk] || []; if (db.mem[mk].indexOf(vals[f.id]) < 0) db.mem[mk].push(vals[f.id]); } } });
      var fields = { date: d, name: nm, brand: vals.brand || "", serial: vals.serial || "", place: vals.place || "", extra: vals.extra || "", freq: vals.freq || "", how: vals.how || "", dur: vals.dur || "", end: end, weight: w || 0, next: nx, src: (isDr() && q("#hb-src") && q("#hb-src").value === "old") ? "old" : "" };
      function commit(srvRec) {
        if (ed) { for (var kf in fields) ed[kf] = fields[kf]; ed.closed = false; }
        else {
          db.recs.forEach(function (r) { if (r.pet === cp.id && r.type === curType && r.next && !r.closed && r.next <= d) r.closed = true; });
          (cp.plan || []).forEach(function (x) {
            if (x.done || x.type !== curType || Math.abs(days(x.date) - days(d)) > 10) return;
            if (curType === "ضدانگل داخلی" || (/گانه/.test(nm) && /گانه/.test(x.label)) || (/هاری/.test(nm) && /هاری/.test(x.label))) x.done = true;
          });
          var rec = srvRec || { id: uid(), pet: cp.id, type: curType, dr: isDr() ? 1 : 0 }; if (!srvRec) for (var k2 in fields) rec[k2] = fields[k2]; db.recs.push(rec);
        }
        editRecId = null; save();
        if (keepNext && !ed) { lastSrc = fields.src; render(); renderFields(); toast("ثبت شد؛ مورد بعدی را وارد کنید"); } else { lastSrc = ""; var okName = (curPet() || {}).name || ""; closeSheet(); render(); toast("✅ " + (ed ? "ویرایش ذخیره شد" : tl(curType) + " ثبت شد") + (okName ? " · " + okName : "")); }
      }
      var sv = srvOf(cp);
      if (sv && srvOn()) {
        var tmp = ed ? JSON.parse(JSON.stringify(ed)) : { id: uid(), type: curType }; for (var k3 in fields) tmp[k3] = fields[k3]; tmp.closed = false;
        q("[data-hb-save]").disabled = true;
        api(isDr() ? { a: "saveRec", t: tokGet(), code: sv.code, rec: toSrvRec(tmp) } : { a: "ownerAddRec", code: sv.code, key: sv.key, rec: toSrvRec(tmp) }).then(function (j) {
          q("[data-hb-save]").disabled = false;
          if (!j.ok) { er.textContent = errMsg(j.err); er.hidden = false; return; }
          if (j.pet && j.pet.neut) cp.neut = j.pet.neut; var srec = normRec(j.rec); srec.pet = cp.id; commit(ed ? null : srec);
        });
        return;
      }
      commit(null); return;
    }
    if (false) {      editRecId = null; save(); closeSheet(); return render();
    }
    if ((b = t.closest("[data-hb-stab]"))) { editRecId = null; if (b.getAttribute("data-hb-stab") === "new") { renderTypes(); renderFields(); q("[data-hb-save]").textContent = "ثبت"; } return showTab(b.getAttribute("data-hb-stab")); }
    if ((b = t.closest("[data-hb-redit]"))) return startEdit(b.getAttribute("data-hb-redit"));
    if ((b = t.closest("[data-hb-rdel]"))) { var rid2 = b.getAttribute("data-hb-rdel"), r2 = db.recs.filter(function (r) { return r.id === rid2; })[0]; if (r2 && (isDr() || !r2.dr) && confirm("این مورد حذف شود؟")) {
        var fin = function () { db.recs = db.recs.filter(function (r) { return r.id !== rid2; }); save(); renderHist(); render(); }, svd = srvOf(curPet());
        if (svd && srvOn()) api(isDr() ? { a: "delRec", t: tokGet(), code: svd.code, id: rid2 } : { a: "ownerDelRec", code: svd.code, key: svd.key, id: rid2 }).then(function (j) { if (j.ok) fin(); else alert(errMsg(j.err)); });
        else fin();
      } return; }
    if ((b = t.closest("[data-hb-add]"))) { xTouched = true; JD.x.set(addMonths(JD.d.get(), Number(b.getAttribute("data-hb-add")))); return; }
    if ((b = t.closest("[data-hb-usesug]"))) { xTouched = true; JD.x.set(b.getAttribute("data-hb-usesug")); return; }
    if (t.closest("[data-hb-clear]")) { xTouched = true; JD.x.set(""); return; }
    if ((b = t.closest("[data-hb-del]"))) { var dr0 = db.recs.filter(function (r) { return r.id === b.getAttribute("data-hb-del"); })[0]; if (dr0 && dr0.dr && !isDr()) return; if (confirm("این مورد حذف شود؟")) { var id = b.getAttribute("data-hb-del"); db.recs = db.recs.filter(function (r) { return r.id !== id; }); save(); render(); } return; }
    if ((b = t.closest("[data-hb-done]"))) {
      var pr = b.getAttribute("data-hb-done").split(":"), kd = pr[0], rid = pr[1]; var dn = allRem().filter(function (r) { return r.kind === kd && r.id === rid; })[0]; if (dn && locked(dn.type)) return;
      var cpd = curPet(), svn = srvOf(cpd);
      if (svn && srvOn()) {
        if (kd === "rec") {
          var r0 = db.recs.filter(function (r) { return r.id === rid; })[0]; if (!r0) return;
          if (!isDr()) { cpd.lc = cpd.lc || {}; cpd.lc[rid] = 1; save(); return render(); }
          var t0 = JSON.parse(JSON.stringify(r0)); t0.closed = true;
          api({ a: "saveRec", t: tokGet(), code: svn.code, rec: toSrvRec(t0) }).then(function (j) { if (!j.ok) return alert(errMsg(j.err)); r0.closed = true; save(); render(); }); return;
        }
        var px = (cpd.plan || []).filter(function (x) { return x.id === rid; })[0]; if (!px) return;
        var nr = { id: uid(), type: px.type, date: ymd(new Date()), name: px.label || "" };
        api(isDr() ? { a: "saveRec", t: tokGet(), code: svn.code, rec: nr } : { a: "ownerAddRec", code: svn.code, key: svn.key, rec: nr }).then(function (j) {
          if (!j.ok) return alert(errMsg(j.err));
          var f2 = normRec(j.rec); f2.pet = cpd.id; db.recs.push(f2);
          if (isDr()) { px.done = true; api({ a: "savePet", t: tokGet(), pet: toSrvPet(cpd) }); } else { cpd.lc = cpd.lc || {}; cpd.lc[rid] = 1; }
          save(); render();
        }); return;
      }
      if (kd === "rec") db.recs.forEach(function (r) { if (r.id === rid) r.closed = true; });
      else db.pets.forEach(function (p) { (p.plan || []).forEach(function (x) { if (x.id === rid) { x.done = true; db.recs.push({ id: uid(), pet: p.id, type: x.type, date: ymd(new Date()), name: x.label, brand: "", serial: "", place: "", extra: "", weight: 0, next: "" }); } }); });
      save(); return render();
    }
    if ((b = t.closest("[data-hb-ics]"))) {
      var pr2 = b.getAttribute("data-hb-ics").split(":"), it = allRem().filter(function (r) { return r.kind === pr2[0] && r.id === pr2[1]; })[0]; if (!it) return;
      var pp = db.pets.filter(function (x) { return x.id === it.pet; })[0], ds = it.date.replace(/-/g, ""), now = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
      var sm = (pp ? pp.name + " - " : "") + it.type + (it.label ? ": " + it.label : "");
      return dl("nobat.ics", "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//drniloofarmosavat//hb//FA\r\nBEGIN:VEVENT\r\nUID:" + it.id + "@drniloofarmosavat.ir\r\nDTSTAMP:" + now + "\r\nDTSTART;VALUE=DATE:" + ds + "\r\nSUMMARY:" + sm.replace(/[,;\\\n]/g, " ") + "\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n", "text/calendar");
    }
    if (t.closest("[data-hb-export]")) return dl("daftarche-salamat-pet.json", JSON.stringify(db), "application/json");
    if (t.closest("[data-hb-print]")) return window.print();
    if (t.closest("[data-hb-del-pet]")) {
      var c = curPet(), svc = srvOf(c); if (c && confirm(svc && isDr() ? "پت «" + c.name + "» از سرور هم برای همیشه حذف شود؟" : "پت «" + c.name + "» و همهٔ سابقه‌اش از این گوشی حذف شود؟")) { if (svc && isDr() && srvOn()) api({ a: "deletePet", t: tokGet(), code: svc.code }); db.recs = db.recs.filter(function (r) { return r.pet !== c.id; }); db.pets = db.pets.filter(function (p) { return p.id !== c.id; }); db.cur = db.pets[0] ? db.pets[0].id : null; save(); render(); if (isDr()) dview("list"); }
    }
  });
  q("[data-hb-import]").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () { try { var d = JSON.parse(rd.result); if (!d.pets || !d.recs) throw 0; if (confirm("دفترچهٔ فعلی با نسخهٔ پشتیبان جایگزین شود؟")) { db = d; q("[data-hb-petform]").hidden = true; save(); render(); } } catch (x) { alert("فایل پشتیبان معتبر نیست."); } e.target.value = ""; };
    rd.readAsText(f);
  });
  var dp = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); dp = e; q("[data-hb-install]").hidden = false; });
  q("[data-hb-do-install]").addEventListener("click", function () { if (dp) { dp.prompt(); dp = null; q("[data-hb-install]").hidden = true; } });
  if (/iphone|ipad/i.test(navigator.userAgent) && !window.navigator.standalone) q("[data-hb-ios]").hidden = false;
  (function () { var w = q("[data-hb-wa]"); if (w && INFO.whatsapp) w.href = "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent("سلام دکتر مساوات، می‌خواهم شناسنامهٔ سلامت پتم را بگیرم."); var vci = q("[data-hb-vcode]"); if (vci) vci.addEventListener("keydown", function (e) { if (e.key === "Enter") q("[data-hb-vgo]").click(); }); var pwi = q("[data-hb-drpw]"); if (pwi) pwi.addEventListener("keydown", function (e) { if (e.key === "Enter") q("[data-hb-dr-ok]").click(); }); })();
  // ---- درخواست شناسنامه (سرپرست) ----
  (function () {
    var m = q("[data-hb-reqm]"); if (!m) return;
    var form = m.querySelector("[data-hb-rqform]"), okb = m.querySelector("[data-hb-rqok]"), err = m.querySelector("[data-hb-rqerr]");
    function g(id) { return m.querySelector("#" + id).value.trim(); }
    function seg() { var b = m.querySelector('[data-seg="hb-rq-sp"] .on'); return b ? b.getAttribute("data-v") : "سگ"; }
    root.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest && t.closest("[data-hb-req]")) {
        form.hidden = false; okb.hidden = true; err.hidden = true;
        var cp = curPet(); m.querySelector("#hb-rq-owner").value = (cp && cp.owner) || m.querySelector("#hb-rq-owner").value;
        m.hidden = false; document.documentElement.classList.add("gift-open"); return;
      }
      if (t.closest && (t.closest("[data-hb-rq-close]") || t === m)) { m.hidden = true; document.documentElement.classList.remove("gift-open"); return; }
      if (t.closest && t.closest("[data-hb-rq-send]")) {
        var btn = t.closest("[data-hb-rq-send]"), digits = g("hb-rq-contact").replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; }).replace(/\D/g, "");
        err.hidden = true;
        if (!g("hb-rq-name")) { err.textContent = "نام پت را بنویسید."; err.hidden = false; return; }
        if (!g("hb-rq-owner")) { err.textContent = "نام سرپرست را بنویسید."; err.hidden = false; return; }
        if (digits.length < 10) { err.textContent = "شمارهٔ تماس را کامل بنویسید."; err.hidden = false; return; }
        btn.disabled = true; btn.textContent = "در حال ارسال…";
        api({ a: "petReqSubmit", name: g("hb-rq-name"), species: seg(), owner: g("hb-rq-owner"), contact: g("hb-rq-contact"), birth: g("hb-rq-birth"), note: g("hb-rq-note"), hp: g("hb-rq-hp") }).then(function (j) {
          btn.disabled = false; btn.textContent = "ارسال درخواست";
          if (!j.ok) { err.textContent = j.err === "busy" ? "تعداد درخواست‌ها زیاد است؛ کمی بعد دوباره امتحان کنید." : j.err === "net" ? "اتصال با سرور برقرار نشد. اینترنت را بررسی کنید." : "ارسال انجام نشد؛ اطلاعات را بررسی کنید."; err.hidden = false; return; }
          form.hidden = true; okb.hidden = false;
          okb.innerHTML = "<h2>✅ درخواست شما ثبت شد</h2><p>کد پیگیری: <bdi dir=\"ltr\">" + esc(j.id) + "</bdi><br>دکتر شناسنامه را می‌سازد و لینک یا QR آن را برایتان می‌فرستد. اگر عجله دارید، همین الان در واتساپ هم خبر بدهید.</p>"
            + '<div class="hb-btns hb-center"><a class="btn small primary" target="_blank" rel="noopener" href="https://wa.me/' + INFO.whatsapp + "?text=" + encodeURIComponent("سلام دکتر، درخواست شناسنامه برای «" + g("hb-rq-name") + "» ثبت کردم. کد: " + j.id) + '">خبر دادن در واتساپ</a><button type="button" class="btn small ghost" data-hb-rq-close>بستن</button></div>';
        });
      }
    });
  })();
  // ---- شمارندهٔ تب‌ها (دکتر) ----
  var tabBase = {};
  var tabCnt = {};
  function grpBadges() { var G = { clients: ["today", "appt"], book: ["req"], more: ["adopt"] }; [].forEach.call(root.querySelectorAll("[data-hb-grp]"), function (gb) { var g = gb.getAttribute("data-hb-grp"), sum = 0; (G[g] || []).forEach(function (v) { sum += (g === "clients" && v === "appt") ? apFutureCount() : (tabCnt[v] || 0); }); if (!gb.getAttribute("data-base")) gb.setAttribute("data-base", gb.textContent); if (g !== "clients") { gb.textContent = gb.getAttribute("data-base") + (sum ? " (" + toolFa(sum) + ")" : ""); gb.classList.toggle("has-new", sum > 0); } }); }
  var apRemShown = "";
  function apRemind() {   // یادآوری ورود: دکتر نوبت امروز یا روزهای بعد دارد
    if (!DRPAGE || SECP || !isDr() || !apItems.length) return; var td = apToday || isoNow(), up = apItems.filter(function (r) { return r.status === "booked" && r.date >= td && !isQueue(r) && !(r.date === td && cameOn(r)); }), nt = up.filter(function (r) { return r.date === td; }).length, key = td + ":" + up.length;
    var old = ""; try { old = sessionStorage.getItem("dm_hb_apr") || ""; } catch (e) {}
    if (!up.length || apRemShown === key || old === key || q("[data-hb-apalert]")) return;
    apRemShown = key; var el = document.createElement("div"); el.className = "hb-apalert"; el.setAttribute("data-hb-apalert", "");
    el.innerHTML = "<span>🗓 <b>شما " + toolFa(up.length) + " نوبت ویزیت دارید</b>" + (nt ? " (امروز: " + toolFa(nt) + ")" : "") + '</span><div><button type="button" class="btn small primary" data-hb-apalgo="' + (nt ? "today" : "upcoming") + '">مشاهده</button><button type="button" class="btn small ghost" data-hb-apalx>بستن</button></div>';
    var nav = q(".hb-drnav"); if (nav) nav.parentNode.insertBefore(el, nav); else root.insertBefore(el, root.firstChild);
  }
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest) return; var g = t.closest("[data-hb-apalgo]"), x = t.closest("[data-hb-apalx]"); if (!g && !x) return;
    var el = q("[data-hb-apalert]"); try { sessionStorage.setItem("dm_hb_apr", (apToday || isoNow()) + ":" + apItems.filter(function (r) { return r.status === "booked" && r.date >= (apToday || isoNow()) && !isQueue(r) && !(r.date === (apToday || isoNow()) && cameOn(r)); }).length); } catch (e2) {}
    if (el) el.remove(); if (g) { apFilter = g.getAttribute("data-hb-apalgo"); dview("appt"); }
  });
  function apPoll() { if (!DRPAGE || SECP || document.hidden || !srvOn() || !isDr()) return; api({ a: "apList", t: tokGet() }).then(function (j) { if (j && j.ok) { apItems = j.items || []; apToday = j.today || apToday || isoNow(); setTabCount("appt", apCountAll()); apRemind(); } }); }
  setInterval(apPoll, 60000); setTimeout(apPoll, 3000); document.addEventListener("visibilitychange", function () { if (!document.hidden) apPoll(); });
  function apFutureCount() { var td = apToday || isoNow(); return apItems.filter(function (r) { return r.status === "booked" && r.date > td && !isQueue(r); }).length; }
  function apCountAll() { var td = apToday || isoNow(); return apItems.filter(function (r) { return r.status === "booked" && r.date >= td && !isQueue(r) && !(r.date === td && cameOn(r)); }).length; }
  function setTabCount(v, n) { tabCnt[v] = n; grpBadges(); var b = q('[data-hb-dtab="' + v + '"]'); if (!b) return; if (!tabBase[v]) tabBase[v] = b.textContent;
    if (v === "appt") { b.innerHTML = esc(tabBase[v]) + (n ? ' <span class="hb-apdot">' + toolFa(n) + "</span>" : ""); b.classList.remove("has-new"); return; } b.textContent = tabBase[v] + (n ? " (" + toolFa(n) + ")" : ""); b.classList.toggle("has-new", n > 0); }
  function tabCounts() {
    if (!(isDr() && srvOn())) return;
    api({ a: "petReqList", t: tokGet() }).then(function (j) { if (j.ok) { rqItems = j.items; setTabCount("req", rqItems.filter(function (r) { return r.status === "new"; }).length); } });
    api({ a: "adoptAdmin", t: tokGet() }).then(function (j) { if (j.ok) { adItems = j.items; setTabCount("adopt", adItems.filter(function (r) { return r.status === "pending"; }).length); } });
  }
  // ---- درخواست‌های شناسنامه (دکتر) ----
  var rqItems = [];
  function rqLoad() {
    var box = q("[data-hb-rqlist]"); box.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    api({ a: "petReqList", t: tokGet() }).then(function (j) { if (!j.ok) { box.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } rqItems = j.items; rqRender(); });
  }
  function rqRender() {
    var b = q('[data-seg="hb-rqf"] .on'), f = b ? b.getAttribute("data-v") : "new", box = q("[data-hb-rqlist]");
    setTabCount("req", rqItems.filter(function (r) { return r.status === "new"; }).length);
    var list = rqItems.filter(function (r) { return f === "closed" ? r.status !== "new" : r.status === "new"; });
    box.innerHTML = list.length ? list.map(function (r) {
      var btns = r.status === "new" ? '<button type="button" class="btn small primary" data-hb-rqissue data-id="' + esc(r.id) + '">✅ صدور شناسنامه</button><button type="button" class="btn small hb-danger" data-hb-rqact="rejected" data-id="' + esc(r.id) + '">رد</button>'
        : '<button type="button" class="btn small" data-hb-rqact="new" data-id="' + esc(r.id) + '">بازگرداندن به جدید</button>';
      return '<article class="hb-adc"><div class="hb-adh"><b>' + esc(r.name) + "</b><span>" + esc(r.species) + " · سرپرست: " + esc(r.owner) + '</span><em class="ad-' + (r.status === "new" ? "pending" : r.status === "done" ? "done" : "rejected") + '">' + (r.status === "new" ? "جدید" : r.status === "done" ? "صادر شد" : "ردشده") + "</em></div>"
        + (r.birth ? "<p>تولد: " + esc(r.birth) + "</p>" : "") + (r.note ? "<p>توضیح: " + esc(r.note) + "</p>" : "")
        + '<p>📞 <a href="tel:' + esc(r.contact) + '" dir="ltr">' + esc(r.contact) + '</a> · کد <bdi dir="ltr">' + esc(r.id) + "</bdi>" + (r.code ? ' · شناسنامه <bdi dir="ltr">' + esc(r.code) + "</bdi>" : "") + "</p>"
        + '<div class="hb-adb">' + btns + '<button type="button" class="btn small ghost hb-danger" data-hb-rqact="deleted" data-id="' + esc(r.id) + '">🗑 حذف</button></div></article>';
    }).join("") : '<p class="hb-qmsg">موردی نیست.</p>';
  }
  root.addEventListener("click", function (e) {
    var t = e.target, b2;
    if (t.closest && t.closest('[data-seg="hb-rqf"] button')) { setTimeout(rqRender, 0); return; }
    if ((b2 = t.closest && t.closest("[data-hb-rqact]"))) {
      var st = b2.getAttribute("data-hb-rqact"), id = b2.getAttribute("data-id");
      if (st === "deleted" && !confirm("این درخواست حذف شود؟")) return;
      b2.disabled = true; api({ a: "petReqSet", t: tokGet(), id: id, status: st }).then(function (j) { if (!j.ok) { b2.disabled = false; return alert(errMsg(j.err)); } rqLoad(); });
      return;
    }
    if ((b2 = t.closest && t.closest("[data-hb-rqissue]"))) {
      var rid = b2.getAttribute("data-id"), it = rqItems.filter(function (x) { return x.id === rid; })[0]; if (!it) return;
      dview("new"); petForm(null); pendingReq = rid;
      q("#hb-pn").value = it.name; q("#hb-po").value = it.owner;
      var sb = q('[data-seg="hbsp"] [data-v="' + it.species + '"]'); if (sb) sb.click();
      toast("اطلاعات درخواست وارد شد؛ تاریخ تولد و رضایت را کامل کنید");
      var pf = q("[data-hb-petform]"); if (pf && pf.scrollIntoView) pf.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // ---- بیماران من (دفتر مراجعات دکتر) ----
  var PT_REASONS = ["معاینهٔ عمومی / چکاپ", "واکسیناسیون", "ضدانگل (کرم‌کشی، کک و کنه)", "ویزیت بیماری", "مشکل گوارشی (استفراغ، اسهال)", "مشکل پوست و مو", "مشکل چشم و گوش", "مشکل دهان و دندان", "لنگش، شکستگی یا تصادف", "آزمایش یا تصویربرداری", "عقیم‌سازی", "جراحی", "پیگیری درمان", "مشاوره (تغذیه، رفتار)"];
  var ptPre = null, ptFromAp = "", ptItems = [], ptLoaded = false, ptMode = "list", ptCur = "", ptEditV = null, PTJ = {}, ptPending = "";
  function isoNow() { var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
  function isoPlus(iso, n) { var d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function faDigits(s) { return String(s || "").replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); }).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); }
  function ptBox() { return q("[data-hb-ptbox]"); }
  function ptF(n) { return ptBox().querySelector('[data-pt="' + n + '"]'); }
  function ptGroup(k) { return ptItems.filter(function (r) { return r.pkey === k; }).sort(function (a, b) { var x = (a.date || "") + " " + (a.created || ""), y = (b.date || "") + " " + (b.created || ""); return x < y ? 1 : x > y ? -1 : 0; }); }   // جدید به قدیم (تاریخ و ساعت ثبت)
  function ptGroups() { var map = {}, order = []; ptItems.forEach(function (r) { if (!map[r.pkey]) { map[r.pkey] = []; order.push(r.pkey); } map[r.pkey].push(r); }); return order.map(function (k) { return map[k]; }); }
  function ptLoad() {
    if (ptBox() && ptMode === "list" && !ptLoaded) ptBox().innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    var pc = !ptLoaded ? cGet("pat") : null; if (pc && pc.items) { ptItems = pc.items; ptLoaded = true; if (ptMode === "list") ptShow(); }
    api({ a: "patList", t: tokGet() }).then(function (j) { if (!j.ok) { if (pc) { offlineNote(j); return; } ptBox().innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } if (pc && JSON.stringify(pc.items) === JSON.stringify(j.items || [])) return; cPut("pat", { items: j.items || [] }); ptItems = j.items || []; ptLoaded = true; if (ptPending) { ptCur = ptPending; ptPending = ""; if (ptGroup(ptCur).length) { ptMode = "file"; ptEditV = null; } } if (ptMode === "new") return; ptShow(); });
  }
  function ptEnter() { ptMode = "list"; ptEditV = null; if (ptLoaded) ptShow(); else ptLoad(); }
  var FU_REASONS = ["ویزیت مجدد"].concat(PT_REASONS);
  function reasonSel(attr, list, ph) { return '<select data-' + attr + '="r">' + list.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + "</option>"; }).join("") + '<option value="__other">سایر (خودم می‌نویسم)…</option></select><input data-' + attr + '="rx" type="text" maxlength="150" placeholder="' + ph + '" hidden>'; }
  var VDATE = '<p class="hb-vdl"><a href="#" data-hb-vdshow>📅 تاریخ مراجعه: امروز · تغییر تاریخ</a></p><div class="fld" data-hb-vdate hidden><label>تاریخ مراجعه</label><div class="jd" data-pjd="d"></div></div>';
  function ptVisitFields(v) {
    if (SECP) return VDATE + '<div class="fld"><label>دلیل مراجعه <small>(کوتاه)</small></label><input data-pt="reasonx" type="text" maxlength="150" placeholder="مثلاً: واکسن، ویزیت، آزمایش"></div>';
    return VDATE
      + '<div class="fld"><label>دلیل مراجعه</label><select data-pt="reason"><option value="">— علت تخصصی مراجعه را انتخاب کنید —</option>' + PT_REASONS.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + "</option>"; }).join("") + '<option value="__other">سایر (خودم می‌نویسم)…</option></select><input data-pt="reasonx" type="text" maxlength="150" placeholder="دلیل مراجعه را بنویسید" hidden></div>'
      + '<div class="fld"><label>🔍 یافته‌ها <small>(مشاهدات بالینی، معاینه، علائم)</small></label><textarea data-pt="find" rows="3" maxlength="450"></textarea></div>'
      + '<div class="fld"><label>🩺 تشخیص</label><textarea data-pt="note" rows="2" maxlength="350"></textarea></div>'
      + '<div class="fld"><label>💊 درمان</label><textarea data-pt="treat" rows="3" maxlength="450"></textarea></div>'
      + '<details class="hb-ptmore" data-hb-ptmore><summary>📅 مراجعهٔ بعدی (پیامک یادآور خودکار)</summary><div class="fld"><label>چه روزی بیاید؟ <small>(اختیاری)</small></label><div class="jd" data-pjd="f"></div></div>'
      + '<div class="fld"><label>به چه دلیل؟</label><select data-pt="fureason">' + FU_REASONS.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + "</option>"; }).join("") + '<option value="__other">سایر (خودم می‌نویسم)…</option></select><input data-pt="fureasonx" type="text" maxlength="150" placeholder="دلیل مراجعهٔ بعدی" hidden></div></details>';
  }
  // یادداشت دکتر در یک ستون ذخیره می‌شود: «یافته‌ها: …» و «تشخیص و درمان: …»
  var NF = "یافته‌ها: ", ND = "تشخیص: ", NT = "درمان: ", NDO = "تشخیص و درمان: ";
  var NC = "شکایت پذیرش: ";
  function noteJoin(f, d, c, t) {
    f = String(f || "").trim(); d = String(d || "").trim(); c = String(c || "").trim(); t = String(t || "").trim(); if (!f && !d && !t) return "";
    return [c ? NC + c : "", f ? NF + f : "", d ? ND + d : "", t ? NT + t : ""].filter(Boolean).join("\n");
  }
  function noteSplit(n) {
    n = String(n || ""); var o = { c: "", f: "", d: "", t: "" }, MK = [[NC, "c"], [NF, "f"], [NDO, "d"], [ND, "d"], [NT, "t"]], cur = "", any = false;
    n.split("\n").forEach(function (line) {
      var hit = MK.filter(function (m) { return line.indexOf(m[0]) === 0; })[0];
      if (hit) { cur = hit[1]; any = true; o[cur] += (o[cur] ? "\n" : "") + line.slice(hit[0].length); } else if (cur) o[cur] += "\n" + line; else o.d += (o.d ? "\n" : "") + line;
    });
    ["c", "f", "d", "t"].forEach(function (k) { o[k] = o[k].trim(); });
    if (!any) { o.d = n.trim(); }
    return o;
  }
  function hasClin(n) { var o = noteSplit(n); return !!(o.f || o.d || o.t); }
  function ptSetReason(r) { var sel = ptF("reason"), rx = ptF("reasonx"); if (!sel) { if (rx) rx.value = r || ""; return; } if (r && PT_REASONS.indexOf(r) < 0) { sel.value = "__other"; rx.value = r; rx.hidden = false; } else sel.value = r || ""; }
  function ptInitVisit(v) { if (!q("[data-hb-ptvform]") && !q(".hb-ptvform")) return;
    var box = ptBox(); PTJ.d = initJd(box.querySelector('[data-pjd="d"]'), { minY: -10, maxY: 0 }); PTJ.d.set(v && v.date || isoNow()); if (v && v.date && v.date !== isoNow()) { box.querySelector("[data-hb-vdate]").hidden = false; box.querySelector(".hb-vdl").hidden = true; }
    ptSetReason(v && v.reason || "");
    if (SECP) return;
    PTJ.f = initJd(box.querySelector('[data-pjd="f"]'), { optional: true, minY: -1, maxY: 2 }); PTJ.f.set(v && v.follow || ""); var mo = box.querySelector("[data-hb-ptmore]"); if (mo && v && v.follow) mo.open = true;
    var np = noteSplit(v && v.note || ""); ptF("find").value = np.f; ptF("note").value = np.d; ptF("treat").value = np.t;
    var sel = ptF("reason"), rx = ptF("reasonx"), fs = ptF("fureason"), fx = ptF("fureasonx");
    sel.addEventListener("change", function () { rx.hidden = sel.value !== "__other"; if (!rx.hidden) rx.focus(); });
    fs.addEventListener("change", function () { fx.hidden = fs.value !== "__other"; if (!fx.hidden) fx.focus(); });
  }
  // با عوض‌کردن تب (فاکتورها/سوابق/عملیات) پروندهٔ نیمه‌پر مراجعه و جای اسکرول حفظ شود
  function ptVTitle() {
    var vf = q(".hb-ptvform"), vt = q("[data-hb-ptvt]"); if (!vf || !vt || ptEditV || SECP) return; var coll = vf.classList.contains("hb-coll"), v = visitedToday(ptCur);
    var draft = coll && ["find", "note", "treat"].some(function (k) { var e = ptF(k); return e && e.value.trim(); }) ? " · پیش‌نویس دارد" : "";
    vt.innerHTML = (coll ? (v ? "✅ امروز ویزیت شده · ثبت مراجعهٔ دیگر" : "📝 ثبت مراجعهٔ امروز") + draft : "پروندهٔ بیمار · مراجعهٔ امروز") + ' <span class="hb-arw">' + (coll ? "▾" : "▴") + "</span>";
  }
  function ptVSnap() {
    if (SECP || !ptF("reason")) return null; var mo = q("[data-hb-ptmore]");
    return { y: window.pageYOffset, d: PTJ.d ? PTJ.d.get() : "", r: ptF("reason").value, rx: ptF("reasonx").value, f: ptF("find").value, n: ptF("note").value, t: ptF("treat").value, fol: PTJ.f ? PTJ.f.get() : "", fr: ptF("fureason").value, frx: ptF("fureasonx").value, open: !!(mo && mo.open), ed: ptEditV };
  }
  function ptVRestore(s0) {
    if (!s0 || s0.ed !== ptEditV || !ptF("reason")) return;
    try {
      if (PTJ.d && s0.d) PTJ.d.set(s0.d); ptF("reason").value = s0.r; ptF("reasonx").value = s0.rx; ptF("reasonx").hidden = s0.r !== "__other";
      ptF("find").value = s0.f; ptF("note").value = s0.n; ptF("treat").value = s0.t; if (PTJ.f) PTJ.f.set(s0.fol || ""); ptF("fureason").value = s0.fr; ptF("fureasonx").value = s0.frx; ptF("fureasonx").hidden = s0.fr !== "__other";
      var mo = q("[data-hb-ptmore]"); if (mo) mo.open = s0.open || !!s0.fol; window.scrollTo(0, s0.y);
    } catch (e) {}
  }
  function ptVisitVals() {
    if (SECP) return { date: PTJ.d.get(), reason: ptF("reasonx").value.trim(), note: "", follow: "", fu: "" };
    var sel = ptF("reason"), fs = ptF("fureason");
    var compl = ptEditV ? noteSplit(ptEditV.note).c : ""; if (!compl && (!ptEditV || ptEditV === emptyTodayVisit(ptCur)) && !visitedToday(ptCur)) { var tv = emptyTodayVisit(ptCur); compl = tv ? tv.reason : qReasonFor(ptCur); }
    return { date: PTJ.d.get(), reason: sel.value === "__other" ? ptF("reasonx").value.trim() : sel.value, note: noteJoin(ptF("find").value, ptF("note").value, compl, ptF("treat").value), follow: PTJ.f.get(), fu: fs.value === "__other" ? ptF("fureasonx").value.trim() : fs.value };
  }
  // مراجعهٔ بعدی دکتر = یک نوبت با پیامک یادآور
  function ptFollowAppt(g, pkey, vv) {
    if (!vv.follow) return;
    api({ a: "apSave", t: tokGet(), id: "", v: { date: vv.follow, time: "", name: g.name, species: g.species, owner: g.owner, phone: g.phone, reason: vv.fu || "ویزیت مجدد", note: "مراجعهٔ بعدی (تعیین‌شده توسط دکتر)", pkey: pkey, rem: g.phone ? 1 : 0 } }).then(function (j) { if (j.ok) { apItems.push(j.item); toast("📅 مراجعهٔ بعدی ثبت شد · " + wdOf(vv.follow) + " " + jLabel(vv.follow) + (g.phone ? " · پیامک یادآور می‌رود" : " · (بدون شماره، پیامکی نمی‌رود)"), 6000); } else toast("⚠️ مراجعهٔ بعدی ثبت نشد: " + errMsg(j.err), 7000); });
  }
  function ptSpecies(sel) { return '<div class="seg" data-seg="hb-ptsp">' + ["سگ", "گربه", "پرنده", "دیگر"].map(function (x) { return '<button type="button"' + (x === sel ? ' class="on"' : "") + ' data-v="' + x + '">' + x + "</button>"; }).join("") + "</div>"; }
  // نژاد: لیست کشویی بر اساس گونه + «سایر» برای نوشتن دستی
  var BR_MIX = "مخلوط / نامشخص";
  function breedFld(attr, val) { return '<div class="fld"><select data-hb-brsel="' + attr + '" aria-label="نژاد"></select><input data-' + attr + '="breed" type="text" maxlength="40" placeholder="نژاد را بنویسید" aria-label="نژاد" value="' + esc(val || "") + '" hidden></div>'; }
  function brFill(box, attr) {
    if (!box) return; var sel = box.querySelector('[data-hb-brsel="' + attr + '"]'), inp = box.querySelector('[data-' + attr + '="breed"]'); if (!sel || !inp) return;
    var sp = segVal("hb-ptsp") || "سگ", list = (BR[sp] || []).map(function (x) { return x[0]; }).slice().sort(function (a, b) { return a.localeCompare(b, "fa"); }), v = inp.value.trim();
    if (!list.length) { sel.hidden = true; inp.hidden = false; return; }
    var inList = !v || v === BR_MIX || list.indexOf(v) > -1; sel.hidden = false;
    sel.innerHTML = '<option value="">نژاد (اختیاری)</option>' + list.map(function (n) { return '<option value="' + esc(n) + '"' + (n === v ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + '<option value="' + BR_MIX + '"' + (v === BR_MIX ? " selected" : "") + ">" + BR_MIX + '</option><option value="__other"' + (!inList ? " selected" : "") + ">سایر (خودم می‌نویسم)…</option>";
    inp.hidden = inList;
  }
  function brAll() { brFill(apBox(), "ap"); brFill(ptBox(), "pt"); }
  document.addEventListener("change", function (e) {
    var sel = e.target, attr = sel && sel.getAttribute && sel.getAttribute("data-hb-brsel"); if (!attr) return;
    var inp = sel.parentNode.querySelector('[data-' + attr + '="breed"]'); if (!inp) return;
    if (sel.value === "__other") { inp.hidden = false; inp.value = ""; inp.focus(); } else { inp.hidden = true; inp.value = sel.value; }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest('[data-seg="hb-ptsp"] button'); if (!b) return;
    setTimeout(function () { [["ap", apBox()], ["pt", ptBox()]].forEach(function (x) { var inp = x[1] && x[1].querySelector('[data-' + x[0] + '="breed"]'); if (inp && x[1].querySelector('[data-hb-brsel="' + x[0] + '"]')) { inp.value = ""; brFill(x[1], x[0]); } }); }, 0);
  });
  function box0() { return ptBox().querySelectorAll("[data-hb-ptsavenew]"); }
  function ptReasonSel() {
    return '<select data-pt="reason" aria-label="دلیل مراجعه"><option value="">دلیل مراجعه</option>' + (SECP ? CP : AP_REASONS).map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + "</option>"; }).join("") + '<option value="__other">سایر (قابل نوشتن)…</option></select><input data-pt="reasonx" type="text" maxlength="150" placeholder="دلیل را بنویسید" hidden>';
  }
  function ptNewVals() { var sl = ptF("reason"); return { date: isoNow(), reason: sl.value === "__other" ? ptF("reasonx").value.trim() : sl.value, note: "", follow: "", fu: "" }; }
  var NM_F = "نیلوفر سارا مریم زهرا فاطمه نرگس شیما مهسا سمانه الهام ندا لیلا سحر پریسا پریا مینا سپیده آتنا آیدا ترانه هانیه یاسمن یاسمین نازنین نسترن نگار نگین شبنم شقایق شادی شیرین مهشید مرجان رویا رها ریحانه زینب معصومه الناز الهه بهار بهناز پرستو پروین فرزانه فریبا فرشته کتایون گلناز گلنوش گیتا ماهرخ مژگان مهناز مهدیس مبینا مائده ملیکا مهتاب نازی نسیم نجمه نفیسه هستی هدیه هلیا هما یلدا ژاله ژیلا سوگند سودابه سمیرا ستاره سیمین صبا صدف ساناز سهیلا سوسن شهرزاد شهلا شکوفه طاهره عاطفه عسل عطیه غزل فرناز فروغ کیمیا کوثر لادن لاله مارال مانیا محبوبه مرضیه منیره منا مهری میترا ناهید نرجس نیکی نیلا وحیده ویدا پگاه پانته‌آ آوا آزاده آرزو اکرم افسانه افسر اعظم اشرف بتول بنفشه پوران پونه تینا ثمین جمیله حانیه حدیث حلیمه خدیجه دنیا دلارام راضیه رقیه رعنا زیبا ساره سولماز سیما شراره شهین فاطیما فاطمه‌زهرا فریده لیدا مستانه ملیحه مهین نازیلا نغمه نیکا نسرین نوشین هاجر هانیه هلن هنگامه".split(/\s+/),
      NM_M = "علی محمد حسین حسن رضا مهدی امیر امیرحسین امیررضا محمدرضا محمدحسین مجید حمید سعید فرهاد بهرام بهزاد کامران کیوان آرش آرمان آریا پارسا پویا پوریا پژمان سینا سامان سجاد سروش شهرام شاهین صادق صالح طاها عباس عبدالله عرفان علیرضا فرزاد فرشید فریدون قاسم کاوه کریم کوروش مازیار مسعود مصطفی منصور مهران مهرداد میلاد ناصر نیما نوید هادی هاشم همایون وحید یاسر یاشار یوسف یونس ابراهیم احسان احمد اسماعیل اکبر امین ایمان بابک بهروز بیژن پیمان تورج جواد جمشید جلال حامد حبیب حمیدرضا خسرو داود دانیال رامین رحیم رسول روزبه سهراب سیاوش سیامک سلمان شایان شهروز فرامرز فربد کسری کمال محسن محمود مرتضی مهیار موسی نادر نصرالله هومن هوشنگ آقا‌جان اصغر اکبر جعفر جمال حسام حیدر خلیل رحمان رستم سبحان سعدی سلیم شعیب صمد صفر طالب ظفر عادل عارف عبدالرضا عزیز علی‌اکبر علی‌رضا غلامرضا فتح‌الله فرید فضل‌الله قدرت کرم لطفعلی ماهان مهرشاد مهراد نعمت هرمز هژیر".split(/\s+/);
  function guessTitle(owner) {
    var t = String(owner || "").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u200f]/g, " ").trim().replace(/^(خانم|آقای|آقا|دکتر|مهندس|سرکار|جناب)\s+/, "");
    if (!t) return ""; var w = t.split(/\s+/), one = w[0], two = w.length > 1 ? w[0] + w[1] : "";
    if (two && (NM_M.indexOf(two) > -1)) return "آقا"; if (two && (NM_F.indexOf(two) > -1)) return "خانم";
    if (NM_F.indexOf(one) > -1 && NM_M.indexOf(one) < 0) return "خانم"; if (NM_M.indexOf(one) > -1 && NM_F.indexOf(one) < 0) return "آقا"; return "";
  }
  function ptApplyGuess(force) {
    var sg = q('[data-seg="hb-ptot"]'), ow = ptF("owner"); if (!sg || !ow) return; if (sg.getAttribute("data-manual") && !force) return;
    var g = guessTitle(ow.value); [].forEach.call(sg.children, function (b) { b.classList.toggle("on", !!g && b.getAttribute("data-v") === g); });
  }
  function ptIdFields(r, lk) {
    var bx = lk ? '<div class="hb-lkres"></div>' : "";
    return '<div class="fld"><div class="hb-ownf"><input data-pt="owner"' + (lk ? ' data-hb-lk="pt" autocomplete="off"' : "") + ' type="text" maxlength="40" placeholder="👤 نام سرپرست' + (lk ? " (جستجو در سوابق)" : "") + '" value="' + esc(r && r.owner || "") + '">' + segOpts("hb-ptot", ["خانم", "آقا"], r && r.otitle) + "</div>" + bx + "</div>"
      + '<div class="fld"><input data-pt="name"' + (lk ? ' data-hb-lk="pt" autocomplete="off"' : "") + ' type="text" maxlength="40" placeholder="' + (lk ? "🔎 نام پت (جستجو در سوابق)" : "نام پت") + '" value="' + esc(r && r.name || "") + '">' + bx + "</div>"
      + '<div class="fld"><input data-pt="phone"' + (lk ? ' data-hb-lk="pt"' : "") + ' type="tel" inputmode="tel" dir="ltr" maxlength="16" placeholder="📞 شمارهٔ تماس (۰۹۱۲…)" autocomplete="off" value="' + esc(r && r.phone || "") + '">' + bx + "</div>"
      + '<div class="fld">' + ptSpecies(r && r.species) + "</div>"
      + breedFld("pt", r && r.breed)
      + '<div class="fld hb-sxrow">' + segOpts("hb-ptsex", ["نر", "ماده"], r && r.sex) + '<label class="hb-neut"><input type="checkbox" data-pt="neut"' + (r && r.neut === "عقیم" ? " checked" : "") + '> عقیم</label></div>'
      + '<div class="fld hb-agerow"><span class="hb-lbl">🎂 سن پت:</span><label class="hb-agebox"><input type="text" inputmode="numeric" dir="ltr" data-pt="agem" placeholder="۰" maxlength="2"><span>ماه</span></label><label class="hb-agebox"><input type="text" inputmode="numeric" dir="ltr" data-pt="agey" placeholder="۰" maxlength="2"><span>سال</span></label></div>'
      + '<details class="hb-bdet"><summary>📅 تاریخ تولد را می‌دانم</summary><div class="hb-bdsel"><select data-pbm aria-label="ماه تولد"></select><select data-pby aria-label="سال تولد"></select></div></details>';
  }
  function segOpts(n, l, sel) { return '<div class="seg" data-seg="' + n + '">' + l.map(function (x) { return '<button type="button"' + (x === sel ? ' class="on"' : "") + ' data-v="' + x + '">' + x + "</button>"; }).join("") + "</div>"; }
  function ptIdInit(r) {
    var bx = ptBox(), det = bx.querySelector(".hb-bdet"); if (!det) return; var sy0 = bx.querySelector("[data-pby]"), sm0 = bx.querySelector("[data-pbm]"), cy = jToday()[0], origB = (r && r.birth) || "", oj = origB ? g2j(origB) : null, hy = '<option value="">سال</option>', hm = '<option value="">ماه</option>';
    for (var yy0 = cy; yy0 >= cy - 30; yy0--) hy += '<option value="' + yy0 + '">' + toolFa(yy0) + "</option>"; for (var mm0 = 1; mm0 <= 12; mm0++) hm += '<option value="' + mm0 + '">' + MON[mm0 - 1] + "</option>"; sy0.innerHTML = hy; sm0.innerHTML = hm;
    PTJ.pb = {
      get: function () { if (!sy0.value || !sm0.value) return ""; var y = +sy0.value, m = +sm0.value, d = (oj && oj[0] === y && oj[1] === m) ? oj[2] : 1; return j2g(y, m, d); },
      set: function (b) { if (!b) { sy0.value = ""; sm0.value = ""; return; } var j = g2j(b); sy0.value = j[0]; sm0.value = j[1]; },
      on: function (fn) { sy0.addEventListener("change", fn); sm0.addEventListener("change", fn); }
    }; PTJ.pb.set(origB); if (origB) det.open = false;
    var ay = bx.querySelector('[data-pt="agey"]'), am = bx.querySelector('[data-pt="agem"]');
    function fromBirth() { var b = PTJ.pb.get(), t = jToday(); if (!b) return; var a = g2j(b), m = (t[0] - a[0]) * 12 + (t[1] - a[1]) - (t[2] < a[2] ? 1 : 0); if (m < 0) m = 0; ay.value = Math.floor(m / 12) || ""; am.value = m % 12 || ""; }
    function fromAge() { var y = parseInt(faDigits(ay.value), 10) || 0, m = parseInt(faDigits(am.value), 10) || 0; if (!y && !m) { PTJ.pb.set(""); return; } var t = jToday(), tot = t[0] * 12 + (t[1] - 1) - (y * 12 + m), yy = Math.floor(tot / 12), mm = tot % 12 + 1; PTJ.pb.set(j2g(yy, mm, Math.min(t[2], jLen(yy, mm)))); }
    PTJ.pb.on(fromBirth); ay.addEventListener("input", fromAge); am.addEventListener("input", fromAge); fromBirth();
    [].forEach.call(bx.querySelectorAll('[data-seg="hb-ptsex"],[data-seg="hb-ptot"]'), function (sg) { sg.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var was = b.classList.contains("on"); [].forEach.call(sg.children, function (x) { x.classList.remove("on"); }); if (!was) b.classList.add("on"); if (sg.getAttribute("data-seg") === "hb-ptot") sg.setAttribute("data-manual", "1"); }); });
    var otg = bx.querySelector('[data-seg="hb-ptot"]'), own = bx.querySelector('[data-pt="owner"]');
    if (otg && own) { if (r && r.otitle) otg.setAttribute("data-manual", "1"); else ptApplyGuess(false); own.addEventListener("input", function () { ptApplyGuess(false); }); }
  }
  function ptAge(iso) { if (!iso) return ""; var a = g2j(iso), t = jToday(), m = (t[0] - a[0]) * 12 + (t[1] - a[1]) - (t[2] < a[2] ? 1 : 0); if (m < 0) return ""; var y = Math.floor(m / 12), mm = m % 12; return y ? toolFa(y) + " سال" + (mm ? " و " + toolFa(mm) + " ماه" : "") : (mm ? toolFa(mm) + " ماه" : "کمتر از ۱ ماه"); }
  function ptEff(g) { var o = {}; ["birth", "sex", "neut", "otitle"].forEach(function (k) { var h = g.filter(function (x) { return x[k]; })[0]; o[k] = h ? h[k] : ""; }); return o; }
  var invLoaded = false;
  function visInv(v) {
    var l = invItems.filter(function (x) { return x.vid === v.id && x.status !== "void"; }); if (!l.length) return "";
    var o = ""; l.forEach(function (inv) { (inv.items || []).forEach(function (x) { if (x.rep || needsRep(x.name)) o += '<div class="hb-ptvx">' + (/ضد ?انگل/.test(x.name) ? "🪱 " : "💉 ") + "<b>" + esc(x.name) + "</b>" + (x.rep ? " · تکرار: " + esc(repLabel(x.rep)) : "") + "</div>"; }); });
    return o ? '<div class="hb-ptvi">' + o + "</div>" : "";
  }
  function qReasonFor(pk) { var td = isoNow(), q0 = allQ().filter(function (x) { return x.pkey === pk && x.date === td && x.qnote; })[0]; return q0 ? q0.qnote : ""; }
  function emptyTodayVisit(pk) { var td = isoNow(); return ptGroup(pk).filter(function (x) { return x.date === td && !hasClin(x.note); })[0] || null; }
  function todayReason(e) {
    if (!e) return ""; var r = ""; if (e.pkey) { var tv = emptyTodayVisit(e.pkey); if (tv && tv.reason) r = tv.reason; }
    if (!r && e.ap && e.ap.reason && e.ap.reason !== "در انتظار ویزیت") r = e.ap.reason; if (!r && e.q && e.q.qnote) r = e.q.qnote; return r;
  }
  var ptFilt = "last", ptAlpha = false, ptLim = 20, ptVOpen = false, ptActOpen = false, ptTab = "med", ptInvOk = {}, ptBackView = "", billRet = "today";
  function ptInvLoad(pk) {
    ptInvOk[pk] = 1;
    api({ a: "invList", t: tokGet(), pkey: pk }).then(function (j) {
      if (!j || !j.ok) { ptInvOk[pk] = 0; return; }
      var ids = {}, l = j.items || []; l.forEach(function (x) { ids[x.id] = 1; });
      invItems = invItems.filter(function (x) { return !ids[x.id]; }).concat(l); ptInvOk[pk] = 2; invLoaded = true;
      var bx = ptBox(), ae = document.activeElement;
      if (ptMode === "file" && ptCur === pk && bx && !(ptTab !== "inv" && ae && bx.contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))) ptShow();
    });
  }
  var INV_ST = { paid: ["پرداخت‌شده", "paid"], pending: ["در انتظار پرداخت", "pend"], partial: ["نیمه‌پرداخت", "part"], free: ["تخفیف کامل", "free"] };
  function ptInvHtml(pk, g) {
    var l = invItems.map(function (x, i) { return { x: x, i: i }; }).filter(function (o) { return o.x.pkey === pk && o.x.status !== "void"; });
    l.sort(function (a, b) { return a.x.date < b.x.date ? 1 : a.x.date > b.x.date ? -1 : a.i - b.i; });
    var out = ptInvOk[pk] === 2 ? "" : '<p class="hb-qmsg">در حال بارگذاری فاکتورها…</p>', last = "";
    var smT = l.reduce(function (t, o) { return t + (o.x.total || 0); }, 0), dbtT = l.reduce(function (t, o) { return t + ((o.x.status === "pending" || o.x.status === "partial") ? o.x.total - o.x.paid : 0); }, 0);
    if (l.length) out += '<div class="hb-invsum"><div><span>جمع هزینه‌ها</span><b>' + money(smT) + "</b></div><div><span>تعداد فاکتور</span><b>" + toolFa(l.length) + "</b></div>" + (dbtT ? '<div class="hb-invdebt"><span>بدهی (در انتظار پرداخت)</span><b>' + money(dbtT) + "</b></div>" : "") + "</div>";
    l.forEach(function (o) {
      var v = o.x, st = INV_ST[v.status] || [v.status, "pend"];
      if (v.date !== last) { last = v.date; out += '<h5 class="hb-invdg">' + esc(wdOf(v.date)) + " " + esc(fd(v.date)) + "</h5>"; }
      out += '<button type="button" class="hb-invc" data-hb-invfile="' + esc(v.id) + '"><span class="hb-invc1"><b>' + esc(v.id) + '</b><em class="hb-st st-' + st[1] + '">' + st[0] + (v.status === "partial" ? " · مانده " + money(v.total - v.paid) : "") + '</em></span><span class="hb-invc2">' + esc((v.items || []).slice(0, 3).map(function (z) { return z.name; }).join("، ") + ((v.items || []).length > 3 ? " …" : "")) + '</span><span class="hb-invc3">' + money(v.total) + "</span></button>";
    });
    if (!l.length && ptInvOk[pk] === 2) out += '<p class="hb-qmsg">هنوز فاکتوری برای این پرونده ثبت نشده است.</p>';
    if (!SECP && ptInvOk[pk] === 2) {
      var nb = g.filter(function (v) { return !invItems.some(function (x) { return x.vid === v.id && x.status !== "void"; }); });
      if (nb.length) out += '<h5 class="hb-invdg">⚠️ ویزیت‌های بدون فاکتور</h5>' + nb.map(function (v) { return '<div class="hb-invnb"><span>' + esc(fd(v.date)) + (v.reason ? " · " + esc(v.reason) : "") + '</span><button type="button" class="btn small primary" data-hb-ptbill="' + esc(v.id) + '">💳 صدور و ارسال به پذیرش</button></div>'; }).join("") + '<p class="hb-mut hb-nbnote">با «صدور و ارسال به پذیرش» فاکتور ساخته می‌شود و برای دریافت وجه به میز پذیرش می‌رود.</p>';
    }
    return out;
  }
  function ptOpsHtml(r) {
    return '<div class="hb-adb hb-ptacts"><button type="button" class="btn small ghost" data-hb-ptidedit>✏️ ویرایش اطلاعات</button>' + (SECP ? "" : '<button type="button" class="btn small ghost" data-hb-ptbook>🪪 صدور شناسنامه</button>') + '<button type="button" class="btn small ghost" data-hb-ptappt>🗓 ثبت نوبت</button><button type="button" class="btn small ghost hb-newpetb" data-hb-ptnewpet>🐾 پت جدید</button></div><div class="hb-ptidf" data-hb-ptidf hidden>' + ptIdFields(r) + '<p class="hb-err" data-hb-pterr hidden></p><div class="hb-btns hb-center"><button type="button" class="btn small primary" data-hb-ptidsave>ذخیرهٔ اطلاعات</button><button type="button" class="btn small ghost" data-hb-ptidcancel>انصراف</button></div></div>';
  }
  function ptFormHtml() {
    return '<div class="hb-ptform hb-ptvform"><h4 class="hb-ptsec hb-ptsec2" data-hb-ptvt>پروندهٔ بیمار · مراجعهٔ امروز</h4>' + ptVisitFields() + '<p class="hb-err" data-hb-pterr2 hidden></p><div class="hb-btns hb-center"><button type="button" class="btn small primary" data-hb-ptsavev>ثبت مراجعه</button><button type="button" class="btn small ghost" data-hb-ptvcancel hidden>انصراف از ویرایش</button></div></div>';
  }
  var ptRefItems = [], refFocusAt = 0, ptCat = "", ptCatPk = "", ptRefPk = "", ptRefAt = 0;
  function catKey(x) { return x.dept ? x.dept : "p:" + (x.toName || ""); }
  function deptInt(k) { return false; }
  function deptLinkOK(k) { var d = deptOne(k); return !!(d && d.linkOn); }   // لینک و پیامک برای صاحب پت: تصمیم با سرور (نوع بخش + تیک)
  function monthHead(iso) { var j = g2j(iso); return MON[j[1] - 1] + " " + toolFa(j[0]); }
  function ptCats() {
    var seen = {}, cats = [], merged = 0;
    ptRefItems.forEach(function (x) { var k = catKey(x); if (deptInt(x.dept)) { merged++; return; } if (!seen[k]) { seen[k] = { k: k, name: x.toName || "", icon: x.dept ? deptIcon(x.toName) : "👤", n: 0 }; cats.push(seen[k]); } seen[k].n++; });
    return (SECP ? [] : [{ k: "int", name: "داخلی", icon: "🩺", n: ptGroup(ptCur).length + merged }]).concat(cats);
  }
  function ptRefYel() {
    var sl = q("[data-hb-refyel]"); if (!sl) return; var td = sl.getAttribute("data-cd") || isoNow(), pk = sl.getAttribute("data-pk"), cm = sl.getAttribute("data-cm") || "", lb = sl.getAttribute("data-lb") || "";
    var notes = []; (ptRefPk === pk ? ptRefItems || [] : []).filter(function (x) { return (x.date === td || x.date === isoNow()) && x.note; }).sort(function (a, b) { return String(a.created || "") < String(b.created || "") ? 1 : -1; }).forEach(function (x) { if (notes.indexOf(x.note) < 0) notes.push(x.note); });
    sl.hidden = !cm && !notes.length; sl.innerHTML = (cm ? "🗣 شکایت پذیرش" + esc(lb) + ": <b>" + esc(cm) + "</b>" : "") + (notes.length ? (cm ? " &nbsp;·&nbsp; " : "") + "📝 شرح ارجاع: <b>" + notes.map(esc).join(" ، ") + "</b>" : "");
  }
  function ptRefsLoad(pk, force) {
    if (!force && ptRefPk === pk && Date.now() - ptRefAt < 15000) { ptCatRender(); ptRefYel(); return; }
    api({ a: "refList", t: tokGet(), scope: "pkey", pkey: pk }).then(function (j) {
      if (ptCur !== pk) return;
      var items = j.ok ? (j.items || []).filter(function (x) { return !x.hidden; }) : [];   // پذیرش: فقط جواب آزمایش و تصویربرداری
      if (SECP) items = items.filter(function (x) { return x.dept && deptLinkOK(x.dept); });
      ptRefItems = items; ptRefPk = pk; ptRefAt = Date.now(); ptRefYel();
      if (ptCatPk !== pk) { ptCatPk = pk; ptCat = ""; }
      if (refFocus) { var fx = items.filter(function (x) { return x.id === refFocus; })[0]; if (fx) ptCat = deptInt(fx.dept) ? "int" : catKey(fx); }
      ptCatRender();
    });
  }
  function ptCatRender() {
    var cats = ptCats(), tb = q('[data-hb-pttab="med"]');
    if (!ptCat || !cats.some(function (c) { return c.k === ptCat; })) ptCat = cats[0] ? cats[0].k : "";
    var cur = cats.filter(function (c) { return c.k === ptCat; })[0];
    if (tb) tb.textContent = "سوابق";
    var el = q("[data-hb-ptrefs]"), intBox = q("[data-hb-ptint]"); if (!el) return;
    if (!cats.length) { el.innerHTML = '<p class="hb-qmsg">هنوز جواب آزمایش یا تصویربرداری برای این پرونده نیست.</p>'; return; }
    var isInt = ptCat === "int"; if (intBox) intBox.hidden = !isInt;
    var items = ptRefItems.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.created < b.created ? 1 : -1); });
    var list = isInt ? items.filter(function (x) { return deptInt(x.dept); }) : items.filter(function (x) { return catKey(x) === ptCat; }), lastM = "";
    el.innerHTML = (isInt && list.length ? '<h4 class="hb-ptsec">💉 بخش‌های وابسته به داخلی</h4>' : "") + list.map(function (x) {
      var mh = monthHead(x.date), head = mh !== lastM ? '<h5 class="hb-invdg">' + esc(mh) + "</h5>" : ""; lastM = mh;
      return head + '<div class="hb-ptv hb-ptref' + (x.id === refFocus ? " hb-focus" : "") + '" data-hb-refcard="' + esc(x.id) + '"><div class="hb-ptvt"><b>' + esc(fd(x.date)) + "</b> · " + (isInt ? deptIcon(x.toName) + " " + esc(x.toName) + " · " : "") + esc(x.reason || "") + ' <small class="hb-mut">' + (REF_ST[x.status] || "") + "</small></div>"
        + '<p class="hb-mut hb-refby">ارجاع از ' + esc(x.fromName) + (x.note ? " · " + esc(x.note) : "") + "</p>"
        + (x.status !== "open" ? refResHtml(x.result, x.species) + '<div class="hb-rfiles" data-hb-rffiles="' + esc(x.id) + '"></div><p class="hb-mut">' + esc(x.resultBy || "") + (!SECP && x.invoice ? " · 💰 هزینه در فاکتور پذیرش" : "") + "</p>" : "")
        + (x.status !== "open" ? '<div class="hb-btns"><button type="button" class="btn small" data-hb-ptprint="' + esc(x.id) + '">🖨 چاپ</button>' + (deptLinkOK(x.dept) && can("msg_send") ? '<button type="button" class="btn ghost small" data-hb-rfshare="' + esc(x.id) + '">🔗 لینک جواب</button>' + (x.phone ? '<button type="button" class="btn ghost small" data-hb-rfsms="' + esc(x.id) + '">📩 پیامک</button>' : "") : "") + "</div>" : "") + "</div>";
    }).join("");
    list.forEach(function (x) { if (x.status !== "open") filesLoad(x.id, true); });
    var fc = refFocus && el.querySelector('[data-hb-refcard="' + refFocus + '"]'); if (Date.now() - refFocusAt > 8000) refFocus = ""; if (fc) setTimeout(function () { try { fc.scrollIntoView({ block: "center" }); } catch (e) { } }, 50);
  }
  function ptCatMenuClose() { var o = document.querySelector(".hb-catm"); if (o) o.remove(); }
  function ptCatMenu() {   // لمس «سوابق»: فهرست کشوییِ بخش‌ها
    ptCatMenuClose(); var cats = ptCats(), tb = q('[data-hb-pttab="med"]'); if (cats.length < 2 || !tb) return;
    var m = document.createElement("div"); m.className = "hb-catm";
    m.innerHTML = cats.map(function (c) { return '<button type="button" class="hb-catmi' + (c.k === ptCat ? " on" : "") + '" data-hb-ptcat="' + esc(c.k) + '"><span>' + c.icon + " " + esc(c.name) + "</span><em>" + toolFa(c.n) + "</em></button>"; }).join("");
    document.body.appendChild(m);
    var r = tb.getBoundingClientRect(), W = document.documentElement.clientWidth, w = Math.min(300, W - 20);
    m.style.width = w + "px"; m.style.top = (r.bottom + (window.pageYOffset || 0) + 4) + "px"; m.style.left = Math.max(10, Math.min(W - w - 10, r.left + r.width / 2 - w / 2)) + "px";
  }
  // چاپ یک سابقه (آزمایش، تصویربرداری، شرح بخش)
  function ptPrint(id) {
    var x = ptRefItems.filter(function (y) { return y.id === id; })[0]; if (!x) return; var g = ptGroup(ptCur), r0 = Object.assign({}, g[0] || {}, ptEff(g)), kind = x.dept && /رادیو|تصویر|سونو|گرافی/.test(x.toName || "") ? "تصویربرداری" : x.dept && deptType(x.dept) === "para" ? "آزمایش" : "بخش";
    toast("در حال آماده‌سازی چاپ…", 1800);
    api({ a: "fileList", t: tokGet(), ref: id }).then(function (fl) {
      var imgs = ((fl && fl.ok && fl.items) || []).filter(function (f) { return /^image/.test(f.mime); });
      return Promise.all(imgs.map(function (f) { return fileSrc(f); }));
    }).then(function (urls) {
      var old = document.getElementById("hb-pd"); if (old) old.remove();
      var d = document.createElement("div"); d.id = "hb-pd"; d.setAttribute("dir", "rtl");
      d.innerHTML = '<div class="pd-head"><b>مطب دکتر مساوات</b><span>نتیجهٔ ' + esc(kind) + (x.toName ? " · " + esc(x.toName) : "") + "</span></div>"
        + '<table class="pd-info"><tr><td>نام پت</td><td><b>' + esc(x.name || r0.name || "") + "</b></td><td>شمارهٔ پرونده</td><td><b>" + esc(toolFa(x.fno || r0.fno || "")) + "</b></td></tr><tr><td>گونه</td><td>" + esc(x.species || r0.species || "") + "</td><td>سرپرست</td><td>" + esc(x.owner || r0.owner || "") + "</td></tr><tr><td>تاریخ</td><td>" + esc(jLabel(x.date)) + "</td><td>درخواست از</td><td>" + esc(x.fromName || "") + "</td></tr></table>"
        + (x.reason ? "<p><b>دلیل:</b> " + esc(x.reason) + "</p>" : "") + refResHtml(x.result, x.species)
        + (urls.filter(Boolean).length ? '<div class="pd-imgs">' + urls.filter(Boolean).map(function (u) { return '<img alt="" src="' + u + '">'; }).join("") + "</div>" : "")
        + '<p class="pd-foot">ثبت‌کننده: ' + esc(x.resultBy || "") + " · تاریخ چاپ: " + esc(jLabel(isoNow())) + "</p>";
      document.body.appendChild(d); document.documentElement.classList.add("hb-printdoc");
      var done = function () { document.documentElement.classList.remove("hb-printdoc"); var e = document.getElementById("hb-pd"); if (e) e.remove(); window.removeEventListener("afterprint", done); };
      window.addEventListener("afterprint", done); setTimeout(function () { try { window.print(); } catch (e) { done(); } }, 350); setTimeout(done, 120000);
    });
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-ptcat]"))) { ptCat = b.getAttribute("data-hb-ptcat"); refFocus = ""; ptTab = "med"; ptCatMenuClose(); ptCatRender(); return; }
    if ((b = t.closest("[data-hb-ptprint]"))) { ptPrint(b.getAttribute("data-hb-ptprint")); return; }
    if (!t.closest(".hb-catm") && !t.closest('[data-hb-pttab="med"]')) ptCatMenuClose();
  });
  function ptMedHtml(g) {
    return g.map(function (v) {
        var np = noteSplit(v.note || ""); return '<div class="hb-ptv"><div class="hb-ptvh" data-hb-ptvtog="' + esc(v.id) + '" role="button"><div class="hb-ptvt"><b>' + esc(fd(v.date)) + "</b>" + (v.reason ? " · " + esc(v.reason) : "") + (v.follow ? ' <small class="hb-ptfu">پیگیری: ' + esc(fd(v.follow)) + "</small>" : "") + ' <span class="hb-arw">▾</span></div></div>' + (np.c ? '<div class="hb-ptvc">🗣 شکایت پذیرش: ' + esc(np.c) + "</div>" : "") + visInv(v)
          + '<div class="hb-ptvd" data-hb-ptvd="' + esc(v.id) + '" hidden>' + (np.f ? '<p class="hb-ptn"><b>🔍 یافته‌ها:</b> ' + esc(np.f) + "</p>" : "") + (np.d ? '<p class="hb-ptn"><b>🩺 تشخیص:</b> ' + esc(np.d) + "</p>" : "") + (np.t ? '<p class="hb-ptn"><b>💊 درمان:</b> ' + esc(np.t) + "</p>" : "") + (!np.f && !np.d && !np.t ? '<p class="hb-ptn hb-mut">یادداشتی ثبت نشده است.</p>' : "") + "</div>"
          + '</div>';
      }).join("");
  }
  function invMount(id) {
    [].forEach.call(document.querySelectorAll("[data-hb-invpanel]"), function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
    var card = q('[data-hb-invfile="' + id + '"]'); if (!card) return; card.insertAdjacentHTML("afterend", '<div data-hb-invpanel></div>'); invOpenId = id; invPanel();
  }
  function invRefresh() { if (ptBox() && root.getAttribute("data-dview") === "pt" && ptMode === "file") ptShow(); else if (todayBox()) todayRender(); }
  function ptShow() {
    var box = ptBox(); if (!box) return; syncBillMode(); if (ptMode === "bill") return;
    if (ptMode === "new") {
      box.innerHTML = '<div class="hb-ptform"><h3 class="hb-pth hb-ctr hb-ft hb-ft2">🐾 ثبت بیمار جدید</h3>' + ptIdFields(ptPre, true) + '<label class="hb-smscb"><input type="checkbox" data-hb-ptsms-cb checked> <span>📩 ارسال پیامک ثبت پرونده به سرپرست</span></label><div class="fld">' + ptReasonSel() + '</div><p class="hb-err" data-hb-pterr hidden></p><div class="hb-btns hb-center"><button type="button" class="btn small primary" data-hb-ptsavenew="today">ثبت و بردن به لیست امروز</button>' + (SECP ? "" : '<button type="button" class="btn small ghost" data-hb-ptsavenew="only">فقط ثبت</button>') + '<button type="button" class="btn small ghost" data-hb-ptback>انصراف</button></div></div>';
      brFill(box, "pt"); ptIdInit(ptPre); (function () { var sl = ptF("reason"), rx = ptF("reasonx"); sl.addEventListener("change", function () { rx.hidden = sl.value !== "__other"; if (!rx.hidden) rx.focus(); }); var pr = ptPre && ptPre.reason; if (pr) { if ((SECP ? CP : AP_REASONS).indexOf(pr) > -1) sl.value = pr; else { sl.value = "__other"; rx.value = pr; rx.hidden = false; } } })(); return;
    }
    if (ptMode === "file") {
      var g = ptGroup(ptCur); if (!g.length) { ptMode = "list"; return ptShow(); }
      if (ptInvOk[ptCur] !== 1 && ptInvOk[ptCur] !== 2) ptInvLoad(ptCur);
      var r = Object.assign({}, g[0], ptEff(g));
      var dbt = invItems.filter(function (x) { return x.pkey === r.pkey && (x.status === "pending" || x.status === "partial"); }).reduce(function (t0, x) { return t0 + x.total - x.paid; }, 0), tot0 = invItems.filter(function (x) { return x.pkey === r.pkey && x.status !== "void"; }), sm = tot0.reduce(function (t0, x) { return t0 + x.total; }, 0);
      box.innerHTML = '<button type="button" class="btn small ghost hb-ptbk" data-hb-ptback>→ برگشت</button>' + (billDraft && billDraft.pkey === ptCur ? '<button type="button" class="btn small primary hb-ptbk hb-resume" data-hb-billresume>↩ برگشت به فاکتور (خدمات انتخاب‌شده حفظ شده)</button>' : "")
        + '<div class="hb-ptfile" data-hb-ptfile><h4 class="hb-ptsec">اطلاعات پت و سرپرست</h4><div class="hb-ptinfo"><b class="hb-ptn1">' + esc(r.name) + "</b>" + (r.fno ? '<span class="hb-fno">پروندهٔ ' + esc(r.fno) + "</span>" : "") + "<span>" + esc(r.species) + (r.breed ? " · " + esc(r.breed) : "") + (r.owner ? " · سرپرست: " + esc(r.owner) : "") + "</span>" + ((r.sex || r.neut || r.birth) ? '<span class="hb-ptmeta">' + [r.sex, r.neut, r.birth ? "سن: " + ptAge(r.birth) + " (تولد " + (function () { var j = g2j(r.birth); return MON[j[1] - 1] + " " + toolFa(j[0]); })() + ")" : ""].filter(Boolean).map(esc).join(" · ") + "</span>" : "") + (r.phone ? '<a class="hb-call" dir="ltr" href="tel:' + esc(r.phone) + '">📞 ' + esc(r.phone) + "</a>" : "<small>شمارهٔ تماس ثبت نشده</small>") + "</div>"
        + (SECP ? "" : (function () { var tv0 = emptyTodayVisit(r.pkey), td0 = isoNow(); if (!tv0 || !tv0.reason) { var lv = ptGroup(r.pkey).filter(function (x) { return x.reason && x.date && x.date < td0; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0]; if (lv && !tv0) tv0 = lv; } var c0 = tv0 && tv0.reason ? tv0.reason : "", d0 = tv0 && tv0.date ? tv0.date : td0, lb = d0 !== td0 ? " (" + jLabel(d0) + ")" : ""; return '<p class="hb-todayreason" data-hb-refyel data-pk="' + esc(r.pkey) + '" data-cm="' + esc(c0) + '" data-cd="' + esc(d0) + '" data-lb="' + esc(lb) + '"' + (c0 ? "" : " hidden") + ">" + (c0 ? "🗣 شکایت پذیرش" + esc(lb) + ": <b>" + esc(c0) + "</b>" : "") + "</p>"; })())
        + (SECP ? "" : '<p class="hb-ptlastl">اولین مراجعه: ' + esc(fd(g[g.length - 1].date)) + (g.length > 1 ? " · " + toolFa(g.length) + " مراجعه" : "") + "</p>" + '<p class="hb-smsst" data-hb-ptsmsst>' + smsLine(r.pkey) + "</p>")
        + "</div>"
        + (SECP || ptNoForm ? "" : ptFormHtml())
        + (can("refer") && srvOn() ? '<div class="hb-btns hb-center hb-refbw"><button type="button" class="btn small ghost" data-hb-refbtn="' + esc(r.pkey) + '">📤 ارجاع به بخش / همکار</button></div>' : "")
        + '<div class="hb-ftabs' + (msgTabOK() ? " four" : " three") + '"><button type="button" class="btn' + (ptTab === "ops" ? " primary" : " ghost") + '" data-hb-pttab="ops">⚙️ عملیات</button><button type="button" class="btn' + (ptTab === "inv" ? " primary" : " ghost") + '" data-hb-pttab="inv">🧾 فاکتورها</button>' + '<button type="button" class="btn' + (ptTab === "med" ? " primary" : " ghost") + '" data-hb-pttab="med">' + "سوابق</button>" + (msgTabOK() ? '<button type="button" class="btn' + (ptTab === "msg" ? " primary" : " ghost") + '" data-hb-pttab="msg">📩 پیام‌ها</button>' : "") + "</div>"
        + '<div data-hb-pttabbox>' + (ptTab === "inv" ? ptInvHtml(r.pkey, g) : ptTab === "med" ? (SECP ? "" : '<div data-hb-ptint>' + ptMedHtml(g) + "</div>") + '<div data-hb-ptrefs></div>' : ptTab === "msg" ? '<div data-hb-msgfile></div>' : ptTab === "ops" ? ptOpsHtml(r) : "") + "</div>";
      brFill(box, "pt"); ptRefYel(); if (srvOn()) ptRefsLoad(r.pkey); if (ptTab === "msg" && msgTabOK()) msgFileLoad(r.pkey); if (ptTab === "ops") { ptIdInit(r); if (ptOpenEdit) { var f0 = q("[data-hb-ptidf]"), a0 = q(".hb-ptacts"); if (f0) f0.hidden = false; if (a0) a0.hidden = true; } }
      if (ptTab === "inv") { if (invOpenId && invItems.some(function (x) { return x.id === invOpenId && x.pkey === r.pkey; })) invMount(invOpenId); }
      if (!SECP) {
        ptInitVisit(ptEditV);
        var vf = box.querySelector(".hb-ptvform"), vt = box.querySelector("[data-hb-ptvt]");
        if (vf && vt) { vt.setAttribute("role", "button"); if (!ptEditV && !ptVOpen) vf.classList.add("hb-coll"); ptVTitle(); }
        if (ptEditV) { q("[data-hb-ptvt]").textContent = "ویرایش مراجعه"; q("[data-hb-ptsavev]").textContent = "ذخیرهٔ ویرایش"; q("[data-hb-ptvcancel]").hidden = false; }
      }
      return;
    }
    box.innerHTML = '<div class="hb-pttool"><input type="search" data-hb-ptq autocomplete="off" placeholder="🔎 جستجو: نام، سرپرست، تلفن یا تشخیص"><button type="button" class="btn small ghost" data-hb-ptref aria-label="تازه‌سازی">🔄</button></div>' + (SECP ? '<div class="hb-ptchips" data-hb-ptchips></div>' : "") + '<div data-hb-ptfollow></div><div class="hb-adlist" data-hb-ptlist></div>';
    ptRenderList();
  }
  // صف امروز (حضور همین الان) جدا از نوبت؛ فعلاً در همان شیت نوبت‌ها با برچسب «[صف]» در یادداشت
  // دکمهٔ ثبت فعال بالای صفحه مشخص شود
  function mkAct(w) { [].forEach.call(root.querySelectorAll("[data-hb-apnewtop],[data-hb-ptnewtop]"), function (b) { b.classList.toggle("on", w === "ap" ? b.hasAttribute("data-hb-apnewtop") : w === "pt" ? b.hasAttribute("data-hb-ptnewtop") : false); }); }
  var QM = "[صف]";
  var svcDef = 50, QSHEET = false, qItems = [], invItems = [], svcItems = [], svcLoaded = false;
  function allQ() { var leg = apItems.filter(isQueue); if (!QSHEET) return leg; var nq = qItems.map(function (r) { return { id: r.id, date: r.date, time: r.time, pkey: r.pkey, name: r.name, species: r.species, breed: r.breed, owner: r.owner, phone: r.phone, status: r.status === "done" ? "done" : "booked", note: QM, qnote: r.note || "", _q: 1 }; }); return nq.concat(leg.filter(function (x) { return !(x.pkey && nq.some(function (y) { return y.pkey === x.pkey && y.date === x.date; })); })); }   // صف جدید + ردیف‌های قدیمی «[صف]» (روز تعویض اسکریپت)
  function qLoad(cb) { api({ a: "qList", t: tokGet() }).then(function (j) { if (j.ok) { QSHEET = true; qItems = j.items || []; } if (cb) cb(); }); }
  function invLoad(cb) { api({ a: "invList", t: tokGet() }).then(function (j) { if (j.ok) invItems = j.items || []; if (cb) cb(); }); }
  function svcLoad(cb) {
    if (svcLoaded) { if (cb) cb(); return; } var sc = cGet("svc");
    if (sc && sc.items) { svcItems = sc.items; svcLoaded = true; if (sc.defPct != null) svcDef = sc.defPct; if (cb) cb(true); api({ a: "svcList", t: tokGet() }).then(function (j) { if (j.ok) { svcItems = j.items || []; if (j.defPct != null) svcDef = j.defPct; cPut("svc", { items: svcItems, defPct: j.defPct }); } else offlineNote(j); }); return; }
    api({ a: "svcList", t: tokGet() }).then(function (j) { if (j.ok) { svcItems = j.items || []; svcLoaded = true; if (j.defPct != null) svcDef = j.defPct; cPut("svc", { items: svcItems, defPct: j.defPct }); } if (cb) cb(j.ok); });
  }
  function isQueue(r) { return /^(\[صف\]|ارسال از پذیرش)/.test(String(r && r.note || "")) || /ارسال از پذیرش/.test(String(r && r.note || "")) || (String(r && r.reason || "") === "در انتظار ویزیت" && !r.smsAt); }
  function ptInToday(k) { var td = apToday || isoNow(); return !!k && apItems.filter(function (x) { return !isQueue(x); }).concat(allQ()).some(function (x) { return x.pkey === k && x.date === td && x.status === "booked"; }); }
  // منشی: افزودن بیمار به «نوبت‌های امروز» دکتر (یک نوبتِ امروز با ساعت همین الان)
  var CP = ["ویزیت", "چکاپ", "واکسن", "ضدانگل", "درد", "استفراغ / اسهال", "بی‌حالی / بی‌اشتهایی", "پوست / ریزش مو", "مشاوره", "عقیم‌سازی"];
  function reasonAsk(o, done) {
    var old = document.querySelector(".hb-rsm"); if (old && old.parentNode) old.parentNode.removeChild(old);
    var m = document.createElement("div"); m.className = "hb-rsm";
    m.innerHTML = '<div class="hb-rsc" role="dialog"><h3>شکایت / علت مراجعهٔ «' + esc(o.name) + '»؟ <small>(همان که صاحب پت می‌گوید)</small></h3><div class="hb-rsg">' + CP.map(function (r) { return '<button type="button" class="hb-rsb" data-r="' + esc(r) + '">' + esc(r) + "</button>"; }).join("") + '</div><input type="text" class="hb-rsx" maxlength="80" placeholder="یا علت دیگر را بنویسید…"><div class="hb-rsa"><button type="button" class="btn primary" data-hb-rsok>ثبت و فرستادن به دکتر</button><button type="button" class="btn ghost" data-hb-rsskip>بدون علت</button><button type="button" class="btn ghost" data-hb-rsno>انصراف</button></div></div>';
    document.body.appendChild(m); var chosen = "", close = function () { if (m.parentNode) m.parentNode.removeChild(m); };
    m.addEventListener("click", function (e) {
      var t = e.target; if (!t.closest) return; var b = t.closest(".hb-rsb");
      if (b) { chosen = b.getAttribute("data-r"); [].forEach.call(m.querySelectorAll(".hb-rsb"), function (x) { x.classList.toggle("on", x === b); }); m.querySelector(".hb-rsx").value = ""; return; }
      if (t.closest("[data-hb-rsok]")) { var tx = m.querySelector(".hb-rsx").value.trim(); var r = tx || chosen; if (!r) { m.querySelector(".hb-rsx").focus(); return; } close(); done(r); return; }
      if (t.closest("[data-hb-rsskip]")) { close(); done(""); return; }
      if (t.closest("[data-hb-rsno]") || t === m) close();
    });
    m.querySelector(".hb-rsx").addEventListener("input", function () { chosen = ""; [].forEach.call(m.querySelectorAll(".hb-rsb"), function (x) { x.classList.remove("on"); }); });
  }
  function ptToday(o, btn, reason) {
    if (ptInToday(o.pkey)) return toast("«" + o.name + "» از قبل در لیست امروز است.");
    if (SECP && reason === undefined) return reasonAsk(o, function (r) { ptToday(o, btn, r); });
    var d = new Date(), hm = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); if (btn) btn.disabled = true;
    if (QSHEET) { api({ a: "qAdd", t: tokGet(), v: { pkey: o.pkey || "", name: o.name, species: o.species, breed: o.breed || "", owner: o.owner, phone: o.phone, note: reason || "" } }).then(function (j) { if (btn) btn.disabled = false; if (!j.ok) return toast("⚠️ " + errMsg(j.err), 7000); if (!j.dup) qItems.push(j.item); tdQ = ""; tdRes = []; toast(j.dup ? "«" + o.name + "» از قبل در لیست امروز است." : "✅ «" + o.name + "» به لیست امروز دکتر اضافه شد"); if (ptBox() && ptMode === "list") ptRenderList(); if (todayBox()) todayRender(); }); return; }
    api({ a: "apSave", t: tokGet(), id: "", v: { date: apToday || isoNow(), time: hm, name: o.name, species: o.species, breed: o.breed || "", owner: o.owner, phone: o.phone, reason: reason || "در انتظار ویزیت", note: QM + " ارسال از پذیرش", pkey: o.pkey || "", rem: 0 } }).then(function (j) {
      if (btn) btn.disabled = false; if (!j.ok) return toast("⚠️ " + errMsg(j.err), 7000);
      apItems.push(j.item); tdQ = ""; tdRes = [];
      toast("✅ «" + o.name + "» به لیست امروز دکتر اضافه شد"); if (ptBox() && ptMode === "list") ptRenderList(); if (todayBox()) todayRender();
    });
  }
  function ownBtns(l) { var seen = {}, out = ""; l.forEach(function (r) { var k = (r.owner || "") + "|" + (r.phone || ""); if ((!r.owner && !r.phone) || seen[k] || Object.keys(seen).length >= 3) return; seen[k] = 1; out += '<button type="button" class="btn small ghost hb-newown" data-hb-ptnewown data-o="' + esc(r.owner || "") + '" data-p="' + esc(r.phone || "") + '">＋ ثبت پت دیگر برای «' + esc(r.owner || r.phone) + "»</button>"; }); return out ? '<div class="hb-newowns">' + out + "</div>" : ""; }
  var PTBO = {};
  function ptBucket(groups, qs, rows) {
    if (SECP || qs || groups.length < 8) return rows.join("");
    var now = isoNow(), B = [["r", "", null], ["m", "۴ تا ۳۰ روز پیش", 30], ["q", "۱ تا ۳ ماه پیش", 90], ["o", "قدیمی‌تر", 99999]], out = { r: [], m: [], q: [], o: [] };
    groups.forEach(function (g, i) { var d = g[0].date || "", k = d >= isoPlus(now, -3) ? "r" : d >= isoPlus(now, -30) ? "m" : d >= isoPlus(now, -90) ? "q" : "o"; out[k].push(rows[i]); });
    return (out.r.length ? '<h4 class="hb-tdsec">🕒 ۳ روز اخیر (' + toolFa(out.r.length) + ")</h4>" + out.r.join("") : '<p class="hb-qmsg">در ۳ روز اخیر مراجعه‌ای نبوده.</p>')
      + B.slice(1).map(function (b) { var l = out[b[0]]; return l.length ? '<details class="hb-tdoth hb-ptbk" data-hb-ptbk="' + b[0] + '"' + (PTBO[b[0]] ? " open" : "") + "><summary>📁 " + b[1] + " (" + toolFa(l.length) + ")</summary>" + l.join("") + "</details>" : ""; }).join("");
  }
  document.addEventListener("toggle", function (e) { var t = e.target; if (t && t.matches && t.matches("[data-hb-ptbk]")) PTBO[t.getAttribute("data-hb-ptbk")] = !!t.open; }, true);
  function ptRenderList() {
    var qi = ptBox().querySelector("[data-hb-ptq]"), qs = faDigits(qi ? qi.value : "").trim().toLowerCase(), box = ptBox().querySelector("[data-hb-ptlist]"), fb = ptBox().querySelector("[data-hb-ptfollow]"), now = isoNow();
    if (!box) return;
    var groups = ptGroups(), shown = groups.filter(function (g) { return !qs || faDigits(g.map(function (r) { return [r.name, r.owner, r.phone, r.reason, r.note, r.fno].join(" "); }).join(" ")).toLowerCase().indexOf(qs) > -1; });
    var due = groups.filter(function (g) { var f = g[0].follow; return f && f <= isoPlus(now, 2); }); due.sort(function (a, b) { return a[0].follow < b[0].follow ? -1 : 1; });
    fb.innerHTML = due.length && !qs ? '<div class="hb-ptdue"><b>🔔 پیگیری‌ها (' + toolFa(due.length) + ")</b>" + due.slice(0, 8).map(function (g) { var r = g[0]; return '<button type="button" class="hb-ptdr" data-hb-ptopen="' + esc(r.pkey) + '"><span>' + esc(r.name) + (r.owner ? " · " + esc(r.owner) : "") + "</span><small>" + (r.follow < now ? "عقب‌افتاده · " : r.follow === now ? "امروز · " : "") + esc(fd(r.follow)) + "</small></button>"; }).join("") + "</div>" : "";
    var more = 0, lastCh = "", scI = 0;
    if (SECP) {
      var ch0 = ptBox().querySelector("[data-hb-ptchips]");
      if (ch0) ch0.innerHTML = [["last", "آخرین‌ها"], ["week", "این هفته"], ["month", "این ماه"], ["all", "همه"]].map(function (c) { return '<button type="button" class="hb-chip' + (!qs && ptFilt === c[0] ? " on" : "") + '" data-hb-ptf="' + c[0] + '">' + c[1] + "</button>"; }).join("") + '<button type="button" class="hb-chip hb-chipa' + (ptAlpha ? " on" : "") + '" data-hb-ptalpha>الفبایی</button>';
      if (!qs) { if (ptFilt === "today") shown = shown.filter(function (g) { return g[0].date === now; }); else if (ptFilt === "week") shown = shown.filter(function (g) { return g[0].date >= isoPlus(now, -6); }); else if (ptFilt === "month") shown = shown.filter(function (g) { return g[0].date >= isoPlus(now, -29); }); }
      if (ptAlpha) shown = shown.slice().sort(function (a, b) { return String(a[0].name || "").localeCompare(String(b[0].name || ""), "fa"); });
      var lim = !qs && ptFilt === "last" ? 5 : ptLim; if (shown.length > lim) { more = shown.length - lim; shown = shown.slice(0, lim); }
    }
    box.innerHTML = shown.length ? ptBucket(shown, qs, shown.map(function (g) {
      var r = g[0];
      if (SECP) { var inT = ptInToday(r.pkey), hd = ""; if (ptAlpha) { var ch = String(r.name || "؟").trim().charAt(0); if (ch !== lastCh) { lastCh = ch; hd = '<div class="hb-ptlet">' + esc(ch) + "</div>"; } } var coll = scI++ >= 3; return hd + '<div class="hb-qrw hb-qrws hb-sc' + (coll ? " hb-sccoll" : "") + '"><div class="hb-qr1 hb-scopen" role="button" tabindex="0" data-hb-ptopen="' + esc(r.pkey) + '"><b>' + esc(r.name) + ' <span class="hb-qsp">· ' + esc(r.species) + (r.breed ? " · " + esc(r.breed) : "") + "</span></b><small>" + (r.fno ? esc(r.fno) + " · " : "") + (r.owner ? esc(r.owner) + " · " : "") + "آخرین: " + esc(fd(r.date)) + "</small>" + (r.phone ? '<a class="hb-scph" dir="ltr" href="tel:' + esc(r.phone) + '">📞 ' + esc(r.phone) + "</a>" : "") + '</div><button type="button" class="hb-scarw" data-hb-scarw aria-label="باز و بسته">' + (coll ? "▾" : "▴") + '</button><button type="button" class="hb-scday' + (inT ? " on" : "") + '" data-hb-pttoday="' + esc(r.pkey) + '"><span>' + (inT ? "✅" : "📅") + "</span><small>" + (inT ? "امروز" : "به امروز") + '</small></button>' + (can("refer") ? '<button type="button" class="hb-scday" data-hb-ptsend="' + esc(r.pkey) + '"><span>📤</span><small>بخش</small></button>' : "") + "</div>"; }
      return '<div class="hb-qrw"><button type="button" class="hb-qr1" data-hb-ptopen="' + esc(r.pkey) + '"><b>' + esc(r.name) + (smsMap()[r.pkey] || g.some(function (x) { return x.smsAt; }) ? " 📩" : "") + "</b><small>" + (r.fno ? esc(r.fno) + " · " : "") + esc(r.species) + (r.breed ? " · " + esc(r.breed) : "") + (r.owner ? " · " + esc(r.owner) : "") + " · " + toolFa(g.length) + " مراجعه</small><small>آخرین: " + esc(fd(r.date)) + (r.reason ? " · " + esc(r.reason) : "") + "</small></button>" + (r.phone ? '<a class="hb-call hb-callq" dir="ltr" href="tel:' + esc(r.phone) + '">📞 ' + esc(r.phone) + "</a>" : "") + "</div>";
    })) + (qs ? ownBtns(shown.map(function (g) { return g[0]; })) : "") + (more ? (!qs && ptFilt === "last" ? '<button type="button" class="btn small ghost hb-ptmoreb" data-hb-ptlast>نمایش بیشتر (' + toolFa(more) + " بیمار دیگر)</button>" : '<button type="button" class="btn small ghost hb-ptmoreb" data-hb-ptmoreb>نمایش ' + toolFa(Math.min(20, more)) + " مورد دیگر (" + toolFa(more) + " باقی‌مانده)</button>") : "") : '<p class="hb-qmsg">' + (ptItems.length ? "موردی پیدا نشد." : "هنوز بیماری ثبت نشده است. با «ثبت بیمار جدید» شروع کنید.") + "</p>";
  }
  var SMS_ERR = { sms_off: "پیامک هنوز فعال نشده (در اسکریپت سایت تنظیم نشده).", bad_phone: "شمارهٔ موبایل سرپرست معتبر نیست.", rate: "همین الان برای این بیمار پیامک رفته؛ چند دقیقه بعد دوباره امتحان کنید.", notfound: "بیمار پیدا نشد." };
  var SMSK = "dm_hb_sms";
  function smsMap() { try { return JSON.parse(localStorage.getItem(SMSK) || "{}") || {}; } catch (e) { return {}; } }
  function smsMark(k) { var m = smsMap(); m[k] = isoNow(); try { localStorage.setItem(SMSK, JSON.stringify(m)); } catch (e) {} }
  function smsLine(k) { var d = smsMap()[k] || ptGroup(k).map(function (x) { return x.smsAt || ""; }).sort().pop(); return d ? "📩 پیامک ثبت پرونده ارسال شد ✅ " + fd(d) : "📩 پیامک ثبت پرونده هنوز ارسال نشده"; }
  function ptSendSms(pkey) {
    api({ a: "patSms", t: tokGet(), pkey: pkey }).then(function (j) { if (j.ok) { smsMark(pkey); var sl = q("[data-hb-ptsmsst]"); if (sl) sl.textContent = smsLine(pkey); } toast(j.ok ? "📩 پیامک برای سرپرست ارسال شد" : "⚠️ " + (SMS_ERR[j.err] || ("ارسال پیامک ناموفق بود. " + (j.msg || errMsg(j.err)))), j.ok ? 5000 : 8000); });
  }
  function ptIdVals() { var o = { species: segVal("hb-ptsp") }; ["name", "owner", "phone", "breed"].forEach(function (k) { o[k] = k === "phone" ? faDigits(ptF(k).value.trim()) : ptF(k).value.trim(); }); o.birth = PTJ.pb ? PTJ.pb.get() : ""; o.sex = segVal("hb-ptsex"); o.otitle = segVal("hb-ptot"); var nc = ptBox().querySelector('input[data-pt="neut"]'); o.neut = nc && nc.checked ? "عقیم" : ""; return o; }
  document.addEventListener("input", function (e) { if (e.target && e.target.matches && e.target.matches("[data-hb-ptq]")) { ptLim = 20; ptRenderList(); } });
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest) return; var b;
    if ((b = t.closest("[data-hb-ptf]"))) { ptFilt = b.getAttribute("data-hb-ptf"); ptLim = 20; var qi = ptBox().querySelector("[data-hb-ptq]"); if (qi) qi.value = ""; ptRenderList(); return; }
    if (t.closest("[data-hb-ptalpha]")) { ptAlpha = !ptAlpha; if (ptAlpha && ptFilt === "last") ptFilt = "all"; ptLim = 20; ptRenderList(); return; }
    if (t.closest("[data-hb-ptlast]")) { ptFilt = "all"; ptLim = 20; ptRenderList(); return; }
    if (t.closest("[data-hb-ptmoreb]")) { ptLim += 20; ptRenderList(); return; }
    if ((b = t.closest("[data-hb-scarw]"))) { var row = b.closest(".hb-sc"); if (row) { row.classList.toggle("hb-sccoll"); b.textContent = row.classList.contains("hb-sccoll") ? "▾" : "▴"; } }
  });
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest || !ptBox()) return;
    if (t.closest("[data-hb-ptnew]")) { ptPre = null; ptFromAp = ""; ptMode = "new"; return ptShow(); }
    if (t.closest("[data-hb-ptref]")) { ptLoaded = false; return ptLoad(); }
    if (t.closest("[data-hb-ptback]")) { ptOpenEdit = false; var bv0 = ptBackView; ptBackView = ""; ptMode = "list"; ptEditV = null; invOpenId = ""; if (bv0 === "today") return ptToToday(); if (bv0 && bv0 !== "pt") { dview(bv0); return; } return ptShow(); }
    if ((b = t.closest("[data-hb-pttab]"))) { ptOpenEdit = false; var tv = b.getAttribute("data-hb-pttab"); ptCatMenuClose(); ptTab = tv === "med" ? "med" : ptTab === tv ? "" : tv; invOpenId = ""; var vs = ptVSnap(); ptShow(); ptVRestore(vs); ptVTitle(); if (tv === "med") ptCatMenu(); return; }
    if ((b = t.closest("[data-hb-ptvtog]"))) { var vd1 = q('[data-hb-ptvd="' + b.getAttribute("data-hb-ptvtog") + '"]'); if (vd1) vd1.hidden = !vd1.hidden; return; }
    if ((b = t.closest("[data-hb-invfile]"))) { var fid = b.getAttribute("data-hb-invfile"); if (invOpenId === fid && q("[data-hb-invpanel]")) { invOpenId = ""; [].forEach.call(document.querySelectorAll("[data-hb-invpanel]"), function (e) { if (e.parentNode) e.parentNode.removeChild(e); }); b.classList.remove("open"); return; } invMount(fid); [].forEach.call(document.querySelectorAll(".hb-invc.open"), function (e) { e.classList.remove("open"); }); b.classList.add("open"); return; }
    if (t.closest("[data-hb-invedit]")) {
      var ve = invItems.filter(function (x) { return x.id === invOpenId; })[0], findV = function () { return ve && ptItems.filter(function (x) { return x.id === ve.vid; })[0]; };
      var goEdit = function (vv0) { billBackId = ve.id; billBackView = root.getAttribute("data-dview"); if (root.getAttribute("data-dview") !== "pt") { ptBackView = root.getAttribute("data-dview"); dview("pt"); } ptCur = ve.pkey; billRet = "inv"; invOpenId = ""; billOpen(vv0); };
      var v0 = findV(); if (v0) { goEdit(v0); return; }
      busyGo(true, "invEditOpen"); api({ a: "patList", t: tokGet() }).then(function (j) { busyEnd(true); if (j && j.ok) { ptItems = j.items || []; ptLoaded = true; } var v1 = findV(); if (!v1) return toast("⚠️ مراجعهٔ این فاکتور پیدا نشد (شاید حذف شده)."); goEdit(v1); }); return;
    }
    if ((b = t.closest("[data-hb-pttoday]"))) { var gt = ptGroup(b.getAttribute("data-hb-pttoday"))[0]; if (gt) ptToday(gt, b); return; }
    b = t.closest("[data-hb-ptopen]"); if (b && t.closest("a")) b = null;
    if (b) { ptNoForm = true; ptVOpen = false; ptActOpen = false; ptBackView = ""; ptTab = ""; invOpenId = ""; ptCur = b.getAttribute("data-hb-ptopen"); touchLog("patient", ptCur, (ptGroup(ptCur)[0] || {}).name); ptMode = "file"; ptEditV = null; ptShow(); try { window.scrollTo(0, ptBox().getBoundingClientRect().top + window.pageYOffset - 80); } catch (x) {} return; }
    if (t.closest("[data-hb-ptnewpet]")) { var g9 = ptGroup(ptCur), r9 = g9[0] || {}; ptPre = { owner: r9.owner, phone: r9.phone }; ptFromAp = ""; ptMode = "new"; ptShow(); toast("🐾 مشخصات سرپرست وارد شد؛ نام، نوع و نژاد پت جدید را بزنید"); return; }
    if ((b = t.closest("[data-hb-ptnewown]"))) { dview("pt"); ptPre = { owner: b.getAttribute("data-o"), phone: b.getAttribute("data-p") }; ptFromAp = ""; ptMode = "new"; ptShow(); mkAct("pt"); toast("🐾 مشخصات سرپرست وارد شد؛ نام، نوع و نژاد پت جدید را بزنید"); return; }
    if (t.closest("[data-hb-ptidedit]")) { q("[data-hb-ptidf]").hidden = false; var ac2 = q(".hb-ptacts"); if (ac2) ac2.hidden = true; return; }
    if (t.closest("[data-hb-ptidcancel]")) { ptOpenEdit = false; q("[data-hb-ptidf]").hidden = true; var ac3 = q(".hb-ptacts"); if (ac3) ac3.hidden = false; return; }
    if (t.closest("[data-hb-ptvcancel]")) { ptEditV = null; ptVOpen = false; return ptShow(); }
    if ((b = t.closest("[data-hb-ptvt]"))) { var vf2 = b.closest(".hb-ptvform"), aw = b.querySelector(".hb-arw"); if (vf2) { vf2.classList.toggle("hb-coll"); ptVOpen = !vf2.classList.contains("hb-coll"); ptVTitle(); } return; }
    if ((b = t.closest("[data-hb-ptbill]"))) { var bv = ptItems.filter(function (x) { return x.id === b.getAttribute("data-hb-ptbill"); })[0]; if (bv) { billRet = "file"; var exi = invItems.filter(function (x) { return x.vid === bv.id && x.status !== "void"; })[0]; if (exi) { invOpenId = exi.id; var bx = ptBox(); if (!q("[data-hb-invpanel]")) bx.insertAdjacentHTML("afterbegin", '<div data-hb-invpanel></div>'); invPanel(); return; } if (!invItems.length) invLoad(function () { billOpen(bv); }); else billOpen(bv); } return; }
    if ((b = t.closest("[data-hb-ptview]"))) { var vd = q('[data-hb-ptvd="' + b.getAttribute("data-hb-ptview") + '"]'); if (vd) { vd.hidden = !vd.hidden; b.textContent = vd.hidden ? "👁 دیدن" : "🔼 بستن"; } return; }
    if ((b = t.closest("[data-hb-ptedit]"))) { ptEditV = ptItems.filter(function (x) { return x.id === b.getAttribute("data-hb-ptedit"); })[0] || null; ptShow(); try { q("[data-hb-ptvt]").scrollIntoView({ behavior: "smooth", block: "center" }); } catch (x) {} return; }
    if ((b = t.closest("[data-hb-ptdel]"))) { var dv0 = ptItems.filter(function (x) { return x.id === b.getAttribute("data-hb-ptdel"); })[0] || {}, hasInv = invItems.some(function (x) { return x.vid === dv0.id && x.status !== "void"; }); if (!confirm("⚠️ مراجعهٔ " + fd(dv0.date || "") + (dv0.reason ? " (" + dv0.reason + ")" : "") + " حذف شود؟\nاین کار قابل برگشت نیست." + (hasInv ? "\n(فاکتور این مراجعه حذف نمی‌شود؛ اگر لازم است جداگانه باطلش کنید.)" : ""))) return; api({ a: "patDel", t: tokGet(), id: b.getAttribute("data-hb-ptdel") }).then(function (j) { if (!j.ok) return alert(errMsg(j.err)); ptItems = ptItems.filter(function (x) { return x.id !== b.getAttribute("data-hb-ptdel"); }); ptShow(); }); return; }
    if (t.closest("[data-hb-ptsms]")) { var gs = ptGroup(ptCur)[0]; if (!gs) return; if (!gs.phone) return toast("⚠️ برای این بیمار شمارهٔ تماس ثبت نشده است."); if (!confirm("پیامک تأیید ثبت برای سرپرست «" + (gs.owner || gs.name) + "» ارسال شود؟")) return; ptSendSms(ptCur); return; }
    if (t.closest("[data-hb-ptbook]")) { var g2 = ptGroup(ptCur)[0]; if (!g2) return; dview("new"); petForm(null); q("#hb-pn").value = g2.name; q("#hb-po").value = g2.owner || ""; q("#hb-ph").value = g2.phone || ""; var sb2 = q('[data-seg="hbsp"] [data-v="' + g2.species + '"]'); if (sb2) sb2.click(); toast("اطلاعات بیمار وارد شد؛ تاریخ تولد و رضایت را کامل کنید"); return; }
    if ((b = t.closest("[data-hb-ptsavenew]"))) {
      var mode = b.getAttribute("data-hb-ptsavenew"), er = q("[data-hb-pterr]"), btn = b, id = ptIdVals(), vv = ptNewVals(); if (!id.name) { er.textContent = "نام پت را بنویسید."; er.hidden = false; ptF("name").focus(); return; }
      if (!id.species) { er.textContent = "نوع پت را انتخاب کنید (سگ، گربه، پرنده یا دیگر)."; er.hidden = false; try { q("[data-seg=\"hb-ptsp\"]").scrollIntoView({ block: "center" }); } catch (e8) {} return; }
      if (!vv.reason) { er.textContent = "دلیل مراجعه را انتخاب کنید."; er.hidden = false; return; }
      if (!b._dc) { var bb1 = b; ptDupCheck(id, function (dup) { if (!dup) { bb1._dc = 1; bb1.click(); bb1._dc = 0; return; } er.hidden = true; var nm0 = dup.name + (dup.fno ? " · پروندهٔ " + dup.fno : "") + (dup.owner ? " · سرپرست: " + dup.owner : ""); hbChoice("⛔ برای این پت از قبل پرونده وجود دارد:\n" + nm0 + "\nپروندهٔ تکراری ساخته نمی‌شود. همان پرونده را باز کنید.", [{ t: "👁 باز کردن پرونده", cls: "primary", cb: function () { ptPre = null; ptMode = "file"; ptCur = dup.pkey; ptTab = ""; ptEditV = null; ptShow(); try { window.scrollTo(0, 0); } catch (e9) {} } }], "انصراف"); }); return; }
      er.hidden = true; [].forEach.call(box0(), function (x) { x.disabled = true; }); var smsBox = q("[data-hb-ptsms-cb]"), wantSms = !!(smsBox && smsBox.checked && id.phone), fa = ptFromAp, npk = "PT-" + Array.apply(null, Array(6)).map(function () { return "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".charAt(Math.floor(Math.random() * 32)); }).join(""); var v = { name: id.name, species: id.species, breed: id.breed, owner: id.owner, phone: id.phone, birth: id.birth, sex: id.sex, neut: id.neut, otitle: id.otitle, date: vv.date, reason: vv.reason, note: "", follow: "", pkey: npk };
      var tyS = { reg: wantSms ? "manual" : "off" }; BUSY.hold = "در حال تشکیل پرونده";
      api({ a: "msgFileSet", t: tokGet(), pkey: npk, types: tyS }).catch(function () { return {}; }).then(function () { return api({ a: "patSave", t: tokGet(), id: "", v: v }); }).then(function (j) { BUSY.hold = "";
        [].forEach.call(box0(), function (x) { x.disabled = false; }); if (!j.ok) { er.textContent = errMsg(j.err); er.hidden = false; return; }
        ptItems.unshift(j.item); ptCur = j.item.pkey; ptEditV = null; ptFromAp = ""; ptPre = null; toast("✅ بیمار ثبت شد · " + j.item.name); vdocMark(j.item.pkey, j.item.id);
        if (fa) { api({ a: "apSet", t: tokGet(), id: fa, status: "done" }); apItems.forEach(function (x) { if (x.id === fa) x.status = "done"; }); }
        if (SECP || mode === "today") { if (!fa) ptToday(j.item, null, ""); ptMode = "list"; if (SECP) ptShow(); else dview("today"); } else { ptMode = "file"; ptShow(); }
        if (wantSms) ptSendSms(j.item.pkey);
        if ((SECP || mode === "today") && can("refer")) { var pk0 = j.item.pkey; hbChoice("پرونده ثبت شد. می‌خواهید به بخشی ارجاع بدهید؟", [{ t: "📤 بله، ارجاع به بخش", cls: "primary", cb: function () { ptRefAsk(pk0); } }, { t: "نه، فقط لیست امروز", cls: "ghost", cb: function () {} }]); }
      });
      return;
    }
    if (t.closest("[data-hb-ptsavev]")) {
      var er2 = q("[data-hb-pterr2]"), btn2 = q("[data-hb-ptsavev]"), g = ptGroup(ptCur)[0], vv2 = ptVisitVals(); if (!g) return;
      if (!vv2.reason) { er2.textContent = "دلیل مراجعه را بنویسید."; er2.hidden = false; return; }
      er2.hidden = true; btn2.disabled = true; var v2 = { name: g.name, species: g.species, breed: g.breed, owner: g.owner, phone: g.phone, date: vv2.date, reason: vv2.reason, note: vv2.note, follow: vv2.follow, pkey: ptCur };
      var adopted = false; if (!ptEditV) { var tv0 = emptyTodayVisit(ptCur); if (tv0) { ptEditV = tv0; adopted = true; } } var wasEdit = !!ptEditV, editId = ptEditV ? ptEditV.id : "";
      api({ a: "patSave", t: tokGet(), id: ptEditV ? ptEditV.id : "", v: v2 }).then(function (j) {
        btn2.disabled = false; if (!j.ok) { er2.textContent = errMsg(j.err); er2.hidden = false; return; }
        if (!ptEditV || ptEditV.follow !== vv2.follow) ptFollowAppt(g, ptCur, vv2); if (ptEditV) ptItems = ptItems.map(function (x) { return x.id === j.item.id ? j.item : x; }); else ptItems.unshift(j.item);
        ptItems.sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; }); ptEditV = null; ptVOpen = false; toast("✅ مراجعه ثبت شد"); vdocMark(j.item.pkey, j.item.id); if (!SECP && vv2.date === isoNow() && vv2.note) markVisited(ptCur); if (refVisit && refVisit.pkey === j.item.pkey) { refVisitDone(refVisit, vv2, j.item); return; } if (billDraft && billDraft.vid === editId) { billResume(); return; } if (!SECP && (!wasEdit || adopted)) billOpen(j.item); else ptShow();
      });
      return;
    }
    if (t.closest("[data-hb-ptidsave]")) {
      var er3 = q("[data-hb-pterr]"), id3 = ptIdVals(); if (!id3.name) { er3.textContent = "نام پت را بنویسید."; er3.hidden = false; return; }
      api({ a: "patPatient", t: tokGet(), pkey: ptCur, v: id3 }).then(function (j) { if (!j.ok) { er3.textContent = errMsg(j.err); er3.hidden = false; return; } ptItems.forEach(function (x) { if (x.pkey === ptCur) { x.name = id3.name; x.species = id3.species; x.breed = id3.breed; x.owner = id3.owner; x.phone = id3.phone; x.birth = id3.birth; x.sex = id3.sex; x.neut = id3.neut; x.otitle = id3.otitle; } }); toast("✅ اطلاعات ذخیره شد"); ptOpenEdit = false; ptShow(); });
    }
  });
  // ---- جستجوی شماره تماس در سوابق (پرکردن خودکار فرم) ----
  var lkRes = {}, lkT = 0;
  function dupNm(x) { return faDigits(String(x || "")).replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c\u200f\u200e_ـ.\-]+/g, "").toLowerCase(); }
  function ptDupFind(id) {
    var n = dupNm(id.name), ph = phN(id.phone || ""), ow = dupNm(String(id.owner || "").replace(/^(خانم|آقای|آقا|دکتر)\s+/, "")); if (!n) return null;
    return ptItems.filter(function (r) { if (dupNm(r.name) !== n) return false; var rp = phN(r.phone || ""), ro = dupNm(String(r.owner || "").replace(/^(خانم|آقای|آقا|دکتر)\s+/, "")); return (ph && rp && ph === rp) || (ow && ro && ow === ro); })[0] || null;
  }
  function ptDupCheck(id, cb) {
    if (ptLoaded) return cb(ptDupFind(id));
    api({ a: "patList", t: tokGet() }).then(function (j) { if (j && j.ok) { ptItems = j.items || []; ptLoaded = true; } cb(ptDupFind(id)); });
  }
  function phN(v) { var d = faDigits(v).replace(/\D/g, ""); if (/^98\d{10}$/.test(d)) d = d.slice(2); return d.replace(/^0+/, ""); }
  function lkQuery(el) { var v = faDigits(el.value).trim(), ph = el.type === "tel"; return { ph: ph, q: ph ? phN(v) : v, ok: ph ? phN(v).length >= 3 : v.length >= 2 }; }
  function lkHit(o, Q) { return Q.ph ? phN(o.phone).indexOf(Q.q) > -1 : (String(o.name || "") + " " + String(o.owner || "")).toLowerCase().indexOf(Q.q.toLowerCase()) > -1; }
  function lkLocal(Q) {
    var out = [], seen = {}; function add(o) { var k = phN(o.phone) + "|" + o.name; if (!seen[k]) { seen[k] = 1; out.push(o); } }
    ptGroups().forEach(function (g) { var r = g[0]; if (lkHit(r, Q)) add({ kind: "patient", pkey: r.pkey, name: r.name, species: r.species, breed: r.breed || "", owner: r.owner, phone: r.phone }); });
    apItems.forEach(function (r) { if (lkHit(r, Q)) add({ kind: "appt", pkey: r.pkey, name: r.name, species: r.species, breed: r.breed || "", owner: r.owner, phone: r.phone }); });
    return out;
  }
  var lkEl = null;
  function lkBox(ctx) { var b = lkEl && lkEl.parentNode && lkEl.parentNode.querySelector(".hb-lkres"); return b || q('[data-hb-lkres="' + ctx + '"]'); }
  function lkNorm(x) { return String(x || "").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u200f\s]+/g, " ").trim().toLowerCase(); }
  function lkClean(items) {   // نوبت قبلیِ هم‌نام و هم‌سرپرست با یک پروندهٔ موجود، تکراری است و نشان داده نشود
    var real = items.filter(function (x) { return x.kind !== "appt"; });
    return items.filter(function (it) {
      if (it.kind !== "appt") return true;
      return !real.some(function (r) { return (it.pkey && r.pkey === it.pkey) || (lkNorm(r.name) === lkNorm(it.name) && ((lkNorm(r.owner) && lkNorm(r.owner) === lkNorm(it.owner)) || (phN(r.phone || "") && phN(r.phone || "") === phN(it.phone || "")))); });
    });
  }
  function lkShow(ctx, items) {
    items = lkClean(items);
    var box = lkBox(ctx); if (!box) return; lkRes[ctx] = items = items.slice(0, 12); items.forEach(function (it) { if (/^9\d{9}$/.test(String(it.phone || ""))) it.phone = "0" + it.phone; });
    box.innerHTML = items.length ? '<div class="hb-lkt">قبلاً آمده؟ برای پرکردن فرم لمس کنید:</div>' + items.map(function (it, k) { return '<button type="button" class="hb-lkb" data-hb-lkpick="' + ctx + '" data-i="' + k + '"><b>' + esc(it.name) + '</b><small>' + esc(it.species || "") + (it.breed ? " · " + esc(it.breed) : "") + (it.owner ? " · " + esc(it.owner) : "") + (it.phone ? ' · <span dir="ltr">' + esc(it.phone) + "</span>" : "") + " · " + (it.kind === "pet" ? "شناسنامه‌دار" : it.kind === "patient" ? "پرونده دارد" : "نوبت قبلی") + '</small></button>'; }).join("") : '<small class="hb-lkn">در سوابق نبود؛ فرم را پر کنید.</small>';
  }
  function lkRun(ctx, el) {
    lkEl = el; var Q = lkQuery(el), box = lkBox(ctx); if (!box) return; box.innerHTML = '<small class="hb-lkn">در حال جستجو در سوابق…</small>';
    var stale = function () { var Q2 = lkQuery(el); return Q2.q !== Q.q; };
    api({ a: "lookup", t: tokGet(), q: Q.q }).then(function (j) {
      if (stale()) return;
      if (j.ok && j.items) return lkShow(ctx, j.items);
      // سرور قدیمی: جستجو در بیماران/نوبت‌های همین صفحه + شناسنامه‌ها
      var loc = lkLocal(Q);
      api({ a: "search", t: tokGet(), q: Q.q }).then(function (k) { if (stale()) return; (k.ok && k.pets || []).forEach(function (p) { loc.push({ kind: "pet", code: p.code, name: p.name, species: p.species, breed: "", owner: p.owner, phone: p.phone }); }); lkShow(ctx, loc); });
    });
  }
  document.addEventListener("input", function (e) {
    var el = e.target, ctx = el && el.getAttribute && el.getAttribute("data-hb-lk"); if (!ctx) return;
    clearTimeout(lkT); lkEl = el; var Q = lkQuery(el), box = lkBox(ctx);
    if (!Q.ok) { if (box) box.innerHTML = ""; if (ctx === "ap" && Q.ph) { apLink = "";  } return; }
    lkT = setTimeout(function () { lkRun(ctx, el); }, 450);
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-hb-lkpick]"); if (!b) return;
    var ctx = b.getAttribute("data-hb-lkpick"), it = (lkRes[ctx] || [])[+b.getAttribute("data-i")]; if (!it) return;
    if (ctx === "pt" && it.kind === "patient" && it.pkey && SECP) { var bt0 = [{ t: "📅 بردن به لیست امروز", cls: "primary", cb: function () { ptToday(it); ptMode = "list"; ptShow(); } }]; if (can("refer")) bt0.push({ t: "📤 ارجاع به بخش", cls: "primary", cb: function () { ptMode = "list"; ptShow(); ptRefAsk(it.pkey); } }); hbChoice("«" + it.name + "» قبلاً پرونده دارد. چه کار کنیم؟", bt0, "انصراف"); return; }
    if (ctx === "pt" && it.kind === "patient" && it.pkey) { if (confirm("«" + it.name + "» قبلاً پرونده دارد. پرونده‌اش باز شود؟ (برای مراجعهٔ جدید از داخل پرونده ثبت کنید)")) { ptPre = null; ptJump(it.pkey); } return; }
    var F = ctx === "ap" ? apF : ptF;
    ["name", "owner", "breed"].forEach(function (k) { var x = F(k); if (x && it[k]) x.value = it[k]; }); if (it.phone) F("phone").value = it.phone;
    if (it.species) setSeg("hb-ptsp", it.species);
    if (ctx === "pt") { var sgx = q('[data-seg="hb-ptot"]'); if (sgx) sgx.removeAttribute("data-manual"); try { ptApplyGuess(false); } catch (eg) {} }
    brFill(ctx === "ap" ? apBox() : ptBox(), ctx);
    if (ctx === "ap") { apLink = it.pkey || ""; }
    [].forEach.call(root.querySelectorAll(".hb-lkres"), function (x) { x.innerHTML = ""; }); var okb = lkBox(ctx); if (okb) okb.innerHTML = '<small class="hb-lkn">✅ اطلاعات «' + esc(it.name) + '» وارد شد.</small>';
  });
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("[data-hb-vdshow]"); if (!a) return; e.preventDefault(); var w = a.closest(".hb-ptform") || document; var d = w.querySelector("[data-hb-vdate]"); if (d) d.hidden = false; a.parentNode.hidden = true; });
  // ---- پنل کلینیک: ردیابی، ساعت، امروز، نوبت‌دهی ----
  function touchLog(kind, ref, name) { try { if (isDr() && srvOn() && ref) api({ a: "touch", t: tokGet(), kind: kind, ref: ref, name: name || "" }); } catch (e) {} }
  var WD = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];
  function jLabel(iso) { var j = g2j(iso); return toolFa(j[2]) + " " + MON[j[1] - 1] + " " + toolFa(j[0]); }
  function wdOf(iso) { return WD[new Date(iso + "T12:00:00").getDay()]; }
  function clockTick() {
    var el = q("[data-hb-clock]"); if (!el) return; var d = new Date(), hh = ("0" + d.getHours()).slice(-2), mm = ("0" + d.getMinutes()).slice(-2);
    try { el.innerHTML = "<b>" + WD[d.getDay()] + "</b><span>" + jLabel(isoNow()) + '</span><span class="hb-ck-t" dir="ltr">' + toolFa(hh + ":" + mm) + "</span>"; } catch (e) {}
  }
  clockTick(); setInterval(clockTick, 15000);

  // امروز
  var todayItems = [];
  function todayBox() { return q("[data-hb-todaybox]"); }
  function todayLoad() {
    var box = todayBox(); if (!box) return; var c = cGet("today_" + (SECP ? "s" : "d"));
    var apply = function (j, first) {
      if (!j || !j.ok || !j.tl) return false;
      todayItems = j.tl.items || []; if (j.ap) { apItems = j.ap.items || []; apToday = j.ap.today || isoNow(); }
      if (j.q) { QSHEET = true; qItems = j.q.items || []; } if (j.inv) invItems = j.inv.items || [];
      if (j.pt && !SECP) { ptItems = j.pt.items || []; ptLoaded = true; }
      todayRender(); setTabCount("today", 0); setTabCount("appt", apCountAll()); if (!first) apRemind(); return true;
    };
    var shown = !!(c && apply(c, true)); if (!shown) box.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    api({ a: "todayBundle", t: tokGet() }).then(function (j) {
      if (!j || !j.ok || !j.tl) { if (!shown) return todayLoadLegacy(); offlineNote(j); return; }
      var sg = JSON.stringify(j); cPut("today_" + (SECP ? "s" : "d"), j); if (shown && JSON.stringify(c) === sg) { apRemind(); return; } apply(j, false);
    });
  }
  function todayLoadLegacy() {
    var box = todayBox(); if (!box) return;
    api({ a: "todayList", t: tokGet() }).then(function (j) { if (!j.ok) { box.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } todayItems = j.items || []; todayRender(); setTabCount("today", 0); });
    api({ a: "apList", t: tokGet() }).then(function (j) { if (j.ok) { apItems = j.items || []; apToday = j.today || isoNow(); setTabCount("appt", apCountAll()); apRemind(); if (todayItems.length) todayRender(); else todayApStrip(); } });
    qLoad(function () { if (todayBox()) todayRender(); }); invLoad(function () { if (todayBox()) todayRender(); });
    if (!ptLoaded && !SECP) api({ a: "patList", t: tokGet() }).then(function (j) { if (j.ok) { ptItems = j.items || []; ptLoaded = true; if (todayBox()) todayRender(); } });
  }
  var TD_TAG = { "new": "🆕 ساخته شد امروز", visit: "🩺 مراجعهٔ امروز", opened: "👁 امروز باز شد" };
  // ویزیت‌شدهٔ امروز: دکتر برایش امروز یافته/تشخیص نوشته، یا نوبت امروزش «آمد» خورده
  function visitedToday(k) { var td = isoNow(); return ptItems.some(function (r) { return r.pkey === k && r.date === td && hasClin(r.note); }) || apItems.filter(function (x) { return !isQueue(x); }).concat(allQ()).some(function (r) { return r.pkey === k && r.date === (apToday || td) && r.status === "done"; }); }
  function markVisited(k) {
    var td = apToday || isoNow();
    apItems.forEach(function (x) { if (x.pkey === k && x.date === td && x.status === "booked") { x.status = "done"; api({ a: "apSet", t: tokGet(), id: x.id, status: "done" }); } });
    if (QSHEET) { qItems.forEach(function (x) { if (x.pkey === k && x.status === "wait") x.status = "done"; }); setTimeout(function () { qLoad(function () { if (todayBox()) todayRender(); }); }, 1200); setTabCount("appt", apCountAll()); apRemind(); if (todayBox()) todayRender(); return; }
    // ویزیت بدون صف/نوبت: یک ردیف صفِ «آمد» ساخته می‌شود تا پذیرش هم «ویزیت شد» را ببیند
    var has = apItems.some(function (x) { return x.pkey === k && x.date === td && x.status !== "cancelled"; }), g = ptGroup(k)[0];
    if (!has && g) { var d0 = new Date(), hm0 = ("0" + d0.getHours()).slice(-2) + ":" + ("0" + d0.getMinutes()).slice(-2);
      api({ a: "apSave", t: tokGet(), id: "", v: { date: td, time: hm0, name: g.name, species: g.species, breed: g.breed || "", owner: g.owner, phone: g.phone, reason: "ویزیت", note: QM + " ویزیت دکتر", pkey: k, rem: 0 } }).then(function (j) { if (!j.ok) return; j.item.status = "done"; apItems.push(j.item); api({ a: "apSet", t: tokGet(), id: j.item.id, status: "done" }); if (todayBox()) todayRender(); }); }
    setTabCount("appt", apCountAll()); apRemind(); if (todayBox()) todayRender();
  }
  // صف امروز: نوبت‌های امروز + «به امروز»ها + ویزیت‌شده‌های امروز
  function todayEntries() {
    var td = apToday || isoNow(), map = {}, list = [];
    function key(r) { if (r.pkey) return r.pkey; var ph = phN(r.phone || ""); if (ph) { var m = apItems.filter(function (x) { return x.date === td && x.pkey && phN(x.phone || "") === ph; })[0] || ptItems.filter(function (x) { return phN(x.phone || "") === ph; })[0]; if (m) return m.pkey; } return "A:" + r.id; }
    function ent(k, r) { var e = map[k]; if (!e) { e = map[k] = { k: k, pkey: k.indexOf("A:") === 0 ? "" : k, name: r.name, species: r.species, owner: r.owner, phone: r.phone, ap: null, q: null }; list.push(e); } return e; }
    apItems.filter(function (r) { return !isQueue(r); }).concat(allQ()).forEach(function (r) { if (r.date !== td || r.status === "cancelled") return; var e = ent(key(r), r); if (isQueue(r)) { if (!e.q || r.status === "done") e.q = r; } else if (!e.ap) e.ap = r; });
    if (!SECP) ptItems.forEach(function (r) { if (r.date === td && hasClin(r.note)) ent(r.pkey, r); });
    var other = todayItems.filter(function (it) { if (it.kind === "patient" && map[it.ref]) { var e = map[it.ref]; e.phone = e.phone || it.phone; e.species = e.species || it.species; e.owner = e.owner || it.owner; return false; } return true; });
    var wait = [], done = [];
    list.forEach(function (e) { ((e.pkey && (visitedToday(e.pkey) || invOf(e.pkey))) || (e.q && e.q.status === "done") || (e.ap && e.ap.status === "done") ? done : wait).push(e); });
    var rk = function (e) { var iv = invOf(e.pkey), ix = iv ? invItems.indexOf(iv) : -1; if (ix >= 0) return ix + 1; var v = ptGroup(e.pkey)[0]; return 0 - (v && v.created ? 1 : 0); };   // بدون فاکتور (تازه‌ترین) بالا، بعد فاکتور جدیدتر
    done = done.map(function (e, i) { return { e: e, i: i }; }).sort(function (a, b) { var x = rk(a.e), y = rk(b.e); return x !== y ? x - y : b.i - a.i; }).map(function (o) { return o.e; });
    var tk = function (e) { return (e.ap && e.ap.time) || (e.q && e.q.time) || "00"; };
    wait.sort(function (a, b) { return tk(a) < tk(b) ? 1 : tk(a) > tk(b) ? -1 : 0; });   // تازه‌ترین بالا
    return { wait: wait, done: done, other: other };
  }
  function tdFormOpen() { return !!(document.querySelector("[data-hb-ask]") || document.querySelector("[data-hb-dbm]") || document.querySelector("[data-hb-rfm]")); }
  var tdAll = [], tdAllAt = 0, tdAllSig = "";
  function tdAllLoad() {
    if (!srvOn() || !isDr() || !can("users") || Date.now() - tdAllAt < 15000) return; tdAllAt = Date.now();
    BGCALL = true; var pr0 = api({ a: "refList", t: tokGet(), scope: "sent" }); BGCALL = false; pr0.then(function (j) { var l = ((j && j.ok && j.items) || []).filter(function (x) { return x.date === isoNow(); }).map(function (x) { return { n: x.name, d: x.toName, s: x.status, f: x.fromName }; }), sig = JSON.stringify(l); tdAll = l; if (sig !== tdAllSig && !tdFormOpen()) { tdAllSig = sig; todayRender(); } });
  }
  function tdAllHtml() {
    if (!tdAll.length) return ""; var by = {}; tdAll.forEach(function (x) { (by[x.d] = by[x.d] || []).push(x); }); var ST = { open: "⏳ در جریان", result: "🧪 نتیجه آماده · در انتظار هزینه", done: "✅ انجام شد" };
    return '<details class="hb-fold" open><summary>📤 ارجاع‌های امروز به بخش‌ها (' + toolFa(tdAll.length) + ")</summary>" + Object.keys(by).map(function (d) { return '<div class="hb-tdgrp"><b>🏥 ' + esc(d) + " (" + toolFa(by[d].length) + ")</b>" + by[d].map(function (x) { return '<span class="hb-tdchip hb-tdchip-' + esc(x.s) + '">' + esc(x.n) + " · " + (ST[x.s] || "") + "</span>"; }).join("") + "</div>"; }).join("") + "</details>";
  }
  var tdRefs = {}, tdRefsAt = 0, tdRefsSig = "";
  function tdRefsLoad() {
    if (!srvOn() || !isDr() || !(can("patients") || can("clinical")) || Date.now() - tdRefsAt < 15000) return;
    var seen = {}, te0 = todayEntries(), pks = te0.done.concat(te0.wait).map(function (e) { return e.pkey; }).filter(function (k) { if (!k || seen[k]) return false; seen[k] = 1; return true; }).slice(0, 20); if (!pks.length) return; tdRefsAt = Date.now();
    BGCALL = true; var pr1 = Promise.all(pks.map(function (pk) { return api({ a: "refList", t: tokGet(), scope: "pkey", pkey: pk }).then(function (j) { return [pk, j && j.ok ? (j.items || []).filter(function (x) { return x.date === isoNow(); }).map(function (x) { return { d: x.toName, s: x.status, c: String(x.created || "") }; }) : []]; }); })); BGCALL = false; pr1.then(function (a) { var m = {}; a.forEach(function (x) { if (x[1].length) m[x[0]] = x[1]; }); var sig = JSON.stringify(m); tdRefs = m; if (sig !== tdRefsSig && !tdFormOpen()) { tdRefsSig = sig; todayRender(); } });
  }
  function qCard(e, done) {
    var open = e.pkey ? 'data-hb-tdpt="' + esc(e.pkey) + '"' : (e.ap ? 'data-hb-apvisit="' + esc(e.k) + '"' : "data-hb-apgo");
    var tag = e.ap ? ' <span class="hb-tdtag">🗓 نوبت' + (done ? " داشت" : "") + (e.ap.time ? " " + toolFa(e.ap.time) : "") + "</span>" : "";
    var st = done ? ' <span class="hb-tdvb">ویزیت شد</span>' : ' <span class="hb-tdwb">⏳ در انتظار</span>', iv = done && e.pkey ? invOf(e.pkey) : null, rf = e.pkey ? tdRefs[e.pkey] : null, rfo = rf ? rf.filter(function (x) { return x.s !== "done"; }) : [];
    if (rfo.length) { rfo = rfo.slice().sort(function (a, b) { return a.c < b.c ? 1 : a.c > b.c ? -1 : 0; }); var rfn = []; rfo.forEach(function (x) { if (rfn.indexOf(x.d) < 0) rfn.push(x.d); }); var rl = esc(rfn[0]) + (rfn.length > 1 ? " (و " + toolFa(rfn.length - 1) + " بخش دیگر)" : ""); st = rfo.some(function (x) { return x.s === "open"; }) ? ' <span class="hb-tdyb">⏳ ' + (done ? "در جریان" : "در انتظار") + " · ارجاع به " + rl + "</span>" : ' <span class="hb-tdyb">🧪 نتیجه آماده · در انتظار هزینه (' + esc(rfn[0]) + ")</span>"; }
    else if (rf && rf.length && done) st += ' <span class="hb-tdrdn">ارجاع تمام شد</span>';
    if (iv) { st += iv.status === "paid" ? ' <span class="hb-ivb hb-ivok">✅ تسویه · ' + money(iv.total) + "</span>" : iv.status === "free" ? ' <span class="hb-ivb">تخفیف کامل</span>' : ' <span class="hb-ivb hb-ivpend">💳 ' + money(iv.total - iv.paid) + "</span>"; if (SECP || iv.status === "pending" || iv.status === "partial") open = 'data-hb-invopen="' + esc(iv.id) + '"'; }
    tdEnt[e.k] = e; var del = (!done && can("refer") && e.pkey ? '<button type="button" class="btn small ghost hb-qsend" data-hb-tdsendq="' + esc(e.k) + '">📤 بخش</button>' : "") + (!done ? '<button type="button" class="hb-qdel" data-hb-qdel="' + esc(e.k) + '" aria-label="حذف از امروز" title="حذف از امروز">✕</button>' : (!SECP && e.pkey ? '<button type="button" class="hb-qdel hb-qmv" data-hb-tdmv="' + esc(e.pkey) + '" data-vid="" data-nm="' + esc(e.name) + '" aria-label="انتقال به روز دیگر" title="انتقال به روز دیگر">📅</button>' : ""));
    return '<div class="hb-qrw hb-tdc' + (done ? " hb-tdv" : " hb-tdw") + (rfo.length ? " hb-tdyel" : "") + (iv && (iv.status === "pending" || iv.status === "partial") ? " hb-tdpay" : "") + '"><button type="button" class="hb-qr1" ' + open + "><b>" + (done ? "✅ " : "") + esc(e.name || "—") + st + tag + "</b><small>" + esc(e.species || "") + (e.owner ? " · " + esc(e.owner) : "") + (!e.ap && e.q && e.q.time && !done ? " · ورود " + toolFa(e.q.time) : "") + "</small>" + (!done && todayReason(e) ? '<small class="hb-tdrs">🗣 شکایت: ' + esc(todayReason(e)) + "</small>" : "") + "</button>" + (e.phone ? '<a class="hb-call hb-callq" dir="ltr" href="tel:' + esc(e.phone) + '">📞 ' + esc(e.phone) + "</a>" : "") + del + "</div>";
  }
  var tdEnt = {};
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-hb-qdel]"); if (!b) return; var e = tdEnt[b.getAttribute("data-hb-qdel")]; if (!e) return;
    if (!confirm("«" + e.name + "» از لیست امروز حذف شود؟" + (e.ap ? "\n(نوبت امروزش هم لغو می‌شود)" : "") + "\nپرونده‌اش دست نمی‌خورد.")) return;
    var jobs = [];
    if (e.q) { if (e.q._q) { jobs.push(api({ a: "qSet", t: tokGet(), id: e.q.id, status: "cancelled" })); qItems = qItems.filter(function (x) { return x.id !== e.q.id; }); } else { jobs.push(api({ a: "apSet", t: tokGet(), id: e.q.id, status: "cancelled" })); apItems.forEach(function (x) { if (x.id === e.q.id) x.status = "cancelled"; }); } }
    if (e.ap) { jobs.push(api({ a: "apSet", t: tokGet(), id: e.ap.id, status: "cancelled" })); apItems.forEach(function (x) { if (x.id === e.ap.id) x.status = "cancelled"; }); }
    todayRender(); Promise.all(jobs).then(function (rs) { var bad = rs.filter(function (j) { return !j.ok; })[0]; toast(bad ? "⚠️ " + errMsg(bad.err) : "✅ «" + e.name + "» از لیست امروز حذف شد", bad ? 7000 : 4000); if (bad) todayLoad(); });
  });
  // تازه‌سازی خودکار و بی‌صدای «امروز» هر ۳۰ ثانیه (وقتی صفحه باز و روی «امروز» است)
  var tdBusy = false;
  function todaySilent() {
    if (tdBusy || document.hidden || !todayBox() || !(isDr() && srvOn()) || root.getAttribute("data-dview") !== "today") return;
    var ae = document.activeElement; if (ae && todayBox().contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
    if (invOpenId || tdQ || tdFormOpen()) return;
    tdBusy = true; BGCALL = true;
    var jobs = [api({ a: "qList", t: tokGet() }), api({ a: "invList", t: tokGet() }), api({ a: "apList", t: tokGet() }), SECP ? null : api({ a: "patList", t: tokGet() }), SECP ? null : api({ a: "todayList", t: tokGet() })]; BGCALL = false;
    Promise.all(jobs.map(function (x) { return x || Promise.resolve(null); })).then(function (r) {
      tdBusy = false; if (!r[0] || !r[0].ok) return;
      QSHEET = true; qItems = r[0].items || []; if (r[1] && r[1].ok) invItems = r[1].items || []; if (r[2] && r[2].ok) { apItems = r[2].items || []; apToday = r[2].today || apToday; } if (r[3] && r[3].ok) { ptItems = r[3].items || []; ptLoaded = true; } if (r[4] && r[4].ok) todayItems = r[4].items || [];
      var a2 = document.activeElement; if (root.getAttribute("data-dview") !== "today" || (a2 && todayBox() && todayBox().contains(a2) && /^(INPUT|TEXTAREA|SELECT)$/.test(a2.tagName))) return;
      todayRender(); setTabCount("appt", apCountAll()); apRemind();
    });
  }
  setInterval(todaySilent, 30000); document.addEventListener("visibilitychange", function () { if (!document.hidden) todaySilent(); });
  // ===== صورتحساب و فاکتور =====
  function money(n) { return toolFa(String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")) + " تومان"; }
  document.addEventListener("input", function (e) { var t = e.target; if (!t || !t.hasAttribute || !(t.hasAttribute("data-hb-bp") || t.hasAttribute("data-hb-bdisc") || t.hasAttribute("data-hb-invamt"))) return; var dg = faDigits(t.value).replace(/[^0-9]/g, ""); t.value = dg ? grp3(dg) : ""; });
  function grp3(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function numIn(v) { return Number(faDigits(String(v || "")).replace(/[^0-9]/g, "")) || 0; }
  function invOf(k) { if (!k) return null; var td = isoNow(), l = invItems.filter(function (v) { return v.pkey === k && v.date === td && v.status !== "void"; }); return l[0] || null; }
  function unbilled() {   // دکتر: ویزیت‌های امروز که صورتحساب ندارند
    if (SECP || !QSHEET) return ""; var td = isoNow(), l = ptItems.filter(function (r) { return r.date === td && hasClin(r.note) && !NBL[r.id] && !invItems.some(function (v) { return v.vid === r.id && v.status !== "void"; }); }); if (!l.length) return "";
    return '<div class="hb-unb"><b>⚠️ ویزیت‌های بدون صورتحساب (' + toolFa(l.length) + ")</b>" + l.map(function (r) { return '<div class="hb-tdr"><div class="hb-tdri"><b>' + esc(r.name) + "</b><small>" + esc(r.reason || "") + (r.owner ? " · " + esc(r.owner) : "") + '</small></div><button type="button" class="btn small primary" data-hb-unb="' + esc(r.id) + '">💳 صورتحساب</button><button type="button" class="btn small ghost" data-hb-tdmv="' + esc(r.pkey) + '" data-vid="' + esc(r.id) + '" data-nm="' + esc(r.name) + '">📅 روز دیگر</button><button type="button" class="btn small ghost" data-hb-unbx="' + esc(r.id) + '">✕ بدون صورتحساب</button></div>'; }).join("") + "</div>";
  }
  var OPD = { at: 0, list: [], sig: "", busy: false };
  function oldPaidLoad(force) {
    if (OPD.busy || (!force && Date.now() - OPD.at < 60000) || !isDr() || !srvOn()) return; OPD.busy = true; var td = isoNow();
    BGCALL = true; var pr = api({ a: "invList", t: tokGet(), from: shIso(shDn(td) - 30) }); BGCALL = false;
    pr.then(function (j) {
      OPD.busy = false; OPD.at = Date.now(); if (!j || !j.ok) return;
      var l = (j.items || []).filter(function (v) { return v.date < td && v.status !== "void" && v.paid && String(v.paidAt || "").slice(0, 10) === td; }).sort(function (a, b) { return String(b.paidAt) < String(a.paidAt) ? -1 : 1; }), sig = JSON.stringify(l.map(function (v) { return [v.id, v.paid, v.paidAt]; }));
      OPD.list = l; if (sig !== OPD.sig) { OPD.sig = sig; if (root.getAttribute("data-dview") === "today" && !tdFormOpen() && !invOpenId) todayRender(); }
    });
  }
  var OTHOPEN = false, OPDOPEN = false, NBL = {};
  try { NBL = JSON.parse(localStorage.getItem("dm_hb_nb") || "{}") || {}; } catch (e) { NBL = {}; }
  function othersHtml(ot) {
    var opd = oldPaidHtml(), n = (!SECP ? ot.length : 0) + (OPD.list.length ? 1 : 0); if (!n) return "";
    return '<details class="hb-tdoth" data-hb-othd' + (OTHOPEN ? " open" : "") + '><summary>👁 سایر فعالیت‌های امروز (' + toolFa(n) + ")</summary>" + opd + (!SECP ? ot.map(function (it) { return todayCard(it, false); }).join("") : "") + "</details>";
  }
  function tdMoveAsk(pkey, vid, name) {
    var td = isoNow(), op = ""; for (var k = 1; k <= 14; k++) { var d = isoPlus(td, -k); op += '<option value="' + d + '"' + (k === 1 ? " selected" : "") + ">" + (k === 1 ? "دیروز · " : "") + wdOf(d) + " " + jLabel(d) + "</option>"; }
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
    m.innerHTML = '<div class="hb-bnbox"><label>📅 انتقال «' + esc(name) + '» به روز دیگر</label><small class="hb-mut">ویزیت و ورودی‌های امروزِ این پرونده به آن روز می‌روند و از «مراجعین امروز» برداشته می‌شوند. اگر فاکتور هم دارد، از داخل خود فاکتور «تغییر روز» را بزنید.</small><select data-hb-mvsel dir="rtl">' + op + '</select><div class="hb-askb"><button type="button" class="btn primary" data-hb-mvok>انتقال</button><button type="button" class="btn ghost" data-hb-askno>انصراف</button></div></div>';
    m.addEventListener("click", function (e) { var t = e.target; if (t.closest && t.closest("[data-hb-mvok]")) { var nd = m.querySelector("[data-hb-mvsel]").value; m.remove(); invMoveVisit({ pkey: pkey, vid: vid }, nd); toast("✅ به روز " + jLabel(nd) + " منتقل شد", 5000); } else if (t === m || (t.closest && t.closest("[data-hb-askno]"))) m.remove(); });
    document.body.appendChild(m);
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-tdmv]"))) { tdMoveAsk(b.getAttribute("data-hb-tdmv"), b.getAttribute("data-vid") || "", b.getAttribute("data-nm") || ""); return; }
    if ((b = t.closest("[data-hb-unbx]"))) { var id = b.getAttribute("data-hb-unbx"); hbAsk("این ویزیت بدون صورتحساب بماند و از این فهرست برداشته شود؟\n(فقط روی همین دستگاه ذخیره می‌شود)", "بله، بردار", function () { NBL[id] = 1; try { localStorage.setItem("dm_hb_nb", JSON.stringify(NBL)); } catch (e1) {} todayRender(); }); return; }
  });
  function oldPaidHtml() {
    setTimeout(function () { oldPaidLoad(false); }, 800);
    var l = OPD.list; if (!l.length) return ""; var sum = l.reduce(function (t, v) { return t + (Number(v.paid) || 0); }, 0);
    return '<details class="hb-tdoth hb-tdopd"' + (OPDOPEN ? " open" : "") + '><summary><span>💳 پرداخت بدهی امروز</span><em class="hb-debtpill hb-opdpill">' + toolFa(l.length) + " مورد · " + money(sum) + '</em><i class="hb-arw">▾</i></summary>' + l.map(function (v) {
      var tm = String(v.paidAt || "").slice(11, 16);
      return '<button type="button" class="hb-usr hb-refc hb-rfdone" data-hb-cashopen="' + esc(v.id) + '"><span><b>' + esc(v.name || "—") + "</b>" + (v.owner ? " · " + esc(v.owner) : "") + "<small>" + money(v.paid) + (v.method ? " · " + esc(v.method) : "") + (tm ? " · " + toolFa(tm) : "") + " · بدهی " + esc(jLabel(v.date)) + (v.status === "paid" ? " · تسویه" : " · مانده " + money(v.total - v.paid)) + "</small></span></button>";
    }).join("") + '<small class="hb-mut">این مبلغ‌ها درآمد روز صدور فاکتور حساب می‌شوند، نه امروز.</small></details>';
  }
  function dbFind(id) { return invItems.filter(function (x) { return x.id === id; })[0] || CA.items.filter(function (x) { return x.id === id; })[0]; }
  function dbRow(x, old, done) {
    var rest = (Number(x.total) || 0) - (Number(x.paid) || 0);
    return '<div class="hb-dbr" data-hb-dbr="' + esc(x.id) + '"><button type="button" class="hb-usr hb-refc ' + (done ? "hb-rfdone" : "hb-cashdue") + '" data-hb-dbx="' + esc(x.id) + '"><span><b>' + esc(x.name || "—") + "</b>" + (x.owner ? " · " + esc(x.owner) : "") + "<small>" + (old ? esc(fd(x.date)) + " · " : "") + "مبلغ " + money(x.total) + (Number(x.paid) ? " · دریافتی " + money(x.paid) : "") + (done ? (x.method ? " · " + esc(x.method) : "") : " · مانده " + money(rest)) + '</small></span><i class="hb-arw">▾</i></button></div>';
  }
  function dbDetail(v) {
    var rest = (Number(v.total) || 0) - (Number(v.paid) || 0), nm = (v.items || []).map(function (r) { return esc(r.name) + (r.qty > 1 ? " ×" + toolFa(r.qty) : ""); });
    return '<div class="hb-dbd" data-hb-dbd="' + esc(v.id) + '"><p class="hb-dbi">' + (nm.slice(0, 5).join("، ") + (nm.length > 5 ? " و …" : "")) + '</p><p class="hb-invl"><span>مبلغ کل</span><span>' + money(v.total) + '</span></p><p class="hb-invl"><span>پرداخت‌شده</span><span>' + money(v.paid || 0) + '</span></p><p class="hb-invl hb-invtot' + (rest > 0 ? "" : " hb-invdone") + '"><span>' + (rest > 0 ? "مانده" : "تسویه شد ✅") + '</span><span>' + (rest > 0 ? money(rest) : "") + '</span></p><div class="hb-dbb" data-hb-dbb>' + (rest > 0 ? '<button type="button" class="btn small primary" data-hb-dbpay>💰 دریافت</button>' : "") + '' + ((!SECP || (can("c_debtedit") && rest > 0)) ? '<button type="button" class="btn small ghost" data-hb-dbedit>✏️ ویرایش</button>' : "") + '<button type="button" class="btn small ghost" data-hb-dbview>👁 مشاهده</button></div></div>';
  }
  function dbWrap(id) { var l = document.querySelectorAll('[data-hb-dbr="' + id + '"]'), i; for (i = 0; i < l.length; i++) if (l[i].offsetParent !== null) return l[i]; return null; }
  function dbWide() { try { return window.matchMedia("(min-width:1000px)").matches && /^(cash|cashall)$/.test(root.getAttribute("data-dview")); } catch (e) { return false; } }
  function dbPane(fm, html) {
    fm.classList.add("hb-split"); var pn = fm.querySelector("[data-hb-dbpane]");
    if (!pn) { pn = document.createElement("div"); pn.className = "hb-dbpane"; pn.setAttribute("data-hb-dbpane", ""); fm.appendChild(pn); }
    pn.innerHTML = html || '<p class="hb-qmsg">یک صورتحساب را از لیست انتخاب کنید تا جزئیاتش اینجا نمایش داده شود.</p>';
  }
  function dbPaneInit() { if (!dbWide()) return; var l = document.querySelectorAll("[data-hb-dbr]"), i, fm = null; for (i = 0; i < l.length; i++) if (l[i].offsetParent !== null) { fm = l[i].closest(".hb-ptform"); break; } if (!fm) { var bx = root.getAttribute("data-dview") === "cash" ? cashBox() : cashallBox(); fm = bx && bx.querySelector(".hb-ptform"); } if (fm && !DBX) dbPane(fm, ""); }
  function dbOpen(id) {
    [].forEach.call(document.querySelectorAll("[data-hb-dbd]"), function (e) { e.remove(); }); [].forEach.call(document.querySelectorAll("[data-hb-dbr].open"), function (e) { e.classList.remove("open"); });
    DBX = ""; var w = dbWrap(id), v = dbFind(id);
    if (dbWide()) { var fm0 = (w && w.closest(".hb-ptform")) || document.querySelector(".hb-split"); if (fm0) { if (!w || !v) { dbPane(fm0, ""); return; } dbPane(fm0, '<h4 class="hb-dbph">جزئیات صورتحساب</h4><p class="hb-dbpn"><b>' + esc(v.name || "—") + "</b>" + (v.owner ? " · " + esc(v.owner) : "") + "<small>" + esc(fd(v.date)) + "</small></p>" + dbDetail(v)); w.classList.add("open"); DBX = id; return; } }
    if (!w || !v) return; w.insertAdjacentHTML("beforeend", dbDetail(v)); w.classList.add("open"); DBX = id;
  }
  function dbReopen() { if (DBX) { var k = DBX; DBX = ""; if (dbWrap(k)) dbOpen(k); } }
  function dbRerender() { var d = root.getAttribute("data-dview"); if (d === "today") todayRender(); else if (d === "cash") cashRender(); else if (d === "cashall") cashallRender(); if (DBX) { var k = DBX; DBX = ""; if (dbWrap(k)) dbOpen(k); } }
  function isOldInv(v) { return !!v && v.date < isoNow(); }
  function oldNote(v) { return isOldInv(v) ? "\n(پرداخت بدهی فاکتور " + jLabel(v.date) + "؛ در درآمد همان روز حساب می‌شود، نه امروز)" : ""; }
  function payVerify(id, before) {
    api({ a: "invList", t: tokGet(), from: shIso(shDn(isoNow()) - 90) }).then(function (j) {
      if (!j || !j.ok) return toast("⚠️ ارتباط با سرور برقرار نشد و معلوم نیست پرداخت ثبت شده یا نه. قبل از تلاش دوباره، لیست را تازه کنید (🔄).", 10000);
      var x = (j.items || []).filter(function (y) { return y.id === id; })[0];
      if (x && Number(x.paid) > Number(before)) { invItems = invItems.map(function (y) { return y.id === id ? x : y; }); CA.items = CA.items.map(function (y) { return y.id === id ? x : y; }); toast("✅ پرداخت ثبت شده بود (ارتباط قطع شده بود)", 7000); DBX = ""; if (root.getAttribute("data-dview") === "today" && invOpenId === id && x.status !== "paid") invPanel(); else { if (x.status === "paid") invOpenId = ""; dbRerender(); } }
      else toast("⚠️ ارتباط با سرور برقرار نشد؛ پرداخت ثبت نشد. دوباره بزنید.", 8000);
    });
  }
  function dbPay(v, m) {
    var rest = (Number(v.total) || 0) - (Number(v.paid) || 0), go = function () {
      api({ a: "invPay", t: tokGet(), id: v.id, amount: rest, method: m }).then(function (j) {
        if (!j || !j.ok) { if (j && j.err === "net") return payVerify(v.id, v.paid || 0); return toast("⚠️ " + errMsg(j && j.err), 7000); }
        var up = function (l) { return l.map(function (x) { return x.id === j.item.id ? j.item : x; }); }; invItems = up(invItems); CA.items = up(CA.items); try { cashItems = up(cashItems); } catch (e) {}
        DBX = ""; OPD.at = 0; toast("✅ تسویه شد · " + money(j.item.total)); dbRerender();
      });
    };
    hbAsk(money(rest) + " با «" + m + "» دریافت شد؟" + oldNote(v), "بله، دریافت شد", function () { if (v.openAt && v.openAt.length) hbAsk("⚠️ این پرونده هنوز در «" + v.openAt.join("، ") + "» است و هزینهٔ بیشتری ممکن است اضافه شود.\nتسویهٔ کامل انجام شود؟", "بله، تسویه", go); else go(); });
  }
  document.addEventListener("toggle", function (e) { var t = e.target; if (!t || !t.matches) return; if (t.matches("[data-hb-oldd]")) OLDOPEN = !!t.open; else if (t.matches("[data-hb-othd]")) OTHOPEN = !!t.open; else if (t.matches(".hb-tdopd")) OPDOPEN = !!t.open; }, true);
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest) return; var b;
    if ((b = t.closest("[data-hb-dbx]"))) { var id = b.getAttribute("data-hb-dbx"); if (DBX === id) { dbOpen(""); } else dbOpen(id); return; }
    if (t.closest("[data-hb-caback]")) { dview(NAVP && NAVP !== "cashall" && viewOK(NAVP) ? NAVP : "today"); return; }
    var d = t.closest("[data-hb-dbd]"); if (!d) return; var v = dbFind(d.getAttribute("data-hb-dbd")); if (!v) return;
    if (t.closest("[data-hb-dbpay]")) { var bb = d.querySelector("[data-hb-dbb]"); bb.innerHTML = '<span class="hb-dbm">روش دریافت:</span>' + ["نقد", "کارت", "کارت‌به‌کارت"].map(function (m) { return '<button type="button" class="btn small ghost" data-hb-dbm="' + m + '">' + m + "</button>"; }).join("") + '<button type="button" class="btn small ghost" data-hb-dbno aria-label="انصراف">✕</button>'; return; }
    if ((b = t.closest("[data-hb-dbm]"))) { dbPay(v, b.getAttribute("data-hb-dbm")); return; }
    if (t.closest("[data-hb-dbno]")) { dbOpen(v.id); return; }
    if (t.closest("[data-hb-dbview]")) { invOpenId = v.id; invFrom = root.getAttribute("data-dview"); DBX = ""; if (invFrom === "today") { if (!q("[data-hb-invpanel]")) { var tb = todayBox(); if (tb) tb.insertAdjacentHTML("afterbegin", '<div data-hb-invpanel></div>'); } invPanel(); } else dview("today"); return; }
    if (t.closest("[data-hb-dbedit]")) { invOpenId = v.id; invFrom = root.getAttribute("data-dview"); DBX = ""; var tmp = document.createElement("button"); tmp.setAttribute("data-hb-invedit", ""); document.body.appendChild(tmp); tmp.click(); tmp.remove(); return; }
  });
  function oldDebts() {
    var td = isoNow(), l = invItems.filter(function (v) { return v.date < td && (v.status === "pending" || v.status === "partial"); }); if (!l.length) return "";
    var dsum = l.reduce(function (t, v) { return t + v.total - v.paid; }, 0);
    return '<details class="hb-tdoth" data-hb-oldd' + (OLDOPEN ? " open" : "") + '><summary><span>🚨 بدهی روزهای قبل</span><em class="hb-debtpill">' + toolFa(l.length) + " مورد · " + money(dsum) + '</em><i class="hb-arw">▾</i></summary>' + l.map(function (v) { return dbRow(v, true); }).join("") + (viewOK("cashall") ? '<button type="button" class="btn small ghost hb-wide" data-hb-godebts>🧾 همهٔ بدهی‌ها به تفکیک روز (صندوق کل) ◀</button>' : "") + "</details>";
  }
  function dayReport() {
    var td = isoNow(), l = invItems.filter(function (v) { return v.date === td && v.status !== "void"; }); if (!l.length) return "";
    var tot = 0, paid = 0, by = {}; l.forEach(function (v) { tot += v.total; paid += v.paid; if (v.paid) by[v.method || "نقد"] = (by[v.method || "نقد"] || 0) + v.paid; });
    return '<button type="button" class="hb-rep hb-repbtn" data-hb-dayrep><b>📊 گزارش امروز · بستن صندوق ◀</b><span>جمع فاکتورها: ' + money(tot) + "</span><span>دریافت‌شده: " + money(paid) + (Object.keys(by).length ? " (" + Object.keys(by).map(function (k) { return k + " " + money(by[k]); }).join(" · ") + ")" : "") + "</span><span>مانده: " + money(tot - paid) + "</span></button>";
  }
  function dayRepOpen() {
    var td = isoNow();
    api({ a: "invList", t: tokGet(), from: shIso(shDn(td) - 30) }).then(function (j) {
      var all = j && j.ok ? (j.items || []) : invItems, l = all.filter(function (v) { return v.date === td && v.status !== "void"; }), tot = 0, paid = 0, by = {}, due = 0, oldN = 0, oldS = 0, oby = {};
      l.forEach(function (v) { tot += v.total; paid += v.paid; if (v.paid) by[v.method || "نقد"] = (by[v.method || "نقد"] || 0) + v.paid; if (v.status === "pending" || v.status === "partial") due++; });
      all.forEach(function (v) { if (v.date < td && v.status !== "void" && v.paid && String(v.paidAt || "").slice(0, 10) === td) { oldN++; oldS += v.paid; oby[v.method || "نقد"] = (oby[v.method || "نقد"] || 0) + v.paid; } });
      var lines = [["تعداد فاکتور امروز", toolFa(l.length)], ["جمع فاکتورهای امروز", money(tot)]].concat(Object.keys(by).map(function (k) { return ["دریافت امروز · " + k, money(by[k])]; })).concat([["جمع دریافتی از فاکتورهای امروز", money(paid)], ["مانده (" + toolFa(due) + " فاکتور باز)", money(tot - paid)]]);
      if (oldN) lines = lines.concat([["— پرداخت بدهی روزهای قبل (" + toolFa(oldN) + " فاکتور) · جزو درآمد همان روزها", money(oldS)]]).concat(Object.keys(oby).map(function (k) { return ["بدهی قبلی · " + k, money(oby[k])]; })).concat([["جمع نقدینگی دریافتی امروز", money(paid + oldS)]]);
      var txt = "بستن صندوق " + jLabel(td) + "\n" + lines.map(function (x) { return x[0] + ": " + x[1]; }).join("\n");
      var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
      m.innerHTML = '<div class="hb-bnbox"><label>📊 بستن صندوق · ' + esc(jLabel(td)) + '</label>' + lines.map(function (x) { return '<p class="hb-invl"><span>' + esc(x[0]) + "</span><span>" + esc(x[1]) + "</span></p>"; }).join("") + '<small class="hb-mut">درآمد هر فاکتور به روز صدورش تعلق دارد. روش دریافت بر اساس آخرین پرداخت هر فاکتور است؛ مبلغ بدهی قبلی، کل پرداختی ثبت‌شدهٔ آن فاکتور است (اگر قبلاً بخشی پرداخت شده بود، دقیق نیست).</small><div class="hb-askb"><button type="button" class="btn primary" data-hb-drcp>📋 کپی خلاصه</button><button type="button" class="btn ghost" data-hb-askno>بستن</button></div></div>';
      m.addEventListener("click", function (e) { var t = e.target; if (t.closest && t.closest("[data-hb-drcp]")) { try { navigator.clipboard.writeText(txt); toast("✅ خلاصه کپی شد"); } catch (e1) { toast("⚠️ کپی نشد"); } } else if (t === m || (t.closest && t.closest("[data-hb-askno]"))) m.remove(); });
      document.body.appendChild(m);
    });
  }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-hb-dayrep]")) dayRepOpen(); });
  // پنجرهٔ صورتحساب بعد از ثبت ویزیت (دکتر)
  var billV = null, billRows = [];
  function billOpen(item) {
    billV = item; svcLoad(function (ok) {
      if (!ok && !svcItems.length) { ptToToday(); return; }   // اسکریپت قدیمی: بدون صورتحساب
      var ex = invItems.filter(function (v) { return v.vid === item.id && v.status !== "void"; })[0];
      var go = function (drugs) {
      billRows = svcItems.filter(function (x) { return x.active; }).map(function (x) { var hit = ex ? ex.items.filter(function (y) { return !y.item && y.name === x.name; })[0] : null; return { rep: hit && hit.rep || "", name: x.name, price: hit ? hit.price : x.price, qty: hit ? hit.qty : 1, on: ex ? !!hit : /ویزیت/.test(x.name) }; });
      if (ex) ex.items.forEach(function (y) { if (!y.item && !billRows.some(function (r) { return r.name === y.name; })) billRows.push({ rep: y.rep || "", name: y.name, price: y.price, qty: y.qty, on: true }); });
      (drugs || []).forEach(function (d) {   // داروخانه: فقط داروی موجود؛ داروی «خودکار با خدمات» کم‌رنگ و غیرقابل انتخاب
        if (d.auto) { billRows.push({ drug: true, auto: true, item: d.id, name: d.name, unit: d.unit, autoBy: d.autoBy || [], price: 0, qty: 1, on: false }); return; }
        var hit = ex ? ex.items.filter(function (y) { return y.item === d.id; })[0] : null;
        billRows.push({ drug: true, item: d.id, name: d.name, unit: d.unit, price: hit ? hit.price : d.sell, qty: hit ? hit.qty : 1, on: !!hit, max: d.stock + (hit ? hit.qty : 0) });
      });
      if (ex) ex.items.forEach(function (y) { if (y.item && !(drugs || []).some(function (d) { return d.id === y.item; })) billRows.push({ drug: true, item: y.item, name: y.name, unit: y.unit || "", price: y.price, qty: y.qty, on: true, max: y.qty }); });
      billTab = "svc"; billV._inv = ex || null; billTax = ex ? !!ex.tax : true; ptMode = "bill"; billShow(ex ? ex.disc : 0, ex ? ex.note : "");
      };
      if (srvOn() && can("inv_issue")) api({ a: "drugPick", t: tokGet() }).then(function (j) { go(j && j.ok ? (j.items || []).filter(function (d) { return !isShopIt(itemById(d.id)); }) : null); }); else go(null);
    });
  }
  var billTab = "svc", billTop0 = false, billQ = "", billAll = true, billTax = true, billPct = false, billJd = {};
  var REP_RE = /واکسن|ضد ?انگل/;
  function svcOf(n) { n = String(n || ""); return svcItems.filter(function (x) { return x.name === n; })[0] || null; }
  function svcRepOf(n) { var sv = svcOf(n); if (sv && sv.repEff !== undefined) return sv.repEff; return REP_RE.test(normFa(n)) ? "vax" : ""; }
  function needsRep(n) { return !!svcRepOf(n); }
  function repDefault(n) { var sv = svcOf(n); return sv && sv.repDays > 0 ? isoPlus(isoNow(), sv.repDays) : ""; }
  function repLabel(iso) { var j = g2j(iso); return wdOf(iso) + " " + toolFa(j[2]) + " " + MON[j[1] - 1] + " " + toolFa(j[0]); }
  function addMonths(iso, n) {
    var j = g2j(iso), y = j[0], m = j[1] + n, d = j[2]; y += Math.floor((m - 1) / 12); m = ((m - 1) % 12 + 12) % 12 + 1;
    var out = j2g(y, m, d), k = 0; while (g2j(out)[1] !== m && k++ < 4) { d--; out = j2g(y, m, d); } return out;
  }
  function billTop() {   // ۶ خدمت پرکاربرد (از فاکتورهای قبلی؛ وگرنه ترتیب تعرفه)
    var cnt = {}; invItems.forEach(function (v) { (v.items || []).forEach(function (x) { cnt[x.name] = (cnt[x.name] || 0) + 1; }); });
    return billRows.map(function (r, i) { return { i: i, c: cnt[r.name] || 0 }; }).sort(function (a, b) { return b.c - a.c || a.i - b.i; }).slice(0, 6).map(function (x) { return x.i; });
  }
  function svcIcon(n) {
    n = String(n || ""); var ic = "";
    if (/pcr|ژن|ژنتیک/i.test(n)) ic = "🧬"; else if (/خون.?گیری/.test(n)) ic = "🩸"; else if (/رادیو|اشعه|سونوگرافی|ایکس.?ری|x.?ray/i.test(n)) ic = "🩻";
    else if (/آزمایش|cbc|cbt|ادرار|مدفوع/i.test(n)) ic = "🧪"; else if (/میکروسکوپ|اسمیر|کشت|سیتولوژی|پوست.?تراشی/.test(n)) ic = "🔬";
    else if (/کیت|تشخیص/.test(n)) ic = "🦠"; else if (/ناخن/.test(n)) ic = "💅🏽"; else if (/پانسمان|بخیه|زخم|باند|چسب/.test(n)) ic = "🩹"; else if (/واکسن|تزریق|سرم/.test(n)) ic = "💉";
    else if (/ضد.?انگل|دارو|قرص|شربت|پماد|قطره/.test(n)) ic = "💊"; else if (/ویزیت|معاینه|چکاپ|مشاوره/.test(n)) ic = "🩺";
    var sp = /سگ/.test(n) ? "🐶" : /گربه/.test(n) ? "🐱" : ""; return ic + sp;
  }
  function billList() {
    var el = ptBox().querySelector("[data-hb-blist]"); if (!el) return; var qn = billQ.toLowerCase(), top = billTop(), idx = [];
    var sct = el.scrollTop;
    var dt = billTab === "drug", on1 = [], off1 = []; billRows.forEach(function (r, i) { if (r.on) on1.push(i); else if (!!r.drug === dt && (qn ? r.name.toLowerCase().indexOf(qn) > -1 : (dt || billAll || top.indexOf(i) > -1))) off1.push(i); });
    off1.sort(function (a, b) { return (billRows[a].auto ? 1 : 0) - (billRows[b].auto ? 1 : 0); }); idx = on1.concat(off1);
    var svSum = ""; if (dt) { var sk = idx.filter(function (i) { return billRows[i].on && !billRows[i].drug && !billRows[i].auto; }); if (sk.length) { idx = idx.filter(function (i) { return sk.indexOf(i) < 0; }); svSum = '<button type="button" class="hb-svsum" data-hb-btabgo="svc"><span>خدمات انتخاب‌شده: ' + toolFa(sk.length) + " مورد · " + money(sk.reduce(function (t, i) { return t + billRows[i].qty * billRows[i].price; }, 0)) + "</span><b>مشاهده ◀</b></button>"; } }
    var hidden = dt ? 0 : billRows.filter(function (r) { return !r.drug && !r.on; }).length - off1.length, exact = dt || billRows.some(function (r) { return r.name.toLowerCase() === qn; });
    el.innerHTML = '<div class="hb-blhead"><span>خدمت</span><span>قیمت</span><span>تعداد</span><span>جمع</span></div>' + svSum + idx.map(function (i) {
      var r = billRows[i];
      if (r.auto) return '<div class="hb-blr hb-blauto"><div class="hb-blmain"><span class="hb-bln">💊 ' + esc(r.name) + '<small class="hb-blst">خودکار با: ' + esc(r.autoBy.length ? r.autoBy.join("، ") : "خدمتی تعریف نشده") + "</small></span></div></div>";
      var row = '<div class="hb-blr' + (r.on ? " on" : "") + (r.drug ? " hb-bldrug" : "") + '"><input type="checkbox" class="hb-bck" data-hb-bon="' + i + '"' + (r.on ? " checked" : "") + ' tabindex="-1"><div class="hb-blmain" role="button" data-hb-bmain="' + i + '"><span class="hb-bln">' + (r.drug ? '<i class="hb-sic">💊</i> ' : svcIcon(r.name) ? '<i class="hb-sic">' + svcIcon(r.name) + "</i> " : "") + esc(r.name) + (r.drug ? '<small class="hb-blst">موجودی ' + toolFa(r.max) + " " + esc(r.unit || "") + "</small>" : "") + '</span></div><span class="hb-blpr" data-hb-bp="' + i + '">' + (r.price ? grp3(r.price) : "۰") + '</span><div class="hb-blqs"><button type="button" class="hb-qb" data-hb-qm="' + i + '" aria-label="کم">−</button><input class="hb-blq" type="text" inputmode="numeric" data-hb-bq="' + i + '" value="' + r.qty + '"><button type="button" class="hb-qb" data-hb-qp="' + i + '" aria-label="زیاد">+</button></div><b class="hb-blt" data-hb-blt="' + i + '"></b></div>';
      if (r.on && needsRep(r.name)) row += '<div class="hb-blrep' + (r.rep ? " ok" : "") + (r.rep && !r.repOpen ? " hb-brc" : "") + '" data-hb-brep="' + i + '"><div class="hb-brh"><b>📅 تاریخ تکرار «' + esc(r.name) + '»</b><span class="hb-brv">' + (r.rep ? esc(repLabel(r.rep)) : "⚠️ انتخاب نشده (الزامی)") + '</span></div><div class="hb-brq"><button type="button" data-hb-rpq="1" data-i="' + i + '">۱ ماه بعد</button><button type="button" data-hb-rpq="3" data-i="' + i + '">۳ ماه بعد</button><button type="button" data-hb-rpq="12" data-i="' + i + '">۱ سال بعد</button></div><div class="jd" data-pjd="br' + i + '"></div></div>';
      return row;
    }).join("")
      + (!idx.length && qn ? '<p class="hb-qmsg">' + (dt ? "دارویی با این نام در داروخانه موجود نیست." : "خدمتی با این نام در تعرفه‌ها نیست.") + "</p>" : "") + (dt && !off1.length && !qn ? '<p class="hb-qmsg">دارویی با موجودی در داروخانه نیست.</p>' : "")
      + (billQ && !exact ? '<button type="button" class="btn small ghost hb-bman" data-hb-bman>＋ افزودن «' + esc(billQ) + '» به‌صورت دستی</button>' : "")
      + (!qn && !billAll && hidden > 0 ? '<button type="button" class="btn small ghost hb-bman" data-hb-ball>همهٔ خدمات (' + toolFa(billRows.length) + ")</button>" : "");
    el.scrollTop = billTop0 ? 0 : sct; billTop0 = false;
    billJd = {}; idx.forEach(function (i) {
      var r = billRows[i], c = el.querySelector('[data-pjd="br' + i + '"]'); if (!c) return;
      var jd = initJd(c, { optional: true, minY: 0, maxY: 2 }); jd.set(r.rep || ""); billJd[i] = jd;
      c.addEventListener("change", function () { r.rep = jd.get() || ""; billRepUI(i); });
    });
  }
  function billRepUI(i) { var e0 = ptBox().querySelector("[data-hb-berr]"); if (e0) e0.hidden = true; var el = ptBox().querySelector('[data-hb-brep="' + i + '"]'), r = billRows[i]; if (!el || !r) return; el.classList.toggle("ok", !!r.rep); if (r.rep) r.repOpen = false; el.classList.toggle("hb-brc", !!r.rep && !r.repOpen); el.classList.remove("bad"); el.querySelector(".hb-brv").textContent = r.rep ? repLabel(r.rep) : "⚠️ انتخاب نشده (الزامی)"; }
  function billShow(disc, note) {
    var box = ptBox(), v = billV; billQ = ""; billAll = true; billPct = false;
    box.innerHTML = '<div class="hb-ptform hb-bill"><div class="hb-blhdr"><button type="button" class="btn small ghost hb-blbk" data-hb-blback>→ برگشت</button><h3 class="hb-pth">💳 صورتحساب «' + esc(v.name) + '»</h3>' + (billRows.some(function (r) { return r.drug; }) ? '<div class="seg hb-btabs"><button type="button" class="btn small primary" data-hb-btab="svc">🩺 خدمات</button><button type="button" class="btn small ghost" data-hb-btab="drug">💊 داروخانه (' + toolFa(billRows.filter(function (r) { return r.drug && !r.auto; }).length) + ")</button></div>" : "") + '</div><input type="search" class="hb-bsearch" data-hb-bsearch autocomplete="off" placeholder="🔎 جستجوی خدمت (لمس نام خدمت = یکی اضافه)"><div class="hb-bl" data-hb-blist></div>'
      + (hasClin(v.note) ? "" : '<div class="hb-emptywarn" data-hb-ewarn><span title="تا کامل نشود، فاکتور به پذیرش نمی‌رود">⚠️ پروندهٔ این مراجعه خالی است</span><button type="button" class="btn small" data-hb-fillrec>📝 تکمیل پرونده</button></div>')
      + '<p class="hb-err" data-hb-berr hidden></p><div class="hb-blbar"><div class="hb-bsum"><div class="hb-bc hb-bc1"><span>جمع</span><b data-hb-bsub></b></div><div class="hb-bc hb-bc2"><span>تخفیف</span><span class="hb-bdw"><input type="text" inputmode="numeric" dir="ltr" data-hb-bdisc value="' + (disc ? grp3(disc) : "") + '"><button type="button" class="hb-bdm1" data-hb-bdm><i class="on">تومان</i> / <i>درصد</i></button></span><small data-hb-bdhint></small></div><div class="hb-bc hb-bc3"><label class="hb-bstax"><input type="checkbox" data-hb-btax' + (billTax ? " checked" : "") + '> مالیات ۱۰٪</label><b data-hb-btx></b></div><div class="hb-bc hb-bc4 hb-bsn"><span>نهایی</span><b data-hb-bfin></b></div></div><div class="hb-bact"><span class="hb-bag"><button type="button" class="btn small ghost" data-hb-bfree>تخفیف کامل</button><button type="button" class="btn small ghost hb-bnb' + (note ? " has" : "") + '" data-hb-bnopen>📝 توضیح' + (note ? " ✔" : "") + '</button></span><button type="button" class="btn primary" data-hb-bsend>📤 ارسال به پذیرش</button><button type="button" class="btn small ghost" data-hb-blater>⏭ بعداً</button></div><div class="hb-bnm" data-hb-bnm hidden><div class="hb-bnbox"><label>توضیح (اختیاری)</label><input type="text" maxlength="200" data-hb-bnote value="' + esc(note || "") + '"><button type="button" class="btn primary small" data-hb-bnok>تأیید</button></div></div></div></div>' + "</div>";
    billList(); billCalc(); syncBillMode();
    try { var hd = document.querySelector(".hb-staffhdr"); window.scrollTo(0, Math.max(0, box.getBoundingClientRect().top + window.pageYOffset - (hd ? hd.offsetHeight : 60) - 6)); } catch (e) {}
    setTimeout(billFit, 30); setTimeout(billFit, 300);
  }
  function syncBillMode() { document.documentElement.classList.toggle("hb-billmode", ptMode === "bill" && !!root.getAttribute("data-dview") && root.getAttribute("data-dview") === "pt"); }
  function billFit() {
    if (!document.documentElement.classList.contains("hb-billmode")) return; var l = q("[data-hb-blist]"), bar = q(".hb-blbar"); if (!l || !bar) return;
    if ((window.innerWidth || document.documentElement.clientWidth) >= 760) { try { window.scrollTo(0, 0); } catch (e0) {} }
    l.style.height = "auto"; l.style.maxHeight = "none"; var top = l.getBoundingClientRect().top, ih = window.innerHeight || document.documentElement.clientHeight;
    var er0 = q("[data-hb-berr]"), eh = er0 && !er0.hidden ? er0.offsetHeight + 8 : 0, ew = q("[data-hb-ewarn]"); l.style.height = Math.max(170, ih - top - bar.offsetHeight - (ew ? ew.offsetHeight + 10 : 0) - eh - 14) + "px";
  }
  var billDraft = null;
  function billSnapshot() { billRead(); var bx = ptBox(); billDraft = { vid: billV.id, pkey: billV.pkey, qv: billV, rows: billRows, inv: billV._inv || null, disc: billDisc(bx), note: (bx.querySelector("[data-hb-bnote]") || {}).value || "", tax: !!(bx.querySelector("[data-hb-btax]") || {}).checked }; }
  function billResume() { var d = billDraft; if (!d) return; billDraft = null; var vis = ptItems.filter(function (x) { return x.id === d.vid; })[0] || d.qv; vis._inv = d.inv; billV = vis; billRows = d.rows; billTax = d.tax; ptCur = d.pkey; ptEditV = null; ptMode = "bill"; if (root.getAttribute("data-dview") !== "pt") dview("pt"); billShow(d.disc, d.note); }
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest) return;
    if (t.closest("[data-hb-fillrec]")) { e.preventDefault(); if (!billV) return; billSnapshot(); var vis = ptItems.filter(function (x) { return x.id === billDraft.vid; })[0]; if (!vis) { billDraft = null; return toast("⚠️ مراجعه پیدا نشد."); } ptCur = vis.pkey; ptMode = "file"; ptTab = ""; ptEditV = vis; ptShow(); try { var f = q("[data-hb-ptvt]"); if (f) f.scrollIntoView({ block: "start" }); window.scrollBy(0, -90); } catch (e1) {} return; }
    if (t.closest("[data-hb-billresume]")) { e.preventDefault(); billResume(); }
  });
  window.addEventListener("resize", function () { setTimeout(billFit, 60); }); window.addEventListener("orientationchange", function () { setTimeout(billFit, 300); });
  var billBackId = "", billBackView = "";
  function billBackInv() { var id = billBackId; billBackId = ""; billRet = "today"; ptMode = "list"; ptEditV = null; busyGo(true, "invEditOpen"); invLoad(function () { busyEnd(true); invOpenId = invItems.some(function (x) { return x.id === id; }) ? id : ""; dview("today"); try { window.scrollTo(0, 0); } catch (e) {} }); }
  function billDone() { billDraft = null; billV = null; if (billRet === "inv") { billBackInv(); return; } if (billRet === "file") { billRet = "today"; ptMode = "file"; ptTab = "inv"; ptShow(); try { window.scrollTo(0, 0); } catch (e) {} } else ptToToday(); }
  document.addEventListener("click", function (e) { var t = e.target; if (!t.closest) return; var b = t.closest("[data-hb-bdm]"); if (!b) return; e.preventDefault(); billPct = !billPct; b.classList.toggle("pct", billPct); [].forEach.call(b.querySelectorAll("i"), function (x, k) { x.classList.toggle("on", (k === 1) === billPct); }); var inp = ptBox().querySelector("[data-hb-bdisc]"); if (inp) inp.value = ""; billCalc(); });
  function billSet(i, qty) { billRead(); var r = billRows[i]; if (!r || r.auto) return; if (r.drug && r.max != null && qty > r.max) { qty = r.max; toast("⚠️ موجودی «" + r.name + "» فقط " + toolFa(r.max) + " " + (r.unit || "") + " است."); } if (qty <= 0) { r.on = false; r.qty = 1; } else { if (!r.on) { billTop0 = true; if (!r.drug && !r.rep && needsRep(r.name)) r.rep = repDefault(r.name); } r.on = true; r.qty = Math.min(99, qty); } billList(); billCalc(); }
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest || !t.closest(".hb-bill")) return;
    var tg0 = t.closest("[data-hb-btabgo]"); if (tg0) { var rt0 = ptBox().querySelector('.hb-btabs [data-hb-btab="svc"]'); if (rt0) rt0.click(); return; }
    var tb0 = t.closest("[data-hb-btab]"); if (tb0) { e.preventDefault(); billRead(); billTab = tb0.getAttribute("data-hb-btab"); billQ = ""; [].forEach.call(document.querySelectorAll("[data-hb-btab]"), function (x) { var on = x === tb0; x.classList.toggle("primary", on); x.classList.toggle("ghost", !on); }); var sI = ptBox().querySelector("[data-hb-bsearch]"); if (sI) { sI.value = ""; sI.placeholder = billTab === "drug" ? "🔎 جستجوی دارو (لمس نام = یکی اضافه)" : "🔎 جستجوی خدمت (لمس نام خدمت = یکی اضافه)"; } billTop0 = true; billList(); return; }
    var b = t.closest("[data-hb-qm],[data-hb-qp]");
    if (b) { e.preventDefault(); var i = +(b.getAttribute("data-hb-qm") || b.getAttribute("data-hb-qp")); billRead(); var r = billRows[i]; if (r) billSet(i, (r.on ? r.qty : 0) + (b.hasAttribute("data-hb-qp") ? 1 : -1)); return; }
    var m = t.closest("[data-hb-bmain]"); if (m) { var k = +m.getAttribute("data-hb-bmain"); billRead(); var rr = billRows[k]; if (rr) billSet(k, (rr.on ? rr.qty : 0) + 1); }
  });
  document.addEventListener("input", function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute("data-hb-bq")) { var dg = faDigits(t.value).replace(/[^0-9]/g, ""); t.value = dg ? String(Math.min(99, +dg)) : ""; } });
  function billRead() { var box = ptBox(); billRows.forEach(function (r, i) { var c = box.querySelector('[data-hb-bon="' + i + '"]'); if (!c) return; r.on = c.checked; var qe = box.querySelector('[data-hb-bq="' + i + '"]'), pe = box.querySelector('[data-hb-bp="' + i + '"]'); if (qe) r.qty = Math.max(1, Math.min(r.drug && r.max != null ? Math.max(1, r.max) : 99, numIn(qe.value) || 1));  var nm = box.querySelector('[data-hb-bn="' + i + '"]'); if (nm) r.name = nm.value.trim(); }); }
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest || !t.closest(".hb-bill")) return; var bx = ptBox(), m = bx.querySelector("[data-hb-bnm]"); if (!m) return;
    if (t.closest("[data-hb-bnopen]")) { m.hidden = false; var ni = m.querySelector("input"); try { ni.focus(); } catch (e1) {} return; }
    if (t.closest("[data-hb-bnok]") || t === m) { m.hidden = true; var b = bx.querySelector("[data-hb-bnopen]"), v = (bx.querySelector("[data-hb-bnote]") || {}).value || ""; if (b) { b.classList.toggle("has", !!v.trim()); b.textContent = "📝 توضیح" + (v.trim() ? " ✔" : ""); } setTimeout(billFit, 20); }
  });
  function billSub() { var sub = 0; billRows.forEach(function (r) { if (r.on) sub += r.qty * r.price; }); return sub; }
  function billDisc(box) { var sub = billSub(), n = numIn((box.querySelector("[data-hb-bdisc]") || {}).value), d = billPct ? Math.round(sub * Math.min(100, n) / 100) : n; return Math.max(0, Math.min(sub, d)); }
  function billCalc() {
    billRead(); var box = ptBox(), sub = billSub(), d = billDisc(box), tx = (box.querySelector("[data-hb-btax]") || {}).checked ? Math.round((sub - d) * 0.1) : 0;
    function set(k, h) { var e = box.querySelector("[data-hb-" + k + "]"); if (e) e.textContent = h; }
    set("bsub", money(sub)); set("btx", tx ? money(tx) : "۰ تومان"); var tb = box.querySelector("[data-hb-btx]"); if (tb) tb.classList.toggle("dim", !tx); set("bfin", money(sub - d + tx)); set("bdhint", billPct && d ? "= " + money(d) : "");
    [].forEach.call(box.querySelectorAll(".hb-blr"), function (l) { var ck = l.querySelector("[data-hb-bon]"); l.classList.toggle("on", !!(ck && ck.checked)); });
    billRows.forEach(function (r, i) { var lt = box.querySelector('[data-hb-blt="' + i + '"]'); if (lt) lt.textContent = r.on ? money(r.qty * r.price) : ""; });
  }
  function billSave(free, why) {
    billRead(); var box = ptBox(), v = billV, er = box.querySelector("[data-hb-berr]"), on = billRows.filter(function (r) { return r.on && r.name; });
    var items = on.map(function (r) { var o = { name: r.name, qty: r.qty, price: r.price }; if (r.rep) o.rep = r.rep; if (r.item) o.item = r.item; return o; });
    if (!free && !items.length) { er.textContent = "حداقل یک خدمت انتخاب کنید یا «تخفیف کامل» را بزنید."; er.hidden = false; return; }
    if (!v._inv && !hasClin(v.note)) { er.hidden = true; var ew2 = box.querySelector("[data-hb-ewarn]"); if (ew2) { ew2.classList.add("bad"); ew2.querySelector("span").textContent = "⚠️ پروندهٔ این مراجعه خالی است؛ ابتدا «تکمیل پرونده» را بزنید، بعد فاکتور ارسال می‌شود."; } setTimeout(billFit, 20); return; }
    var miss = on.filter(function (r) { return !r.drug && needsRep(r.name) && !r.rep; })[0];
    if (miss) { var mi = billRows.indexOf(miss), me = box.querySelector('[data-hb-brep="' + mi + '"]'); er.textContent = "تاریخ تکرار «" + miss.name + "» را انتخاب کنید (برای پیامک یادآور لازم است)."; er.hidden = false; if (me) { me.classList.add("bad"); try { me.scrollIntoView({ block: "center" }); } catch (e) {} } return; }
    var note = (box.querySelector("[data-hb-bnote]") || {}).value || ""; if (free && why) note = (note ? note + " · " : "") + "تخفیف کامل: " + why;
    er.hidden = true; [].forEach.call(box.querySelectorAll(".hb-bill .btn"), function (b) { b.disabled = true; });
    api({ a: "invSave", t: tokGet(), v: { id: v._inv ? v._inv.id : "", vid: v.id, pkey: v.pkey, name: v.name, owner: ((ptEff(ptGroup(v.pkey)).otitle || "") + " " + (v.owner || "")).trim(), phone: v.phone, date: v.date || isoNow(), items: items, disc: billDisc(box), tax: (box.querySelector("[data-hb-btax]") || {}).checked ? 1 : 0, free: free ? 1 : 0, note: note } }).then(function (j) { try { if (j && j.ok && j.item && Number(j.item.disc) > 0) dlogAdd(v.pkey, { amt: Number(j.item.disc), inv: j.item.id, ok: 1, dept: "" }); } catch (e6) {}
      [].forEach.call(box.querySelectorAll(".hb-bill .btn"), function (b) { b.disabled = false; });
      if (!j.ok) { er.textContent = errMsg(j.err); er.hidden = false; return; }
      invItems = invItems.filter(function (x) { return x.id !== j.item.id; }); invItems.unshift(j.item);
      toast(free ? "✅ فاکتور با تخفیف کامل به پذیرش رفت" : "📤 صورتحساب " + money(j.item.total) + " به پذیرش رفت"); if (!hasClin(v.note)) setTimeout(function () { toast("⚠️ پروندهٔ این مراجعه خالی است؛ برای تسویه‌حساب توسط پذیرش، پرونده را تکمیل کنید.", 9000); }, 1500); billDone();
    });
  }
  document.addEventListener("input", function (e) { if (!(e.target && e.target.closest && e.target.closest(".hb-bill"))) return; if (e.target.hasAttribute("data-hb-bsearch")) { billRead(); billQ = faDigits(e.target.value).trim(); billList(); return; } billCalc(); });
  document.addEventListener("change", function (e) { if (!(e.target && e.target.closest && e.target.closest(".hb-bill"))) return; billCalc(); if (e.target.hasAttribute("data-hb-bon")) billList(); });
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest || !t.closest(".hb-bill")) return;
    if (t.closest("[data-hb-bman]") && billQ) { billRead(); var pr = prompt("قیمت «" + billQ + "» (تومان):", ""); if (pr === null) return; billRows.unshift({ name: billQ, price: numIn(pr), qty: 1, on: true }); billQ = ""; var si = ptBox().querySelector("[data-hb-bsearch]"); if (si) si.value = ""; billList(); billCalc(); return; }
    if (t.closest("[data-hb-ball]")) { billRead(); billAll = true; billList(); return; }
    var rh = t.closest(".hb-blrep.hb-brc .hb-brh"); if (rh) { var rp = rh.closest("[data-hb-brep]"), ri0 = +rp.getAttribute("data-hb-brep"); if (billRows[ri0]) billRows[ri0].repOpen = true; rp.classList.remove("hb-brc"); return; }
    var rq = t.closest("[data-hb-rpq]"); if (rq) { billRead(); var ri = +rq.getAttribute("data-i"), rr = billRows[ri]; if (rr) { rr.repOpen = false; rr.rep = addMonths((billV && billV.date) || isoNow(), +rq.getAttribute("data-hb-rpq")); billList(); billCalc(); var e1 = ptBox().querySelector("[data-hb-berr]"); if (e1) e1.hidden = true; } return; }
    if (t.closest("[data-hb-bsend]")) return billSave(false);
    if (t.closest("[data-hb-bfree]")) { var why = prompt("دلیل تخفیف کامل (مثلاً: پیگیری رایگان):", "پیگیری رایگان"); if (why === null) return; return billSave(true, why); }
    if (t.closest("[data-hb-blater]")) { billDraft = null; billV = null; if (billRet === "inv") { billBackInv(); return; } ptToToday(); }
    if (t.closest("[data-hb-blback]")) { billDraft = null; billV = null; if (billRet === "inv") { billBackInv(); return; } billRet = "today"; ptMode = "file"; ptShow(); return; }
  });
  // فاکتور و دریافت وجه (پذیرش و دکتر)
  var invOpenId = "", invFrom = "";
  function invWho(v) { var o = String(v.owner || "").trim(), m = /^(خانم|آقای|آقا)\s+(.*)$/.exec(o), t = m ? (m[1] === "آقا" ? "آقای" : m[1]) : "آقای / خانم", n = m ? m[2] : o; return t + (n ? " " + n : ""); }
  var fnoTried = false;
  function invPanel() {
    var v = invItems.filter(function (x) { return x.id === invOpenId; })[0], el = q("[data-hb-invpanel]"); if (!el) return; if (!v) { el.innerHTML = ""; if (el.parentNode) el.parentNode.classList.remove("hb-invonly"); return; }
    var rem = v.total - v.paid;
    if (!fnoTried && !ptItems.length) { fnoTried = true; api({ a: "patList", t: tokGet() }).then(function (j2) { if (j2 && j2.ok) { ptItems = j2.items || []; ptLoaded = true; invPanel(); } }); }
    var fn0 = fnoOfPk(v.pkey);
    el.innerHTML = '<div class="hb-inv"><div class="hb-invh"><div class="hb-invm"><div class="hb-invr"><b>' + esc(invWho(v)) + "</b><span>تاریخ: " + esc(fd(v.date)) + '</span></div><div class="hb-invr"><span>نام پت: <b>' + esc(v.name) + "</b></span><span>شمارهٔ فاکتور: " + esc(v.id) + "</span>" + (fn0 ? "<span>شمارهٔ پرونده: " + esc(fn0) + "</span>" : "") + '</div></div><button type="button" class="btn small ghost" data-hb-invclose>→ برگشت</button></div><hr class="hb-invsep"><table class="hb-invt"><tr><th>خدمت</th><th>تعداد</th><th>مبلغ</th></tr>'
      + v.items.map(function (r) { return "<tr><td>" + esc(r.name) + (r.rep ? '<small class="hb-invrp">تکرار: ' + esc(repLabel(r.rep)) + "</small>" : "") + "</td><td>" + toolFa(r.qty) + "</td><td>" + money(r.qty * r.price) + "</td></tr>"; }).join("")
      + "</table>" + (v.disc ? '<p class="hb-invl"><span>تخفیف</span><span>− ' + money(v.disc) + "</span></p>" : "") + (v.tax ? '<p class="hb-invl"><span>مالیات ۱۰٪</span><span>' + money(v.tax) + "</span></p>" : "") + '<p class="hb-invl hb-invtot"><span>مبلغ کل</span><span>' + money(v.total) + "</span></p>" + (v.paid ? '<p class="hb-invl"><span>پرداخت‌شده</span><span>' + money(v.paid) + "</span></p>" : "") + (v.note ? '<p class="hb-mut">' + esc(v.note) + "</p>" : "")
      + ivsHtml(v) + (v.status === "paid" ? '<p class="hb-invok">✅ تسویه شد' + (v.method ? " · " + esc(v.method) : "") + "</p>" : v.status === "free" ? '<p class="hb-invok">تخفیف کامل</p>' : '<div class="hb-invpay"><div class="hb-invtd"><label class="hb-invtax"' + (can("inv_issue") ? "" : " hidden") + '><input type="checkbox" data-hb-invtax' + (Number(v.tax) > 0 ? " checked" : "") + '> مالیات ۱۰٪</label><button type="button" class="btn small ghost" data-hb-invdisc>🏷 تخفیف' + (v.disc ? " (" + money(v.disc) + ")" : "") + '</button></div><div class="seg hb-invpm" data-seg="hb-pm">' + ["نقد", "کارت", "کارت‌به‌کارت"].map(function (m, i) { return '<button type="button"' + (i === 1 ? ' class="on"' : "") + ' data-v="' + m + '">' + m + "</button>"; }).join("") + '</div><button type="button" class="btn primary hb-invbig" data-hb-invpay>' + (v.date < isoNow() ? "💰 پرداخت بدهی" : "💰 دریافت") + ' · ' + money(rem) + '</button><div class="hb-invrc" data-hb-invpart hidden><input type="text" inputmode="numeric" dir="ltr" data-hb-invamt aria-label="مبلغ دریافتی" value="' + (rem ? grp3(rem) : "") + '"></div><button type="button" class="hb-invlink" data-hb-invpartb>پرداخت قسمتی</button></div>')
      + '</div><div class="hb-invbar"><div class="hb-invacts hb-invsm"><button type="button" class="btn small ghost" data-hb-invshare>📤 ارسال تصویر</button><button type="button" class="btn small ghost" data-hb-invcopy>📋 کپی</button><button type="button" class="btn small ghost" data-hb-invprint>🖨 چاپ</button></div>' + ((!SECP || (can("c_debtedit") && (v.status === "pending" || v.status === "partial"))) ? '<div class="hb-invacts hb-invsm"><button type="button" class="btn small ghost" data-hb-invedit>✏️ ویرایش فاکتور</button>' + (SECP ? "" : '<button type="button" class="btn small ghost" data-hb-invdate>📅 تغییر روز</button><button type="button" class="btn small ghost hb-danger" data-hb-invvoid>🚫 باطل کردن</button>') + "</div>" : "") + "</div>";
    if (el.parentNode && el.parentNode === todayBox()) el.parentNode.classList.add("hb-invonly");
    try { el.scrollIntoView({ block: "start" }); window.scrollBy(0, -140); } catch (e) {}
  }
  function invPrint(v) {
    var w = window.open("", "_blank"); if (!w) return toast("⚠️ مرورگر اجازهٔ باز کردن پنجرهٔ چاپ را نداد.");
    var f = location.origin + location.pathname.replace(/[^/]*$/, "") + "fonts/Vazirmatn-";
    w.document.write('<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>فاکتور ' + esc(v.name) + '</title><style>@font-face{font-family:V;src:url(' + f + 'Regular.woff2)}@font-face{font-family:V;font-weight:700;src:url(' + f + 'Bold.woff2)}body{font-family:V,Tahoma,sans-serif;max-width:560px;margin:24px auto;padding:0 16px;color:#111}h1{font-size:18px;text-align:center;margin:0 0 4px}.s{text-align:center;color:#555;font-size:13px;margin-bottom:16px}.r{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:14px;margin:4px 0}.r:last-of-type{margin-bottom:14px}table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:7px 4px;border-bottom:1px solid #ddd;text-align:right}td:last-child,th:last-child{text-align:left}.t{display:flex;justify-content:space-between;margin:6px 0;font-size:14px}.g{font-size:17px;font-weight:700;border-top:2px solid #111;padding-top:8px}.f{margin-top:24px;text-align:center;font-size:12px;color:#666}</style></head><body>'
      + "<h1>کلینیک دامپزشکی دکتر نیلوفر مساوات</h1><div class=\"s\">فاکتور " + esc(fd(v.date)) + " · " + esc(v.id) + "</div><div class=\"r\"><b>" + esc(v.name) + "</b>" + (fnoOfPk(v.pkey) ? "<span>شمارهٔ پرونده: " + esc(fnoOfPk(v.pkey)) + "</span>" : "") + "</div><div class=\"r\"><span>سرپرست: " + esc(String(v.owner || "").replace(/^(خانم|آقای|آقا)\s+/, "").trim() || "—") + "</span></div><table><tr><th>خدمت</th><th>تعداد</th><th>مبلغ</th></tr>"
      + v.items.map(function (r) { return "<tr><td>" + esc(r.name) + "</td><td>" + toolFa(r.qty) + "</td><td>" + money(r.qty * r.price) + "</td></tr>"; }).join("") + "</table>"
      + '<div class="t"><span>جمع خدمات</span><span>' + money(v.sub) + "</span></div>" + (v.disc ? '<div class="t"><span>تخفیف</span><span>− ' + money(v.disc) + "</span></div>" : "") + (v.tax ? '<div class="t"><span>مالیات بر ارزش افزوده ۱۰٪</span><span>' + money(v.tax) + "</span></div>" : "") + '<div class="t g"><span>مبلغ کل</span><span>' + money(v.total) + "</span></div>"
      + (v.paid ? '<div class="t"><span>پرداخت‌شده' + (v.method ? " (" + esc(v.method) + ")" : "") + "</span><span>" + money(v.paid) + "</span></div>" : "") + (v.total - v.paid > 0 && v.status !== "free" ? '<div class="t"><span>مانده</span><span>' + money(v.total - v.paid) + "</span></div>" : "")
      + (function () { var du = (Number(v.total) || 0) - (Number(v.paid) || 0), st = v.status === "paid" ? ["#e2f4ea", "#12684a", "✅ تسویه شد"] : v.status === "free" ? ["#e8f0fb", "#1f5aa6", "تخفیف کامل"] : du > 0 ? ["#fdeaea", "#b3261e", "بدهکار · مانده " + money(du)] : null; return st ? '<div style="margin-top:12px;padding:10px;text-align:center;font-weight:700;background:' + st[0] + ";color:" + st[1] + '">' + st[2] + "</div>" : ""; })()
      + '<div class="f">drniloofarmosavat.ir</div><script>setTimeout(function(){window.print()},500)<\/script></body></html>');
    w.document.close();
  }
  // ===== فاکتور به‌صورت تصویر (PNG) برای واتساپ =====
  function fnoOfPk(k) { var r = ptItems.filter(function (x) { return x.pkey === k && x.fno; })[0]; return r ? r.fno : ""; }
  function invBlob(v, cb) {
    var FONT = "Vazirmatn, Tahoma, sans-serif", W = 760, P = 36, RH = 66, lines = [];
    lines.push(["جمع خدمات", money(v.sub), 0]); if (v.disc) lines.push(["تخفیف", "− " + money(v.disc), 0]); if (v.tax) lines.push(["مالیات بر ارزش افزوده ۱۰٪", money(v.tax), 0]);
    lines.push(["مبلغ کل", money(v.total), 1]); if (v.paid) lines.push(["پرداخت‌شده" + (v.method ? " (" + v.method + ")" : ""), money(v.paid), 0]); if (v.status !== "paid" && v.status !== "free" && v.total - v.paid > 0) lines.push(["مانده", money(v.total - v.paid), 1]);
    var H = 301 + v.items.length * RH + lines.length * 52 + 150, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d");
    var go = function () {
      try { c.direction = "rtl"; } catch (e) {} c.fillStyle = "#fff"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#1f5aa6"; c.fillRect(0, 0, W, 120); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "700 34px " + FONT; c.fillText("کلینیک دامپزشکی دکتر نیلوفر مساوات", W / 2, 66); c.font = "400 22px " + FONT; c.fillText("فاکتور " + fd(v.date) + " · " + v.id, W / 2, 102);
      c.fillStyle = "#111"; c.textAlign = "right"; c.font = "700 30px " + FONT; var y = 176, fn = fnoOfPk(v.pkey); c.fillText(v.name || "—", W - P, y); if (fn) { c.font = "400 22px " + FONT; c.textAlign = "left"; c.fillStyle = "#555"; c.fillText("شمارهٔ پرونده: " + fn, P, y); c.textAlign = "right"; } y += 40; c.fillStyle = "#555"; c.font = "400 24px " + FONT; c.fillText("سرپرست: " + (String(v.owner || "").replace(/^(خانم|آقای|آقا)\s+/, "").trim() || "—"), W - P, y);
      y += 36; c.fillStyle = "#eef2f8"; c.fillRect(P, y, W - 2 * P, 50); c.fillStyle = "#334"; c.font = "700 22px " + FONT; c.textAlign = "right"; c.fillText("خدمت", W - P - 12, y + 33); c.textAlign = "center"; c.fillText("تعداد", W / 2 + 40, y + 33); c.textAlign = "left"; c.fillText("مبلغ", P + 12, y + 33); y += 50;
      v.items.forEach(function (r, k) {
        if (k % 2) { c.fillStyle = "#fafbfd"; c.fillRect(P, y, W - 2 * P, RH); }
        c.fillStyle = "#111"; c.font = "400 25px " + FONT; c.textAlign = "right"; c.fillText(r.name, W - P - 12, y + (r.rep ? 30 : 42)); if (r.rep) { c.fillStyle = "#1f5aa6"; c.font = "400 18px " + FONT; c.fillText("تکرار: " + repLabel(r.rep), W - P - 12, y + 56); }
        c.fillStyle = "#111"; c.font = "400 25px " + FONT; c.textAlign = "center"; c.fillText(toolFa(r.qty), W / 2 + 40, y + 42); c.textAlign = "left"; c.fillText(money(r.qty * r.price), P + 12, y + 42);
        c.strokeStyle = "#e3e9f2"; c.beginPath(); c.moveTo(P, y + RH); c.lineTo(W - P, y + RH); c.stroke(); y += RH;
      });
      y += 18; lines.forEach(function (l) { c.fillStyle = l[2] ? "#1f3b63" : "#444"; c.font = (l[2] ? "700 30px " : "400 25px ") + FONT; c.textAlign = "right"; c.fillText(l[0], W - P - 12, y + 34); c.textAlign = "left"; c.fillText(l[1], P + 12, y + 34); if (l[2] && l[0] === "مبلغ کل") { c.strokeStyle = "#1f5aa6"; c.lineWidth = 2; c.beginPath(); c.moveTo(P, y); c.lineTo(W - P, y); c.stroke(); c.lineWidth = 1; } y += 52; });
      { var due = (Number(v.total) || 0) - (Number(v.paid) || 0), st = v.status === "paid" ? ["#e2f4ea", "#12684a", "✅ تسویه شد"] : v.status === "free" ? ["#e8f0fb", "#1f5aa6", "تخفیف کامل"] : due > 0 ? ["#fdeaea", "#b3261e", "بدهکار · مانده " + money(due)] : null; if (st) { y += 6; c.fillStyle = st[0]; c.fillRect(P, y, W - 2 * P, 56); c.fillStyle = st[1]; c.textAlign = "center"; c.font = "700 28px " + FONT; c.fillText(st[2], W / 2, y + 38); y += 56; } }
      c.fillStyle = "#888"; c.textAlign = "center"; c.font = "400 20px " + FONT; c.fillText("drniloofarmosavat.ir", W / 2, H - 40);
      if (cv.toBlob) cv.toBlob(function (b) { cb(b); }, "image/png"); else { var u = cv.toDataURL("image/png").split(","), bin = atob(u[1]), arr = new Uint8Array(bin.length); for (var q0 = 0; q0 < bin.length; q0++) arr[q0] = bin.charCodeAt(q0); cb(new Blob([arr], { type: "image/png" })); }
    };
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("700 28px Vazirmatn"), document.fonts.load("400 25px Vazirmatn")]).then(go, go); else go();
  }
  function invMoveVisit(vq, nd) {
    var td = isoNow(), vis = ptItems.filter(function (x) { return x.id === vq.vid && x.date === td; })[0];
    if (!vis) { var l = ptItems.filter(function (x) { return x.pkey === vq.pkey && x.date === td; }); if (l.length === 1) vis = l[0]; }
    if (vis) api({ a: "patSave", t: tokGet(), id: vis.id, v: { name: vis.name, species: vis.species, breed: vis.breed, owner: vis.owner, phone: vis.phone, birth: vis.birth, sex: vis.sex, neut: vis.neut, otitle: vis.otitle, date: nd, reason: vis.reason, note: vis.note, follow: vis.follow, code: vis.code, pkey: vis.pkey } }).then(function (j) { if (j && j.ok) { vis.date = nd; if (todayBox()) todayRender(); } else toast("⚠️ انتقال ویزیت انجام نشد: " + errMsg(j && j.err), 7000); });
    var qd = qItems.filter(function (x) { return x.pkey === vq.pkey && x.date === td && x.status !== "cancelled"; }); qItems = qItems.filter(function (x) { return qd.indexOf(x) < 0; }); qd.forEach(function (x) { api({ a: "qSet", t: tokGet(), id: x.id, status: "cancelled" }); });
    apItems.filter(function (x) { return x.pkey === vq.pkey && x.date === td && x.status !== "cancelled" && isQueue(x); }).forEach(function (x) { api({ a: "apSet", t: tokGet(), id: x.id, status: "cancelled" }); x.status = "cancelled"; });
    setTimeout(function () { if (todayBox()) todayRender(); }, 400);
  }
  function discAsk(sub, init, cb) {
    var pct = false, m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
    m.innerHTML = '<div class="hb-bnbox"><label>🏷 تخفیف فاکتور</label><div class="seg hb-dseg"><button type="button" class="on" data-dm="amt">مبلغ (تومان)</button><button type="button" data-dm="pct">درصد (٪)</button></div><input type="text" inputmode="numeric" dir="ltr" data-hb-nain value="' + (Number(init) ? grp3(Number(init)) : "") + '" placeholder="۰"><small class="hb-mut" data-hb-dprev></small><input type="text" dir="ltr" class="hb-dcode" placeholder="کد تخفیف (به‌زودی)" disabled><small class="hb-mut">جمع خدمات: ' + money(sub) + ' · برای حذف تخفیف ۰ بزنید</small><div class="hb-askb"><button type="button" class="btn primary" data-hb-naok>تأیید</button><button type="button" class="btn ghost" data-hb-askno>انصراف</button></div></div>';
    var inp = m.querySelector("[data-hb-nain]"), pv = m.querySelector("[data-hb-dprev]"), val = function () { var n = Number(faDigits2(inp.value).replace(/[^\d]/g, "")) || 0; return pct ? Math.round(sub * Math.min(100, n) / 100) : Math.min(n, sub); };
    var upd = function () { pv.textContent = "تخفیف: " + money(val()) + " · مبلغ نهایی: " + money(Math.max(0, sub - val())); };
    inp.addEventListener("input", function () { var n = Number(faDigits2(inp.value).replace(/[^\d]/g, "")) || 0; if (pct && n > 100) n = 100; inp.value = n ? (pct ? String(n) : grp3(n)) : ""; upd(); });
    m.addEventListener("click", function (e) { var t = e.target, sb = t.closest && t.closest("[data-dm]"); if (sb) { pct = sb.getAttribute("data-dm") === "pct"; [].forEach.call(m.querySelectorAll("[data-dm]"), function (x) { x.classList.toggle("on", x === sb); }); inp.value = ""; upd(); try { inp.focus(); } catch (e0) {} return; } if (t.closest && t.closest("[data-hb-naok]")) { var v = val(); m.remove(); cb(String(v)); } else if (t === m || (t.closest && t.closest("[data-hb-askno]"))) m.remove(); });
    document.body.appendChild(m); upd(); setTimeout(function () { try { inp.focus(); inp.select(); } catch (e) {} }, 80);
  }
  function numAsk(title, hint, init, cb) {
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
    m.innerHTML = '<div class="hb-bnbox"><label>' + esc(title) + '</label><small class="hb-mut">' + esc(hint || "") + '</small><input type="text" inputmode="numeric" dir="ltr" data-hb-nain value="' + (Number(init) ? grp3(Number(init)) : "") + '" placeholder="۰"><div class="hb-askb"><button type="button" class="btn primary" data-hb-naok>تأیید</button><button type="button" class="btn ghost" data-hb-askno>انصراف</button></div></div>';
    var inp = m.querySelector("input");
    inp.addEventListener("input", function () { var n = Number(faDigits2(inp.value).replace(/[^\d]/g, "")) || 0; inp.value = n ? grp3(n) : ""; });
    m.addEventListener("click", function (e) { var t = e.target; if (t.closest && t.closest("[data-hb-naok]")) { var v = inp.value; m.remove(); cb(v); } else if (t === m || (t.closest && t.closest("[data-hb-askno]"))) m.remove(); });
    document.body.appendChild(m); setTimeout(function () { try { inp.focus(); inp.select(); } catch (e) {} }, 80);
  }
  function invImgView(du, v) {
    var m = document.createElement("div"); m.className = "hb-bnm hb-imgv"; m.setAttribute("data-hb-imgv", "");
    m.innerHTML = '<div class="hb-imgvb"><p class="hb-imgvt">🖼 تصویر فاکتور · برای ذخیره، انگشت را روی عکس نگه دارید و «ذخیرهٔ تصویر» را بزنید</p><img alt="فاکتور" src="' + du + '"><div class="hb-askb"><a class="btn primary" href="' + du + '" download="factor-' + esc(v.id) + '.png">⬇️ ذخیره</a>' + (v.phone ? '<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/' + waNum(v.phone) + '">💬 واتساپ</a>' : "") + '<button type="button" class="btn ghost" data-hb-imgvx>بستن</button></div></div>';
    m.addEventListener("click", function (e) { if (e.target === m || (e.target.closest && e.target.closest("[data-hb-imgvx]"))) m.remove(); });
    document.body.appendChild(m);
  }
  function invShare(v) {
    toast("در حال ساخت تصویر فاکتور…", 2500);
    invBlob(v, function (blob) {
      var file = null; try { file = new File([blob], "factor-" + v.id + ".png", { type: "image/png" }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) { navigator.share({ files: [file], title: "فاکتور " + v.name }).catch(function () {}); return; }
      var rd = new FileReader(); rd.onload = function () { invImgView(String(rd.result), v); }; rd.onerror = function () { toast("⚠️ ساخت تصویر نشد."); }; rd.readAsDataURL(blob);
    });
  }
  function invText(v) { var fn1 = fnoOfPk(v.pkey); return "فاکتور کلینیک دامپزشکی دکتر نیلوفر مساوات\n" + invWho(v) + " · تاریخ: " + fd(v.date) + "\nنام پت: " + v.name + " · شمارهٔ فاکتور: " + v.id + (fn1 ? " · شمارهٔ پرونده: " + fn1 : "") + "\n" + v.items.map(function (r) { return "- " + r.name + (r.qty > 1 ? " ×" + r.qty : "") + ": " + money(r.qty * r.price); }).join("\n") + (v.disc ? "\nتخفیف: " + money(v.disc) : "") + (v.tax ? "\nمالیات ۱۰٪: " + money(v.tax) : "") + "\nمبلغ کل: " + money(v.total) + (v.status === "paid" ? "\nپرداخت شد ✅" : ""); }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-invopen]"))) { e.preventDefault(); invOpenId = b.getAttribute("data-hb-invopen"); invFrom = "today"; if (!q("[data-hb-invpanel]")) { var tb = todayBox(); if (tb) tb.insertAdjacentHTML("afterbegin", '<div data-hb-invpanel></div>'); } invPanel(); return; }
    if (t.matches && t.matches("[data-hb-invtax]")) {
      var vt = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (!vt) return; var want = t.checked;
      if (vt.status !== "pending" && vt.status !== "partial") { t.checked = !want; return toast("⚠️ فاکتور تسویه‌شده را نمی‌شود تغییر داد."); }
      t.disabled = true;
      api({ a: "invSave", t: tokGet(), v: { id: vt.id, vid: vt.vid, pkey: vt.pkey, name: vt.name, owner: vt.owner, phone: vt.phone, date: vt.date, items: vt.items, disc: vt.disc || 0, tax: want ? 1 : 0, free: 0, note: vt.note || "" } }).then(function (j) {
        t.disabled = false; if (!j.ok || !j.item) { t.checked = !want; return toast("⚠️ " + (j.err === "auth" ? "اجازهٔ تغییر مالیات را ندارید." : errMsg(j.err)), 7000); }
        invItems = invItems.map(function (x) { return x.id === j.item.id ? j.item : x; }); toast(want ? "✅ مالیات اضافه شد · مبلغ جدید " + money(j.item.total) : "✅ مالیات حذف شد · مبلغ جدید " + money(j.item.total));
        try { dlogAdd(j.item.pkey, { amt: 0, tax: want ? 1 : 0, inv: j.item.id, ok: 1, dept: "" }); } catch (e6) {} invPanel(); invRefresh();
      });
      return;
    }
    if (t.closest("[data-hb-invdisc]")) { var vd = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (!vd) return; discAsk(vd.sub, vd.disc, function (dv) { var dn = Math.max(0, numIn(dv));
      api({ a: "invDisc", t: tokGet(), id: vd.id, disc: dn }).then(function (j) { if (!j.ok) return toast("⚠️ " + (j.err === "bad" ? "این تخفیف ممکن نیست (فاکتور تسویه شده یا مبلغ بیش از دریافتی‌هاست)." : errMsg(j.err)), 7000); invItems = invItems.map(function (x) { return x.id === j.item.id ? j.item : x; }); toast("✅ تخفیف ثبت شد · مبلغ جدید " + money(j.item.total)); try { var da = (Number(j.item.disc) || 0) - (Number(vd.disc) || 0); if (da > 0) dlogAdd(j.item.pkey, { amt: da, inv: j.item.id, ok: 1, dept: "" }); } catch (e6) {} invPanel(); invRefresh(); if (!q("[data-hb-invpanel]") && j.item) { /* پنل با todayRender بسته می‌شود */ invOpenId = j.item.id; var tb = todayBox(); if (tb && !q("[data-hb-invpanel]")) { tb.insertAdjacentHTML("afterbegin", '<div data-hb-invpanel></div>'); invPanel(); } } }); });
      return; }
    if (t.closest("[data-hb-invdate]")) {
      var vq = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (!vq) return; var tdq = isoNow(), op = "";
      for (var kq = 0; kq < 15; kq++) { var dq = isoPlus(tdq, -kq); op += '<option value="' + dq + '"' + (dq === vq.date ? " selected" : "") + ">" + (kq === 0 ? "امروز · " : kq === 1 ? "دیروز · " : "") + wdOf(dq) + " " + jLabel(dq) + "</option>"; }
      if (vq.date < isoPlus(tdq, -14)) op = '<option value="' + vq.date + '" selected>' + jLabel(vq.date) + " (فعلی)</option>" + op;
      var mq = document.createElement("div"); mq.className = "hb-bnm"; mq.setAttribute("data-hb-ask", "");
      mq.innerHTML = '<div class="hb-bnbox"><label>📅 روز کارِ این فاکتور</label><small class="hb-mut">درآمد فاکتور به این روز تعلق می‌گیرد، نه روز پرداخت. فقط وقتی هزینه با تأخیر ثبت شده استفاده کنید.</small><select data-hb-idsel dir="rtl">' + op + '</select><label class="hb-usck"><input type="checkbox" data-hb-idmv checked> ویزیتِ امروزِ همین پرونده را هم به آن روز ببر و از «مراجعین امروز» بردار (اگر روز فاکتور از قبل درست است، فقط همین را بزنید)</label><div class="hb-askb"><button type="button" class="btn primary" data-hb-idok>ثبت روز</button><button type="button" class="btn ghost" data-hb-askno>انصراف</button></div></div>';
      mq.addEventListener("click", function (e2) {
        var t2 = e2.target; if (t2.closest && t2.closest("[data-hb-idok]")) {
          var nd = mq.querySelector("[data-hb-idsel]").value, mv = mq.querySelector("[data-hb-idmv]").checked; mq.remove(); if (nd === vq.date) { if (mv && nd !== isoNow()) { invMoveVisit(vq, nd); toast("✅ ویزیت و لیست امروز به روز " + jLabel(nd) + " منتقل شد", 6000); } return; }
          api({ a: "invSave", t: tokGet(), v: { id: vq.id, vid: vq.vid, pkey: vq.pkey, name: vq.name, owner: vq.owner, phone: vq.phone, date: nd, items: vq.items, disc: vq.disc || 0, tax: Number(vq.tax) > 0 ? 1 : 0, free: vq.status === "free" ? 1 : 0, note: vq.note || "" } }).then(function (j) {
            if (!j || !j.ok) return toast("⚠️ " + errMsg(j && j.err), 7000);
            invItems = invItems.map(function (x) { return x.id === j.item.id ? j.item : x; }); toast("✅ روز فاکتور شد " + jLabel(j.item.date) + " · درآمد به همان روز منتقل شد", 6000); if (mv && nd !== isoNow()) invMoveVisit(vq, nd); invPanel(); invRefresh();
          });
        } else if (t2 === mq || (t2.closest && t2.closest("[data-hb-askno]"))) mq.remove();
      });
      document.body.appendChild(mq); return;
    }
    if (t.closest("[data-hb-invclose]")) { if (invFrom && invFrom !== "today" && root.getAttribute("data-dview") === "today") { var f0 = invFrom; invFrom = ""; invOpenId = ""; busyGo(true, "invBack"); setTimeout(function () { busyEnd(true); }, 350); dview(f0); return; } invOpenId = ""; invPanel(); [].forEach.call(document.querySelectorAll("[data-hb-pttabbox] [data-hb-invpanel]"), function (e) { if (e.parentNode) e.parentNode.removeChild(e); }); [].forEach.call(document.querySelectorAll(".hb-invc.open"), function (e) { e.classList.remove("open"); }); return; }
    if (t.closest("[data-hb-invvoid]")) {
      var vv = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (!vv) return;
      var why = prompt("فاکتور «" + vv.name + "» (" + money(vv.total) + ") باطل شود؟" + (vv.paid ? "\n⚠️ " + money(vv.paid) + " پرداخت شده؛ برگشت پول را جداگانه انجام دهید." : "") + "\nدلیل:", ""); if (why === null) return;
      api({ a: "invVoid", t: tokGet(), id: vv.id, why: why }).then(function (j) { if (!j.ok) return toast("⚠️ " + (j.err === "auth" ? "فقط دکتر می‌تواند فاکتور را باطل کند." : errMsg(j.err)), 7000); invItems = invItems.map(function (x) { return x.id === j.item.id ? j.item : x; }); invOpenId = ""; toast("✅ فاکتور باطل شد؛ در صورت نیاز صورتحساب تازه صادر کنید"); invRefresh(); });
      return;
    }
    if (t.closest("[data-hb-invprint]")) { var vp = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (vp) invPrint(vp); return; }
    if ((b = t.closest("[data-hb-unb]"))) { var uv = ptItems.filter(function (x) { return x.id === b.getAttribute("data-hb-unb"); })[0]; if (uv) { dview("pt"); billOpen(uv); } return; }
    if (t.closest("[data-hb-invshare]")) { var vs = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (vs) invShare(vs); return; }
    if (t.closest("[data-hb-invcopy]")) { var v0 = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (v0) { try { navigator.clipboard.writeText(invText(v0)); toast("✅ متن فاکتور کپی شد"); } catch (x) { prompt("متن فاکتور:", invText(v0)); } } return; }
    if ((b = t.closest("[data-hb-invpartb]"))) { var pb0 = q("[data-hb-invpart]"); if (pb0) { pb0.hidden = !pb0.hidden; if (!pb0.hidden) { var ia = q("[data-hb-invamt]"); try { ia.focus(); ia.select(); } catch (e) {} } } return; }
    if ((b = t.closest("[data-hb-invpay]"))) {
      var pbx = q("[data-hb-invpart]"), amt = pbx && !pbx.hidden ? numIn((q("[data-hb-invamt]") || {}).value) : ((invItems.filter(function (x) { return x.id === invOpenId; })[0] || {}).total - (invItems.filter(function (x) { return x.id === invOpenId; })[0] || {}).paid), m = segVal("hb-pm") || "کارت"; if (!amt) return toast("⚠️ مبلغ را بنویسید");
      if (!b._cf) { var bb0 = b; hbAsk((pbx && !pbx.hidden ? money(amt) + " با «" + m + "» دریافت شد؟" : "از تسویهٔ فاکتور (" + money(amt) + ") با «" + m + "» مطمئن هستید؟") + oldNote(invItems.filter(function (x) { return x.id === invOpenId; })[0]), "بله", function () { bb0._cf = 1; bb0.click(); bb0._cf = 0; }); return; }
      var iv9 = invItems.filter(function (x) { return x.id === invOpenId; })[0], doPay = function () {
      b.disabled = true; api({ a: "invPay", t: tokGet(), id: invOpenId, amount: amt, method: m }).then(function (j) { b.disabled = false; if (!j.ok) { if (j.err === "net") return payVerify(invOpenId, (iv9 && iv9.paid) || 0); return toast("⚠️ " + errMsg(j.err), 7000); } invItems = invItems.map(function (x) { return x.id === j.item.id ? j.item : x; }); toast(j.item.status === "paid" ? "✅ تسویه شد · " + money(j.item.total) : "✅ دریافت ثبت شد · مانده " + money(j.item.total - j.item.paid)); OPD.at = 0; invOpenId = j.item.status === "paid" ? "" : invOpenId; if (!invOpenId && invFrom && invFrom !== "today" && root.getAttribute("data-dview") === "today") { var f1 = invFrom; invFrom = ""; CA.items = CA.items.map(function (x) { return x.id === j.item.id ? j.item : x; }); dview(f1); } else invRefresh(); });
      };
      if (iv9 && iv9.openAt && iv9.openAt.length && amt >= iv9.total - iv9.paid) hbAsk("⚠️ این پرونده هنوز در «" + iv9.openAt.join("، ") + "» است و هزینهٔ بیشتری ممکن است اضافه شود.\nتسویهٔ کامل انجام شود؟", "بله، تسویه", doPay); else doPay();
      return;
    }
  });
  // گزارش ماهانه (فقط دکتر)
  function drShare(l) {
    var g = 0, c = 0, sh = 0, dsc = 0, n = 0;
    l.forEach(function (v) { if (v.status === "free") return; n++; dsc += v.disc || 0; (v.items || []).forEach(function (x) { var gr = x.qty * x.price, co = x.qty * (x.cost || 0), pc = x.pct == null ? svcDef : x.pct; g += gr; c += co; sh += (gr - co) * pc / 100; }); });
    if (!n) return "";
    var net = g - c; return '<h4 class="hb-pth2">👩‍⚕️ کارکرد دکتر</h4><div class="hb-rep"><span>جمع فروش خدمات: ' + money(g) + "</span><span>− جمع مصرفی (هزینهٔ خرید): " + money(c) + "</span><span>= خالص: " + money(net) + "</span><span>سهم دکتر: <b>" + money(Math.round(sh)) + "</b></span><span>سهم کلینیک: " + money(Math.round(net - sh - dsc)) + (dsc ? " (بعد از کسر تخفیف‌ها: " + money(dsc) + ")" : "") + "</span><small>مالیات در این محاسبه نیست؛ فاکتورهای «تخفیف کامل» حساب نمی‌شوند.</small></div>";
  }
  var repM = "", repMode = "d", repPk = "";
  function repFileInit() {
    var w = repBox().querySelector("[data-hb-repfile]");
    w.innerHTML = '<h3 class="hb-pth">🗂 گزارش هر پرونده</h3><input type="search" class="hb-bsearch" data-hb-repq autocomplete="off" placeholder="🔎 شمارهٔ پرونده، نام پت یا سرپرست (مثلاً 13701)"><div data-hb-repres></div><div data-hb-repout></div>';
    var go = function () { if (repPk) repFileShow(); };
    if (ptItems.length) { repFileList(""); go(); } else { api({ a: "patList", t: tokGet() }).then(function (j) { if (j.ok) ptItems = j.items || []; repFileList(""); go(); }); }
  }
  function repFileList(qs) {
    var box = repBox().querySelector("[data-hb-repres]"); if (!box) return; qs = (qs || "").trim().toLowerCase().replace(/^nm/, ""); var seen = {}, l = [];
    ptItems.forEach(function (r) { if (!r.pkey || seen[r.pkey]) return; var hay = ((r.fno || "") + " " + (r.name || "") + " " + (r.owner || "") + " " + (r.phone || "")).toLowerCase().replace(/nm/g, ""); if (qs && hay.indexOf(qs) < 0) return; seen[r.pkey] = 1; l.push(r); });
    box.innerHTML = qs || !repPk ? (l.slice(0, 8).map(function (r) { return '<button type="button" class="hb-qr1 hb-repf" data-hb-reppick="' + esc(r.pkey) + '"><b>' + esc(r.name) + "</b> " + (r.fno ? '<span class="hb-fno">' + esc(r.fno) + "</span> " : "") + "<small>" + esc(r.owner || "") + "</small></button>"; }).join("") || '<p class="hb-qmsg">موردی پیدا نشد.</p>') : "";
  }
  function repFileShow() {
    var out = repBox().querySelector("[data-hb-repout]"), g = ptGroup(repPk), r = g[0] || {}; out.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    api({ a: "invList", t: tokGet(), pkey: repPk }).then(function (j) {
      if (!j.ok) { out.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; }
      var l = (j.items || []).filter(function (v) { return v.pkey === repPk && v.status !== "void"; }), tot = 0, paid = 0;
      l.forEach(function (v) { tot += v.total; paid += v.paid; });
      var vis = {}; g.forEach(function (v) { vis[v.date] = 1; });
      out.innerHTML = '<div class="hb-rep"><span><b>' + esc(r.name || "") + "</b>" + (r.fno ? " · پروندهٔ " + esc(r.fno) : "") + (r.owner ? " · " + esc(r.owner) : "") + "</span><span>تعداد مراجعه: " + toolFa(g.length) + "</span><span>جمع هزینه‌ها: <b>" + money(tot) + "</b></span><span>پرداخت‌شده: " + money(paid) + "</span><span>مانده (بدهی): " + money(tot - paid) + "</span></div>"
        + '<h4 class="hb-pth2">تاریخ مراجعه‌ها</h4><table class="hb-invt"><tr><th>تاریخ</th><th>علت</th><th>هزینه</th></tr>' + g.map(function (v) { var f = l.filter(function (x) { return x.vid === v.id; }), s = f.reduce(function (t, x) { return t + x.total; }, 0); return "<tr><td>" + esc(fd(v.date)) + "</td><td>" + esc(v.reason || "") + "</td><td>" + (f.length ? money(s) : "—") + "</td></tr>"; }).join("") + "</table>";
    });
  }
  document.addEventListener("click", function (e) { var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-repmode]"))) { repMode = b.getAttribute("data-hb-repmode"); repEnter(); return; }
    if ((b = t.closest("[data-hb-reppick]"))) { repPk = b.getAttribute("data-hb-reppick"); repBox().querySelector("[data-hb-repres]").innerHTML = ""; repFileShow(); }
  });
  document.addEventListener("input", function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-hb-repq")) { repPk = ""; repFileList(e.target.value); var o = repBox().querySelector("[data-hb-repout]"); if (o) o.innerHTML = ""; } });
  // ---- ارجاع به بخش / همکار (v38) ----
  var refTab = "wait", refItems = [], refOpen = "", refSvc = null, refTg = null, refFocus = "";
  function refBox() { return q("[data-hb-refbox]"); }
  var REF_ST = { open: "⏳ در انتظار نتیجه", result: "💰 در انتظار هزینه", done: "✅ انجام شد" };
  var refDept = "", refDF = "act";
  var refSub = "";
  function refRecv(bx) {
    var me0 = (meGet() || {}).id || "";
    bx.innerHTML = '<div class="hb-ptform"><h4 class="hb-pth2">🔁 ارجاعات · ' + esc(deptName(refDept)) + '</h4><div data-hb-refout><p class="hb-qmsg">در حال بارگذاری…</p></div></div>';
    Promise.all([api({ a: "refList", t: tokGet(), scope: "inbox" }), api({ a: "refList", t: tokGet(), scope: "sent" })]).then(function (a) {
      var out = bx.querySelector("[data-hb-refout]"); if (!out) return; var ji = a[0], js = a[1];
      var got = ((ji && ji.ok && ji.items) || []).filter(function (r) { return r.dept === refDept; }), sent = ((js && js.ok && js.items) || []).filter(function (r) { return !me0 || r.fromId === me0; });
      refItems = got; refTab = "in";
      var row = function (r, clk) { return '<' + (clk ? 'button type="button" data-hb-refone="' + esc(r.id) + '"' : 'div') + ' class="hb-usr hb-refc' + (r.status !== "done" ? "" : " off") + '"><span><b>' + esc(r.name) + "</b> · " + esc(r.species || "") + (r.fno ? " · پروندهٔ " + esc(r.fno) : "") + "<small>" + (clk ? "از " + esc(r.fromName) : "به " + esc(r.toName)) + " · " + esc(r.reason || "") + "</small></span><em>" + (REF_ST[r.status] || "") + "<small>" + esc(jLabel(r.date)) + "</small></em></" + (clk ? "button" : "div") + ">"; };
      out.innerHTML = '<h4 class="hb-ptsec">📥 دریافتی (' + toolFa(got.length) + ")</h4>" + (got.length ? got.map(function (r) { return row(r, true); }).join("") : '<p class="hb-qmsg">موردی نیست.</p>')
        + '<h4 class="hb-ptsec">📤 فرستاده‌شده (' + toolFa(sent.length) + ")</h4>" + (sent.length ? sent.map(function (r) { return row(r, false); }).join("") : '<p class="hb-qmsg">موردی نیست.</p>');
    });
  }
  function refEnter() {
    var bx = refBox(); if (!bx) return; refOpen = "";
    if (refDept) {   // صفحهٔ یک بخش: همهٔ ارجاع‌های آن بخش (مدیر و دکتر ارشد همهٔ بخش‌ها را می‌بینند)
      refTab = "in"; var dn = deptName(refDept);
      if (refSub === "a") { bx.innerHTML = '<div class="hb-ptform"><h4 class="hb-pth2">👥 همه بیماران · ' + esc(dn) + '</h4><div data-hb-refout data-hb-mnbox><p class="hb-qmsg">در حال بارگذاری…</p></div></div>'; mnEmbed = refDept; mineEnter(); return; }
      if (refSub === "r") { mnEmbed = ""; refRecv(bx); return; }
      mnEmbed = "";
      bx.innerHTML = '<div class="hb-ptform"><div data-hb-refout><p class="hb-qmsg">در حال بارگذاری…</p></div></div>';
      api({ a: "refList", t: tokGet(), scope: "inbox" }).then(function (j) {
        var out = bx.querySelector("[data-hb-refout]"); if (!out) return;
        if (!j.ok) { out.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; }
        var td = isoNow(), all = (j.items || []).filter(function (r) { return r.dept === refDept; }), nw = function (x, y) { return String(y.created || y.date) < String(x.created || x.date) ? -1 : 1; };
        var act = all.filter(function (r) { return r.status !== "done"; }).sort(nw), dn = all.filter(function (r) { return r.status === "done" && String(r.date).slice(0, 10) === td; }).sort(nw);
        refItems = act.concat(dn);
        var row = function (r, done) { return '<button type="button" class="hb-usr hb-refc' + (done ? " hb-rfdone" : "") + '" data-hb-refone="' + esc(r.id) + '"><span><b>' + esc(r.name) + "</b> · " + esc(r.species || "") + (r.fno ? " · پروندهٔ " + esc(r.fno) : "") + "<small>از " + esc(r.fromName) + " · " + esc(r.reason || "") + (r.resultBy ? " · نتیجه: " + esc(r.resultBy) : "") + "</small></span><em>" + (REF_ST[r.status] || "") + "<small>" + esc(jLabel(r.date)) + "</small></em></button>"; };
        out.innerHTML = '<h4 class="hb-tdsec hb-tdsecw">⏳ در جریان (' + toolFa(act.length) + ")</h4>" + (act.length ? act.map(function (r) { return row(r, false); }).join("") : '<p class="hb-qmsg">ارجاع در جریانی برای این بخش نیست.</p>')
          + '<hr class="hb-rfline"><h4 class="hb-tdsec">✅ انجام‌شده امروز (' + toolFa(dn.length) + ")</h4>" + (dn.length ? dn.map(function (r) { return row(r, true); }).join("") : '<p class="hb-qmsg">هنوز کاری امروز تمام نشده است.</p>');
      });
      return;
    }
    if (["wait", "got", "me"].indexOf(refTab) < 0) refTab = "wait";
    var me0 = (meGet() || {}).id || "";
    bx.innerHTML = '<div class="hb-ptform"><h3 class="hb-pth">📥 ارجاع‌های من</h3><div class="seg hb-repmode hb-ref3"><button type="button" class="btn small ' + (refTab === "wait" ? "primary" : "ghost") + '" data-hb-reftab="wait">⏳ منتظر جواب</button><button type="button" class="btn small ' + (refTab === "got" ? "primary" : "ghost") + '" data-hb-reftab="got">✅ جواب آمده</button><button type="button" class="btn small ' + (refTab === "me" ? "primary" : "ghost") + '" data-hb-reftab="me">📥 به من</button></div><div data-hb-refout><p class="hb-qmsg">در حال بارگذاری…</p></div></div>';
    Promise.all([api({ a: "refList", t: tokGet(), scope: "sent" }), api({ a: "refList", t: tokGet(), scope: "inbox" })]).then(function (a) {
      var out = bx.querySelector("[data-hb-refout]"); if (!out) return; var js = a[0], ji = a[1];
      if (!js.ok && !ji.ok) { out.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(js.err)) + "</p>"; return; }
      var sent = (js.ok ? js.items : []).filter(function (r) { return !me0 || r.fromId === me0 || !can("users") || r.fromId === me0; }), mine = (ji.ok ? ji.items : []).filter(function (r) { return r.toId && r.toId === me0; });
      if (can("users") && me0) sent = sent.filter(function (r) { return r.fromId === me0; });
      var wait = sent.filter(function (r) { return r.status !== "done"; }), got = sent.filter(function (r) { return r.status === "done"; }), news = got.filter(function (r) { return r.x && r.x.seen === false; }).length, meOpen = mine.filter(function (r) { return r.status !== "done"; }).length;
      refBadge(news + meOpen);
      var setL = function (k, t) { var e = bx.querySelector('[data-hb-reftab="' + k + '"]'); if (e) e.textContent = t; };
      setL("wait", "⏳ منتظر جواب" + (wait.length ? " (" + toolFa(wait.length) + ")" : "")); setL("got", "✅ جواب آمده" + (news ? " (" + toolFa(news) + " تازه)" : "")); setL("me", "📥 به من" + (meOpen ? " (" + toolFa(meOpen) + ")" : ""));
      refItems = refTab === "wait" ? wait : refTab === "got" ? got : mine;
      var NX = { sender: "برگشت به داخلی", reception: "برگشت به پذیرش", dept: "رفت به بخش دیگر", person: "رفت به همکار", end: "پایان" };
      out.innerHTML = refItems.length ? refItems.map(function (r) { var nw = refTab === "got" && r.x && r.x.seen === false, nx = r.x && r.x.next; return '<button type="button" class="hb-usr hb-refc' + (nw ? " hb-new" : "") + '" data-hb-refone="' + esc(r.id) + '"><span><b>' + (nw ? "🆕 " : "") + esc(r.name) + "</b>" + (r.fno ? " · پروندهٔ " + esc(r.fno) : "") + "<small>" + (refTab === "me" ? "از " + esc(r.fromName) : (r.dept ? deptIcon(r.toName) + " " : "👤 ") + esc(r.toName)) + " · " + esc(r.reason || "") + "</small></span><em>" + (REF_ST[r.status] || "") + "<small>" + esc(jLabel(r.date)) + "</small></em></button>"; }).join("")
        : '<p class="hb-qmsg">' + (refTab === "wait" ? "پرونده‌ای منتظر جواب نیست." : refTab === "got" ? "هنوز جوابی نیامده است." : "ارجاعی به شما نیست.") + "</p>";
    });
  }
  var refVisit = null;
  function refOpenVisit(r) {   // پروندهٔ بیمار با همان فرم سبز ثبت مراجعه؛ بعد از ثبت، نتیجه و پنجرهٔ هزینهٔ همین ارجاع
    ptJump(r.pkey); refVisit = r; ptVOpen = true; ptTab = "med"; ptBackView = "dp_" + r.dept;
    if (ptLoaded && ptGroup(r.pkey).length) ptShow(); else if (ptLoaded) { refVisit = null; toast("⚠️ پرونده پیدا نشد؛ جزئیات ارجاع باز شد."); dview("dp_" + r.dept); setTimeout(function () { refShow(r.id); }, 600); return; }
    toast("بعد از «ثبت مراجعه»، پنجرهٔ هزینهٔ این ارجاع باز می‌شود.", 5200);
  }
  function refVisitDone(rv, vv, it) {
    var text = (vv.reason ? "دلیل مراجعه: " + vv.reason + "\n" : "") + (vv.note || ""); refVisit = null;
    api({ a: "refResult", t: tokGet(), id: rv.id, v: { tpl: "", text: text.slice(0, 2900), rows: [] } }).then(function (j) {
      if (!j.ok) { toast("⚠️ " + errMsg(j.err)); ptShow(); return; }
      var m = Object.assign({}, rv, j.item); refItems = [m]; refTab = "in"; refCost(rv.id); dview("dp_" + rv.dept);
    });
  }
  function refOpenFile(r) {   // پروندهٔ بیمار، روی همان جواب
    if (r.status === "done" && r.x && r.x.seen === false) { r.x.seen = true; api({ a: "refSeen", t: tokGet(), id: r.id }); }
    refFocus = r.id; refFocusAt = Date.now(); ptJump(r.pkey); ptVOpen = false; ptTab = "med"; ptBackView = "refs"; if (ptLoaded && ptGroup(r.pkey).length) ptShow();
    else if (ptLoaded) { toast("⚠️ پرونده پیدا نشد؛ جزئیات ارجاع باز شد."); dview("refs"); setTimeout(function () { refShow(r.id); }, 600); }
  }
  function refBadge(n) { try { localStorage.setItem("dm_hb_refn", String(n || 0)); } catch (x) {} [].forEach.call(document.querySelectorAll("[data-hb-refn]"), function (e) { e.textContent = n ? toolFa(n) : ""; e.hidden = !n; }); }
  function refSvcGet() { return refSvc ? Promise.resolve(refSvc) : api({ a: "refSvc", t: tokGet() }).then(function (j) { refSvc = j.ok ? j.items || [] : []; return refSvc; }); }
  function refLineHtml(list) { return '<div class="hb-refl"><select data-hb-rfsv><option value="">— انتخاب خدمت —</option>' + list.map(function (s) { return '<option value="' + esc(s.name) + '" data-p="' + s.price + '">' + esc(s.name) + " · " + money(s.price) + "</option>"; }).join("") + '</select><input type="text" inputmode="numeric" dir="ltr" data-hb-rfq value="1" aria-label="تعداد"><button type="button" class="btn ghost small" data-hb-rfdel aria-label="حذف">✕</button></div>'; }
  function refShow(id) {
    var bx = refBox(), r = refItems.filter(function (x) { return x.id === id; })[0]; if (!bx || !r) return; refOpen = id;
    var out = bx.querySelector("[data-hb-refout]"), inbox = refTab === "in" || refTab === "me";
    var info = function (h, rh) {
      var ag = r.x && r.x.birth && typeof ageText === "function" ? ageText(r.x.birth) : "";
      return '<button type="button" class="btn small ghost hb-ptbk" data-hb-refback>→ برگشت</button><div class="hb-ptfile hb-refd">' + (inbox && r.status !== "done" && deptType(r.dept) !== "care" ? "" : '<div class="hb-rfhd"><b class="hb-ptn1">' + esc(r.name) + "</b>" + (r.owner ? "<span>" + esc(r.owner) + "</span>" : "") + "<span>" + esc((r.species || "") + (r.x && r.x.breed ? " · " + r.x.breed : "")) + "</span>" + (ag ? "<span>" + esc(ag) + "</span>" : "") + (r.fno ? '<span class="hb-fno">پروندهٔ ' + esc(r.fno) + "</span>" : "") + '<span class="hb-mut">از ' + esc(r.fromName || "—") + " · " + esc(jLabel(r.date)) + "</span></div>")
        + '<div class="hb-rfwhy"><span>دلیل ارجاع:</span> <b>' + esc(r.reason || "—") + "</b></div>" + (r.note && String(r.note).trim() !== String(r.reason || "").trim() ? '<p class="hb-refnote">' + esc(r.note) + "</p>" : "")
        + (h && h.length ? '<details class="hb-fold"><summary>📂 سوابق بیمار (' + toolFa(h.length) + ')</summary><div class="hb-scrl">' + h.map(function (x) { return '<div class="hb-refh"><b>' + esc(jLabel(x.date)) + "</b> " + esc(x.reason || "") + (x.note ? "<p>" + esc(x.note) + "</p>" : "") + "</div>"; }).join("") + "</div></details>" : "")
        + (rh && rh.length ? '<details class="hb-fold"><summary>🧪 نتایج ارجاع‌های قبلی (' + toolFa(rh.length) + ')</summary><div class="hb-scrl">' + rh.map(function (x) { return '<div class="hb-refh"><b>' + esc(jLabel(x.date)) + "</b> " + esc(x.toName) + " · " + esc(x.reason || "") + refResHtml(x.result, r.species) + "</div>"; }).join("") + "</div></details>" : "")
        + (r.status !== "open" ? '<h4 class="hb-ptsec">نتیجه</h4>' + refResHtml(r.result, r.species) + '<p class="hb-mut">' + esc(r.resultBy || "") + (r.invoice ? " · هزینه به فاکتور افزوده شد" : "") + "</p>" : "")
        + "</div>";
    };
    out.innerHTML = info(null) + '<p class="hb-qmsg">…</p>';
    var pr = inbox ? api({ a: "refList", t: tokGet(), scope: "inbox", id: id }) : Promise.resolve(null);
    Promise.all([pr, inbox && r.status !== "done" ? refTplGet() : Promise.resolve(null)]).then(function (a) {
      if (refOpen !== id) return; var h = null, rh = null; if (a[0] && a[0].ok) { var x = (a[0].items || []).filter(function (y) { return y.id === id; })[0]; if (x) { r = x; h = x.hist; rh = x.refHist; var k = refItems.indexOf(refItems.filter(function (y) { return y.id === id; })[0]); if (k > -1) refItems[k] = x; } }
      var tail = "";
      if (inbox && r.status === "open") tail = refResForm(r, a[1] || []);
      else if (inbox && r.status === "result") tail = '<div class="hb-btns hb-center"><button type="button" class="btn primary" data-hb-rfcost="' + esc(id) + '">💰 ثبت هزینه</button><button type="button" class="btn ghost small" data-hb-rfedit="' + esc(id) + '">✏️ ویرایش نتیجه</button></div>';
      else if (!inbox && r.status === "open") tail = '<div class="hb-btns hb-center"><button type="button" class="btn ghost small" data-hb-refcancel="' + esc(id) + '">لغو ارجاع</button></div>';
      out.innerHTML = info(h, rh) + tail + refExtraHtml(r); if (r.status !== "open") filesLoad(r.id);
      if (refEditing === id) { refEditing = ""; }
    });
  }
  var refTpls = null, refEditing = ""; window.__hbTplDrop = function () { refTpls = null; };
  function refTplGet() { return refTpls ? Promise.resolve(refTpls) : api({ a: "tplList", t: tokGet() }).then(function (j) { refTpls = j.ok ? j.items || [] : []; return refTpls; }); }
  function spKind(sp) { sp = String(sp || ""); return /سگ|dog/i.test(sp) ? "dog" : /گربه|cat/i.test(sp) ? "cat" : ""; }
  function refRange(f, sp) { var k = spKind(sp), rg = k ? f[k] : (f.dog && (f.dog[0] || f.dog[1]) ? f.dog : f.cat); return rg && (rg[0] !== "" || rg[1] !== "") ? [rg[0], rg[1]] : null; }
  function refOut(val, lo, hi) { var mb = /\(\s*([\d.]+)\s*\)/.exec(faDigits2(val)); if (mb) val = mb[1]; var n = Number(faDigits2(val)); if (val === "" || isNaN(n)) return 0; if (lo !== "" && lo != null && n < Number(lo)) return -1; if (hi !== "" && hi != null && n > Number(hi)) return 1; return 0; }
  function faDigits2(s) { return String(s == null ? "" : s).replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; }).replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/٫/g, ".").trim(); }
  function refResHtml(res, sp) {
    res = res || {}; var rows = (res.rows || []).filter(function (x) { return x.type !== "meta"; }), h = "", last = "";
    if (res.tpl) h += '<p class="hb-mut">قالب: ' + esc(res.tpl) + "</p>";
    if (rows.length) h += '<table class="hb-invt hb-rest"><tr><th>مورد</th><th>نتیجه</th><th>محدوده</th></tr>' + rows.map(function (x) {
      var lb = String(x.label || ""), k = lb.indexOf(" · "), sec = k > 0 ? lb.slice(0, k) : "", nm = k > 0 ? lb.slice(k + 3) : lb, hd = "";
      if (sec && sec !== last) { hd = '<tr class="hb-rsec"><td colspan="3">' + esc(sec) + "</td></tr>"; last = sec; }
      var o = x.type === "num" ? refOut(x.val, x.lo, x.hi) : 0;
      return hd + "<tr" + (o ? ' class="hb-rbad"' : "") + "><td>" + esc(nm) + '</td><td dir="ltr">' + esc(x.val) + (x.unit ? " <small>" + esc(x.unit) + "</small>" : "") + (o > 0 ? " ↑" : o < 0 ? " ↓" : "") + '</td><td dir="ltr">' + (x.lo !== "" || x.hi !== "" ? esc((x.lo || "…") + " – " + (x.hi || "…")) : "") + "</td></tr>";
    }).join("") + "</table>";
    if (res.text) h += '<p class="hb-refnote">' + esc(res.text) + "</p>";
    return h || '<p class="hb-mut">—</p>';
  }
  // قالب‌های استاندارد (محدوده‌ها از برگه‌های آزمایشگاه کلینیک؛ قابل ویرایش در همین صفحه)
  function sf(l, u, d, c, ty) { return { label: l, type: ty || "num", unit: u || "", dog: d || ["", ""], cat: c || ["", ""], opts: [] }; }
  function sm(l) { return sf(l, "multi", null, null, "text"); }
  function s1(l) { return sf(l, "multi1", null, null, "text"); }
  function sL(l) { return sf(l, "multiL", null, null, "text"); }
  var STD_LAB = [
    { name: "CBC", fields: [sf("WBC", "10^3/µl", ["5.0", "17.0"], ["5.5", "19.5"]), sf("Lym", "%→مطلق", ["1000", "4800"], ["1500", "7000"]), sf("Mono", "%→مطلق", ["150", "1350"], ["0", "850"]), sf("Neut", "%→مطلق", ["3000", "11500"], ["2500", "12500"]), sf("Eos", "%→مطلق", ["100", "1250"], ["0", "1500"]), sf("Seg", "%→مطلق", ["3000", "11500"], ["2500", "12500"]), sf("Band", "%→مطلق", ["0", "300"], ["0", "300"]), sf("Baso", "", null, null, "text"), sf("HCT", "%", ["37", "55"], ["24", "45"]), sf("RBC", "10^6/µl", ["5.5", "8.5"], ["5", "10"]), sf("Hb", "g/dl", ["12.0", "18.0"], ["8.0", "15.0"]), sf("MCV", "fl", ["60", "77"], ["39", "55"]), sf("MCH", "pg", ["19.5", "26"], ["12.5", "17.5"]), sf("MCHC", "g/dl", ["31", "36"], ["31", "35"]), sf("RDW", "%", ["12", "15"], ["13.5", "18.5"]), sf("NRBC", "", null, null, "text"), sf("PLT", "10^3/µl", ["150", "500"], ["150", "800"]), sf("Blood Parasite", "", null, null, "text"), sf("Other Cells", "", null, null, "text")] },
    { name: "Biochemistry", fields: [sf("Albumin", "g/dl", ["2.5", "4.4"], ["2.4", "4.1"]), sf("Globulin", "g/dl", ["1.8", "4.4"], ["2.3", "5.3"]), sf("Total Protein", "g/dl", ["5.2", "7.8"], ["5.2", "8.5"]), sf("AST/GOT", "IU/L", ["5", "60"], ["5", "60"]), sf("ALT/GPT", "IU/L", ["10", "120"], ["20", "80"]), sf("ALP", "IU/L", ["10", "150"], ["6", "100"]), sf("Glucose", "mg/dl", ["65", "125"], ["65", "150"]), sf("Triglycerides", "mg/dl", ["20", "150"], ["20", "120"]), sf("Cholesterol", "mg/dl", ["112", "328"], ["70", "270"]), sf("Total Bilirubin", "mg/dl", ["0", "0.5"], ["0", "0.5"]), sf("Direct Bilirubin", "mg/dl", ["0.06", "0.12"], ["0", "0.1"]), sf("CK", "IU/L", ["10", "440"], ["60", "440"]), sf("Ca", "mg/dl", ["8", "11.5"], ["7.5", "10.8"]), sf("Mg", "mg/dl", ["1.7", "2.4"], ["1", "2.5"]), sf("Na", "mEq/L"), sf("Cl", "mEq/L"), sf("K", "mEq/L"), sf("P", "mg/dl", ["2.1", "6.3"], ["2.9", "7.6"]), sf("Fe", "mcg/dl", ["33", "147"], ["33", "134"]), sf("Lipase", "IU/L", ["30", "560"], ["10", "224"]), sf("Amylase", "IU/L", ["200", "1250"], ["220", "1500"]), sf("Uric Acid", "mg/dl"), sf("Urea", "mg/dl", ["17", "60"], ["32", "73"]), sf("BUN", "mg/dl", ["8", "28"], ["15", "34"]), sf("Scr", "mg/dl", ["0.5", "1.8"], ["0.7", "2.3"]), sf("Fibrinogen", "mg/dl", ["200", "400"], ["50", "300"]), sf("TIBC", "mcg/dl"), sf("GGT", "IU/L", ["0", "12"], ["1", "9"]), sf("LDH", "IU/L", ["50", "380"], ["46", "350"]), sf("Lactate", "mmol/L")] },
    { name: "Urinalysis", fields: [sf("Color", "", null, null, "text"), sf("Appearance", "", null, null, "text"), sf("SG", "", null, null, "text"), sf("pH", "", null, null, "text"), sf("Protein", "", null, null, "text"), sf("Glucose", "", null, null, "text"), sf("Ketone", "", null, null, "text"), sf("Bilirubin", "", null, null, "text"), sf("Blood", "", null, null, "text"), sf("Sediment", "", null, null, "text")] },
    { name: "Fecal exam", fields: [sf("Consistency", "", null, null, "text"), sf("Direct smear", "", null, null, "text"), sf("Flotation", "", null, null, "text"), sf("Parasite / Eggs", "", null, null, "text"), sf("Occult blood", "", null, null, "text")] },
    { name: "Direct smear", fields: [sm("نتیجه (Result)"), sm("توضیحات (Comment)")] },
    { name: "Cytology", fields: [sm("محل نمونه (Site)"), sm("یافته‌ها (Finding)"), sm("تفسیر (Interpretation)")] }
  ];
  var STD_FA = { "رادیولوژی": "Radiology", "سونوگرافی": "Sonography", "سونوگرافی ": "Sonography", "اکوکاردیوگرافی": "Echocardiography", "آزمایش ادرار": "Urinalysis", "آزمایش مدفوع": "Fecal exam", "لام مستقیم": "Direct smear", "سیتولوژی": "Cytology" };
  var STD_IMG = ["Radiology", "Sonography", "Echocardiography"].map(function (n) { return { name: n, fields: [s1("Method"), sL("Findings"), sL("Diagnosis"), s1("Note")] }; });
  function tplStdRun(dk, done) {
    var d = deptOne(dk) || (US.depts || []).filter(function (x) { return x.key === dk; })[0] || { name: "", kind: "" }, img = d.kind === "img" || /رادیو|تصویر|سونو|اکو/.test(d.name), set = img ? STD_IMG : STD_LAB;
    api({ a: "tplList", t: tokGet(), all: 1 }).then(function (j) {
      var mine0 = (j.items || []).filter(function (t) { return t.dept === dk; }), ren = mine0.filter(function (t) { return STD_FA[t.name] && !mine0.some(function (u) { return u.name === STD_FA[t.name]; }); }), have = mine0.map(function (t) { return t.name; }).concat(ren.map(function (t) { return STD_FA[t.name]; })), todo = set.filter(function (t) { return have.indexOf(t.name) < 0; }), n = 0;
      var rn = 0, renNext = function () {
        var t = ren.shift(); if (!t) return next();
        var nf = img ? (set.filter(function (x) { return x.name === STD_FA[t.name]; })[0] || t).fields : t.fields;
        api({ a: "tplSave", t: tokGet(), v: { id: t.id, dept: dk, name: STD_FA[t.name], fields: nf, active: t.active } }).then(function (k) { if (k.ok) rn++; renNext(); });
      };
      var next = function () { var t = todo.shift(); if (!t) { toast(n || rn ? "✅ " + (n ? toolFa(n) + " قالب استاندارد اضافه شد" : "") + (n && rn ? " و " : "") + (rn ? toolFa(rn) + " قالب به اسم انگلیسی تبدیل شد" : "") + "." : "همهٔ قالب‌های استاندارد از قبل هست."); done(); return; } api({ a: "tplSave", t: tokGet(), v: { dept: dk, name: t.name, fields: t.fields } }).then(function (k) { if (k.ok) n++; next(); }); };
      renNext();
    });
  }
  function refTabKey(n) { return normFa(String(n || "")).toLowerCase().replace(/\s+/g, ""); }
  function refMine(r, tpls) { var m = tpls.filter(function (t) { return !r.dept || t.dept === r.dept; }); return m.length || r.dept ? m : tpls; }
  function refPrevFor(t, prev, only) {
    var rows = ((prev && prev.rows) || []).filter(function (x) { return x.type !== "meta"; }), pre = t.name.slice(0, 14) + " · ", o = [];
    rows.forEach(function (x) { var lb = String(x.label || ""); if (lb.indexOf(pre) === 0) o.push({ label: lb.slice(pre.length), val: x.val }); else if (lb.indexOf(" · ") < 0 && (only || (prev.tpl || "") === t.name)) o.push({ label: lb, val: x.val }); });
    return o;
  }
  function refResForm(r, tpls) {
    var mine = refMine(r, tpls), prev = r.status === "result" ? r.result || {} : {};
    var want = (r.services || []).map(function (s) { return refTabKey(s.name); });
    var isReq = function (t) { var k = refTabKey(t.name); return !!k && want.some(function (w) { return w === k || w.indexOf(k) > -1 || k.indexOf(w) > -1; }); };
    var act = mine.filter(function (t) { return refPrevFor(t, prev, mine.length === 1).length; })[0] || mine.filter(isReq)[0] || mine[0] || null;
    var ag2 = r.x && r.x.birth && typeof ageText === "function" ? ageText(r.x.birth) : "", me2 = dispName((meGet() || {}).name, (meGet() || {}).roleName);
    var hdr = '<div class="hb-rsh"><div class="hb-rsh1">دکتر نیلوفر مساوات · دامپزشک</div><div class="hb-rsh2" data-hb-rshtitle>' + esc(act ? act.name : "") + '</div><div class="hb-rsh3"><div><span>نام سرپرست</span><b>' + esc(r.owner || "—") + "</b></div><div><span>نام پت</span><b>" + esc(r.name) + "</b></div><div><span>گونه و نژاد</span><b>" + esc((r.species || "—") + (r.x && r.x.breed ? " · " + r.x.breed : "")) + "</b></div><div><span>سن</span><b>" + esc(ag2 || "—") + "</b></div><div><span>شمارهٔ پرونده</span><b>" + esc(r.fno || "—") + "</b></div><div><span>تاریخ</span><b>" + esc(jLabel(r.date)) + "</b></div><div><span>دامپزشک</span><b>" + esc(r.fromName || "—") + "</b></div><div><span>مسئول بخش</span><b>" + esc(me2 || "—") + "</b></div></div></div>";
    if (!mine.length) hdr = "";
    return '<div class="hb-ptform hb-refform" data-hb-refform="' + esc(r.id) + '">' + hdr
      + (!mine.length && deptType(r.dept) !== "care" ? '<p class="hb-qmsg">برای این بخش هنوز قالب نتیجه‌ای تعریف نشده است.</p>' + (can("users") ? '<div class="hb-btns hb-center"><button type="button" class="btn primary" data-hb-rfstd="' + esc(r.dept || "") + '">⬇️ افزودن قالب‌های استاندارد این بخش</button></div>' : '<p class="hb-mut">از مدیر بخواهید قالب‌ها را اضافه کند.</p>') : "")
      + (mine.length ? '<div class="hb-rftabs">' + mine.map(function (t) { return '<button type="button" class="btn small ' + (t === act ? "primary" : "ghost") + '" data-hb-rftab="' + esc(t.id) + '">' + (isReq(t) ? "⭐ " : "") + esc(t.name) + "</button>"; }).join("") + "</div>" : "")
      + mine.map(function (t) { return '<div class="hb-rfpanel" data-hb-rfpanel="' + esc(t.id) + '"' + (t === act ? "" : " hidden") + ">" + refFieldsHtml(t, r.species, refPrevFor(t, prev, mine.length === 1)) + "</div>"; }).join("")
      + '<label class="fld"' + (mine.length && mine.every(function (t) { return t.fields.some(function (f) { return f.unit === "multiL"; }); }) ? ' style="display:none"' : "") + '>' + (mine.length ? "تحلیل و تفسیر" : "شرح ویزیت و کار انجام‌شده") + '<textarea rows="4" data-hb-rftext placeholder="' + (mine.length ? "تحلیل، تفسیر و توضیح (Report)" : "شرح ویزیت، تشخیص و درمان") + '">' + esc(prev.text || "") + '</textarea></label><p class="hb-err" data-hb-rferr hidden></p><div class="hb-btns hb-center"><button type="button" class="btn primary" data-hb-rfsave2>ثبت در پرونده</button></div></div>';
  }
  var RF_DIFF = ["lym", "mono", "neut", "eos", "seg", "band"];
  function rfIsDiff(t, f) { return /cbc/i.test(t.name) && f.type === "num" && RF_DIFF.indexOf(String(f.label).toLowerCase()) > -1; }
  function rfDiff(pn) {   // درصد وارد می‌شود، عدد مطلق از WBC حساب می‌شود
    var w = pn.querySelector('[data-lab="wbc"]'), wv = w ? Number(faDigits2(w.value)) : 0;
    [].forEach.call(pn.querySelectorAll("[data-diff]"), function (inp) {
      var pc = Number(faDigits2(inp.value)), ab = pn.querySelector('[data-hb-rfab="' + inp.getAttribute("data-hb-rfv") + '"]'), row = inp.closest(".hb-rfr"), has = inp.value.trim() !== "" && !isNaN(pc) && wv > 0, av = has ? Math.round(wv * 1000 * pc / 100) : "";
      inp.setAttribute("data-abs", av); if (ab) ab.textContent = has ? "= " + toolFa(av) : "";
      if (row) row.classList.toggle("bad", has && !!refOut(String(av), inp.getAttribute("data-lo"), inp.getAttribute("data-hi")));
    });
  }
  function refFieldsHtml(t, sp, prevRows) {
    var pv = {}; (prevRows || []).forEach(function (x) { pv[x.label] = x.val; });
    var k = spKind(sp);
    return '<div class="hb-rff">' + (k || !t.fields.some(function (f) { return f.type === "num"; }) ? "" : '<p class="hb-mut">گونه سگ یا گربه نیست؛ محدودهٔ سگ نمایش داده می‌شود.</p>') + t.fields.map(function (f, i) {
      var v = pv[f.label] || "", rg = refRange(f, sp), inp, df = rfIsDiff(t, f), ab = "";
      if (f.type === "text" && f.unit === "multi1") return '<label class="fld hb-rfm">' + esc(f.label) + '<input type="text" maxlength="200" data-hb-rfv="' + i + '" data-multi="1"></label>';
      if (f.type === "text" && f.unit === "multiL") return '<label class="fld hb-rfm">' + esc(f.label) + '<textarea rows="9" data-hb-rfv="' + i + '" data-multi="1"></textarea></label>';
      if (f.type === "text" && f.unit === "multi") return '<label class="fld hb-rfm">' + esc(f.label) + '<textarea rows="3" data-hb-rfv="' + i + '" data-multi="1"></textarea></label>';
      if (df) { var mm = /^([\d.]+)\s*%/.exec(faDigits2(v)); v = mm ? mm[1] : v; }
      if (f.type === "choice") inp = '<select data-hb-rfv="' + i + '"><option value=""></option>' + (f.opts || []).map(function (o) { return "<option" + (o === v ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>";
      else if (f.type === "text") inp = '<input type="text" data-hb-rfv="' + i + '" value="' + esc(v) + '">';
      else if (f.type === "date") inp = '<input type="text" dir="ltr" data-hb-rfv="' + i + '" value="' + esc(v) + '" placeholder="۱۴۰۵/۰۹/۱۰">';
      else inp = '<input type="text" inputmode="decimal" dir="ltr" data-hb-rfv="' + i + '" data-lab="' + esc(String(f.label).toLowerCase()) + '"' + (df ? " data-diff=\"1\"" : "") + ' data-lo="' + esc(rg ? rg[0] : "") + '" data-hi="' + esc(rg ? rg[1] : "") + '" value="' + esc(v) + '">';
      ab = df ? ' <b class="hb-rfab" data-hb-rfab="' + i + '"></b>' : "";
      return '<div class="hb-rfr' + (!df && f.type === "num" && refOut(v, rg && rg[0], rg && rg[1]) ? " bad" : "") + '"><span class="hb-rfl">' + esc(f.label) + "</span>" + inp + '<small class="hb-rfg" dir="ltr">' + (rg ? esc((rg[0] || "…") + " – " + (rg[1] || "…")) : "") + (df ? " ٪" : f.unit ? " " + esc(f.unit) : "") + ab + "</small></div>";
    }).join("") + "</div>";
  }
  // ثبت سابقهٔ تخفیف: چه کسی، از سهم چه کسی (بخش/دکتر یا کلینیک)، چقدر. فقط ثبت سمت دستگاه؛ برای گزارش دقیق به نسخهٔ بعدی اسکریپت می‌افتد.
  function dlogAdd(pk, e) {
    if (!pk || !srvOn()) return Promise.resolve();
    var me = meGet() || {}; e.by = me.name || ""; e.bid = me.id || ""; e.at = isoNow(); e.share = e.share || (SECP ? "clinic" : "own");
    return api({ a: "metaGet", t: tokGet(), ent: "pt", id: pk }).then(function (g) {
      var dl = (g && g.ok && g.x && g.x.dlog) || []; if (!Array.isArray(dl)) dl = []; dl.push(e); if (dl.length > 40) dl = dl.slice(-40);
      return api({ a: "metaSet", t: tokGet(), ent: "pt", id: pk, x: { dlog: dl } });
    }).catch(function () {});
  }
  // پنجرهٔ هزینه (مثل فاکتور)
  var rcRows = [], rcQ = "", rcId = "", rcDisc = "", rcPct = false, rcNote = "", rcNewOpen = false;
  function refCost(id) {
    var r = refItems.filter(function (x) { return x.id === id; })[0]; if (!r) return; rcId = id; rcQ = ""; rcAll = false;
    Promise.all([refSvcGet(), refTg ? Promise.resolve(refTg) : api({ a: "refTargets", t: tokGet() }).then(function (j) { if (j.ok) refTg = j; return j; })]).then(function (aa) {
      var list = aa[0], want = {}; (r.services || []).forEach(function (s) { want[s.name] = s.qty; });
      rcRows = list.map(function (s) { return { name: s.name, price: s.price, qty: want[s.name] || 1, on: !!want[s.name], rep: "", repEff: s.repEff || "", repDays: s.repDays || 0, mine: !!(r.dept && s.grp === r.dept) }; }); rcRows.sort(function (a, b) { return (b.mine ? 1 : 0) - (a.mine ? 1 : 0); });
      var m = document.createElement("div"); m.className = "hb-bnm hb-usm"; m.setAttribute("data-hb-rcm", "");
      rcDisc = ""; rcPct = false; rcNote = ""; rcNewOpen = false;
      m.innerHTML = '<div class="hb-usbox hb-rcbox hb-rcbill"><div class="hb-ush"><b>💳 هزینه‌های «' + esc(r.name) + '»</b><button type="button" class="hb-mx" data-hb-rcx aria-label="بستن">✕</button></div><input type="search" class="hb-bsearch" data-hb-rcq placeholder="🔎 جستجوی خدمت (لمس نام خدمت = یکی اضافه)"><div class="hb-bl hb-rcl" data-hb-rcl></div><div class="hb-rcadd" data-hb-rcadd></div><p class="hb-err" data-hb-rcerr hidden></p><div class="hb-rcbar"><div class="hb-rcsm"><div class="hb-rcc"><span>جمع</span><b data-hb-rcsum></b></div><div class="hb-rcc hb-rcc2"><span>تخفیف</span><span class="hb-bdw"><input type="text" inputmode="numeric" dir="ltr" data-hb-rcdisc placeholder="۰"><button type="button" class="hb-bdm1" data-hb-rcdm><i class="on">تومان</i> / <i>درصد</i></button></span><small data-hb-rcdh></small></div><div class="hb-rcc hb-rcc3"><span>نهایی</span><b data-hb-rcfin></b></div></div><div class="hb-rcnote" data-hb-rcnotebox hidden><input type="text" maxlength="200" data-hb-rcnote placeholder="توضیح / علت تخفیف (اختیاری)"></div><div class="hb-rcact"><button type="button" class="btn primary hb-rcgo" data-hb-rcsend>📤 ارسال</button><span class="hb-rcag"><button type="button" class="btn small ghost" data-hb-rclater>⏭ بعداً</button><button type="button" class="btn small ghost" data-hb-rcnone>بدون هزینه</button><button type="button" class="btn small ghost" data-hb-rcnt>📝 توضیح</button></span></div><small class="hb-rcmut">مالیات در فاکتور اصلی اعمال می‌شود و دریافت وجه هم همان‌جاست.</small></div></div>';
      document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen"); refCostList();
    });
  }
  function refNextHtml(r) {
    var tg = refTg && refTg.ok ? refTg : null, dl = tg ? (tg.depts || []).filter(function (d) { return d.key !== r.dept; }) : [];
    return '<div class="hb-rnext" data-hb-rnext><b>مرحلهٔ بعد</b>'
      + '<label class="hb-usck"><input type="radio" name="hbnx" value="sender" checked> ↩️ برگشت به ' + esc(r.fromName || "فرستنده") + '</label>'
      + '<label class="hb-usck"><input type="radio" name="hbnx" value="reception"> 🧾 برگشت به پذیرش (تسویه)</label>'
      + (dl.length ? '<label class="hb-usck"><input type="radio" name="hbnx" value="dept"> ➡️ ارجاع به بخش دیگر</label><div class="hb-rnx2" hidden><select data-hb-nxdept>' + dl.map(function (d) { return '<option value="' + esc(d.key) + '">' + deptIcon(d.name) + " " + esc(d.name) + "</option>"; }).join("") + '</select><input type="text" maxlength="120" data-hb-nxreason placeholder="دلیل ارجاع"></div>' : "")
      + '<label class="hb-usck"><input type="radio" name="hbnx" value="end"> ✔️ پایان (برگشت لازم نیست)</label></div>';
  }
  function refNextGet() { var m = document.querySelector("[data-hb-rnext]"); if (!m) return null; var c = m.querySelector("input[name=hbnx]:checked"), v = c ? c.value : "sender", o = { to: v }; if (v === "dept") { o.dept = m.querySelector("[data-hb-nxdept]").value; o.reason = m.querySelector("[data-hb-nxreason]").value.trim(); } return o; }
  document.addEventListener("change", function (e) { var t = e.target; if (!t.matches || !t.matches("input[name=hbnx]")) return; var x2 = document.querySelector(".hb-rnx2"); if (x2) x2.hidden = t.value !== "dept"; });
  function rcNeeds(r) { return !!(r.repEff || (!svcItems.length && needsRep(r.name))); }
  function rcAutoRep(r) { if (r.on && !r.rep && rcNeeds(r) && r.repDays > 0) r.rep = isoPlus(isoNow(), r.repDays); }
  var rcAll = false;
  function refCostList() {
    var el = document.querySelector("[data-hb-rcl]"); if (!el) return; var qn = rcQ.toLowerCase(), on1 = [], off1 = [], anyMine = rcRows.some(function (r) { return r.mine; });
    rcRows.forEach(function (r, i) { if (r.on) on1.push(i); else if (qn ? r.name.toLowerCase().indexOf(qn) > -1 : (!anyMine || rcAll || r.mine)) off1.push(i); });
    var idx = on1.concat(off1);
    el.innerHTML = (anyMine ? '<div class="hb-btns hb-center"><button type="button" class="btn ghost small" data-hb-rcall>' + (rcAll ? "فقط خدمات این بخش" : "نمایش همهٔ خدمات") + "</button></div>" : "") + '<div class="hb-blhead"><span>خدمت</span><span>قیمت</span><span>تعداد</span><span>جمع</span></div>' + idx.map(function (i) { var r = rcRows[i]; return '<div class="hb-blr' + (r.on ? " on" : "") + '" data-hb-rcon="' + i + '"><input type="checkbox" class="hb-bck"' + (r.on ? " checked" : "") + ' tabindex="-1"><div class="hb-blmain"><span class="hb-bln">' + svcIcon(r.name) + " " + esc(r.name) + (r.mine ? '<small class="hb-blst">خدمت این بخش</small>' : "") + '</span></div><span class="hb-blpr">' + (r.price ? grp3(r.price) : "۰") + '</span><div class="hb-blqs"><button type="button" class="hb-qb" data-hb-rcm2="' + i + '" aria-label="کم">−</button><input class="hb-blq" type="text" inputmode="numeric" data-hb-rcqty="' + i + '" value="' + toolFa(r.qty) + '"><button type="button" class="hb-qb" data-hb-rcp="' + i + '" aria-label="زیاد">+</button></div><b class="hb-blt">' + (r.on ? grp3(r.qty * r.price) : "") + "</b></div>" + (r.on && rcNeeds(r) ? '<div class="hb-blrep' + (r.rep ? " ok" : "") + '"><div class="hb-brh"><b>📅 تاریخ نوبت بعدی «' + esc(r.name) + '»</b><span class="hb-brv">' + (r.rep ? esc(repLabel(r.rep)) : "⚠️ انتخاب نشده (برای پیامک یادآور)") + '</span></div><div class="hb-brq"><button type="button" data-hb-rcrq="21" data-i="' + i + '">۳ هفته</button><button type="button" data-hb-rcrq="m1" data-i="' + i + '">۱ ماه</button><button type="button" data-hb-rcrq="m3" data-i="' + i + '">۳ ماه</button><button type="button" data-hb-rcrq="m12" data-i="' + i + '">۱ سال</button></div></div>' : ""); }).join("") + (!idx.length ? '<p class="hb-qmsg">خدمتی با این نام در تعرفه‌ها نیست.</p>' : "");
    rcCalc(); rcAddBox();
  }
  function rcSub() { return rcRows.reduce(function (t, r) { return t + (r.on ? r.qty * r.price : 0); }, 0); }
  function rcDiscAmt() { var sub = rcSub(), d = Number(faDigits2(String(rcDisc)).replace(/[^\d.]/g, "")) || 0; if (rcPct) d = Math.round(sub * Math.min(100, d) / 100); return Math.max(0, Math.min(sub, d)); }
  function rcCalc() {
    var sub = rcSub(), d = rcDiscAmt(), s1 = document.querySelector("[data-hb-rcsum]"), f1 = document.querySelector("[data-hb-rcfin]"), h1 = document.querySelector("[data-hb-rcdh]");
    if (s1) s1.textContent = money(sub); if (f1) f1.textContent = money(sub - d); if (h1) h1.textContent = d && rcPct ? "= " + money(d) : "";
  }
  function rcAddBox() {
    var bx = document.querySelector("[data-hb-rcadd]"); if (!bx) return; var qn = rcQ.trim(), ql = qn.toLowerCase();
    if (!qn || rcRows.some(function (r) { return r.name.toLowerCase() === ql; })) { bx.innerHTML = ""; rcNewOpen = false; return; }
    if (!can("tariff")) { bx.innerHTML = rcRows.some(function (r) { return r.name.toLowerCase().indexOf(ql) > -1; }) ? "" : '<p class="hb-mut hb-rcnx">«' + esc(qn) + '» در تعرفه نیست؛ به دکتر ارشد بگویید اضافه کند.</p>'; return; }
    bx.innerHTML = rcNewOpen ? '<div class="hb-rcnf"><b>خدمت جدید: «' + esc(qn) + '»</b><input type="text" inputmode="numeric" dir="ltr" data-hb-rcnp placeholder="قیمت (تومان)"><button type="button" class="btn small primary" data-hb-rcnok>ذخیره در تعرفه و افزودن</button><button type="button" class="btn small ghost" data-hb-rcnno>انصراف</button></div>' : '<button type="button" class="btn small ghost hb-rcnb" data-hb-rcnew>＋ افزودن «' + esc(qn) + '» به تعرفه</button>';
  }
  function rcAddSvc() {
    var np = document.querySelector("[data-hb-rcnp]"), price = Number(faDigits2(np ? np.value : "").replace(/[^\d]/g, "")) || 0, nm = rcQ.trim(), er = document.querySelector("[data-hb-rcerr]"), r0 = refItems.filter(function (x) { return x.id === rcId; })[0] || {};
    if (!nm) return; if (price <= 0) { er.textContent = "قیمت خدمت را بنویسید."; er.hidden = false; return; } er.hidden = true;
    api({ a: "svcList", t: tokGet() }).then(function (j) {
      if (!j.ok) { er.textContent = errMsg(j.err); er.hidden = false; return; }
      var list = (j.items || []).slice(); list.push({ name: nm, price: price, active: 1, grp: r0.dept || "" });
      return api({ a: "svcSave", t: tokGet(), items: list }).then(function (k) {
        if (!k.ok) { er.textContent = errMsg(k.err); er.hidden = false; return; }
        refSvc = null; if (k.items) svcItems = k.items; rcRows.unshift({ name: nm, price: price, qty: 1, on: true, rep: "", repEff: "", repDays: 0, mine: !!r0.dept }); rcQ = ""; rcNewOpen = false; var q1 = document.querySelector("[data-hb-rcq]"); if (q1) q1.value = ""; toast("✅ «" + nm + "» به تعرفه اضافه شد."); refCostList();
      });
    });
  }
  function refCostClose() { var m = document.querySelector("[data-hb-rcm]"); if (m) m.remove(); document.documentElement.classList.remove("hb-mnuopen"); }
  function refCostSend(items, disc) {
    var er = document.querySelector("[data-hb-rcerr]"), bs = document.querySelectorAll("[data-hb-rcsend],[data-hb-rcnone],[data-hb-rclater]"); [].forEach.call(bs, function (b) { b.disabled = true; });
    var r0 = refItems.filter(function (x) { return x.id === rcId; })[0] || {}, dn = (deptOne(r0.dept) || {}).name || r0.toName || "", note = rcNote.trim();
    api({ a: "refDone", t: tokGet(), id: rcId, v: { items: items } }).then(function (j) {
      if (!j.ok) { [].forEach.call(bs, function (b) { b.disabled = false; }); er.textContent = errMsg(j.err); er.hidden = false; return; }
      var fin = function (extra) { refCostClose(); toast("✅ کار این پرونده ثبت شد" + (items.length ? "؛ هزینه در فاکتور پذیرش آمد" : "") + " و فرستنده مطلع شد." + (extra || ""), extra ? 7000 : undefined); refEnter(); };
      if (!(disc > 0) || !items.length || !r0.pkey) return fin();
      api({ a: "invList", t: tokGet(), pkey: r0.pkey }).then(function (l) {
        var inv = l && l.ok ? (l.items || []).filter(function (x) { return x.date === isoNow() && (x.status === "pending" || x.status === "partial"); })[0] : null, log = { amt: disc, dept: dn, rid: rcId, note: note };
        if (!inv) { log.ok = 0; dlogAdd(r0.pkey, log); return fin(" ⚠️ فاکتور برای اعمال تخفیف پیدا نشد؛ تخفیف را در فاکتور اصلی بزنید."); }
        return api({ a: "invDisc", t: tokGet(), id: inv.id, disc: (Number(inv.disc) || 0) + disc }).then(function (k) {
          log.ok = k && k.ok ? 1 : 0; log.inv = inv.id; dlogAdd(r0.pkey, log);
          if (k && k.ok) { invItems = invItems.map(function (x) { return x.id === k.item.id ? k.item : x; }); return fin(" · تخفیف " + money(disc) + " اعمال شد."); }
          fin(" ⚠️ تخفیف اعمال نشد (" + (k && k.err === "auth" ? "دسترسی ندارید" : "مبلغ یا وضعیت فاکتور") + ")؛ به پذیرش بگویید.");
        });
      });
    });
  }
  document.addEventListener("input", function (e) {
    var t = e.target; if (!t.matches) return;
    if (t.matches("[data-hb-rcq]")) { rcQ = t.value.trim(); refCostList(); return; }
    if (t.matches("[data-hb-rcdisc]")) { if (!rcPct) { var dn1 = Number(faDigits2(t.value).replace(/[^\d]/g, "")) || 0; t.value = dn1 ? grp3(dn1) : ""; } rcDisc = t.value; rcCalc(); return; }
    if (t.matches("[data-hb-rcnp]")) { var pn1 = Number(faDigits2(t.value).replace(/[^\d]/g, "")) || 0; t.value = pn1 ? grp3(pn1) : ""; return; }
    if (t.matches("[data-hb-rcnote]")) { rcNote = t.value; return; }
    if (t.matches("[data-hb-rfv]") && (t.hasAttribute("data-diff") || t.getAttribute("data-lab") === "wbc")) { var pn0 = t.closest("[data-hb-rfpanel]"); if (pn0) { rfDiff(pn0); return; } }
    if (t.matches("[data-hb-rfv]") && t.hasAttribute("data-lo")) { var o = refOut(t.value, t.getAttribute("data-lo"), t.getAttribute("data-hi")); t.closest(".hb-rfr").classList.toggle("bad", !!o); }
  });
  document.addEventListener("change", function (e) {
    var t = e.target; if (!t.matches) return;
    if (t.matches("[data-hb-rcqty]")) { var i = +t.getAttribute("data-hb-rcqty"), n = Number(faDigits2(t.value)) || 1; rcRows[i].qty = Math.max(1, Math.min(99, n)); rcRows[i].on = true; refCostList(); return; }
  });
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    var m = t.closest("[data-hb-rcm]");
    if (m) {
      if (t.closest("[data-hb-rcx],[data-hb-rclater]") || t === m) { refCostClose(); toast("⏳ هزینه ثبت نشد؛ ارجاع «در انتظار هزینه» می‌ماند.", 3500); return; }
      if (t.closest("[data-hb-rcdm]")) { rcPct = !rcPct; var ii = m.querySelectorAll("[data-hb-rcdm] i"); if (ii.length > 1) { ii[0].classList.toggle("on", !rcPct); ii[1].classList.toggle("on", rcPct); } rcCalc(); return; }
      if (t.closest("[data-hb-rcnt]")) { var nb = m.querySelector("[data-hb-rcnotebox]"); nb.hidden = !nb.hidden; if (!nb.hidden) { var ni = nb.querySelector("input"); ni.value = rcNote; ni.focus(); } return; }
      if (t.closest("[data-hb-rcnew]")) { rcNewOpen = true; rcAddBox(); var np0 = m.querySelector("[data-hb-rcnp]"); if (np0) np0.focus(); return; }
      if (t.closest("[data-hb-rcnno]")) { rcNewOpen = false; rcAddBox(); return; }
      if (t.closest("[data-hb-rcnok]")) { rcAddSvc(); return; }
      if ((b = t.closest("[data-hb-rcm2]"))) { var i1 = +b.getAttribute("data-hb-rcm2"); if (rcRows[i1].qty > 1) rcRows[i1].qty--; else rcRows[i1].on = false; refCostList(); return; }
      if ((b = t.closest("[data-hb-rcp]"))) { var i2 = +b.getAttribute("data-hb-rcp"); if (rcRows[i2].on) rcRows[i2].qty = Math.min(99, rcRows[i2].qty + 1); rcRows[i2].on = true; rcAutoRep(rcRows[i2]); refCostList(); return; }
      if (t.closest("[data-hb-rcall]")) { rcAll = !rcAll; refCostList(); return; }
      if (t.closest("[data-hb-rcqty]")) return;
      if ((b = t.closest("[data-hb-rcon]"))) { var i3 = +b.getAttribute("data-hb-rcon"); rcRows[i3].on = !rcRows[i3].on; rcAutoRep(rcRows[i3]); refCostList(); return; }
      if ((b = t.closest("[data-hb-rcrq]"))) { var k = b.getAttribute("data-hb-rcrq"), ri = +b.getAttribute("data-i"), td0 = isoNow(); rcRows[ri].rep = k === "21" ? isoPlus(td0, 21) : addMonths(td0, +k.slice(1)); refCostList(); return; }
      if (t.closest("[data-hb-rcsend]")) { var miss = rcRows.filter(function (r) { return r.on && rcNeeds(r) && !r.rep; })[0]; if (miss) { var er9 = m.querySelector("[data-hb-rcerr]"); er9.textContent = "تاریخ نوبت بعدی «" + miss.name + "» را انتخاب کنید (برای پیامک یادآور لازم است)."; er9.hidden = false; return; } var it = rcRows.filter(function (r) { return r.on; }).map(function (r) { var o = { name: r.name, qty: r.qty, price: r.price }; if (r.rep) o.rep = r.rep; return o; }); if (!it.length) { var er = m.querySelector("[data-hb-rcerr]"); er.textContent = "خدمتی انتخاب نشده؛ اگر هزینه ندارد «بدون هزینه» را بزنید."; er.hidden = false; return; } refCostSend(it, rcDiscAmt()); return; }
      if (t.closest("[data-hb-rcnone]")) { hbAsk("این ارجاع بدون هزینه بسته شود؟", "بله، بدون هزینه", function () { refCostSend([]); }); return; }
      return;
    }
    if ((b = t.closest("[data-hb-rfstd]"))) { var dk0 = b.getAttribute("data-hb-rfstd"), id0 = b.closest("[data-hb-refform]").getAttribute("data-hb-refform"); b.disabled = true; tplStdRun(dk0, function () { refTpls = null; refShow(id0); }); return; }
    if ((b = t.closest("[data-hb-rftab]"))) { var fm = b.closest("[data-hb-refform]"), tid = b.getAttribute("data-hb-rftab"); var ttl = fm.querySelector("[data-hb-rshtitle]"); if (ttl) ttl.textContent = b.textContent.replace(/^⭐\s*/, ""); [].forEach.call(fm.querySelectorAll("[data-hb-rftab]"), function (x) { x.classList.toggle("primary", x === b); x.classList.toggle("ghost", x !== b); }); [].forEach.call(fm.querySelectorAll("[data-hb-rfpanel]"), function (pn) { pn.hidden = pn.getAttribute("data-hb-rfpanel") !== tid; }); return; }
    if ((b = t.closest("[data-hb-rfcost]"))) { refCost(b.getAttribute("data-hb-rfcost")); return; }
    if ((b = t.closest("[data-hb-rfedit]"))) { var id = b.getAttribute("data-hb-rfedit"), r0 = refItems.filter(function (x) { return x.id === id; })[0], out = refBox().querySelector("[data-hb-refout]"); refTplGet().then(function (tp) { b.parentNode.outerHTML = refResForm(r0, tp); }); return; }
    if ((b = t.closest("[data-hb-rfsave2]"))) {
      var f = b.closest("[data-hb-refform]"), rid = f.getAttribute("data-hb-refform"), r = refItems.filter(function (x) { return x.id === rid; })[0], er2 = f.querySelector("[data-hb-rferr]"), rows = [], names = [], blocks = [];
      [].forEach.call(f.querySelectorAll("[data-hb-rfpanel]"), function (pn) {
        var tp = (refTpls || []).filter(function (x) { return x.id === pn.getAttribute("data-hb-rfpanel"); })[0]; if (!tp) return; var used = false, mb = [];
        tp.fields.forEach(function (fd0, i) {
          var inp = pn.querySelector('[data-hb-rfv="' + i + '"]'); if (!inp) return;
          if (inp.getAttribute("data-multi")) { var mt = inp.value.trim(); if (mt) { mb.push(fd0.label + ":\n" + mt); used = true; } return; }
          var v = faDigits2(inp.value), rg = refRange(fd0, r.species); if (v === "") return; used = true;
          if (inp.hasAttribute("data-diff")) { var ab0 = inp.getAttribute("data-abs"); v = v + "%" + (ab0 !== null && ab0 !== "" ? "(" + ab0 + ")" : ""); }
          rows.push({ label: tp.name.slice(0, 14) + " · " + fd0.label, unit: inp.hasAttribute("data-diff") ? "" : (fd0.unit || ""), val: v, lo: fd0.type === "num" && rg ? rg[0] : "", hi: fd0.type === "num" && rg ? rg[1] : "", type: fd0.type });
        });
        if (mb.length) blocks.push("【" + tp.name + "】\n" + mb.join("\n\n")); if (used) names.push(tp.name);
      });
      var tx = f.querySelector("[data-hb-rftext]").value.trim(); if (blocks.length) tx = blocks.join("\n\n") + (tx ? "\n\n【Interpretation】\n" + tx : "");
      if (tx.length > 3000) { er2.textContent = "متن گزارش بیش از ۳۰۰۰ نویسه است؛ کوتاه‌تر کنید."; er2.hidden = false; return; }
      if (!tx && !rows.length) { er2.textContent = "نتیجه یا تحلیل را وارد کنید."; er2.hidden = false; return; }
      b.disabled = true;
      var ag3 = r.x && r.x.birth && typeof ageText === "function" ? ageText(r.x.birth) : "", mt = [["owner", r.owner], ["age", ag3], ["breed", r.x && r.x.breed], ["vet", r.fromName], ["resp", dispName((meGet() || {}).name, (meGet() || {}).roleName)]].filter(function (m) { return m[1]; }).map(function (m) { return { label: m[0], val: String(m[1]).slice(0, 60), unit: "", lo: "", hi: "", type: "meta" }; });
      api({ a: "refResult", t: tokGet(), id: rid, v: { tpl: names.join(" + ").slice(0, 40), text: tx, rows: rows.concat(mt) } }).then(function (j) { if (!j.ok) { b.disabled = false; er2.textContent = errMsg(j.err); er2.hidden = false; return; } toast("✅ نتیجه در پرونده ثبت شد."); var k = refItems.indexOf(r); if (k > -1) refItems[k] = Object.assign({}, r, j.item); refShow(rid); refCost(rid); });
    }
  });
  function refForm(r, vid) {
    var m = document.createElement("div"); m.className = "hb-bnm hb-usm"; m.setAttribute("data-hb-rfm", "");
    m.innerHTML = '<div class="hb-usbox"><div class="hb-ush"><b>📤 ارجاع ' + esc(r.name) + '</b><button type="button" class="hb-mx" data-hb-rfx aria-label="بستن">✕</button></div><div class="hb-usf" data-hb-rfbody><p class="hb-qmsg">در حال بارگذاری…</p></div></div>';
    document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen");
    m._r = r; m._vid = vid;
    Promise.all([refTg ? Promise.resolve(refTg) : api({ a: "refTargets", t: tokGet() }), api({ a: "cfgGet", t: tokGet() }), refSvcGet(), r.pkey ? api({ a: "refList", t: tokGet(), scope: "pkey", pkey: r.pkey }) : Promise.resolve(null)]).then(function (a) {
      var b = m.querySelector("[data-hb-rfbody]"); if (!b) return; var tg = a[0]; m._sv = a[2] || [];
      var act = a[3] && a[3].ok ? (a[3].items || []).filter(function (x) { return x.status === "open" || x.status === "result"; }) : [];
      var busyD = {}; act.forEach(function (x) { busyD[x.dept] = x; });
      if (!tg.ok) { b.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(tg.err)) + "</p>"; return; } refTg = tg;
      m._rs = (a[1] && a[1].ok && a[1].cfg && a[1].cfg.ref_reasons) || {};
      var opts = tg.depts.map(function (d) { return '<option value="d:' + esc(d.key) + '"' + (busyD[d.key] ? " disabled" : "") + ">" + esc((deptIcon(d.name)) + " " + d.name) + (busyD[d.key] ? " ⛔ در جریان" : "") + "</option>"; }).join("");
      var busyN = Object.keys(busyD).map(function (k) { return busyD[k].toName || "بخش"; });
      b.innerHTML = opts ? '<label>ارجاع به بخش' + (busyN.length ? '<small class="hb-mut">«' + esc(r.name) + '» هم‌اکنون در «' + esc(busyN.join("، ")) + '» است. تا وقتی کار آن بخش تمام نشود یا ارجاع لغو نشود، به همان بخش دوباره ارجاع داده نمی‌شود؛ ارجاع به بخش‌های دیگر آزاد است.</small>' : "") + '<select data-hb-rfto><option value="">— انتخاب بخش —</option>' + opts + '</select></label><div data-hb-rfrs></div><label>شرح (اختیاری)<textarea rows="3" maxlength="600" data-hb-rfnote placeholder="اگر مورد خاص‌تری لازم است اینجا بنویسید"></textarea></label><p class="hb-err" data-hb-rferr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-rfsave>ارسال ارجاع</button><button type="button" class="btn ghost" data-hb-rfx>انصراف</button></div>'
        : '<p class="hb-qmsg">هنوز بخشی تعریف نشده است. از ☰ ← تنظیمات ← بخش‌ها تعریف کنید.</p>';
      var sel = b.querySelector("[data-hb-rfto]"); if (sel) sel.addEventListener("change", function () { rfReasons(m); });
    });
  }
  function rfReasons(m) {
    var bx = m.querySelector("[data-hb-rfrs]"), v = m.querySelector("[data-hb-rfto]").value.slice(2), l = (m._rs && m._rs[v]) || [], sv = (m._sv || []).filter(function (x) { return x.grp === v; });
    bx.innerHTML = (sv.length ? '<b class="hb-mut">کار درخواستی از این بخش (از تعرفه؛ تعداد را خود بخش موقع ثبت هزینه می‌نویسد)</b><div class="hb-rfck">' + sv.map(function (x, i) { return '<div class="hb-rfq"><label class="hb-usck"><input type="checkbox" data-hb-rfrk="s' + i + '" data-sv="1" value="' + esc(x.name) + '" data-p="' + (x.price || 0) + '"> ' + esc(x.name) + '</label></div>'; }).join("") + "</div>" : "")
      + (l.length ? '<b class="hb-mut">موارد دیگر</b><div class="hb-rfck">' + l.map(function (x, i) { return '<label class="hb-usck"><input type="checkbox" data-hb-rfrk="' + i + '" value="' + esc(x) + '"> ' + esc(x) + "</label>"; }).join("") + "</div>" : "");
  }
  function refLines(c) { var o = []; [].forEach.call(c.querySelectorAll(".hb-refl"), function (l) { var s = l.querySelector("[data-hb-rfsv]"); if (!s.value) return; var op = s.options[s.selectedIndex]; o.push({ name: s.value, qty: Number(faDigits(l.querySelector("[data-hb-rfq]").value).replace(/\D/g, "")) || 1, price: Number(op.getAttribute("data-p")) || 0 }); }); return o; }
  function refClose() { var m = document.querySelector("[data-hb-rfm]"); if (m) m.remove(); document.documentElement.classList.remove("hb-mnuopen"); }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-reftab]"))) { refTab = b.getAttribute("data-hb-reftab"); refEnter(); return; }
    if ((b = t.closest("[data-hb-refdf]"))) { refDF = b.getAttribute("data-hb-refdf"); refEnter(); return; }
    if ((b = t.closest("[data-hb-refone]"))) { var rid1 = b.getAttribute("data-hb-refone"), r1 = refItems.filter(function (x) { return x.id === rid1; })[0]; if (r1 && refDept && deptType(refDept) === "care" && r1.status === "open" && can("pat_edit") && can("clinical") && can("patients")) { refOpenVisit(r1); return; } if (r1 && !refDept && (refTab === "wait" || refTab === "got") && can("patients") && !SECP) { refOpenFile(r1); return; } refShow(rid1); return; }
    if (t.closest("[data-hb-refback]")) { refEnter(); return; }
    if (t.closest("[data-hb-rfadd]")) { var c0 = t.closest("[data-hb-rfm]") || t.closest("[data-hb-refform]"); var ls = c0 && c0.querySelector("[data-hb-rflines]"); if (ls) ls.insertAdjacentHTML("beforeend", refLineHtml(refSvc || [])); return; }
    if ((b = t.closest("[data-hb-rfdel]"))) { var ln = b.closest(".hb-refl"), par = ln.parentNode; if (par.children.length > 1) ln.remove(); else { ln.querySelector("select").value = ""; ln.querySelector("input").value = "1"; } return; }
    if ((b = t.closest("[data-hb-refcancel]"))) { var cid = b.getAttribute("data-hb-refcancel"); hbAsk("این ارجاع لغو شود؟", "لغو ارجاع", function () { api({ a: "refSet", t: tokGet(), id: cid }).then(function (j) { if (!j.ok) { toast("⚠️ " + errMsg(j.err)); return; } toast("✅ ارجاع لغو شد."); refEnter(); }); }); return; }
    if ((b = t.closest("[data-hb-refbtn]"))) { var pk = b.getAttribute("data-hb-refbtn"), g = ptGroup(pk); if (!g.length) return; var r0 = Object.assign({}, g[0], ptEff(g)), tv = emptyTodayVisit(pk) || g.filter(function (x) { return x.date === isoNow(); })[0] || g[0]; refForm(r0, tv.id); return; }
    var m = t.closest("[data-hb-rfm]");
    if (m && (t.closest("[data-hb-rfx]") || t === m)) { refClose(); return; }
    if (m && t.closest("[data-hb-rfsave]")) {
      var er = m.querySelector("[data-hb-rferr]"), to = m.querySelector("[data-hb-rfto]").value, r = m._r, svs = [], picked = [].map.call(m.querySelectorAll("[data-hb-rfrk]:checked"), function (c) { if (c.getAttribute("data-sv")) svs.push({ name: c.value, qty: 1, price: Number(c.getAttribute("data-p")) || 0 }); return c.value; }), nt = m.querySelector("[data-hb-rfnote]").value.trim(), rs = picked.join("، ");
      if (!to) { er.textContent = "بخش را انتخاب کنید."; er.hidden = false; return; } if (!rs && !nt) { er.textContent = "یک دلیل انتخاب کنید یا شرح بنویسید."; er.hidden = false; return; }
      var nfull = nt; if (rs.length > 120) { nfull = rs + (nt ? "\n" + nt : ""); rs = picked[0] + " و ..."; } if (!rs) rs = nt.slice(0, 100);
      var v = { pkey: r.pkey, vid: m._vid, name: r.name, species: r.species, owner: ((r.otitle || "") + " " + (r.owner || "")).trim(), phone: r.phone, fno: r.fno, reason: rs, note: nfull, services: svs, x: { birth: r.birth || "", breed: r.breed || "" } };
      if (to.charAt(0) === "d") v.dept = to.slice(2); else v.toId = to.slice(2);
      t.closest("[data-hb-rfsave]").disabled = true;
      api({ a: "refSave", t: tokGet(), v: v }).then(function (j) { if (!j.ok) { t.closest("[data-hb-rfsave]").disabled = false; er.textContent = errMsg(j.err); er.hidden = false; return; } refClose(); toast("✅ ارجاع به " + j.item.toName + " فرستاده شد."); tdRefsAt = 0; try { if (todayBox()) { todayRender(); tdRefsLoad(); } } catch (e5) {} });
      return;
    }
  });
  function meRefresh() {
    if (!isDr() || !srvOn()) return;
    Promise.all([api({ a: "me", t: tokGet() }), api({ a: "deptList", t: tokGet() })]).then(function (aa) {
      var j = aa[0], dj = aa[1]; if (dj && dj.ok) deptSync(dj.depts || []); setTimeout(greet, 0);
      if (!j || !j.ok) return; var old = localStorage.getItem("dm_hb_me") || "";
      var nw = JSON.stringify({ name: j.name || "", roleName: j.roleName || "", perms: j.perms || [], id: j.id || "", dept: j.dept || "", v38: "id" in j });
      try { localStorage.setItem("dm_hb_me", nw); } catch (x) {}
      var v = root.getAttribute("data-dview") || ""; if (v && (VIEW_PERM[v] || /^dp_/.test(v)) && !viewOK(v)) dview(firstView()); else if (v === "refs" && !can("today") && !can("refer") && firstView() !== "refs") dview(firstView());
      if ((viewOK("pharm") || viewOK("shp")) && (can("stock_mgr") || can("users"))) stkLoad(true);
      var me1 = j.id || ""; Promise.all([api({ a: "refList", t: tokGet(), scope: "inbox" }), api({ a: "refList", t: tokGet(), scope: "sent" })]).then(function (a) { var n = 0; if (a[0] && a[0].ok) n += a[0].items.filter(function (x) { return x.toId && x.toId === me1 && x.status !== "done"; }).length; if (a[1] && a[1].ok) n += a[1].items.filter(function (x) { return x.fromId === me1 && x.status === "done" && x.x && x.x.seen === false; }).length; refBadge(n); });
    });
  }
  try { deptSync(deptsGet()); } catch (e9) {}
  setTimeout(function () { if (!isDr() || !srvOn()) return; try { svcLoad(); if (viewOK("pharm") || viewOK("store") || viewOK("shp")) stkLoad(); if (!ptLoaded && can("patients") && !SECP) api({ a: "patList", t: tokGet() }).then(function (j) { if (j && j.ok && !ptLoaded) { ptItems = j.items || []; ptLoaded = true; cPut("pat", { items: ptItems }); } }); } catch (e) {} }, 2500);
  setTimeout(meRefresh, 1200); setInterval(function () { if (!document.hidden) meRefresh(); }, 300000);
  // ---- داروخانه، انبار، تجهیزات، خرید (v40) ----
  var STK = null, stkAt = 0, stkV = "", stkQ = "", stkJd = {}, stkAfter = "";
  var STK_KIND = { pharm: "drug", pdef: "drug", psale: "drug", shp: "drug", shdef: "drug", shbuy: "drug", shsale: "drug", store: "cons", sdef: "cons", equip: "equip" }, STK_ST = { ok: "✅ سالم", repair: "🔧 در تعمیر", broken: "⛔ خراب", retired: "🗄 کنار گذاشته" };
  var STK_UNITS = ["عدد", "ویال", "آمپول", "قرص", "بسته", "جعبه", "شیشه", "سی‌سی", "میلی‌لیتر", "گرم", "رول", "جفت"];
  function isShopIt(i) { return !!(i && i.x && i.x.shop); }
  function shopCtx() { return /^sh/.test(stkV); }
  function kOk(i, kind) { return i.kind === kind && (kind !== "drug" || isShopIt(i) === shopCtx()); }
  function itemById(id) { return ((STK && STK.items) || (cGet("stk") || {}).items || []).filter(function (x) { return x.id === id; })[0] || null; }
  function alShop(a) { var it = a && a.item ? itemById(a.item) : null; return isShopIt(it); }
  function stkBox() { return q("[data-hb-stkbox]"); }
  function stkLoad(force) { if (!STK && !force) { var kc = cGet("stk"); if (kc && kc.items) { STK = kc; stkAt = 0; api({ a: "stkList", t: tokGet() }).then(function (j) { if (j.ok && j.items) { j.alerts = j.alerts || []; j.can = j.can || {}; var chg = JSON.stringify(kc) !== JSON.stringify(j); STK = j; stkAt = Date.now(); cPut("stk", j); stkBadge(j.alerts.length); if (chg && stkBox() && STK_KIND[stkV]) stkRender(); } else offlineNote(j); }); return Promise.resolve(kc); } }
    if (STK && !force && Date.now() - stkAt < 20000) return Promise.resolve(STK); return api({ a: "stkList", t: tokGet() }).then(function (j) { if (j.ok && j.items) { j.alerts = j.alerts || []; j.can = j.can || {}; STK = j; stkAt = Date.now(); cPut("stk", j); stkBadge(j.alerts.length); } else if (j.ok) j = { ok: false, err: "old" }; return j; }); }
  function stkBadge(n) { try { localStorage.setItem("dm_hb_stkn", String(n || 0)); } catch (x) {} [].forEach.call(document.querySelectorAll("[data-hb-stkn]"), function (e) { e.textContent = n ? toolFa(n) : ""; e.hidden = !n; }); }
  function stkMsg(h) { var bx = stkBox(); if (bx) bx.innerHTML = '<div class="hb-ptform">' + h + "</div>"; }
  function expLbl(iso) { if (!iso) return ""; var p = iso.split("-"); return toolFa(p[1] + "/" + p[0]); }
  function expCls(iso, days) { if (!iso) return ""; var td = isoNow(); if (iso < td) return "bad"; return iso <= isoPlus(td, days || (STK && STK.expDef) || 90) ? "warn" : ""; }
  function stkEnter(v) {
    stkV = v || stkV; if (v) STKTAB = "stock"; buyKind = stkV === "buyc" ? "cons" : "drug"; var bx = stkBox(); if (!bx) return; if (!STK) stkMsg('<p class="hb-qmsg">در حال بارگذاری…</p>');
    stkLoad(true).then(function (j) { if (!j.ok) { stkMsg('<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"); return; } if (stkAfter) { var z = stkAfter; stkAfter = ""; if (z === "#buy") buyForm(); else stkItem(z); return; } if (stkV === "psale" || stkV === "shsale") saleEnter(); else if (isBuyV(stkV)) buyEnter(); else stkRender(); });
  }
  function stkAlertsHtml(kind) {
    var al = (STK.alerts || []).filter(function (a) { return kind === "buy" ? a.t === "pending" : a.kind === kind && (kind !== "drug" || alShop(a) === shopCtx()); }); if (!al.length) return "";
    var IC = { low: "📉", exp: "⏳", expired: "⛔", equip: "🔧", warranty: "🛡", pending: "🧾", neg: "❗" };
    return '<div class="hb-stal"><b>⚠️ هشدارها (' + toolFa(al.length) + ")</b>" + al.map(function (a) { return '<div class="hb-stal1' + (a.t === "expired" || a.t === "low" || a.t === "neg" ? " bad" : "") + '"' + (a.item ? ' data-hb-stitem="' + esc(a.item) + '" role="button"' : "") + ">" + IC[a.t] + " <b>" + esc(a.name) + "</b> " + esc(toolFa(String(a.msg).replace(/\d{4}-\d{2}-\d{2}/g, function (d) { return jLabel(d); }))) + "</div>"; }).join("") + "</div>";
  }
  var STKTAB = "stock";
  function stkTabsHtml() {
    if (stkV !== "pharm" && stkV !== "store" && stkV !== "shp") return ""; var t = [["stock", "📦 موجودی"], ["card", "📒 کارتکس"], ["exp", "⏳ انقضا"]]; if ((stkV === "pharm" || stkV === "shp") && repFull()) t.push(["rep", "📊 گزارش"]); if (stkV === "shp" && (STK.can || {}).mgr) t.push(["count", "🧮 انبارگردانی"]);
    return '<div class="hb-ftabs ' + (t.length === 5 ? "five" : t.length === 4 ? "four" : t.length === 3 ? "three" : "two") + '">' + t.map(function (x) { return '<button type="button" class="btn ' + (STKTAB === x[0] ? "primary" : "ghost") + '" data-hb-sttab="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>";
  }
  function stkRender() {
    var bx = stkBox(), kind = STK_KIND[stkV], c = STK.can || {}; if (!bx || !kind) return;
    if (STKTAB === "exp") { expReport(); return; }
    if (STKTAB === "rep" && stkV === "pharm" && repFull()) { saleReport(stkRepDays || 30); return; } if (STKTAB === "rep" && stkV === "shp" && repFull()) { shopReport(); return; } if (STKTAB === "count" && stkV === "shp" && c.mgr) { shopCount(); return; } if (STKTAB === "rep" || STKTAB === "count") STKTAB = "stock";
    var qn = stkQ.toLowerCase(), l = STK.items.filter(function (x) { return kOk(x, kind) && (x.active || c.mgr) && (!qn || (x.name + " " + (x.cat || "") + " " + (x.serial || "") + " " + ((x.x && x.x.barcode) || "")).toLowerCase().indexOf(qn) > -1); });
    l.sort(function (a, b) { return a.active !== b.active ? (a.active ? -1 : 1) : a.name < b.name ? -1 : 1; });
    var isDef = stkV === "pdef" || stkV === "sdef" || stkV === "shdef", TTL = { pharm: "موجودی دارو", pdef: "تعریف کالای دارو", shp: "موجودی پت‌شاپ", shdef: "تعریف کالای پت‌شاپ", store: "موجودی انبار", sdef: "تعریف کالای انبار", equip: "تجهیزات" };
    var btns = kind === "equip" ? (c.mgr ? '<button type="button" class="btn primary small" data-hb-stnew>＋ دستگاه جدید</button>' : "")
      : isDef ? ((c.mgr || (stkV === "shdef" && can("c_defsh"))) ? '<button type="button" class="btn primary small" data-hb-stnew>＋ کالای جدید</button>' : "") + (kind === "drug" && !shopCtx() && can("users") ? '<button type="button" class="btn ghost small" data-hb-stmargin>⚙️ درصد سود پیش‌فرض ٪' + toolFa(STK.margin != null ? STK.margin : 30) + "</button>" : "")
      : STKTAB === "card" ? "" : (c.use || c.mgr ? '<button type="button" class="btn primary small" data-hb-stuse>➖ ثبت مصرف</button>' : "");
    var rows = l.map(function (x) {
      if (kind === "equip") return '<button type="button" class="hb-usr hb-stc' + (x.active ? "" : " off") + '" data-hb-stitem="' + esc(x.id) + '"><span><b>' + esc(x.name) + "</b><small>" + esc([x.brand, x.serial ? "سریال " + x.serial : "", x.loc].filter(Boolean).join(" · ")) + "</small></span><em>" + (STK_ST[x.status] || "") + (x.warranty ? "<small>گارانتی تا " + esc(jLabel(x.warranty)) + "</small>" : "") + "</em></button>";
      var low = x.min > 0 && x.stock <= x.min, ec = expCls(x.nextExp, x.expDays);
      return '<button type="button" class="hb-usr hb-stc' + (x.active ? "" : " off") + '" data-hb-stitem="' + esc(x.id) + '"><span><b>' + esc(x.name) + "</b>" + (x.cat ? "<small>" + esc(x.cat) + "</small>" : "") + '</span><em><b class="hb-stq' + (low ? " bad" : "") + '">' + toolFa(x.stock) + " " + esc(x.unit || "") + "</b>" + (x.nextExp ? '<small class="hb-ste ' + ec + '">انقضا ' + expLbl(x.nextExp) + "</small>" : "") + (kind === "drug" && x.x && x.x.auto ? "<small>⚙️ خودکار با خدمات</small>" : "") + "</em></button>";
    }).join("");
    bx.innerHTML = '<div class="hb-ptform"><h3 class="hb-pth hb-ctr">' + esc(TTL[stkV] || "") + "</h3>" + stkTabsHtml() + (STKTAB === "card" && stkTabsHtml() ? '<p class="hb-mut hb-stnote">یک کالا را انتخاب کنید تا کارتکس (گردش خرید، فروش، مصرف و دورریز) آن باز شود.</p>' : "") + (isDef || STKTAB === "card" ? "" : stkAlertsHtml(kind)) + '<div class="hb-usbtns hb-stbtns">' + btns + '</div><div class="hb-scanrow hb-scansr"><input type="search" class="hb-bsearch" data-hb-stq placeholder="🔎 جستجو (نام یا بارکد)…" value="' + esc(stkQ) + '">' + (kind !== "equip" ? '<button type="button" class="btn small ghost" data-hb-scan="find" aria-label="اسکن">📷</button>' : "") + '</div><div data-hb-stlist>' + (rows || '<p class="hb-qmsg">' + (STK.items.some(function (x) { return kOk(x, kind); }) ? "موردی پیدا نشد." : kind === "equip" ? "هنوز دستگاهی ثبت نشده است." : "هنوز کالایی تعریف نشده است." + (c.mgr ? " با «＋ کالای جدید» شروع کنید." : "")) + "</p>") + "</div></div>";
  }
  function stkItem(id) {
    var bx = stkBox(); if (!bx) return; var c = STK.can || {};
    stkMsg('<p class="hb-qmsg">در حال بارگذاری…</p>');
    api({ a: "stkGet", t: tokGet(), id: id }).then(function (j) {
      if (!j.ok) { stkMsg('<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"); return; }
      var x = j.item, eq = x.kind === "equip", T = { "in": "➕ خرید", use: "➖ مصرف", waste: "🗑 دورریز", adj: "🧮 اصلاح", count: "🧮 انبارگردانی", inv: "🧾 فاکتور" };
      var h = '<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><div class="hb-ptfile"><h4 class="hb-ptsec">' + esc(x.name) + (x.active ? "" : " (غیرفعال)") + '</h4><div class="hb-refkv">';
      if (eq) h += [["وضعیت", STK_ST[x.status]], ["برند / مدل", x.brand], ["سریال", x.serial], ["محل", x.loc], ["تاریخ خرید", x.buyDate ? jLabel(x.buyDate) : ""], ["گارانتی تا", x.warranty ? jLabel(x.warranty) : ""], ["قیمت خرید", x.price ? money(x.price) : ""]].filter(function (r) { return r[1]; }).map(function (r) { return "<div><span>" + r[0] + "</span><b>" + esc(r[1]) + "</b></div>"; }).join("");
      else h += "<div><span>موجودی</span><b" + (x.min > 0 && x.stock <= x.min ? ' class="hb-red"' : "") + ">" + toolFa(x.stock) + " " + esc(x.unit || "") + "</b></div>" + (x.cat ? "<div><span>گروه</span><b>" + esc(x.cat) + "</b></div>" : "") + (x.min ? "<div><span>حداقل موجودی</span><b>" + toolFa(x.min) + "</b></div>" : "") + (x.expDays ? "<div><span>هشدار انقضا</span><b>" + toolFa(x.expDays) + " روز قبل</b></div>" : "") + (x.kind === "drug" ? "<div><span>نحوهٔ کسر</span><b>" + (x.x && x.x.auto ? "خودکار با خدمات" : "انتخاب دکتر در فاکتور") + "</b></div>" + (j.sell != null || (STK && STK.items) ? (function () { var li = (STK.items || []).filter(function (y) { return y.id === x.id; })[0] || {}; return (li.sell ? "<div><span>قیمت فروش واحد</span><b>" + money(li.sell) + (x.x && x.x.sell ? " (ثابت)" : "") + "</b></div>" : "") + (li.cost ? "<div><span>قیمت خرید واحد</span><b>" + money(li.cost) + "</b></div>" : ""); })() : "") : "");
      h += "</div>" + (x.note ? '<p class="hb-refnote">' + esc(x.note) + "</p>" : "");
      if (!eq) h += '<h4 class="hb-ptsec">سری‌ها (Lot)</h4>' + (x.lots.length ? '<table class="hb-invt"><tr><th>سری</th><th>انقضا</th><th>مقدار</th></tr>' + x.lots.map(function (l) { if (l.qty < 0) return '<tr class="hb-rbad"><td>کسری</td><td>—</td><td dir="ltr">' + toolFa(l.qty) + "</td></tr>"; return "<tr><td>" + esc(l.lot || "—") + '</td><td class="hb-ste ' + expCls(l.exp, x.expDays) + '">' + (l.exp ? expLbl(l.exp) + " <small>" + esc(jLabel(l.exp)) + "</small>" : "—") + "</td><td>" + toolFa(l.qty) + "</td></tr>"; }).join("") + "</table>" : '<p class="hb-mut">موجودی ندارد.</p>');
      h += '<div class="hb-btns hb-center">' + (!eq && (c.use || c.mgr) && x.stock > 0 ? '<button type="button" class="btn primary small" data-hb-stuse="' + esc(x.id) + '">➖ ثبت مصرف</button>' : "") + (c.mgr && !eq ? '<button type="button" class="btn ghost small" data-hb-stadj="' + esc(x.id) + '">🧮 اصلاح موجودی</button>' : "") + (c.mgr && eq ? '<button type="button" class="btn primary small" data-hb-eqlog="' + esc(x.id) + '">🔧 ثبت تعمیر / سرویس</button>' : "") + ((c.mgr || (isShopIt(x) && can("c_defsh"))) ? '<button type="button" class="btn ghost small" data-hb-stedit="' + esc(x.id) + '">✏️ ویرایش</button>' : "") + "</div>";
      if (eq) h += '<h4 class="hb-ptsec">سوابق تعمیر و سرویس</h4>' + (j.log.length ? j.log.map(function (g) { return '<div class="hb-refh"><b>' + esc(jLabel(g.date)) + "</b> " + (STK_ST[g.status] || "") + (g.cost ? " · " + money(g.cost) : "") + "<p>" + esc(g.desc) + '</p><small class="hb-mut">' + esc(g.by || "") + "</small></div>"; }).join("") : '<p class="hb-mut">ثبت نشده است.</p>');
      else h += '<h4 class="hb-ptsec">📒 کارتکس · گردش کالا</h4>' + (j.moves.length ? '<table class="hb-invt"><tr><th>تاریخ</th><th>نوع</th><th>مقدار</th><th>شرح</th></tr>' + j.moves.map(function (m) { return "<tr><td>" + esc(jLabel(m.date)) + "</td><td>" + (T[m.type] || "") + '</td><td dir="ltr">' + (m.qty > 0 ? "+" : "") + toolFa(m.qty) + "</td><td>" + esc([m.pname, m.note, m.by].filter(Boolean).join(" · ")) + "</td></tr>"; }).join("") + "</table>" : '<p class="hb-mut">گردشی ثبت نشده است.</p>');
      bx.innerHTML = '<div class="hb-ptform" data-hb-stcur="' + esc(x.id) + '">' + h + "</div></div>"; bx._item = x;
    });
  }
  function stkNextBarcode() { var mx = 2000000000000; (STK && STK.items || []).forEach(function (i) { var b = i.x && i.x.barcode; if (/^2\d{12}$/.test(String(b || ""))) mx = Math.max(mx, Number(b)); }); return String(mx + 1); }
  function stkCombo(attr, label, list, cur, nw) {
    var l = list.slice(); if (cur && l.indexOf(cur) < 0) l.push(cur);
    return '<label class="hb-cmb">' + label + '<select data-sf="' + attr + '" data-combo><option value="">— انتخاب —</option>' + l.sort().map(function (k) { return '<option value="' + esc(k) + '"' + (k === cur ? " selected" : "") + ">" + esc(k) + "</option>"; }).join("") + '<option value="__new">＋ ' + nw + "</option></select><input type=\"text\" maxlength=\"40\" data-sf=\"" + attr + "new\" placeholder=\"نام جدید\" hidden></label>";
  }
  function stkLnkHtml(it, nm) {
    var words = String(nm || "").split(/\s+/).filter(function (w) { return w.length > 2; }), cur = {}; if (it) (svcItems || []).forEach(function (sv) { (sv.stock || []).forEach(function (r) { if (r.item === it.id) cur[sv.id] = r.qty; }); });
    var score = function (sv) { var n = 0; words.forEach(function (w) { if (String(sv.name).indexOf(w) > -1) n++; }); return n; };
    var l = (svcItems || []).filter(function (sv) { return sv.id; }).sort(function (a, b) { return (cur[b.id] ? 9 : 0) + score(b) - ((cur[a.id] ? 9 : 0) + score(a)) || (a.name < b.name ? -1 : 1); });
    return l.length ? '<small class="hb-mut">این کالا هنگام ثبت کدام خدمات خودکار از موجودی کم شود؟ (مقدار برای هر بار)</small><div class="hb-lnkl">' + l.map(function (sv) { var on = cur[sv.id] != null; return '<label class="hb-lnki"><input type="checkbox" data-lnk="' + esc(sv.id) + '"' + (on ? " checked" : "") + '><span>' + esc(sv.name) + '</span><input type="text" inputmode="decimal" dir="ltr" data-lnkq="' + esc(sv.id) + '" value="' + (on ? cur[sv.id] : 1) + '" aria-label="مقدار"></label>'; }).join("") + "</div>" : '<small class="hb-mut">خدمتی در تعرفه‌ها نیست.</small>';
  }
  // ---- فروش دارو (بدون نسخه، آزاد یا به پرونده) و گزارش فروش ----
  var stkRepDays = 30, SALE = { mode: "walk", pk: "", name: "", owner: "", phone: "", pick: [], pays: "نقد" }, SALEQ = 0;
  function priceFree() { return can("c_price") || can("users"); }
  function slRow(opts) { var ro = !priceFree(); return '<div class="hb-byl hb-ivr hb-sl"><div class="hb-ivg"><span class="hb-ivc"><span class="hb-ivn"></span><button type="button" class="hb-rmin" data-hb-sldel aria-label="حذف ردیف">−</button></span><select data-sl="item" aria-label="شرح کالا"><option value="">— شرح کالا —</option>' + opts + '</select><button type="button" class="hb-qb hb-qscan" data-hb-scanrow aria-label="اسکن بارکد">📷</button><input type="text" inputmode="decimal" dir="ltr" data-sl="qty" data-bl="qty" value="1" aria-label="تعداد"><input type="text" inputmode="numeric" dir="ltr" data-sl="price" data-bl="cost" placeholder="قیمت واحد" aria-label="قیمت واحد"' + (ro ? " readonly" : "") + '><b class="hb-ivs" data-sl-sum>۰</b></div></div>'; }
  function slHead() { return '<div class="hb-ivth hb-slhd"><span>ردیف</span><span>شرح کالا</span><span></span><span>تعداد</span><span>قیمت واحد</span><span>مبلغ</span></div>'; }
  function slOpts(pick) { return pick.map(function (i) { return '<option value="' + esc(i.id) + '" data-p="' + (Number(i.sell) || 0) + '" data-st="' + i.stock + '">' + esc(i.name) + " · " + toolFa(i.stock) + " " + esc(i.unit || "") + "</option>"; }).join(""); }
  function saleLine() { return slRow(slOpts(SALE.pick)); }
  function saleEnter() {
    var bx = stkBox(); if (!bx) return; stkMsg('<p class="hb-qmsg">در حال بارگذاری…</p>');
    api({ a: "drugPick", t: tokGet(), shop: shopCtx() ? 1 : 0 }).then(function (j) { if (!j.ok) { stkMsg('<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"); return; } SALE.pick = (j.items || []).filter(function (p) { var it = itemById(p.id); return it ? isShopIt(it) === shopCtx() : !shopCtx(); }); saleRender(); });
  }
  function saleRender() {
    var shop = shopCtx(), ttl = shop ? "پت‌شاپ" : "داروخانه", fno = SALE.pk ? fnoOfPk(SALE.pk) : "", isF = SALE.mode === "file";
    var cu = !isF ? '<div class="hb-stg2"><label>نام خریدار (اختیاری)<input type="text" maxlength="40" data-sf="sname" value="' + esc(SALE.name) + '"></label><label>تلفن (اختیاری)<input type="text" inputmode="tel" dir="ltr" maxlength="16" data-sf="sphone" value="' + esc(SALE.phone) + '"></label></div>'
      : '<label class="hb-salesrch">جستجوی پرونده<input type="search" data-hb-salesq placeholder="🔎 نام بیمار، سرپرست، تلفن یا شمارهٔ پرونده"></label><div data-hb-saleres></div>' + (SALE.pk ? '<div class="hb-salepk">✅ ' + (fno ? "پرونده <b>" + esc(fno) + "</b> · " : "") + "<b>" + esc(SALE.name) + "</b>" + (SALE.owner ? " · " + esc(SALE.owner) : "") + (SALE.phone ? ' · <span dir="ltr">' + esc(SALE.phone) + "</span>" : "") + '</div><p class="hb-mut hb-saleopen" data-hb-saleopen></p>' : "");
    var last = SALE.last ? '<div class="hb-salelast">✅ آخرین فاکتور ثبت شد: <b>' + esc(SALE.last.id) + "</b> · " + money(SALE.last.total) + ' <button type="button" class="btn small ghost" data-hb-saleprint>🖨 چاپ فاکتور</button></div>' : "";
    var pay = '<label class="hb-salepm">روش پرداخت<select data-sf="spay">' + ["نقد", "کارت", "کارت‌به‌کارت"].map(function (m) { return "<option" + (SALE.pays === m ? " selected" : "") + ">" + m + "</option>"; }).join("") + "</select></label>";
    stkMsg('<div class="hb-usf hb-stf hb-stn hb-sale hb-inv2" data-hb-saleform>' + last
      + '<div class="hb-slh"><div class="hb-slh1"><b>کلینیک دکتر نیلوفر مساوات</b><small>' + ttl + '</small></div><div class="hb-slh2">فاکتور فروش</div><div class="hb-slh3"><span>تاریخ</span><b>امروز · ' + esc(jLabel(isoNow())) + "</b></div></div>"
      + '<div class="hb-ivbx"><div class="hb-ivbh">مشخصات خریدار</div><div class="hb-slby"><div class="hb-ftabs two"><button type="button" class="btn ' + (!isF ? "primary" : "ghost") + '" data-hb-salem="walk">🚶 حضوری (آزاد)</button><button type="button" class="btn ' + (isF ? "primary" : "ghost") + '" data-hb-salem="file">📁 به پرونده</button></div>' + cu + "</div></div>"
      + '<div class="hb-scanrow hb-slscan"><button type="button" class="btn small ghost" data-hb-scan="sale">📷 اسکن کالا</button></div><div class="hb-ivtb">' + slHead() + '<div data-hb-salelines>' + saleLine() + '</div></div><button type="button" class="btn ghost hb-byadd" data-hb-saleadd>＋ افزودن ردیف</button>'
      + '<div class="hb-ivft"><div class="hb-ivtot"><div><span>جمع اقلام</span><b data-hb-salecnt>۰ قلم</b></div><div><span>جمع مبلغ</span><b data-hb-salesub>۰ تومان</b></div><div class="hb-ivtx"><label class="hb-usck"><input type="checkbox" data-hb-saletaxck' + (SALE.tax === false ? "" : " checked") + '> مالیات بر ارزش افزوده ۱۰٪</label><b data-hb-saletax>۰ تومان</b></div><div class="hb-ivfin"><span>مبلغ نهایی</span><b data-hb-saletot>۰ تومان</b></div></div></div>'
      + '<p class="hb-err" data-hb-sterr hidden></p>'
      + (isF ? '<div class="hb-salebtns"><button type="button" class="btn primary" data-hb-salego="reg">📁 ثبت در پرونده<small>تسویه بعداً با هزینهٔ بقیهٔ بخش‌ها</small></button><div class="hb-salepay">' + pay + '<button type="button" class="btn primary" data-hb-salego="pay">💰 تسویه همین حالا</button></div></div>'
        : '<div class="hb-salepay hb-salepay1">' + pay + '<button type="button" class="btn primary" data-hb-salego="pay">💰 ثبت و تسویه</button></div>') + "</div>");
    saleTot();
  }
  function saleOpenLoad() {
    SALE.open = null; var pk = SALE.pk; if (!pk) return;
    api({ a: "invList", t: tokGet(), pkey: pk }).then(function (j) {
      if (SALE.pk !== pk || !j || !j.ok) return; var l = (j.items || []).filter(function (x) { return (x.status === "pending" || x.status === "partial") && x.pkey === pk; }); SALE.open = l[0] || null;
      var e = q("[data-hb-saleopen]"); if (e) e.textContent = SALE.open ? "📄 فاکتور باز این پرونده: " + SALE.open.id + " · مانده " + money(SALE.open.total - SALE.open.paid) + " — «ثبت در پرونده» کالا را به همین فاکتور اضافه می‌کند." : "فاکتور بازی برای این پرونده نیست؛ «ثبت در پرونده» یک فاکتور تازهٔ پرداخت‌نشده می‌سازد.";
    });
  }
  function saleTot() { var f = q("[data-hb-saleform]"); if (!f) return 0; var sub = 0, n = 0; [].forEach.call(f.querySelectorAll(".hb-sl"), function (l) { var qy = Number(faDigits2((l.querySelector('[data-sl="qty"]') || {}).value || "")) || 0, pr = numIn((l.querySelector('[data-sl="price"]') || {}).value), sm = Math.round(qy * pr); sub += sm; if ((l.querySelector('[data-sl="item"]') || {}).value) n++; var e = l.querySelector("[data-sl-sum]"); if (e) e.textContent = sm ? grp3(sm) : "۰"; });
    var ck = f.querySelector("[data-hb-saletaxck]"), tx = ck && ck.checked ? Math.round(sub * 0.1) : 0, set = function (k, v) { var e = f.querySelector("[data-hb-" + k + "]"); if (e) e.textContent = v; };
    set("salecnt", toolFa(n) + " قلم"); set("salesub", money(sub)); set("saletax", money(tx)); set("saletot", money(sub + tx)); return sub + tx; }
  function salePrint(l) {
    var w = window.open("", "_blank"); if (!w) return toast("⚠️ مرورگر اجازهٔ باز کردن پنجرهٔ چاپ را نداد.");
    var f = location.origin + location.pathname.replace(/[^/]*$/, "") + "fonts/Vazirmatn-", sub = 0;
    var rows = l.items.map(function (x, i) { var sm = Math.round(x.qty * x.price); sub += sm; return "<tr><td>" + toolFa(i + 1) + "</td><td>" + esc(x.name) + "</td><td>" + toolFa(x.qty) + " " + esc(x.unit || "") + "</td><td>" + money(x.price).replace(" تومان", "") + "</td><td>" + money(sm).replace(" تومان", "") + "</td></tr>"; }).join("");
    w.document.write('<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>فاکتور فروش ' + esc(l.id) + '</title><style>@font-face{font-family:V;src:url(' + f + 'Regular.woff2)}@font-face{font-family:V;font-weight:700;src:url(' + f + 'Bold.woff2)}@page{size:A4;margin:14mm}body{font-family:V,Tahoma,sans-serif;color:#14284b;margin:0}.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #14284b;padding-bottom:8px;margin-bottom:10px}.hd h1{margin:0;font-size:20px;text-align:center;flex:1}.cl b{font-size:17px;color:#1f5aa6}.cl small{display:block;color:#555}.bx{border:1px solid #888;margin:8px 0}.bx .h{background:#eee;font-weight:700;padding:5px 9px;border-bottom:1px solid #888;font-size:13px}.bx .c{padding:6px 9px;font-size:13px;display:flex;gap:24px;flex-wrap:wrap}table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}th,td{border:1px solid #888;padding:6px 8px;text-align:center}th{background:#eee}td:nth-child(2){text-align:right}.tot{width:55%;margin:10px 0 0 auto;border:1px solid #888;font-size:14px}.tot div{display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid #ccc}.tot .f{background:#fdeedd;font-weight:700;border-bottom:0}.sg{display:flex;gap:16px;margin-top:60px}.sg div{flex:1;border:1px solid #888;height:90px;padding:6px 9px;font-size:13px;font-weight:700}.ft{margin-top:14px;text-align:center;color:#666;font-size:11px}</style></head><body>'
      + '<div class="hd"><div class="cl"><b>کلینیک دکتر نیلوفر مساوات</b><small>' + esc(l.dept) + '</small></div><h1>فاکتور فروش</h1><div style="text-align:left;font-size:13px">شمارهٔ فاکتور: ' + esc(l.id) + "<br>تاریخ: " + esc(fd(l.date)) + "</div></div>"
      + '<div class="bx"><div class="h">مشخصات خریدار</div><div class="c"><span>نام: <b>' + esc(l.name || "—") + "</b></span>" + (l.fno ? "<span>شمارهٔ پرونده: <b>" + esc(l.fno) + "</b></span>" : "") + (l.owner ? "<span>سرپرست: <b>" + esc(l.owner) + "</b></span>" : "") + (l.phone ? '<span>تلفن: <b dir="ltr">' + esc(l.phone) + "</b></span>" : "") + "</div></div>"
      + "<table><tr><th>ردیف</th><th>شرح کالا</th><th>تعداد</th><th>قیمت واحد</th><th>مبلغ</th></tr>" + rows + "</table>"
      + '<div class="tot"><div><span>جمع اقلام</span><span>' + money(sub) + "</span></div>" + (l.tax ? "<div><span>مالیات بر ارزش افزوده (۱۰٪)</span><span>" + money(l.tax) + "</span></div>" : "") + '<div class="f"><span>مبلغ نهایی</span><span>' + money(l.total) + "</span></div></div><p style=\"font-size:13px\">شرایط پرداخت: <b>" + esc(l.terms) + "</b></p>"
      + '<div class="sg"><div>فروشنده (امضا و مهر)</div><div>تحویل‌گیرنده</div></div><div class="ft">Lotus Assist · Vet Assist</div><script>setTimeout(function(){window.print()},500)<\/script></body></html>');
    w.document.close();
  }
  function saleReport(days) {
    days = days || 30; stkRepDays = days; stkMsg('<div class="hb-ptform"><h3 class="hb-pth hb-ctr">موجودی دارو</h3>' + stkTabsHtml() + '<p class="hb-qmsg">در حال بارگذاری…</p></div>');
    Promise.all([api({ a: "invList", t: tokGet(), from: isoPlus(isoNow(), -days) }), wasteBlock(isoPlus(isoNow(), -days), isoNow(), false)]).then(function (rr) {
      var j = rr[0], wb = rr[1];
      if (!j.ok) { stkMsg('<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"); return; }
      var from = isoPlus(isoNow(), -days), by = {}, tot = 0, cnt = 0;
      (j.items || []).forEach(function (iv) { if (iv.status === "void" || iv.date < from) return; (iv.items || []).forEach(function (x) { if (!x.item || isShopIt(itemById(x.item))) return; var o = by[x.item] = by[x.item] || { name: x.name, unit: x.unit || "", qty: 0, amt: 0 }; o.qty += Number(x.qty) || 0; o.amt += (Number(x.qty) || 0) * (Number(x.price) || 0); tot += (Number(x.qty) || 0) * (Number(x.price) || 0); cnt += Number(x.qty) || 0; }); });
      var l = Object.keys(by).map(function (k) { return Object.assign({ id: k }, by[k]); }).sort(function (a, b) { return b.amt - a.amt; });
      stkMsg('<div class="hb-ptform"><h3 class="hb-pth hb-ctr">موجودی دارو</h3>' + stkTabsHtml() + '<h4 class="hb-ptsec">📊 گزارش فروش دارو</h4><div class="seg hb-shtabs">' + [[7, "۷ روز"], [30, "۳۰ روز"], [90, "۹۰ روز"]].map(function (r) { return '<button type="button" class="btn small ' + (days === r[0] ? "primary" : "ghost") + '" data-hb-salerepd="' + r[0] + '">' + r[1] + "</button>"; }).join("") + '</div><div class="hb-rcsum"><span>جمع فروش · ' + toolFa(cnt) + " قلم</span><b>" + money(tot) + "</b></div>"
        + (l.length ? l.map(function (x) { return '<button type="button" class="hb-usr hb-stc" data-hb-stitem="' + esc(x.id) + '"><span><b>' + esc(x.name) + "</b><small>" + toolFa(x.qty) + " " + esc(x.unit) + " فروخته شد · کارتکس ◂</small></span><em><b>" + money(x.amt) + "</b></em></button>"; }).join("") : '<p class="hb-qmsg">در این بازه فروش دارویی ثبت نشده است.</p>') + wb.html + "</div>");
    });
  }

  // ---- افزودن دارو / کالای پت‌شاپ به فاکتور همان پرونده (صندوق) ----
  function ivsCan(shop) { return can("inv_issue") || can(shop ? "c_sellsh" : "c_sellph"); }
  function ivsHtml(v) {
    if (!srvOn() || !v || v.status === "paid" || v.status === "free" || v.status === "void") return ""; var a = ivsCan(false), b = ivsCan(true), c = can("c_addsvc") && !can("inv_issue"); if (!a && !b && !c) return "";
    return '<div class="hb-ivsb"><div class="hb-ivsh">🛒 افزودن کالا به این پرونده</div><div class="hb-ivsbt">' + (a ? '<button type="button" class="btn small ghost" data-hb-ivsopen="ph">💊 داروخانه</button>' : "") + (b ? '<button type="button" class="btn small ghost" data-hb-ivsopen="sh">🛍 پت‌شاپ</button>' : "") + (c ? '<button type="button" class="btn small ghost" data-hb-ivsopen="sv">🩺 خدمت (به نام دکتر)</button>' : "") + '</div><div data-hb-ivsbox></div></div>';
  }
  var IVS = { shop: false, pick: [] };
  function ivsLine() { return slRow(slOpts(IVS.pick)); }
  function svLineHtml(so) { return '<div class="hb-svl"><select data-svn><option value="">— خدمت —</option>' + so + '</select><input type="text" inputmode="numeric" dir="ltr" data-svq value="1" aria-label="تعداد"><button type="button" class="hb-rmin" data-hb-svdel aria-label="حذف ردیف">−</button></div>'; }
  function ivsTot() { var f = q("[data-hb-ivsform]"); if (!f) return 0; var tot = 0; [].forEach.call(f.querySelectorAll(".hb-sl"), function (l) { var qy = Number(faDigits2((l.querySelector('[data-sl="qty"]') || {}).value || "")) || 0, pr = numIn((l.querySelector('[data-sl="price"]') || {}).value), sm = Math.round(qy * pr); tot += sm; var e = l.querySelector("[data-sl-sum]"); if (e) e.textContent = sm ? grp3(sm) : "۰"; }); var t = f.querySelector("[data-hb-ivstot]"); if (t) t.textContent = money(tot); return tot; }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-ivsopen]")) && b.getAttribute("data-hb-ivsopen") === "sv") {
      var bxs = q("[data-hb-ivsbox]"); if (!bxs) return; bxs.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
      Promise.all([new Promise(function (ok) { svcLoad(function () { ok(); }); }), api({ a: "docList", t: tokGet() })]).then(function (rr) {
        bxs = q("[data-hb-ivsbox]"); if (!bxs) return; var dj = rr[1]; if (!dj || !dj.ok) { bxs.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(dj && dj.err)) + "</p>"; return; }
        var so = (svcItems || []).filter(function (x) { return x.active && Number(x.price) > 0; }).map(function (x) { return '<option value="' + esc(x.name) + '">' + esc(x.name) + " · " + grp3(x.price) + "</option>"; }).join("");
        bxs.innerHTML = '<div class="hb-ivsf" data-hb-ivsvform><h5 class="hb-byt">🩺 افزودن خدمت (قیمت از تعرفه)</h5><label>به نام دکتر<select data-hb-svdoc><option value="">— انتخاب دکتر —</option>' + dj.items.map(function (d) { return '<option value="' + esc(d.id) + '">' + esc(d.name) + "</option>"; }).join("") + '</select></label><div data-hb-svlines>' + svLineHtml(so) + '</div><button type="button" class="btn ghost hb-byadd" data-hb-svadd>＋ افزودن ردیف</button><p class="hb-err" data-hb-ivserr hidden></p><div class="hb-btns hb-center"><button type="button" class="btn primary" data-hb-svgo>افزودن به فاکتور</button><button type="button" class="btn ghost" data-hb-ivsx>انصراف</button></div></div>'; bxs._so = so;
      });
      return;
    }
    if (t.closest("[data-hb-svadd]")) { var bx9 = q("[data-hb-ivsbox]"), l9 = q("[data-hb-svlines]"); if (l9 && bx9) l9.insertAdjacentHTML("beforeend", svLineHtml(bx9._so || "")); return; }
    if ((b = t.closest("[data-hb-svdel]"))) { var r9 = b.closest(".hb-svl"); if (r9.parentNode.children.length > 1) r9.remove(); return; }
    if (t.closest("[data-hb-svgo]")) {
      var f9 = q("[data-hb-ivsvform]"), er9 = f9.querySelector("[data-hb-ivserr]"), dsel = f9.querySelector("[data-hb-svdoc]"), svc9 = [], inv9 = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (!inv9) return;
      if (!dsel.value) { er9.textContent = "دکتر را انتخاب کنید."; er9.hidden = false; return; }
      [].forEach.call(f9.querySelectorAll(".hb-svl"), function (l) { var n = l.querySelector("[data-svn]").value; if (n) svc9.push({ name: n, qty: Number(faDigits2(l.querySelector("[data-svq]").value)) || 1, docId: dsel.value }); });
      if (!svc9.length) { er9.textContent = "حداقل یک خدمت انتخاب کنید."; er9.hidden = false; return; }
      var bt9 = t.closest("button"); bt9.disabled = true;
      api({ a: "invSave", t: tokGet(), v: { id: inv9.id, svc: svc9 } }).then(function (j) {
        if (!j.ok) { bt9.disabled = false; er9.textContent = j.err === "auth" ? "دسترسی افزودن خدمت را ندارید." : errMsg(j.err); er9.hidden = false; return; }
        toast("✅ " + toolFa(svc9.length) + " خدمت به نام " + dsel.selectedOptions[0].text + " اضافه شد · جمع جدید " + money(j.item.total), 4500);
        invLoad(function () { invPanel(); try { invRefresh(); } catch (x) {} });
      });
      return;
    }
    if ((b = t.closest("[data-hb-ivsopen]"))) {
      var box = q("[data-hb-ivsbox]"); if (!box) return; IVS.shop = b.getAttribute("data-hb-ivsopen") === "sh"; box.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
      Promise.all([stkLoad(), api({ a: "drugPick", t: tokGet(), shop: IVS.shop ? 1 : 0 })]).then(function (rr) {
        var j = rr[1]; box = q("[data-hb-ivsbox]"); if (!box) return; if (!j || !j.ok) { box.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j && j.err)) + "</p>"; return; }
        IVS.pick = (j.items || []).filter(function (p) { var it = itemById(p.id); return isShopIt(it) === IVS.shop; });
        box.innerHTML = '<div class="hb-ivsf" data-hb-ivsform><h5 class="hb-byt">' + (IVS.shop ? "🛍 کالای پت‌شاپ" : "💊 داروی داروخانه") + '</h5><div class="hb-ivtb">' + slHead() + '<div data-hb-ivslines>' + ivsLine() + '</div></div><button type="button" class="btn ghost hb-byadd" data-hb-ivsadd>＋ افزودن ردیف</button><div class="hb-rcsum"><span>جمع این کالاها</span><b data-hb-ivstot>۰ تومان</b></div><p class="hb-err" data-hb-ivserr hidden></p><div class="hb-btns hb-center"><button type="button" class="btn primary" data-hb-ivsgo>افزودن به فاکتور</button><button type="button" class="btn ghost" data-hb-ivsx>انصراف</button></div></div>';
      });
      return;
    }
    if (t.closest("[data-hb-ivsx]")) { var bx0 = q("[data-hb-ivsbox]"); if (bx0) bx0.innerHTML = ""; return; }
    if (t.closest("[data-hb-ivsadd]")) { var ln = q("[data-hb-ivslines]"); if (ln) ln.insertAdjacentHTML("beforeend", ivsLine()); return; }
    if ((b = t.closest("[data-hb-ivsform] [data-hb-sldel]"))) { var r0 = b.closest(".hb-sl"); if (r0.parentNode.children.length > 1) r0.remove(); ivsTot(); return; }
    if (t.closest("[data-hb-ivsgo]")) {
      var f = q("[data-hb-ivsform]"), er = f.querySelector("[data-hb-ivserr]"), bad = "", add = [], inv = invItems.filter(function (x) { return x.id === invOpenId; })[0]; if (!inv) return;
      [].forEach.call(f.querySelectorAll(".hb-sl"), function (l) { var sel = l.querySelector('[data-sl="item"]'); if (!sel.value) return; var op = sel.selectedOptions[0], nm = op.text.split(" · ")[0], qy = Number(faDigits2(l.querySelector('[data-sl="qty"]').value)) || 0, pr = numIn(l.querySelector('[data-sl="price"]').value), st = Number(op.getAttribute("data-st")) || 0; if (qy <= 0) bad = "تعداد «" + nm + "» را بنویسید."; else if (qy > st) bad = "موجودی «" + nm + "» کافی نیست (موجود: " + toolFa(st) + ")."; else if (pr <= 0) bad = "قیمت «" + nm + "» را بنویسید."; add.push({ item: sel.value, name: nm, qty: qy, price: pr }); });
      if (!add.length) bad = "حداقل یک کالا انتخاب کنید."; if (bad) { er.textContent = bad; er.hidden = false; return; }
      var bt = t.closest("button"); bt.disabled = true;
      var items = (inv.items || []).map(function (x) { var o = { name: x.name, qty: x.qty, price: x.price }; if (x.rep) o.rep = x.rep; if (x.item) o.item = x.item; return o; }).concat(add);
      api({ a: "invSave", t: tokGet(), v: { id: inv.id, vid: inv.vid, pkey: inv.pkey, name: inv.name, owner: inv.owner, phone: inv.phone, date: inv.date, items: items, disc: inv.disc || 0, tax: Number(inv.tax) > 0 ? 1 : 0, free: 0, note: inv.note || "" } }).then(function (j) {
        if (!j.ok) { bt.disabled = false; er.textContent = j.err === "free" ? "این فاکتور رایگان است؛ فروش را از «فروش» جدا ثبت کنید." : errMsg(j.err); er.hidden = false; return; }
        toast("✅ " + toolFa(add.length) + " کالا به فاکتور اضافه شد · جمع جدید " + money(j.item.total), 4500); STK = null; stkLoad(true);
        invLoad(function () { invPanel(); try { invRefresh(); } catch (x) {} });
      });
      return;
    }
  });
  document.addEventListener("change", function (e) { var t = e.target; if (!t.matches || !t.matches('[data-hb-ivsform] [data-sl="item"]')) return; var op = t.selectedOptions[0], pe = t.closest(".hb-sl").querySelector('[data-sl="price"]'); if (op && op.getAttribute("data-p") && pe) pe.value = grp3(op.getAttribute("data-p")); ivsTot(); });
  document.addEventListener("input", function (e) { var t = e.target; if (!t.matches || !t.closest || !t.closest("[data-hb-ivsform]")) return; if (t.matches('[data-sl="price"]')) { var dg = faDigits2(t.value).replace(/[^0-9]/g, ""); t.value = dg ? grp3(dg) : ""; } if (t.matches('[data-sl="qty"],[data-sl="price"]')) ivsTot(); });

  // ---- گزارش کارکرد دکتر (تیک «گزارش کارکرد خودم» / «همهٔ دکترها») ----
  var WK = { y: 0, m: 0, uid: null };
  function workEnter() {
    var bx = stkBox(); if (!bx) return; if (!WK.y) { var jt = jToday(); WK.y = jt[0]; WK.m = jt[1]; }
    if (WK.uid === null) WK.uid = (can("rep_dr") || can("users") || can("c_workall")) ? "*" : "";
    stkMsg('<p class="hb-qmsg">در حال بارگذاری…</p>');
    var from = j2g(WK.y, WK.m, 1), nx = WK.m === 12 ? [WK.y + 1, 1] : [WK.y, WK.m + 1], to = addDays(j2g(nx[0], nx[1], 1), -1);
    Promise.all([api({ a: "workList", t: tokGet(), from: from, to: to, uid: WK.uid }), can("users") ? api({ a: "cfgGet", t: tokGet() }) : Promise.resolve(null)]).then(function (rr) {
      var j = rr[0], cg = (rr[1] && rr[1].ok && rr[1].cfg) || {};
      if (!j || !j.ok) { stkMsg('<p class="hb-qmsg">' + esc(j && j.err === "auth" ? "دسترسی گزارش کارکرد را ندارید." : errMsg(j && j.err)) + "</p>"); return; }
      var cy = jToday()[0], ys = "", ms = "", y;
      for (y = cy + 1; y >= cy - 3; y--) ys += '<option value="' + y + '"' + (y === WK.y ? " selected" : "") + ">" + toolFa(y) + "</option>";
      for (var m = 1; m <= 12; m++) ms += '<option value="' + m + '"' + (m === WK.m ? " selected" : "") + ">" + MON[m - 1] + "</option>";
      var all = WK.uid === "*", open = j.items.filter(function (x) { return x.status !== "paid"; }), T = j.total, ST = { paid: "✅ تسویه‌شده", partial: "◐ بخشی پرداخت", pending: "⏳ تسویه‌نشده" };
      var docSel = j.any ? '<label>دکتر<select data-hb-wku><option value="*"' + (all ? " selected" : "") + '>همهٔ دکترها</option><option value=""' + (WK.uid === "" ? " selected" : "") + ">خودم</option>" + (j.doctors || []).map(function (d) { return '<option value="' + esc(d.id) + '"' + (d.id === WK.uid ? " selected" : "") + ">" + esc(d.name) + "</option>"; }).join("") + "</select></label>" : "";
      var dtab = all && (j.docTotals || []).length ? '<h4 class="hb-ptsec">👩‍⚕️ به تفکیک دکتر</h4><table class="hb-invt"><tr><th>دکتر</th><th>کارکرد</th><th>سهم</th><th>تسویه‌نشده</th></tr>' + j.docTotals.map(function (d) { return "<tr><td>" + esc(d.name) + "</td><td>" + money(d.gross) + "</td><td>" + money(d.share) + "</td><td>" + money(d.openShare) + "</td></tr>"; }).join("") + "</table>" : "";
      stkMsg('<div class="hb-ptform hb-work"><h3 class="hb-pth hb-ctr">📊 گزارش کارکرد</h3>' + (can("users") ? '<details class="hb-comset"><summary>⚙️ پورسانت فروش کالا برای دکتر (از سود)</summary><label class="hb-usck"><input type="checkbox" data-hb-comon' + (cg.com_on === true || cg.com_on === 1 || cg.com_on === "1" ? " checked" : "") + '> فعال باشد</label><div class="hb-stg2"><label>داروخانه ٪<input type="text" inputmode="decimal" dir="ltr" data-hb-comph value="' + esc(cg.com_ph != null ? cg.com_ph : "") + '" placeholder="مثلاً ۲"></label><label>پت‌شاپ ٪<input type="text" inputmode="decimal" dir="ltr" data-hb-comsh value="' + esc(cg.com_sh != null ? cg.com_sh : "") + '" placeholder="مثلاً ۱"></label></div><small class="hb-mut">وقتی کالا به فاکتور پرونده‌ای اضافه شود که دکتر روی آن خدمت دارد، این درصد از سود کالا به آن دکتر می‌رسد (بین چند دکتر، به نسبت مبلغ خدماتشان). فقط فروش‌های بعد از ذخیره اثر می‌گیرد و فروش‌های قبلی ثابت می‌ماند.</small><button type="button" class="btn small primary" data-hb-comsave>ذخیره</button></details>' : "") + '<div class="hb-wkf"><label>ماه<select data-hb-wkm>' + ms + "</select></label><label>سال<select data-hb-wky>" + ys + "</select></label>" + docSel + "</div>"
        + '<div class="hb-rdbox hb-rdsplit"><h4>' + MON[WK.m - 1] + " " + toolFa(WK.y) + '</h4><div><span>پرونده‌های کارکرد</span><b>' + toolFa(j.items.length) + "</b></div><div><span>جمع کارکرد (مبلغ خدمات ثبت‌شده)</span><b>" + money(T.gross) + '</b></div><div><span>سهم از خدمات</span><b>' + money(T.share - (T.com || 0)) + "</b></div>" + (T.com ? "<div><span>🛍 پورسانت فروش کالا</span><b>" + money(T.com) + "</b></div>" : "") + '<div class="hb-rdsum"><span>سهم از کل کارکرد</span><b>' + money(T.share) + "</b></div><div><span>✅ سهم پرونده‌های تسویه‌شده</span><b>" + money(T.paidShare) + "</b></div><div><span>⏳ سهم تسویه‌نشده‌ها (کارش انجام شده)</span><b>" + money(T.openShare) + "</b></div></div>" + dtab
        + (open.length ? '<div class="hb-wkopen"><b>⏳ ' + toolFa(open.length) + " پرونده هنوز کامل تسویه نشده:</b>" + open.map(function (x) { var fn = fnoOfPk(x.pkey); return "<div>" + esc(x.name || "—") + (x.owner ? " (" + esc(x.owner) + ")" : "") + (fn ? " · " + esc(fn) : "") + " · مانده " + money(x.total - x.paid) + "</div>"; }).join("") + "</div>" : (j.items.length ? '<p class="hb-mut hb-ctr">✅ همهٔ پرونده‌های این ماه تسویه شده‌اند.</p>' : ""))
        + (j.items.length ? '<h4 class="hb-ptsec">🗂 پرونده‌ها <small class="hb-mut">(برای دیدن خدمات، لمس کنید)</small></h4>' + j.items.map(function (x) {
          var fn = fnoOfPk(x.pkey); return '<div class="hb-wkrow ' + (x.status === "paid" ? "ok" : "no") + '"><button type="button" class="hb-wkb" data-hb-wktg><div class="hb-wkh"><b>' + esc(x.name || "—") + "</b>" + (x.owner ? " · " + esc(x.owner) : "") + (fn ? " · " + esc(fn) : "") + "<em>" + (ST[x.status] || "") + "</em></div><small>" + esc(jLabel(x.date)) + '</small><div class="hb-wkn"><span>مبلغ کار: <b>' + money(x.gross) + "</b></span><span>اخذ‌شده از کل فاکتور: <b>" + money(x.paid) + "</b> از " + money(x.total) + "</span><span>سهم: <b>" + money(x.share) + "</b>" + (x.com ? " <small>(پورسانت کالا " + money(x.com) + ")</small>" : "") + "</span></div></button>"
            + '<div class="hb-wkd" hidden><table class="hb-invt"><tr><th>خدمت</th>' + (all ? "<th>دکتر</th>" : "") + "<th>تعداد</th><th>مبلغ</th><th>سهم</th></tr>" + x.lines.map(function (l) { return "<tr><td>" + esc(l.name) + "</td>" + (all ? "<td>" + esc(l.doc || "") + "</td>" : "") + "<td>" + toolFa(l.qty) + "</td><td>" + money(l.qty * l.price) + "</td><td>" + money(l.share) + "</td></tr>"; }).join("") + (x.comLines && x.comLines.length ? "<tr><th colspan=\"" + (all ? 5 : 4) + "\">🛍 پورسانت فروش کالا</th></tr>" + x.comLines.map(function (c2) { return "<tr><td>" + esc(c2.name) + "</td>" + (all ? "<td>" + esc(c2.doc || "") + "</td>" : "") + "<td>" + toolFa(c2.qty) + "</td><td>—</td><td>" + money(c2.amt) + "</td></tr>"; }).join("") : "") + "</table></div></div>";
        }).join("") : '<p class="hb-qmsg">در این ماه کارکردی ثبت نشده است.</p>')
        + '<p class="hb-mut">کارکرد در روز صدور فاکتور حساب می‌شود، نه روز تسویه. سهم همان درصد سهم دکتر هر خدمت است. فاکتورهای «تخفیف کامل» و باطل‌شده حساب نمی‌شوند. فقط فاکتورهای بعد از فعال شدن این گزارش نام دکتر دارند.</p></div>');
    });
  }
  document.addEventListener("change", function (e) {
    var t = e.target; if (!t.matches) return;
    if (t.matches("[data-hb-wkm]")) { WK.m = Number(t.value); workEnter(); } else if (t.matches("[data-hb-wky]")) { WK.y = Number(t.value); workEnter(); } else if (t.matches("[data-hb-wku]")) { WK.uid = t.value; workEnter(); }
  });
  document.addEventListener("click", function (e) {
    var bs = e.target.closest && e.target.closest("[data-hb-comsave]"); if (!bs) return; var box = bs.closest(".hb-comset"), pc = function (k) { var v = faDigits2((box.querySelector("[data-hb-" + k + "]") || {}).value || "").replace(",", ".").trim(); return v === "" ? 0 : Number(v); }, ph = pc("comph"), sh = pc("comsh"), on = !!box.querySelector("[data-hb-comon]").checked;
    if (isNaN(ph) || isNaN(sh) || ph < 0 || sh < 0 || ph > 100 || sh > 100) { toast("⚠️ درصد باید بین ۰ و ۱۰۰ باشد."); return; } bs.disabled = true;
    [["com_on", on], ["com_ph", ph], ["com_sh", sh]].reduce(function (p, kv) { return p.then(function (j) { if (j && !j.ok) return j; return api({ a: "cfgSet", t: tokGet(), key: kv[0], val: kv[1] }); }); }, Promise.resolve(null)).then(function (j) { bs.disabled = false; toast(j && !j.ok ? "⚠️ " + errMsg(j.err) : on ? "✅ پورسانت فعال شد (فقط فروش‌های بعدی)." : "✅ ذخیره شد · پورسانت خاموش است."); });
  });
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hb-wktg]"); if (!b) return; var d = b.parentNode.querySelector(".hb-wkd"); if (d) d.hidden = !d.hidden; });
  // ---- گزارش انقضا: کالاهایی که تاریخشان گذشته یا تا N روز آینده می‌گذرد ----
  var EXPD = { days: 30 };
  function expScope(x) { var it = itemById(x.item); if (!it) return false; return stkV === "store" ? it.kind === "cons" : kOk(it, "drug"); }
  function expReport() {
    var days = EXPD.days, TT = { pharm: "موجودی دارو", shp: "موجودی پت‌شاپ", store: "موجودی انبار" };
    var head = '<div class="hb-ptform"><h3 class="hb-pth hb-ctr">' + (TT[stkV] || "") + "</h3>" + stkTabsHtml() + '<h4 class="hb-ptsec">⏳ گزارش انقضا</h4>';
    stkMsg(head + '<p class="hb-qmsg">در حال بارگذاری…</p></div>');
    api({ a: "expList", t: tokGet(), days: days }).then(function (j) {
      if (!j || !j.ok) { stkMsg(head + '<p class="hb-qmsg">' + esc(errMsg(j && j.err)) + "</p></div>"); return; }
      var l = (j.items || []).filter(expScope), ex = l.filter(function (x) { return x.expired; }), so = l.filter(function (x) { return !x.expired; });
      var sum = function (a) { var q = 0, v = 0; a.forEach(function (x) { q += x.qty; v += x.qty * (x.cost || 0); }); return { n: a.length, q: q, v: Math.round(v) }; }, se = sum(ex), ss = sum(so);
      var ops = [[0, "فقط گذشته‌ها"], [7, "۷ روز"], [30, "۳۰ روز"], [60, "۶۰ روز"], [90, "۹۰ روز"], [180, "۶ ماه"], [365, "۱ سال"]], isP = ops.some(function (o) { return o[0] === days; });
      var row = function (x) { return '<button type="button" class="hb-usr hb-stc" data-hb-stitem="' + esc(x.item) + '"><span><b>' + esc(x.name) + "</b><small>" + (x.lot ? "سری " + esc(x.lot) + " · " : "") + "انقضا " + esc(jLabel(x.exp)) + " (" + expLbl(x.exp) + ")" + (x.buyDate ? " · خرید " + esc(jLabel(x.buyDate)) : "") + (x.supplier ? " · " + esc(x.supplier) : "") + (x.invNo ? " · فاکتور " + esc(x.invNo) : "") + '</small></span><em><b class="hb-stq ' + (x.expired ? "bad" : "") + '">' + toolFa(x.qty) + " " + esc(x.unit) + "</b>" + (x.cost ? "<small>" + money(x.qty * x.cost) + "</small>" : "") + "</em></button>"; };
      window.__hbExpRows = l;
      stkMsg(head + '<div class="hb-expps">' + ops.map(function (o) { return '<button type="button" class="btn small ' + (o[0] === days && isP ? "primary" : "ghost") + '" data-hb-expd="' + o[0] + '">' + o[1] + "</button>"; }).join("") + '</div><div class="hb-expc"><label>یا تعداد روز دلخواه<input type="text" inputmode="numeric" dir="ltr" data-hb-expcv value="' + (isP ? "" : days) + '" placeholder="مثلاً ۴۵"></label><button type="button" class="btn small ghost" data-hb-expgo>نمایش</button></div>'
        + '<div class="hb-rdbox hb-rdsplit"><h4>خلاصه · تا ' + toolFa(days) + ' روز آینده</h4><div><span>⛔ تاریخ گذشته</span><b>' + toolFa(se.n) + " سری · " + toolFa(se.q) + " عدد" + (se.v ? " · " + money(se.v) : "") + "</b></div><div><span>⏳ در حال انقضا</span><b>" + toolFa(ss.n) + " سری · " + toolFa(ss.q) + " عدد" + (ss.v ? " · " + money(ss.v) : "") + "</b></div></div>"
        + (ex.length ? '<h4 class="hb-ptsec">⛔ تاریخ گذشته</h4>' + ex.map(row).join("") : "") + (so.length ? '<h4 class="hb-ptsec">⏳ نزدیک انقضا</h4>' + so.map(row).join("") : "") + (!l.length ? '<p class="hb-qmsg">در این بازه کالایی با موجودی و تاریخ انقضای نزدیک نیست.</p>' : '<button type="button" class="btn small ghost hb-rdprint2" data-hb-expprint>🖨 چاپ گزارش</button>') + "<p class=\"hb-mut\">فقط سری‌هایی که هنوز موجودی دارند و برایشان تاریخ انقضا ثبت شده است. قیمت (اگر دیده می‌شود) به قیمت خرید همان سری است.</p></div>");
    });
  }
  function expPrint() {
    var l = window.__hbExpRows || []; if (!l.length) return; var w = window.open("", "_blank"); if (!w) return toast("⚠️ مرورگر اجازهٔ باز کردن پنجرهٔ چاپ را نداد.");
    var f = location.origin + location.pathname.replace(/[^/]*$/, "") + "fonts/Vazirmatn-", TT = { pharm: "داروخانه", shp: "پت‌شاپ", store: "انبار" };
    w.document.write('<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>گزارش انقضا</title><style>@font-face{font-family:V;src:url(' + f + 'Regular.woff2)}@font-face{font-family:V;font-weight:700;src:url(' + f + 'Bold.woff2)}@page{size:A4;margin:12mm}body{font-family:V,Tahoma,sans-serif;color:#14284b}h1{font-size:18px;margin:0 0 4px}table{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:8px}th,td{border:1px solid #888;padding:5px 6px;text-align:center}th{background:#eee}td:first-child{text-align:right}tr.x td{background:#fdecec}</style></head><body><h1>گزارش انقضا · ' + esc(TT[stkV] || "") + "</h1><div>تاریخ گزارش: " + esc(jLabel(isoNow())) + " · تا " + toolFa(EXPD.days) + " روز آینده</div><table><tr><th>کالا</th><th>سری</th><th>انقضا</th><th>تعداد</th><th>تاریخ خرید</th><th>فروشنده</th><th>وضعیت</th></tr>"
      + l.map(function (x) { return '<tr class="' + (x.expired ? "x" : "") + '"><td>' + esc(x.name) + "</td><td>" + esc(x.lot || "—") + "</td><td>" + esc(jLabel(x.exp)) + "</td><td>" + toolFa(x.qty) + " " + esc(x.unit) + "</td><td>" + (x.buyDate ? esc(jLabel(x.buyDate)) : "—") + "</td><td>" + esc(x.supplier || "—") + "</td><td>" + (x.expired ? "گذشته" : "نزدیک") + "</td></tr>"; }).join("") + '</table><script>setTimeout(function(){window.print()},500)<\/script></body></html>');
    w.document.close();
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest || !t.closest("[data-hb-stkbox]")) return;
    if ((b = t.closest("[data-hb-expd]"))) { EXPD.days = Number(b.getAttribute("data-hb-expd")); expReport(); return; }
    if (t.closest("[data-hb-expgo]")) { var v = Number(faDigits2((q("[data-hb-expcv]") || {}).value || "")); if (!(v >= 0) || v > 1000) { toast("⚠️ تعداد روز را درست بنویسید (حداکثر ۱۰۰۰)."); return; } EXPD.days = v; expReport(); return; }
    if (t.closest("[data-hb-expprint]")) { expPrint(); return; }
  });
  // ---- دورریز و ضرر (برای گزارش داروخانه و پت‌شاپ) ----
  function wasteBlock(from, to, shop) {
    return api({ a: "stkReport", t: tokGet(), from: from, to: to }).then(function (j) {
      var out = { html: "", loss: 0 }; if (!j || !j.ok) return out;
      var rows = [], wv = 0, sv = 0, noc = false;
      (j.items || []).forEach(function (r) {
        if (r.kind !== "drug") return; var it = itemById(r.item); if (!it || isShopIt(it) !== shop) return;
        var wq = -(Number(r.waste) || 0), aq = (Number(r.adj) || 0) + (Number(r.count) || 0), sq = aq < 0 ? -aq : 0; if (wq <= 0 && sq <= 0) return;
        var c = Number(it.cost) || 0, hasV = r.wasteVal !== undefined, wvl = hasV ? Number(r.wasteVal) || 0 : wq * c, svl = hasV ? (Number(r.shortVal) || 0) + (Number(r.adj) < 0 ? -Number(r.adj) * c : 0) : sq * c; if (!c && !(hasV && (Number(r.wasteVal) || Number(r.shortVal)))) noc = true; wv += wvl; sv += svl; rows.push({ id: it.id, name: it.name, unit: it.unit || "", wq: wq, sq: sq, val: wvl + svl });
      });
      out.loss = wv + sv; rows.sort(function (a, b) { return b.val - a.val; });
      out.html = '<h4 class="hb-ptsec">🗑 دورریز و ضرر موجودی</h4>' + (rows.length
        ? '<div class="hb-rcsum"><span>ارزش دورریز' + (sv ? " + کسری" : "") + " (تقریباً به قیمت خرید)</span><b>" + money(wv + sv) + "</b></div>" + (wv ? '<div class="hb-rcsum"><span>🗑 دورریز ثبت‌شده</span><b>' + money(wv) + "</b></div>" : "") + (sv ? '<div class="hb-rcsum"><span>📉 کسری در اصلاح/انبارگردانی</span><b>' + money(sv) + "</b></div>" : "")
          + rows.map(function (x) { return '<button type="button" class="hb-usr hb-stc" data-hb-stitem="' + esc(x.id) + '"><span><b>' + esc(x.name) + "</b><small>" + (x.wq ? "🗑 " + toolFa(x.wq) + " " + esc(x.unit) + " دورریز" : "") + (x.wq && x.sq ? " · " : "") + (x.sq ? "📉 " + toolFa(x.sq) + " " + esc(x.unit) + " کسری" : "") + " · کارتکس ◂</small></span><em><b>" + (x.val ? money(x.val) : "—") + "</b></em></button>"; }).join("") + (noc ? '<p class="hb-mut">برای بعضی کالاها قیمت خرید ثبت نشده؛ ارزششان صفر حساب شد.</p>' : "")
        : '<p class="hb-qmsg">در این بازه دورریز یا کسری ثبت نشده است.</p>');
      return out;
    });
  }
  // ---- پت‌شاپ: گزارش (فروش، سود و زیان) و انبارگردانی ----
  var SHR = { from: "", to: "", gross: 0, loss: 0 };
  function shopReport() {
    if (!SHR.to) { SHR.to = isoNow(); SHR.from = isoPlus(SHR.to, -30); } var from = SHR.from, to = SHR.to;
    stkMsg('<div class="hb-ptform"><h3 class="hb-pth hb-ctr">موجودی پت‌شاپ</h3>' + stkTabsHtml() + '<p class="hb-qmsg">در حال بارگذاری…</p></div>');
    Promise.all([api({ a: "invList", t: tokGet(), from: from }), wasteBlock(from, to, true)]).then(function (rr) {
      var j = rr[0], wb = rr[1];
      if (!j.ok) { stkMsg('<div class="hb-ptform"><h3 class="hb-pth hb-ctr">موجودی پت‌شاپ</h3>' + stkTabsHtml() + '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p></div>"); return; }
      var by = {}, rev = 0, cogs = 0, qty = 0, noc = false;
      (j.items || []).forEach(function (iv) { if (iv.status === "void" || iv.date < from || iv.date > to) return; (iv.items || []).forEach(function (x) { if (!x.item) return; var it = itemById(x.item); if (!isShopIt(it)) return; var q = Number(x.qty) || 0, p = Number(x.price) || 0, c = x.cost != null ? Number(x.cost) || 0 : Number(it.cost) || 0; if (!c) noc = true; var o = by[x.item] = by[x.item] || { id: x.item, name: it.name, unit: it.unit || "", qty: 0, rev: 0, cogs: 0 }; o.qty += q; o.rev += q * p; o.cogs += q * c; rev += q * p; cogs += q * c; qty += q; }); });
      var l = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.rev - a.rev; }), gross = rev - cogs, oc = 0; try { oc = Number(localStorage.getItem("dm_hb_shopcost")) || 0; } catch (e) {}
      SHR.gross = gross; SHR.loss = wb.loss;
      var presets = [[0, "امروز"], [7, "۷ روز"], [30, "۳۰ روز"], [90, "۹۰ روز"]].map(function (r) { return '<button type="button" class="btn small ghost" data-hb-shrd="' + r[0] + '">' + r[1] + "</button>"; }).join("");
      stkMsg('<div class="hb-ptform"><h3 class="hb-pth hb-ctr">موجودی پت‌شاپ</h3>' + stkTabsHtml() + '<h4 class="hb-ptsec">📊 گزارش فروش و سود و زیان</h4><div class="seg hb-shtabs">' + presets + '</div>'
        + '<div class="hb-shrng"><label>از<div class="jd" data-stjd="shf"></div></label><label>تا<div class="jd" data-stjd="sht"></div></label><button type="button" class="btn small primary" data-hb-shrgo>نمایش</button></div>'
        + '<p class="hb-mut hb-ctr">' + esc(jLabel(from)) + " تا " + esc(jLabel(to)) + "</p>"
        + '<div class="hb-rdbox hb-rdsplit"><h4>💰 سود و زیان پت‌شاپ</h4><div><span>جمع فروش · ' + toolFa(qty) + " قلم</span><b>" + money(rev) + "</b></div><div><span>بهای تمام‌شدهٔ کالای فروخته‌شده</span><b>- " + money(cogs) + '</b></div><div class="hb-rdsum"><span>سود ناخالص' + (rev ? " · ٪" + toolFa(Math.round(gross / rev * 100)) : "") + "</span><b>" + money(gross) + "</b></div>"
        + "<div><span>دورریز و کسری موجودی</span><b>- " + money(wb.loss) + '</b></div><div><span>هزینه‌های دیگر (اجاره، حقوق…)</span><b class="hb-shoc"><input type="text" inputmode="numeric" dir="ltr" data-hb-shopcost value="' + (oc ? grp3(oc) : "") + '" placeholder="اختیاری"></b></div><div class="hb-rdsum"><span>سود خالص</span><b data-hb-shnet class="' + (gross - wb.loss - oc < 0 ? "hb-red" : "") + '">' + money(gross - wb.loss - oc) + "</b></div></div>"
        + (noc ? '<p class="hb-mut">برای بعضی فروش‌ها قیمت خرید ثبت نبود؛ بهای تمام‌شدهٔ آن‌ها صفر حساب شد و سود بیشتر از واقعیت نشان داده می‌شود.</p>' : "")
        + '<p class="hb-mut">هزینه‌های دیگر فقط روی همین دستگاه ذخیره می‌شود و در سود خالص کم می‌شود.</p>'
        + '<h4 class="hb-ptsec">📦 فروش هر کالا</h4>' + (l.length ? l.map(function (x) { return '<button type="button" class="hb-usr hb-stc" data-hb-stitem="' + esc(x.id) + '"><span><b>' + esc(x.name) + "</b><small>" + toolFa(x.qty) + " " + esc(x.unit) + " · سود " + money(x.rev - x.cogs) + " · کارتکس ◂</small></span><em><b>" + money(x.rev) + "</b></em></button>"; }).join("") : '<p class="hb-qmsg">در این بازه فروشی ثبت نشده است.</p>')
        + wb.html + "</div>");
      stkJd = { shf: initJd(q('[data-stjd="shf"]'), { minY: -2, maxY: 0 }), sht: initJd(q('[data-stjd="sht"]'), { minY: -2, maxY: 0 }) }; stkJd.shf.set(from); stkJd.sht.set(to);
    });
  }
  function shopCntItems() { return STK.items.filter(function (i) { return kOk(i, "drug") && i.active; }).sort(function (a, b) { return a.name < b.name ? -1 : 1; }); }
  function shopCount() {
    var l = shopCntItems();
    stkMsg('<div class="hb-ptform" data-hb-cntbox><h3 class="hb-pth hb-ctr">موجودی پت‌شاپ</h3>' + stkTabsHtml() + '<h4 class="hb-ptsec">🧮 انبارگردانی</h4><small class="hb-mut">تعداد واقعیِ هر کالا را که شمرده‌اید بنویسید. خالی = شمارش نشده (بدون تغییر). فقط کالاهایی که عددشان با سیستم فرق دارد اصلاح می‌شوند و در کارتکس «اصلاح» ثبت می‌شود.</small>'
      + (l.length ? '<input type="search" class="hb-bsearch" data-hb-cntq placeholder="🔎 جستجو در فهرست…">' + l.map(function (i) { return '<div class="hb-cnt" data-hb-cntr="' + esc(i.id) + '" data-n="' + esc(i.name.toLowerCase()) + '"><span><b>' + esc(i.name) + "</b><small>در سیستم: " + toolFa(i.stock) + " " + esc(i.unit || "") + '</small></span><input type="text" inputmode="decimal" dir="ltr" data-hb-cnt="' + esc(i.id) + '" placeholder="شمارش"><em data-hb-cntd="' + esc(i.id) + '"></em></div>'; }).join("") + '<div class="hb-rcsum"><span>جمع اختلاف (تقریباً به قیمت خرید)</span><b data-hb-cntsum>۰ تومان</b></div><p class="hb-err" data-hb-sterr hidden></p><div class="hb-stbar"><button type="button" class="btn primary" data-hb-cntgo>ثبت انبارگردانی</button></div>' : '<p class="hb-qmsg">هنوز کالایی در پت‌شاپ تعریف نشده است.</p>') + "</div>");
  }
  function shopCntCalc() {
    var tot = 0; shopCntItems().forEach(function (i) { var inp = q('[data-hb-cnt="' + i.id + '"]'), d = q('[data-hb-cntd="' + i.id + '"]'); if (!inp || !d) return; var v = faDigits2(inp.value).trim(); if (v === "" || isNaN(Number(v))) { d.textContent = ""; d.className = ""; return; } var df = Math.round((Number(v) - i.stock) * 100) / 100; tot += df * (Number(i.cost) || 0); d.textContent = df === 0 ? "✓ برابر" : (df > 0 ? "+" : "") + toolFa(df); d.className = df === 0 ? "ok" : df < 0 ? "bad" : "up"; });
    var s = q("[data-hb-cntsum]"); if (s) s.textContent = (tot < 0 ? "- " : "") + money(Math.abs(Math.round(tot)));
  }
  function shopCntRun(f) {
    var note = "انبارگردانی " + jLabel(isoNow()), ops = [], n = 0;
    shopCntItems().forEach(function (i) {
      var inp = q('[data-hb-cnt="' + i.id + '"]'); if (!inp) return; var v = faDigits2(inp.value).trim(); if (v === "" || isNaN(Number(v)) || Number(v) < 0) return; var df = Math.round((Number(v) - i.stock) * 100) / 100; if (df === 0) return; n++;
      if (df > 0) { ops.push({ item: i.id, lot: "", exp: "", qty: df, cost: Number(i.cost) || 0, note: note, count: 1 }); return; }
      var rem = -df; (i.lots || []).filter(function (x) { return x.qty > 0; }).sort(function (a, b) { return (a.exp || "9999") < (b.exp || "9999") ? -1 : 1; }).forEach(function (x) { if (rem <= 0) return; var take = Math.min(x.qty, rem); ops.push({ item: i.id, lotId: x.id, newQty: Math.round((x.qty - take) * 100) / 100, note: note, count: 1 }); rem -= take; });
    });
    if (!ops.length) { stkErr(f, "تغییری وارد نشده است: عددی بنویسید که با سیستم فرق داشته باشد."); return; }
    var b = q("[data-hb-cntgo]"); if (b) b.disabled = true;
    ops.reduce(function (p, c) { return p.then(function (j) { if (j && !j.ok) return j; return api({ a: "stkAdj", t: tokGet(), v: c }); }); }, Promise.resolve(null)).then(function (j) {
      if (j && !j.ok) { if (b) b.disabled = false; stkErr(f, errMsg(j.err)); return; }
      toast("✅ انبارگردانی ثبت شد · " + toolFa(n) + " کالا اصلاح شد.", 4500); STK = null; stkLoad(true).then(function () { shopCount(); });
    });
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest || !t.closest("[data-hb-stkbox]")) return;
    if ((b = t.closest("[data-hb-shrd]"))) { var n = Number(b.getAttribute("data-hb-shrd")); SHR.to = isoNow(); SHR.from = isoPlus(SHR.to, -n); shopReport(); return; }
    if (t.closest("[data-hb-shrgo]")) { var fa = stkJd.shf && stkJd.shf.get(), ta = stkJd.sht && stkJd.sht.get(); if (!fa || !ta || fa > ta) { toast("⚠️ بازهٔ تاریخ درست نیست."); return; } SHR.from = fa; SHR.to = ta; shopReport(); return; }
    if (t.closest("[data-hb-cntgo]")) { var f = t.closest("[data-hb-cntbox]"); hbAsk("موجودی کالاهایی که عددشان با سیستم فرق دارد اصلاح شود؟ (در کارتکس ثبت می‌شود)", "ثبت انبارگردانی", function () { shopCntRun(f); }); return; }
  });
  document.addEventListener("input", function (e) {
    var t = e.target; if (!t.matches) return;
    if (t.matches("[data-hb-shopcost]")) { var dg = faDigits2(t.value).replace(/[^0-9]/g, ""); t.value = dg ? grp3(dg) : ""; try { localStorage.setItem("dm_hb_shopcost", dg); } catch (x) {} var ne = q("[data-hb-shnet]"), nv = SHR.gross - SHR.loss - (Number(dg) || 0); if (ne) { ne.textContent = (nv < 0 ? "- " : "") + money(Math.abs(nv)); ne.className = nv < 0 ? "hb-red" : ""; } return; }
    if (t.matches("[data-hb-cnt]")) { shopCntCalc(); return; }
    if (t.matches("[data-hb-cntq]")) { var qq = t.value.trim().toLowerCase(); [].forEach.call(document.querySelectorAll("[data-hb-cntr]"), function (r) { r.hidden = !!qq && r.getAttribute("data-n").indexOf(qq) < 0; }); }
  });
  // ---- اسکن بارکد با دوربین (BarcodeDetector یا ZXing) + ورود دستی ----
  var SCAN = null;
  function scanLoadZx(cb) { if (window.ZXing) return cb(true); var el = document.createElement("script"); el.src = "vendor/zxing-library-0.21.3.min.js"; el.onload = function () { cb(!!window.ZXing); }; el.onerror = function () { cb(false); }; document.head.appendChild(el); }
  function scanClose() { if (!SCAN) return; try { clearInterval(SCAN.tm); } catch (e) {} try { if (SCAN.rd) SCAN.rd.reset(); } catch (e) {} try { if (SCAN.stream) SCAN.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} var m = document.querySelector("[data-hb-scanm]"); if (m) m.remove(); document.documentElement.classList.remove("hb-mnuopen"); SCAN = null; }
  function scanDone(code) { if (!SCAN) return; var cb = SCAN.cb; code = String(code || "").trim(); if (!code) return; scanClose(); try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} cb(code); }
  function scanBarcode(cb) {
    scanClose(); SCAN = { cb: cb };
    var m = document.createElement("div"); m.className = "hb-bnm hb-usm hb-scanm"; m.setAttribute("data-hb-scanm", "");
    m.innerHTML = '<div class="hb-usbox"><div class="hb-ush"><b>📷 اسکن بارکد</b><button type="button" class="hb-mx" data-hb-scanx aria-label="بستن">✕</button></div><div class="hb-scanv"><video playsinline muted autoplay></video><div class="hb-scanfr"></div></div><p class="hb-mut hb-scanmsg" data-hb-scanmsg>دوربین را روی بارکد بگیرید…</p><div class="hb-scanman"><input type="text" inputmode="numeric" dir="ltr" data-hb-scanin placeholder="یا بارکد را تایپ کنید"><button type="button" class="btn primary small" data-hb-scanok>تأیید</button></div></div>';
    document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen");
    var vid = m.querySelector("video"), msg = m.querySelector("[data-hb-scanmsg]"), err = function (t) { msg.textContent = t; msg.classList.add("bad"); };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { err("این مرورگر دوربین را پشتیبانی نمی‌کند (یا صفحه امن نیست). بارکد را تایپ کنید."); return; }
    var cons = { video: { facingMode: { ideal: "environment" } }, audio: false };
    if ("BarcodeDetector" in window) {
      navigator.mediaDevices.getUserMedia(cons).then(function (st) {
        if (!SCAN) { st.getTracks().forEach(function (t) { t.stop(); }); return; } SCAN.stream = st; vid.srcObject = st; vid.play().catch(function () {});
        var det; try { det = new BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "code_39", "itf", "qr_code"] }); } catch (e) { det = new BarcodeDetector(); }
        SCAN.tm = setInterval(function () { if (!SCAN || vid.readyState < 2) return; det.detect(vid).then(function (r) { if (r && r[0] && r[0].rawValue) scanDone(r[0].rawValue); }).catch(function () {}); }, 250);
      }).catch(function (e) { err(e && e.name === "NotAllowedError" ? "اجازهٔ دوربین داده نشد. در تنظیمات مرورگر اجازه بدهید، یا بارکد را تایپ کنید." : "دوربین باز نشد. بارکد را تایپ کنید."); });
      return;
    }
    scanLoadZx(function (ok) {
      if (!SCAN) return; if (!ok) { err("اسکنر بارگذاری نشد. بارکد را تایپ کنید."); return; }
      try { var rd = new ZXing.BrowserMultiFormatReader(); SCAN.rd = rd; rd.decodeFromConstraints(cons, vid, function (res) { if (res && res.getText) scanDone(res.getText()); }).catch(function (e) { err(e && e.name === "NotAllowedError" ? "اجازهٔ دوربین داده نشد. بارکد را تایپ کنید." : "دوربین باز نشد. بارکد را تایپ کنید."); }); } catch (e) { err("اسکنر راه نیفتاد. بارکد را تایپ کنید."); }
    });
  }
  function scanItemBy(code, kind) { code = String(code || "").replace(/\s+/g, ""); return (STK && STK.items || []).filter(function (i) { return i.active && (!kind || i.kind === kind) && i.x && String(i.x.barcode || "") === code; })[0] || null; }
  document.addEventListener("click", function (e) {
    var t = e.target; if (!t.closest) return; var b;
    if (t.closest("[data-hb-scanx]") || (t.hasAttribute && t.hasAttribute("data-hb-scanm"))) { scanClose(); return; }
    if (t.closest("[data-hb-scanok]")) { var inp = document.querySelector("[data-hb-scanin]"); if (inp && inp.value.trim()) scanDone(faDigits2(inp.value)); return; }
    if ((b = t.closest("[data-hb-scanrow]"))) {
      var srow = b.closest(".hb-byl"), ssale = !!srow.querySelector('[data-sl="item"]');
      scanBarcode(function (code) {
        var it = scanItemBy(code, ssale ? "drug" : buyKind); if (!it) { toast("⚠️ کالایی با این بارکد پیدا نشد: " + code, 4500); return; }
        var sel = srow.querySelector(ssale ? '[data-sl="item"]' : '[data-bl="item"]');
        if (![].some.call(sel.options, function (o) { return o.value === it.id; })) { toast("⚠️ «" + it.name + "» " + (ssale ? "موجودی ندارد." : "در این لیست نیست."), 4500); return; }
        sel.value = it.id; sel.dispatchEvent(new Event("change", { bubbles: true }));
        if (!ssale) { var ce = srow.querySelector('[data-bl="cost"]'); if (ce && !ce.value && it.x && it.x.buyPrice) { ce.value = grp3(it.x.buyPrice); buyTot(); } }
        var qe = srow.querySelector(ssale ? '[data-sl="qty"]' : '[data-bl="qty"]'); if (qe) qe.focus(); toast("✅ " + it.name, 2200);
      }); return;
    }
    if ((b = t.closest("[data-hb-scan]"))) {
      var w = b.getAttribute("data-hb-scan");
      scanBarcode(function (code) {
        if (w === "form") { var bi = document.querySelector('[data-hb-stform] [data-sf="barcode"]'); if (bi) { bi.value = code; toast("✅ بارکد ثبت شد: " + code, 2500); } return; }
        if (w === "find") { stkQ = code; stkRender(); return; }
        var it = scanItemBy(code, w === "sale" || w === "buy" ? (w === "buy" ? buyKind : "drug") : ""); if (!it) { toast("⚠️ کالایی با این بارکد پیدا نشد: " + code, 4500); return; }
        if (w === "sale") {
          var pk = SALE.pick.filter(function (x) { return x.id === it.id; })[0]; if (!pk) { toast("⚠️ «" + it.name + "» موجودی ندارد.", 4500); return; }
          var rows = [].slice.call(document.querySelectorAll(".hb-sl")), hit = rows.filter(function (r) { return r.querySelector('[data-sl="item"]').value === it.id; })[0];
          if (hit) { var qe = hit.querySelector('[data-sl="qty"]'); qe.value = String((Number(faDigits2(qe.value)) || 0) + 1); saleTot(); toast("➕ " + it.name + " · تعداد " + toolFa(qe.value), 2200); return; }
          var emp = rows.filter(function (r) { return !r.querySelector('[data-sl="item"]').value; })[0]; if (!emp) { q("[data-hb-salelines]").insertAdjacentHTML("beforeend", saleLine()); emp = q("[data-hb-salelines]").lastElementChild; }
          var se = emp.querySelector('[data-sl="item"]'); se.value = it.id; se.dispatchEvent(new Event("change", { bubbles: true })); toast("✅ " + it.name, 2200); return;
        }
        if (w === "buy") {
          var rs = [].slice.call(document.querySelectorAll("[data-hb-buyform] .hb-byl")), em = rs.filter(function (r) { return !r.querySelector('[data-bl="item"]').value; })[0];
          if (!em) { q("[data-hb-blines]").insertAdjacentHTML("beforeend", buyLine()); em = q("[data-hb-blines]").lastElementChild; }
          var be = em.querySelector('[data-bl="item"]'); be.value = it.id; be.dispatchEvent(new Event("change", { bubbles: true })); var ce = em.querySelector('[data-bl="cost"]'); if (ce && !ce.value && it.x && it.x.buyPrice) { ce.value = grp3(it.x.buyPrice); buyTot(); } em.querySelector('[data-bl="qty"]').focus(); toast("✅ " + it.name, 2200);
        }
      });
      return;
    }
  });
  var STK_PCTS = [5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 70, 80, 100];
  function stkPriceHtml(ex) {
    var gm = (STK && STK.margin != null) ? Number(STK.margin) : 30, bp = Number(ex.buyPrice) || 0, sl = Number(ex.sell) || 0, pct = ex.margin != null && ex.margin !== "" ? Number(ex.margin) : (bp && sl ? Math.round((sl / bp - 1) * 100) : gm);
    var opts = STK_PCTS.slice(); if (opts.indexOf(pct) < 0) opts.push(pct); opts.sort(function (a, b) { return a - b; });
    return '<div class="hb-pr3"><label class="hb-prf">قیمت فروش نهایی<input type="text" inputmode="numeric" dir="ltr" data-sf="sell" value="' + esc(sl ? grp3(sl) : "") + '" placeholder="محاسبه می‌شود"></label>'
      + '<label class="hb-prp">درصد سود<select data-sf="pct" data-hb-pct>' + opts.map(function (v) { return '<option value="' + v + '"' + (v === pct ? " selected" : "") + ">٪" + toolFa(v) + "</option>"; }).join("") + '<option value="__c">دلخواه…</option></select><input type="text" inputmode="decimal" dir="ltr" data-sf="pctc" placeholder="٪" hidden></label>'
      + '<label class="hb-prb">قیمت خرید<input type="text" inputmode="numeric" dir="ltr" data-sf="buyPrice" value="' + esc(bp ? grp3(bp) : "") + '" placeholder="اختیاری"></label></div><p class="hb-prcalc" data-hb-prcalc></p>';
  }
  function stkPriceCalc(f, byUser) {
    var bi = f.querySelector('[data-sf="buyPrice"]'), si = f.querySelector('[data-sf="sell"]'), ps = f.querySelector('[data-sf="pct"]'), pc = f.querySelector('[data-sf="pctc"]'), ln = f.querySelector("[data-hb-prcalc]"); if (!bi || !si || !ps) return;
    var bp = Number(faDigits2(bi.value).replace(/[^0-9]/g, "")) || 0, pv = ps.value === "__c" ? Number(faDigits2(pc.value).replace(",", ".")) : Number(ps.value);
    if (pc) pc.hidden = ps.value !== "__c";
    if (byUser === "sell") { var sv = Number(faDigits2(si.value).replace(/[^0-9]/g, "")) || 0; if (bp && sv) { var pp = Math.round((sv / bp - 1) * 1000) / 10; if (ln) ln.textContent = grp3(bp) + " ← قیمت دستی " + grp3(sv) + " (سود ≈ ٪" + toolFa(pp) + ")"; } else if (ln) ln.textContent = ""; return; }
    if (bp && !isNaN(pv)) { var fin = Math.round(bp * (1 + pv / 100)); si.value = grp3(fin); if (ln) ln.textContent = grp3(bp) + " + ٪" + toolFa(pv) + " = " + grp3(fin) + " تومان"; } else { if (!bp) si.value = si.value; if (ln) ln.textContent = ""; }
  }
  function stkItemFormNew(x, kind) {
    x = x || { name: "", unit: "", cat: "", min: "", expDays: "", note: "", active: true }; var ex = x.x || {}, drug = kind === "drug", isNew = !x.id, shop = drug && (isNew ? shopCtx() : isShopIt(x));
    var cats = [], mk = [], seenC = {}, seenM = {}; STK.items.forEach(function (i) { if (i.kind === kind && i.cat && !seenC[i.cat]) { seenC[i.cat] = 1; cats.push(i.cat); } var m = i.x && i.x.maker; if (m && !seenM[m]) { seenM[m] = 1; mk.push(m); } });
    var h = '<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><div class="hb-usf hb-stf hb-stn" data-hb-stform="' + esc(x.id || "") + '" data-kind="' + kind + '" data-shop="' + (shop ? "1" : "") + '"><h4 class="hb-pth2">' + (isNew ? (shop ? "＋ تعریف کالای پت‌شاپ" : "＋ تعریف کالای جدید") : "✏️ ویرایش کالا") + "</h4>"
      + '<section class="hb-stsec"><div class="hb-stg3"><label>نام کالا<input type="text" maxlength="60" data-sf="name" value="' + esc(x.name) + '" placeholder="' + (shop ? "مثلاً غذای خشک سگ ۱۵ کیلویی" : drug ? "مثلاً واکسن سگانه" : "مثلاً سرنگ ۵ سی‌سی") + '"></label><label>واحد<select data-sf="unit">' + STK_UNITS.concat(x.unit && STK_UNITS.indexOf(x.unit) < 0 ? [x.unit] : []).map(function (u) { return "<option" + (u === (x.unit || "عدد") ? " selected" : "") + ">" + esc(u) + "</option>"; }).join("") + "</select></label></div>"
      + '<label>بارکد<span class="hb-bcrow"><input type="text" dir="ltr" inputmode="numeric" maxlength="30" data-sf="barcode" value="' + esc(ex.barcode || "") + '" placeholder="اسکن یا تایپ؛ خالی = خودکار"><button type="button" class="btn small ghost" data-hb-bcgen>🔢 خودکار</button><button type="button" class="btn small ghost" data-hb-scan="form">📷 اسکن</button></span></label>'
      + '<div class="hb-stg2">' + stkCombo("maker", "شرکت سازنده", mk, ex.maker || "", "شرکت جدید…") + stkCombo("cat", "گروه", cats, x.cat || "", "گروه جدید…") + "</div>"
      + '<div class="hb-stg2 hb-stsm"><label>نقطه سفارش<input type="text" inputmode="decimal" dir="ltr" data-sf="min" value="' + esc(x.min || "") + '" placeholder="مثلاً ۱۰"></label><label class="hb-expd">هشدار انقضا (روز قبل)<input type="text" inputmode="numeric" dir="ltr" data-sf="expDays" value="' + esc(x.expDays || "") + '" placeholder="پیش‌فرض"></label></div>'
      + '<label class="hb-usck hb-needexp"><input type="checkbox" data-sf="needexp"' + ((shop && isNew) ? "" : itemNeedExp(Object.assign({ kind: kind }, x)) ? " checked" : "") + '> تاریخ انقضا دارد (در فاکتور خرید پرسیده می‌شود)</label></section>'
      + '<section class="hb-stsec"><h5>قیمت</h5>' + (drug ? stkPriceHtml(ex) : '<label>قیمت خرید پیش‌فرض<input type="text" inputmode="numeric" dir="ltr" data-sf="buyPrice" value="' + esc(ex.buyPrice ? grp3(ex.buyPrice) : "") + '" placeholder="اختیاری"></label>') + "</section>"
      + (drug && !shop ? '<section class="hb-stsec"><label class="hb-usck"><input type="checkbox" data-sf="auto"' + (ex.auto ? " checked" : "") + '> کسر خودکار با خدمات (مثل واکسن)</label><div class="hb-stlnk" data-hb-stlnk hidden></div></section>' : "")
      + '<label>توضیح<textarea rows="2" maxlength="300" data-sf="note">' + esc(x.note || "") + "</textarea></label>" + (x.id ? '<label class="hb-usck"><input type="checkbox" data-sf="active"' + (x.active ? " checked" : "") + "> فعال</label>" : "")
      + '<p class="hb-err" data-hb-sterr hidden></p><div class="hb-stbar"><button type="button" class="btn primary" data-hb-stsave>ذخیره</button>' + (isNew ? '<button type="button" class="btn ghost" data-hb-stsave2>ذخیره و کالای بعدی</button>' : "") + '<button type="button" class="btn ghost" data-hb-stback>انصراف</button></div></div>';
    stkMsg(h); stkJd = {};
    (function () { var ne = q('[data-sf="needexp"]'), ed = q(".hb-expd"); if (ne && ed) { var tg = function () { ed.hidden = !ne.checked; }; ne.addEventListener("change", tg); tg(); } })();
    (function () { var f0 = q("[data-hb-stform]"); if (f0 && f0.querySelector("[data-hb-prcalc]")) stkPriceCalc(f0, x.id && Number((x.x || {}).sell) ? "sell" : ""); })();
    (function () { var au = q('[data-sf="auto"]'), bx = q("[data-hb-stlnk]"), nm = q('[data-sf="name"]'); if (!au || !bx) return; var fill = function () { bx.hidden = !au.checked; if (au.checked) svcLoad(function () { bx.innerHTML = stkLnkHtml(x.id ? x : null, nm.value || x.name); }); }; au.addEventListener("change", fill); fill(); })();
  }
  function stkLinkSave(itemId, f, then) {
    var au = f.querySelector('[data-sf="auto"]'); if (!au || !au.checked || !itemId) { then(); return; }
    var calls = []; [].forEach.call(f.querySelectorAll("[data-lnk]"), function (c) { var sid = c.getAttribute("data-lnk"), sv = (svcItems || []).filter(function (z) { return z.id === sid; })[0]; if (!sv) return; var qe = f.querySelector('[data-lnkq="' + sid + '"]'), qv = Number(faDigits2(qe ? qe.value : "1")) || 1, old = (sv.stock || []).filter(function (r) { return r.item === itemId; })[0];
      if (c.checked && (!old || Number(old.qty) !== qv)) calls.push({ id: sid, stock: (sv.stock || []).filter(function (r) { return r.item !== itemId; }).concat([{ item: itemId, qty: qv }]) });
      else if (!c.checked && old) calls.push({ id: sid, stock: (sv.stock || []).filter(function (r) { return r.item !== itemId; }) }); });
    var run = function (i) { if (i >= calls.length) { then(); return; } api({ a: "svcStock", t: tokGet(), id: calls[i].id, stock: calls[i].stock }).then(function (j) { if (j && j.ok) (svcItems || []).forEach(function (z) { if (z.id === calls[i].id) z.stock = j.stock; }); run(i + 1); }); };
    run(0);
  }
  function stkItemForm(x, kind) {
    if (kind !== "equip") return stkItemFormNew(x, kind);
    var eq = kind === "equip"; x = x || { name: "", unit: "", cat: "", min: "", expDays: "", note: "", active: true, status: "ok" };
    var cats = {}; STK.items.forEach(function (i) { if (i.kind === kind && i.cat) cats[i.cat] = 1; });
    var h = '<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><div class="hb-usf hb-stf" data-hb-stform="' + esc(x.id || "") + '" data-kind="' + kind + '"><h4 class="hb-pth2">' + (x.id ? "✏️ ویرایش" : eq ? "＋ دستگاه جدید" : "＋ کالای جدید") + "</h4>"
      + '<label>نام<input type="text" maxlength="60" data-sf="name" value="' + esc(x.name) + '" placeholder="' + (eq ? "مثلاً دستگاه سونوگرافی" : kind === "drug" ? "مثلاً آموکسی‌سیلین ۵۰۰" : "مثلاً سرنگ ۵ سی‌سی") + '"></label>';
    if (eq) h += '<label>برند / مدل<input type="text" maxlength="40" data-sf="brand" value="' + esc(x.brand || "") + '"></label><label>شمارهٔ سریال<input type="text" dir="ltr" maxlength="40" data-sf="serial" value="' + esc(x.serial || "") + '"></label><label>محل<input type="text" maxlength="40" data-sf="loc" value="' + esc(x.loc || "") + '"></label><label>وضعیت<select data-sf="status">' + Object.keys(STK_ST).map(function (k) { return '<option value="' + k + '"' + (x.status === k ? " selected" : "") + ">" + STK_ST[k] + "</option>"; }).join("") + '</select></label><label>تاریخ خرید<div class="jd" data-stjd="buyDate"></div></label><label>گارانتی تا<div class="jd" data-stjd="warranty"></div></label><label>قیمت خرید (تومان)<input type="text" inputmode="numeric" dir="ltr" data-sf="price" value="' + esc(x.price || "") + '"></label>';
    else h += '<label>واحد شمارش<select data-sf="unit">' + STK_UNITS.concat(x.unit && STK_UNITS.indexOf(x.unit) < 0 ? [x.unit] : []).map(function (u) { return "<option" + (u === (x.unit || "عدد") ? " selected" : "") + ">" + esc(u) + "</option>"; }).join("") + '</select></label><label>گروه (اختیاری)<input type="text" maxlength="30" data-sf="cat" list="hb-stcats" value="' + esc(x.cat || "") + '" placeholder="مثلاً آنتی‌بیوتیک"><datalist id="hb-stcats">' + Object.keys(cats).map(function (k) { return '<option value="' + esc(k) + '">'; }).join("") + '</datalist></label><label class="hb-usck hb-needexp"><input type="checkbox" data-sf="needexp"' + (itemNeedExp(Object.assign({ kind: kind }, x)) ? " checked" : "") + '> این کالا تاریخ انقضا دارد (موقع ورود، تاریخ انقضا و سری پرسیده می‌شود)</label><label>حداقل موجودی (هشدار کمبود)<input type="text" inputmode="decimal" dir="ltr" data-sf="min" value="' + esc(x.min || "") + '" placeholder="۰ = بدون هشدار"></label><label class="hb-expd">هشدار انقضا چند روز قبل<input type="text" inputmode="numeric" dir="ltr" data-sf="expDays" value="' + esc(x.expDays || "") + '" placeholder="خالی = پیش‌فرض"></label>' + (kind === "drug" ? '<label class="hb-usck"><input type="checkbox" data-sf="auto"' + (x.x && x.x.auto ? " checked" : "") + '> خودکار با خدمات (مثل واکسن)</label><small class="hb-mut">تیک‌دار: فقط با ثبت خدمتش (تعرفه‌ها ← 📦 مواد مصرفی) کم می‌شود و در «داروخانهٔ» فاکتور قابل انتخاب نیست. بدون تیک: دکتر در فاکتور از «💊 داروخانه» انتخابش می‌کند.</small><label>قیمت فروش ثابت هر واحد (اختیاری)<input type="text" inputmode="numeric" dir="ltr" data-sf="sell" value="' + esc(x.x && x.x.sell ? x.x.sell : "") + '" placeholder="خالی = قیمت خرید + ٪' + toolFa((STK && STK.margin != null) ? STK.margin : 30) + ' سود"></label>' : "");
    h += '<label>توضیح<textarea rows="2" maxlength="300" data-sf="note">' + esc(x.note || "") + "</textarea></label>" + (x.id ? '<label class="hb-usck"><input type="checkbox" data-sf="active"' + (x.active ? " checked" : "") + "> فعال</label>" : "") + '<p class="hb-err" data-hb-sterr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-stsave>ذخیره</button></div></div>';
    stkMsg(h); stkJd = {};
    (function () { var ne = q('[data-sf="needexp"]'), ed = q(".hb-expd"); if (ne && ed) { var tg = function () { ed.hidden = !ne.checked; }; ne.addEventListener("change", tg); tg(); } })();
    if (eq) [["buyDate", -10, 0], ["warranty", -2, 6]].forEach(function (z) { var c = q('[data-stjd="' + z[0] + '"]'); if (c) { stkJd[z[0]] = initJd(c, { optional: true, minY: z[1], maxY: z[2] }); stkJd[z[0]].set(x[z[0]] || ""); } });
  }
  function stkOpts(kind, sel, withStock) { return STK.items.filter(function (i) { return i.active && (kind ? (kind === "drug" ? kOk(i, "drug") : i.kind === kind) : i.kind !== "equip") && (!withStock || i.stock > 0); }).sort(function (a, b) { return a.name < b.name ? -1 : 1; }).map(function (i) { return '<option value="' + esc(i.id) + '"' + (i.id === sel ? " selected" : "") + ">" + esc(i.name) + (withStock ? " · " + toolFa(i.stock) + " " + esc(i.unit || "") : "") + "</option>"; }).join(""); }
  function stkUseForm(id) {
    var kind = STK_KIND[stkV] || "drug", it = id ? STK.items.filter(function (i) { return i.id === id; })[0] : null; if (it) kind = it.kind;
    var o = stkOpts(kind, id, true);
    stkMsg('<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><div class="hb-usf hb-stf" data-hb-stuseform><h4 class="hb-pth2">➖ ثبت مصرف</h4>' + (o ? '<label>قلم<select data-sf="item"><option value="">— انتخاب —</option>' + o + '</select></label><label>سری<select data-sf="lot"><option value="">خودکار (نزدیک‌ترین انقضا)</option></select></label><label>مقدار<input type="text" inputmode="decimal" dir="ltr" data-sf="qty" value="1"></label><label>نوع<select data-sf="type"><option value="use">مصرف</option><option value="waste">دورریز (تاریخ گذشته یا آسیب‌دیده)</option></select></label><label>برای (نام بیمار، اختیاری)<input type="text" maxlength="60" data-sf="pname"></label><label>توضیح<input type="text" maxlength="200" data-sf="note"></label><p class="hb-err" data-hb-sterr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-stusesave>ثبت مصرف</button></div>' : '<p class="hb-qmsg">قلمی با موجودی نیست.</p>') + "</div>");
    stkLotFill();
  }
  function stkLotFill() { var f = q("[data-hb-stuseform]"); if (!f) return; var s = f.querySelector('[data-sf="item"]'), l = f.querySelector('[data-sf="lot"]'); if (!s || !l) return; var it = STK.items.filter(function (i) { return i.id === s.value; })[0]; l.innerHTML = '<option value="">خودکار (نزدیک‌ترین انقضا)</option>' + (it ? it.lots.filter(function (x) { return x.qty > 0; }).map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(x.lot || "بدون سری") + (x.exp ? " · انقضا " + expLbl(x.exp) : "") + " · " + toolFa(x.qty) + "</option>"; }).join("") : ""); }
  function stkAdjForm(x) {
    stkMsg('<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><div class="hb-usf hb-stf" data-hb-stadjform="' + esc(x.id) + '"><h4 class="hb-pth2">🧮 اصلاح موجودی «' + esc(x.name) + '»</h4><small class="hb-mut">مقدار واقعی هر سری را بعد از شمارش بنویسید.</small>'
      + x.lots.map(function (l) { return '<label>' + esc(l.qty < 0 ? "کسری (منفی)" : l.lot || "بدون سری") + (l.exp ? " · انقضا " + expLbl(l.exp) : "") + '<input type="text" inputmode="decimal" dir="ltr" data-adjlot="' + esc(l.id) + '" value="' + l.qty + '"></label>'; }).join("")
      + '<b class="hb-mut">＋ افزودن سری بدون فاکتور (مثلاً موجودی اولیه)</b><label>شمارهٔ سری<input type="text" dir="ltr" maxlength="30" data-sf="lot"></label><label>انقضا (میلادی، روی جعبه)' + expSel("") + '</label><label>مقدار<input type="text" inputmode="decimal" dir="ltr" data-sf="qty" placeholder="۰"></label><label>دلیل<input type="text" maxlength="200" data-sf="note" placeholder="مثلاً شمارش انبار"></label><p class="hb-err" data-hb-sterr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-stadjsave>ذخیره</button></div></div>');
  }
  function expSel(iso) { var cy = new Date().getFullYear(), p = (iso || "").split("-"), ys = '<option value="">سال</option>', ms = '<option value="">ماه</option>'; for (var y = cy - 1; y <= cy + 8; y++) ys += '<option value="' + y + '"' + (String(y) === p[0] ? " selected" : "") + ">" + y + "</option>"; for (var m = 1; m <= 12; m++) ms += '<option value="' + m + '"' + (Number(p[1]) === m ? " selected" : "") + ">" + (m < 10 ? "0" : "") + m + "</option>"; return '<span class="hb-expsel" dir="ltr"><select data-expm>' + ms + "</select> / <select data-expy>" + ys + "</select></span>"; }
  function expGet(el) { var m = el.querySelector("[data-expm]"), y = el.querySelector("[data-expy]"); if (!m || !y || !m.value || !y.value) return ""; var last = new Date(Date.UTC(+y.value, +m.value, 0)).getUTCDate(); return y.value + "-" + (m.value < 10 ? "0" : "") + m.value + "-" + last; }
  function eqLogForm(x) {
    stkMsg('<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><div class="hb-usf hb-stf" data-hb-eqform="' + esc(x.id) + '"><h4 class="hb-pth2">🔧 تعمیر / سرویس «' + esc(x.name) + '»</h4><label>تاریخ<div class="jd" data-stjd="date"></div></label><label>شرح<textarea rows="3" maxlength="400" data-sf="desc" placeholder="چه کاری انجام شد؟ توسط چه کسی؟"></textarea></label><label>هزینه (تومان)<input type="text" inputmode="numeric" dir="ltr" data-sf="cost"></label><label>وضعیت دستگاه بعد از این<select data-sf="status">' + Object.keys(STK_ST).map(function (k) { return '<option value="' + k + '"' + (x.status === k ? " selected" : "") + ">" + STK_ST[k] + "</option>"; }).join("") + '</select></label><p class="hb-err" data-hb-sterr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-eqsave>ذخیره</button></div></div>');
    stkJd = { date: initJd(q('[data-stjd="date"]'), { minY: -2, maxY: 0 }) }; stkJd.date.set(isoNow());
  }
  // ---- فاکتورهای خرید ----
  var BUYS = null, buyKind = "drug";
  function isBuyV(v) { return v === "buy" || v === "buyc" || v === "shbuy"; }
  function itemKind(id) { var it = (STK && STK.items || []).filter(function (x) { return x.id === id; })[0]; return it ? it.kind : "drug"; }
  function itemCtxOk(id) { var it = itemById(id); return it ? kOk(it, buyKind) : (buyKind === "drug" && !shopCtx()); }
  var BUY_ST = { pending: "⏳ در انتظار تأیید", ok: "✅ تأیید شده", rejected: "❌ رد شده" };
  function buyEnter() {
    stkMsg('<p class="hb-qmsg">در حال بارگذاری…</p>');
    api({ a: "buyList", t: tokGet() }).then(function (j) {
      if (!j.ok) { stkMsg('<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"); return; } BUYS = j;
      var bl = j.items.filter(function (b) { return !b.lines.length || b.lines.some(function (l) { return itemCtxOk(l.item); }); });
      stkMsg(stkAlertsHtml("buy") + '<div class="hb-usbtns"><button type="button" class="btn primary small" data-hb-buynew>＋ فاکتور خرید ' + (buyKind === "cons" ? "انبار" : shopCtx() ? "پت‌شاپ" : "دارو") + ' جدید</button></div>' + (bl.length ? bl.map(function (b) { return '<button type="button" class="hb-usr hb-stc' + (b.status === "rejected" ? " off" : "") + '" data-hb-buyone="' + esc(b.id) + '"><span><b>' + esc(b.supplier || "بدون نام فروشنده") + (b.invNo ? " · #" + esc(b.invNo) : "") + "</b><small>" + esc(jLabel(b.date)) + " · " + toolFa(b.lines.length) + " قلم · " + esc(b.by || "") + "</small></span><em>" + (BUY_ST[b.status] || "") + "<small>" + money(b.total) + "</small></em></button>"; }).join("") : '<p class="hb-qmsg">فاکتور خریدی ثبت نشده است.</p>'));
    });
  }
  function itemNeedExp(it) { if (!it) return false; if (it.x && it.x.needExp !== undefined && it.x.needExp !== null) return !!it.x.needExp; return it.kind === "drug"; }
  function rowHtml(k, opts, extra) {
    return '<div class="hb-byl' + (k === "sl" ? " hb-sl" : "") + '"><div class="hb-byt1"><span class="hb-bn"></span><label class="hb-bc hb-bsel">کالا<select data-' + (k === "sl" ? "sl" : "bl") + '="item"' + (k === "sl" ? "" : ' aria-label="کالا"') + '><option value="">— انتخاب کنید —</option>' + opts + '</select></label><button type="button" class="hb-qb hb-qscan" data-hb-scanrow aria-label="اسکن بارکد">📷</button><button type="button" class="hb-qb" data-hb-' + (k === "sl" ? "sldel" : "bldel") + '" aria-label="حذف">✕</button></div>'
      + '<div class="hb-byt2"><label class="hb-bc">تعداد<input type="text" inputmode="decimal" dir="ltr" data-' + (k === "sl" ? "sl" : "bl") + '="qty" ' + (k === "sl" ? 'value="1"' : 'placeholder="۰"') + '></label><label class="hb-bc">' + (k === "sl" ? "قیمت واحد" : "قیمت خرید واحد") + '<input type="text" inputmode="numeric" dir="ltr" data-' + (k === "sl" ? "sl" : "bl") + '="' + (k === "sl" ? "price" : "cost") + '" placeholder="۰"></label><label class="hb-bc">جمع ردیف<div class="hb-bbox"><b data-' + (k === "sl" ? "sl-sum" : "bl-sum") + '>۰</b></div></label></div>' + (extra || "") + "</div>";
  }
  function buyLine() {
    return '<div class="hb-byl hb-ivr"><div class="hb-ivg"><span class="hb-ivn"></span><select data-bl="item" aria-label="شرح کالا"><option value="">— شرح کالا —</option>' + stkOpts(buyKind) + '</select><button type="button" class="hb-qb hb-qscan" data-hb-scanrow aria-label="اسکن بارکد">📷</button><input type="text" inputmode="decimal" dir="ltr" data-bl="qty" placeholder="تعداد" aria-label="تعداد"><input type="text" inputmode="numeric" dir="ltr" data-bl="cost" placeholder="قیمت واحد" aria-label="قیمت واحد"><b class="hb-ivs" data-bl-sum>۰</b><button type="button" class="hb-qb" data-hb-bldel aria-label="حذف">✕</button></div>'
      + '<div class="hb-ivx" data-bl-x><span class="hb-ivxl">انقضا <em data-bl-req>اختیاری</em></span>' + expSel("") + '<input type="text" dir="ltr" maxlength="30" data-bl="lot" placeholder="سری (اختیاری)" aria-label="سری"></div></div>';
  }
  function buyForm() {
    if (!STK.items.some(function (i) { return kOk(i, buyKind) && i.active; })) { stkMsg('<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><p class="hb-qmsg">اول باید کالاها در ' + (buyKind === "cons" ? "انبار" : shopCtx() ? "پت‌شاپ" : "داروخانه") + ' تعریف شوند' + (STK.can.mgr ? " (＋ کالای جدید)." : "؛ از انباردار بخواهید.") + "</p>"); return; }
    stkMsg('<button type="button" class="btn small ghost hb-ptbk" data-hb-stback>→ برگشت</button><div class="hb-usf hb-stf hb-inv2" data-hb-buyform>'
      + '<div class="hb-ivh"><div class="hb-ivt1"><b>فاکتور خرید ورودی</b><small>' + (buyKind === "cons" ? "انبار" : shopCtx() ? "پت‌شاپ" : "داروخانه") + '</small></div><div class="hb-ivd"><label>تاریخ فاکتور<div class="jd" data-stjd="date"></div></label><div class="hb-ivtd"><span>تاریخ ثبت</span><b>امروز · ' + esc(jLabel(isoNow())) + "</b></div></div></div>"
      + '<div class="hb-ivbx"><div class="hb-ivbh">مشخصات فروشنده</div><div class="hb-bys"><label>نام فروشنده<input type="text" maxlength="60" data-sf="supplier" placeholder="مثلاً پخش دارویی …"></label><label>تلفن<input type="text" inputmode="tel" dir="ltr" maxlength="16" data-sf="sphone" placeholder="۰۹…"></label><label>شمارهٔ فاکتور فروشنده<input type="text" dir="ltr" maxlength="30" data-sf="invNo"></label></div></div>'
      + '<div class="hb-ivbx"><div class="hb-ivbh">مشخصات خریدار</div><div class="hb-ivby"><span>نام:</span><b>کلینیک دکتر مساوات</b></div></div>'
      + '<label class="hb-usck hb-ivreq"><input type="checkbox" data-hb-expall> تاریخ انقضا برای همه اقلام اجباری باشد</label>'
      + '<div class="hb-ivtb"><div class="hb-ivth"><span>ردیف</span><span>شرح کالا</span><span></span><span>تعداد</span><span>قیمت واحد</span><span>مبلغ</span><span></span></div><div data-hb-blines>' + buyLine() + '</div></div><div class="hb-scanrow"><button type="button" class="btn ghost hb-byadd" data-hb-bladd>＋ افزودن ردیف کالا</button><button type="button" class="btn ghost hb-byadd" data-hb-scan="buy">📷 اسکن کالا</button></div>'
      + '<div class="hb-ivft"><div class="hb-ivtot"><div><span>جمع اقلام</span><b data-hb-blcnt>۰ قلم</b></div><div class="hb-ivfin"><span>مبلغ نهایی</span><b data-hb-bltot>۰ تومان</b></div></div><div class="hb-ivmt"><label>جمع روی فاکتور فروشنده (برای مطابقت)<input type="text" inputmode="numeric" dir="ltr" data-sf="vtot" placeholder="مبلغ کل فاکتور کاغذی"></label><p class="hb-bydiff" data-hb-bydiff hidden></p></div></div>'
      + '<label>توضیح<input type="text" maxlength="300" data-sf="note"></label>' + (STK.can.mgr ? "" : '<small class="hb-mut">بعد از ثبت، تا تأیید انباردار به موجودی اضافه نمی‌شود.</small>') + '<p class="hb-err" data-hb-sterr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-buysave>ثبت فاکتور و ورود به موجودی</button></div></div>');
    stkJd = { date: initJd(q('[data-stjd="date"]'), { minY: -1, maxY: 0 }) }; stkJd.date.set(isoNow());
  }
  function buyLines(f) {
    var o = [], all = !!(f.querySelector("[data-hb-expall]") || {}).checked;
    [].forEach.call(f.querySelectorAll(".hb-byl"), function (l) { var g = function (k) { var e = l.querySelector('[data-bl="' + k + '"]'); return e ? e.value.trim() : ""; }; if (!g("item")) return; var it = STK.items.filter(function (i) { return i.id === g("item"); })[0];
      o.push({ item: g("item"), lot: g("lot"), exp: expGet(l), qty: Number(faDigits2(g("qty"))) || 0, cost: Number(faDigits2(g("cost")).replace(/[^0-9]/g, "")) || 0, need: all || itemNeedExp(it) }); });
    return o;
  }
  function buyReq(f) { var all = !!(f.querySelector("[data-hb-expall]") || {}).checked; [].forEach.call(f.querySelectorAll(".hb-byl"), function (l) { var sel = l.querySelector('[data-bl="item"]'), it = STK.items.filter(function (i) { return i.id === sel.value; })[0], need = all || (it && itemNeedExp(it)), e = l.querySelector("[data-bl-req]"); if (e) { e.textContent = need ? "الزامی" : "اختیاری"; e.className = need ? "req" : ""; } }); }
  function buyTot() {
    var f = q("[data-hb-buyform]"); if (!f) return; var tot = 0;
    [].forEach.call(f.querySelectorAll(".hb-byl"), function (l) { var qy = Number(faDigits2((l.querySelector('[data-bl="qty"]') || {}).value || "")) || 0, c = Number(faDigits2((l.querySelector('[data-bl="cost"]') || {}).value || "").replace(/[^0-9]/g, "")) || 0, sm = Math.round(qy * c); tot += sm; var e = l.querySelector("[data-bl-sum]"); if (e) e.textContent = sm ? grp3(sm) : "۰"; });
    var t = q("[data-hb-bltot]"); if (t) t.textContent = money(tot); var cn = q("[data-hb-blcnt]"); if (cn) cn.textContent = toolFa([].filter.call(f.querySelectorAll(".hb-byl"), function (l) { return (l.querySelector('[data-bl="item"]') || {}).value; }).length) + " قلم";
    var vt = numIn((f.querySelector('[data-sf="vtot"]') || {}).value), d = q("[data-hb-bydiff]"); if (d) { if (!vt) { d.hidden = true; } else { var df = vt - tot; d.hidden = false; d.className = "hb-bydiff " + (df === 0 ? "ok" : "bad"); d.textContent = df === 0 ? "✅ با فاکتور فروشنده برابر است" : "⚠️ اختلاف با فاکتور فروشنده: " + money(Math.abs(df)) + (df > 0 ? " (فاکتور فروشنده بیشتر است)" : " (جمع شما بیشتر است)"); } }
  }
  function buyPrint(b) {
    var w = window.open("", "_blank"); if (!w) return toast("⚠️ مرورگر اجازهٔ باز کردن پنجرهٔ چاپ را نداد.");
    var f = location.origin + location.pathname.replace(/[^/]*$/, "") + "fonts/Vazirmatn-", tot = 0, n = 0;
    var rows = b.lines.map(function (x, i) { var sm = Math.round(x.qty * x.cost); tot += sm; n++; return "<tr><td>" + toolFa(i + 1) + "</td><td>" + esc(x.name) + "</td><td>" + esc(x.lot || "—") + (x.exp ? " · " + expLbl(x.exp) : "") + "</td><td>" + toolFa(x.qty) + " " + esc(x.unit || "") + "</td><td>" + money(x.cost).replace(" تومان", "") + "</td><td>" + money(sm).replace(" تومان", "") + "</td></tr>"; }).join("");
    w.document.write('<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>فاکتور خرید ' + esc(b.supplier || "") + '</title><style>@font-face{font-family:V;src:url(' + f + 'Regular.woff2)}@font-face{font-family:V;font-weight:700;src:url(' + f + 'Bold.woff2)}@page{size:A4;margin:14mm}body{font-family:V,Tahoma,sans-serif;color:#14284b;margin:0}.hd{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #14284b;padding-bottom:8px;margin-bottom:10px}h1{margin:0;font-size:18px}.hd small{color:#555}.bx{border:1px solid #888;margin:8px 0}.bx .h{background:#eee;font-weight:700;padding:5px 9px;border-bottom:1px solid #888;font-size:13px}.bx .c{padding:6px 9px;font-size:13px;display:flex;gap:24px;flex-wrap:wrap}table{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}th,td{border:1px solid #888;padding:6px 8px;text-align:center}th{background:#eee}td:nth-child(2){text-align:right}.tot{width:55%;margin:10px 0 0 auto;border:1px solid #888;font-size:14px}.tot div{display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid #ccc}.tot .f{background:#fdeedd;font-weight:700;border-bottom:0}.sg{display:flex;gap:16px;margin-top:60px}.sg div{flex:1;border:1px solid #888;height:90px;padding:6px 9px;font-size:13px;font-weight:700}.ft{margin-top:14px;text-align:center;color:#666;font-size:11px}</style></head><body>'
      + '<div class="hd"><div><h1>فاکتور خرید ورودی</h1><small>کلینیک دامپزشکی دکتر نیلوفر مساوات</small></div><div style="text-align:left;font-size:13px">شماره ثبت: ' + esc(b.id) + "<br>تاریخ فاکتور: " + esc(fd(b.date)) + (b.at ? "<br>تاریخ ثبت: " + esc(/^\d{4}-\d\d-\d\d/.test(b.at) ? fd(String(b.at).slice(0, 10)) : "") : "") + "</div></div>"
      + '<div class="bx"><div class="h">مشخصات فروشنده</div><div class="c"><span>نام: <b>' + esc(b.supplier || "—") + "</b></span>" + (b.x && b.x.sphone ? '<span>تلفن: <b dir="ltr">' + esc(b.x.sphone) + "</b></span>" : "") + (b.invNo ? "<span>شمارهٔ فاکتور فروشنده: <b>" + esc(b.invNo) + "</b></span>" : "") + '</div></div><div class="bx"><div class="h">مشخصات خریدار</div><div class="c"><span>نام: <b>کلینیک دکتر مساوات</b></span></div></div>'
      + "<table><tr><th>ردیف</th><th>شرح کالا</th><th>سری / انقضا</th><th>تعداد</th><th>قیمت واحد</th><th>مبلغ</th></tr>" + rows + "</table>"
      + '<div class="tot"><div><span>جمع اقلام</span><span>' + toolFa(n) + ' قلم</span></div><div class="f"><span>مبلغ نهایی</span><span>' + money(tot) + "</span></div></div>" + (b.note ? '<p style="font-size:12px;color:#444">توضیح: ' + esc(b.note) + "</p>" : "")
      + '<div class="sg"><div>تحویل‌گیرنده (امضا)</div><div>انباردار / مدیر (امضا و مهر)</div></div><div class="ft">Lotus Assist · Vet Assist</div><script>setTimeout(function(){window.print()},500)<\/script></body></html>');
    w.document.close();
  }
  function buyOne(id) {
    var b = (BUYS.items || []).filter(function (x) { return x.id === id; })[0]; if (!b) return;
    stkMsg('<button type="button" class="btn small ghost hb-ptbk" data-hb-buyback>→ برگشت</button><div class="hb-ptfile"><h4 class="hb-ptsec">🧾 ' + esc(b.supplier || "فاکتور خرید") + '</h4><div class="hb-refkv"><div><span>تاریخ فاکتور</span><b>' + esc(jLabel(b.date)) + "</b></div>" + (b.at ? "<div><span>تاریخ ثبت</span><b>" + esc(/^\d{4}-\d\d-\d\d/.test(b.at) ? jLabel(String(b.at).slice(0, 10)) : "") + "</b></div>" : "") + (b.x && b.x.sphone ? '<div><span>تلفن فروشنده</span><b dir="ltr">' + esc(b.x.sphone) + "</b></div>" : "") + (b.invNo ? "<div><span>شماره</span><b>" + esc(b.invNo) + "</b></div>" : "") + "<div><span>ثبت‌کننده</span><b>" + esc(b.by || "") + "</b></div><div><span>وضعیت</span><b>" + (BUY_ST[b.status] || "") + (b.okBy ? " · " + esc(b.okBy) : "") + "</b></div></div>"
      + '<table class="hb-invt"><tr><th>قلم</th><th>سری / انقضا</th><th>تعداد</th><th>مبلغ</th></tr>' + b.lines.map(function (x) { return "<tr><td>" + esc(x.name) + "</td><td>" + esc(x.lot || "—") + (x.exp ? " · " + expLbl(x.exp) : "") + "</td><td>" + toolFa(x.qty) + " " + esc(x.unit || "") + "</td><td>" + money(x.qty * x.cost) + "</td></tr>"; }).join("") + "</table>"
      + '<div class="hb-rcsum"><span>جمع</span><b>' + money(b.total) + "</b></div>" + (b.note ? '<p class="hb-refnote">' + esc(b.note) + "</p>" : "")
      + '<div class="hb-btns hb-center"><button type="button" class="btn small ghost" data-hb-buyprint="' + esc(b.id) + '">🖨 چاپ فاکتور</button></div>' + (b.status === "pending" && BUYS.mgr ? '<div class="hb-btns hb-center"><button type="button" class="btn primary" data-hb-buyok="' + esc(b.id) + '">✅ تأیید و افزودن به موجودی</button><button type="button" class="btn ghost hb-danger" data-hb-buyno="' + esc(b.id) + '">❌ رد</button></div>' : "") + "</div>");
  }
  function stkErr(f, m) { var e = f.querySelector("[data-hb-sterr]"); if (e) { e.textContent = m; e.hidden = false; } }
  document.addEventListener("input", function (e) {
    var t = e.target; if (!t.matches) return;
    if (t.matches("[data-hb-stq]")) { stkQ = t.value.trim(); var p = t.selectionStart; stkRender(); var n = q("[data-hb-stq]"); if (n) { n.focus(); try { n.setSelectionRange(p, p); } catch (x) {} } return; }
    if (t.matches && t.matches("[data-hb-salesq]")) { var qq = t.value.trim(); clearTimeout(SALEQ); SALEQ = setTimeout(function () { var rs = q("[data-hb-saleres]"); if (!rs) return; if (qq.length < 2) { rs.innerHTML = ""; return; } api({ a: "lookup", t: tokGet(), q: /^[\d\s+-]+$/.test(qq) ? phN(qq) : qq }).then(function (j) { var rs2 = q("[data-hb-saleres]"); if (!rs2) return; SALE.found = ((j && j.ok && j.items) || []).filter(function (x) { return x.pkey; }).slice(0, 8); rs2.innerHTML = SALE.found.length ? SALE.found.map(function (x, i) { return '<button type="button" class="hb-usr hb-mcit" data-hb-salepick="' + i + '"><span><b>' + esc(x.name || "—") + "</b>" + (x.owner ? " · " + esc(x.owner) : "") + "<small>" + esc(x.phone || "") + "</small></span></button>"; }).join("") : '<p class="hb-qmsg">موردی پیدا نشد.</p>'; }); }, 350); return; }
    if (t.closest && t.closest("[data-hb-saleform]") && t.matches('[data-sl="price"]')) { var dgs = faDigits2(t.value).replace(/[^0-9]/g, ""); t.value = dgs ? grp3(dgs) : ""; }
    if (t.closest && t.closest("[data-hb-saleform]") && t.matches('[data-sl="qty"],[data-sl="price"]')) saleTot();
    if (t.closest && t.closest("[data-hb-stform]") && t.matches('[data-sf="buyPrice"],[data-sf="sell"]')) { var dg0 = faDigits2(t.value).replace(/[^0-9]/g, ""); t.value = dg0 ? grp3(dg0) : ""; var fm0 = t.closest("[data-hb-stform]"); stkPriceCalc(fm0, t.matches('[data-sf="sell"]') ? "sell" : ""); }
    if (t.closest && t.closest("[data-hb-stform]") && t.matches('[data-sf="pctc"]')) stkPriceCalc(t.closest("[data-hb-stform]"), "");
    if (t.closest && t.closest("[data-hb-buyform]") && t.matches('[data-bl="cost"],[data-sf="vtot"]')) { var dg = faDigits2(t.value).replace(/[^0-9]/g, ""); t.value = dg ? grp3(dg) : ""; }
    if (t.closest && t.closest("[data-hb-buyform]") && t.matches('[data-bl="qty"],[data-bl="cost"],[data-sf="vtot"]')) buyTot();
  });
  document.addEventListener("change", function (e) { var t = e.target; if (!t.matches) return; if (t.matches("[data-hb-saletaxck]")) { saleTot(); return; } if (t.matches('[data-hb-saleform] [data-sl="item"]')) { var sl1 = t.closest(".hb-sl"), op1 = t.selectedOptions[0], pe = sl1.querySelector('[data-sl="price"]'); if (op1 && op1.getAttribute("data-p") && pe) { pe.value = grp3(op1.getAttribute("data-p")); } saleTot(); return; } if (t.matches("[data-hb-expall]")) { buyReq(t.closest("[data-hb-buyform]")); return; } if (t.matches('select[data-sf="pct"]')) { var pf = t.closest("[data-hb-stform]"); stkPriceCalc(pf, ""); var pcn = pf.querySelector('[data-sf="pctc"]'); if (pcn && !pcn.hidden) pcn.focus(); return; } if (t.matches("select[data-combo]")) { var ni = t.parentNode.querySelector("input[data-sf]"); if (ni) { ni.hidden = t.value !== "__new"; if (!ni.hidden) ni.focus(); } return; } if (t.matches('[data-hb-stuseform] [data-sf="item"]')) stkLotFill(); if (t.matches('[data-hb-buyform] [data-bl="item"]')) { var ln = t.closest(".hb-byl"), it = STK.items.filter(function (i) { return i.id === t.value; })[0]; buyReq(t.closest("[data-hb-buyform]")); var ce = ln && ln.querySelector('[data-bl="cost"]'); if (ce && !ce.value && it && it.x && it.x.buyPrice) { ce.value = grp3(it.x.buyPrice); buyTot(); } } if (t.closest && t.closest("[data-hb-buyform]")) buyTot(); });
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest || !t.closest("[data-hb-stkbox]")) return;
    if (t.closest("[data-hb-stback]")) { stkRender(); if (isBuyV(stkV)) buyEnter(); return; }
    if (t.closest("[data-hb-buyback]")) { buyEnter(); return; }
    if ((b = t.closest("[data-hb-stitem]"))) { var iid = b.getAttribute("data-hb-stitem"), ii = STK.items.filter(function (x) { return x.id === iid; })[0]; if (ii && (STK_KIND[stkV] !== ii.kind || (ii.kind === "drug" && isShopIt(ii) !== shopCtx()))) { stkAfter = iid; dview(ii.kind === "drug" ? (isShopIt(ii) ? "shp" : "pharm") : ii.kind === "cons" ? "store" : "equip"); return; } stkItem(iid); return; }
    if (t.closest("[data-hb-stnew]")) { stkItemForm(null, STK_KIND[stkV]); return; }
    if (t.closest("[data-hb-stmargin]")) { var mv = prompt("درصد سود روی قیمت خرید دارو (برای داروهایی که قیمت فروش ثابت ندارند):", String(STK.margin != null ? STK.margin : 30)); if (mv === null) return; var mn = Number(faDigits2(mv)); if (!(mn >= 0 && mn <= 1000)) { toast("⚠️ عدد درست نیست."); return; } api({ a: "cfgSet", t: tokGet(), key: "stk_margin", val: mn }).then(function (j) { if (!j.ok) { toast("⚠️ " + errMsg(j.err)); return; } toast("✅ سود دارو ٪" + toolFa(mn) + " شد."); stkEnter(stkV); }); return; }
    if ((b = t.closest("[data-hb-stedit]"))) { var x0 = stkBox()._item; stkItemForm(x0, x0.kind); return; }
    if ((b = t.closest("[data-hb-stuse]"))) { stkUseForm(b.getAttribute("data-hb-stuse") || ""); return; }
    if (t.closest("[data-hb-stadj]")) { stkAdjForm(stkBox()._item); return; }
    if (t.closest("[data-hb-eqlog]")) { eqLogForm(stkBox()._item); return; }
    if (t.closest("[data-hb-stbuy]")) { stkAfter = "#buy"; dview(STK_KIND[stkV] === "cons" ? "buyc" : shopCtx() ? "shbuy" : "buy"); return; }
    if (t.closest("[data-hb-buynew]")) { stkLoad().then(buyForm); return; }
    if ((b = t.closest("[data-hb-buyprint]"))) { var pbv = (BUYS.items || []).filter(function (x) { return x.id === b.getAttribute("data-hb-buyprint"); })[0]; if (pbv) buyPrint(pbv); return; }
    if ((b = t.closest("[data-hb-buyone]"))) { buyOne(b.getAttribute("data-hb-buyone")); return; }
    if (t.closest("[data-hb-bladd]")) { q("[data-hb-blines]").insertAdjacentHTML("beforeend", buyLine()); buyReq(q("[data-hb-buyform]")); return; }
    if ((b = t.closest("[data-hb-bldel]"))) { var ln = b.closest(".hb-byl"); if (ln.parentNode.children.length > 1) ln.remove(); buyTot(); return; }
    var f, g = function (k) { var x = f.querySelector('[data-sf="' + k + '"]'); return x ? (x.type === "checkbox" ? x.checked : x.value.trim()) : undefined; };
    var done = function (msg, after) { return function (j) { if (!j.ok) { stkErr(f, j.err === "dup" ? "این نام قبلاً ثبت شده است." : j.err === "short" ? "موجودی کافی نیست (موجود: " + toolFa(j.have) + ")." : j.err === "bad" ? "اطلاعات ناقص است." : errMsg(j.err)); var sb = f.querySelector(".btn.primary"); if (sb) sb.disabled = false; return; } if (j.items && j.alerts) { STK = Object.assign(STK || {}, j); stkAt = Date.now(); stkBadge(j.alerts.length); } if (msg) toast("✅ " + msg); after(j); }; };
    var lock = function () { [].forEach.call(f.querySelectorAll(".btn.primary,[data-hb-stsave2]"), function (sb) { sb.disabled = true; }); };
    if ((b = t.closest("[data-hb-sttab]"))) { STKTAB = b.getAttribute("data-hb-sttab"); stkQ = ""; stkRender(); return; }
    if ((b = t.closest("[data-hb-salerepd]"))) { saleReport(Number(b.getAttribute("data-hb-salerepd"))); return; }
    if ((b = t.closest("[data-hb-salem]"))) { SALE.mode = b.getAttribute("data-hb-salem"); SALE.open = null; SALE.pk = ""; SALE.name = ""; SALE.owner = ""; SALE.phone = ""; saleRender(); return; }
    if (t.closest("[data-hb-saleadd]")) { q("[data-hb-salelines]").insertAdjacentHTML("beforeend", saleLine()); return; }
    if ((b = t.closest("[data-hb-sldel]"))) { var sl0 = b.closest(".hb-sl"); if (sl0.parentNode.children.length > 1) sl0.remove(); saleTot(); return; }
    if ((b = t.closest("[data-hb-salepick]"))) { var fi = SALE.found && SALE.found[+b.getAttribute("data-hb-salepick")]; if (fi) { SALE.pk = fi.pkey; SALE.name = fi.name || ""; SALE.owner = fi.owner || ""; SALE.phone = fi.phone || ""; var keep = [].map.call(document.querySelectorAll(".hb-sl"), function (r) { return [r.querySelector('[data-sl="item"]').value, r.querySelector('[data-sl="qty"]').value, r.querySelector('[data-sl="price"]').value]; }); saleRender(); saleOpenLoad(); var ln0 = q("[data-hb-salelines]"); if (ln0 && keep.length) { ln0.innerHTML = ""; keep.forEach(function (k) { ln0.insertAdjacentHTML("beforeend", saleLine()); var r = ln0.lastElementChild; r.querySelector('[data-sl="item"]').value = k[0]; r.querySelector('[data-sl="qty"]').value = k[1]; r.querySelector('[data-sl="price"]').value = k[2]; }); saleTot(); } } return; }
    if ((b = t.closest("[data-hb-salego]"))) {
      var how = b.getAttribute("data-hb-salego"), sf = t.closest("[data-hb-saleform]"), sv = function (k) { var e = sf.querySelector('[data-sf="' + k + '"]'); return e ? e.value.trim() : ""; }, sls = [], sbad = "";
      [].forEach.call(sf.querySelectorAll(".hb-sl"), function (l) { var id = l.querySelector('[data-sl="item"]').value; if (!id) return; var op = l.querySelector('[data-sl="item"]').selectedOptions[0], qy = Number(faDigits2(l.querySelector('[data-sl="qty"]').value)) || 0, pr = numIn(l.querySelector('[data-sl="price"]').value), st = Number(op.getAttribute("data-st")) || 0, nm = op.text.split(" · ")[0]; if (qy <= 0) sbad = "تعداد «" + nm + "» را بنویسید."; else if (qy > st) sbad = "موجودی «" + nm + "» کافی نیست (موجود: " + toolFa(st) + ")."; else if (pr <= 0) sbad = priceFree() ? "قیمت «" + nm + "» را بنویسید." : "برای «" + nm + "» قیمت فروش تعریف نشده؛ از «تعریف کالا» قیمت بگذارید."; sls.push({ item: id, name: nm, qty: qy, price: pr }); });
      if (!sls.length) sbad = "حداقل یک کالا انتخاب کنید."; else if (SALE.mode === "file" && !SALE.pk && !sbad) sbad = "پرونده را انتخاب کنید.";
      if (sbad) { stkErr(sf, sbad); return; }
      var shop = shopCtx(), tax = !!(sf.querySelector("[data-hb-saletaxck]") || {}).checked; SALE.tax = tax; SALE.name = SALE.mode === "walk" ? sv("sname") : SALE.name; SALE.phone = SALE.mode === "walk" ? sv("sphone") : SALE.phone; var pm = sv("spay") || "نقد"; SALE.pays = pm; sf.querySelectorAll("[data-hb-salego]").forEach(function (x) { x.disabled = true; });
      var reg = how === "reg", op0 = reg ? SALE.open : null, dept = shop ? "پت‌شاپ" : "داروخانه";
      var inv = op0 ? { id: op0.id, vid: op0.vid, pkey: op0.pkey, name: op0.name, owner: op0.owner, phone: op0.phone, date: op0.date, items: (op0.items || []).map(function (x) { var o = { name: x.name, qty: x.qty, price: x.price }; if (x.rep) o.rep = x.rep; if (x.item) o.item = x.item; return o; }).concat(sls), disc: op0.disc || 0, tax: Number(op0.tax) > 0 ? 1 : 0, free: 0, note: op0.note || "" }
        : { pkey: SALE.mode === "file" ? SALE.pk : "", name: SALE.name || "فروش آزاد", owner: SALE.owner, phone: SALE.phone, date: isoNow(), items: sls, tax: tax ? 1 : 0, note: "فروش " + dept + (SALE.mode === "walk" ? " (حضوری)" : "") };
      var unlock = function (m) { sf.querySelectorAll("[data-hb-salego]").forEach(function (x) { x.disabled = false; }); stkErr(sf, m); };
      api({ a: "invSave", t: tokGet(), v: inv }).then(function (j) {
        if (!j.ok && op0 && j.err === "free") { unlock("فاکتور باز این پرونده رایگان است؛ «تسویه همین حالا» را بزنید."); return; }
        if (!j.ok) { unlock(errMsg(j.err)); return; }
        var made = { id: j.item.id, date: j.item.date, name: SALE.name || "", owner: SALE.owner, phone: SALE.phone, fno: SALE.pk ? fnoOfPk(SALE.pk) : "", dept: dept, items: sls.map(function (x) { var it = itemById(x.item) || {}; return { name: x.name, qty: x.qty, price: x.price, unit: it.unit || "" }; }), tax: 0, total: 0, terms: reg ? "ثبت در پرونده (تسویه با هزینهٔ سایر بخش‌ها)" : pm };
        var sub0 = sls.reduce(function (a2, x) { return a2 + Math.round(x.qty * x.price); }, 0), tx0 = op0 ? 0 : (tax ? Math.round(sub0 * 0.1) : 0); made.tax = tx0; made.total = sub0 + tx0;
        var fin = function (msg) { toast(msg, 4500); SALE.last = made; SALE.pk = ""; SALE.name = ""; SALE.owner = ""; SALE.phone = ""; SALE.open = null; STK = null; stkLoad(true).then(function () { saleEnter(); }); };
        if (reg) { fin("✅ در پرونده ثبت شد" + (op0 ? " · جمع فاکتور پرونده " + money(j.item.total) : " · برای تسویه به صندوق برود")); return; }
        if (!can("inv_pay")) { fin("✅ فروش ثبت شد و برای دریافت وجه به صندوق رفت"); return; }
        api({ a: "invPay", t: tokGet(), id: j.item.id, amount: j.item.total, method: pm }).then(function (k) { made.total = j.item.total; made.tax = Number(j.item.tax) || 0; fin(k && k.ok ? "✅ فروش ثبت و " + money(j.item.total) + " دریافت شد" : "✅ فروش ثبت شد؛ دریافت وجه ثبت نشد، از «صندوق کل» دریافت کنید"); });
      }); return;
    }
    if (t.closest("[data-hb-saleprint]")) { if (SALE.last) salePrint(SALE.last); return; }
    if (t.closest("[data-hb-bcgen]")) { var bf = t.closest("[data-hb-stform]"), bi = bf && bf.querySelector('[data-sf="barcode"]'); if (bi && !bi.value.trim()) bi.value = stkNextBarcode(); return; }
    if (t.closest("[data-hb-stsave],[data-hb-stsave2]")) {
      var nxt = !!t.closest("[data-hb-stsave2]"); f = t.closest("[data-hb-stform]"); var kind = f.getAttribute("data-kind"), v = { id: f.getAttribute("data-hb-stform"), kind: kind, name: g("name"), unit: g("unit"), cat: g("cat"), min: faDigits2(g("min") || ""), expDays: faDigits2(g("expDays") || ""), note: g("note") };
      if (kind === "equip") { v.brand = g("brand"); v.serial = g("serial"); v.loc = g("loc"); v.status = g("status"); v.price = faDigits2(g("price") || "").replace(/[^0-9]/g, ""); v.buyDate = stkJd.buyDate ? stkJd.buyDate.get() : ""; v.warranty = stkJd.warranty ? stkJd.warranty.get() : ""; }
      var ac = g("active"); if (ac !== undefined) v.active = ac;
      if (kind !== "equip") {
        var bc = faDigits2(g("barcode") || "").replace(/\s+/g, ""), dupb = bc && STK.items.filter(function (i) { return i.id !== v.id && i.x && String(i.x.barcode || "") === bc; })[0];
        if (dupb) { stkErr(f, "این بارکد برای «" + dupb.name + "» ثبت شده است."); return; } if (!bc) bc = stkNextBarcode();
        var mkv = g("maker") === "__new" ? (g("makernew") || "") : g("maker"); if (v.cat === "__new") v.cat = g("catnew") || "";
        v.x = Object.assign({ needExp: !!g("needexp"), barcode: bc, maker: mkv || null, buyPrice: Number(faDigits2(g("buyPrice") || "").replace(/[^0-9]/g, "")) || null }, kind === "drug" ? { auto: !!g("auto"), sell: Number(faDigits2(g("sell") || "").replace(/[^0-9]/g, "")) || null, margin: (function () { var pv = g("pct") === "__c" ? Number(faDigits2(g("pctc") || "").replace(",", ".")) : Number(g("pct")); var bpv = Number(faDigits2(g("buyPrice") || "").replace(/[^0-9]/g, "")) || 0, slv = Number(faDigits2(g("sell") || "").replace(/[^0-9]/g, "")) || 0; if (isNaN(pv) || (bpv && slv && Math.abs(slv - Math.round(bpv * (1 + pv / 100))) > 1)) return null; return pv; })() } : {});
      }
      if (kind === "drug" && f.getAttribute("data-shop") === "1") { v.x.shop = true; v.x.auto = false; }
      if (!v.name) { stkErr(f, "نام را بنویسید."); return; } lock();
      api({ a: "itemSave", t: tokGet(), v: v }).then(done("ذخیره شد.", function (jr) { var iid = v.id || ((jr && jr.items || []).filter(function (i) { return i.kind === kind && i.name === v.name; })[0] || {}).id; stkLinkSave(iid, f, function () { if (nxt) { stkItemForm(null, kind); toast("✅ «" + v.name + "» ذخیره شد · کالای بعدی را وارد کنید", 3500); } else if (v.id) stkItem(v.id); else stkRender(); }); })); return;
    }
    if (t.closest("[data-hb-stusesave]")) {
      f = t.closest("[data-hb-stuseform]"); var u = { item: g("item"), lot: g("lot"), qty: faDigits2(g("qty")), type: g("type"), pname: g("pname"), note: g("note") };
      if (!u.item) { stkErr(f, "قلم را انتخاب کنید."); return; } if (!(Number(u.qty) > 0)) { stkErr(f, "مقدار را درست بنویسید."); return; } lock();
      api({ a: "stkUse", t: tokGet(), v: u }).then(done("مصرف ثبت شد.", function () { stkItem(u.item); })); return;
    }
    if (t.closest("[data-hb-stadjsave]")) {
      f = t.closest("[data-hb-stadjform]"); var iid2 = f.getAttribute("data-hb-stadjform"), it0 = stkBox()._item, calls = [];
      [].forEach.call(f.querySelectorAll("[data-adjlot]"), function (inp) { var lid = inp.getAttribute("data-adjlot"), nv = Number(faDigits2(inp.value)), old = (it0.lots.filter(function (l) { return l.id === lid; })[0] || {}).qty; if (!isNaN(nv) && nv !== old) calls.push({ item: iid2, lotId: lid, newQty: nv, note: g("note") || "اصلاح موجودی" }); });
      var nq = Number(faDigits2(g("qty") || "")); if (nq > 0) calls.push({ item: iid2, lot: g("lot"), exp: expGet(f), qty: nq, note: g("note") || "موجودی اولیه" });
      if (!calls.length) { stkErr(f, "تغییری وارد نشده است."); return; } lock();
      calls.reduce(function (p, c) { return p.then(function (j) { if (j && !j.ok) return j; return api({ a: "stkAdj", t: tokGet(), v: c }); }); }, Promise.resolve(null)).then(done("موجودی اصلاح شد.", function () { stkItem(iid2); })); return;
    }
    if (t.closest("[data-hb-eqsave]")) {
      f = t.closest("[data-hb-eqform]"); var ev = { item: f.getAttribute("data-hb-eqform"), date: stkJd.date.get(), desc: g("desc"), cost: faDigits2(g("cost") || "").replace(/[^0-9]/g, ""), status: g("status") };
      if (!ev.desc) { stkErr(f, "شرح را بنویسید."); return; } lock();
      api({ a: "eqLogSave", t: tokGet(), v: ev }).then(done("ثبت شد.", function () { stkLoad(true).then(function () { stkItem(ev.item); }); })); return;
    }
    if (t.closest("[data-hb-buysave]")) {
      f = t.closest("[data-hb-buyform]"); var ls = buyLines(f), bv = { date: stkJd.date.get(), supplier: g("supplier"), invNo: g("invNo"), note: g("note"), lines: ls, x: { sphone: g("sphone") || null } };
      if (!ls.length) { stkErr(f, "حداقل یک قلم انتخاب کنید."); return; } if (ls.some(function (x) { return !(x.qty > 0); })) { stkErr(f, "تعداد همهٔ اقلام را بنویسید."); return; } if (ls.some(function (x) { return !(x.cost > 0); })) { stkErr(f, "قیمت خرید همهٔ اقلام را بنویسید."); return; } var nx = ls.filter(function (x) { return x.need && !x.exp; })[0]; if (nx) { stkErr(f, "تاریخ انقضا را برای «" + ((STK.items.filter(function (i) { return i.id === nx.item; })[0] || {}).name || "کالا") + "» انتخاب کنید."); return; }
      var vt0 = numIn((f.querySelector('[data-sf="vtot"]') || {}).value), my0 = ls.reduce(function (s0, x) { return s0 + Math.round(x.qty * x.cost); }, 0); if (vt0 && vt0 !== my0) bv.note = (bv.note ? bv.note + " · " : "") + "جمع فاکتور فروشنده " + grp3(vt0) + " (اختلاف " + grp3(Math.abs(vt0 - my0)) + ")"; lock();
      api({ a: "buySave", t: tokGet(), v: bv }).then(done("", function (j) { toast(j.item.status === "ok" ? "✅ فاکتور ثبت و به موجودی اضافه شد." : "✅ فاکتور ثبت شد؛ بعد از تأیید مدیر به موجودی اضافه می‌شود."); STK = null; stkLoad(true).then(buyEnter); })); return;
    }
    if ((b = t.closest("[data-hb-buyok]")) || (b = t.closest("[data-hb-buyno]"))) {
      var okk = b.hasAttribute("data-hb-buyok"), bid = b.getAttribute(okk ? "data-hb-buyok" : "data-hb-buyno");
      hbAsk(okk ? "این فاکتور تأیید و اقلامش به موجودی اضافه شود؟" : "این فاکتور رد شود؟ (به موجودی اضافه نمی‌شود)", okk ? "تأیید" : "رد فاکتور", function () { api({ a: "buySet", t: tokGet(), id: bid, ok: okk ? 1 : 0 }).then(function (j) { if (!j.ok) { toast("⚠️ " + errMsg(j.err)); return; } toast(okk ? "✅ تأیید شد و به موجودی اضافه شد." : "فاکتور رد شد."); stkLoad(true).then(buyEnter); }); });
    }
  });
  // ---- مواد مصرفی هر خدمت (کسر خودکار از انبار با صدور فاکتور) ----
  function svStkLine(l) { var ad = STK.items.filter(function (i) { return i.kind === "drug" && !isShopIt(i) && i.active && i.x && i.x.auto; }).sort(function (a, b) { return a.name < b.name ? -1 : 1; }); return '<div class="hb-byl1 hb-svsl"><select data-svs="item"><option value="">— قلم —</option>' + (ad.length ? '<optgroup label="💊 داروهای خودکار (واکسن…)">' + ad.map(function (i) { return '<option value="' + esc(i.id) + '"' + (l && i.id === l.item ? " selected" : "") + ">" + esc(i.name) + "</option>"; }).join("") + "</optgroup>" : "") + (STK.items.some(function (i) { return i.kind === "cons" && i.active; }) ? '<optgroup label="📦 انبار">' + stkOpts("cons", l && l.item) + "</optgroup>" : "") + '</select><input type="text" inputmode="decimal" dir="ltr" data-svs="qty" value="' + (l ? l.qty : 1) + '" aria-label="مقدار"><button type="button" class="hb-qb" data-hb-svsdel aria-label="حذف">✕</button></div>'; }
  function svStkOpen(i) {
    var x = svcEdit[i]; if (!x || !x.id) return;
    stkLoad().then(function (j) {
      if (!j.ok) { toast("⚠️ " + errMsg(j.err)); return; }
      var m = document.createElement("div"); m.className = "hb-bnm hb-usm"; m.setAttribute("data-hb-svsm", x.id);
      var has = STK.items.some(function (it) { return (it.kind === "cons" || (it.kind === "drug" && it.x && it.x.auto)) && it.active; }), cur = x.stock || [];
      m.innerHTML = '<div class="hb-usbox"><div class="hb-ush"><b>📦 مواد مصرفی «' + esc(x.name) + '»</b><button type="button" class="hb-mx" data-hb-svsx aria-label="بستن">✕</button></div><div class="hb-usf">' + (has ? '<small class="hb-mut">با هر بار ثبت این خدمت در فاکتور بیمار، این مقدارها (ضرب در تعداد خدمت) خودکار از موجودی کم می‌شود. ویرایش فاکتور فقط تفاوت را اعمال می‌کند و ابطال فاکتور برمی‌گرداند.</small><div data-hb-svslines>' + (cur.length ? cur.map(svStkLine).join("") : svStkLine(null)) + '</div><button type="button" class="btn ghost small" data-hb-svsadd>＋ قلم دیگر</button><p class="hb-err" data-hb-sterr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-svssave>ذخیره</button></div>' : '<p class="hb-qmsg">اول اقلام انبار، یا داروی «خودکار با خدمات» (مثل واکسن) را تعریف کنید.</p>') + "</div></div>";
      document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen");
    });
  }
  function svStkClose() { var m = document.querySelector("[data-hb-svsm]"); if (m) m.remove(); document.documentElement.classList.remove("hb-mnuopen"); }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-svstk]"))) { svStkOpen(+b.getAttribute("data-hb-svstk")); return; }
    var m = t.closest("[data-hb-svsm]"); if (!m) return;
    if (t.closest("[data-hb-svsx]") || t === m) { svStkClose(); return; }
    if (t.closest("[data-hb-svsadd]")) { m.querySelector("[data-hb-svslines]").insertAdjacentHTML("beforeend", svStkLine(null)); return; }
    if ((b = t.closest("[data-hb-svsdel]"))) { var ln = b.closest(".hb-svsl"); if (ln.parentNode.children.length > 1) ln.remove(); else ln.querySelector("select").value = ""; return; }
    if ((b = t.closest("[data-hb-svssave]"))) {
      var id = m.getAttribute("data-hb-svsm"), l = []; [].forEach.call(m.querySelectorAll(".hb-svsl"), function (r) { var it = r.querySelector('[data-svs="item"]').value, qv = Number(faDigits2(r.querySelector('[data-svs="qty"]').value)); if (it && qv > 0) l.push({ item: it, qty: qv }); });
      b.disabled = true;
      api({ a: "svcStock", t: tokGet(), id: id, stock: l }).then(function (j) { if (!j.ok) { b.disabled = false; var er = m.querySelector("[data-hb-sterr]"); er.textContent = errMsg(j.err); er.hidden = false; return; } svcEdit.forEach(function (x) { if (x.id === id) x.stock = j.stock; }); svStkClose(); toast("✅ مواد مصرفی ذخیره شد."); var bt = document.querySelector('[data-hb-svstkid="' + id + '"]'); if (bt) bt.textContent = "📦 مواد مصرفی (" + toolFa(j.stock.length) + ")"; });
    }
  });
  // ---- لینک نتیجه برای صاحب پت + پیوست‌ها ----
  function shareBox(url, title, msg) {
    var m = document.createElement("div"); m.className = "hb-bnm hb-usm"; m.setAttribute("data-hb-shm", "");
    m.innerHTML = '<div class="hb-usbox"><div class="hb-ush"><b>🔗 ' + esc(title) + '</b><button type="button" class="hb-mx" data-hb-shx aria-label="بستن">✕</button></div><div class="hb-usf"><small class="hb-mut">این لینک را برای صاحب پت بفرستید؛ بدون رمز، فقط همین نتیجه را می‌بیند.</small><textarea rows="4" readonly data-hb-shmsg>' + esc(msg || url) + '</textarea><input type="text" dir="ltr" readonly data-hb-shurl value="' + esc(url) + '" hidden><div class="hb-askb"><button type="button" class="btn primary" data-hb-shcopy>📋 کپی متن و لینک</button>' + (navigator.share ? '<button type="button" class="btn ghost" data-hb-shgo>📤 ارسال…</button>' : "") + '<a class="btn ghost" target="_blank" rel="noopener" href="' + esc(url) + '">👁 دیدن</a></div></div></div>';
    document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen");
  }
  function shareClose() { var m = document.querySelector("[data-hb-shm]"); if (m) m.remove(); document.documentElement.classList.remove("hb-mnuopen"); }
  function refExtraHtml(r) {
    if (r.status === "open") return "";
    return '<div class="hb-ptform hb-refx"><h4 class="hb-ptsec">📎 پیوست‌ها (تصویر، PDF)</h4><div class="hb-rfiles" data-hb-rffiles="' + esc(r.id) + '"><p class="hb-mut">…</p></div><label class="btn ghost small hb-upl">＋ افزودن تصویر یا PDF<input type="file" accept="image/*,application/pdf" multiple data-hb-rfup="' + esc(r.id) + '" hidden></label><p class="hb-mut" data-hb-rfupst hidden></p>'
      + (!r.dept || !deptLinkOK(r.dept) || !can("msg_send") ? "</div>" : '<h4 class="hb-ptsec">👤 برای صاحب پت</h4><div class="hb-btns hb-center"><button type="button" class="btn ghost small" data-hb-rfshare="' + esc(r.id) + '">🔗 لینک نتیجه</button>' + (r.phone ? '<button type="button" class="btn ghost small" data-hb-rfsms="' + esc(r.id) + '">📩 پیامک لینک به ' + esc(r.phone) + "</button>" : "") + "</div></div>");
  }
  var fileCache = {};
  function fileSrc(f) { if (fileCache[f.id]) return Promise.resolve(fileCache[f.id]); return api({ a: "fileGet", t: tokGet(), id: f.id }).then(function (j) { if (!j.ok) return ""; var u = "data:" + j.mime + ";base64," + j.data; fileCache[f.id] = u; return u; }); }
  function filesLoad(refId, ro) {
    var el = document.querySelector('[data-hb-rffiles="' + refId + '"]'); if (!el) return;
    api({ a: "fileList", t: tokGet(), ref: refId }).then(function (j) {
      if (!j.ok) { el.innerHTML = ro ? "" : '<p class="hb-mut">' + (j.err === "auth" ? "—" : "پیوست‌ها بعد از نصب اسکریپت v41 فعال می‌شود.") + "</p>"; return; }
      if (ro && !j.items.length) { el.innerHTML = ""; return; }
      el.innerHTML = j.items.length ? j.items.map(function (f) { return '<div class="hb-rfile" data-hb-fid="' + esc(f.id) + '">' + (/^image/.test(f.mime) ? '<img alt="" data-hb-fimg="' + esc(f.id) + '">' : '<span class="hb-fpdf">📄</span>') + '<small>' + esc(f.name) + '</small>' + (ro ? "" : '<button type="button" class="hb-qb" data-hb-fdel="' + esc(f.id) + '" aria-label="حذف">✕</button>') + '</div>'; }).join("") : '<p class="hb-mut">پیوستی نیست.</p>';
      j.items.forEach(function (f) { if (/^image/.test(f.mime)) fileSrc(f).then(function (u) { var im = el.querySelector('[data-hb-fimg="' + f.id + '"]'); if (im && u) im.src = u; }); });
      el._files = j.items;
    });
  }
  function imgShrink(file) {   // تصویر بزرگ ← حداکثر ۱۶۰۰ پیکسل JPEG
    return new Promise(function (res) {
      var rd = new FileReader(); rd.onload = function () {
        var im = new Image(); im.onload = function () { var k = Math.min(1, 1600 / Math.max(im.width, im.height)); if (k === 1 && file.size < 1500000) return res({ mime: file.type, data: String(rd.result) }); var c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res({ mime: "image/jpeg", data: c.toDataURL("image/jpeg", 0.85) }); };
        im.onerror = function () { res({ mime: file.type, data: String(rd.result) }); }; im.src = String(rd.result);
      }; rd.readAsDataURL(file);
    });
  }
  function fileAsData(file) { return /^image\//.test(file.type) && file.type !== "image/gif" ? imgShrink(file) : new Promise(function (res) { var rd = new FileReader(); rd.onload = function () { res({ mime: file.type, data: String(rd.result) }); }; rd.readAsDataURL(file); }); }
  document.addEventListener("change", function (e) {
    var t = e.target; if (!t.matches || !t.matches("[data-hb-rfup]")) return; var id = t.getAttribute("data-hb-rfup"), files = [].slice.call(t.files || []), st = document.querySelector("[data-hb-rfupst]"); if (!files.length) return;
    var bad = files.filter(function (f) { return !/^(image\/|application\/pdf$)/.test(f.type) || (f.type === "application/pdf" && f.size > 7000000); }); if (bad.length) { toast("⚠️ فقط تصویر یا PDF تا ۷ مگابایت."); files = files.filter(function (f) { return bad.indexOf(f) < 0; }); }
    var n = 0; if (st) { st.hidden = false; st.textContent = "در حال بارگذاری " + toolFa(files.length) + " فایل…"; }
    files.reduce(function (p, f) { return p.then(function () { return fileAsData(f).then(function (d) { return api({ a: "fileUp", t: tokGet(), ref: id, name: f.name, mime: d.mime, data: d.data }); }).then(function (j) { if (j.ok) n++; else toast("⚠️ " + f.name + ": " + (j.err === "big" ? "حجم زیاد است." : j.err === "type" ? "نوع فایل مجاز نیست." : errMsg(j.err))); }); }); }, Promise.resolve()).then(function () { t.value = ""; if (st) st.hidden = true; if (n) toast("✅ " + toolFa(n) + " فایل پیوست شد."); filesLoad(id); });
  });
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    var sm = t.closest("[data-hb-shm]");
    if (sm) {
      if (t.closest("[data-hb-shx]") || t === sm) { shareClose(); return; }
      var inp = sm.querySelector("[data-hb-shmsg]") || sm.querySelector("[data-hb-shurl]");
      if (t.closest("[data-hb-shcopy]")) { var ok = function () { toast("✅ لینک کپی شد."); }; try { if (navigator.clipboard) navigator.clipboard.writeText(inp.value).then(ok, function () { inp.select(); document.execCommand("copy"); ok(); }); else { inp.focus(); inp.select(); inp.setSelectionRange(0, 999); document.execCommand("copy"); ok(); } } catch (x) { inp.select(); } return; }
      if (t.closest("[data-hb-shgo]")) { try { navigator.share({ text: inp.value }); } catch (x) {} return; }
      return;
    }
    if ((b = t.closest("[data-hb-rfshare]")) || (b = t.closest("[data-hb-ptshare]"))) {
      var rq0 = b.getAttribute("data-hb-rfshare"), rx0 = rq0 ? refItems.concat(ptRefItems).filter(function (x) { return x.id === rq0; })[0] : null; if (rx0 && !deptLinkOK(rx0.dept)) { toast("⚠️ لینک فقط برای جواب آزمایش و تصویربرداری است."); return; }
      var pk = b.getAttribute("data-hb-ptshare"), body = pk ? { a: "refShare", t: tokGet(), pkey: pk } : { a: "refShare", t: tokGet(), id: b.getAttribute("data-hb-rfshare") };
      var rid9 = b.getAttribute("data-hb-rfshare"), rr = pk ? null : (refItems.concat(ptRefItems).filter(function (x) { return x.id === rid9; })[0] || null), g8 = pk ? ptGroup(pk) : [], nm = rr ? rr.name : (g8[0] || {}).name || "", fn = rr ? rr.fno : (ptEff(g8) || {}).fno || (g8[0] || {}).fno || "";
      api(body).then(function (j) { if (!j.ok) { toast("⚠️ " + (j.err === "notpara" ? "لینک صاحب پت فقط برای جواب آزمایش و تصویربرداری است." : errMsg(j.err))); return; }
        var kind = j.kind || "آزمایش و تصویربرداری", msg = (pk ? "جواب‌های " + kind + " " : "جواب " + kind + " ") + (nm || "") + (fn ? " به شمارهٔ پروندهٔ " + toolFa(fn) : "") + " آماده است.\nجهت مشاهده 👇\n" + j.url;
        shareBox(j.url, pk ? "لینک همهٔ جواب‌ها" : "لینک جواب", msg); }); return;
    }
    if ((b = t.closest("[data-hb-rfsms]"))) { var rid = b.getAttribute("data-hb-rfsms"), rx1 = refItems.concat(ptRefItems).filter(function (x) { return x.id === rid; })[0]; if (rx1 && !deptLinkOK(rx1.dept)) { toast("⚠️ پیامک لینک فقط برای جواب آزمایش و تصویربرداری است."); return; } hbAsk("لینک نتیجه با پیامک برای صاحب پت فرستاده شود؟", "ارسال پیامک", function () { b.disabled = true; api({ a: "refSms", t: tokGet(), id: rid }).then(function (j) { b.disabled = false; if (j.err === "done") { hbAsk("این پیامک قبلاً فرستاده شده است. دوباره فرستاده شود؟", "ارسال دوباره", function () { api({ a: "refSms", t: tokGet(), id: rid, force: 1 }).then(function (k) { toast(k.ok ? "📩 پیامک فرستاده شد." : "⚠️ ارسال نشد."); }); }); return; } toast(j.ok ? "📩 پیامک فرستاده شد." : j.err === "off" ? "⚠️ پیام‌های این صاحب پت خاموش است." : j.err === "rate" ? "⚠️ این پیامک چند دقیقه پیش فرستاده شده است." : j.err === "bad_phone" ? "⚠️ شمارهٔ موبایل معتبر نیست." : j.err === "sms_off" ? "⚠️ پنل پیامک تنظیم نشده است." : "⚠️ ارسال نشد."); }); }); return; }
    if ((b = t.closest("[data-hb-fimg]"))) { var src = b.src; if (src) { var w = window.open(); if (w) w.document.write('<img src="' + src + '" style="max-width:100%">'); } return; }
    if ((b = t.closest(".hb-fpdf"))) { var fid = b.closest("[data-hb-fid]").getAttribute("data-hb-fid"); fileSrc({ id: fid }).then(function (u) { if (!u) return; try { var bin = atob(u.split(",")[1]), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i); window.open(URL.createObjectURL(new Blob([arr], { type: "application/pdf" }))); } catch (x) {} }); return; }
    if ((b = t.closest("[data-hb-fdel]"))) { var did = b.getAttribute("data-hb-fdel"), box = b.closest("[data-hb-rffiles]"); hbAsk("این پیوست حذف شود؟", "حذف", function () { api({ a: "fileDel", t: tokGet(), id: did }).then(function (j) { if (!j.ok) { toast("⚠️ " + (j.err === "auth" ? "فقط ثبت‌کننده یا مدیر حذف می‌کند." : errMsg(j.err))); return; } filesLoad(box.getAttribute("data-hb-rffiles")); }); }); }
  });
  // ---- پیام‌ها: هر پیام سه حالت دارد (دستی / خودکار / خاموش) ----
  var MSGSRC = { file: "پرونده تازه", appt: "نوبت", repeat: "تاریخ تکرار (واکسن، ضدانگل)", result: "جواب آماده", follow: "تاریخ پیگیری", debt: "بدهی پرداخت‌نشده", visit: "بعد از ویزیت", birthday: "تولد پت" };
  var MSGMODE = [["manual", "دستی"], ["auto", "خودکار"], ["off", "خاموش"]];
  var msgDue = [], msgFileData = null;
  function msgErr(j) { return j.err === "done" ? "این پیام قبلاً فرستاده شده است." : j.err === "off" ? "پیام‌های این مورد خاموش است." : j.err === "bad_phone" ? "شمارهٔ موبایل معتبر نیست." : j.err === "sms_off" ? "پنل پیامک تنظیم نشده است." : j.err === "notfound" ? "موردی برای ارسال پیدا نشد." : j.err === "auth" ? "اجازهٔ ارسال ندارید." : (j.msg || "ارسال نشد."); }
  function msgSendNow(type, ref, after) {
    api({ a: "msgSend", t: tokGet(), type: type, ref: ref }).then(function (j) {
      if (j.err === "done") { hbAsk("این پیام قبلاً فرستاده شده است. دوباره فرستاده شود؟", "ارسال دوباره", function () { api({ a: "msgSend", t: tokGet(), type: type, ref: ref, force: 1 }).then(function (k) { toast(k.ok ? "📩 پیام فرستاده شد." : "⚠️ " + msgErr(k)); if (after) after(k); }); }); return; }
      toast(j.ok ? "📩 پیام فرستاده شد." : "⚠️ " + msgErr(j)); if (after) after(j);
    });
  }
  // --- تب «پیام‌ها» در پروندهٔ هر بیمار ---
  function msgTabOK() { return srvOn() && (can("msg_send") || can("msg_cfg")); }
  function msgFileLoad(pk) {
    var el = q("[data-hb-msgfile]"); if (!el) return; el.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    api({ a: "msgFile", t: tokGet(), pkey: pk }).then(function (j) { if (ptCur !== pk && MCPK !== pk) return; msgFileData = j; msgFileRender(); });
  }
  function msgLast(l) { if (!l) return "هنوز نرفته"; var d = String(l.time).slice(0, 10); return (l.ok ? "✅ " : "❌ ") + (/^\d{4}-\d\d-\d\d$/.test(d) ? jLabel(d) : ""); }
  function msgFileRender() {
    var el = q("[data-hb-msgfile]"), j = msgFileData; if (!el || !j) return;
    if (!j.ok) { el.innerHTML = '<p class="hb-qmsg">' + esc(j.err === "auth" ? "دسترسی ندارید." : "برای تنظیم پیام‌ها اسکریپت v45 لازم است.") + "</p>"; return; }
    var cfg = j.canCfg, allOff = j.all === "off", send = can("msg_send");
    el.innerHTML = '<div class="hb-ptform hb-msgf"><h4 class="hb-ptsec">📩 تنظیمات پیام‌های این صاحب پت</h4>'
      + (cfg ? '<div class="hb-msgall"><span>همهٔ پیام‌ها</span><div class="seg"><button type="button" class="btn small ' + (allOff ? "ghost" : "primary") + '" data-hb-msgall="on">روشن</button><button type="button" class="btn small ' + (allOff ? "primary" : "ghost") + '" data-hb-msgall="off">خاموش</button></div></div>' : (allOff ? '<p class="hb-err">پیام‌های این صاحب پت خاموش است.</p>' : ""))
      + (send && !allOff ? '<div class="hb-msgpick"><b>📤 ارسال یک پیام به انتخاب خودم</b><select data-hb-msgsel>' + j.types.filter(function (t) { return t.on; }).map(function (t) { var rf = t.next ? t.next.ref : (t.id === "reg" ? j.pkey : ""); return '<option value="' + esc(t.id + "|" + rf) + '"' + (rf ? "" : " disabled") + ">" + esc(t.name) + (rf ? "" : " (برای این پرونده موردی نیست)") + "</option>"; }).join("") + '<option value="free|">✍️ پیام دلخواه (خودم می‌نویسم)</option></select><button type="button" class="btn small primary" data-hb-msgpickgo>📩 ارسال</button></div>' : "")
      + j.types.filter(function (t) { return t.on; }).map(function (t) {
        var nx = t.next ? "ارسال بعدی: " + jLabel(t.next.sendDate) : "";
        return '<div class="hb-msgr' + (allOff ? " off" : "") + '"><div class="hb-msgn"><b>' + esc(t.name) + "</b><small>آخرین ارسال: " + esc(msgLast(t.last)) + (nx ? " · " + esc(nx) : "") + "</small></div>"
          + '<div class="seg hb-msgm">' + MSGMODE.map(function (m) { return '<button type="button" class="btn small ' + (t.mode === m[0] ? "primary" : "ghost") + '" data-hb-msgm="' + esc(t.id) + "|" + m[0] + '"' + (cfg ? "" : " disabled") + ">" + m[1] + "</button>"; }).join("") + "</div>"
          + '<div class="hb-msga">' + (t.file && cfg ? '<button type="button" class="hb-msgrs" data-hb-msgrs="' + esc(t.id) + '">↺ برگشت به پیش‌فرض (' + esc((MSGMODE.filter(function (m) { return m[0] === t.def; })[0] || ["", ""])[1]) + ")</button>" : (t.file ? "" : '<small class="hb-mut">پیش‌فرض کلی</small>'))
          + (send && t.next && t.mode !== "off" && !allOff ? '<button type="button" class="btn small ghost" data-hb-msgnow="' + esc(t.id) + "|" + esc(t.next.ref) + '">📩 ارسال الان</button>' : "") + (send && t.id === "reg" && t.last && !t.next && t.mode !== "off" && !allOff ? '<button type="button" class="btn small ghost" data-hb-msgre="reg|' + esc(j.pkey) + '">🔁 ارسال دوباره</button>' : "") + "</div></div>";
      }).join("")
      + (send && !allOff ? '<div class="hb-msgfree"><textarea rows="3" maxlength="300" data-hb-msgftx placeholder="پیام دلخواه برای صاحب پت (اگر پنل پیامک اجازه بدهد)"></textarea><button type="button" class="btn small ghost" data-hb-msgfree>📩 ارسال پیام دلخواه</button></div>' : "") + "</div>";
  }
  // --- صفحهٔ «📩 پیام‌ها»: آمادهٔ ارسال امروز + تنظیمات کلی ---
  function msgBox() { return q("[data-hb-msgbox]"); }
  function mcPane() { return q("[data-hb-mcpane]"); }
  function msgDueEnter() {
    var bx = mcPane(); if (!bx) return; bx.innerHTML = '<div class="hb-ptform"><p class="hb-qmsg">در حال بارگذاری…</p></div>';
    api({ a: "msgDueList", t: tokGet() }).then(function (j) {
      bx = mcPane(); if (!bx) return; if (!j.ok) { bx.innerHTML = '<div class="hb-ptform"><p class="hb-qmsg">' + esc(j.err === "auth" ? "دسترسی ندارید." : "برای پیام‌ها اسکریپت v45 لازم است.") + "</p></div>"; return; }
      msgDue = j.items || []; var by = {}; msgDue.forEach(function (x) { (by[x.typeName] = by[x.typeName] || []).push(x); });
      bx.innerHTML = '<div class="hb-ptform"><h4 class="hb-ptsec">پیام‌های آمادهٔ ارسال</h4>' + (can("msg_cfg") ? '<div class="hb-btns hb-center"><button type="button" class="btn small ghost" data-hb-msgcfg>⚙️ تنظیم پیام‌ها (دستی، خودکار، خاموش)</button></div>' : "")
        + (msgDue.length ? Object.keys(by).map(function (k) { return '<h4 class="hb-ptsec">' + esc(k) + " (" + toolFa(by[k].length) + ')</h4>' + by[k].map(function (x, i) { return '<div class="hb-msgd" data-hb-msgdi="' + esc(x.type + "|" + x.ref) + '"><div><b>' + esc(x.name) + "</b>" + (x.fno ? " · پروندهٔ " + esc(x.fno) : "") + '<small class="hb-mut"> · ' + esc(jLabel(x.eventDate)) + '</small><div class="hb-msgt">' + esc(x.text) + '</div></div><button type="button" class="btn small primary" data-hb-msgsend="' + esc(x.type + "|" + x.ref) + '">📩 ارسال</button></div>'; }).join(""); }).join("") : '<p class="hb-qmsg">پیامی برای ارسال دستی آماده نیست. 👌</p>') + "</div>";
    });
  }
  // ---- مرکز پیام: جستجو و ارسال / مراجعین احتمالی / آمادهٔ ارسال ----
  var MCTAB = "find", MCPK = "", MCQ = "", MCT = 0, MCSEQ = 0, MCNM = "";
  document.addEventListener("input", function (e) { var i = e.target; if (!i || !i.hasAttribute || !i.hasAttribute("data-hb-mcq")) return; MCQ = i.value; MCPK = ""; MCNM = ""; var cd = q("[data-hb-mccard]"); if (cd) cd.innerHTML = ""; clearTimeout(MCT); MCT = setTimeout(mcRun, 350); });
  var MCCK = "dm_hb_called";
  function mcCalled() { try { var m = JSON.parse(localStorage.getItem(MCCK) || "{}") || {}, t = isoNow(); Object.keys(m).forEach(function (k) { if (m[k] !== t) delete m[k]; }); return m; } catch (e) { return {}; } }
  function mcCallMark(k, on) { var m = mcCalled(); if (on) m[k] = isoNow(); else delete m[k]; try { localStorage.setItem(MCCK, JSON.stringify(m)); } catch (e) {} }
  function msgsEnter() {
    var bx = msgBox(); if (!bx) return;
    var tabs = [["find", "🔎 جستجو و ارسال"], ["likely", "📞 مراجعین احتمالی"], ["due", "📩 آمادهٔ ارسال"]];
    bx.innerHTML = '<div class="hb-ptform hb-mcw"><h3 class="hb-pth hb-ctr">مرکز پیام</h3><div class="hb-ftabs three">' + tabs.map(function (t) { return '<button type="button" class="btn ' + (MCTAB === t[0] ? "primary" : "ghost") + '" data-hb-mctab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + '</div><div data-hb-mcpane></div></div>';
    if (MCTAB === "due") msgDueEnter(); else if (MCTAB === "likely") mcLikely(); else mcFind();
  }
  function mcFind() {
    var pn = mcPane(); if (!pn) return;
    pn.innerHTML = '<div class="hb-mcsr"><input type="search" class="hb-mcq" data-hb-mcq placeholder="🔎 جستجو: نام بیمار، سرپرست یا تلفن" value="' + esc(MCQ) + '" autocomplete="off"></div><div data-hb-mcres></div><div data-hb-mccard></div>';
    if (MCPK) mcCard(MCPK); else if (MCQ) mcRun();
  }
  function mcRun() {
    var rs = q("[data-hb-mcres]"); if (!rs) return; var qq = MCQ.trim(), seq = ++MCSEQ;
    if (qq.length < 2) { rs.innerHTML = '<p class="hb-qmsg">حداقل دو حرف یا سه رقم بنویسید.</p>'; return; }
    rs.innerHTML = '<p class="hb-qmsg">در حال جستجو…</p>';
    api({ a: "lookup", t: tokGet(), q: /^[\d\s+-]+$/.test(qq) ? phN(qq) : qq }).then(function (j) {
      if (seq !== MCSEQ || !(rs = q("[data-hb-mcres]"))) return;
      var it = ((j && j.ok && j.items) || []).filter(function (x) { return x.pkey; });
      rs.innerHTML = it.length ? it.slice(0, 12).map(function (x) { return '<button type="button" class="hb-usr hb-mcit' + (MCPK === x.pkey ? " on" : "") + '" data-hb-mcpick="' + esc(x.pkey) + '"><span><b>' + esc(x.name || "—") + "</b>" + (x.owner ? " · " + esc(x.owner) : "") + "<small>" + (x.phone ? esc(x.phone) : "بدون تلفن") + (x.last ? " · آخرین مراجعه " + esc(fd(x.last)) : "") + "</small></span></button>"; }).join("") : '<p class="hb-qmsg">موردی پیدا نشد.</p>';
    });
  }
  function mcCard(pk) {
    MCPK = pk; var cd = q("[data-hb-mccard]"); if (!cd) return;
    cd.innerHTML = '<div class="hb-mcc2"><div class="hb-mcnm" data-hb-mcnm></div><div data-hb-msgfile></div></div>';
    var sel = q('[data-hb-mcpick="' + pk + '"]'); if (sel) MCNM = "<b>" + esc((sel.querySelector("b") || {}).textContent || "") + "</b><small>" + esc((sel.querySelector("small") || {}).textContent || "") + "</small>";
    var nmE = q("[data-hb-mcnm]"); if (nmE) nmE.innerHTML = MCNM;
    [].forEach.call(document.querySelectorAll("[data-hb-mcpick]"), function (e) { e.classList.toggle("on", e.getAttribute("data-hb-mcpick") === pk); });
    msgFileLoad(pk); cd.scrollIntoView({ block: "nearest" });
  }
  function mcLikely() {
    var pn = mcPane(); if (!pn) return; pn.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    var wantRep = can("rep_dr") || can("msg_send");
    Promise.all([api({ a: "apList", t: tokGet() }), wantRep ? api({ a: "repList", t: tokGet() }) : Promise.resolve(null)]).then(function (r) {
      if (!(pn = mcPane())) return; var aj = r[0] || {}, rj = r[1];
      if (!aj.ok) { pn.innerHTML = '<p class="hb-qmsg">' + esc(aj.err === "auth" ? "دسترسی ندارید." : "بارگذاری نشد. دوباره امتحان کنید.") + "</p>"; return; }
      var td = aj.today || isoNow(), tm = addDays(td, 1), t2 = addDays(td, 2), ago = addDays(td, -7), called = mcCalled(), rows = [], seen = {};
      (aj.items || []).forEach(function (x) { if ((x.status || "booked") !== "booked" || x.date < td || x.date > tm) return; rows.push({ id: "a" + x.id, when: x.date, kind: "نوبت", name: x.name, owner: x.owner, phone: x.phone, what: (x.time ? "ساعت " + x.time : "") + (x.reason ? (x.time ? " · " : "") + x.reason : "") }); });
      var repOk = !!(rj && rj.ok);
      if (repOk) (rj.items || []).forEach(function (x) { if (!x.date || x.date < ago || x.date > t2) return; rows.push({ id: "r" + x.id, when: x.date, kind: "واکسن / تکرار", name: x.name, owner: x.owner, phone: x.phone, what: x.service || "" }); });
      function grp(title, f) { var l = rows.filter(f); if (!l.length) return ""; return '<h4 class="hb-ptsec">' + title + " (" + toolFa(l.length) + ")</h4>" + l.map(function (x) { var ph = String(x.phone || "").replace(/[^\d+]/g, ""), dn = !!called[x.id]; return '<div class="hb-mcl' + (dn ? " done" : "") + '"><div class="hb-mcl1"><b>' + esc(x.name || "—") + "</b>" + (x.owner ? " · " + esc(x.owner) : "") + "<small>" + esc(x.kind) + (x.what ? " · " + esc(x.what) : "") + (x.when !== td && x.when !== tm ? " · " + esc(jLabel(x.when)) : "") + '</small></div><div class="hb-mcl2">' + (ph ? '<a class="btn small primary hb-mctel" href="tel:' + esc(ph) + '" dir="ltr">📞 ' + esc(x.phone) + "</a>" : '<span class="hb-mut">بدون تلفن</span>') + '<label class="hb-mcdn"><input type="checkbox" data-hb-mcdone="' + esc(x.id) + '"' + (dn ? " checked" : "") + "> تماس گرفتم</label></div></div>"; }).join(""); }
      rows.sort(function (x, y) { return (x.when + x.name) < (y.when + y.name) ? -1 : 1; });
      var html = grp("🔔 فردا (" + esc(jLabel(tm)) + ")", function (x) { return x.when === tm; }) + grp("📅 امروز", function (x) { return x.when === td; }) + grp("⏭ پس‌فردا", function (x) { return x.when === t2; }) + grp("⏪ عقب‌افتاده (تا ۷ روز)", function (x) { return x.when < td; });
      pn.innerHTML = '<small class="hb-mut">نوبت‌های امروز و فردا' + (repOk ? "، و واکسن/تکرارهای امروز تا پس‌فردا و عقب‌افتادهٔ هفتهٔ گذشته" : " (لیست واکسن/تکرار فقط برای کسی که «گزارش پزشک» دارد دیده می‌شود)") + ". روی شماره بزنید تا تماس بگیرید؛ بعد «تماس گرفتم» را تیک بزنید (فقط روی همین دستگاه و برای همین امروز می‌ماند).</small>" + (html || '<p class="hb-qmsg">موردی برای یادآوری نیست. 👌</p>');
    });
  }
  // --- تنظیمات کلی پیام‌ها (مدیر و دکتر ارشد) ---
  var MCFG = [];
  function msgCfgOpen() {
    api({ a: "msgCfgGet", t: tokGet() }).then(function (j) {
      if (!j.ok) { toast("⚠️ " + errMsg(j.err)); return; } MCFG = j.types || [];
      var m = document.createElement("div"); m.className = "hb-bnm hb-usm"; m.setAttribute("data-hb-mcm", "");
      m.innerHTML = '<div class="hb-usbox"><div class="hb-ush"><b>⚙️ تنظیم پیام‌ها</b><button type="button" class="hb-mx" data-hb-mcx aria-label="بستن">✕</button></div><div class="hb-usf" data-hb-mcbody></div></div>';
      document.body.appendChild(m); document.documentElement.classList.add("hb-mnuopen"); msgCfgRender();
    });
  }
  function msgCfgRender() {
    var b = document.querySelector("[data-hb-mcbody]"); if (!b) return;
    b.innerHTML = '<small class="hb-mut">حالت پیش‌فرض هر پیام برای همهٔ پرونده‌هاست؛ در هر پرونده جدا قابل تغییر است. «روز» نسبت به رویداد است (منفی = قبل از آن). متغیرهای متن: {name} {date} {time} {service} {fno} {link} {amount} {kind}. اگر پنل پیامک شما فقط قالب تأییدشده می‌پذیرد، «کد قالب» را بنویسید.</small>'
      + MCFG.map(function (t, i) {
        return '<div class="hb-mcc' + (t.on === false ? " off" : "") + '" data-i="' + i + '"><div class="hb-mc1"><input type="text" maxlength="40" data-mc="name" value="' + esc(t.name) + '"><label class="hb-usck"><input type="checkbox" data-mc="on"' + (t.on === false ? "" : " checked") + "> فعال</label></div>"
          + '<small class="hb-mut">رویداد: ' + esc(MSGSRC[t.src] || t.src) + (t.builtin ? "" : " · ساختهٔ شما") + "</small>"
          + '<div class="hb-mc2"><label>حالت پیش‌فرض<select data-mc="mode">' + MSGMODE.map(function (m2) { return '<option value="' + m2[0] + '"' + (t.mode === m2[0] ? " selected" : "") + ">" + m2[1] + "</option>"; }).join("") + '</select></label><label>روز نسبت به رویداد<input type="text" inputmode="numeric" dir="ltr" data-mc="offset" value="' + (t.offset || 0) + '"></label>' + (t.src === "repeat" && !t.builtin ? '<label>نوع تکرار<select data-mc="rt"><option value="">همه</option><option value="vax"' + (t.rt === "vax" ? " selected" : "") + '>واکسن</option><option value="par"' + (t.rt === "par" ? " selected" : "") + '>ضدانگل</option><option value="other"' + (t.rt === "other" ? " selected" : "") + ">سایر</option></select></label>" : "") + "</div>"
          + '<label>متن پیام<textarea rows="2" maxlength="400" data-mc="text" placeholder="خالی = متن پیش‌فرض سیستم">' + esc(t.text || "") + '</textarea></label><label>کد قالب پنل پیامک (اختیاری)<input type="text" dir="ltr" maxlength="40" data-mc="tplCode" value="' + esc(t.tplCode || "") + '"></label></div>';
      }).join("")
      + '<div class="hb-mcnew"><select data-mcsrc>' + Object.keys(MSGSRC).map(function (k) { return '<option value="' + k + '">' + esc(MSGSRC[k]) + "</option>"; }).join("") + '</select><button type="button" class="btn ghost small" data-hb-mcadd>＋ نوع پیام جدید</button></div>'
      + '<p class="hb-err" data-hb-mcerr hidden></p><div class="hb-askb"><button type="button" class="btn primary" data-hb-mcsave>ذخیره</button></div>';
  }
  function msgCfgRead() {
    [].forEach.call(document.querySelectorAll(".hb-mcc"), function (c) { var t = MCFG[+c.getAttribute("data-i")]; if (!t) return; var g = function (k) { var e = c.querySelector('[data-mc="' + k + '"]'); return e ? (e.type === "checkbox" ? e.checked : e.value) : undefined; }; t.name = String(g("name") || "").trim() || t.name; t.on = g("on"); t.mode = g("mode"); t.offset = Number(String(faDigits(String(g("offset") || "0").replace(/^-/, "")) || "0")) * (/^\s*-/.test(String(g("offset"))) ? -1 : 1); if (g("rt") !== undefined) t.rt = g("rt"); t.text = String(g("text") || "").trim(); t.tplCode = String(g("tplCode") || "").trim(); });
  }
  // --- سابقهٔ تغییرات (مدیر) ---
  var AUD_KIND = { pay: "دریافت وجه", disc: "تخفیف", "inv-void": "ابطال فاکتور", price: "تغییر قیمت", "stk-adj": "اصلاح موجودی", buy: "فاکتور خرید", user: "کاربر", role: "نقش", dept: "بخش", cfg: "تنظیمات", "tbl-del": "حذف ردیف جدول", "file-del": "حذف فایل", "pt-del": "حذف مراجعه", sms: "پیامک", msgfile: "تنظیم پیام پرونده", msgcfg: "تنظیم کلی پیام", meta: "فیلد اضافه" };
  function auditHtml(items, kind) {
    return '<div class="hb-usbtns"><button type="button" class="btn ghost small" data-hb-usback>→ برگشت</button></div><h4 class="hb-pth2">🧾 سابقهٔ تغییرات</h4><label>نوع<select data-hb-aukind><option value="">همه</option>' + Object.keys(AUD_KIND).map(function (k) { return '<option value="' + k + '"' + (kind === k ? " selected" : "") + ">" + AUD_KIND[k] + "</option>"; }).join("") + "</select></label>"
      + (items.length ? items.map(function (r) { return '<div class="hb-aud"><b>' + esc(AUD_KIND[r.kind] || r.kind) + '</b> · ' + esc(r.by || "—") + '<small class="hb-mut"> · ' + esc(/^\d{4}-\d\d-\d\d/.test(String(r.at)) ? jLabel(String(r.at).slice(0, 10)) : "") + " " + esc(toolFa(String(r.at).slice(11, 16))) + '</small><div>' + esc(r.detail || "") + (r.ref ? ' <small class="hb-mut" dir="ltr">' + esc(r.ref) + "</small>" : "") + "</div></div>"; }).join("") : '<p class="hb-qmsg">موردی ثبت نشده است.</p>');
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    // پرونده
    if ((b = t.closest("[data-hb-msgm]"))) { if (b.disabled || !msgFileData) return; var pm = b.getAttribute("data-hb-msgm").split("|"), ty = {}; ty[pm[0]] = pm[1]; api({ a: "msgFileSet", t: tokGet(), pkey: msgFileData.pkey, types: ty }).then(function (j) { if (!j.ok) return toast("⚠️ " + errMsg(j.err)); msgFileData = j; msgFileRender(); toast("✅ ذخیره شد."); }); return; }
    if ((b = t.closest("[data-hb-msgrs]"))) { var ty2 = {}; ty2[b.getAttribute("data-hb-msgrs")] = null; api({ a: "msgFileSet", t: tokGet(), pkey: msgFileData.pkey, types: ty2 }).then(function (j) { if (!j.ok) return toast("⚠️ " + errMsg(j.err)); msgFileData = j; msgFileRender(); }); return; }
    if ((b = t.closest("[data-hb-msgall]"))) { var v9 = b.getAttribute("data-hb-msgall"); api({ a: "msgFileSet", t: tokGet(), pkey: msgFileData.pkey, all: v9 }).then(function (j) { if (!j.ok) return toast("⚠️ " + errMsg(j.err)); msgFileData = j; msgFileRender(); toast(v9 === "off" ? "همهٔ پیام‌های این صاحب پت خاموش شد." : "پیام‌ها روشن شد."); }); return; }
    if (t.closest("[data-hb-msgpickgo]")) {
      var sl9 = q("[data-hb-msgsel]"); if (!sl9 || !sl9.value) return; var pv = sl9.value.split("|");
      if (pv[0] === "free") { var ft = q("[data-hb-msgftx]"); if (ft) { ft.scrollIntoView({ block: "center" }); ft.focus(); } toast("متن پیام را بنویسید و «ارسال پیام دلخواه» را بزنید.", 3500); return; }
      var g8 = (typeof ptGroup === "function" && msgFileData ? ptGroup(msgFileData.pkey)[0] : null) || {}, nm9 = sl9.options[sl9.selectedIndex].text;
      hbAsk("«" + nm9 + "» فرستاده شود" + (g8.phone ? " به شمارهٔ " + g8.phone : "") + "؟", "بله، بفرست", function () { api({ a: "msgSend", t: tokGet(), type: pv[0], ref: pv[1], force: 1 }).then(function (k) { toast(k.ok ? "📩 پیام فرستاده شد." : "⚠️ " + msgErr(k)); if (msgFileData) msgFileLoad(msgFileData.pkey); }); });
      return;
    }
    if ((b = t.closest("[data-hb-msgre]"))) { var pr = b.getAttribute("data-hb-msgre").split("|"), g9 = (typeof ptGroup === "function" ? ptGroup(pr[1])[0] : null) || {}, ph = g9.phone ? ' به شمارهٔ ' + g9.phone : ""; hbAsk("پیام تأیید ثبت پرونده دوباره فرستاده شود" + ph + "؟", "بله، بفرست", function () { api({ a: "msgSend", t: tokGet(), type: pr[0], ref: pr[1], force: 1 }).then(function (k) { toast(k.ok ? "📩 پیام فرستاده شد." : "⚠️ " + msgErr(k)); msgFileLoad(pr[1]); }); }); return; }
    if ((b = t.closest("[data-hb-msgnow]"))) { var pn = b.getAttribute("data-hb-msgnow").split("|"); b.disabled = true; msgSendNow(pn[0], pn[1], function () { msgFileLoad(msgFileData.pkey); }); return; }
    if (t.closest("[data-hb-msgfree]")) { var tx = q("[data-hb-msgftx]"), txt = tx ? tx.value.trim() : ""; if (txt.length < 3) return toast("⚠️ متن پیام را بنویسید."); hbAsk("این پیام برای صاحب پت فرستاده شود؟\n«" + txt.slice(0, 80) + "»", "ارسال", function () { api({ a: "msgFree", t: tokGet(), pkey: msgFileData.pkey, text: txt }).then(function (j) { toast(j.ok ? "📩 پیام فرستاده شد." : "⚠️ " + msgErr(j)); if (j.ok && tx) tx.value = ""; }); }); return; }
    // صفحهٔ پیام‌ها
    if ((b = t.closest("[data-hb-mctab]"))) { MCTAB = b.getAttribute("data-hb-mctab"); msgsEnter(); return; }
    if ((b = t.closest("[data-hb-mcpick]"))) { mcCard(b.getAttribute("data-hb-mcpick")); return; }
    if ((b = t.closest("[data-hb-mcdone]"))) { mcCallMark(b.getAttribute("data-hb-mcdone"), b.checked); var rw = b.closest(".hb-mcl"); if (rw) rw.classList.toggle("done", b.checked); return; }
    if ((b = t.closest("[data-hb-msgsend]"))) { var ps = b.getAttribute("data-hb-msgsend").split("|"); b.disabled = true; msgSendNow(ps[0], ps[1], function (j) { if (j.ok) { var row = b.closest(".hb-msgd"); if (row) row.remove(); } else b.disabled = false; }); return; }
    if (t.closest("[data-hb-msgcfg]")) { msgCfgOpen(); return; }
    // تنظیمات کلی
    var m = t.closest("[data-hb-mcm]");
    if (m) {
      if (t.closest("[data-hb-mcx]") || t === m) { m.remove(); document.documentElement.classList.remove("hb-mnuopen"); return; }
      if (t.closest("[data-hb-mcadd]")) { msgCfgRead(); var sv = m.querySelector("[data-mcsrc]").value; MCFG.push({ id: "m" + Date.now().toString(36).slice(-7), name: "پیام جدید", src: sv, rt: "", offset: sv === "appt" || sv === "repeat" || sv === "follow" ? -1 : 0, mode: "manual", text: "", tplCode: "", on: true, builtin: false }); msgCfgRender(); var bd = m.querySelector("[data-hb-mcbody]"); if (bd) bd.scrollTop = bd.scrollHeight; return; }
      if ((b = t.closest("[data-hb-mcsave]"))) { msgCfgRead(); b.disabled = true; api({ a: "msgCfgSet", t: tokGet(), types: MCFG }).then(function (j) { b.disabled = false; var er = m.querySelector("[data-hb-mcerr]"); if (!j.ok) { er.textContent = errMsg(j.err); er.hidden = false; return; } toast("✅ تنظیم پیام‌ها ذخیره شد."); m.remove(); document.documentElement.classList.remove("hb-mnuopen"); if (root.getAttribute("data-dview") === "msgs") msgsEnter(); }); return; }
    }
  });
  function vdocMark(pk, vid) {
    if (SECP || !srvOn() || !pk || !vid) return; var me = meGet() || {};
    api({ a: "metaGet", t: tokGet(), ent: "pt", id: pk }).then(function (g) {
      var vd = (g && g.ok && g.x && g.x.vdoc) || {}; vd[vid] = { i: me.id || "", n: me.name || "" }; var ks = Object.keys(vd); while (ks.length > 40) delete vd[ks.shift()];
      return api({ a: "metaSet", t: tokGet(), ent: "pt", id: pk, x: { vdoc: vd } });
    });
  }
  // ---- «بیماران من»: بیمارانی که این کاربر ویزیت کرده یا به بخش او ارجاع شده
  var mnDays = 30, mnKind = "all", mnQ = "", mnData = null, mnEmbed = "";
  function mineBox() { return mnEmbed ? q("[data-hb-mnbox]") : q("[data-hb-minebox]"); }
  function mineEnter() {
    var bx = mineBox(); if (!bx) return; bx.innerHTML = '<div class="hb-ptform"><p class="hb-qmsg">در حال بارگذاری…</p></div>';
    var jobs = [api({ a: "refList", t: tokGet(), scope: "inbox" }), api({ a: "metaGet", t: tokGet(), ent: "pt" }), ptLoaded || !can("patients") ? Promise.resolve(null) : api({ a: "patList", t: tokGet() })];
    Promise.all(jobs).then(function (a) {
      if (a[2] && a[2].ok) { ptItems = a[2].items || []; ptLoaded = true; }
      var me = meGet() || {}, mid = me.id || "", meta = (a[1] && a[1].ok && a[1].items) || {}, out = [];
      ((a[0] && a[0].ok && a[0].items) || []).forEach(function (r) { out.push({ k: "ref:" + r.id, kind: "ref", date: r.date, name: r.name, species: r.species, fno: r.fno, pkey: r.pkey, title: r.reason || "", st: r.status, from: r.fromName, id: r.id, dept: r.dept, by: r.resultBy, to: r.toId }); });
      if (mnEmbed) { out = out.filter(function (x) { return x.dept === mnEmbed && (can("users") || x.by === me.name || (x.to && x.to === mid)); }); }
      if (!mnEmbed || deptType(mnEmbed) === "care") ptItems.forEach(function (v) { var vd = meta[v.pkey] && meta[v.pkey].vdoc; if (vd && vd[v.id] && mid && (vd[v.id].i === mid || (mnEmbed && can("users")))) out.push({ k: "vis:" + v.id, kind: "visit", date: v.date, name: v.name, species: v.species, fno: v.fno, pkey: v.pkey, title: v.reason || "", id: v.id, doc: (vd[v.id] && vd[v.id].n) || "" }); });
      out.sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; }); mnData = out; mineRender();
    });
  }
  function mnFill() {
    var me = meGet() || {}; if (!me.id) return toast("⚠️ شناسهٔ کاربر شما پیدا نشد؛ یک بار خارج و دوباره وارد شوید.", 6000);
    hbAsk("همهٔ ویزیت‌های ثبت‌شده‌ای که هنوز پزشکی برایشان ثبت نشده، به نام «" + (me.name || "شما") + "» ثبت شود؟\nاین کار فقط با حساب خود دکتر مساوات زده شود. ویزیت‌هایی که از قبل پزشک دارند تغییر نمی‌کنند.", "بله، ثبت کن", function () {
      busyGo(true, "mnFill");
      Promise.all([api({ a: "metaGet", t: tokGet(), ent: "pt" }), ptLoaded ? Promise.resolve(null) : api({ a: "patList", t: tokGet() })]).then(function (a) {
        if (a[1] && a[1].ok) { ptItems = a[1].items || []; ptLoaded = true; }
        if (!a[0] || !a[0].ok) { busyEnd(true); return toast("⚠️ خواندن اطلاعات پزشک‌ها ممکن نشد: " + errMsg(a[0] && a[0].err), 9000); }
        var meta = (a[0] && a[0].ok && a[0].items) || {}, by = {}, jobs = [], total = 0, allV = 0, hasD = 0;
        ptItems.forEach(function (v) { if (!v.pkey || v.deleted === "1") return; allV++; var vd = (meta[v.pkey] && meta[v.pkey].vdoc) || {}; if (vd[v.id]) hasD++; if (!vd[v.id]) { (by[v.pkey] = by[v.pkey] || []).push(v.id); total++; } });
        Object.keys(by).forEach(function (pk) { var vd = Object.assign({}, (meta[pk] && meta[pk].vdoc) || {}); by[pk].forEach(function (id) { vd[id] = { i: me.id, n: me.name || "" }; }); var ks = Object.keys(vd); while (ks.length > 40) delete vd[ks.shift()]; jobs.push([pk, vd]); });
        var done = 0, fail = 0, lastErr = "", next = function () {
          if (!jobs.length) { busyEnd(true); toast(fail ? "⚠️ " + toolFa(fail) + " پرونده ثبت نشد (" + errMsg(lastErr) + ")؛ دوباره بزنید." : "✅ " + toolFa(total) + " ویزیت در " + toolFa(done) + " پرونده به نام شما ثبت شد", 7000); mineEnter(); return; }
          var batch = jobs.splice(0, 4); Promise.all(batch.map(function (j) { return api({ a: "metaSet", t: tokGet(), ent: "pt", id: j[0], x: { vdoc: j[1] } }).then(function (r) { if (r && r.ok) done++; else { fail++; lastErr = r && r.err; } }); })).then(next);
        };
        if (!jobs.length) { busyEnd(true); toast("از " + toolFa(allV) + " ویزیت، " + toolFa(hasD) + " مورد از قبل پزشک دارد و موردی بدون پزشک نمانده.", 8000); return; } next();
      });
    });
  }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-hb-mnfill]")) mnFill(); });
  function mineRender() {
    var bx = mineBox(); if (!bx || !mnData) return; var from = mnDays ? isoPlus(isoNow(), -mnDays) : "", qq = normFa(mnQ).toLowerCase();
    var l = mnData.filter(function (x) { return (!from || x.date >= from) && (mnKind === "all" || x.kind === (mnKind === "ref" ? "ref" : "visit")) && (!qq || normFa(x.name + " " + (x.fno || "")).toLowerCase().indexOf(qq) > -1); });
    var pk = {}; l.forEach(function (x) { pk[x.pkey || x.name] = 1; });
    var chip = function (attr, v, cur, t) { return '<button type="button" class="btn small ' + (cur === v ? "primary" : "ghost") + '" ' + attr + '="' + v + '">' + t + "</button>"; };
    bx.innerHTML = '<div class="hb-ptform">' + (mnEmbed ? "" : '<h3 class="hb-pth">📂 بیماران من</h3>') + (can("users") && (!mnEmbed || deptType(mnEmbed) === "care") ? '<button type="button" class="btn small ghost hb-wide" data-hb-mnfill>🧰 همهٔ ویزیت‌های قدیمیِ بدون پزشک را به نام من ثبت کن</button>' : "") + '<div class="hb-rftabs">' + [[7, "۷ روز"], [30, "۳۰ روز"], [90, "۳ ماه"], [365, "۱ سال"], [0, "همه"]].map(function (d) { return chip("data-hb-mnd", d[0], mnDays, d[1]); }).join("") + '</div>' + (mnEmbed ? "" : '<div class="hb-rftabs">' + chip("data-hb-mnk", "all", mnKind, "همه") + chip("data-hb-mnk", "ref", mnKind, "ارجاعی") + chip("data-hb-mnk", "visit", mnKind, "ویزیت‌شده") + "</div>") + '<input type="search" data-hb-mnq placeholder="🔎 جستجوی نام یا شمارهٔ پرونده" value="' + esc(mnQ) + '"><p class="hb-mut">' + toolFa(l.length) + " مورد · " + toolFa(Object.keys(pk).length) + " بیمار</p>"
      + (l.length ? l.map(function (x) { return '<div class="hb-mnit" data-hb-mnit="' + esc(x.k) + '"><button type="button" class="hb-usr hb-refc" data-hb-mnopen="' + esc(x.k) + '"><span><b>' + esc(x.name) + "</b> · " + esc(x.species || "") + (x.fno ? " · پروندهٔ " + esc(x.fno) : "") + "<small>" + esc(jLabel(x.date)) + " · " + (x.kind === "ref" ? "ارجاع از " + esc(x.from || "") + " · " : "🩺 ویزیت" + (x.doc ? " · دکتر " + esc(String(x.doc).replace(/^دکتر\s+/, "")) : "") + " · ") + esc(x.title) + "</small></span><em>" + (x.kind === "ref" ? (REF_ST[x.st] || "") : "🩺") + '</em></button><div class="hb-mnd" hidden></div></div>'; }).join("") : '<p class="hb-qmsg">در این بازه موردی نیست.</p>') + "</div>";
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest || !t.closest("[data-hb-minebox],[data-hb-mnbox]")) return;
    if ((b = t.closest("[data-hb-mnd]"))) { mnDays = +b.getAttribute("data-hb-mnd"); mineRender(); return; }
    if ((b = t.closest("[data-hb-mnk]"))) { mnKind = b.getAttribute("data-hb-mnk"); mineRender(); return; }
    if ((b = t.closest("[data-hb-mnopen]"))) {
      var k = b.getAttribute("data-hb-mnopen"), box = b.parentNode.querySelector(".hb-mnd"), it = (mnData || []).filter(function (x) { return x.k === k; })[0]; if (!it || !box) return;
      if (!box.hidden) { box.hidden = true; return; } box.hidden = false; box.innerHTML = '<p class="hb-qmsg">…</p>';
      if (it.kind === "ref") api({ a: "refList", t: tokGet(), scope: "inbox", id: it.id }).then(function (j) { var x = ((j && j.ok && j.items) || []).filter(function (y) { return y.id === it.id; })[0]; box.innerHTML = x ? '<div class="hb-refkv"><div><span>دلیل ارجاع</span><b>' + esc(x.reason || "—") + "</b></div></div>" + (x.note ? '<p class="hb-refnote">' + esc(x.note) + "</p>" : "") + (x.status !== "open" ? refResHtml(x.result, x.species) : '<p class="hb-mut">هنوز نتیجه‌ای ثبت نشده.</p>') : '<p class="hb-qmsg">در دسترس نیست.</p>'; });
      else { var v = ptItems.filter(function (y) { return y.id === it.id; })[0]; box.innerHTML = v ? '<div class="hb-refkv"><div><span>دلیل مراجعه</span><b>' + esc(v.reason || "—") + "</b></div></div>" + (v.note ? '<p class="hb-refnote">' + esc(v.note) + "</p>" : "") : '<p class="hb-qmsg">در دسترس نیست.</p>'; }
      return;
    }
  });
  document.addEventListener("input", function (e) { var t = e.target; if (t && t.matches && t.matches("[data-hb-mnq]")) { mnQ = t.value; var p0 = t.selectionStart; mineRender(); var n = q("[data-hb-mnq]"); if (n) { n.focus(); try { n.setSelectionRange(p0, p0); } catch (x) {} } } });
  function tdSwitch(cur) { return ""; if (!viewOK("cash") || !viewOK("today")) return ""; return '<div class="seg hb-repmode hb-tdsw"><button type="button" class="btn small ' + (cur === "today" ? "primary" : "ghost") + '" data-hb-gosw="today">📅 امروز</button><button type="button" class="btn small ' + (cur === "cash" ? "primary" : "ghost") + '" data-hb-gosw="cash">💰 صندوق</button></div>'; }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hb-gosw]"); if (b) dview(b.getAttribute("data-hb-gosw")); });
  function cashBox() { return q("[data-hb-cashbox]"); }
  var cashItems = [];
  // بدهی روزهای قبل: نوار هشدار + صفحهٔ «صندوق کل»
  function debtsOld() { var td = isoNow(); return invItems.filter(function (x) { return (x.status === "pending" || x.status === "partial") && x.date && x.date < td; }); }
  function debtBanner() {
    if (!viewOK("cashall")) return ""; var d = debtsOld(); if (!d.length) return "";
    return '<button type="button" class="hb-debtbn" data-hb-godebts>⚠️ بدهی روزهای قبل: ' + toolFa(d.length) + " مورد · " + money(d.reduce(function (t, x) { return t + ((Number(x.total) || 0) - (Number(x.paid) || 0)); }, 0)) + " <b>مشاهده ◀</b></button>";
  }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-hb-godebts]")) dview("cashall"); });
  var CA = { range: 30, items: [] };
  function cashallBox() { return q("[data-hb-cashallbox]"); }
  function cashallEnter() {
    var bx = cashallBox(); if (!bx) return; if (!CA.items.length) bx.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    api({ a: "invList", t: tokGet(), from: shIso(shDn(isoNow()) - CA.range) }).then(function (j) {
      if (!j || !j.ok) { bx.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j && j.err)) + "</p>"; return; }
      CA.items = j.items || []; CA.items.forEach(function (x) { var k = invItems.map(function (y) { return y.id; }).indexOf(x.id); if (k < 0) invItems.push(x); else invItems[k] = x; });
      cashallRender();
    });
  }
  function cashallGroups(list) { var by = {}, ord = []; list.forEach(function (x) { if (!by[x.date]) { by[x.date] = []; ord.push(x.date); } by[x.date].push(x); }); ord.sort().reverse(); return ord.map(function (d) { return { d: d, items: by[d] }; }); }
  function cashallRender() {
    var bx = cashallBox(); if (!bx) return; var rest = function (x) { return (Number(x.total) || 0) - (Number(x.paid) || 0); };
    var debts = CA.items.filter(function (x) { return x.status === "pending" || x.status === "partial"; }), ok = CA.items.filter(function (x) { return x.status === "paid" || x.status === "free"; });
    var sum = function (l, f) { return l.reduce(function (t, x) { return t + f(x); }, 0); };
    var row = function (x, due) { return '<button type="button" class="hb-usr hb-refc' + (due ? " hb-cashdue" : " hb-rfdone") + '" data-hb-cashopen="' + esc(x.id) + '"><span><b>' + esc(x.name || "—") + "</b>" + (x.owner ? " · " + esc(x.owner) : "") + "<small>مبلغ " + money(x.total) + (Number(x.paid) ? " · دریافتی " + money(x.paid) : "") + (due ? " · مانده " + money(rest(x)) : "") + (x.method && !due ? " · " + esc(x.method) : "") + "</small></span></button>"; };
    CA.open = CA.open || {};
    var grp = function (list, due) {
      return cashallGroups(list).map(function (g) {
        var day = esc(SHD[shDow(g.d)]) + " " + esc(jLabel(g.d)), tot = money(sum(g.items, due ? rest : function (x) { return Number(x.total) || 0; })), body = g.items.map(function (x) { return dbRow(x, false, !due); }).join("");
        if (due) return '<h4 class="hb-tdsec hb-cadate">📅 ' + day + " · " + toolFa(g.items.length) + " مورد · " + tot + "</h4>" + body;
        var op = !!CA.open[g.d];
        return '<div class="hb-cag' + (op ? " open" : "") + '"><button type="button" class="hb-cagh" data-hb-cagt="' + esc(g.d) + '"><span class="hb-cagd">📅 ' + day + '</span><span class="hb-cagc">' + toolFa(g.items.length) + ' مورد</span><b class="hb-cags">' + tot + '</b><i class="hb-arw">▾</i></button><div class="hb-cagb"' + (op ? "" : " hidden") + ">" + body + "</div></div>";
      }).join("");
    };
    bx.innerHTML = '<div class="hb-ptform"><div class="hb-cabk"><button type="button" class="btn small ghost" data-hb-caback>→ برگشت</button></div><div class="seg hb-shtabs">' + [[7, "۷ روز"], [30, "۳۰ روز"], [90, "۹۰ روز"]].map(function (r) { return '<button type="button" class="btn small ' + (CA.range === r[0] ? "primary" : "ghost") + '" data-hb-carange="' + r[0] + '">' + r[1] + " اخیر</button>"; }).join("") + '</div><div class="hb-rcsum"><span>جمع بدهی همهٔ روزها · ' + toolFa(debts.length) + " مورد</span><b>" + money(sum(debts, rest)) + "</b></div>"
      + '<h4 class="hb-tdsec hb-tdsecp">💳 بدهی‌ها (' + toolFa(debts.length) + ")</h4>" + (debts.length ? grp(debts, true) : '<p class="hb-qmsg">بدهی‌ای نیست.</p>')
      + '<hr class="hb-rfline"><h4 class="hb-tdsec">✅ تسویه‌شده‌ها در ' + toolFa(CA.range) + " روز اخیر (" + toolFa(ok.length) + " · " + money(sum(ok, function (x) { return Number(x.total) || 0; })) + ")</h4>" + (ok.length ? grp(ok, false) : '<p class="hb-qmsg">موردی نیست.</p>') + "</div>";
    dbPaneInit(); dbReopen();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-hb-cagt]"); if (!b) return; var d = b.getAttribute("data-hb-cagt"), g = b.closest(".hb-cag"), body = g && g.querySelector(".hb-cagb"); if (!body) return;
    var op = body.hidden; body.hidden = !op; g.classList.toggle("open", op); CA.open = CA.open || {}; CA.open[d] = op;
  });
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hb-carange]"); if (!b) return; CA.range = +b.getAttribute("data-hb-carange"); cashallEnter(); });
  function cashEnter() {
    var bx = cashBox(); if (!bx) return; bx.innerHTML = '<div class="hb-ptform"><p class="hb-qmsg">در حال بارگذاری…</p></div>';
    api({ a: "invList", t: tokGet() }).then(function (j) { if (!j.ok) { bx = cashBox(); if (bx) bx.innerHTML = '<div class="hb-ptform"><p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p></div>"; return; } cashItems = (j.items || []).filter(function (x) { return x.date === isoNow() && x.status !== "void"; }); cashRender(); });
  }
  function cashRender() {
    var bx = cashBox(); if (!bx) return; var due = cashItems.filter(function (x) { return x.status === "pending" || x.status === "partial"; }), ok = cashItems.filter(function (x) { return x.status === "paid" || x.status === "free"; });
    var tot = 0, got = 0; cashItems.forEach(function (x) { tot += Number(x.total) || 0; got += Number(x.paid) || 0; });
    var row = function (x, done) { var rest = (Number(x.total) || 0) - (Number(x.paid) || 0); return '<button type="button" class="hb-usr hb-refc' + (done ? " hb-rfdone" : " hb-cashdue") + '" data-hb-cashopen="' + esc(x.id) + '"><span><b>' + esc(x.name || "—") + "</b>" + (x.owner ? " · " + esc(x.owner) : "") + "<small>مبلغ " + money(x.total) + (Number(x.paid) ? " · دریافتی " + money(x.paid) : "") + (x.method && done ? " · " + esc(x.method) : "") + "</small></span><em>" + (done ? (x.status === "free" ? "تخفیف کامل" : "✅ تسویه") : "💳 " + money(rest)) + "</em></button>"; };
    bx.innerHTML = '<div class="hb-ptform">' + tdSwitch("cash") + debtBanner() + '<button type="button" class="hb-rcsum" data-hb-dayrep><span>امروز: ' + toolFa(cashItems.length) + " فاکتور · صادرشده " + money(tot) + " · دریافت‌شده</span><b>" + money(got) + " ◀</b></button>"
      + '<h4 class="hb-tdsec hb-tdsecp">💳 در انتظار پرداخت (' + toolFa(due.length) + ")</h4>" + (due.length ? due.map(function (x) { return dbRow(x); }).join("") : '<p class="hb-qmsg">پرونده‌ای در انتظار پرداخت نیست.</p>')
      + '<hr class="hb-rfline"><h4 class="hb-tdsec">✅ تسویه‌شده امروز (' + toolFa(ok.length) + ")</h4>" + (ok.length ? ok.map(function (x) { return dbRow(x, false, true); }).join("") : '<p class="hb-qmsg">هنوز پروندهٔ تسویه‌شده‌ای نیست.</p>') + "</div>";
    dbPaneInit(); dbReopen();
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hb-cashopen]"); if (!b) return; invOpenId = b.getAttribute("data-hb-cashopen"); invFrom = root.getAttribute("data-dview"); dview("today"); });
  (function () {
    if (!DRPAGE) return; var last = window.scrollY || 0, acc = 0;
    window.addEventListener("scroll", function () {
      var hd = document.querySelector(".hb-staffhdr"); if (!hd) return;
      var touch = false; try { touch = window.matchMedia("(pointer: coarse)").matches; } catch (e8) {}
      if (!touch && window.innerWidth > 760 && window.innerHeight > 600) { hd.classList.remove("hb-hide"); document.body.classList.remove("hb-hdrhidden"); return; }
      var y = window.scrollY || 0, hide = hd.classList.contains("hb-hide"), dy = y - last; last = y;
      if (dy === 0) return; acc = (dy > 0) === (acc > 0) ? acc + dy : dy;   // جمع حرکت پیوسته؛ اسکرول نرم با گام‌های کوچک هم حساب می‌شود
      if (!hide && y > 90 && acc > 24) { hd.classList.add("hb-hide"); document.body.classList.add("hb-hdrhidden"); acc = 0; }
      else if (hide && (acc < -24 || y < 40)) { hd.classList.remove("hb-hide"); document.body.classList.remove("hb-hdrhidden"); acc = 0; }
    }, { passive: true });
  })();
  // ===== شیفت‌ها و حضور (بدون تغییر اسکریپت: جدول‌های عمومی shifts و att) =====
  var SH = { plans: {}, exc: [], names: [], ok: false, off: 0, tab: "today", edit: "", ab: "A", draft: null };
  var SHD = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
  function shBox() { return q("[data-hb-shiftbox]"); }
  function shDn(iso) { var a = String(iso).split("-"); return Math.round(Date.UTC(+a[0], +a[1] - 1, +a[2]) / 864e5); }
  function shIso(dn) { var d = new Date(dn * 864e5), p2 = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getUTCFullYear() + "-" + p2(d.getUTCMonth() + 1) + "-" + p2(d.getUTCDate()); }
  function shDow(iso) { return (new Date(shDn(iso) * 864e5).getUTCDay() + 1) % 7; }
  function shSat(iso) { return shDn(iso) - shDow(iso); }
  function shType(pl, iso) { if (!pl || !pl.rot) return "A"; var an = shSat(pl.an || iso); return ((Math.floor((shSat(iso) - an) / 7) % 2) + 2) % 2 === 0 ? "A" : "B"; }
  function shEff(name, iso) {
    var x = null; SH.exc.forEach(function (e) { if (e.n === name && e.d === iso) x = e; });
    if (x) return { segs: x.t === "off" ? [] : [[x.s || "", x.e || ""]], exc: x };
    var pl = SH.plans[name]; if (!pl) return { segs: [], exc: null };
    var d = ((pl.w || {})[shType(pl, iso)] || [])[shDow(iso)] || []; return { segs: d.filter(function (g) { return g && g[0] && g[1]; }), exc: null };
  }
  function shTxt(segs) { return segs.map(function (g) { return toolFa(g[0]) + " تا " + toolFa(g[1]); }).join(" و "); }
  function shNow() { var d = new Date(), p2 = function (n) { return (n < 10 ? "0" : "") + n; }; return p2(d.getHours()) + ":" + p2(d.getMinutes()); }
  function shLoad(cb) {
    var go = function () {
      api({ a: "tblList", t: tokGet(), tbl: "shifts" }).then(function (j) {
        if (j && j.ok) { SH.plans = {}; SH.exc = []; (j.items || []).forEach(function (it) { var x = it.x || {}; x._id = it.id; if (x.k === "p" && x.n) SH.plans[x.n] = x; else if (x.k === "x" && x.n) SH.exc.push(x); }); SH.ok = true; } else SH.ok = false;
        cb();
      });
    };
    Promise.all([api({ a: "userNames", kind: "dr" }), api({ a: "userNames", kind: "sec" })]).then(function (r) {
      var o = {}; r.forEach(function (j) { if (j && j.ok) (j.names || []).forEach(function (n) { o[n] = 1; }); }); SH.names = Object.keys(o);
      if (can("users")) shTables(go); else go();
    });
  }
  function shTables(cb) {
    api({ a: "cfgGet", t: tokGet() }).then(function (g) {
      var tb = (g && g.cfg && g.cfg.tables) || {}, need = false;
      if (!tb.shifts) { tb.shifts = { read: ["*"], write: [] }; need = true; } if (!tb.att) { tb.att = { read: [], write: ["*"] }; need = true; }
      if (!need) return cb(); api({ a: "cfgSet", t: tokGet(), key: "tables", val: tb }).then(function () { cb(); });
    });
  }
  function shPeople() { var o = {}; SH.names.forEach(function (n) { o[n] = 1; }); Object.keys(SH.plans).forEach(function (n) { o[n] = 1; }); var me0 = meGet() || {}, me = me0.name || me0.roleName; if (me) o[me] = 1; var arr = Object.keys(o).sort(); if (me && o[me]) arr = [me].concat(arr.filter(function (n) { return n !== me; })); return arr; }
  function shMin(t) { var a = String(t || "").split(":"); return (+a[0] || 0) * 60 + (+a[1] || 0); }
  function shAttLoad() {
    api({ a: "tblList", t: tokGet(), tbl: "att" }).then(function (j) {
      var el = document.querySelector("[data-hb-shatt]"); if (!el) return; if (!j || !j.ok) { el.innerHTML = '<p class="hb-qmsg">هنوز حضوری ثبت نشده است.</p>'; return; }
      var td = isoNow(), jt = g2j(td), mk = jt[0] * 100 + jt[1], by = {};
      (j.items || []).forEach(function (it) { var x = it.x || {}; if (!x.n || !x.d) return; var m = g2j(x.d), key = x.n + "|" + x.d, mins = Math.max(0, shMin(x.o || x.l) - shMin(x.i)); by[key] = by[key] || { n: x.n, d: x.d, m: m[0] * 100 + m[1], mins: 0, first: "", last: "", out: false }; var r = by[key]; r.mins += mins; if (!r.first || x.i < r.first) r.first = x.i; var end = x.o || x.l || x.i; if (!r.last || end > r.last) { r.last = end; r.out = !!x.o; } });
      var rows = Object.keys(by).map(function (k) { return by[k]; }), today = rows.filter(function (r) { return r.d === td; }), mon = {};
      rows.filter(function (r) { return r.m === mk; }).forEach(function (r) { var o = mon[r.n] = mon[r.n] || { n: r.n, days: 0, mins: 0 }; o.days++; o.mins += r.mins; });
      var hh = function (m) { return toolFa(Math.floor(m / 60)) + ":" + toolFa(("0" + (m % 60)).slice(-2)); };
      el.innerHTML = '<h4 class="hb-tdsec">حضور امروز</h4>' + (today.length ? today.sort(function (a, b) { return a.first < b.first ? -1 : 1; }).map(function (r) { return '<div class="hb-shr on"><b>' + esc(r.n) + "</b><span>ورود " + toolFa(r.first) + " · " + (r.out ? "خروج " : "آخرین فعالیت ") + toolFa(r.last) + " · " + hh(r.mins) + " ساعت</span></div>"; }).join("") : '<p class="hb-qmsg">امروز کسی وارد نشده است.</p>')
        + '<h4 class="hb-tdsec">جمع این ماه (' + esc(MON[jt[1] - 1]) + ")</h4>" + (Object.keys(mon).length ? Object.keys(mon).sort().map(function (k) { return '<div class="hb-shr"><b>' + esc(k) + "</b><span>" + toolFa(mon[k].days) + " روز · " + hh(mon[k].mins) + " ساعت</span></div>"; }).join("") : '<p class="hb-qmsg">در این ماه حضوری ثبت نشده است.</p>') + '<p class="hb-mut">ساعت حضور از ورود به پنل تا خروج (یا آخرین فعالیت، اگر «خروج» زده نشود) حساب می‌شود؛ این زمان ماندن در پنل است، نه ساعت دقیق کار.</p>';
    });
  }
  // --- صفحهٔ «برنامه کاری» داخل پنل کاربران (فقط مدیر) ---
  var SHU = { tab: "plan", ab: "A" };
  function shuBody() { return document.querySelector("[data-hb-usbody]"); }
  function shuOpen() { var b = shuBody(); if (!b) return; b.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>'; shLoad(function () { SHU.tab = "plan"; shuRender(); }); }
  function shuRender() {
    var b = shuBody(); if (!b) return; var tabs = [["plan", "برنامهٔ هفتگی"], ["exc", "مرخصی و استثنا"], ["att", "حضور"]];
    var h = '<div class="hb-usbtns"><button type="button" class="btn ghost small" data-hb-usback>→ برگشت</button></div><h4 class="hb-pth2">🗓 برنامهٔ کاری پرسنل</h4><div class="seg hb-shtabs">' + tabs.map(function (t) { return '<button type="button" class="btn small ' + (SHU.tab === t[0] ? "primary" : "ghost") + '" data-hb-shutab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>";
    h += SHU.tab === "plan" ? shuPlan() : SHU.tab === "exc" ? shuExc() : '<div data-hb-shatt><p class="hb-qmsg">در حال بارگذاری…</p></div>';
    b.innerHTML = h; if (SHU.tab === "att") shAttLoad();
  }
  function shuPlan() {
    var ppl = shPeople(), anyRot = ppl.some(function (n) { return SH.plans[n] && SH.plans[n].rot; });
    var h = '<p class="hb-mut">روی هر خانه بزنید و ساعت شیفت را بنویسید. تیک «چرخشی» یعنی هفته‌ها یکی‌درمیان A و B است.</p>';
    if (anyRot) h += '<div class="seg hb-shtabs"><button type="button" class="btn small ' + (SHU.ab === "A" ? "primary" : "ghost") + '" data-hb-shuab="A">هفتهٔ A</button><button type="button" class="btn small ' + (SHU.ab === "B" ? "primary" : "ghost") + '" data-hb-shuab="B">هفتهٔ B</button></div>';
    h += '<div class="hb-shgw"><table class="hb-shg"><tr><th>پرسنل</th>' + SHD.map(function (d) { return "<th>" + d + "</th>"; }).join("") + "</tr>";
    ppl.forEach(function (n) {
      var pl = SH.plans[n] || { rot: 0, w: { A: [], B: [] } }, wk = pl.rot && SHU.ab === "B" ? "B" : "A";
      h += '<tr><th class="hb-shn">' + esc(n) + '<label class="hb-shrot"><input type="checkbox" data-hb-shurot="' + esc(n) + '"' + (pl.rot ? " checked" : "") + "> چرخشی</label></th>" + SHD.map(function (d, i) {
        if (!pl.rot && SHU.ab === "B") return '<td class="off">مثل A</td>';
        var sg = (((pl.w || {})[wk] || [])[i] || []).filter(function (g) { return g && g[0] && g[1]; });
        return '<td class="' + (sg.length ? "on" : "off") + '" data-hb-shuc="' + esc(n) + "|" + i + '">' + (sg.length ? esc(shTxt(sg)).replace(" و ", "<br>") : "＋") + "</td>";
      }).join("") + "</tr>";
    });
    return h + "</table></div>";
  }
  function shuSave(n, cb) {
    var pl = SH.plans[n]; var row = { k: "p", n: n, rot: pl.rot ? 1 : 0, an: pl.an || "", w: pl.w };
    api({ a: "tblSave", t: tokGet(), tbl: "shifts", id: pl._id || "", row: row }).then(function (j) { if (!j || !j.ok) return toast("⚠️ " + errMsg(j && j.err)); pl._id = j.item.id; SH.ok = true; if (cb) cb(); });
  }
  function shuPlanOf(n) { if (!SH.plans[n]) SH.plans[n] = { k: "p", n: n, rot: 0, an: "", w: { A: [], B: [] } }; var pl = SH.plans[n]; pl.w = pl.w || { A: [], B: [] }; pl.w.A = pl.w.A || []; pl.w.B = pl.w.B || []; return pl; }
  function shuCell(n, i) {
    var pl = shuPlanOf(n), wk = pl.rot && SHU.ab === "B" ? "B" : "A", sg = (pl.w[wk][i] || []), a = sg[0] || ["", ""], c = sg[1] || ["", ""];
    var m = document.createElement("div"); m.className = "hb-bnm"; m.setAttribute("data-hb-ask", "");
    m.innerHTML = '<div class="hb-bnbox"><label>' + esc(n) + " · " + esc(SHD[i]) + (pl.rot ? " · هفتهٔ " + wk : "") + '</label><div class="hb-shex2"><b class="hb-shl">از</b><input type="time" data-hb-cs0 value="' + esc(a[0]) + '"><b class="hb-shl">تا</b><input type="time" data-hb-ce0 value="' + esc(a[1]) + '"></div><div class="hb-shex2"><b class="hb-shl">از</b><input type="time" data-hb-cs1 value="' + esc(c[0]) + '"><b class="hb-shl">تا</b><input type="time" data-hb-ce1 value="' + esc(c[1]) + '"></div><small class="hb-mut">بازهٔ دوم برای نوبت عصر است و می‌تواند خالی بماند. برای حذف شیفت هر دو را خالی بگذارید.</small><div class="hb-shdays">' + SHD.map(function (d, k) { return '<label><input type="checkbox" data-hb-cday="' + k + '"' + (k === i ? " checked" : "") + "> " + d + "</label>"; }).join("") + '</div><div class="hb-askb"><button type="button" class="btn primary" data-hb-cok>ذخیره</button><button type="button" class="btn ghost" data-hb-askno>انصراف</button></div></div>';
    m.addEventListener("click", function (ev) {
      var t = ev.target; if (!t.closest) return; if (t.closest("[data-hb-askno]") || t === m) { m.remove(); return; }
      if (t.closest("[data-hb-cok]")) {
        var seg = []; for (var k = 0; k < 2; k++) { var s1 = m.querySelector("[data-hb-cs" + k + "]").value, e1 = m.querySelector("[data-hb-ce" + k + "]").value; if (s1 && e1) seg.push([s1, e1]); }
        [].forEach.call(m.querySelectorAll("[data-hb-cday]:checked"), function (cb) { pl.w[wk][+cb.getAttribute("data-hb-cday")] = seg.map(function (g) { return g.slice(); }); });
        m.remove(); shuSave(n, shuRender);
      }
    });
    document.body.appendChild(m);
  }
  function shuExc() {
    var td = shDn(isoNow()), opts = ""; for (var k = 0; k < 60; k++) { var d = shIso(td + k); opts += '<option value="' + d + '">' + SHD[shDow(d)] + " " + esc(jLabel(d)) + "</option>"; }
    var h = '<div class="hb-usf hb-shexf"><h4 class="hb-pth2">＋ مرخصی یا ساعت ویژه برای یک روز</h4><label>نفر<select data-hb-xn>' + shPeople().map(function (n) { return "<option>" + esc(n) + "</option>"; }).join("") + '</select></label><label>روز<select data-hb-xd>' + opts + '</select></label><div class="hb-shex"><label><input type="radio" name="hbxt" value="off" checked> مرخصی / بدون شیفت</label><label><input type="radio" name="hbxt" value="on"> ساعت ویژه</label></div><div class="hb-shex2"><b class="hb-shl">از</b><input type="time" data-hb-xs><b class="hb-shl">تا</b><input type="time" data-hb-xe></div><input type="text" maxlength="60" data-hb-xnote placeholder="توضیح (اختیاری)"><button type="button" class="btn primary" data-hb-xadd>ثبت</button></div><h4 class="hb-tdsec">استثناهای ثبت‌شده</h4>';
    var list = SH.exc.slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; }).slice(0, 60);
    return h + (list.length ? list.map(function (e) { return '<div class="hb-shr"><b>' + esc(e.n) + "</b><span>" + esc(SHD[shDow(e.d)]) + " " + esc(jLabel(e.d)) + " · " + (e.t === "off" ? "مرخصی" : esc(shTxt([[e.s, e.e]]))) + (e.note ? " · " + esc(e.note) : "") + '</span><button type="button" class="btn small ghost" data-hb-xdel="' + esc(e._id) + '">حذف</button></div>'; }).join("") : '<p class="hb-qmsg">استثنایی ثبت نشده است.</p>');
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b, body = shuBody(); if (!t.closest || !body || !body.contains(t)) return;
    if ((b = t.closest("[data-hb-shutab]"))) { SHU.tab = b.getAttribute("data-hb-shutab"); shuRender(); return; }
    if ((b = t.closest("[data-hb-shuab]"))) { SHU.ab = b.getAttribute("data-hb-shuab"); shuRender(); return; }
    if ((b = t.closest("[data-hb-shuc]"))) { var pr = b.getAttribute("data-hb-shuc").split("|"); shuCell(pr[0], +pr[1]); return; }
    if (t.matches && t.matches("[data-hb-shurot]")) { var n = t.getAttribute("data-hb-shurot"), pl = shuPlanOf(n); pl.rot = t.checked ? 1 : 0; pl.an = pl.rot ? shIso(shSat(isoNow())) : ""; if (!pl.rot) pl.w.B = []; shuSave(n, shuRender); return; }
    if (t.closest("[data-hb-xadd]")) {
      var ty = (body.querySelector("input[name=hbxt]:checked") || {}).value || "off", s1 = body.querySelector("[data-hb-xs]").value, e1 = body.querySelector("[data-hb-xe]").value; if (ty === "on" && (!s1 || !e1)) return toast("⚠️ ساعت شروع و پایان را بنویسید.");
      var row = { k: "x", n: body.querySelector("[data-hb-xn]").value, d: body.querySelector("[data-hb-xd]").value, t: ty, s: ty === "on" ? s1 : "", e: ty === "on" ? e1 : "", note: body.querySelector("[data-hb-xnote]").value.trim() }, old = SH.exc.filter(function (z) { return z.n === row.n && z.d === row.d; })[0];
      api({ a: "tblSave", t: tokGet(), tbl: "shifts", id: old ? old._id : "", row: row }).then(function (j) { if (!j || !j.ok) return toast("⚠️ " + errMsg(j && j.err)); row._id = j.item.id; SH.exc = SH.exc.filter(function (z) { return z !== old; }); SH.exc.push(row); toast("✅ ثبت شد"); shuRender(); });
      return;
    }
    if ((b = t.closest("[data-hb-xdel]"))) { var id = b.getAttribute("data-hb-xdel"); api({ a: "tblDel", t: tokGet(), tbl: "shifts", id: id }).then(function () { SH.exc = SH.exc.filter(function (z) { return z._id !== id; }); shuRender(); }); return; }
  });
  // حضور: ورود و خروج از روی کار با پنل
  var ATT = { tk: "", id: "", row: null, busy: 0, bt: 0, fail: 0, tbl: 0 }, attLast = Date.now();
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { document.addEventListener(ev, function () { attLast = Date.now(); }, true); });
  window.addEventListener("scroll", function () { attLast = Date.now(); }, { passive: true });
  function attStore() { try { localStorage.setItem("dm_hb_att", JSON.stringify({ tk: ATT.tk, id: ATT.id, row: ATT.row })); } catch (e) {} }
  function attTick() {
    if (!DRPAGE || !isDr() || !srvOn() || !tokGet()) return; var me = meGet(); if (!me || !(me.name || me.roleName) || ATT.busy) return; try { shMineLoad(); } catch (e9) {}
    if (can("users") && !ATT.tbl) { ATT.tbl = 1; ATT.busy = 1; shTables(function () { ATT.busy = 0; ATT.fail = 0; attTick(); }); return; }
    var td = isoNow(), tk = cUser(); if (ATT.fail && Date.now() - ATT.fail < 5 * 60000) return;
    if (!ATT.row || ATT.tk !== tk || ATT.row.d !== td) {
      var st = null; try { st = JSON.parse(localStorage.getItem("dm_hb_att") || "null"); } catch (e) {}
      if (st && st.tk === tk && st.id && st.row && st.row.d === td) { ATT.tk = tk; ATT.id = st.id; ATT.row = st.row; return; }
      ATT.tk = tk; ATT.row = { n: me.name || me.roleName, d: td, i: shNow(), l: shNow(), o: "" }; ATT.id = ""; ATT.busy = 1;
      api({ a: "tblSave", t: tokGet(), tbl: "att", row: ATT.row }).then(function (j) { ATT.busy = 0; if (j && j.ok) { ATT.id = j.item.id; ATT.fail = 0; attStore(); } else { ATT.row = null; ATT.fail = Date.now(); } }); return;
    }
    if (Date.now() - attLast > 10 * 60000 || Date.now() - ATT.bt < 4 * 60000 || !ATT.id) return;
    ATT.bt = Date.now(); ATT.row.l = shNow(); attStore(); api({ a: "tblSave", t: tokGet(), tbl: "att", id: ATT.id, row: ATT.row });
  }
  function attOut() { if (!ATT.id || !ATT.row) return; ATT.row.o = shNow(); api({ a: "tblSave", t: tokGet(), tbl: "att", id: ATT.id, row: ATT.row }); try { localStorage.removeItem("dm_hb_att"); } catch (e) {} ATT = { tk: "", id: "", row: null, busy: 0, bt: 0, fail: 0, tbl: 1 }; }
  setTimeout(attTick, 4000); setInterval(attTick, 30000);
  // محافظ صفحه: اگر چند دقیقه کاری نشد، آرم و نام کلینیک روی صفحه می‌چرخد؛ با لمس هر جا برمی‌گردد
  (function () {
    if (!DRPAGE) return; var last = Date.now(), ss = null, tm = 0, IDLE = 3 * 60 * 1000, PVON = false;
    var bump = function () { last = Date.now(); };
    ["pointerdown", "touchstart", "mousedown", "keydown", "wheel"].forEach(function (ev) { document.addEventListener(ev, function (e) { if (ss && PVON) { if (e.type === "keydown" && e.key === "Escape") { stop(); return; } if (e.target && e.target.closest && e.target.closest(".hb-sspv")) return; try { e.preventDefault(); e.stopPropagation(); } catch (x) {} return; } if (ss) { try { e.preventDefault(); e.stopPropagation(); } catch (x) {} stop(); } bump(); }, true); });
    window.addEventListener("scroll", bump, { passive: true });
    function stop() { if (ss) { clearInterval(tm); ss.remove(); ss = null; document.body.classList.remove("hb-sson"); } PVON = false; last = Date.now(); }
    window.__hbSsStart = function (pv) { if (!ss) start(pv); };
    var leg = function (x, y, dur, a0, a1, begin) { return '<g><animateTransform attributeName="transform" type="rotate" values="' + a0 + " " + x + " " + y + ";" + a1 + " " + x + " " + y + ";" + a0 + " " + x + " " + y + '" dur="' + dur + 's" begin="' + begin + 's" repeatCount="indefinite"/><rect x="' + (x - 5) + '" y="' + y + '" width="10" height="26" rx="5" fill="CLR"/><ellipse cx="' + x + '" cy="' + (y + 26) + '" rx="8" ry="5" fill="PAW"/></g>'; };
    var CAT = function () {
      var c = "#f2a65a", d = "#d9823a";
      return '<svg viewBox="0 0 170 120" width="150" height="106" xmlns="http://www.w3.org/2000/svg">'
        + '<g><animateTransform attributeName="transform" type="rotate" values="-8 46 64;14 46 64;-8 46 64" dur="0.5s" repeatCount="indefinite"/><path d="M48 66 C 20 62 14 36 28 24 C 34 20 40 26 34 34 C 28 44 36 54 52 58 Z" fill="' + c + '"/><path d="M22 30 q-6 -2 -2 -8" stroke="' + d + '" stroke-width="5" fill="none" stroke-linecap="round"/></g>'
        + leg(60, 82, 0.3, -28, 28, 0).replace(/CLR/g, d).replace(/PAW/g, "#fff") + leg(100, 82, 0.3, 28, -28, 0).replace(/CLR/g, d).replace(/PAW/g, "#fff")
        + '<ellipse cx="82" cy="68" rx="44" ry="25" fill="' + c + '"/><path d="M62 46 q4 12 0 22 M80 44 q4 12 0 24 M98 46 q4 12 0 22" stroke="' + d + '" stroke-width="5" fill="none" stroke-linecap="round"/>'
        + leg(72, 84, 0.3, 28, -28, 0).replace(/CLR/g, c).replace(/PAW/g, "#fff") + leg(112, 84, 0.3, -28, 28, 0).replace(/CLR/g, c).replace(/PAW/g, "#fff")
        + '<polygon points="116,40 122,14 138,34" fill="' + c + '"/><polygon points="140,34 156,16 158,42" fill="' + c + '"/><polygon points="121,36 124,22 132,32" fill="#f7c6c6"/><polygon points="146,34 154,24 155,38" fill="#f7c6c6"/>'
        + '<circle cx="138" cy="52" r="25" fill="' + c + '"/><ellipse cx="150" cy="58" rx="10" ry="8" fill="#fff4e3"/><circle cx="130" cy="48" r="4.5" fill="#222"/><circle cx="147" cy="46" r="4.5" fill="#222"/><circle cx="131.5" cy="46.5" r="1.5" fill="#fff"/><circle cx="148.5" cy="44.5" r="1.5" fill="#fff"/><ellipse cx="158" cy="55" rx="3.2" ry="2.4" fill="#e86a7a"/><path d="M158 58 q-4 6 -9 3 M158 58 q2 6 7 4" stroke="#7a4a2a" stroke-width="1.6" fill="none"/><path d="M146 58 l-18 -2 M146 61 l-17 4 M164 56 l12 -3 M164 60 l12 2" stroke="#7a4a2a" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="124" cy="58" rx="5" ry="3" fill="#f4a0a0" opacity=".7"/></svg>';
    };
    var OLDP = false;
    var oldBits = function (xa, xb, y) { return OLDP ? '<path d="M' + (xa - 9) + "," + (y - 12) + " q9,-7 18,-1 M" + (xb - 9) + "," + (y - 12) + ' q9,-6 18,1" fill="none" stroke="#f4f4f4" stroke-width="4" stroke-linecap="round"/><circle cx="' + xa + '" cy="' + y + '" r="12" fill="none" stroke="#6a6a72" stroke-width="2.2"/><circle cx="' + xb + '" cy="' + y + '" r="12" fill="none" stroke="#6a6a72" stroke-width="2.2"/><path d="M' + (xa + 12) + "," + y + " L" + (xb - 12) + "," + y + '" stroke="#6a6a72" stroke-width="2.2"/>' : ""; };
    var oldBeard = function (dog) { return OLDP ? (dog ? '<path d="M66,96 q14,34 28,0 q-14,10 -28,0" fill="#f4f4f6" stroke="#b9bec8" stroke-width="1.5"/>' : '<path d="M70,92 q10,30 20,0 q-10,8 -20,0" fill="#f4f4f6" stroke="#b9bec8" stroke-width="1.5"/>') : ""; };
    var oldCane = function () { return OLDP ? '<g transform="translate(140,120)"><g class="hb-canetap"><path d="M0,64 L0,-8 q0,-16 -14,-16 q-12,0 -12,12" fill="none" stroke="#7a4b24" stroke-width="7" stroke-linecap="round"/><path d="M0,64 L0,-8 q0,-16 -14,-16 q-12,0 -12,12" fill="none" stroke="#a9733d" stroke-width="3" stroke-linecap="round"/></g></g>' : ""; };
    var eyeF = function (x, y, open) { return open ? '<g transform="translate(' + x + "," + y + ')"><g class="hb-blink"><circle r="6" fill="#222"/><circle cx="-2" cy="-2" r="2" fill="#fff"/></g></g>' : '<path d="M' + (x - 7) + "," + y + " q7,6 14,0" + '" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>'; };
    var CATF = function (mode) {
      var c = OLDP ? "#cdb08f" : "#f2a65a", d = OLDP ? "#9c8468" : "#d9823a", sl = mode === "sleep";
      if (sl) return '<svg viewBox="0 0 170 120" overflow="visible"><path d="M130,92 C168,90 170,52 148,50" fill="none" stroke="' + d + '" stroke-width="12" stroke-linecap="round"/><ellipse cx="88" cy="90" rx="62" ry="26" fill="' + c + '"/><path d="M60,70 q8,10 0,22 M84,66 q8,12 0,26 M108,70 q8,10 0,22" fill="none" stroke="' + d + '" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle cx="46" cy="76" r="28" fill="' + c + '"/><polygon points="26,60 30,36 46,52" fill="' + c + '"/><polygon points="64,52 74,34 74,62" fill="' + c + '"/><polygon points="31,54 33,43 42,52" fill="#f7c6c6"/>' + eyeF(36, 78, false) + eyeF(60, 78, false) + '<polygon points="47,86 52,86 49.5,91" fill="#e98a9a"/><ellipse cx="34" cy="108" rx="14" ry="7" fill="#fff4e3"/><ellipse cx="62" cy="108" rx="14" ry="7" fill="#fff4e3"/><text class="hb-ssz" x="78" y="38" font-size="22" font-weight="800" fill="#5b7fd6">Z</text><text class="hb-ssz hb-ssz2" x="96" y="22" font-size="17" font-weight="800" fill="#5b7fd6">z</text></svg>';
      return '<svg viewBox="0 0 160 190" overflow="visible"><path d="M122,170 C158,166 158,128 138,124" fill="none" stroke="' + d + '" stroke-width="12" stroke-linecap="round"/><ellipse cx="80" cy="140" rx="40" ry="44" fill="' + c + '"/><ellipse cx="80" cy="150" rx="22" ry="30" fill="#fff4e3"/><path d="M48,128 q8,6 6,18 M112,128 q-8,6 -6,18" fill="none" stroke="' + d + '" stroke-width="5" stroke-linecap="round" opacity=".7"/><ellipse cx="60" cy="182" rx="15" ry="8" fill="#fff4e3"/><ellipse cx="100" cy="182" rx="15" ry="8" fill="#fff4e3"/><polygon points="44,50 48,14 74,38" fill="' + c + '"/><polygon points="116,50 112,14 86,38" fill="' + c + '"/><polygon points="50,44 52,26 66,38" fill="#f7c6c6"/><polygon points="110,44 108,26 94,38" fill="#f7c6c6"/><circle cx="80" cy="72" r="38" fill="' + c + '"/><path d="M80,36 v12 M66,38 l3,10 M94,38 l-3,10" stroke="' + d + '" stroke-width="4" stroke-linecap="round"/><ellipse cx="80" cy="86" rx="16" ry="12" fill="#fff4e3"/>' + eyeF(64, 68, true) + eyeF(96, 68, true) + oldBits(64, 96, 68) + '<polygon points="76,80 84,80 80,86" fill="#e98a9a"/>' + oldBeard(false) + '<path d="M80,86 q-6,8 -12,2 M80,86 q6,8 12,2" fill="none" stroke="#7a4a2a" stroke-width="2" stroke-linecap="round"/><path d="M58,84 l-22,-4 M58,90 l-22,4 M102,84 l22,-4 M102,90 l22,4" stroke="#8a6a4a" stroke-width="1.5"/>' + (mode === "tap" ? '<g transform="translate(120,96)"><g class="hb-tpaw"><ellipse rx="13" ry="16" fill="' + c + '"/><ellipse cx="0" cy="4" rx="7" ry="6" fill="#f7c6c6"/><circle cx="-5" cy="-6" r="2.6" fill="#f7c6c6"/><circle cx="0" cy="-8" r="2.6" fill="#f7c6c6"/><circle cx="5" cy="-6" r="2.6" fill="#f7c6c6"/></g></g>' : "") + oldCane() + "</svg>";
    };
    var DOGF = function (mode) {
      var c = OLDP ? "#eceef2" : "#ffffff", d = OLDP ? "#9aa1ad" : "#c3c9d3", sl = mode === "sleep";
      if (sl) return '<svg viewBox="0 0 170 120" overflow="visible"><ellipse cx="86" cy="90" rx="64" ry="26" fill="' + c + '" stroke="#dde2ea" stroke-width="2"/><ellipse cx="110" cy="80" rx="22" ry="14" fill="' + d + '" opacity=".85"/><path d="M146,86 q18,-10 12,-30" fill="none" stroke="' + d + '" stroke-width="10" stroke-linecap="round"/><circle cx="48" cy="78" r="28" fill="' + c + '" stroke="#dde2ea" stroke-width="2"/><ellipse cx="24" cy="88" rx="12" ry="20" fill="' + d + '" transform="rotate(14 24 88)"/><ellipse cx="72" cy="88" rx="12" ry="20" fill="' + d + '" transform="rotate(-14 72 88)"/>' + eyeF(38, 76, false) + eyeF(60, 76, false) + '<ellipse cx="49" cy="90" rx="12" ry="8" fill="#f6f7fa" stroke="#e3e7ee" stroke-width="1.5"/><ellipse cx="49" cy="86" rx="5" ry="4" fill="#3b2a22"/><ellipse cx="36" cy="108" rx="14" ry="7" fill="#fff" stroke="#dde2ea" stroke-width="1.5"/><ellipse cx="64" cy="108" rx="14" ry="7" fill="#fff" stroke="#dde2ea" stroke-width="1.5"/><text class="hb-ssz" x="80" y="36" font-size="22" font-weight="800" fill="#5b7fd6">Z</text><text class="hb-ssz hb-ssz2" x="98" y="20" font-size="17" font-weight="800" fill="#5b7fd6">z</text></svg>';
      return '<svg viewBox="0 0 160 190" overflow="visible"><ellipse cx="80" cy="140" rx="42" ry="44" fill="' + c + '" stroke="#dde2ea" stroke-width="2"/><ellipse cx="62" cy="130" rx="16" ry="20" fill="' + d + '" opacity=".85"/><ellipse cx="60" cy="182" rx="15" ry="8" fill="#fff" stroke="#dde2ea" stroke-width="1.5"/><ellipse cx="100" cy="182" rx="15" ry="8" fill="#fff" stroke="#dde2ea" stroke-width="1.5"/><path d="M122,170 q22,-6 20,-30" fill="none" stroke="' + d + '" stroke-width="10" stroke-linecap="round"/><circle cx="80" cy="72" r="36" fill="' + c + '" stroke="#dde2ea" stroke-width="2"/><ellipse cx="42" cy="78" rx="14" ry="28" fill="' + d + '" transform="rotate(10 42 78)"/><ellipse cx="118" cy="78" rx="14" ry="28" fill="' + d + '" transform="rotate(-10 118 78)"/><ellipse cx="80" cy="50" rx="10" ry="8" fill="' + d + '" opacity=".7"/>' + eyeF(64, 68, true) + eyeF(96, 68, true) + oldBits(64, 96, 68) + '<ellipse cx="80" cy="88" rx="16" ry="12" fill="#f6f7fa" stroke="#e3e7ee" stroke-width="1.5"/><ellipse cx="80" cy="82" rx="7" ry="5" fill="#3b2a22"/><path d="M80,87 v6 M72,94 q8,6 16,0" fill="none" stroke="#7a5a52" stroke-width="2" stroke-linecap="round"/><ellipse cx="80" cy="98" rx="5" ry="6" fill="#ef7f8f"/>' + oldBeard(true) + oldCane() + '</svg>';
    };
    var DOG = function () {
      var c = "#ffffff", d = "#cdd2da";
      return '<svg viewBox="0 0 190 130" width="176" height="120" xmlns="http://www.w3.org/2000/svg">'
        + '<g><animateTransform attributeName="transform" type="rotate" values="-20 36 70;22 36 70;-20 36 70" dur="0.22s" repeatCount="indefinite"/><path d="M40 72 C 18 70 10 50 20 36 C 26 30 32 38 28 46 C 26 54 32 62 46 64 Z" fill="' + d + '"/></g>'
        + leg(64, 90, 0.34, -30, 30, 0).replace(/CLR/g, d).replace(/PAW/g, "#fff") + leg(112, 90, 0.34, 30, -30, 0).replace(/CLR/g, d).replace(/PAW/g, "#fff")
        + '<ellipse cx="88" cy="76" rx="50" ry="28" fill="' + c + '" stroke="#dde2ea" stroke-width="2"/><ellipse cx="72" cy="64" rx="20" ry="14" fill="' + d + '" opacity=".85"/>'
        + leg(78, 92, 0.34, 30, -30, 0).replace(/CLR/g, c).replace(/PAW/g, "#fff") + leg(124, 92, 0.34, -30, 30, 0).replace(/CLR/g, c).replace(/PAW/g, "#fff")
        + '<circle cx="142" cy="56" r="28" fill="' + c + '" stroke="#dde2ea" stroke-width="2"/><g><animateTransform attributeName="transform" type="rotate" values="-14 126 44;14 126 44;-14 126 44" dur="0.22s" repeatCount="indefinite"/><ellipse cx="122" cy="62" rx="12" ry="24" fill="' + d + '" transform="rotate(14 122 62)"/></g><g><animateTransform attributeName="transform" type="rotate" values="12 160 40;-12 160 40;12 160 40" dur="0.22s" repeatCount="indefinite"/><ellipse cx="160" cy="52" rx="10" ry="20" fill="' + d + '" transform="rotate(-18 160 52)"/></g>'
        + '<ellipse cx="160" cy="66" rx="16" ry="12" fill="#f6f7fa" stroke="#e3e7ee" stroke-width="1.5"/><ellipse cx="172" cy="62" rx="6.5" ry="5" fill="#3b2a22"/><circle cx="146" cy="52" r="5" fill="#222"/><circle cx="163" cy="50" r="5" fill="#222"/><circle cx="147.6" cy="50.4" r="1.7" fill="#fff"/><circle cx="164.6" cy="48.4" r="1.7" fill="#fff"/><path d="M168 74 q-6 4 -14 0" stroke="#7a4a2a" stroke-width="1.8" fill="none"/><ellipse cx="160" cy="80" rx="7" ry="10" fill="#f4838f"><animate attributeName="ry" values="8;13;8" dur="0.3s" repeatCount="indefinite"/></ellipse><ellipse cx="136" cy="66" rx="6" ry="3.4" fill="#f4a0a0" opacity=".65"/></svg>';
    };
    function start(pv) {
      if (ss || !tokGet()) return; PVON = !!pv;
      ss = document.createElement("div"); ss.className = "hb-ss"; document.body.appendChild(ss); document.body.classList.add("hb-sson");
      var hs = "", PC = ["#2f9e8f", "#e0709a", "#e9a23b", "#5b7fd6", "#8a63c9", "#3fae5c", "#ef6a7e"], PAW = function (c) { return '<svg viewBox="0 0 64 64" width="100%" height="100%"><g fill="' + c + '"><ellipse cx="32" cy="42" rx="15" ry="12"/><ellipse cx="12" cy="27" rx="6.5" ry="9"/><ellipse cx="25" cy="15" rx="6.5" ry="9"/><ellipse cx="39" cy="15" rx="6.5" ry="9"/><ellipse cx="52" cy="27" rx="6.5" ry="9"/></g></svg>'; }; var GC = 5, GR = 6; for (var hi = 0; hi < GC * GR; hi++) { var gx = hi % GC, gy = Math.floor(hi / GC), px = (gx + 0.15 + Math.random() * 0.7) / GC * 100, py = (gy + 0.15 + Math.random() * 0.7) / GR * 100, sz = hi % 8 === 0 ? 20 + Math.random() * 10 : 26 + Math.random() * 22, dur = (3 + Math.random() * 5).toFixed(1), dl = (Math.random() * 8).toFixed(1); hs += '<span class="hb-ssfh' + (hi % 8 === 0 ? "" : " hb-ssfp") + '" style="left:' + px.toFixed(1) + "%;top:" + py.toFixed(1) + "%;font-size:" + sz.toFixed(0) + "px;width:" + sz.toFixed(0) + "px;height:" + sz.toFixed(0) + "px;-webkit-animation-duration:" + dur + "s;animation-duration:" + dur + "s;-webkit-animation-delay:-" + dl + "s;animation-delay:-" + dl + 's">' + (hi % 8 === 0 ? "❤" : '<i style="display:block;width:100%;height:100%;-webkit-transform:rotate(' + Math.round(Math.random() * 70 - 35) + "deg);transform:rotate(" + Math.round(Math.random() * 70 - 35) + 'deg)">' + PAW(PC[hi % PC.length]) + "</i>") + "</span>"; }
      ss.innerHTML = hs + '<div class="hb-ssi hb-ssi0"><div class="hb-ssfl"><div class="hb-ssff"><img src="lotus-logo-full.png" alt="Lotus Assist"></div><div class="hb-ssfb"><img class="hb-ssfi" src="lotus-icon.png" alt=""><b>Vet Assist</b></div></div></div>';
      var petsInit = function () {
        ss.insertAdjacentHTML("beforeend", '<div class="hb-ssrun hb-sscat">' + CAT() + '</div><div class="hb-ssfr" data-hb-ssfr hidden></div><div class="hb-ssrun hb-ssdog">' + DOG() + '</div><div class="hb-ssheart" data-hb-hh>♥</div>');
      var cat = ss.querySelector(".hb-sscat"), dog = ss.querySelector(".hb-ssdog"), hh = ss.querySelector("[data-hb-hh]"), t = 0, dir = 1, cx = -200, lane = 0.62, vx = 6;
      OLDP = false; var fr = ss.querySelector("[data-hb-ssfr]"), ph = "chase", pt = Date.now(), SEQ = { gather: 4200, watch: 8000, tap: 4600, sleep: 20000, wake: 2600 }, CRK = '<svg class="hb-sscrk" viewBox="0 0 100 100" preserveAspectRatio="none">' + [[0, "M50,46 L44,38 L40,30 M50,46 L58,40 L66,36 M50,46 L47,54 L43,62"], [0.9, "M44,38 L36,36 L28,38 M58,40 L60,30 L64,22 M47,54 L55,58 L62,66 M50,46 L52,36 L50,26"], [1.8, "M40,30 L34,22 L30,12 M66,36 L76,34 L88,38 M43,62 L36,70 L28,80 M60,30 L70,24 M62,66 L72,70 L84,66 M36,36 L26,30 L16,32 M28,38 L18,44"], [2.7, "M30,12 L24,4 M88,38 L96,30 M28,80 L20,90 M84,66 L94,74 M16,32 L6,28 M18,44 L8,52 M64,22 L66,10"]].map(function (g) { return '<path pathLength="1" d="' + g[1] + '" class="hb-crk0" style="animation-delay:' + g[0] + 's;-webkit-animation-delay:' + g[0] + 's"/><path pathLength="1" d="' + g[1] + '" class="hb-crk1" style="animation-delay:' + g[0] + 's;-webkit-animation-delay:' + g[0] + 's"/>'; }).join("") + "</svg>";
      var OLDX_C = '<path d="M130,73 q8,20 16,0 q-8,6 -16,0" fill="#f4f4f6" stroke="#b9bec8" stroke-width="1.2"/><g transform="translate(160,76)"><g class="hb-canetap"><path d="M0,52 L0,6 q0,-12 -10,-12" fill="none" stroke="#7a4b24" stroke-width="5" stroke-linecap="round"/></g></g>', OLDX_D = '<path d="M132,80 q10,22 20,0 q-10,7 -20,0" fill="#f4f4f6" stroke="#b9bec8" stroke-width="1.2"/><g transform="translate(170,80)"><g class="hb-canetap"><path d="M0,48 L0,6 q0,-12 -10,-12" fill="none" stroke="#7a4b24" stroke-width="5" stroke-linecap="round"/></g></g>';
      var bc = document.createElement("div"), bd = document.createElement("div"); bc.className = "hb-ssrun hb-ssbb"; bd.className = "hb-ssrun hb-ssbb"; bc.style.display = bd.style.display = "none"; ss.appendChild(bc); ss.appendChild(bd);
      var frame = function (m1, m2) {
        var bb = ""; if (OLDP) { var o0 = OLDP; OLDP = false; bb = '<div class="hb-ssfc hb-baby">' + CATF(m1 === "tap" ? "sit" : m1) + '</div><div class="hb-ssfc hb-baby">' + DOGF(m2) + "</div>"; OLDP = o0; }
        fr.innerHTML = '<div class="hb-ssfc">' + CATF(m1) + "</div>" + bb + '<div class="hb-ssfc">' + DOGF(m2) + "</div>";
      };
      var enter = function (p) {
        ph = p; pt = Date.now();
        if (p === "gather") { cat.style.opacity = 0; dog.style.opacity = 0; bc.style.opacity = 0; bd.style.opacity = 0; hh.style.opacity = 0; frame("sit", "sit"); fr.hidden = false; fr.className = "hb-ssfr hb-in"; }
        else if (p === "watch") { fr.className = "hb-ssfr"; }
        else if (p === "tap") { frame("tap", "sit"); ss.insertAdjacentHTML("beforeend", CRK); fr.insertAdjacentHTML("beforeend", '<span class="hb-ssrip"></span><span class="hb-ssrip hb-ssr2"></span><span class="hb-ssrip hb-ssr3"></span>'); }
        else if (p === "sleep") { fr.className = "hb-ssfr hb-sl"; frame("sleep", "sleep"); if (!OLDP) fr.insertAdjacentHTML("beforeend", '<div class="hb-sscap">سال‌ها گذشت…</div>'); }
        else if (p === "wake") { OLDP = true; fr.className = "hb-ssfr"; frame("sit", "sit"); }
        else if (p === "chase") { bc.style.display = bd.style.display = OLDP ? "" : "none"; if (OLDP) { cat.innerHTML = CAT().replace(/<\/svg>\s*$/, OLDX_C + "</svg>"); dog.innerHTML = DOG().replace(/<\/svg>\s*$/, OLDX_D + "</svg>"); bc.innerHTML = CAT(); bd.innerHTML = DOG(); } fr.hidden = true; fr.innerHTML = ""; var ck = ss.querySelector(".hb-sscrk"); if (ck) ck.remove(); var flt = OLDP ? "grayscale(.6) brightness(1.1) sepia(.15)" : ""; cat.style.webkitFilter = flt; cat.style.filter = flt; dog.style.webkitFilter = flt; dog.style.filter = flt; cat.style.opacity = 1; dog.style.opacity = 1; bc.style.opacity = 1; bd.style.opacity = 1; dir = 1; cx = -200; t = 0; vx = OLDP ? 2.2 : 6; }
      };
      return function () {
        if (ph !== "chase") { var nw = Date.now(), el = nw - pt; if (el > SEQ[ph]) enter({ gather: "watch", watch: "tap", tap: "sleep", sleep: "wake", wake: "chase" }[ph]); return; }
        if (!OLDP && Date.now() - pt > 45000) { enter("gather"); return; }
        var W = window.innerWidth, H = window.innerHeight; t += 1; cx += vx * dir;
        var gap = 190, dx = cx - dir * gap, by = Math.abs(Math.sin(t / 3.2)) * 12, dyb = Math.abs(Math.sin(t / 3.2 + 1)) * 14, y = H * lane;
        var place = function (el, x, yy, flip) { el.style.left = x + "px"; el.style.top = yy + "px"; var tf = "scaleX(" + (flip ? -1 : 1) + ")"; el.style.webkitTransform = tf; el.style.transform = tf; };
        place(cat, cx, y - by - 100, dir < 0); place(dog, dx, y - dyb - 100, dir < 0);
        if (OLDP) { var pb = function (el, x, yy, fl) { el.style.left = (x + (fl ? 88 : 0)) + "px"; el.style.top = yy + "px"; var tf = "scale(" + (fl ? -0.5 : 0.5) + ",0.5)"; el.style.webkitTransform = tf; el.style.transform = tf; }; pb(bc, dx - dir * 125, y - 40 - Math.abs(Math.sin(t / 2.6 + 2)) * 8, dir < 0); pb(bd, dx - dir * 215, y - 40 - Math.abs(Math.sin(t / 2.6 + 3)) * 8, dir < 0); }
        hh.style.left = (cx + dx) / 2 + 60 + "px"; hh.style.top = (y - 130 - Math.sin(t / 5) * 10) + "px"; hh.style.opacity = (Math.sin(t / 5) + 1) / 2;
        if ((dir > 0 && dx - (OLDP ? 260 : 0) > W + 40) || (dir < 0 && dx + (OLDP ? 260 : 0) < -240)) { dir = -dir; lane = 0.45 + Math.random() * 0.35; cx = dir > 0 ? -200 : W + 200; vx = (5 + Math.random() * 3) * (OLDP ? 0.4 : 1); }
      };
      };
      var FAMILY = function () { return '<div class="hb-ssfam hb-scn"><div class="hb-ssft">نرم‌افزارهای <bdi dir="ltr">Lotus</bdi></div>' + [["🩺", "Vet Assist", "مدیریت کلینیک و بیمارستان دامپزشکی"], ["🧪", "Lab Assist", "مدیریت آزمایشگاه"], ["🍽", "Food Assist", "مدیریت رستوران و آشپزخانه"], ["🏋️", "Gym Assist", "مدیریت باشگاه و اعضا"]].map(function (x, i) { return '<div class="hb-ssfc2" style="animation-delay:' + (i * 0.9) + 's;-webkit-animation-delay:' + (i * 0.9) + 's"><span>' + x[0] + "</span><div><b>" + x[1] + "</b><small>" + x[2] + "</small></div></div>"; }).join("") + '<div class="hb-ssfs">Lotus · هر صنف، یک نرم‌افزار</div></div>'; };
      var SLG = ["شخصی‌سازی برای کسب‌وکار شما", "پشتیبانی شبانه‌روزی Lotus", "همه‌چیز در یک جا", "همیشه به‌روز، از هر دستگاه", "آنلاین، یا نصب روی سرور داخلی خودتان", "طراحی‌شده توسط تیم Lotus"];
      var LOTUS = function () {
        var pet = function (r, sc, d, cls) { return '<path class="hb-ltp ' + cls + '" style="--r:' + r + 'deg;--s:' + sc + ";--d:" + d + 's" d="M0,0 C-36,-40 -32,-112 0,-156 C32,-112 36,-40 0,0 Z"/>'; };
        var back = [[-64, 1, 0.6], [64, 1, 0.6], [-38, 1.08, 1.2], [38, 1.08, 1.2], [0, 1.16, 1.8]], front = [[-50, 0.8, 2.6], [50, 0.8, 2.6], [-20, 0.92, 3.4], [20, 0.92, 3.4]], pt = "";
        for (var k = 0; k < 18; k++) pt += '<i class="hb-ltd" style="left:' + ((k * 37 + 11) % 96) + "%;animation-delay:-" + ((k * 3.1) % 17).toFixed(1) + "s;animation-duration:" + (13 + (k % 6) * 2.5) + 's"></i>';
        return '<div class="hb-lt hb-scn"><div class="hb-ltsky"></div>' + pt
          + '<svg class="hb-ltsv" viewBox="0 0 400 330" aria-hidden="true"><defs><linearGradient id="ltB" x1="0" y1="0" x2="0" y2="-1"><stop offset="0" stop-color="#2c1580"/><stop offset="1" stop-color="#8a4de8"/></linearGradient><linearGradient id="ltF" x1="0" y1="0" x2="0" y2="-1"><stop offset="0" stop-color="#5230c8"/><stop offset="1" stop-color="#c9a2ff"/></linearGradient><radialGradient id="ltG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#9d6bff" stop-opacity=".55"/><stop offset="1" stop-color="#9d6bff" stop-opacity="0"/></radialGradient></defs>'
          + '<ellipse class="hb-ltgl" cx="200" cy="262" rx="190" ry="34" fill="url(#ltG)"/><ellipse cx="78" cy="268" rx="64" ry="11" fill="#0f6a78" opacity=".75"/><ellipse cx="330" cy="272" rx="58" ry="10" fill="#0f6a78" opacity=".7"/><ellipse cx="270" cy="286" rx="40" ry="7" fill="#0b5666" opacity=".6"/>'
          + '<g class="hb-ltfl" transform="translate(200 262)"><g class="hb-ltb">' + back.map(function (b) { return pet(b[0], b[1], b[2], "hb-ltpb"); }).join("") + '</g><g class="hb-ltf">' + front.map(function (b) { return pet(b[0], b[1], b[2], "hb-ltpf"); }).join("") + "</g></g></svg>"
          + '<div class="hb-ltwv"><span></span><span></span><span></span></div><div class="hb-ltttl"><b>Lotus <em>Assist</em></b></div>'
          + '<div class="hb-ltt"><p class="hb-ltl" style="animation-delay:20s">هر کسب‌وکار، مثل نیلوفر، آرام و محکم رشد می‌کند.</p><p class="hb-ltl" style="animation-delay:32s">نرم‌افزار تخصصی هر صنف، متناسب با کار شما.</p><p class="hb-ltl" style="animation-delay:44s" dir="ltr">Vet Assist · Lab Assist · Food Assist · Gym Assist</p><p class="hb-ltl" style="animation-delay:56s" dir="ltr">lotusassist.ir</p></div></div>';
      };
      var CREDITS = function () {
        var h = function (t) { return '<h3>' + t + "</h3>"; }, pp = function (t) { return "<p>" + t + "</p>"; };
        return '<div class="hb-sscr hb-scn"><div class="hb-sscfix"><img class="hb-sscl" src="lotus-logo-full.png" alt="Lotus Assist"></div><div class="hb-sscroll"><div class="hb-sscri">'
          + h("درباره Lotus") + pp("Lotus مجموعه‌ای از نرم‌افزارهای تخصصی مدیریت کسب‌وکار است؛ هر نرم‌افزار برای یک صنف، با زبان و فرایند کار همان صنف.")
          + h("نرم‌افزارها") + pp("<bdi dir=\"ltr\">Vet Assist</bdi> · مدیریت کلینیک و بیمارستان دامپزشکی") + pp("<bdi dir=\"ltr\">Lab Assist</bdi> · مدیریت آزمایشگاه") + pp("<bdi dir=\"ltr\">Food Assist</bdi> · مدیریت رستوران و آشپزخانه") + pp("<bdi dir=\"ltr\">Gym Assist</bdi> · مدیریت باشگاه و اعضا")
          + h("شخصی‌سازی") + pp("بخش‌ها، نقش‌ها و دسترسی‌ها، فرم‌ها، تعرفه‌ها، گزارش‌ها و چاپ‌ها مطابق کار هر مجموعه ساخته می‌شود.")
          + h("آنلاین یا روی سرور داخلی") + pp("نرم‌افزار می‌تواند آنلاین و از هر دستگاه استفاده شود، یا روی سرور محلی خود مجموعه نصب شود و فقط در شبکهٔ داخلی کار کند.")
          + h("پشتیبانی شبانه‌روزی") + pp("تیم پشتیبانی Lotus ۲۴ ساعته و در همهٔ روزهای هفته در کنار شماست.")
          + h("طراحی و توسعه") + pp("این نرم‌افزار توسط تیم <bdi dir=\"ltr\">Lotus</bdi> طراحی و ساخته شده است.")
          + h("درخواست دمو") + pp("برای دیدن نسخهٔ نمایشی و گفتگو دربارهٔ نیاز مجموعهٔ شما، با تیم Lotus در تماس باشید.")
          + pp("<bdi dir=\"ltr\">lotusassist.ir</bdi>")
          + '<div class="hb-sscre">Lotus</div></div></div></div>';
      };
      var si = 0, sStart = Date.now(), scTick = null, card = ss.querySelector(".hb-ssi0");
      var sceneGo = function (i) {
        [].slice.call(ss.children).forEach(function (c) { if (!c.classList.contains("hb-ssfh") && !c.classList.contains("hb-ssi") && !c.classList.contains("hb-sspv")) c.remove(); });
        si = i % 6; sStart = Date.now(); scTick = null; card.style.display = (si === 4 || si === 5) ? "none" : "";
        if (si === 0) { scTick = petsInit(); }
        else if (si === 1) { ss.insertAdjacentHTML("beforeend", FAMILY()); }
        else if (si === 2) { ss.insertAdjacentHTML("beforeend", '<div class="hb-ssslg hb-scn"><span data-hb-slg></span></div>'); var sl = ss.querySelector("[data-hb-slg]"), li = -1; scTick = function () { var k = Math.floor((Date.now() - sStart) / 6000) % SLG.length; if (k !== li) { li = k; sl.textContent = SLG[k]; sl.className = "hb-slgin"; void sl.offsetWidth; sl.className = "hb-slgin hb-slgrun"; } }; }
        else if (si === 3) { ss.insertAdjacentHTML("beforeend", '<div class="hb-ssstat hb-scn"><div class="hb-ssclk" data-hb-sclk></div><div class="hb-ssdt" data-hb-sdt></div><div class="hb-ssst" data-hb-sst></div></div>'); var ck2 = ss.querySelector("[data-hb-sclk]"), dt = ss.querySelector("[data-hb-sdt]"), st2 = ss.querySelector("[data-hb-sst]"), lastS = 0; scTick = function () { var nw = Date.now(); if (nw - lastS < 1000) return; lastS = nw; try { ck2.textContent = toolFa(shNow()); dt.textContent = wdOf(isoNow()) + " " + jLabel(isoNow()); var te = todayEntries(), nWait = te.wait.length, nAll = te.wait.length + te.done.length, nOpen = invItems.filter(function (v) { return v.status === "pending" || v.status === "partial"; }).length; st2.innerHTML = '<div><b>' + toolFa(nAll) + "</b><span>مراجعین امروز</span></div><div><b>" + toolFa(nWait) + "</b><span>در انتظار</span></div><div><b>" + toolFa(nOpen) + "</b><span>فاکتور باز</span></div>"; } catch (e) {} }; }
        else if (si === 4) { ss.insertAdjacentHTML("beforeend", CREDITS()); }
        else if (si === 5) { ss.insertAdjacentHTML("beforeend", LOTUS()); }
      };
      sceneGo(0);
      if (pv) {
        var SN = ["🐾 ماجرای حیوان‌ها", "🏢 خانواده Lotus", "💬 شعارها", "📊 آمار", "🎬 تیتراژ", "🪷 نیلوفر آبی"];
        ss.insertAdjacentHTML("beforeend", '<div class="hb-sspv" dir="rtl"><button type="button" data-pv="next" aria-label="بعدی">◀ بعدی</button><b data-pv-n></b><button type="button" data-pv="prev" aria-label="قبلی">قبلی ▶</button><button type="button" class="hb-sspvx" data-pv="x">✕ خروج</button></div>');
        var pb = ss.querySelector(".hb-sspv"), pn = pb.querySelector("[data-pv-n]"), lab = function () { pn.textContent = SN[si] + " · " + (si + 1) + "/" + SN.length; };
        lab(); pb.addEventListener("click", function (e) { var b = e.target.closest("[data-pv]"); if (!b) return; var k = b.getAttribute("data-pv"); if (k === "x") { stop(); return; } sceneGo(si + (k === "next" ? 1 : SN.length - 1)); lab(); });
      }
      tm = setInterval(function () { if (!PVON && Date.now() - sStart > 180000) { sceneGo(si + 1); return; } if (scTick) scTick(); }, 40);
    }
    setInterval(function () { if (!ss && Date.now() - last > IDLE) start(); }, 15000);
  })();
  function repBox() { return q("[data-hb-repbox]"); }
  function repMonths() { var t = jToday(), y = +t[0], m = +t[1], out = []; while (y > 1405 || (y === 1405 && m >= 7)) { out.push([y, m]); m--; if (m < 1) { m = 12; y--; } } return out.length ? out : [[1405, 7]]; }   // گزارش از مهر ۱۴۰۵ به بعد
  var repD = "";
  function repFull() { return can("c_repall") || (!SECP && can("rep_dr")); }
  function repMyName() { var n = (meGet() || {}).name || ""; if (!n) { try { n = localStorage.getItem("dm_hb_user") || ""; } catch (e) {} } return n; }
  function repEnter() {
    var bx = repBox(); if (!bx) return; if (!repFull()) repMode = "d"; else if ((repMode === "k" || repMode === "f") && (SECP || !can("rep_dr"))) repMode = "d"; var ms = repMonths(); if (!repM) repM = ms[0].join("-"); if (!repD) repD = isoNow();
    var fullDr = !SECP && can("rep_dr"), modes = !repFull() ? "" : '<div class="seg hb-repmode"><button type="button" class="btn small ' + (repMode === "d" ? "primary" : "ghost") + '" data-hb-repmode="d">📆 روزانه</button><button type="button" class="btn small ' + (repMode === "m" ? "primary" : "ghost") + '" data-hb-repmode="m">📊 کلی (ماهانه)</button><button type="button" class="btn small ' + (repMode === "k" ? "primary" : "ghost") + '" data-hb-repmode="k">👩‍⚕️ گزارش کار</button><button type="button" class="btn small ' + (repMode === "f" ? "primary" : "ghost") + '" data-hb-repmode="f">🗂 هر پرونده</button></div>'; if (modes && !fullDr) modes = modes.replace(/<button[^>]*data-hb-repmode="[kf]"[^>]*>[^<]*<\/button>/g, "");
    if (repMode === "d") {
      var td0 = isoNow(), opts = ""; for (var k = 0; k < 60; k++) { var dd = isoPlus(td0, -k); opts += '<option value="' + dd + '"' + (dd === repD ? " selected" : "") + ">" + (k === 0 ? "امروز · " : k === 1 ? "دیروز · " : "") + wdOf(dd) + " " + jLabel(dd) + "</option>"; }
      bx.innerHTML = '<div class="hb-ptform">' + modes + '<h3 class="hb-pth">' + (!repFull() ? "🔒 گزارش من · بستن صندوق" : SECP ? "🔒 بستن صندوق" : "📆 گزارش روزانه") + '</h3><div class="hb-rdsw"><select data-hb-rdsel aria-label="روز گزارش">' + opts + '</select></div><div data-hb-repout><p class="hb-qmsg">در حال بارگذاری…</p></div></div>';
      return repLoadD();
    }
    bx.innerHTML = '<div class="hb-ptform">' + modes + (repMode === "f" ? '<div data-hb-repfile></div></div>' : '<h3 class="hb-pth">' + (repMode === "k" ? "👩‍⚕️ گزارش کار دکتر" : "📊 گزارش کلی ماهانه") + '</h3>' + (repMode === "k" ? '<div class="fld"><select data-hb-repdoc><option value="">— انتخاب دکتر —</option>' + (repDocs || []).map(function (n) { return '<option value="' + esc(n) + '"' + (n === repDoc ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select></div>" : "") + '<div class="fld"><select data-hb-repm>' + ms.map(function (x) { var k = x.join("-"); return '<option value="' + k + '"' + (k === repM ? " selected" : "") + ">" + MON[x[1] - 1] + " " + toolFa(x[0]) + "</option>"; }).join("") + '</select></div><div data-hb-repout><p class="hb-qmsg">در حال بارگذاری…</p></div></div>');
    if (repMode === "f") return repFileInit(); if (repMode === "k") return repLoadK(); repLoad();
  }
  function repSplitHtml(l) {
    var tr = 0, ph = 0, sp = 0, ds = 0, tx = 0, tot = 0, nt = 0, np = 0;
    (l || []).forEach(function (v) { if (v.status === "void") return; ds += Number(v.disc) || 0; tx += Number(v.tax) || 0; tot += Number(v.total) || 0; (v.items || []).forEach(function (x) { var a = (Number(x.qty) || 0) * (Number(x.price) || 0); if (x.item && isShopIt(itemById(x.item))) { sp += a; } else if (x.item) { ph += a; np++; } else { tr += a; nt++; } }); });
    if (!tr && !ph && !sp) return "";
    return '<div class="hb-rdbox hb-rdsplit"><h4>📊 درآمد به تفکیک بخش</h4><div><span>🩺 درمان و خدمات</span><b>' + money(tr) + '</b></div><div><span>💊 داروخانه (فروش دارو)</span><b>' + money(ph) + "</b></div>" + (sp ? '<div><span>🛍 پت‌شاپ</span><b>' + money(sp) + "</b></div>" : "") + (ds ? '<div><span>تخفیف</span><b>- ' + money(ds) + "</b></div>" : "") + (tx ? "<div><span>مالیات</span><b>" + money(tx) + "</b></div>" : "") + '<div class="hb-rdsum"><span>جمع فاکتورها</span><b>' + money(tot) + "</b></div></div>";
  }
  function repLoadD() {
    var bx = repBox(), out = bx.querySelector("[data-hb-repout]"), d = repD, td = isoNow();
    out.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    var need = !SECP && can("rep_dr") && !ptItems.length; var pr = need ? api({ a: "patList", t: tokGet() }) : Promise.resolve(null);
    Promise.all([api({ a: "invList", t: tokGet(), from: shIso(shDn(d) - 30) }), pr, api({ a: "payList", t: tokGet(), from: d, to: d })]).then(function (r) {
      var j = r[0]; if (r[1] && r[1].ok) { ptItems = r[1].items || []; ptLoaded = true; }
      if (d !== repD) return;
      if (!j.ok) { out.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; }
      if (!repFull() && !!repMyName() && r[2] && r[2].ok) {   // v46: دفتر پرداخت‌ها؛ سرور فقط دریافتی‌های خود کاربر را برمی‌گرداند
        var pi = r[2].items || [], pm = {}, pn2 = {}, ptot = 0, ex = 0;
        pi.forEach(function (x) { var k = x.method || "نقد"; pm[k] = (pm[k] || 0) + x.amount; pn2[k] = (pn2[k] || 0) + 1; ptot += x.amount; }); ex = pm["نقد"] || 0;
        out.innerHTML = '<small class="hb-mut">فقط دریافتی‌هایی که با نام شما ثبت شده است.</small><div class="hb-rdbox hb-rdcash"><h4>💰 دریافتی‌های من در این روز</h4>' + (Object.keys(pm).length ? Object.keys(pm).map(function (k) { return "<div><span>" + esc(k) + ' <small class="hb-mut">· ' + toolFa(pn2[k]) + " دریافت</small></span><b>" + money(pm[k]) + "</b></div>"; }).join("") + '<div class="hb-rdsum"><span>جمع</span><b>' + money(ptot) + "</b></div>" : "<div><span>دریافتی ثبت نشده</span><b>۰</b></div>") + "</div>"
          + '<div class="hb-rdbox hb-rdcount"><h4>🧮 شمارش صندوق</h4><label><span>نقد شمارش‌شده</span><input type="text" inputmode="numeric" dir="ltr" data-hb-rdcnt data-exp="' + ex + '" placeholder="مبلغ نقد داخل صندوق"></label><div class="hb-rdcd" data-hb-rdcd>نقد طبق گزارش: ' + money(ex) + "</div></div>"
          + (pi.length ? '<h4 class="hb-pth2">فهرست دریافتی‌ها</h4><table class="hb-invt"><tr><th>ساعت</th><th>پت</th><th>روش</th><th>مبلغ</th></tr>' + pi.map(function (x) { return "<tr><td>" + toolFa(String(x.time || "").slice(11, 16)) + "</td><td>" + esc(x.name || "") + "</td><td>" + esc(x.method || "") + "</td><td>" + money(x.amount) + "</td></tr>"; }).join("") + "</table>" : "");
        return;
      }
      var ownOnly = !repFull() && !!repMyName(); if (ownOnly) { var myN = repMyName(); j.items = (j.items || []).filter(function (v) { return v.payBy === myN; }); }
      var l = (j.items || []).filter(function (v) { return v.date === d && v.status !== "void"; });
      var tot = 0, paid = 0, disc = 0, free = 0, tax = 0, by = {}, byN = {}, byU = {}, pts = {}, sv = {};
      l.forEach(function (v) { tot += v.total; paid += v.paid; disc += v.disc || 0; tax += v.tax || 0; if (v.status === "free") free++; pts[v.pkey || v.id] = 1; if (v.paid) { by[v.method || "نقد"] = (by[v.method || "نقد"] || 0) + v.paid; byN[v.method || "نقد"] = (byN[v.method || "نقد"] || 0) + 1; if (v.payBy) { var uu = byU[v.payBy] || (byU[v.payBy] = {}); uu[v.method || "نقد"] = (uu[v.method || "نقد"] || 0) + v.paid; } } (v.items || []).forEach(function (x) { var o = sv[x.name] || (sv[x.name] = { n: 0, s: 0 }); o.n += x.qty; o.s += x.qty * x.price; }); });
      if (r[2] && r[2].ok && r[2].all && (r[2].items || []).length) { byU = {}; r[2].items.forEach(function (x) { var u = x.by || "—", m = x.method || "نقد"; (byU[u] = byU[u] || {})[m] = ((byU[u] || {})[m] || 0) + x.amount; }); }   // v46: به تفکیک دریافت‌کننده از دفتر پرداخت‌ها
      var oldL = (j.items || []).filter(function (v) { return v.date < d && v.status !== "void" && v.paid && String(v.paidAt || "").slice(0, 10) === d; }), oby = {}, oSum = 0;
      oldL.forEach(function (v) { oby[v.method || "نقد"] = (oby[v.method || "نقد"] || 0) + v.paid; oSum += v.paid; });
      var opdBox = oldL.length ? '<div class="hb-rdbox hb-rdold"><h4>💳 پرداخت بدهی روزهای قبل <small class="hb-mut">(جزو درآمد همان روزها، نه این روز)</small></h4>' + Object.keys(oby).map(function (k) { return "<div><span>" + esc(k) + "</span><b>" + money(oby[k]) + "</b></div>"; }).join("") + "<div><span>جمع · " + toolFa(oldL.length) + " فاکتور</span><b>" + money(oSum) + "</b></div>" + oldL.map(function (v) { return '<div class="hb-rdoi"><span>' + esc(v.name) + " · " + esc(jLabel(v.date)) + "</span><b>" + money(v.paid) + "</b></div>"; }).join("") + '</div><div class="hb-rdbox hb-rdnq"><div><span>💰 جمع نقدینگی دریافتی این روز</span><b>' + money(paid + oSum) + "</b></div></div>" : "";
      var vis = {}; ptItems.forEach(function (x) { if (x.date === d) vis[x.pkey] = 1; });
      var html = (ownOnly ? '<small class="hb-mut">فقط دریافتی‌هایی که با نام شما ثبت شده است.</small>' : repSplitHtml(l)) + '<div class="hb-rdbox hb-rdcash"><h4>💰 صندوق (دریافتی این روز)</h4>' + (Object.keys(by).length ? Object.keys(by).map(function (k) { return "<div><span>" + esc(k) + ' <small class="hb-mut">· ' + toolFa(byN[k]) + " فاکتور</small></span><b>" + money(by[k]) + "</b></div>"; }).join("") : '<div><span>دریافتی ثبت نشده</span><b>—</b></div>') + '<div class="hb-rdtot"><span>جمع دریافتی</span><b>' + money(paid) + "</b></div></div>"
        + (!ownOnly && Object.keys(byU).length ? '<div class="hb-rdbox"><h4>👤 به تفکیک منشی</h4>' + Object.keys(byU).map(function (u) { return "<div><span>" + esc(u) + "</span><b>" + Object.keys(byU[u]).map(function (m) { return esc(m) + " " + money(byU[u][m]); }).join(" · ") + "</b></div>"; }).join("") + "</div>" : "")
        + '<div class="hb-rdbox hb-rdcount"><h4>🧮 شمارش صندوق</h4><label><span>نقد شمارش‌شده</span><input type="text" inputmode="numeric" dir="ltr" data-hb-rdcnt data-exp="' + ((by["نقد"] || 0) + (oby["نقد"] || 0)) + '" placeholder="مبلغ نقد داخل صندوق"></label><div class="hb-rdcd" data-hb-rdcd>نقد طبق گزارش: ' + money(by["نقد"] || 0) + "</div></div>"
        + '<div class="hb-rdbox"><h4>🧾 فاکتورهای این روز</h4><div><span>تعداد بیمار</span><b>' + toolFa(Object.keys(pts).length) + "</b></div><div><span>تعداد فاکتور</span><b>" + toolFa(l.length) + "</b></div><div><span>جمع فاکتورها</span><b>" + money(tot) + "</b></div>" + (disc ? "<div><span>جمع تخفیف‌ها</span><b>" + money(disc) + "</b></div>" : "") + (tax ? "<div><span>مالیات</span><b>" + money(tax) + "</b></div>" : "") + (free ? "<div><span>تخفیف کامل</span><b>" + toolFa(free) + " فاکتور</b></div>" : "") + '<div class="hb-rdd"><span>مانده (پرداخت‌نشده)</span><b>' + money(tot - paid) + "</b></div></div>";
      html = html.replace('<div class="hb-rdbox hb-rdcount">', opdBox + '<div class="hb-rdbox hb-rdcount">');
      if (!SECP && can("rep_dr")) {
        html += '<div class="hb-rdbox"><h4>🩺 مراجعه</h4><div><span>تعداد مراجعه (پرونده‌های متفاوت)</span><b>' + toolFa(Object.keys(vis).length) + "</b></div></div>";
        var top = Object.keys(sv).sort(function (a, b) { return sv[b].s - sv[a].s; });
        if (top.length) html += '<h4 class="hb-pth2">خدمات این روز</h4><table class="hb-invt"><tr><th>خدمت</th><th>تعداد</th><th>مبلغ</th></tr>' + top.map(function (k) { return "<tr><td>" + (svcIcon(k) ? svcIcon(k) + " " : "") + esc(k) + "</td><td>" + toolFa(sv[k].n) + "</td><td>" + money(sv[k].s) + "</td></tr>"; }).join("") + "</table>";
        html += drShare(l);
      }
      if (l.length) html += '<h4 class="hb-pth2">فهرست فاکتورها <small class="hb-mut">(برای دیدن ریز، لمس کنید)</small></h4>' + l.map(function (v) {
        var st = INV_ST[v.status] || [v.status, "pend"], fn1 = fnoOfPk(v.pkey);
        var det = (v.items || []).map(function (x) { return "<tr><td>" + (svcIcon(x.name) ? svcIcon(x.name) + " " : "") + esc(x.name) + "</td><td>" + toolFa(x.qty) + "</td><td>" + money(x.qty * x.price) + "</td></tr>"; }).join("");
        return '<button type="button" class="hb-rdrow" data-hb-rdinv="' + esc(v.id) + '"><span><b>' + esc(v.name) + "</b> · " + esc(v.owner || "") + '</span><em class="hb-st st-' + st[1] + '">' + st[0] + "</em><b>" + money(v.total) + '</b></button><div class="hb-rdd2" data-hb-rdd2 hidden><div class="hb-rdd2h">' + esc(v.id) + (fn1 ? " · پروندهٔ " + esc(fn1) : "") + '</div><table class="hb-invt"><tr><th>خدمت</th><th>تعداد</th><th>مبلغ</th></tr>' + det + "</table>" + (v.disc ? '<div class="hb-rdd2l"><span>تخفیف</span><span>− ' + money(v.disc) + "</span></div>" : "") + (v.tax ? '<div class="hb-rdd2l"><span>مالیات ۱۰٪</span><span>' + money(v.tax) + "</span></div>" : "") + '<div class="hb-rdd2l hb-rdd2t"><span>مبلغ کل</span><span>' + money(v.total) + "</span></div>" + (v.paid ? '<div class="hb-rdd2l"><span>پرداخت‌شده' + (v.method ? " · " + esc(v.method) : "") + (v.payBy ? " · " + esc(v.payBy) : "") + "</span><span>" + money(v.paid) + "</span></div>" : "") + (v.status !== "paid" && v.status !== "free" && v.total - v.paid > 0 ? '<div class="hb-rdd2l hb-rdd2m"><span>مانده</span><span>' + money(v.total - v.paid) + "</span></div>" : "") + "</div>";
      }).join("");
      if (l.length) html = '<div class="hb-printhd"><b>گزارش صندوق</b> · ' + esc(wdOf(d) + " " + jLabel(d)) + "</div>" + html + '<button type="button" class="btn small ghost hb-rdprint" data-hb-rdprint>🖨 چاپ / ذخیره PDF</button>';
      out.innerHTML = l.length ? html : (oldL.length ? opdBox : '') + '<p class="hb-qmsg">در این روز فاکتوری ثبت نشده است.</p>' + (Object.keys(vis).length && !SECP ? '<div class="hb-rdbox"><div><span>تعداد مراجعه</span><b>' + toolFa(Object.keys(vis).length) + "</b></div></div>" : "");
    });
  }
  document.addEventListener("input", function (e) {
    var t = e.target; if (!t || !t.hasAttribute || !t.hasAttribute("data-hb-rdcnt")) return; var dg = faDigits(t.value).replace(/[^0-9]/g, ""); t.value = dg ? grp3(dg) : ""; var o = t.parentNode.parentNode.querySelector("[data-hb-rdcd]"), ex = Number(t.getAttribute("data-exp")) || 0;
    if (!dg) { o.className = "hb-rdcd"; o.textContent = "نقد طبق گزارش: " + money(ex); return; } var df = Number(dg) - ex; o.className = "hb-rdcd " + (df === 0 ? "ok" : "bad"); o.textContent = df === 0 ? "✅ صندوق با گزارش برابر است" : (df > 0 ? "⚠️ " + money(df) + " بیشتر از گزارش" : "⚠️ " + money(-df) + " کمتر از گزارش");
  });
  document.addEventListener("click", function (e) { if (!(e.target.closest && e.target.closest("[data-hb-rdprint]"))) return; [].forEach.call(document.querySelectorAll("[data-hb-rdd2]"), function (x) { x.hidden = false; }); [].forEach.call(document.querySelectorAll(".hb-wdd"), function (x) { x.open = true; }); var h = document.documentElement; h.classList.add("hb-printrep"); var done = function () { h.classList.remove("hb-printrep"); window.removeEventListener("afterprint", done); }; window.addEventListener("afterprint", done); setTimeout(function () { try { window.print(); } catch (er) {} setTimeout(done, 1500); }, 50); });
  document.addEventListener("change", function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute("data-hb-rdsel")) { repD = t.value; repLoadD(); } });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-hb-rdinv]"); if (!b) return; var id = b.getAttribute("data-hb-rdinv"), nx = b.nextElementSibling, open = nx && nx.hasAttribute("data-hb-rdd2") && !nx.hidden;
    [].forEach.call(document.querySelectorAll("[data-hb-rdd2]"), function (x) { x.hidden = true; }); [].forEach.call(document.querySelectorAll(".hb-rdrow.open"), function (x) { x.classList.remove("open"); });
    if (!open && nx) { nx.hidden = false; b.classList.add("open"); }
  });
  function repMonthExtra(items, from, to, l) {
    var td = isoNow(), inv = {}, rec = {}, disc = 0, tax = 0, ag = [[0, 0, "تا ۷ روز"], [0, 0, "۸ تا ۳۰ روز"], [0, 0, "بیش از ۳۰ روز"]], dsum = 0;
    l.forEach(function (v) { inv[v.date] = (inv[v.date] || 0) + v.total; disc += v.disc || 0; tax += v.tax || 0; });
    items.forEach(function (v) {
      if (v.status === "void") return; var pd = String(v.paidAt || "").slice(0, 10); if (v.paid && pd >= from && pd < to) rec[pd] = (rec[pd] || 0) + v.paid;
      if (v.status === "pending" || v.status === "partial") { var rest = (Number(v.total) || 0) - (Number(v.paid) || 0), age = shDn(td) - shDn(v.date), k = age <= 7 ? 0 : age <= 30 ? 1 : 2; ag[k][0]++; ag[k][1] += rest; dsum += rest; }
    });
    var days = Object.keys(inv).concat(Object.keys(rec).filter(function (d) { return !(d in inv); })).sort();
    return '<h4 class="hb-pth2">روزبه‌روز <small class="hb-mut">(درآمد = روز صدور فاکتور · دریافتی = روز آخرین پرداخت)</small></h4><table class="hb-invt hb-rdday"><tr><th>روز</th><th>درآمد</th><th>دریافتی</th></tr>' + days.map(function (d) { return "<tr><td>" + esc(wdOf(d) + " " + jLabel(d)) + "</td><td>" + money(inv[d] || 0) + "</td><td>" + money(rec[d] || 0) + "</td></tr>"; }).join("") + "</table>"
      + '<div class="hb-rdbox"><h4>🚨 بدهی‌های باز (همهٔ روزها) · ' + money(dsum) + "</h4>" + ag.map(function (a) { return "<div><span>" + a[2] + " · " + toolFa(a[0]) + " فاکتور</span><b>" + money(a[1]) + "</b></div>"; }).join("") + '</div><div class="hb-rdbox"><div><span>جمع تخفیف‌های این ماه</span><b>' + money(disc) + "</b></div><div><span>جمع مالیات این ماه</span><b>" + money(tax) + "</b></div></div>";
  }
  var repDoc = "", repDocs = null;
  function repDocLoad(meta, cb) {
    var o = {}; Object.keys(meta || {}).forEach(function (k) { var vd = meta[k] && meta[k].vdoc; if (vd) Object.keys(vd).forEach(function (id) { if (vd[id] && vd[id].n) o[vd[id].n] = 1; }); });
    api({ a: "userNames", kind: "dr" }).then(function (j) { if (j && j.ok) (j.names || []).forEach(function (n) { o[n] = 1; }); repDocs = Object.keys(o).sort(); cb(); });
  }
  function repLoadK() {
    var p0 = repM.split("-"), y = +p0[0], m = +p0[1], from = j2g(y, m, 1), to = m === 12 ? j2g(y + 1, 1, 1) : j2g(y, m + 1, 1), out = repBox().querySelector("[data-hb-repout]"), sel = repBox().querySelector("[data-hb-repdoc]");
    out.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    Promise.all([api({ a: "invList", t: tokGet(), from: from }), api({ a: "metaGet", t: tokGet(), ent: "pt" }), ptLoaded ? Promise.resolve(null) : api({ a: "patList", t: tokGet() }), api({ a: "tblList", t: tokGet(), tbl: "att" }), SH.ok ? Promise.resolve() : new Promise(function (r) { shLoad(r); })]).then(function (a) {
      if (!a[0] || !a[0].ok) { out.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(a[0] && a[0].err)) + "</p>"; return; }
      if (a[2] && a[2].ok) { ptItems = a[2].items || []; ptLoaded = true; }
      var meta = (a[1] && a[1].ok && a[1].items) || {};
      var fin = function () {
        if (sel) { sel.innerHTML = '<option value="">— انتخاب دکتر —</option>' + repDocs.map(function (n) { return '<option value="' + esc(n) + '"' + (n === repDoc ? " selected" : "") + ">" + esc(n) + "</option>"; }).join(""); }
        if (!repDoc) { out.innerHTML = '<p class="hb-qmsg">دکتر را انتخاب کنید تا گزارش کارش را ببینید.</p>'; return; }
        var vis = [], vid = {}, pkd = {}, files = {};
        ptItems.forEach(function (v) { if (v.deleted === "1" || v.date < from || v.date >= to) return; var vd = meta[v.pkey] && meta[v.pkey].vdoc && meta[v.pkey].vdoc[v.id]; if (vd && vd.n === repDoc) { vis.push(v); vid[v.id] = 1; pkd[v.pkey + "|" + v.date] = 1; files[v.pkey] = 1; } });
        var inv = (a[0].items || []).filter(function (v) { return v.status !== "void" && v.date >= from && v.date < to && (vid[v.vid] || pkd[v.pkey + "|" + v.date]); }).sort(function (x, z) { return x.date < z.date ? -1 : x.date > z.date ? 1 : 0; });
        var g = 0, c = 0, sh = 0, dsc = 0, tot = 0, svc = {}, byDay = {}, byFile = {};
        inv.forEach(function (v) {
          var vg = 0, vc = 0, vs = 0; (v.items || []).forEach(function (x) { var gr = x.qty * x.price, co = x.qty * (x.cost || 0), pc = x.pct == null ? svcDef : x.pct; vg += gr; vc += co; if (v.status !== "free") vs += (gr - co) * pc / 100; var o = svc[x.name] || (svc[x.name] = { n: 0, s: 0 }); o.n += x.qty; o.s += gr; });
          if (v.status === "free") { vg = 0; vc = 0; } v._g = vg; v._c = vc; v._s = vs; g += vg; c += vc; sh += vs; dsc += v.disc || 0; tot += v.total || 0; files[v.pkey] = 1;
          (byDay[v.date] = byDay[v.date] || []).push(v); (byFile[v.pkey || v.id] = byFile[v.pkey || v.id] || []).push(v);
        });
        var plan = 0, nd = Math.round((shDn(to) - shDn(from))); for (var k = 0; k < nd; k++) { var iso = shIso(shDn(from) + k); try { if (shEff(repDoc, iso).segs.length) plan++; } catch (e1) {} }
        var att = {}; ((a[3] && a[3].ok && a[3].items) || []).forEach(function (r) { var x = r.x || r; if (x.n === repDoc && x.d >= from && x.d < to) att[x.d] = 1; }); var nAtt = Object.keys(att).length;
        var nfiles = Object.keys(files).length, net = g - c, mn = MON[m - 1] + " " + toolFa(y), dn = repDoc;
        var kv = function (l, v, b) { return "<div><span>" + l + "</span><" + (b ? "b class=\"hb-big\"" : "b") + ">" + v + "</" + (b ? "b" : "b") + "></div>"; };
        var sum = '<div class="hb-rdbox hb-wsum"><h4>👩‍⚕️ ' + esc(dn) + " · " + esc(mn) + "</h4>" + kv("تعداد پرونده", toolFa(nfiles)) + kv("تعداد مراجعه (ویزیت ثبت‌شده)", toolFa(vis.length)) + kv("تعداد فاکتور", toolFa(inv.length)) + kv("تعداد شیفت", toolFa(nAtt) + " حضور ثبت‌شده · " + toolFa(plan) + " طبق برنامه") + kv("مبلغ کل فاکتورها", money(tot), 1) + kv("جمع فروش خدمات", money(g)) + kv("مصرفی (هزینهٔ خرید)", money(c)) + kv("تخفیف دکتر", money(dsc)) + kv("خالص (فروش − مصرفی)", money(net)) + kv("سهم دکتر", money(Math.round(sh)), 1) + kv("سهم کلینیک", money(Math.round(net - sh - dsc))) + "</div>";
        var rowH = function (v) { return '<div class="hb-wr"><div class="hb-wr1"><b>' + esc(v.name) + "</b><span>" + esc(v.owner || "") + (fnoOfPk(v.pkey) ? " · پروندهٔ " + esc(fnoOfPk(v.pkey)) : "") + '</span><em>' + money(v.total) + "</em></div><div class=\"hb-wr2\">" + (v.items || []).map(function (x) { return esc(x.name) + (x.qty > 1 ? " ×" + toolFa(x.qty) : "") + " (" + money(x.qty * x.price) + ")"; }).join("، ") + "</div><div class=\"hb-wr3\">" + (v.disc ? "تخفیف " + money(v.disc) + " · " : "") + "مصرفی " + money(v._c) + " · سهم دکتر " + money(Math.round(v._s)) + "</div></div>"; };
        var dayH = Object.keys(byDay).sort().map(function (d) { var l = byDay[d], s0 = l.reduce(function (t0, v) { return t0 + (v.total || 0); }, 0); return '<details class="hb-tdoth hb-wdd"><summary>📅 ' + esc(wdOf(d) + " " + jLabel(d)) + " · " + toolFa(l.length) + " فاکتور · " + money(s0) + "</summary>" + l.map(rowH).join("") + "</details>"; }).join("");
        var fileH = Object.keys(byFile).sort(function (x, z) { return byFile[z].reduce(function (t0, v) { return t0 + v.total; }, 0) - byFile[x].reduce(function (t0, v) { return t0 + v.total; }, 0); }).map(function (k) { var l = byFile[k], v0 = l[0], s0 = l.reduce(function (t0, v) { return t0 + (v.total || 0); }, 0); return '<details class="hb-tdoth hb-wdd"><summary>🐾 ' + esc(v0.name) + (fnoOfPk(v0.pkey) ? " · " + esc(fnoOfPk(v0.pkey)) : "") + " · " + toolFa(l.length) + " فاکتور · " + money(s0) + "</summary>" + l.map(function (v) { return '<div class="hb-wdate">' + esc(wdOf(v.date) + " " + jLabel(v.date)) + "</div>" + rowH(v); }).join("") + "</details>"; }).join("");
        var svH = Object.keys(svc).sort(function (x, z) { return svc[z].s - svc[x].s; });
        var txt = "گزارش کار · " + dn + " · " + mn + "\n" + [["تعداد پرونده", toolFa(nfiles)], ["تعداد مراجعه", toolFa(vis.length)], ["تعداد شیفت", toolFa(nAtt) + " حضور / " + toolFa(plan) + " برنامه"], ["مبلغ کل", money(tot)], ["مصرفی", money(c)], ["تخفیف دکتر", money(dsc)], ["سهم دکتر", money(Math.round(sh))]].map(function (x) { return x[0] + ": " + x[1]; }).join("\n");
        out.innerHTML = '<div class="hb-printhd"><b>گزارش کار · ' + esc(dn) + " · " + esc(mn) + "</b></div>" + sum
          + '<div class="hb-btns hb-center hb-wbar"><button type="button" class="btn small ghost" data-hb-rdprint>🖨 چاپ / ذخیره PDF</button><button type="button" class="btn small ghost" data-hb-wshare data-txt="' + esc(txt) + '">📤 ارسال خلاصه</button></div>'
          + (inv.length ? '<div class="seg hb-wv"><button type="button" class="btn small primary" data-hb-wview="day">📅 به تفکیک روز</button><button type="button" class="btn small ghost" data-hb-wview="file">🐾 به تفکیک پرونده</button></div><div data-hb-wday>' + dayH + '</div><div data-hb-wfile hidden>' + fileH + "</div>"
            + '<h4 class="hb-pth2">خدمات این ماه</h4><table class="hb-invt"><tr><th>خدمت</th><th>تعداد</th><th>مبلغ</th></tr>' + svH.map(function (k2) { return "<tr><td>" + esc(k2) + "</td><td>" + toolFa(svc[k2].n) + "</td><td>" + money(svc[k2].s) + "</td></tr>"; }).join("") + "</table>" : '<p class="hb-qmsg">در این ماه فاکتوری برای این دکتر پیدا نشد.</p>')
          + '<p class="hb-mut">فاکتورها از روی «ثبت پزشک ویزیت» به دکتر نسبت داده می‌شوند. درآمد هر فاکتور به روز صدورش تعلق دارد. شیفت‌ها از حضور ثبت‌شده و برنامهٔ کاری گرفته شده‌اند.</p>';
      };
      if (repDocs) fin(); else repDocLoad(meta, fin);
    });
  }
  document.addEventListener("change", function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-hb-repdoc")) { repDoc = e.target.value; repLoadK(); } });
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest) return;
    if ((b = t.closest("[data-hb-wview]"))) { var v = b.getAttribute("data-hb-wview"), root0 = b.closest("[data-hb-repout]"); [].forEach.call(root0.querySelectorAll("[data-hb-wview]"), function (x) { var on = x === b; x.classList.toggle("primary", on); x.classList.toggle("ghost", !on); }); root0.querySelector("[data-hb-wday]").hidden = v !== "day"; root0.querySelector("[data-hb-wfile]").hidden = v !== "file"; return; }
    if ((b = t.closest("[data-hb-wshare]"))) { var tx = b.getAttribute("data-txt") || ""; if (navigator.share) { navigator.share({ text: tx }).catch(function () {}); } else { try { navigator.clipboard.writeText(tx); toast("✅ خلاصه کپی شد؛ در پیام‌رسان بچسبانید."); } catch (er) { toast("⚠️ کپی نشد"); } } return; }
  });
  function repLoad() {
    var p0 = repM.split("-"), y = +p0[0], m = +p0[1], from = j2g(y, m, 1), to = m === 12 ? j2g(y + 1, 1, 1) : j2g(y, m + 1, 1), out = repBox().querySelector("[data-hb-repout]");
    api({ a: "invList", t: tokGet(), from: shIso(shDn(from) - 30) }).then(function (j) {
      if (!j.ok) { out.innerHTML = '<p class="hb-qmsg">' + esc(j.err === "bad" ? "برای گزارش، اسکریپت جدید (v29) لازم است." : errMsg(j.err)) + "</p>"; return; }
      var l = (j.items || []).filter(function (v) { return v.date >= from && v.date < to && v.status !== "void"; });
      var tot = 0, paid = 0, disc = 0, free = 0, by = {}, sv = {};
      l.forEach(function (v) { tot += v.total; paid += v.paid; disc += v.disc; if (v.status === "free") free++; if (v.paid) by[v.method || "نقد"] = (by[v.method || "نقد"] || 0) + v.paid; (v.items || []).forEach(function (x) { var o = sv[x.name] || (sv[x.name] = { n: 0, s: 0 }); o.n += x.qty; o.s += x.qty * x.price; }); });
      var top = Object.keys(sv).sort(function (a, b) { return sv[b].s - sv[a].s; });
      out.innerHTML = !l.length ? '<p class="hb-qmsg">در این ماه فاکتوری ثبت نشده است.</p>' : '<div class="hb-rep"><span>تعداد فاکتور: ' + toolFa(l.length) + (free ? " (تخفیف کامل: " + toolFa(free) + ")" : "") + "</span><span>جمع فاکتورها: <b>" + money(tot) + "</b></span><span>دریافت‌شده: " + money(paid) + "</span>" + Object.keys(by).map(function (k) { return "<span>· " + esc(k) + ": " + money(by[k]) + "</span>"; }).join("") + "<span>مانده (بدهی): " + money(tot - paid) + "</span>" + (disc ? "<span>جمع تخفیف‌ها: " + money(disc) + "</span>" : "") + "</div>" + drShare(l)
        + '<h4 class="hb-pth2">خدمات (بیشترین درآمد)</h4><table class="hb-invt"><tr><th>خدمت</th><th>تعداد</th><th>مبلغ</th></tr>' + top.map(function (k) { return "<tr><td>" + esc(k) + "</td><td>" + toolFa(sv[k].n) + "</td><td>" + money(sv[k].s) + "</td></tr>"; }).join("") + "</table>";
      out.insertAdjacentHTML("beforeend", repSplitHtml(l) + repMonthExtra(j.items || [], from, to, l));
    });
  }
  document.addEventListener("change", function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-hb-repm")) { repM = e.target.value; repBox().querySelector("[data-hb-repout]").innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>'; if (repMode === "k") repLoadK(); else repLoad(); } });
  // تعرفه‌ها (فقط دکتر)
  var svcEdit = [];
  function svcBox() { return q("[data-hb-svcbox]"); }
  function svcEnter() { var bx = svcBox(); if (!bx) return; bx.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>'; svcLoaded = false; svcLoad(function (ok) { if (!ok) { bx.innerHTML = '<p class="hb-qmsg">برای تعرفه‌ها اسکریپت جدید (v29) لازم است.</p>'; return; } svcEdit = svcItems.map(function (x) { return { id: x.id, name: x.name, price: x.price, active: x.active, cost: x.cost || 0, pct: x.pct == null ? "" : x.pct, stock: x.stock || [], grp: x.grp || "", rep: x.rep || "", repDays: x.repDays || 0 }; }); svcShow(); }); }
  var svFilter = "all";
  function svApply() { var bx = svcBox(); if (!bx) return; [].forEach.call(bx.querySelectorAll(".hb-svc2"), function (c) { var g = c.getAttribute("data-sg") || ""; c.hidden = !(svFilter === "all" || (svFilter === "none" ? g === "" : g === svFilter)); }); [].forEach.call(bx.querySelectorAll("[data-hb-svf]"), function (b) { var on = b.getAttribute("data-hb-svf") === svFilter; b.classList.toggle("primary", on); b.classList.toggle("ghost", !on); }); }
  function svcShow() {
    var bx = svcBox(); bx.innerHTML = '<div class="hb-ptform hb-svc"><h3 class="hb-pth">💰 تعرفهٔ خدمات</h3><div class="hb-rftabs hb-svfl">' + [["all", "همه"], ["none", "داخلی (بدون گروه)"]].concat(deptsGet().map(function (d) { return [d.key, (d.icon || deptIcon(d.name)) + " " + d.name]; })).map(function (o) { return '<button type="button" class="btn small ghost" data-hb-svf="' + esc(o[0]) + '">' + esc(o[1]) + "</button>"; }).join("") + '</div><details class="hb-svhelp"><summary>ℹ️ راهنما</summary><p class="hb-mut">قیمت‌ها به تومان. تیک «فعال» را بردارید تا در فاکتور نیاید. «مصرفی» = هزینهٔ خرید هر واحد (مثلاً قیمت واکسن). «٪ دکتر» = درصد سهم دکتر از (قیمت − مصرفی)؛ خالی = پیش‌فرض. برای دیدن مصرفی و درصد هر خدمت، روی ▾ بزنید.</p></details><div class="hb-svdef"><label>درصد پیش‌فرض سهم دکتر</label><input type="text" inputmode="numeric" dir="ltr" data-hb-svdef value="' + svcDef + '"></div>'
      + svcEdit.map(function (x, i) { var bad = x.cost > x.price; return '<div class="hb-svc2' + (bad ? " bad" : "") + ((bad || !x.id) ? " open" : "") + '" data-stk="' + toolFa((x.stock || []).length) + '" data-sg="' + esc(x.grp || "") + '"><div class="hb-svt"><span class="hb-sic2" data-hb-sic="' + i + '">' + (svcIcon(x.name) || "▫️") + '</span><span class="hb-svnw"><input type="text" class="hb-svn" data-hb-svn="' + i + '" value="' + esc(x.name) + '" maxlength="60" placeholder="نام خدمت"><small class="hb-svs" data-hb-svs></small></span><label class="hb-svfl hb-svfc"><em>مصرفی</em><input type="text" class="hb-svcc" inputmode="numeric" dir="ltr" data-hb-svc="' + i + '" value="' + (x.cost ? grp3(x.cost) : "") + '" placeholder="۰"></label><label class="hb-svfl"><em>قیمت</em><input type="text" class="hb-svpr" inputmode="numeric" dir="ltr" data-hb-svp="' + i + '" value="' + (x.price ? grp3(x.price) : "") + '" aria-label="قیمت" placeholder="۰"></label><button type="button" class="hb-svtg" data-hb-svtog aria-label="جزئیات">▾</button></div><div class="hb-svf"><label class="hb-svon"><input type="checkbox" data-hb-sva="' + i + '"' + (x.active ? " checked" : "") + '> فعال (در فاکتور بیاید)</label><label>٪ دکتر<input type="text" inputmode="numeric" dir="ltr" data-hb-svq="' + i + '" value="' + (x.pct === "" || x.pct == null ? "" : x.pct) + '" placeholder="' + svcDef + '"></label><label>گروه (بخش)<select data-hb-svg="' + i + '"><option value="">بدون گروه (داخلی)</option>' + deptsGet().map(function (d) { return '<option value="' + esc(d.key) + '"' + (x.grp === d.key ? " selected" : "") + ">" + esc((d.icon || deptIcon(d.name)) + " " + d.name) + "</option>"; }).join("") + '</select></label><label>تکرار<select data-hb-svr="' + i + '">' + [["", "خودکار (از اسم)"], ["none", "بدون تکرار"], ["vax", "واکسن"], ["par", "ضدانگل"], ["other", "سایر"]].map(function (o2) { return '<option value="' + o2[0] + '"' + ((x.rep || "") === o2[0] ? " selected" : "") + ">" + o2[1] + "</option>"; }).join("") + '</select></label><label>فاصلهٔ پیش‌فرض تکرار (روز)<input type="text" inputmode="numeric" dir="ltr" data-hb-svrd="' + i + '" value="' + (x.repDays ? x.repDays : "") + '" placeholder="مثلاً ۲۱ یا ۹۰"></label>' + (x.id && (can("stock_mgr") || can("tariff")) ? '<button type="button" class="btn small ghost" data-hb-svstk="' + i + '" data-hb-svstkid="' + esc(x.id) + '">📦 مواد مصرفی (' + toolFa((x.stock || []).length) + ")</button>" : "") + '<button type="button" class="btn small ghost hb-danger" data-hb-svd="' + i + '" aria-label="حذف">🗑 حذف</button><small class="hb-svw">⚠️ مصرفی از قیمت فروش بیشتر است؛ مطمئن باشید درست وارد کرده‌اید.</small></div></div>'; }).join("")
      + '<div class="hb-btns hb-center"><button type="button" class="btn small ghost" data-hb-svadd>＋ خدمت جدید</button><button type="button" class="btn primary" data-hb-svsave>ذخیرهٔ تعرفه‌ها</button></div></div>';
    [].forEach.call(svcBox().querySelectorAll(".hb-svc2"), svSum);
    svApply();
  }
  function svSum(card) {
    var sm = card && card.querySelector("[data-hb-svs]"); if (!sm) return; var pe = card.querySelector("[data-hb-svp]"), ce = card.querySelector("[data-hb-svc]"), qe = card.querySelector("[data-hb-svq]"); if (!pe || !ce) return;
    var pr = numIn(pe.value), co = numIn(ce.value), pct = qe && qe.value !== "" ? qe.value : svcDef, st = card.getAttribute("data-stk") || "";
    var parts = []; if (co > pr && pr) { sm.className = "hb-svs bad"; sm.textContent = "⚠️ مصرفی از قیمت بیشتر است"; return; } sm.className = "hb-svs";
    if (!pr) parts.push("قیمت وارد نشده"); else if (!co) parts.push("مصرفی ثبت نشده"); else parts.push("سود خالص ≈ ٪" + toolFa(Math.round((pr - co) / pr * 100))); parts.push("٪دکتر " + toolFa(pct)); if (st && st !== "۰") parts.push(st + " ماده مصرفی");
    sm.textContent = parts.join(" · ");
  }
  document.addEventListener("input", function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute("data-hb-svq")) { svSum(t.closest(".hb-svc2")); return; } if (!t || !t.hasAttribute || !(t.hasAttribute("data-hb-svc") || t.hasAttribute("data-hb-svp"))) return; var dg = faDigits(t.value).replace(/[^0-9]/g, ""); t.value = dg ? grp3(dg) : ""; var card = t.closest(".hb-svc2"); if (!card) return; var pr = numIn(card.querySelector("[data-hb-svp]").value), co = numIn(card.querySelector("[data-hb-svc]").value); card.classList.toggle("bad", co > pr); svSum(card); });
  document.addEventListener("input", function (e) { var t = e.target; if (!t || !t.hasAttribute || !t.hasAttribute("data-hb-svn")) return; var ic = t.parentNode.querySelector("[data-hb-sic]"); if (ic) ic.textContent = svcIcon(t.value) || "▫️"; });
  function svcRead() { var bx = svcBox(); svcEdit.forEach(function (x, i) { var n = bx.querySelector('[data-hb-svn="' + i + '"]'); if (!n) return; x.name = n.value.trim(); x.price = numIn(bx.querySelector('[data-hb-svp="' + i + '"]').value); x.active = bx.querySelector('[data-hb-sva="' + i + '"]').checked ? 1 : 0; x.cost = numIn(bx.querySelector('[data-hb-svc="' + i + '"]').value); var pq = bx.querySelector('[data-hb-svq="' + i + '"]').value.trim(); x.pct = pq === "" ? "" : Math.min(100, numIn(pq)); var sg = bx.querySelector('[data-hb-svg="' + i + '"]'), sr = bx.querySelector('[data-hb-svr="' + i + '"]'), sd = bx.querySelector('[data-hb-svrd="' + i + '"]'); if (sg) x.grp = sg.value; if (sr) x.rep = sr.value; if (sd) x.repDays = numIn(sd.value); }); var df = bx.querySelector("[data-hb-svdef]"); if (df && df.value.trim() !== "") svcDef = Math.min(100, numIn(df.value)); }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest || !t.closest("[data-hb-svcbox]")) return;
    if ((b = t.closest("[data-hb-svf]"))) { svFilter = b.getAttribute("data-hb-svf"); svApply(); return; }
    if (t.closest("[data-hb-svadd]")) { svFilter = "all"; svcRead(); svcEdit.push({ id: "", name: "", price: 0, active: 1, grp: "", rep: "", repDays: 0 }); svcShow(); var ins = svcBox().querySelectorAll("[data-hb-svn]"); if (ins.length) ins[ins.length - 1].focus(); return; }
    if ((b = t.closest("[data-hb-svtog]"))) { var cd = b.closest(".hb-svc2"); if (cd) cd.classList.toggle("open"); return; }
    if ((b = t.closest("[data-hb-svd]"))) { svcRead(); svcEdit.splice(+b.getAttribute("data-hb-svd"), 1); svcShow(); return; }
    if ((b = t.closest("[data-hb-svsave]"))) { svcRead(); b.disabled = true; api({ a: "svcSave", t: tokGet(), defPct: svcDef, items: svcEdit.filter(function (x) { return x.name; }) }).then(function (j) { b.disabled = false; if (!j.ok) return toast("⚠️ " + errMsg(j.err), 7000); svcItems = j.items; svcLoaded = true; if (j.defPct != null) svcDef = j.defPct; svcEdit = svcItems.map(function (x) { return { id: x.id, name: x.name, price: x.price, active: x.active, cost: x.cost || 0, pct: x.pct == null ? "" : x.pct, stock: x.stock || [], grp: x.grp || "", rep: x.rep || "", repDays: x.repDays || 0 }; }); svcShow(); toast("✅ تعرفه‌ها ذخیره شد"); }); }
  });
  function todayCard(it, done) {
    var open = it.kind === "pet" ? 'data-hb-qopen="' + esc(it.ref) + '"' : it.kind === "appt" && !it.ref ? "data-hb-apgo" : 'data-hb-tdpt="' + esc(it.ref) + '"';
    var wb = !done && it._wait ? ' <span class="hb-tdwb">⏳ در انتظار ویزیت' + (it._wait.time ? " · " + toolFa(it._wait.time) : "") + "</span>" : "";
    return '<div class="hb-qrw hb-tdc' + (done ? " hb-tdv" : "") + (wb ? " hb-tdw" : "") + '"><button type="button" class="hb-qr1" ' + open + "><b>" + (done ? "✅ " : "") + esc(it.name || "—") + (done ? ' <span class="hb-tdvb">ویزیت شد</span>' : "") + wb + "</b><small>" + (it.kind === "pet" ? "📒 شناسنامه" : it.kind === "appt" ? "🗓 نوبت" : "🩺 بیمار") + " · " + esc(it.species || "") + (it.owner ? " · " + esc(it.owner) : "") + "</small><small>" + it.tags.map(function (g) { return TD_TAG[g] || g; }).join(" · ") + (it.time ? " · " + toolFa(it.time) : "") + "</small></button>" + (it.phone ? '<a class="hb-call hb-callq" dir="ltr" href="tel:' + esc(it.phone) + '">📞 ' + esc(it.phone) + "</a>" : "") + "</div>";
  }
  // میز پذیرش: جستجوی بیمار در «امروز» → «به امروز» یا «ثبت نوبت»
  var tdQ = "", tdRes = [], tdT = 0;
  function tdNewBtn() { return '<div class="hb-btns hb-center"><button type="button" class="btn primary small" data-hb-tdnew>＋ تشکیل پرونده' + (tdQ && !/^[\d\s+-]+$/.test(tdQ) ? " «" + esc(tdQ) + "»" : "") + "</button></div>"; }
  function tdResHtml() {
    if (!tdQ) return ""; if (!tdRes.length) return '<p class="hb-qmsg">موردی یافت نشد.</p>' + tdNewBtn();
    var row = function (it, k) {
      var quick = (can("refer") && it.pkey ? '<button type="button" class="btn small primary" data-hb-tdsend="' + k + '">📤 ارسال به بخش</button>' : '<button type="button" class="btn small primary" data-hb-tdtoday="' + k + '">' + (it.pkey && ptInToday(it.pkey) ? "✅ امروز" : "📅 به امروز") + "</button>") + '<button type="button" class="btn small ghost" data-hb-tdnap="' + k + '">🗓 نوبت</button>';
      var info = function (l, v) { return v ? "<div><span>" + l + "</span><b>" + v + "</b></div>" : ""; };
      var det = '<div class="hb-tdex">' + info("نام", esc(it.name || "")) + info("گونه", esc(it.species || "")) + info("نژاد", esc(it.breed || "")) + info("سرپرست", esc(it.owner || "")) + info("تلفن", it.phone ? '<a href="tel:' + esc(String(it.phone).replace(/[^\d+]/g, "")) + '" dir="ltr">' + esc(it.phone) + "</a>" : "") + info("شمارهٔ پرونده", esc(it.fno || "")) + info("آخرین مراجعه", it.last ? esc(fd(it.last)) : "")
        + '<div class="hb-tdexb">' + (it.pkey && can("pat_edit") ? '<button type="button" class="btn small ghost" data-hb-tdedit="' + k + '">✏️ ویرایش</button>' : "") + quick + "</div></div>";
      return '<div class="hb-tdw"><div class="hb-tdr"><button type="button" class="hb-tdri hb-tdrt" data-hb-tdtog="' + k + '"><b>' + esc(it.name) + '</b><small>' + esc(it.species || "") + (it.breed ? " · " + esc(it.breed) : "") + (it.owner ? " · " + esc(it.owner) : "") + (it.phone ? ' · <span dir="ltr">' + esc(it.phone) + "</span>" : "") + '</small></button>' + quick + "</div>" + det + "</div>";
    };
    var td = [], all = []; tdRes.forEach(function (it, k) { (it.pkey && ptInToday(it.pkey) ? td : all).push(row(it, k)); });
    return (td.length ? '<h4 class="hb-tdsec">📅 در امروز (' + toolFa(td.length) + ")</h4>" + td.join("") : "") + (all.length ? '<h4 class="hb-tdsec">👥 همهٔ بیماران (' + toolFa(all.length) + ")</h4>" + all.join("") : "") + ownBtns(tdRes);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-hb-tdtog],[data-hb-tdedit]"); if (!b) return;
    if (b.hasAttribute("data-hb-tdtog")) { var w = b.closest(".hb-tdw"); if (w) w.classList.toggle("open"); return; }
    var it = tdRes[+b.getAttribute("data-hb-tdedit")]; if (!it || !it.pkey) return;
    if (SECP) { tdQ = ""; tdRes = []; secOpenFile(it.pkey); return; }
    ptJump(it.pkey, false); var pk = it.pkey; setTimeout(function () { if (ptCur === pk && ptMode === "file") { ptTab = "ops"; ptOpenEdit = true; ptShow(); } }, 700);
  });
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hb-tdnew]"); if (!b) return; var t0 = tdQ; ptPre = { name: /^[\d\s+-]+$/.test(t0) ? "" : t0, phone: /^[\d\s+-]+$/.test(t0) ? faDigits(t0).replace(/\D/g, "") : "" }; ptFromAp = ""; tdQ = ""; tdRes = []; dview("pt"); ptMode = "new"; ptShow(); mkAct("pt"); });
  document.addEventListener("input", function (e) {
    if (!(e.target && e.target.matches && e.target.matches("[data-hb-tdq]"))) return;
    tdQ = faDigits(e.target.value).trim(); clearTimeout(tdT); var r0 = q("[data-hb-tdres]");
    if (tdQ.length < 2) { tdRes = []; if (r0) r0.innerHTML = ""; return; }
    tdT = setTimeout(function () { var qq = tdQ; if (r0) r0.innerHTML = '<p class="hb-qmsg">در حال جستجو…</p>'; api({ a: "lookup", t: tokGet(), q: /^[\d\s+-]+$/.test(qq) ? phN(qq) : qq }).then(function (j) { if (qq !== tdQ) return; tdRes = lkClean((j.ok && j.items) || []); tdRes.forEach(function (it) { if (/^9\d{9}$/.test(String(it.phone || ""))) it.phone = "0" + it.phone; }); var r1 = q("[data-hb-tdres]"); if (r1) r1.innerHTML = tdResHtml(); }); }, 450);
  });
  document.addEventListener("click", function (e) { var pb = e.target.closest && e.target.closest("[data-hb-ptsend]"); if (!pb) return; var pg = ptGroup(pb.getAttribute("data-hb-ptsend")), g0 = pg[0]; if (g0) refForm(Object.assign({}, g0, ptEff(pg)), ""); });
  document.addEventListener("click", function (e) {
    var sb = e.target.closest && e.target.closest("[data-hb-tdsend],[data-hb-tdsendq]");
    if (sb) { var it0 = null; if (sb.hasAttribute("data-hb-tdsend")) it0 = tdRes[+sb.getAttribute("data-hb-tdsend")]; else { var en = tdEnt[sb.getAttribute("data-hb-tdsendq")]; if (en) it0 = { pkey: en.pkey, name: en.name, species: en.species, owner: en.owner, phone: en.phone, breed: en.breed }; } if (it0 && it0.pkey) refForm({ pkey: it0.pkey, name: it0.name, species: it0.species, breed: it0.breed || "", owner: it0.owner || "", phone: it0.phone || "", fno: it0.fno || "", birth: it0.birth || "", otitle: it0.otitle || "" }, ""); return; }
    var b = e.target.closest && e.target.closest("[data-hb-tdtoday],[data-hb-tdnap]"); if (!b) return;
    var it = tdRes[+(b.getAttribute("data-hb-tdtoday") || b.getAttribute("data-hb-tdnap"))]; if (!it) return;
    if (b.hasAttribute("data-hb-tdtoday")) return ptToday(it, b);
    dview("appt"); apPref = { name: it.name, species: it.species, breed: it.breed, owner: it.owner, phone: it.phone, pkey: it.pkey || "" }; apEditId = ""; apMode = "form"; apShow();
  });
  function todayRender() {
    var box = todayBox(); if (!box) return; var iso = isoNow(); setTimeout(tdRefsLoad, 0);
    box.innerHTML = tdSwitch("today") + '<div class="hb-tdhead hb-tdsrch"><input type="search" data-hb-tdq autocomplete="off" placeholder="🔎 جستجوی بیمار: نام، سرپرست یا تلفن" value="' + esc(tdQ) + '"><button type="button" class="btn small ghost" data-hb-tdref aria-label="تازه‌سازی">🔄</button></div><div data-hb-tdres>' + tdResHtml() + '</div>' + '<div data-hb-tdap></div>'
      + (function () {
        var g = todayEntries(), w = g.wait, dn0 = g.done, ot = g.other; setTimeout(function () { setTabCount("today", w.length); }, 0);
        var pay = dn0.filter(function (e) { var v = invOf(e.pkey); return v && (v.status === "pending" || v.status === "partial"); }), dn = dn0.filter(function (e) { return pay.indexOf(e) < 0; });
        if (!w.length && !dn0.length && !ot.length) return oldDebts() + '<p class="hb-qmsg">' + (SECP ? "هنوز کسی در صف امروز نیست. بیمار را جستجو کنید و ارسال کنید." : "هنوز کسی در صف امروز نیست.") + "</p>";
        return oldDebts() + (w.length + dn0.length ? '<h4 class="hb-tdsec hb-tdsecw">👥 مراجعین امروز (' + toolFa(w.length + dn0.length) + ")</h4>" + w.map(function (e) { return qCard(e, false); }).join("") + pay.map(function (e) { return qCard(e, true); }).join("") + dn.map(function (e) { return qCard(e, true); }).join("") : '<p class="hb-qmsg">کسی در لیست امروز نیست.</p>')
          + unbilled() + dayReport()
          + othersHtml(ot);
      })();
    var sp0 = q("[data-hb-tdap]"); if (sp0) sp0.innerHTML = "";
    if (invOpenId) { box.insertAdjacentHTML("afterbegin", '<div data-hb-invpanel></div>'); invPanel(); }
    dbPaneInit(); dbReopen();
  }
  // نوبت‌های امروز داخل خود کارت‌ها نشان داده می‌شوند («⏳ در انتظار ویزیت»)
  function todayApStrip() { if (todayBox()) todayRender(); }
  function todayApStripOld() {
    var el = q("[data-hb-tdap]"); if (!el) return; var l = apItems.filter(function (r) { return r.date === apToday && r.status === "booked" && !(r.pkey && visitedToday(r.pkey)); });
    el.innerHTML = l.length ? '<div class="hb-ptdue hb-tdapb"><b>⏳ در انتظار ویزیت (' + toolFa(l.length) + ")</b>" + l.map(function (r) { return '<button type="button" class="hb-ptdr" data-hb-apgo><span>' + (r.time ? toolFa(r.time) + " · " : "") + esc(r.name) + (r.owner ? " · " + esc(r.owner) : "") + "</span></button>"; }).join("") + "</div>" : "";
  }
  // بعد از ثبت ویزیت: فرم بسته شود و به «امروز» برگردد
  var ptOpenEdit = false;
  function secOpenFile(pk) { dview("pt"); ptBackView = "today"; ptActOpen = false; ptTab = "ops"; invOpenId = ""; ptCur = pk; ptMode = "file"; ptEditV = null; ptLoaded = true; ptShow(); ptOpenEdit = true; ptShow(); try { window.scrollTo(0, 0); } catch (e) {} toast("پروندهٔ اولیه آماده است؛ اطلاعات را کامل کنید.", 4000); }
  function apVisit(r) {
    if (!r) return; var td = apToday || isoNow(), ph = phN(r.phone || ""), nm = String(r.name || "").trim(), ow = String(r.owner || "").trim();
    var link = function (pk) { if (r.pkey !== pk) { r.pkey = pk; api({ a: "apSave", t: tokGet(), id: r.id, v: { date: r.date, time: r.time, name: r.name, species: r.species, breed: r.breed || "", owner: r.owner, phone: r.phone, reason: r.reason, note: r.note || "", pkey: pk, rem: r.rem ? 1 : 0 } }); } if (SECP) secOpenFile(pk); else ptJump(pk); };
    var hit = ptItems.filter(function (x) { return (ph && phN(x.phone || "") === ph && String(x.name || "").trim() === nm) || (!ph && String(x.name || "").trim() === nm && String(x.owner || "").trim() === ow); })[0] || (ph ? ptItems.filter(function (x) { return phN(x.phone || "") === ph; })[0] : null);
    if (hit && ptGroup(hit.pkey).length) return link(hit.pkey);
    toast("در حال ساخت پروندهٔ «" + nm + "»…", 2500);
    api({ a: "patSave", t: tokGet(), id: "", v: { name: r.name, species: r.species, breed: r.breed || "", owner: r.owner, phone: r.phone, date: td, reason: r.reason || "", note: "", follow: "", pkey: "" } }).then(function (j) { if (!j.ok) return toast("⚠️ " + errMsg(j.err), 7000); ptItems.unshift(j.item); ptLoaded = true; link(j.item.pkey); });
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-hb-apvisit]"); if (!b) return; var en = tdEnt[b.getAttribute("data-hb-apvisit")]; if (en && en.ap) { e.preventDefault(); apVisit(en.ap); } });
  function ptToToday() { ptMode = "list"; ptEditV = null; dview("today"); try { window.scrollTo(0, 0); } catch (e) {} }
  var ptNoForm = false;
  function ptJump(k, nf) { if (SECP) return; ptNoForm = !!nf; ptVOpen = true; ptActOpen = false; ptBackView = root.getAttribute("data-dview") === "pt" ? "" : root.getAttribute("data-dview"); ptTab = ""; invOpenId = ""; ptPending = k; touchLog("patient", k); dview("pt"); if (ptLoaded && ptGroup(k).length) { ptPending = ""; ptCur = k; ptMode = "file"; ptEditV = null; ptShow(); } }

  // نوبت‌دهی
  var apItems = [], apToday = "", apMode = "list", apFilter = "today", apEditId = "", apPref = null, APJ = {};
  function apBox() { return q("[data-hb-apbox]"); }
  function apEnter() { apMode = "list"; apLoad(); }
  function apLoad() {
    var box = apBox(); if (!box) return; if (!ptLoaded) api({ a: "patList", t: tokGet() }).then(function (j) { if (j.ok) { ptItems = j.items || []; ptLoaded = true; if (apMode === "list") apShow(); } }); if (apMode === "list" && !apItems.length) box.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    api({ a: "apList", t: tokGet() }).then(function (j) {
      if (!j.ok) { if (apMode === "list") box.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; }
      apItems = j.items || []; apToday = j.today || isoNow(); setTabCount("appt", apCountAll()); apRemind();
      if (apMode === "list") apShow();
    });
  }
  var AP_ST = { booked: "⏳ در انتظار", done: "✅ آمد", noshow: "🚫 نیامد", cancelled: "❌ لغو شد" };
  var AP_REASONS = ["ویزیت", "واکسیناسیون", "ضدانگل", "ویزیت مجدد", "چکاپ"];
  // آمد/نیامد خودکار: اگر آن روز مراجعه یا ویزیتی برایش ثبت شده → آمد
  function cameOn(r) {
    if (r.status === "done") return true; var k = r.pkey, ph = phN(r.phone || ""), same = function (x) { return k ? x.pkey === k : ph && phN(x.phone || "") === ph; };
    return ptItems.some(function (x) { return x.date === r.date && same(x); }) || apItems.filter(function (x) { return !isQueue(x); }).concat(allQ()).some(function (x) { return isQueue(x) && x.date === r.date && x.status === "done" && same(x); });
  }
  function apOpen(r) { return r.status === "booked" && r.date >= (apToday || isoNow()) && !cameOn(r); }
  function apStatus(r) { return r.status === "cancelled" ? "❌ لغو شد" : cameOn(r) ? "✅ آمد" : r.date < (apToday || isoNow()) ? "🚫 نیامد" : "⏳ در انتظار"; }
  function apReasonSel(v) {
    var r = v || "", inL = !r || AP_REASONS.indexOf(r) > -1;
    return '<select data-ap="reason" aria-label="دلیل مراجعه"><option value="">دلیل مراجعه</option>' + AP_REASONS.map(function (x) { return '<option value="' + esc(x) + '"' + (x === r ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + '<option value="__other"' + (!inL ? " selected" : "") + '>سایر (قابل نوشتن)…</option></select><input data-ap="reasonx" type="text" maxlength="150" placeholder="دلیل را بنویسید" value="' + esc(!inL ? r : "") + '"' + (inL ? " hidden" : "") + ">";
  }

  var apSel = { date: "", time: "" }, apLink = "", AP_H0 = 10, AP_H1 = 22, AP_STEP = 30;
  function apDayList() { var td = apToday || isoNow(), a = []; for (var k = 0; k < 15; k++) a.push(isoPlus(td, k)); return a; }
  function apDaysRender() {
    var el = apBox().querySelector("[data-hb-apdays]"); if (!el) return; var days = apDayList(), oth = apBox().querySelector("[data-hb-apother]");
    if (apSel.date && days.indexOf(apSel.date) < 0) oth.hidden = false;
    el.innerHTML = days.map(function (d, k) { return '<option value="' + d + '"' + (d === apSel.date && oth.hidden ? " selected" : "") + ">" + (k === 0 ? "امروز - " : k === 1 ? "فردا - " : "") + wdOf(d) + " " + jLabel(d).replace(/\s*[۰-۹]{4}$/, "") + "</option>"; }).join("") + '<option value="other"' + (!oth.hidden ? " selected" : "") + ">📅 تاریخ‌های دیگر…</option>";
  }
  function apSlotsRender() {
    var el = apBox().querySelector("[data-hb-apslots]"); if (!el) return; var now = new Date(), td = apToday || isoNow(), nowHm = ("0" + now.getHours()).slice(-2) + ":" + ("0" + now.getMinutes()).slice(-2), taken = [], h = '<option value="">انتخاب ساعت…</option>', hm2 = function (m) { return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); }, nowM60 = hm2(Math.max(0, now.getHours() * 60 + now.getMinutes() - 60));
    apItems.forEach(function (r) { if (r.date === apSel.date && r.status === "booked" && r.id !== apEditId && r.time) taken.push(r); });
    var slots = []; for (var m = AP_H0 * 60; m < AP_H1 * 60; m += AP_STEP) slots.push(hm2(m)); if (apSel.time && slots.indexOf(apSel.time) < 0) { slots.push(apSel.time); slots.sort(); }
    slots.forEach(function (hm) {
      var a = +hm.slice(0, 2) * 60 + +hm.slice(3), who = taken.filter(function (r) { var b = +r.time.slice(0, 2) * 60 + +r.time.slice(3); return b >= a && b < a + AP_STEP; }).map(function (r) { return r.name; }), past = apSel.date === td && hm < nowM60 && hm !== apSel.time;
      h += '<option value="' + hm + '"' + (hm === apSel.time ? " selected" : "") + (who.length || past ? " disabled" : "") + ">" + toolFa(hm) + (who.length ? " — پر (" + esc(who.join("، ")) + ")" : past ? " — گذشته" : "") + "</option>";
    });
    el.innerHTML = h;
  }
  function apF(n) { return apBox().querySelector('[data-ap="' + n + '"]'); }
  function apShow() {
    var box = apBox(); if (!box) return;
    if (apMode === "form") {
      var v = apPref || {}, e = apEditId ? apItems.filter(function (x) { return x.id === apEditId; })[0] : null; if (e) v = e;
      apSel = { date: v.date || (apFilter === "tomorrow" ? isoPlus(apToday || isoNow(), 1) : (apToday || isoNow())), time: v.time || "" }; apLink = v.pkey || "";
      box.innerHTML = '<div class="hb-ptform hb-apform"><h3 class="hb-pth hb-ctr hb-ft">' + (e ? "✏️ ویرایش نوبت" : "🗓 ثبت نوبت") + '</h3>'
        + '<div class="hb-aptop hb-aptop1"><div class="fld"><select data-hb-apdays aria-label="روز نوبت"></select></div><div class="fld" data-hb-apother hidden><div class="jd" data-pjd="apd"></div></div><div class="fld"><select data-hb-apslots aria-label="ساعت"></select></div></div>'
        + '<div class="fld"><input data-ap="owner" data-hb-lk="ap" type="text" autocomplete="off" maxlength="40" placeholder="👤 نام سرپرست (جستجو در سوابق)" value="' + esc(v.owner || "") + '"><div class="hb-lkres"></div></div>'
        + '<div class="fld"><input data-ap="name" data-hb-lk="ap" type="text" autocomplete="off" maxlength="40" placeholder="🔎 نام پت (جستجو در سوابق)" value="' + esc(v.name || "") + '"><div class="hb-lkres"></div></div>'
        + '<div class="fld"><input data-ap="phone" data-hb-lk="ap" type="tel" inputmode="tel" dir="ltr" maxlength="16" placeholder="📞 شمارهٔ تماس (۰۹۱۲…)" autocomplete="off" value="' + esc(v.phone || "") + '"><div class="hb-lkres"></div></div>'
        + '<div class="fld">' + ptSpecies(v.species) + '</div>'
        + breedFld("ap", v.breed)
        + '<div class="fld">' + apReasonSel(v.reason) + '</div>'
        + '<label class="hb-cons hb-smscb"><input type="checkbox" data-ap="rem"' + (e && e.rem ? " checked" : "") + '> 📩 پیامک یادآور برای سرپرست (روز قبل از نوبت)</label><p class="hb-err" data-hb-aperr hidden></p><div class="hb-btns hb-center"><button type="button" class="btn small primary" data-hb-apsave>ذخیره</button><button type="button" class="btn small ghost" data-hb-apcancel>انصراف</button></div></div>';
      var rs0 = apF("reason"), rx0 = apF("reasonx"); if (rs0 && rs0.tagName === "SELECT") rs0.addEventListener("change", function () { rx0.hidden = rs0.value !== "__other"; if (!rx0.hidden) rx0.focus(); });
      APJ.d = initJd(box.querySelector('[data-pjd="apd"]'), { minY: 0, maxY: 1 }); APJ.d.set(apSel.date);
      box.querySelector("[data-hb-apother]").addEventListener("change", function () { var d = APJ.d.get(); if (d) { apSel.date = d; apSel.time = ""; apSlotsRender(); } });
      box.querySelector("[data-hb-apdays]").addEventListener("change", function () { var dv = this.value, oth = box.querySelector("[data-hb-apother]"); if (dv === "other") { oth.hidden = false; apSel.date = APJ.d.get() || apSel.date; } else { oth.hidden = true; apSel.date = dv; } apSel.time = ""; apSlotsRender(); });
      box.querySelector("[data-hb-apslots]").addEventListener("change", function () { apSel.time = this.value; });
      apDaysRender(); apSlotsRender(); brFill(box, "ap");
      return;
    }
    var td = apToday || isoNow(), tm = isoPlus(td, 1);
    var l = apItems.filter(function (r) { if (isQueue(r)) return false; return apFilter === "today" ? r.date === td : apFilter === "tomorrow" ? r.date === tm : apFilter === "upcoming" ? r.date > td : r.date < td; });
    l.sort(function (a, b) { var k = (a.date + a.time) < (b.date + b.time) ? -1 : 1; return apFilter === "past" ? -k : k; });
    var FL = [["today", "امروز"], ["tomorrow", "فردا"], ["upcoming", "آینده"], ["past", "گذشته"]];
    box.innerHTML = '<div class="hb-pttool"><button type="button" class="btn small ghost" data-hb-apref aria-label="تازه‌سازی">🔄</button></div><div class="seg hb-adf" data-hb-apseg>' + FL.map(function (f) { var nb = f[0] === "past" ? 0 : apItems.filter(function (r) { return r.status === "booked" && !isQueue(r) && !cameOn(r) && (f[0] === "today" ? r.date === td : f[0] === "tomorrow" ? r.date === tm : r.date > td); }).length; return '<button type="button"' + (apFilter === f[0] ? ' class="on"' : "") + ' data-hb-apf="' + f[0] + '">' + f[1] + (nb ? ' <span class="hb-apdot">' + toolFa(nb) + "</span>" : "") + "</button>"; }).join("") + '</div><div class="hb-adlist">'
      + (l.length ? l.map(function (r) {
        var smi = r.smsAt ? '<small class="hb-apsm">📩 یادآور رفت ✅ ' + esc(fd(r.smsAt)) + "</small>" : r.rem ? '<small class="hb-apsm">📩 یادآور روشن</small>' : "";
        var st = apStatus(r), meta = [esc(r.species) + (r.owner ? " · " + esc(r.owner) : ""), (apFilter === "upcoming" || apFilter === "past" ? esc(wdOf(r.date)) + " " + esc(jLabel(r.date)) : ""), esc(r.reason || ""), r.note ? esc(r.note) : ""].filter(Boolean).join(" · ");
        var acts = (apOpen(r) ? '<button type="button" class="hb-apb2 hb-apb-ed" data-hb-apedit="' + esc(r.id) + '">✏️</button><button type="button" class="hb-apb2 hb-apb-cn" data-hb-apst="cancelled" data-id="' + esc(r.id) + '">✕ لغو</button>' : "") + (r.status === "cancelled" || r.status === "noshow" || (r.status === "booked" && r.date < td && !cameOn(r)) ? '<button type="button" class="hb-apb2 hb-apb-dl" data-hb-apdel="' + esc(r.id) + '">🗑 حذف</button>' : "");
        return '<article class="hb-apr ap-' + esc(r.status) + '"><div class="hb-apr1"><b>' + (r.time ? toolFa(r.time) : "—") + '</b><span class="hb-apn">' + esc(r.name) + "</span><em>" + st + "</em>" + (apOpen(r) ? '<button type="button" class="hb-aprb' + (r.smsAt ? " on" : "") + '" data-hb-aprem="' + esc(r.id) + '" aria-label="ارسال یادآور" title="' + (r.smsAt ? "یادآور رفته" : "ارسال یادآور") + '">📩</button>' : "") + '</div><div class="hb-apr2">' + meta + (r.phone ? ' · <a class="hb-call" dir="ltr" href="tel:' + esc(r.phone) + '">📞 ' + esc(r.phone) + "</a>" : "") + (smi ? " · " + smi : "") + '</div>' + (acts ? '<div class="hb-apr3">' + acts + "</div>" : "") + "</article>";
      }).join("") : '<p class="hb-qmsg">نوبتی در این بازه نیست.</p>') + "</div>";
  }
  document.addEventListener("click", function (e) {
    var t = e.target, b; if (!t.closest || !q("[data-hb-drnav]")) return;
    if ((b = t.closest("[data-hb-grp]"))) { var g = b.getAttribute("data-hb-grp"); if (root.getAttribute("data-grp") !== g) dview({ clients: "today", book: "list", more: "adopt" }[g]); return; }
    if (t.closest("[data-hb-remind]")) {
      var rp = curPet(), rs = rp && srvOf(rp); if (!rs) return toast("⚠️ این پت هنوز روی سرور نیست.");
      if (!confirm("یادآور پیامکی برای موعدهای ۶۰ روز آینده «" + rp.name + "» ارسال شود؟")) return;
      api({ a: "petRemind", t: tokGet(), code: rs.code }).then(function (j) {
        var RM = { no_consent: "رضایت پیامک برای این پت تیک نخورده (در ویرایش پت تیک بزنید).", bad_phone: "شمارهٔ موبایل سرپرست معتبر نیست.", rate: "همین الان یادآور رفته؛ چند دقیقه بعد دوباره.", none: "موعد واکسن یا ضدانگلی در ۶۰ روز آینده ثبت نشده.", no_tpl: "قالب پیامک یادآور هنوز در اسکریپت تنظیم نشده.", notfound: "پت پیدا نشد." };
        toast(j.ok ? "📩 " + j.sent + " یادآور ارسال شد" + (j.failed ? " · " + j.failed + " ناموفق" : "") : "⚠️ " + (RM[j.err] || ("ارسال ناموفق. " + (j.msg || errMsg(j.err)))), j.ok ? 5000 : 8000);
      });
      return;
    }
    if (t.closest("[data-hb-apnewtop]")) { dview("appt"); apPref = null; apEditId = ""; apMode = "form"; apShow(); mkAct("ap"); return; }
    if (t.closest("[data-hb-ptnewtop]")) { ptPre = null; ptFromAp = ""; dview("pt"); ptMode = "new"; ptShow(); mkAct("pt"); return; }
    if (t.closest("[data-hb-tdref]")) return todayLoad();
    if ((b = t.closest("[data-hb-tdpt]"))) return ptJump(b.getAttribute("data-hb-tdpt"), true);
    if (t.closest("[data-hb-apgo]")) { apFilter = "today"; dview("appt"); return; }
    if (t.closest("[data-hb-ptappt]")) { var gp = ptGroup(ptCur)[0]; if (!gp) return; dview("appt"); apPref = { name: gp.name, species: gp.species, breed: gp.breed, owner: gp.owner, phone: gp.phone, pkey: gp.pkey }; apEditId = ""; apMode = "form"; apShow(); return; }
    if (!apBox() || !apBox().contains(t)) return;
    if (t.closest("[data-hb-apnew]")) { apPref = null; apEditId = ""; apMode = "form"; return apShow(); }
    if (t.closest("[data-hb-apref]")) return apLoad();
    if (t.closest("[data-hb-apcancel]")) { apMode = "list"; apPref = null; apEditId = ""; return apShow(); }
    if ((b = t.closest("[data-hb-apf]"))) { apFilter = b.getAttribute("data-hb-apf"); return apShow(); }
    if ((b = t.closest("[data-hb-apin]"))) {
      var ar = apItems.filter(function (x) { return x.id === b.getAttribute("data-hb-apin"); })[0]; if (!ar) return;
      if (ar.pkey) { api({ a: "apSet", t: tokGet(), id: ar.id, status: "done" }); ar.status = "done"; return ptJump(ar.pkey); }
      ptPre = { name: ar.name, species: ar.species, breed: ar.breed, owner: ar.owner, phone: ar.phone, note: ar.note, reason: ar.reason }; ptFromAp = ar.id; dview("pt"); ptMode = "new"; ptShow(); toast("اطلاعات نوبت وارد شد؛ مراجعه را کامل و ثبت کنید"); return;
    }
    if ((b = t.closest("[data-hb-aprem]"))) {
      var rid = b.getAttribute("data-hb-aprem"); if (!confirm("پیامک یادآور همین حالا برای این نوبت ارسال شود؟")) return;
      api({ a: "apRemind", t: tokGet(), id: rid }).then(function (j) { var RE = { no_phone: "شمارهٔ موبایل معتبر ثبت نشده.", no_tpl: "قالب پیامک نوبت (SMS_TPL_APPT) هنوز تنظیم نشده.", rate: "همین الان ارسال شده؛ چند دقیقه بعد.", not_booked: "این نوبت دیگر در انتظار نیست.", notfound: "نوبت پیدا نشد." }; toast(j.ok ? "📩 پیامک یادآور ارسال شد" : "⚠️ " + (RE[j.err] || ("ارسال ناموفق. " + (j.msg || errMsg(j.err)))), j.ok ? 5000 : 8000); });
      return;
    }
    if ((b = t.closest("[data-hb-apedit]"))) { apEditId = b.getAttribute("data-hb-apedit"); apPref = null; apMode = "form"; return apShow(); }
    if ((b = t.closest("[data-hb-apdel]"))) { if (!confirm("این نوبت حذف شود؟")) return; var did = b.getAttribute("data-hb-apdel"); api({ a: "apSet", t: tokGet(), id: did, del: 1 }).then(function (j) { if (!j.ok) return toast("⚠️ " + errMsg(j.err)); apItems = apItems.filter(function (x) { return x.id !== did; }); toast("✅ نوبت حذف شد"); apShow(); }); return; }
    if ((b = t.closest("[data-hb-apdel]"))) { var did = b.getAttribute("data-hb-apdel"), dr0 = apItems.filter(function (x) { return x.id === did; })[0] || {}; if (!confirm("نوبت «" + (dr0.name || "") + "»" + (dr0.time ? " ساعت " + dr0.time : "") + " برای همیشه از لیست حذف شود؟")) return; api({ a: "apSet", t: tokGet(), id: did, del: 1 }).then(function (j) { if (!j.ok) return toast("⚠️ " + errMsg(j.err)); apItems = apItems.filter(function (x) { return x.id !== did; }); toast("🗑 نوبت از لیست حذف شد"); setTabCount("appt", apCountAll()); apShow(); if (todayBox()) todayRender(); }); return; }
    if ((b = t.closest("[data-hb-apst]"))) { var sid = b.getAttribute("data-id"), st = b.getAttribute("data-hb-apst"); api({ a: "apSet", t: tokGet(), id: sid, status: st }).then(function (j) { if (!j.ok) return toast("⚠️ " + errMsg(j.err)); apItems.forEach(function (x) { if (x.id === sid) x.status = st; }); toast(st === "done" ? "✅ نوبت انجام‌شده ثبت شد" : st === "cancelled" ? "✅ نوبت لغو شد" : "✅ نوبت به «در انتظار» برگشت"); setTabCount("appt", apCountAll()); apRemind(); apShow(); }); return; }
    if (t.closest("[data-hb-apsave]")) {
      var er = q("[data-hb-aperr]"), btn = q("[data-hb-apsave]"), sel = apF("reason"), name = apF("name").value.trim();
      if (!name) { er.textContent = "نام پت را بنویسید."; er.hidden = false; apF("name").focus(); return; }
      var v = { date: apBox().querySelector("[data-hb-apother]").hidden ? apSel.date : APJ.d.get(), time: apSel.time, breed: apF("breed").value.trim(), name: name, species: segVal("hb-ptsp"), owner: apF("owner").value.trim(), phone: faDigits(apF("phone").value.trim()), reason: sel.value === "__other" ? apF("reasonx").value.trim() : sel.value.trim(), rem: apF("rem").checked ? 1 : 0, note: (apEditId && (apItems.filter(function (x) { return x.id === apEditId; })[0] || {}).note) || "", pkey: apLink || (apPref && apPref.pkey) || (apEditId && (apItems.filter(function (x) { return x.id === apEditId; })[0] || {}).pkey) || "" };
      if (!v.species) { er.textContent = "نوع پت را انتخاب کنید (سگ، گربه، پرنده یا دیگر)."; er.hidden = false; try { q("[data-seg=\"hb-ptsp\"]").scrollIntoView({ block: "center" }); } catch (e8) {} return; }
      if (!v.date) { er.textContent = "روز نوبت را انتخاب کنید."; er.hidden = false; return; }
      if (!v.time) { er.textContent = "ساعت نوبت را انتخاب کنید."; er.hidden = false; return; }
      er.hidden = true; btn.disabled = true;
      api({ a: "apSave", t: tokGet(), id: apEditId, v: v }).then(function (j) {
        btn.disabled = false; if (!j.ok) { er.textContent = errMsg(j.err); er.hidden = false; return; }
        if (apEditId) apItems = apItems.map(function (x) { return x.id === j.item.id ? j.item : x; }); else apItems.push(j.item);
        apEditId = ""; apPref = null; apMode = "list"; apFilter = j.item.date === (apToday || isoNow()) ? "today" : j.item.date > (apToday || isoNow()) ? "upcoming" : "past";
        toast("✅ نوبت ثبت شد · " + wdOf(j.item.date) + " " + jLabel(j.item.date) + (j.item.time ? " · " + toolFa(j.item.time) : "")); setTabCount("appt", apCountAll()); apRemind(); apShow();
      });
    }
  });
  // ---- بررسی اصالت شناسنامه (دکتر) ----
  root.addEventListener("click", function (e) {
    if (!(e.target.closest && e.target.closest("[data-hb-vpgo]"))) return;
    var code = q("[data-hb-vpcode]").value.trim(), au = q("[data-hb-vpauth]").value.trim(), box = q("[data-hb-vpres]");
    if (!code || !au) { box.innerHTML = '<div class="hb-vbox bad"><b>هر دو کد را بنویسید.</b></div>'; return; }
    box.innerHTML = '<div class="hb-vbox"><b>در حال بررسی…</b></div>';
    api({ a: "verifyPet", t: tokGet(), code: code, auth: au }).then(function (j) {
      if (!j.ok) { box.innerHTML = '<div class="hb-vbox bad"><b>' + esc(errMsg(j.err)) + "</b></div>"; return; }
      if (j.valid) box.innerHTML = '<div class="hb-vbox ok"><b>✅ شناسنامه معتبر است</b><span>' + esc(j.pet.name) + " (" + esc(j.pet.species) + ")" + (j.pet.owner ? " · سرپرست: " + esc(j.pet.owner) : "") + (j.pet.created ? " · صدور: " + esc(fd(j.pet.created)) : "") + '</span><span dir="ltr">' + esc(j.pet.code) + "</span></div>";
      else box.innerHTML = '<div class="hb-vbox bad"><b>❌ معتبر نیست</b><span>' + (j.reason === "notfound" ? "شناسنامه‌ای با این کد پیدا نشد." : "کد اصالت با این شناسنامه نمی‌خواند؛ اشتباه تایپی یا شناسنامهٔ تقلبی.") + "</span></div>";
    });
  });
  // ---- واگذاری‌ها (دکتر) ----
  var adItems = [], adPhotoId = "";
  function adLabel(s) { return s === "pending" ? "در انتظار بررسی" : s === "approved" ? "منتشرشده" : s === "done" ? "واگذار شد 🎉" : "ردشده"; }
  function adLoad() {
    var box = q("[data-hb-adlist]"); box.innerHTML = '<p class="hb-qmsg">در حال بارگذاری…</p>';
    api({ a: "adoptAdmin", t: tokGet() }).then(function (j) { if (!j.ok) { box.innerHTML = '<p class="hb-qmsg">' + esc(errMsg(j.err)) + "</p>"; return; } adItems = j.items; adRender(); });
  }
  function adRender() {
    var b = q('[data-seg="hb-adf"] .on'), f = b ? b.getAttribute("data-v") : "pending", box = q("[data-hb-adlist]");
    setTabCount("adopt", adItems.filter(function (r) { return r.status === "pending"; }).length);
    var list = adItems.filter(function (r) { return f === "closed" ? (r.status === "done" || r.status === "rejected") : r.status === f; });
    box.innerHTML = list.length ? list.map(function (r) {
      var btns = r.status === "pending" ? '<button type="button" class="btn small primary" data-hb-adact="approved" data-id="' + esc(r.id) + '">✅ تأیید و انتشار</button><button type="button" class="btn small hb-danger" data-hb-adact="rejected" data-id="' + esc(r.id) + '">رد</button>'
        : r.status === "approved" ? '<button type="button" class="btn small primary" data-hb-adact="done" data-id="' + esc(r.id) + '">🎉 واگذار شد</button><button type="button" class="btn small" data-hb-adact="pending" data-id="' + esc(r.id) + '">پنهان کردن</button>'
        : '<button type="button" class="btn small" data-hb-adact="pending" data-id="' + esc(r.id) + '">بازگرداندن به انتظار</button>';
      return '<article class="hb-adc"><div class="hb-adh"><b>' + esc(r.name) + "</b><span>" + esc(r.species) + " · " + esc(r.sex) + (r.age ? " · " + esc(r.age) : "") + '</span><em class="ad-' + esc(r.status) + '">' + adLabel(r.status) + "</em></div>"
        + (r.photo ? '<img class="hb-adimg" src="' + esc(r.photo) + '" alt="">' : "")
        + '<p>📍 ' + esc(r.city || "—") + " · عقیم‌شده: " + esc(r.neutered) + " · واکسن: " + esc(r.vaccine) + "</p>"
        + (r.temper ? "<p>رفتار: " + esc(r.temper) + "</p>" : "") + (r.reason ? "<p>دلیل: " + esc(r.reason) + "</p>" : "")
        + '<p>📞 <a href="tel:' + esc(r.contact) + '" dir="ltr">' + esc(r.contact) + '</a> · کد <bdi dir="ltr">' + esc(r.id) + "</bdi></p>"
        + '<div class="hb-adb">' + btns + '<button type="button" class="btn small ghost" data-hb-adphoto data-id="' + esc(r.id) + '">📷 ' + (r.photo ? "تغییر عکس" : "افزودن عکس") + '</button><button type="button" class="btn small ghost hb-danger" data-hb-adact="deleted" data-id="' + esc(r.id) + '">🗑 حذف</button></div></article>';
    }).join("") : '<p class="hb-qmsg">موردی نیست.</p>';
  }
  function adShrink(file, cb) {
    var rd = new FileReader();
    rd.onload = function () { var im = new Image(); im.onload = function () {
      var side = 360, qual = 0.72, out = "";
      for (var k = 0; k < 8; k++) {
        var sc = Math.min(1, side / Math.max(im.width, im.height)), cv = document.createElement("canvas"); cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); out = cv.toDataURL("image/jpeg", qual);
        if (out.length <= 44000) return cb(out); qual = Math.max(0.5, qual - 0.07); side = Math.round(side * 0.88);
      }
      cb("");
    }; im.onerror = function () { cb(""); }; im.src = rd.result; };
    rd.readAsDataURL(file);
  }
  root.addEventListener("click", function (e) {
    var t = e.target, b2;
    if (t.closest && t.closest('[data-seg="hb-adf"] button')) { setTimeout(adRender, 0); return; }
    if ((b2 = t.closest && t.closest("[data-hb-adact]"))) {
      var st = b2.getAttribute("data-hb-adact"), id = b2.getAttribute("data-id");
      if (st === "deleted" && !confirm("این مورد برای همیشه حذف شود؟")) return;
      b2.disabled = true; api({ a: "adoptSet", t: tokGet(), id: id, status: st }).then(function (j) { if (!j.ok) { b2.disabled = false; return alert(errMsg(j.err)); } adLoad(); });
      return;
    }
    if ((b2 = t.closest && t.closest("[data-hb-adphoto]"))) { adPhotoId = b2.getAttribute("data-id"); q("[data-hb-adfile]").click(); }
  });
  q("[data-hb-adfile]").addEventListener("change", function () {
    var inp = this, f = inp.files[0]; if (!f || !adPhotoId) return; var id = adPhotoId; inp.value = "";
    adShrink(f, function (d) { if (!d) return alert("این عکس قابل استفاده نبود."); api({ a: "adoptSet", t: tokGet(), id: id, photo: d }).then(function (j) { if (!j.ok) return alert(errMsg(j.err)); toast("عکس ذخیره شد"); adLoad(); }); });
  });
  applyRole(); if (!(DRPAGE && isDr() && srvOn() && todayBox())) dview("list");
  checkImport();
  if (location.hash === "#request" && !DRPAGE) setTimeout(function () { var rb = q("[data-hb-req]"); if (rb) rb.click(); }, 400);
  syncCur();
  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) { try { navigator.serviceWorker.register("sw.js"); } catch (e) {} }
  render();
})();

// ابزار سن پت به سن انسان
(function () {
  var root = document.querySelector("[data-petage]"); if (!root) return;
  var res = root.querySelector("[data-pa-res]"), sizeBox = root.querySelector("[data-pa-size]"), birdBox = root.querySelector("[data-pa-bird]");
  function sp() { var b = root.querySelector('[data-seg="pa-sp"] .on'); return b ? b.getAttribute("data-v") : "dog"; }
  function sync() { var s = sp(); sizeBox.hidden = s !== "dog"; birdBox.hidden = s !== "bird"; }
  root.addEventListener("click", function () { setTimeout(sync, 0); }); sync();
  function stage(s, y) {
    if (s === "bird") return y < 1 ? "جوان" : "بالغ";
    var senior = s === "cat" ? 11 : 7;
    return y < 1 ? (s === "cat" ? "بچه‌گربه و نوجوان" : "توله و نوجوان") : y < 3 ? "جوان" : y < senior - 4 ? "بالغ" : y < senior ? "میانسال" : "مسن";
  }
  root.querySelector("[data-pa-go]").addEventListener("click", function () {
    var s = sp(), y = toolNum(root.querySelector("#pa-y").value) || 0, m = toolNum(root.querySelector("#pa-m").value) || 0, age = y + Math.min(11, Math.max(0, m)) / 12, h, note = "";
    res.hidden = false;
    if (!(age > 0)) { res.innerHTML = "<b>سن را وارد کنید</b><span>سال و ماه پت را بنویسید.</span>"; return; }
    if (s === "bird") {
      var life = Number(root.querySelector("#pa-bird").value); h = Math.min(100, age / life * 80); note = "برای پرندگان، سن با میانگین عمر گونه مقایسه شده است و فقط تصویری تقریبی می‌دهد.";
    } else {
      var per = s === "cat" ? 4 : { s: 4, m: 5, l: 6 }[root.querySelector("#pa-size").value];
      h = age <= 1 ? age * 15 : age <= 2 ? 15 + (age - 1) * 9 : 24 + (age - 2) * per;
    }
    var st = stage(s, age);
    res.innerHTML = "<b>حدود " + toolFa(Math.round(h)) + " سالگی انسان</b><span>مرحلهٔ زندگی: " + st + (st === "مسن" ? ". چکاپ منظم و آزمایش خون پیشنهاد می‌شود." : "") + "</span>" + (note ? "<span>" + note + "</span>" : "") + '<a class="btn small" href="health-book.html">ثبت واکسن و چکاپ در دفترچهٔ سلامت</a>';
  });
})();

// ابزار غذاهای سمی
(function () {
  var root = document.querySelector("[data-toxic]"); if (!root) return;
  var inp = root.querySelector("[data-tx-q]"), items = [].slice.call(root.querySelectorAll(".tx")), none = root.querySelector("[data-tx-none]");
  function norm(s) { return String(s || "").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/‌/g, "").toLowerCase(); }
  function apply() {
    var b = root.querySelector('[data-seg="tx-sp"] .on'), f = b ? b.getAttribute("data-v") : "", q = norm(inp.value).trim(), n = 0;
    items.forEach(function (li) {
      var ok = (!f || (" " + li.getAttribute("data-sp") + " ").indexOf(" " + f + " ") > -1) && (!q || norm(li.getAttribute("data-n") + " " + li.textContent).indexOf(q) > -1);
      li.hidden = !ok; if (ok) n++;
    });
    none.hidden = n > 0;
  }
  inp.addEventListener("input", apply);
  root.addEventListener("click", function () { setTimeout(apply, 0); });
})();

// چک‌لیست فوریت
(function () {
  var root = document.querySelector("[data-emg-tool]"); if (!root) return;
  var res = root.querySelector("[data-emg-res]"), bar = root.querySelector("[data-emg-bar]");
  bar.addEventListener("click", function () { res.scrollIntoView({ behavior: "smooth", block: "center" }); });
  function upd() {
    var u = root.querySelectorAll('[data-emg="u"]:checked').length, s = root.querySelectorAll('[data-emg="s"]:checked').length;
    res.className = "tool-res emg-res " + (u ? "emg-r" : s ? "emg-y" : "");
    if (u) res.innerHTML = "<b>🚨 فوری است</b><span>همین الان با دامپزشک تماس بگیرید یا پت را به نزدیک‌ترین کلینیک یا اورژانس دامپزشکی ببرید. منتظر بهتر شدن نمانید.</span>" + '<a class="btn small" data-ask="فوریت پت" href="contact.html">پیام به دکتر در واتساپ</a>';
    else if (s) res.innerHTML = "<b>ظرف ۲۴ ساعت باید دیده شود</b><span>برای امروز یا فردا ویزیت بگیرید. اگر علائم بدتر شد یا علائم فوری اضافه شد، فوراً اقدام کنید.</span>" + '<a class="btn small" href="booking.html">ثبت نوبت</a>';
    bar.hidden = !(u || s); bar.className = "emg-bar " + (u ? "emg-r" : "emg-y"); bar.textContent = u ? "🚨 فوری است؛ برای جزئیات بزنید" : "⏱ ظرف ۲۴ ساعت؛ برای جزئیات بزنید";
    if (u || s) return;
    res.innerHTML = "<b>علائم را تیک بزنید</b><span>اگر هیچ‌کدام از این علائم را ندارید ولی نگران هستید، با دکتر مشورت کنید.</span>";
  }
  root.addEventListener("change", upd);
})();

// صفحهٔ واگذاری پت (عمومی)
(function () {
  var root = document.querySelector("[data-adopt]"); if (!root) return;
  var grid = root.querySelector("[data-ad-grid]"), pets = [], form = root.querySelector("[data-ad-form]"), okBox = root.querySelector("[data-ad-ok]"), err = root.querySelector("[data-ad-err]");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function api(body) { return fetch(INFO.sheetApi, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, err: "net" }; }); }
  function wa(txt) { return "https://wa.me/" + INFO.whatsapp + "?text=" + encodeURIComponent(txt); }
  var deco = grid.innerHTML;
  function draw() {
    if (!pets.length) { grid.innerHTML = deco; return; }
    var b = root.querySelector('[data-seg="ad-sp"] .on'), f = b ? b.getAttribute("data-v") : "", list = pets.filter(function (p) { return !f || p.species === f; });
    grid.innerHTML = list.length ? list.map(function (p) {
      return '<article class="ad-card">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.species + " " + p.name + " برای واگذاری") + '" loading="lazy">' : '<div class="ad-ph" aria-hidden="true">🐾</div>')
        + '<div class="ad-in"><h3>' + esc(p.name) + '</h3><p class="ad-meta">' + esc(p.species) + " · " + esc(p.sex) + (p.age ? " · " + esc(p.age) : "") + "</p>"
        + '<p class="ad-tags">' + (p.city ? "📍 " + esc(p.city) + " · " : "") + "عقیم‌شده: " + esc(p.neutered) + " · واکسن: " + esc(p.vaccine) + "</p>"
        + (p.temper ? "<p>" + esc(p.temper) + "</p>" : "")
        + '<a class="btn small" target="_blank" rel="noopener" href="' + wa("سلام دکتر، می‌خواهم دربارهٔ واگذاری «" + p.name + "» (کد " + p.id + ") صحبت کنم.") + '">می‌خواهم این پت را بگیرم</a></div></article>';
    }).join("") : '<p class="ad-msg">' + (pets.length ? "موردی برای این گونه نیست." : "") + "</p>";
  }
  root.addEventListener("click", function (e) { if (e.target.closest && e.target.closest('[data-seg="ad-sp"] button')) setTimeout(draw, 0); });
  if (INFO.sheetApi) api({ a: "adoptList" }).then(function (j) { if (j.ok) { pets = j.pets; draw(); } else grid.insertAdjacentHTML("afterbegin", '<p class="ad-msg">بارگذاری فهرست ممکن نشد. کمی بعد دوباره امتحان کنید.</p>'); });
  function seg(n) { var b = root.querySelector('[data-seg="' + n + '"] .on'); return b ? b.getAttribute("data-v") : ""; }
  function val(id) { return root.querySelector("#" + id).value.trim(); }
  root.querySelector("[data-ad-send]").addEventListener("click", function () {
    var btn = this, digits = val("ad-contact").replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; }).replace(/\D/g, "");
    err.hidden = true;
    if (!val("ad-name")) { err.textContent = "نام پت را بنویسید."; err.hidden = false; return; }
    if (digits.length < 10) { err.textContent = "شمارهٔ تماس را کامل بنویسید."; err.hidden = false; return; }
    if (!root.querySelector("#ad-consent").checked) { err.textContent = "تیک موافقت را بزنید."; err.hidden = false; return; }
    btn.disabled = true; btn.textContent = "در حال ثبت…";
    api({ a: "adoptSubmit", species: seg("ad-fsp"), name: val("ad-name"), age: val("ad-age"), sex: seg("ad-sex"), neutered: val("ad-neu"), vaccine: val("ad-vac"), temper: val("ad-temper"), reason: val("ad-reason"), city: val("ad-city"), contact: val("ad-contact"), consent: 1, hp: val("ad-hp") }).then(function (j) {
      btn.disabled = false; btn.textContent = "ثبت درخواست واگذاری";
      if (!j.ok) { err.textContent = j.err === "busy" ? "تعداد درخواست‌ها زیاد است؛ کمی بعد دوباره امتحان کنید." : j.err === "net" ? "اتصال با سرور برقرار نشد. اینترنت را بررسی کنید." : "ثبت انجام نشد؛ اطلاعات را بررسی کنید."; err.hidden = false; return; }
      form.hidden = true; okBox.hidden = false;
      okBox.innerHTML = "<b>✅ درخواست شما ثبت شد</b><span>کد پیگیری: <bdi dir=\"ltr\">" + esc(j.id) + "</bdi>. حالا عکس‌های پت را به واتساپ دکتر بفرستید تا بعد از بررسی همراه آگهی منتشر شود.</span>" + '<a class="btn small" target="_blank" rel="noopener" href="' + wa("سلام دکتر، درخواست واگذاری پت ثبت کردم. کد: " + j.id + " (نام پت: " + val("ad-name") + ")") + '">ارسال عکس در واتساپ</a>';
      okBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
})();

// اصالت‌سنجی شناسنامه (عمومی)
(function () {
  var root = document.querySelector("[data-vfy]"); if (!root) return;
  var res = root.querySelector("[data-vf-res]");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function jy(iso) { try { return new Date(iso + "T12:00:00").toLocaleDateString("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }); } catch (e) { return iso; } }
  function show(cls, html) { res.hidden = false; res.className = "tool-res vf-" + cls; res.innerHTML = html; }
  root.querySelector("[data-vf-go]").addEventListener("click", function () {
    var code = root.querySelector("#vf-code").value.trim(), au = root.querySelector("#vf-auth").value.trim(), btn = this;
    if (!code || !au) { show("bad", "<b>هر دو کد را بنویسید</b><span>شمارهٔ شناسنامه (مثل NM-1234) و کد اصالت (شش نویسه).</span>"); return; }
    if (!INFO.sheetApi) { show("bad", "<b>اصالت‌سنجی فعلاً در دسترس نیست</b>"); return; }
    btn.disabled = true; show("wait", "<b>در حال بررسی…</b>");
    fetch(INFO.sheetApi, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ a: "verifyPublic", code: code, auth: au }) })
      .then(function (r) { return r.json(); }).catch(function () { return { ok: false, err: "net" }; }).then(function (j) {
        btn.disabled = false;
        if (!j.ok) { show("bad", "<b>" + (j.err === "locked" ? "این کد چند بار اشتباه بررسی شد و موقتاً قفل است. یک ساعت دیگر دوباره امتحان کنید." : j.err === "net" ? "اتصال با سرور برقرار نشد. اینترنت را بررسی کنید." : "تعداد بررسی‌ها زیاد است؛ کمی بعد دوباره امتحان کنید.") + "</b>"); return; }
        if (j.valid) show("ok", "<b>✅ شناسنامه معتبر است</b><span>" + esc(j.pet.name) + " (" + esc(j.pet.species) + ")</span><span>تاریخ صدور: " + esc(jy(j.pet.created)) + "</span><span>نام پت را با شناسنامه مقایسه کنید. سوابق واکسن و ضدانگل را سرپرست در گوشی خودش نشان می‌دهد.</span>");
        else show("bad", "<b>❌ معتبر نیست</b><span>کدها با هم نمی‌خوانند یا شناسنامه‌ای با این کد وجود ندارد. دو کد را دوباره بررسی کنید؛ اگر باز هم همین بود، شناسنامه را معتبر ندانید.</span>");
      });
  });
  (function () { try { var sp = new URLSearchParams(location.search), c0 = sp.get("c"), a0 = sp.get("a"); if (c0) root.querySelector("#vf-code").value = c0; if (a0) root.querySelector("#vf-auth").value = a0; if (c0 && a0) root.querySelector("[data-vf-go]").click(); } catch (e) {} })();
})();

(function () {
  try {
    var ua = navigator.userAgent || "", ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), and = /Android/i.test(ua);
    if (!ios && !and) return;
    var hide = ios ? "android" : "ios", n = document.querySelectorAll('[data-how="' + hide + '"]');
    for (var i = 0; i < n.length; i++) n[i].hidden = true;
  } catch (e) {}
})();
