/**
 * سرور مشترک سایت دکتر نیلوفر مساوات — Google Apps Script
 * یک شیت و یک اسکریپت برای:
 *   ۱) چرخ «هدیه به کوچولوها»  (شیت Spins)
 *   ۲) شناسنامهٔ سلامت پت‌ها  (شیت‌های Pets و Records)
 *
 * پیش از استفاده در Project Settings ← Script Properties این سه مقدار را بسازید:
 *   SECRET     یک رمز طولانی و تصادفی (امضای کدها و توکن دکتر)
 *   ADMIN_KEY  رمزی که فقط شما بدانید (صفحهٔ بررسی کد جایزه)
 *   DR_PASS    رمز ورود دکتر به شناسنامه (همان که در سایت «ورود دکتر» می‌زنید)
 *   (v37) کاربران و نقش‌ها از داخل سایت (☰ ← کاربران) ساخته می‌شوند؛ شیت‌های Users و Roles خودکار ساخته می‌شوند و رمزها فقط هش‌شده در Script Properties (PW_...) می‌مانند.
 *   SEC_USERS  (اختیاری، v36) منشی‌ها به شکل «نام:رمز» جدا با کاما یا خط جدید؛ مثلاً  سارا:1111,علی:2222
 *              منشی حذف‌شده از این فهرست دیگر وارد نیست. رمز مشترک SEC_PASS هم تا وقتی هست کار می‌کند.
 */
var CFG = {
  weights: { free: 2, consult: 10, d10: 28, d20: 15, d30: 5, retry: 40 },
  maxFreePerMonth: 3,      // حداکثر ویزیت رایگان در هر ماه
  maxSpinsPerDay: 300,     // حداکثر چرخش در روز از کل سایت
  validDays: 7,            // اعتبار جایزه
  tz: 'Asia/Tehran',
  sheetName: 'Spins'
};
var LABELS = {
  free: 'ویزیت رایگان', consult: 'مشاورهٔ آنلاین رایگان',
  d10: '۱۰٪ تخفیف ویزیت', d20: '۲۰٪ تخفیف ویزیت', d30: '۳۰٪ تخفیف ویزیت', retry: 'یک بار دیگر'
};
var COL = { time: 0, code: 1, prize: 2, exp: 3, dev: 4, used: 5, usedAt: 6 };

function prop_(k) { return PropertiesService.getScriptProperties().getProperty(k); }
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(CFG.sheetName);
  if (!sh) {
    sh = ss.insertSheet(CFG.sheetName);
    sh.appendRow(['زمان', 'کد', 'جایزه', 'انقضا', 'دستگاه', 'استفاده شد؟', 'زمان استفاده']);
    sh.setFrozenRows(1);
    look_(sh, LOOK.Spins);
  }
  return sh;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function day_(d) { return Utilities.formatDate(d, CFG.tz, 'yyyy-MM-dd'); }
function month_(d) { return Utilities.formatDate(d, CFG.tz, 'yyyy-MM'); }

// امضای کوتاه برای هر کد
function sig_(digits, prize, exp) {
  var raw = Utilities.computeHmacSha256Signature(digits + '|' + prize + '|' + exp, prop_('SECRET') || 'change-me');
  var hex = raw.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
  return hex.slice(0, 4).toUpperCase();
}
function pickPrize_(noRetry, freeLeft) {
  var ids = Object.keys(CFG.weights).filter(function (k) { return !(noRetry && k === 'retry'); });
  var sum = ids.reduce(function (a, k) { return a + CFG.weights[k]; }, 0), r = Math.random() * sum;
  var id = ids[ids.length - 1];
  for (var i = 0; i < ids.length; i++) { r -= CFG.weights[ids[i]]; if (r < 0) { id = ids[i]; break; } }
  if (id === 'free' && freeLeft <= 0) id = 'd20';
  return id;
}


// ======================= شناسنامهٔ سلامت =======================
var H = {
  prefix: 'NM-',                 // پیشوند کد پت
  tokenDays: 3,                  // اعتبار توکن دکتر (بدون «مرا به خاطر بسپار»)
  maxFails: 8,                   // تلاش ناموفق ورود در ۱۰ دقیقه
  ownerTypes: ['ضدانگل داخلی', 'ضدانگل خارجی (کک و کنه)', 'وزن', 'دارو', 'سایر'],   // صاحب پت می‌تواند ثبت کند
  allTypes: ["واکسن", "ضدانگل داخلی", "ضدانگل خارجی (کک و کنه)", "ویزیت", "وزن", "دارو", "عقیم‌سازی", "آزمایش", "سایر"]
};
var PET_COLS = ['code', 'key', 'name', 'en', 'owner', 'guardian', 'species', 'breed', 'breedEn', 'birth', 'plan', 'consent', 'created', 'updated', 'deleted', 'auth', 'sex', 'neut', 'phone', 'smsok'];
var SMS_COLS = ['time', 'to', 'kind', 'text', 'status', 'response', 'raw', 'pkey'];
var SMS_CTX_ = null;
var PT_COLS = ['id', 'pkey', 'created', 'updated', 'date', 'name', 'species', 'breed', 'owner', 'phone', 'reason', 'note', 'follow', 'code', 'deleted', 'fee', 'paid', 'pay', 'fno', 'birth', 'sex', 'neut', 'otitle'];
var ACT_COLS = ['day', 'time', 'kind', 'ref', 'name'];
var SV_COLS = ['id', 'name', 'price', 'active', 'sort', 'updated', 'cost', 'pct', 'stock', 'grp', 'rep', 'repDays'];   // cost = هزینهٔ مصرفی (خرید) هر واحد؛ pct = درصد سهم دکتر (خالی = پیش‌فرض)
var CUR_ROLE_ = '', CUR_USER_ = '', CUR_CTX_ = null;
function defPct_() { var n = Number(prop_('DR_PCT')); return isFinite(n) && prop_('DR_PCT') !== null && prop_('DR_PCT') !== '' ? Math.max(0, Math.min(100, n)) : 50; }
var INV_COLS = ['id', 'created', 'updated', 'date', 'pkey', 'vid', 'name', 'owner', 'phone', 'items', 'sub', 'disc', 'total', 'status', 'paid', 'method', 'paidAt', 'note', 'tax', 'payBy'];
var REP_COLS = ['id', 'created', 'updated', 'date', 'pkey', 'fno', 'name', 'owner', 'phone', 'service', 'invoice', 'status', 'note', 'deleted', 'type'];
var Q_COLS = ['id', 'created', 'updated', 'date', 'time', 'pkey', 'name', 'species', 'breed', 'owner', 'phone', 'status', 'src', 'note'];
var AP_COLS = ['id', 'created', 'updated', 'date', 'time', 'name', 'species', 'breed', 'owner', 'phone', 'reason', 'note', 'status', 'pkey', 'deleted', 'rem'];
var REC_COLS = ['id', 'code', 'type', 'date', 'name', 'brand', 'serial', 'place', 'extra', 'freq', 'how', 'dur', 'end', 'weight', 'next', 'closed', 'dr', 'created', 'updated', 'deleted', 'src'];

function hsheet_(name, cols) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name); sh.appendRow(cols); sh.setFrozenRows(1);
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@');   // متن ساده: تاریخ‌ها خودکار تبدیل نشوند
    if (LOOK[name]) look_(sh, LOOK[name]);
    if (MIG[name]) PropertiesService.getScriptProperties().setProperty(MIG[name].key, '1');
  } else {
    if (MIG[name] && !MIGDONE[name]) migCols_(sh, name);
    var lc = sh.getLastColumn(); if (lc < cols.length && lc > 0) sh.getRange(1, lc + 1, 1, cols.length - lc).setValues([cols.slice(lc)]);   // ستون‌های تازه: سرستون موقت تا «مرتب‌کردن ظاهر»
  }
  return sh;
}
// جابه‌جایی یک‌باره: ستون «نژاد» از آخر جدول به بعد از «گونه».
// روش امن: داده‌ها را می‌خواند و با ترتیب جدید بازنویسی می‌کند؛ فقط اگر داده‌ها واقعاً هنوز با ترتیب قدیم باشند (تشخیص از روی ستون تلفن).
var MIG = {
  Patients: { key: 'MIG2_PT', old: ['id', 'pkey', 'created', 'updated', 'date', 'name', 'species', 'owner', 'phone', 'reason', 'note', 'follow', 'code', 'deleted', 'fee', 'paid', 'pay', 'breed'] },
  Appts: { key: 'MIG2_AP', old: ['id', 'created', 'updated', 'date', 'time', 'name', 'species', 'owner', 'phone', 'reason', 'note', 'status', 'pkey', 'deleted', 'rem', 'breed'] }
}, MIGDONE = {};
function migCols_(sh, name) {
  var m = MIG[name], props = PropertiesService.getScriptProperties();
  if (props.getProperty(m.key)) { MIGDONE[name] = 1; return; }
  var lock = LockService.getDocumentLock(); lock.waitLock(20000);
  try {
    if (props.getProperty(m.key)) { MIGDONE[name] = 1; return; }
    var cols = name === 'Patients' ? PT_COLS : AP_COLS, old = m.old, n = sh.getLastRow(), isPh = function (x) { return /^0?9\d{9}$/.test(String(x).replace(/\D/g, '')); };
    if (n > 1) {
      var W = Math.max(old.length, cols.length); if (sh.getMaxColumns() < W) sh.insertColumnsAfter(sh.getMaxColumns(), W - sh.getMaxColumns());
      var v = sh.getRange(2, 1, n - 1, W).getDisplayValues();
      var oldPh = old.indexOf('phone'), newPh = cols.indexOf('phone'), a = 0, b = 0;
      v.forEach(function (row) { if (isPh(row[oldPh])) a++; if (isPh(row[newPh])) b++; });
      if (a > 0) {   // ردیف‌هایی با ترتیب قدیم پیدا شد → بازنویسی (هر ردیف جداگانه تشخیص داده می‌شود)
        var ss = SpreadsheetApp.getActiveSpreadsheet(), bn = name + ' پشتیبان';
        if (!ss.getSheetByName(bn)) { try { sh.copyTo(ss).setName(bn); } catch (e1) {} }
        var out = v.map(function (row) {
          var po = isPh(row[oldPh]), pn = isPh(row[newPh]), isOld = po && !pn ? true : pn && !po ? false : a >= b;
          return cols.map(function (c, ci) { var k = isOld ? old.indexOf(c) : ci, x = k < 0 ? '' : String(row[k]); if (c === 'phone' && /^9\d{9}$/.test(x)) x = '0' + x; return x; });
        });
        var rg = sh.getRange(2, 1, n - 1, W); rg.setNumberFormat('@'); rg.setValues(out.map(function (row) { while (row.length < W) row.push(''); return row; }));
      }
    }
    if (LOOK[name]) sh.getRange(1, 1, 1, LOOK[name].labels.length).setValues([LOOK[name].labels]);
    props.setProperty(m.key, '1'); MIGDONE[name] = 1;
  } catch (e) { props.setProperty('MIG_ERR', name + ': ' + e); MIGDONE[name] = 1; }
  finally { lock.releaseLock(); }
}
function str_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, CFG.tz, 'yyyy-MM-dd');
  return v === null || v === undefined ? '' : String(v);
}
// ---- تاریخ شمسی در شیت ----
// در شیت شمسی نوشته می‌شود (مثل 1405/09/01 یا 1405/09/01 14:30:00)؛ هنگام خواندن برای محاسبه‌ها به میلادی برمی‌گردد.
var DATE_KEYS = { first: 1, last: 1, birth: 1, created: 1, updated: 1, date: 1, follow: 1, next: 1, end: 1, time: 1, day: 1, approved: 1 };
function g2jStr_(v) {
  var m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}:\d{2}(?::\d{2})?))?$/.exec(String(v || '')); if (!m || +m[1] < 1900) return v;
  var j = jalali_(m[1] + '-' + m[2] + '-' + m[3]), p = function (n) { return (n < 10 ? '0' : '') + n; };
  return j[0] + '/' + p(j[1]) + '/' + p(j[2]) + (m[4] ? ' ' + m[4] : '');
}
function j2g_(jy, jm, jd) {
  jy += 1595; var days = -355668 + 365 * jy + Math.floor(jy / 33) * 8 + Math.floor(((jy % 33) + 3) / 4) + jd + (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  var gy = 400 * Math.floor(days / 146097); days %= 146097;
  if (days > 36524) { gy += 100 * Math.floor(--days / 36524); days %= 36524; if (days >= 365) days++; }
  gy += 4 * Math.floor(days / 1461); days %= 1461;
  if (days > 365) { gy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
  var gd = days + 1, sal = [0, 31, ((gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], gm;
  for (gm = 1; gm < 13 && gd > sal[gm]; gm++) gd -= sal[gm];
  return [gy, gm, gd];
}
function j2gStr_(v) {
  var s = String(v || '').replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); });
  var m = /^(1[34]\d\d)\/(\d{1,2})\/(\d{1,2})(?: (\d{2}:\d{2}(?::\d{2})?))?$/.exec(s); if (!m) return v;
  var g = j2g_(+m[1], +m[2], +m[3]), p = function (n) { return (n < 10 ? '0' : '') + n; };
  return g[0] + '-' + p(g[1]) + '-' + p(g[2]) + (m[4] ? 'T' + m[4] : '');
}
// تبدیل یک‌بارهٔ تاریخ‌های میلادی موجود در شیت به شمسی (از منوی «مرتب‌کردن ظاهر»)
function convDates_(name, cols) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name); if (!sh) return;
  var n = sh.getLastRow(); if (n < 2) return;
  var idx = []; cols.forEach(function (c, i) { if (DATE_KEYS[c]) idx.push(i); }); if (!idx.length) return;
  idx.forEach(function (i) {
    var rg = sh.getRange(2, i + 1, n - 1, 1), v = rg.getValues();
    var out = v.map(function (r) { var x = r[0]; if (x instanceof Date) x = Utilities.formatDate(x, CFG.tz, (x.getHours() || x.getMinutes() || x.getSeconds()) ? "yyyy-MM-dd'T'HH:mm:ss" : 'yyyy-MM-dd'); return [g2jStr_(String(x === null || x === undefined ? '' : x))]; });
    rg.setNumberFormat('@'); rg.setValues(out);
  });
}
function readAll_(sh, cols) {
  var v = sh.getDataRange().getValues(), out = [], i, j;
  for (i = 1; i < v.length; i++) {
    var o = { _row: i + 1 }; for (j = 0; j < cols.length; j++) o[cols[j]] = str_(v[i][j]);
    if (o.phone && /^9\d{9}$/.test(o.phone)) o.phone = '0' + o.phone;
    for (j = 0; j < cols.length; j++) if (DATE_KEYS[cols[j]] && o[cols[j]]) o[cols[j]] = j2gStr_(o[cols[j]]);   // شیت صفرِ اول را حذف کرده بود
    if (cols === AD_COLS || cols === PR_COLS) o.status = normStatus_(o.status);   // وضعیت ممکن است با آیکون و فارسی نوشته شده باشد
    out.push(o);
  }
  return out;
}
function writeRow_(sh, cols, o, row) {
  var arr = cols.map(function (c) { var x = o[c] === undefined || o[c] === null ? '' : String(o[c]); return DATE_KEYS[c] ? g2jStr_(x) : x; });
  var si = cols === AD_COLS || cols === PR_COLS ? cols.indexOf('status') : -1;
  if (si > -1) arr[si] = statusLabel_(cols === AD_COLS ? AD_LABEL : PR_LABEL, o.status);
  if (!row) row = sh.getLastRow() + 1;
  var rg = sh.getRange(row, 1, 1, cols.length); rg.setNumberFormat('@'); rg.setValues([arr]);   // متن ساده: صفر اول شماره حذف نشود
}
function clip_(v, n) { return String(v === undefined || v === null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, n || 100); }
function date_(v) { v = String(v || ''); return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : ''; }
function norm_(s) { return String(s || '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/‌/g, '').toLowerCase().trim(); }
function rnd_(n) { var s = '', u; while (s.length < n) { u = Utilities.getUuid().replace(/-/g, ''); s += u; } return s.slice(0, n); }
function nowIso_() { return Utilities.formatDate(new Date(), CFG.tz, "yyyy-MM-dd'T'HH:mm:ss"); }

// ---- توکن دکتر ----
function mkToken_(days, role, uid) {
  var exp = Date.now() + (days || H.tokenDays) * 86400000, u = (uid === undefined || uid === null) ? '' : String(uid);
  return role === 'sec' ? exp + '.' + sig16_('sec|' + exp + (u ? '|' + u : '')) + 's' + u : role === 'mgr' ? exp + '.' + sig16_('mgr|' + exp) + 'm' : exp + '.' + sig16_('dr|' + exp);
}
function sig16_(txt) {
  var raw = Utilities.computeHmacSha256Signature(txt, prop_('SECRET') || 'change-me');
  return raw.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('').slice(0, 24);
}
function okToken_(t) { return roleOf_(t) === 'dr'; }
// ---- چند منشی: Script Property با نام SEC_USERS به شکل «نام:رمز» جدا با کاما یا خط جدید ----
function secUsers_() {
  var out = []; String(prop_('SEC_USERS') || '').split(/[\n,،;]+/).forEach(function (x) {
    var i = x.indexOf(':'); if (i < 1) return; var n = x.slice(0, i).trim(), pw = x.slice(i + 1).trim(); if (n && pw) out.push({ name: n.slice(0, 30), pass: pw, id: hashId_(n) });
  });
  return out.slice(0, 20);
}
function hashId_(name) { var h = 0, s = String(name), i; for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return String(10 + (h % 90)); }
function userOf_(t) {   // نام کاربر از روی توکن؛ برای توکن‌های قدیمی (رمز مشترک) خالی
  if (CUR_CTX_) return CUR_CTX_.name;
  var m = /^(\d{10,16})\.([0-9a-f]{24})s(\d{2})$/.exec(String(t || '')); if (!m) return '';
  var us = secUsers_().filter(function (u) { return u.id === m[3]; }); return us.length ? us[0].name : '';
}
// ======================= کاربران و نقش‌ها (v37) =======================
// شیت Users: id, name, role, extra (JSON: مجوزهای اضافه با تاریخ پایان), active, created, updated, must
// شیت Roles: key, name, base (dr|sec), perms (جداشده با کاما)؛ رمزها فقط به‌صورت هش در Script Properties (PW_<id>)
var USERS_COLS = ['id', 'name', 'role', 'extra', 'active', 'created', 'updated', 'must', 'deny', 'title', 'lic', 'phone', 'dept'];
var ROLE_COLS = ['key', 'name', 'base', 'perms', 'builtin'];
var DEPT_COLS = ['key', 'name', 'active', 'created', 'type', 'sort', 'kind', 'link', 'icon'];   // type: para = پاراکلینیک (نتیجه + لینک صاحب پت) | care = درمانی (جراحی، دندان…)
var TPL_COLS = ['id', 'dept', 'name', 'fields', 'active', 'updated'];
var REF_COLS = ['id', 'created', 'updated', 'date', 'pkey', 'vid', 'name', 'species', 'owner', 'phone', 'fno', 'fromId', 'fromName', 'dept', 'toId', 'toName', 'reason', 'note', 'services', 'status', 'result', 'resultBy', 'resultAt', 'invoice', 'x'];
// فهرست مجوزها (کلید، عنوان، گروه)؛ مجوزهای هر بخش (d_ = کار در بخش، dh_ = دیدن سوابق) خودکار اضافه می‌شوند
var PERMS_DEF = [
  ['today', 'امروز و صف پذیرش', 'مراجعین'], ['patients', 'همه بیماران (دیدن)', 'مراجعین'], ['pat_edit', 'ثبت و ویرایش بیمار', 'مراجعین'], ['pat_del', 'حذف مراجعه', 'مراجعین'], ['appts', 'نوبت‌ها', 'مراجعین'],
  ['clinical', 'یادداشت و سوابق پزشکی', 'پرونده'], ['refer', 'ارجاع دادن', 'پرونده'],
  ['inv_view', 'دیدن فاکتورها', 'صورتحساب'], ['inv_issue', 'صدور فاکتور', 'صورتحساب'], ['inv_pay', 'دریافت وجه و تخفیف', 'صورتحساب'], ['void', 'ابطال فاکتور', 'صورتحساب'],
  ['rep_day', 'گزارش روز', 'مالی'], ['rep_dr', 'گزارش دکتر (سهم و هزینه)', 'مالی'], ['tariff', 'تعرفه‌ها', 'مالی'],
  ['book', 'شناسنامه‌ها', 'شناسنامه'], ['adopt', 'واگذاری', 'شناسنامه'],
  ['inv_see', 'دیدن داروخانه، انبار و تجهیزات', 'دارو و تجهیزات'], ['stock_use', 'ثبت مصرف دارو و اقلام', 'دارو و تجهیزات'], ['buy_entry', 'ثبت فاکتور خرید (در انتظار تأیید)', 'دارو و تجهیزات'], ['stock_mgr', 'مدیریت انبار: تعریف کالا، تأیید خرید، اصلاح موجودی، تجهیزات', 'دارو و تجهیزات'],
  ['msg_send', 'ارسال دستی پیام و لینک به صاحب پت', 'پیام‌ها'], ['msg_cfg', 'تنظیم پیام‌ها (دستی، خودکار، خاموش)', 'پیام‌ها'],
  ['users', 'کاربران، نقش‌ها، بخش‌ها و هشدارها', 'مدیریت']
];
var PERM_LIST = {}; PERMS_DEF.forEach(function (p) { PERM_LIST[p[0]] = p[1]; });
var ACT_PERM = {
  todayList: 'today', todayBundle: 'today', qList: 'today', qAdd: 'today', qSet: 'today', touch: 'today',
  patList: 'patients', lookup: 'patients', patSave: 'pat_edit', patPatient: 'pat_edit', patSms: 'pat_edit', patDel: 'pat_del',
  apList: 'appts', apSave: 'appts', apSet: 'appts', apRemind: 'appts',
  invList: 'inv_view', payList: 'inv_view', svcList: 'inv_view', invSave: 'inv_issue', invPay: 'inv_pay', invDisc: 'inv_pay', invVoid: 'void',
  repList: 'rep_dr', workList: 'rep_dr', docList: 'inv_view', svcSave: 'tariff',
  search: 'book', get: 'book', savePet: 'book', saveRec: 'book', delRec: 'book', rotate: 'book', deletePet: 'book', verifyCode: 'book', useCode: 'book', verifyPet: 'book', petReqList: 'book', petReqSet: 'book', petRemind: 'book',
  adoptAdmin: 'adopt', adoptSet: 'adopt',
  userList: 'users', userSave: 'users', roleSave: 'users', deptSave: 'users', secUsers: 'users',
  refSave: 'refer', tplSave: 'users', auditList: 'users', msgCfgSet: 'msg_cfg', msgFileSet: 'msg_cfg', msgCfgGet: 'msg_send', msgDueList: 'msg_send', msgSend: 'msg_send', msgFree: 'msg_send', msgFile: 'msg_send'
};
var FREE_ACT = { expList: 1, metaGet: 1, metaSet: 1, dataQuery: 1, tblList: 1, tblSave: 1, tblDel: 1, refSeen: 1, drugPick: 1, svcStock: 1, refShare: 1, refSms: 1, fileUp: 1, fileList: 1, fileGet: 1, fileDel: 1, cfgGet: 1, cfgSet: 1, stkReport: 1, buyMeta: 1, stkList: 1, stkGet: 1, itemSave: 1, stkUse: 1, stkAdj: 1, buySave: 1, buyList: 1, buySet: 1, eqLogSave: 1, alertCfg: 1, alertTest: 1, tplList: 1, refResult: 1, refSvc: 1, me: 1, pwChange: 1, deptList: 1, refList: 1, refDone: 1, refSet: 1, refTargets: 1 };   // کنترل دقیق‌تر داخل خود تابع
var SEC_DEF = 'today,patients,pat_edit,appts,inv_view,inv_pay,rep_day,inv_see,msg_send';
var DOC_DEF = 'today,patients,pat_edit,appts,clinical,refer,inv_view,inv_issue,inv_see,stock_use';
var ROLE_SEED = [
  { key: 'dr', name: 'دکتر', base: 'dr', perms: '*', builtin: '1' },
  { key: 'mgr', name: 'مدیر', base: 'dr', perms: '*', builtin: '1' },
  { key: 'doc', name: 'دکتر عمومی', base: 'dr', perms: DOC_DEF, builtin: '' },
  { key: 'sec', name: 'منشی', base: 'sec', perms: SEC_DEF, builtin: '1' }
];
function deptsAll_() { return usersAll_().d; }
function customPerms_() { var l = cfgAll_().perm_defs, o = []; (Array.isArray(l) ? l : []).forEach(function (p) { if (p && /^c_[a-z0-9_]{1,24}$/.test(String(p.key || '')) && p.label) o.push({ key: p.key, label: clip_(p.label, 60), group: clip_(p.group || 'سفارشی', 30) }); }); return o; }
function allPerms_() { var o = Object.keys(PERM_LIST); deptsAll_().forEach(function (d) { if (d.active !== '0') o.push('d_' + d.key, 'dh_' + d.key); }); customPerms_().forEach(function (p) { o.push(p.key); }); return o; }
function permDefs_() {
  var out = PERMS_DEF.map(function (p) { return { key: p[0], label: p[1], group: p[2] }; });
  customPerms_().forEach(function (p) { out.push(p); });
  deptsAll_().forEach(function (d) { if (d.active === '0') return; out.push({ key: 'd_' + d.key, label: 'کار در بخش (ارجاع، نتیجه، هزینه)', group: 'بخش ' + d.name }); out.push({ key: 'dh_' + d.key, label: 'دیدن سوابق بیمارانِ ارجاعی', group: 'بخش ' + d.name }); });
  return out;
}
function legacyPerms_(role) {
  if (role === 'dr' || role === 'mgr') return allPerms_();
  if (role === 'sec') return SEC_DEF.split(',');
  return [];
}
function usersAll_() {
  var cache = CacheService.getScriptCache(), hit = null;
  try { hit = cache.get('usr_all'); if (hit) return JSON.parse(hit); } catch (e) {}
  var rsh = hsheet_('Roles', ROLE_COLS), rr = readAll_(rsh, ROLE_COLS);
  if (!rr.length) { ROLE_SEED.forEach(function (r) { writeRow_(rsh, ROLE_COLS, r, 0); }); rr = readAll_(rsh, ROLE_COLS); PropertiesService.getScriptProperties().setProperty('ROLES_V38', '1'); }
  else if (!prop_('ROLES_V38')) {   // ارتقای نقش‌های نسخهٔ v37 به مجوزهای جزئی
    rr.forEach(function (r) {
      var old = String(r.perms || '').split(',').filter(Boolean);
      if (r.builtin === '1' && (r.key === 'dr' || r.key === 'mgr')) r.perms = '*';
      else if (r.key === 'sec' && r.builtin === '1') r.perms = SEC_DEF;
      else r.perms = (r.base === 'sec' ? SEC_DEF : DOC_DEF).split(',').concat(old).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(',');
      writeRow_(rsh, ROLE_COLS, r, r._row);
    });
    PropertiesService.getScriptProperties().setProperty('ROLES_V38', '1');
  }
  if (!prop_('ROLES_V40')) {   // v40: دیدن انبار برای منشی، و دیدن + مصرف برای نقش‌های دکتر
    rr.forEach(function (r) {
      if (r.perms === '*') return; var p = String(r.perms || '').split(',').filter(Boolean), add = r.base === 'sec' ? ['inv_see'] : ['inv_see', 'stock_use'];
      add.forEach(function (x) { if (p.indexOf(x) < 0) p.push(x); }); r.perms = p.join(','); writeRow_(rsh, ROLE_COLS, r, r._row);
    });
    PropertiesService.getScriptProperties().setProperty('ROLES_V40', '1');
  }
  if (!prop_('ROLES_V45')) {   // v45: نقش‌های پذیرش تیک ارسال دستی پیام را می‌گیرند
    rr.forEach(function (r) { if (r.perms === '*' || r.base !== 'sec') return; var p = String(r.perms || '').split(',').filter(Boolean); if (p.indexOf('msg_send') < 0) { p.push('msg_send'); r.perms = p.join(','); writeRow_(rsh, ROLE_COLS, r, r._row); } });
    PropertiesService.getScriptProperties().setProperty('ROLES_V45', '1');
  }
  var out = {
    u: readAll_(hsheet_('Users', USERS_COLS), USERS_COLS).map(function (r) { return { id: r.id, name: r.name, role: r.role, extra: r.extra, deny: r.deny, active: r.active, must: r.must, title: r.title || '', lic: r.lic || '', phone: r.phone || '', dept: r.dept || '' }; }),
    r: rr.map(function (r) { return { key: r.key, name: r.name, base: r.base, perms: r.perms, builtin: r.builtin }; }),
    d: readAll_(hsheet_('Depts', DEPT_COLS), DEPT_COLS).map(function (r) { return { key: r.key, name: r.name, active: r.active, type: r.type === 'care' ? 'care' : 'para', sort: num_(r.sort), kind: r.kind || '', link: r.link || '', icon: r.icon || '' }; }).sort(function (x, y) { return x.sort - y.sort; })
  };
  try { cache.put('usr_all', JSON.stringify(out), 120); } catch (e2) {}
  return out;
}
function usersDrop_() { try { CacheService.getScriptCache().remove('usr_all'); } catch (e) {} }
function rolePerms_(role) { var p = String(role.perms || ''); return p === '*' ? allPerms_() : p.split(',').filter(Boolean); }
function userCtx_(uid) {
  var all = usersAll_(), u = null, i;
  for (i = 0; i < all.u.length; i++) if (String(all.u[i].id) === String(uid)) { u = all.u[i]; break; }
  if (!u || u.active === '0') return null;
  var role = null; for (i = 0; i < all.r.length; i++) if (all.r[i].key === u.role) { role = all.r[i]; break; }
  if (!role) return null;
  var known = {}; allPerms_().forEach(function (p) { known[p] = 1; });
  var perms = {}; rolePerms_(role).forEach(function (p) { if (known[p]) perms[p] = 1; });
  var ex = {}; try { ex = JSON.parse(u.extra || '{}') || {}; } catch (e) {}
  var td = today_(); for (var p in ex) if (known[p] && (!ex[p] || String(ex[p]) >= td)) perms[p] = 1;
  String(u.deny || '').split(',').forEach(function (p) { delete perms[p]; });
  return { id: u.id, name: u.name, role: role.key, roleName: role.name, base: role.base === 'sec' ? 'sec' : 'dr', perms: perms, must: u.must === '1', title: u.title || '', lic: u.lic || '', dept: u.dept || '' };
}
function myPerms_() { if (CUR_CTX_) return CUR_CTX_.perms; var o = {}; legacyPerms_(CUR_ROLE_).forEach(function (p) { o[p] = 1; }); return o; }
function can_(p) { return !!myPerms_()[p]; }
function myId_() { return CUR_CTX_ ? String(CUR_CTX_.id) : (CUR_ROLE_ === 'dr' ? 'dr' : CUR_ROLE_ === 'mgr' ? 'mgr' : ''); }
function myName_() { return CUR_CTX_ ? CUR_CTX_.name : (CUR_USER_ || (CUR_ROLE_ === 'dr' ? 'دکتر' : CUR_ROLE_ === 'mgr' ? 'مدیر' : 'منشی')); }
function mkUserToken_(days, uid) { var exp = Date.now() + (days || H.tokenDays) * 86400000; return exp + '.' + sig16_('usr|' + exp + '|' + uid) + 'u' + uid; }
function pwHash_(salt, pass) {
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + '|' + pass + '|' + (prop_('SECRET') || ''));
  return raw.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}
function pwSet_(uid, pass) { var salt = rnd_(10); PropertiesService.getScriptProperties().setProperty('PW_' + uid, salt + ':' + pwHash_(salt, String(pass))); }
function pwCheck_(uid, pass) { var v = prop_('PW_' + uid) || '', i = v.indexOf(':'); if (i < 1) return false; return pwHash_(v.slice(0, i), String(pass)) === v.slice(i + 1); }
function userNames_(b) {
  var kind = b.kind === 'sec' ? 'sec' : 'dr', all = usersAll_(), names = [], baseOf = {};
  all.r.forEach(function (r) { baseOf[r.key] = r.base === 'sec' ? 'sec' : 'dr'; });
  all.u.forEach(function (u) { if (u.active !== '0' && baseOf[u.role] === kind) names.push(u.name); });
  if (kind === 'sec') secUsers_().forEach(function (u) { if (names.indexOf(u.name) < 0) names.push(u.name); });
  return { ok: true, names: names };
}
function meOut_() {
  var c = CUR_CTX_, perms = Object.keys(myPerms_());
  if (!c) return { ok: true, name: CUR_ROLE_ === 'sec' ? (CUR_USER_ || '') : '', roleName: CUR_ROLE_ === 'sec' ? 'منشی' : CUR_ROLE_ === 'mgr' ? 'مدیر' : 'دکتر', perms: perms, must: false, id: myId_() };
  return { ok: true, name: c.name, roleName: c.roleName, perms: perms, must: c.must, id: String(c.id), title: c.title, lic: c.lic, dept: c.dept };
}
function userListOut_() {
  var all = usersAll_(), cache = CacheService.getScriptCache(), now = Date.now(), nameOf = {};
  all.r.forEach(function (r) { nameOf[r.key] = r.name; });
  return { ok: true, perms: PERM_LIST, defs: permDefs_(), depts: all.d.map(function (d) { return { key: d.key, name: d.name, active: d.active !== '0', type: d.type || 'para', sort: d.sort, kind: d.kind, link: d.link, icon: d.icon, linkOn: deptLinkOn_(d) }; }),
    roles: all.r.map(function (r) { return { key: r.key, name: r.name, base: r.base, all: r.perms === '*', perms: rolePerms_(r), builtin: r.builtin === '1' }; }),
    items: all.u.map(function (u) { var ex = {}; try { ex = JSON.parse(u.extra || '{}') || {}; } catch (e) {} var cx = userCtx_(u.id); var t = Number(cache.get('seen_' + hashId_(u.name)) || 0); return { id: u.id, name: u.name, role: u.role, roleName: nameOf[u.role] || u.role, active: u.active !== '0', must: u.must === '1', title: u.title, lic: u.lic, phone: u.phone, dept: u.dept, extra: ex, deny: String(u.deny || '').split(',').filter(Boolean), perms: cx ? Object.keys(cx.perms) : [], ago: t ? Math.max(0, Math.round((now - t) / 1000)) : -1 }; }) };
}
function userSave_(b) {
  var v = b.v || {}, name = clip_(v.name, 40).trim(); if (!name) return { ok: false, err: 'bad' };
  var sh = hsheet_('Users', USERS_COLS), rows = readAll_(sh, USERS_COLS), all = usersAll_(), r = null, i;
  if (v.id) for (i = 0; i < rows.length; i++) if (String(rows[i].id) === String(v.id)) { r = rows[i]; break; }
  for (i = 0; i < rows.length; i++) if (rows[i] !== r && norm_(rows[i].name) === norm_(name)) return { ok: false, err: 'dup' };
  var role = all.r.filter(function (x) { return x.key === v.role; })[0]; if (!role) return { ok: false, err: 'bad' };
  var pass = String(v.pass || '');
  if (!r) { if (pass.length < 4) return { ok: false, err: 'weakpass' }; var nid; do { nid = String(Date.now()).slice(-7) + String(Math.floor(Math.random() * 10)); } while (rows.some(function (x) { return String(x.id) === nid; })); r = { id: nid, created: nowIso_(), active: '1' }; }
  if (CUR_CTX_ && String(CUR_CTX_.id) === String(r.id) && v.active === false) return { ok: false, err: 'self' };
  r.name = name; r.role = v.role; r.updated = nowIso_(); if (v.active === false) r.active = '0'; else if (v.active === true) r.active = '1';
  if (v.title !== undefined) r.title = clip_(v.title, 30); if (v.lic !== undefined) r.lic = clip_(v.lic, 20); if (v.phone !== undefined) r.phone = String(v.phone || '').replace(/[^0-9+]/g, '').slice(0, 16);
  if (v.dept !== undefined) r.dept = v.dept && deptOf_(String(v.dept)) ? String(v.dept) : '';
  if (v.perms) {   // تیک‌های همین فرد: تفاوت با نقش → مجوز اضافه (با مهلت) یا حذف‌شده
    var known = {}; allPerms_().forEach(function (p) { known[p] = 1; });
    var want = {}; (v.perms || []).forEach(function (p) { if (known[p]) want[p] = 1; });
    var base = {}; rolePerms_(role).forEach(function (p) { base[p] = 1; });
    var oldEx = {}; try { oldEx = JSON.parse(r.extra || '{}') || {}; } catch (e) {}
    var ex = {}, deny = [], days = v.days || {}, td = today_();
    Object.keys(want).forEach(function (p) { if (base[p]) return; var d = Number(days[p]); ex[p] = d > 0 ? addDays_(td, Math.min(365, Math.round(d))) : (p in oldEx && !(p in days) ? oldEx[p] : ''); });
    Object.keys(base).forEach(function (p) { if (!want[p]) deny.push(p); });
    r.extra = JSON.stringify(ex); r.deny = deny.join(',');
  }
  if (pass) { if (pass.length < 4) return { ok: false, err: 'weakpass' }; pwSet_(r.id, pass); r.must = '1'; }
  writeRow_(sh, USERS_COLS, r, r._row || 0); usersDrop_(); audit_('user', r.id, name + ' · نقش ' + r.role + (v.perms ? ' · ' + v.perms.length + ' دسترسی' : '') + (pass ? ' · رمز جدید' : '') + (r.active === '0' ? ' · غیرفعال' : ''));
  return userListOut_();
}
function roleSave_(b) {
  var v = b.v || {}, name = clip_(v.name, 40).trim(); if (!name) return { ok: false, err: 'bad' };
  var sh = hsheet_('Roles', ROLE_COLS); usersAll_(); var rows = readAll_(sh, ROLE_COLS), r = null, i;
  if (v.key) for (i = 0; i < rows.length; i++) if (rows[i].key === v.key) { r = rows[i]; break; }
  if (r && r.builtin === '1' && (r.key === 'dr' || r.key === 'mgr')) return { ok: false, err: 'builtin' };
  if (!r) r = { key: 'r' + rnd_(5), builtin: '' };
  var known = {}; allPerms_().forEach(function (p) { known[p] = 1; });
  r.name = r.builtin === '1' ? r.name : name; r.base = r.builtin === '1' ? r.base : (v.base === 'sec' ? 'sec' : 'dr'); r.perms = (v.perms || []).filter(function (p) { return known[p]; }).join(',');
  writeRow_(sh, ROLE_COLS, r, r._row || 0); usersDrop_(); audit_('role', r.key, r.name + ' · ' + r.perms.split(',').length + ' دسترسی');
  return userListOut_();
}
function deptSave_(b) {
  var v = b.v || {}, name = clip_(v.name, 40).trim(); if (!name) return { ok: false, err: 'bad' };
  var sh = hsheet_('Depts', DEPT_COLS), rows = readAll_(sh, DEPT_COLS), r = null, i;
  if (v.key) for (i = 0; i < rows.length; i++) if (rows[i].key === v.key) { r = rows[i]; break; }
  for (i = 0; i < rows.length; i++) if (rows[i] !== r && norm_(rows[i].name) === norm_(name)) return { ok: false, err: 'dup' };
  if (!r) r = { key: 'k' + rnd_(5).toLowerCase().replace(/[^a-z0-9]/g, 'x'), created: nowIso_(), active: '1' };
  r.name = name; if (v.type === 'care' || v.type === 'para') r.type = v.type; else if (!r.type) r.type = 'para';
  if (v.kind !== undefined) r.kind = ['lab', 'img', 'care', 'other', ''].indexOf(v.kind) > -1 ? v.kind : (r.kind || ''); if (r.kind === 'care') r.type = 'care';
  if (v.link !== undefined) r.link = (v.link === true || v.link === 1 || v.link === '1') ? '1' : (v.link === false || v.link === 0 || v.link === '0') ? '0' : '';
  if (v.sort !== undefined) r.sort = String(Math.max(0, Math.min(999, Math.round(num_(v.sort))))); if (v.icon !== undefined) r.icon = clip_(v.icon, 4);
  if (v.active === false) r.active = '0'; else if (v.active === true) r.active = '1';
  writeRow_(sh, DEPT_COLS, r, r._row || 0); usersDrop_(); audit_('dept', r.key, r.name + ' · ' + (r.type || '') + (r.kind ? '/' + r.kind : '') + (r.active === '0' ? ' · غیرفعال' : ''));
  return userListOut_();
}
function pwChange_(b) {
  var c = CUR_CTX_; if (!c) return { ok: false, err: 'bad' };
  var np = String(b.pass || ''); if (np.length < 4) return { ok: false, err: 'weakpass' };
  if (!pwCheck_(c.id, b.old)) return { ok: false, err: 'auth' };
  pwSet_(c.id, np);
  var sh = hsheet_('Users', USERS_COLS), rows = readAll_(sh, USERS_COLS), i;
  for (i = 0; i < rows.length; i++) if (String(rows[i].id) === String(c.id)) { rows[i].must = ''; rows[i].updated = nowIso_(); writeRow_(sh, USERS_COLS, rows[i], rows[i]._row); break; }
  usersDrop_(); return { ok: true };
}
function permFor_(a) { return ACT_PERM[a] || ''; }
function authOk_(a, role0) {
  if (!role0) return false;
  if (FREE_ACT[a]) return true;
  if (!CUR_CTX_ && role0 === 'mgr' && MGR_NO[a]) return false;
  var pa = ACT_PERM[a]; if (!pa) return !CUR_CTX_ ? role0 === 'dr' : CUR_CTX_.role === 'dr' || CUR_CTX_.role === 'mgr';
  var pm = CUR_CTX_ ? CUR_CTX_.perms : null;
  if (a === 'invSave' && pm && (pm.c_sellph || pm.c_sellsh || pm.c_addsvc)) return true;
  if (a === 'repList' && pm && pm.msg_send) return true;
  if (a === 'workList' && pm && (pm.c_work || pm.c_workall || pm.users || pm.rep_dr)) return true;   // v46: گزارش کارکرد   // v46: منشیِ دارای «ارسال پیام» برای مراجعین احتمالی   // v46: فروشندهٔ داروخانه/پت‌شاپ (محدود در invSave_)
  if (pm) return !!pm[pa];
  var save = CUR_ROLE_; CUR_ROLE_ = role0; var ok = can_(pa); CUR_ROLE_ = save; return ok;
}
// ======================= ارجاع به بخش یا فرد (v38) =======================
function refTargets_() {
  var all = usersAll_(), baseOf = {}; all.r.forEach(function (r) { baseOf[r.key] = r.base; });
  return { ok: true, depts: all.d.filter(function (d) { return d.active !== '0'; }).map(function (d) { return { key: d.key, name: d.name, type: d.type || 'para', kind: d.kind, icon: d.icon, linkOn: deptLinkOn_(d) }; }), people: all.u.filter(function (u) { return u.active !== '0'; }).map(function (u) { return { id: String(u.id), name: u.name }; }) };
}
function refMine_(r) {   // آیا این ارجاع در صندوق من است؟
  if (r.toId && String(r.toId) === myId_()) return true;
  return !!(r.dept && can_('d_' + r.dept));
}
function isSecBase_() { return CUR_CTX_ ? CUR_CTX_.base === 'sec' : CUR_ROLE_ === 'sec'; }
function refSees_(r) {   // محتوای بالینی ارجاع: گیرنده، فرستندهٔ غیرپذیرش، دارندهٔ «بالینی»، مدیر؛ پذیرش فقط نتیجهٔ آزمایش و تصویربرداری
  return refMine_(r) || (r.fromId === myId_() && (!isSecBase_() || refPara_(r))) || can_('clinical') || can_('users') || (refPara_(r) && can_('patients'));
}
function refOut_(r, withHist) {
  var o = { id: r.id, date: r.date, created: r.created, pkey: r.pkey, vid: r.vid, name: r.name, species: r.species, owner: r.owner, phone: r.phone, fno: r.fno, fromId: r.fromId, fromName: r.fromName, dept: r.dept, toId: r.toId, toName: r.toName, reason: r.reason, note: r.note, status: r.status, resultBy: r.resultBy, resultAt: r.resultAt, invoice: r.invoice, x: xParse_(r.x) };
  try { o.services = JSON.parse(r.services || '[]'); } catch (e) { o.services = []; }
  try { o.result = JSON.parse(r.result || '{}'); } catch (e2) { o.result = {}; }
  if (!refSees_(r)) { o.result = {}; o.note = ''; o.hidden = true; withHist = false; }
  if (withHist) o.refHist = readAll_(hsheet_('Refs', REF_COLS), REF_COLS).filter(function (x) { return x.pkey === r.pkey && x.id !== r.id && x.status === 'done'; }).slice(-10).map(function (x) { var rs = {}; try { rs = JSON.parse(x.result || '{}'); } catch (e3) {} return { date: x.date, toName: x.toName, reason: x.reason, result: rs }; });
  if (withHist) o.hist = readAll_(hsheet_('Patients', PT_COLS), PT_COLS).filter(function (x) { return x.pkey === r.pkey && x.deleted !== '1'; }).sort(function (x, y) { return x.date < y.date ? 1 : -1; }).slice(0, 20).map(function (x) { return { date: x.date, reason: x.reason, note: x.note }; });
  return o;
}
function refSave_(b) {
  var v = b.v || {}, all = usersAll_();
  var dept = v.dept ? all.d.filter(function (d) { return d.key === v.dept && d.active !== '0'; })[0] : null;
  var to = v.toId ? all.u.filter(function (u) { return String(u.id) === String(v.toId) && u.active !== '0'; })[0] : null;
  if (!dept && !to) return { ok: false, err: 'bad' };
  if (!/^PT-[A-Z0-9]{5,10}$/.test(String(v.pkey || ''))) return { ok: false, err: 'bad' };
  var services = (v.services || []).slice(0, 30).map(function (x) { return { name: clip_(x.name, 60), qty: Math.max(1, Math.min(99, num_(x.qty) || 1)) }; }).filter(function (x) { return x.name; });
  var r = { id: 'R' + rnd_(7).toUpperCase(), created: nowIso_(), updated: nowIso_(), date: today_(), pkey: v.pkey, vid: clip_(v.vid, 20), name: clip_(v.name, 40), species: clip_(v.species, 20), owner: clip_(v.owner, 40), phone: String(v.phone || '').replace(/[^0-9+]/g, '').slice(0, 16), fno: clip_(v.fno, 20),
    fromId: myId_(), fromName: myName_(), dept: dept ? dept.key : '', toId: to ? String(to.id) : '', toName: to ? to.name : (dept ? dept.name : ''), reason: clip_(v.reason, 120), note: clip_(v.note, 600), services: JSON.stringify(services), status: 'open', result: '', resultBy: '', resultAt: '', invoice: '', x: xMerge_('', v.x) };
  writeRow_(hsheet_('Refs', REF_COLS), REF_COLS, r, 0);
  try { qAdd_({ v: { pkey: r.pkey, name: r.name, species: r.species, owner: r.owner, phone: r.phone, status: 'done', note: 'ارجاع به ' + r.toName } }, 'dr'); } catch (eq) {}
  return { ok: true, item: refOut_(r, false) };
}
function refList_(b) {
  var rows = readAll_(hsheet_('Refs', REF_COLS), REF_COLS).filter(function (r) { return r.status !== 'cancel'; }), scope = b.scope || 'inbox', me = myId_();
  if (scope === 'inbox') rows = rows.filter(refMine_);
  else if (scope === 'sent') rows = rows.filter(function (r) { return r.fromId === me || can_('users'); });
  else if (scope === 'pkey') { if (!can_('patients') && !can_('clinical')) return { ok: false, err: 'auth' }; rows = rows.filter(function (r) { return r.pkey === String(b.pkey || ''); }); }
  rows.sort(function (x, y) { var ax = x.status !== 'done', ay = y.status !== 'done'; return ax !== ay ? (ax ? -1 : 1) : (x.created < y.created ? 1 : -1); });
  rows = rows.slice(0, 200);
  return { ok: true, items: rows.map(function (r) { var mine = refMine_(r); return refOut_(r, mine && b.id === r.id && (can_('dh_' + r.dept) || can_('clinical'))); }) };
}
function refDone_(b) {   // گیرندهٔ ارجاع: شرح + هزینه ← افزودن به فاکتور همان مراجعه
  var sh = hsheet_('Refs', REF_COLS), rows = readAll_(sh, REF_COLS), r = null, i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) { r = rows[i]; break; }
  if (!r) return { ok: false, err: 'notfound' }; if (!refMine_(r)) return { ok: false, err: 'auth' }; if (r.status !== 'open' && r.status !== 'result') return { ok: false, err: 'bad' };
  var pr = {}; readAll_(svSheet_(), SV_COLS).forEach(function (q) { if (q.name) pr[q.name] = num_(q.price); });   // قیمت از تعرفه، نه از دستگاه کاربر
  var v = b.v || {}, lines = (v.items || []).slice(0, 30).map(function (x) { var n = clip_(x.name, 60), o = { name: n, qty: Math.max(1, Math.min(99, num_(x.qty) || 1)), price: n in pr ? pr[n] : num_(x.price) }; if (date_(x.rep)) o.rep = date_(x.rep); return o; }).filter(function (x) { return x.name; });
  var res = { text: clip_(v.text, 2000), fields: v.fields && typeof v.fields === 'object' ? v.fields : {} };
  if (lines.length) {
    var ish = hsheet_('Invoices', INV_COLS), invs = readAll_(ish, INV_COLS), ex = null;
    var td = today_();   // هزینه به فاکتور «روز انجام کار» می‌رود، نه فاکتور مراجعهٔ قدیمی (که ممکن است تسویه شده باشد)
    for (i = 0; i < invs.length; i++) if (invs[i].pkey === r.pkey && invs[i].date === td && invs[i].status !== 'void') { ex = invs[i]; break; }
    var vid2 = ex ? ex.vid : '';
    if (!ex) { var vs = readAll_(hsheet_('Patients', PT_COLS), PT_COLS).filter(function (x) { return x.pkey === r.pkey && x.date === td && x.deleted !== '1'; })[0]; vid2 = vs ? vs.id : ''; }
    var items = []; try { items = ex ? JSON.parse(ex.items || '[]') : []; } catch (e) {}
    lines.forEach(function (l) { var hit = items.filter(function (x) { return x.name === l.name && x.price === l.price && !x.item; })[0]; if (hit) { hit.qty += l.qty; if (l.rep) hit.rep = l.rep; } else items.push(l); });
    var save = CUR_ROLE_; CUR_ROLE_ = 'dr'; INV_INT_ = true;
    var out; try { out = invSave_({ v: { id: ex ? ex.id : '', vid: vid2, pkey: r.pkey, name: r.name, owner: r.owner, phone: r.phone, date: ex ? ex.date : today_(), items: items, disc: ex ? num_(ex.disc) : 0, tax: ex ? (num_(ex.tax) > 0 ? 1 : 0) : 0, note: ex ? ex.note : '' } }); } finally { INV_INT_ = false; }
    CUR_ROLE_ = save; if (!out.ok) return out; r.invoice = out.item.id;
  }
  if (r.status === 'open' || res.text) { r.result = JSON.stringify(res); r.resultBy = myName_(); r.resultAt = nowIso_(); }
  r.status = 'done'; r.updated = nowIso_();
  var nx = refNext_(r, v.next || {}); r.x = xMerge_(r.x, { next: nx.next, seen: false, child: nx.child || null });
  writeRow_(sh, REF_COLS, r, r._row);
  try { msgAutoNow_('res', r.id); } catch (em) {}
  return { ok: true, item: refOut_(r, false), next: nx };
}
function refNext_(r, n) {   // مرحلهٔ بعد بعد از کار یک بخش: برگشت به فرستنده / پذیرش / بخش یا فرد دیگر
  var to = ['sender', 'reception', 'dept', 'person', 'end'].indexOf(n.to) > -1 ? n.to : 'sender', here = r.toName || '';
  if (to === 'reception') {
    var sh = hsheet_('Queue', Q_COLS), day = today_(), q = readAll_(sh, Q_COLS).filter(function (x) { return x.date === day && x.pkey === r.pkey && x.status !== 'cancelled'; })[0], note = 'برگشت از ' + here;
    if (q) { q.status = 'wait'; q.note = clip_((q.note ? q.note + ' · ' : '') + note, 200); q.updated = nowIso_(); writeRow_(sh, Q_COLS, q, q._row); }
    else qAdd_({ v: { pkey: r.pkey, name: r.name, species: r.species, owner: r.owner, phone: r.phone, status: 'wait', note: note } }, 'dr');
    return { next: { to: 'reception', at: nowIso_() } };
  }
  if (to === 'dept' || to === 'person') {
    var all = usersAll_(), dept = to === 'dept' ? all.d.filter(function (d) { return d.key === n.dept && d.active !== '0'; })[0] : null, pu = to === 'person' ? all.u.filter(function (u) { return String(u.id) === String(n.toId) && u.active !== '0'; })[0] : null;
    if (!dept && !pu) return { next: { to: 'sender', at: nowIso_() } };
    var c = { id: 'R' + rnd_(7).toUpperCase(), created: nowIso_(), updated: nowIso_(), date: today_(), pkey: r.pkey, vid: r.vid, name: r.name, species: r.species, owner: r.owner, phone: r.phone, fno: r.fno,
      fromId: myId_(), fromName: myName_() + (here ? ' (' + here + ')' : ''), dept: dept ? dept.key : '', toId: pu ? String(pu.id) : '', toName: pu ? pu.name : dept.name, reason: clip_(n.reason, 120) || r.reason, note: clip_(n.note, 600), services: '[]', status: 'open', result: '', resultBy: '', resultAt: '', invoice: '', x: JSON.stringify({ parent: r.id, root: xParse_(r.x).root || r.id }) };
    writeRow_(hsheet_('Refs', REF_COLS), REF_COLS, c, 0);
    return { next: { to: to, name: c.toName, at: nowIso_() }, child: c.id };
  }
  return { next: { to: to, at: nowIso_() } };
}
function refSeen_(b) {   // فرستنده جواب را دید
  var f = refFind_(b.id); if (!f) return { ok: false, err: 'notfound' }; if (f.r.fromId !== myId_() && !can_('users')) return { ok: false, err: 'auth' };
  f.r.x = xMerge_(f.r.x, { seen: true }); writeRow_(f.sh, REF_COLS, f.r, f.r._row); return { ok: true };
}
function refResult_(b) {   // مرحلهٔ ۱ گیرنده: ثبت نتیجه در پرونده (هزینه در مرحلهٔ بعد)
  var sh = hsheet_('Refs', REF_COLS), rows = readAll_(sh, REF_COLS), r = null, i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) { r = rows[i]; break; }
  if (!r) return { ok: false, err: 'notfound' }; if (!refMine_(r)) return { ok: false, err: 'auth' }; if (r.status !== 'open' && r.status !== 'result') return { ok: false, err: 'bad' };
  var v = b.v || {}, rowsIn = (v.rows || []).slice(0, 80).map(function (x) { return { label: clip_(x.label, 40), unit: clip_(x.unit, 15), val: clip_(x.val, 60), lo: clip_(x.lo, 12), hi: clip_(x.hi, 12), type: clip_(x.type, 8) }; }).filter(function (x) { return x.label && x.val !== ''; });
  var res = { tpl: clip_(v.tpl, 40), text: clip_(v.text, 3000), rows: rowsIn };
  if (!res.text && !res.rows.length) return { ok: false, err: 'bad' };
  if (v.x) r.x = xMerge_(r.x, v.x);
  r.result = JSON.stringify(res); r.resultBy = myName_(); r.resultAt = nowIso_(); r.status = 'result'; r.updated = nowIso_();
  writeRow_(sh, REF_COLS, r, r._row);
  try { msgAutoNow_('res', r.id); } catch (em) {}   // جواب آماده: اگر حالتش خودکار باشد، لینک می‌رود
  return { ok: true, item: refOut_(r, false) };
}
function tplNum_(x) { var s0 = String(x == null ? '' : x).trim(); return s0 === '' || isNaN(Number(s0)) ? '' : String(Number(s0)); }
function tplClean_(f, i) {
  var t = ['num', 'text', 'choice', 'date'].indexOf(f.type) > -1 ? f.type : 'num';
  return { k: /^[a-z0-9]{1,12}$/.test(String(f.k || '')) ? f.k : 'f' + i + rnd_(3).toLowerCase().replace(/[^a-z0-9]/g, 'x'), label: clip_(f.label, 40), type: t, unit: clip_(f.unit, 15),
    dog: [tplNum_((f.dog || [])[0]), tplNum_((f.dog || [])[1])], cat: [tplNum_((f.cat || [])[0]), tplNum_((f.cat || [])[1])], opts: t === 'choice' ? (f.opts || []).slice(0, 20).map(function (o) { return clip_(o, 30); }).filter(Boolean) : [] };
}
function tplList_(b) {
  var all = b && b.all && can_('users');
  return { ok: true, items: readAll_(hsheet_('Tpls', TPL_COLS), TPL_COLS).filter(function (r) { return r.id && (all || r.active !== '0'); }).map(function (r) { var f = []; try { f = JSON.parse(r.fields || '[]'); } catch (e) {} return { id: r.id, dept: r.dept, name: r.name, fields: f, active: r.active !== '0' }; }) };
}
function tplSave_(b) {
  var v = b.v || {}, name = clip_(v.name, 40).trim(); if (!name) return { ok: false, err: 'bad' };
  var sh = hsheet_('Tpls', TPL_COLS), rows = readAll_(sh, TPL_COLS), r = null, i;
  if (v.id) for (i = 0; i < rows.length; i++) if (rows[i].id === v.id) { r = rows[i]; break; }
  if (!r) r = { id: 'T' + rnd_(6).toUpperCase(), active: '1' };
  r.dept = clip_(v.dept, 12); r.name = name; r.fields = JSON.stringify((v.fields || []).slice(0, 60).map(tplClean_).filter(function (f) { return f.label; }));
  if (v.active === false) r.active = '0'; else if (v.active === true) r.active = '1'; r.updated = nowIso_();
  writeRow_(sh, TPL_COLS, r, r._row || 0);
  return tplList_({ all: 1 });
}
function refSet_(b) {   // لغو ارجاع: فرستنده یا مدیر
  var sh = hsheet_('Refs', REF_COLS), rows = readAll_(sh, REF_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) {
    var r = rows[i]; if (r.fromId !== myId_() && !can_('users')) return { ok: false, err: 'auth' }; if (r.status !== 'open') return { ok: false, err: 'bad' };
    r.status = 'cancel'; r.updated = nowIso_(); writeRow_(sh, REF_COLS, r, r._row); return { ok: true };
  }
  return { ok: false, err: 'notfound' };
}

// ======================= داروخانه، انبار، تجهیزات (v40) =======================
var ITEM_COLS = ['id', 'kind', 'name', 'unit', 'cat', 'min', 'expDays', 'active', 'note', 'brand', 'serial', 'loc', 'status', 'buyDate', 'price', 'warranty', 'created', 'updated', 'x'];
var LOT_COLS = ['id', 'item', 'lot', 'exp', 'qty', 'cost', 'buy', 'created'];
var MOVE_COLS = ['id', 'at', 'date', 'item', 'lotId', 'qty', 'type', 'pkey', 'pname', 'note', 'by', 'ref'];
var BUY_COLS = ['id', 'date', 'supplier', 'invNo', 'lines', 'total', 'status', 'note', 'by', 'at', 'okBy', 'okAt', 'x'];
var EQLOG_COLS = ['id', 'item', 'date', 'desc', 'cost', 'status', 'by', 'at'];
var STK_KINDS = { drug: 1, cons: 1, equip: 1 };
function stkCanSee_() { return can_('inv_see') || can_('stock_use') || can_('buy_entry') || can_('stock_mgr') || can_('c_sellph') || can_('c_sellsh') || can_('c_defsh') || can_('c_buysh'); }
function qty_(v) { var n = Number(String(v == null ? '' : v).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }).replace(/٫/g, '.').replace(/[^0-9.\-]/g, '')); return isFinite(n) ? Math.round(n * 100) / 100 : 0; }
function isoOk_(s) { s = String(s || ''); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ''; }
function stkData_() {
  var items = readAll_(hsheet_('Items', ITEM_COLS), ITEM_COLS), lots = readAll_(hsheet_('Lots', LOT_COLS), LOT_COLS), by = {};
  items.forEach(function (it) { it.stock = 0; it.lots = []; by[it.id] = it; });
  lots.forEach(function (l) { var it = by[l.item], q = qty_(l.qty); if (!it || q === 0) return; it.stock = Math.round((it.stock + q) * 100) / 100; it.lots.push({ id: l.id, lot: l.lot, exp: l.exp, qty: q, cost: can_('stock_mgr') || can_('rep_dr') ? num_(l.cost) : undefined, neg: q < 0 || undefined }); });
  items.forEach(function (it) { it.lots.sort(function (a, b) { return (a.exp || '9999') < (b.exp || '9999') ? -1 : 1; }); it.nextExp = (it.lots.filter(function (l) { return l.exp; })[0] || {}).exp || ''; });
  return { items: items, by: by, lots: lots };
}
function itemOut_(it) {
  var o = { id: it.id, kind: it.kind, name: it.name, unit: it.unit, cat: it.cat, min: qty_(it.min), expDays: qty_(it.expDays), active: it.active !== '0', note: it.note, stock: it.stock, lots: it.lots, nextExp: it.nextExp, x: xParse_(it.x) };
  if (it.kind === 'equip') { o.brand = it.brand; o.serial = it.serial; o.loc = it.loc; o.status = it.status || 'ok'; o.buyDate = it.buyDate; o.warranty = it.warranty; if (can_('stock_mgr') || can_('rep_dr')) o.price = num_(it.price); }
  return o;
}
function stkAlerts_(d) {
  d = d || stkData_(); var td = today_(), def = qty_(prop_('ALERT_EXPDAYS')) || 90, out = [];
  d.items.forEach(function (it) {
    if (it.active === '0') return;
    if (it.kind === 'equip') {
      if (it.status === 'repair' || it.status === 'broken') out.push({ t: 'equip', item: it.id, name: it.name, kind: it.kind, msg: it.status === 'repair' ? 'در تعمیر' : 'خراب' });
      if (it.warranty && it.warranty >= td && it.warranty <= addDays_(td, 30)) out.push({ t: 'warranty', item: it.id, name: it.name, kind: it.kind, msg: 'پایان گارانتی ' + it.warranty });
      return;
    }
    it.lots.forEach(function (l) { if (l.qty < 0) out.push({ t: 'neg', item: it.id, name: it.name, kind: it.kind, msg: 'کسری ' + (-l.qty) + ' ' + (it.unit || '') + ' (مصرف بیشتر از موجودی ثبت‌شده؛ خرید یا اصلاح موجودی را ثبت کنید)' }); });
    var mn = qty_(it.min); if (mn > 0 && it.stock <= mn) out.push({ t: 'low', item: it.id, name: it.name, kind: it.kind, msg: 'موجودی ' + it.stock + ' ' + (it.unit || '') + ' (حداقل ' + mn + ')' });
    var lim = addDays_(td, qty_(it.expDays) || def);
    it.lots.forEach(function (l) { if (!l.exp) return; if (l.exp < td) out.push({ t: 'expired', item: it.id, name: it.name, kind: it.kind, msg: 'تاریخ گذشته: ' + l.qty + ' ' + (it.unit || '') + (l.lot ? ' · سری ' + l.lot : '') + ' · ' + l.exp }); else if (l.exp <= lim) out.push({ t: 'exp', item: it.id, name: it.name, kind: it.kind, msg: 'انقضا ' + l.exp + ': ' + l.qty + ' ' + (it.unit || '') + (l.lot ? ' · سری ' + l.lot : '') }); });
  });
  var pend = readAll_(hsheet_('Buys', BUY_COLS), BUY_COLS).filter(function (x) { return x.status === 'pending'; }).length;
  if (pend) out.push({ t: 'pending', item: '', name: 'فاکتور خرید', kind: '', msg: pend + ' فاکتور در انتظار تأیید' });
  return out;
}
function stkList_() {
  if (!stkCanSee_()) return { ok: false, err: 'auth' };
  var d = stkData_(), al = can_('stock_mgr') || can_('users') ? stkAlerts_(d) : [];
  var mg = stkMargin_(); return { ok: true, margin: mg, expDef: qty_(prop_('ALERT_EXPDAYS')) || 90, items: d.items.map(function (it) { var o = itemOut_(it); if (it.kind === 'drug') { o.sell = drugSell_(it, mg, d.lots); o.cost = can_('stock_mgr') || can_('rep_dr') ? drugCost_(it, d.lots) : undefined; } return o; }), alerts: al, can: { use: can_('stock_use'), buy: can_('buy_entry') || can_('stock_mgr'), mgr: can_('stock_mgr') } };
}
function stkGet_(b) {
  if (!stkCanSee_()) return { ok: false, err: 'auth' };
  var d = stkData_(), it = d.by[String(b.id || '')]; if (!it) return { ok: false, err: 'notfound' };
  var mv = readAll_(hsheet_('Moves', MOVE_COLS), MOVE_COLS).filter(function (m) { return m.item === it.id; }).slice(-60).reverse().map(function (m) { return { at: m.at, date: m.date, qty: qty_(m.qty), type: m.type, pname: m.pname, note: m.note, by: m.by }; });
  var lg = it.kind === 'equip' ? readAll_(hsheet_('EqLog', EQLOG_COLS), EQLOG_COLS).filter(function (x) { return x.item === it.id; }).reverse().map(function (x) { return { date: x.date, desc: x.desc, cost: can_('stock_mgr') || can_('rep_dr') ? num_(x.cost) : 0, status: x.status, by: x.by }; }) : [];
  return { ok: true, item: itemOut_(it), moves: mv, log: lg };
}
function itemSave_(b) {
  var shopOnly = !can_('stock_mgr'); if (shopOnly && !can_('c_defsh')) return { ok: false, err: 'auth' };
  var v = b.v || {}, name = clip_(v.name, 60).trim(); if (!name || !STK_KINDS[v.kind]) return { ok: false, err: 'bad' };
  var sh = hsheet_('Items', ITEM_COLS), rows = readAll_(sh, ITEM_COLS), r = null, i;
  if (v.id) for (i = 0; i < rows.length; i++) if (rows[i].id === v.id) { r = rows[i]; break; }
  if (shopOnly) {   // v46: «تعریف کالای پت‌شاپ» فقط روی کالای پت‌شاپ
    if (v.kind !== 'drug' || (r && (r.kind !== 'drug' || !xParse_(r.x).shop))) return { ok: false, err: 'auth' };
    v.x = v.x && typeof v.x === 'object' ? v.x : {}; v.x.shop = true; v.x.auto = false;
  }
  for (i = 0; i < rows.length; i++) if (rows[i] !== r && rows[i].kind === v.kind && norm_(rows[i].name) === norm_(name) && (v.kind !== 'equip')) return { ok: false, err: 'dup' };
  if (!r) r = { id: 'I' + rnd_(7).toUpperCase(), created: nowIso_(), active: '1', kind: v.kind };
  r.name = name; r.unit = clip_(v.unit, 15); r.cat = clip_(v.cat, 30); r.min = String(Math.max(0, qty_(v.min))); r.expDays = String(Math.max(0, Math.round(qty_(v.expDays)))); r.note = clip_(v.note, 300);
  if (r.kind === 'equip') { r.brand = clip_(v.brand, 40); r.serial = clip_(v.serial, 40); r.loc = clip_(v.loc, 40); r.status = ['ok', 'repair', 'broken', 'retired'].indexOf(v.status) > -1 ? v.status : 'ok'; r.buyDate = isoOk_(v.buyDate); r.warranty = isoOk_(v.warranty); r.price = String(num_(v.price)); }
  if (v.x) r.x = xMerge_(r.x, v.x);
  if (v.active === false) r.active = '0'; else if (v.active === true) r.active = '1';
  r.updated = nowIso_(); writeRow_(sh, ITEM_COLS, r, r._row || 0);
  if (!r._row && r.kind === 'equip' && qty_(v.qty) > 0) { /* تجهیزات موجودی ندارند */ }
  return stkList_();
}
function moveAdd_(it, lotId, q, type, v) { writeRow_(hsheet_('Moves', MOVE_COLS), MOVE_COLS, { id: 'M' + rnd_(8), at: nowIso_(), date: today_(), item: it.id, lotId: lotId || '', qty: String(q), type: type, pkey: clip_(v.pkey, 20), pname: clip_(v.pname, 60), note: clip_(v.note, 200), by: myName_(), ref: clip_(v.ref, 20) }, 0); }
function stkUse_(b) {   // مصرف: از نزدیک‌ترین انقضا (یا سری انتخابی)
  if (!can_('stock_use') && !can_('stock_mgr')) return { ok: false, err: 'auth' };
  var v = b.v || {}, q = qty_(v.qty); if (!(q > 0)) return { ok: false, err: 'bad' };
  var lsh = hsheet_('Lots', LOT_COLS), lots = readAll_(lsh, LOT_COLS), d = stkData_(), it = d.by[String(v.item || '')]; if (!it || it.kind === 'equip') return { ok: false, err: 'bad' };
  var mine = lots.filter(function (l) { return l.item === it.id && qty_(l.qty) > 0 && (!v.lot || l.id === v.lot); }).sort(function (a, c) { return (a.exp || '9999') < (c.exp || '9999') ? -1 : 1; });
  var have = mine.reduce(function (s, l) { return s + qty_(l.qty); }, 0); if (have + 1e-9 < q) return { ok: false, err: 'short', have: have };
  var left = q;
  mine.forEach(function (l) { if (left <= 0) return; var take = Math.min(left, qty_(l.qty)); l.qty = String(Math.round((qty_(l.qty) - take) * 100) / 100); writeRow_(lsh, LOT_COLS, l, l._row); moveAdd_(it, l.id, -take, v.type === 'waste' ? 'waste' : 'use', v); left = Math.round((left - take) * 100) / 100; });
  return stkList_();
}
function stkAdj_(b) {   // اصلاح موجودی (شمارش انبار) یا افزودن سری بدون فاکتور
  if (!can_('stock_mgr')) return { ok: false, err: 'auth' };
  var v = b.v || {}, d = stkData_(), it = d.by[String(v.item || '')]; if (!it || it.kind === 'equip') return { ok: false, err: 'bad' };
  var lsh = hsheet_('Lots', LOT_COLS), q = qty_(v.qty);
  if (v.lotId) {
    var l = readAll_(lsh, LOT_COLS).filter(function (x) { return x.id === v.lotId && x.item === it.id; })[0]; if (!l) return { ok: false, err: 'bad' };
    var nq = Math.max(0, qty_(v.newQty)), dq = Math.round((nq - qty_(l.qty)) * 100) / 100; if (!dq) return stkList_();
    l.qty = String(nq); writeRow_(lsh, LOT_COLS, l, l._row); moveAdd_(it, l.id, dq, v.count ? 'count' : 'adj', v); audit_('stk-adj', it.id, it.name + ': ' + dq); return stkList_();
  }
  if (!(q > 0)) return { ok: false, err: 'bad' };
  var nl = { id: 'L' + rnd_(8), item: it.id, lot: clip_(v.lot, 30), exp: isoOk_(v.exp), qty: String(q), cost: String(num_(v.cost)), buy: '', created: nowIso_() };
  writeRow_(lsh, LOT_COLS, nl, 0); moveAdd_(it, nl.id, q, v.count ? 'count' : 'adj', v); audit_('stk-adj', it.id, it.name + ': +' + q); return stkList_();
}
function buyApply_(r) {
  var lines = []; try { lines = JSON.parse(r.lines || '[]'); } catch (e) {}
  var d = stkData_(), lsh = hsheet_('Lots', LOT_COLS);
  lines.forEach(function (x) {
    var it = d.by[x.item]; if (!it || it.kind === 'equip') return; var mv = { note: 'خرید ' + (r.supplier || '') + (r.invNo ? ' #' + r.invNo : '') }, q = qty_(x.qty);
    var neg = readAll_(lsh, LOT_COLS).filter(function (l) { return l.id === 'N-' + it.id && qty_(l.qty) < 0; })[0];
    if (neg) { var off = Math.min(q, -qty_(neg.qty)); neg.qty = String(Math.round((qty_(neg.qty) + off) * 100) / 100); writeRow_(lsh, LOT_COLS, neg, neg._row); moveAdd_(it, neg.id, off, 'in', { note: mv.note + ' (جبران کسری)' }); q = Math.round((q - off) * 100) / 100; }
    if (q <= 0) return;
    var nl = { id: 'L' + rnd_(8), item: it.id, lot: x.lot, exp: x.exp, qty: String(q), cost: String(x.cost), buy: r.id, created: nowIso_() }; writeRow_(lsh, LOT_COLS, nl, 0); moveAdd_(it, nl.id, q, 'in', mv);
  });
}
function buyOut_(r) { var l = []; try { l = JSON.parse(r.lines || '[]'); } catch (e) {} return { id: r.id, date: r.date, supplier: r.supplier, invNo: r.invNo, lines: l, total: num_(r.total), status: r.status, note: r.note, by: r.by, at: r.at, okBy: r.okBy, okAt: r.okAt, x: xParse_(r.x) }; }
function buySave_(b) {
  var shopBuy = !can_('buy_entry') && !can_('stock_mgr'); if (shopBuy && !can_('c_buysh')) return { ok: false, err: 'auth' };
  var v = b.v || {}, d = stkData_();
  var lines = (v.lines || []).slice(0, 60).map(function (x) { return { item: String(x.item || ''), lot: clip_(x.lot, 30), exp: isoOk_(x.exp), qty: qty_(x.qty), cost: num_(x.cost) }; }).filter(function (x) { var it = d.by[x.item]; return it && it.kind !== 'equip' && x.qty > 0; });
  if (!lines.length) return { ok: false, err: 'bad' };
  if (shopBuy && lines.some(function (x) { var it = d.by[x.item]; return it.kind !== 'drug' || !xParse_(it.x).shop; })) return { ok: false, err: 'auth' };   // v46: فقط کالای پت‌شاپ
  lines.forEach(function (x) { x.name = d.by[x.item].name; x.unit = d.by[x.item].unit; });
  var mgr = can_('stock_mgr');
  if (v.id) {   // ویرایش فاکتورِ هنوز تأییدنشده: ثبت‌کننده یا مدیر
    var bsh = hsheet_('Buys', BUY_COLS), old = readAll_(bsh, BUY_COLS).filter(function (x) { return x.id === String(v.id); })[0];
    if (!old) return { ok: false, err: 'notfound' }; if (old.status !== 'pending' || (old.by !== myName_() && !mgr)) return { ok: false, err: 'auth' };
    old.date = isoOk_(v.date) || old.date; old.supplier = clip_(v.supplier, 60); old.invNo = clip_(v.invNo, 30); old.lines = JSON.stringify(lines); old.total = String(lines.reduce(function (s, x) { return s + Math.round(x.qty * x.cost); }, 0)); old.note = clip_(v.note, 300); if (v.x) old.x = xMerge_(old.x, v.x);
    writeRow_(bsh, BUY_COLS, old, old._row); return { ok: true, item: buyOut_(old) };
  }
  var r = { id: 'B' + rnd_(7).toUpperCase(), date: isoOk_(v.date) || today_(), supplier: clip_(v.supplier, 60), invNo: clip_(v.invNo, 30), lines: JSON.stringify(lines), total: String(lines.reduce(function (s, x) { return s + Math.round(x.qty * x.cost); }, 0)), status: mgr ? 'ok' : 'pending', note: clip_(v.note, 300), by: myName_(), at: nowIso_(), okBy: mgr ? myName_() : '', okAt: mgr ? nowIso_() : '', x: xMerge_('', v.x) };
  writeRow_(hsheet_('Buys', BUY_COLS), BUY_COLS, r, 0);
  if (mgr) buyApply_(r);
  return { ok: true, item: buyOut_(r) };
}
function buyList_() {
  if (!can_('buy_entry') && !can_('stock_mgr') && !can_('c_buysh')) return { ok: false, err: 'auth' };
  var rows = readAll_(hsheet_('Buys', BUY_COLS), BUY_COLS).filter(function (r) { return r.id; });
  if (!can_('buy_entry') && !can_('stock_mgr')) rows = rows.filter(function (r) { return r.by === myName_(); });   // v46: خریدار پت‌شاپ فقط فاکتورهای خودش
  rows.sort(function (x, y) { return (x.status === 'pending') !== (y.status === 'pending') ? (x.status === 'pending' ? -1 : 1) : (x.at < y.at ? 1 : -1); });
  return { ok: true, items: rows.slice(0, 150).map(buyOut_), mgr: can_('stock_mgr') };
}
function buySet_(b) {
  if (!can_('stock_mgr')) return { ok: false, err: 'auth' };
  var sh = hsheet_('Buys', BUY_COLS), rows = readAll_(sh, BUY_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) {
    var r = rows[i]; if (r.status !== 'pending') return { ok: false, err: 'bad' };
    r.status = b.ok ? 'ok' : 'rejected'; r.okBy = myName_(); r.okAt = nowIso_(); if (b.note) r.note = clip_((r.note ? r.note + ' | ' : '') + b.note, 300);
    writeRow_(sh, BUY_COLS, r, r._row); audit_('buy', r.id, (b.ok ? 'تأیید' : 'رد') + ' · ' + r.supplier + ' · ' + r.total); if (b.ok) buyApply_(r); return { ok: true, item: buyOut_(r) };
  }
  return { ok: false, err: 'notfound' };
}
function eqLogSave_(b) {
  if (!can_('stock_mgr')) return { ok: false, err: 'auth' };
  var v = b.v || {}, ish = hsheet_('Items', ITEM_COLS), it = readAll_(ish, ITEM_COLS).filter(function (x) { return x.id === String(v.item || '') && x.kind === 'equip'; })[0];
  if (!it || !clip_(v.desc, 10)) return { ok: false, err: 'bad' };
  var st = ['ok', 'repair', 'broken', 'retired'].indexOf(v.status) > -1 ? v.status : it.status || 'ok';
  writeRow_(hsheet_('EqLog', EQLOG_COLS), EQLOG_COLS, { id: 'E' + rnd_(7), item: it.id, date: isoOk_(v.date) || today_(), desc: clip_(v.desc, 400), cost: String(num_(v.cost)), status: st, by: myName_(), at: nowIso_() }, 0);
  if (st !== it.status) { it.status = st; it.updated = nowIso_(); writeRow_(ish, ITEM_COLS, it, it._row); }
  return stkGet_({ id: it.id });
}
// ---- هشدار ایمیلی روزانه ----
function alertCfg_(b) {
  if (!can_('users')) return { ok: false, err: 'auth' };
  var P = PropertiesService.getScriptProperties();
  if (b.v) {
    var em = String(b.v.email || '').trim(); if (em && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return { ok: false, err: 'bad' };
    P.setProperty('ALERT_EMAIL', em); P.setProperty('ALERT_HOUR', String(Math.max(0, Math.min(23, Math.round(qty_(b.v.hour)))))); P.setProperty('ALERT_EXPDAYS', String(Math.max(1, Math.min(730, Math.round(qty_(b.v.expDays) || 90)))));
    P.setProperty('ALERT_ON', b.v.on ? '1' : '');
    try { alertTriggerEnsure_(); } catch (e) { return { ok: true, cfg: alertCfgOut_(), trig: false, trigErr: String(e).slice(0, 120) }; }
  }
  return { ok: true, cfg: alertCfgOut_(), trig: alertTrigOn_() };
}
function alertCfgOut_() { return { email: prop_('ALERT_EMAIL') || '', hour: prop_('ALERT_HOUR') === null ? 9 : Number(prop_('ALERT_HOUR')), expDays: qty_(prop_('ALERT_EXPDAYS')) || 90, on: prop_('ALERT_ON') === '1', last: prop_('ALERT_SENT') || '' }; }
function alertTrigOn_() { try { return ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'stockAlertTick'; }); } catch (e) { return false; } }
function alertTriggerEnsure_() { if (!alertTrigOn_()) ScriptApp.newTrigger('stockAlertTick').timeBased().everyHours(1).create(); }
function alertText_() {
  var al = stkAlerts_(), K = { drug: '💊 داروخانه', cons: '📦 انبار', equip: '🩺 تجهیزات', '': '🧾 خرید' }, T = { low: 'کمبود', exp: 'نزدیک انقضا', expired: 'تاریخ گذشته', equip: 'دستگاه', warranty: 'گارانتی', pending: 'تأیید' };
  if (!al.length) return '';
  return al.map(function (a) { return '• [' + (K[a.kind] || '') + ' · ' + (T[a.t] || '') + '] ' + a.name + ' — ' + a.msg; }).join('\n');
}
function alertSend_(force) {
  var to = prop_('ALERT_EMAIL'); if (!to) return { ok: false, err: 'noemail' };
  var txt = alertText_(); if (!txt && !force) return { ok: true, sent: false };
  MailApp.sendEmail(to, 'هشدارهای داروخانه و انبار — ' + today_(), (txt || 'امروز هشداری وجود ندارد.') + '\n\nجزئیات در کارتابل سایت.\n— سایت دکتر نیلوفر مساوات');
  return { ok: true, sent: true };
}
function alertTest_() { if (!can_('users')) return { ok: false, err: 'auth' }; try { return alertSend_(true); } catch (e) { return { ok: false, err: 'mail', msg: String(e).slice(0, 120) }; } }
function stockAlertTick() {   // هر ساعت اجرا می‌شود؛ فقط در ساعت تعیین‌شده و روزی یک بار ایمیل می‌فرستد
  if (prop_('ALERT_ON') !== '1') return;
  var h = Number(Utilities.formatDate(new Date(), CFG.tz, 'H')), want = prop_('ALERT_HOUR') === null ? 9 : Number(prop_('ALERT_HOUR')), td = today_();
  if (h !== want || prop_('ALERT_SENT') === td) return;
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { CUR_CTX_ = null; CUR_ROLE_ = 'dr'; alertSend_(false); PropertiesService.getScriptProperties().setProperty('ALERT_SENT', td); } finally { lock.releaseLock(); }
}
function setupStockAlerts() {   // (قدیمی) همان setupAll
  alertTriggerEnsure_(); try { filesFolder_(); } catch (e0) {}
  try { SpreadsheetApp.getUi().alert('هشدار روزانهٔ انبار فعال شد. ایمیل و ساعت را از سایت (☰ ← کاربران ← 🔔 هشدار ایمیلی) تنظیم کنید.'); } catch (e) {}
}

// ======================= v41: کسر خودکار با فاکتور، لینک نتیجه برای صاحب پت، فایل‌ها، تنظیمات عمومی =======================
function xParse_(s) { try { var o = JSON.parse(s || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
function xMerge_(old, nx) {   // فیلدهای آزاد برای طراحی‌های بعدی سایت (بدون تغییر اسکریپت)
  var o = xParse_(old); if (!nx || typeof nx !== 'object') return JSON.stringify(o);
  Object.keys(nx).slice(0, 40).forEach(function (k) { if (!/^[A-Za-z0-9_]{1,30}$/.test(k)) return; if (nx[k] === null) delete o[k]; else o[k] = nx[k]; });
  var s = JSON.stringify(o); return s.length > 4000 ? old || '{}' : s;
}
// ---- مواد مصرفی هر خدمت و کسر خودکار ----
function stkMargin_() { var c = cfgAll_().stk_margin; var n = Number(c); return isFinite(n) && c !== null && c !== '' ? Math.max(0, Math.min(1000, n)) : 30; }
function drugCost_(it, all) {   // قیمت خرید واحد: سری‌ای که اول مصرف می‌شود؛ وگرنه آخرین خرید
  var pos = (it.lots || []).filter(function (l) { return l.qty > 0; });
  var lots = (all || readAll_(hsheet_('Lots', LOT_COLS), LOT_COLS)).filter(function (l) { return l.item === it.id && num_(l.cost) > 0; }), byId = {}; lots.forEach(function (l) { byId[l.id] = num_(l.cost); });
  for (var i = 0; i < pos.length; i++) if (byId[pos[i].id]) return byId[pos[i].id];
  return lots.length ? num_(lots[lots.length - 1].cost) : 0;
}
function drugSell_(it, m, all) { var fx = num_(xParse_(it.x).sell); if (fx > 0) return fx; var c = drugCost_(it, all); return c ? Math.ceil(c * (1 + m / 100) / 1000) * 1000 : 0; }
function drugPick_(b) {   // فهرست داروخانه برای فاکتور: فقط داروی فعال با موجودی
  if (!can_('inv_issue') && !can_('stock_mgr') && !can_('c_sellph') && !can_('c_sellsh')) return { ok: false, err: 'auth' };
  var d = stkData_(), m = stkMargin_(), svs = svcStockMap_(), by = {};
  Object.keys(svs).forEach(function (n) { svs[n].forEach(function (l) { (by[l.item] = by[l.item] || []).push(n); }); });
  return { ok: true, margin: m, items: d.items.filter(function (it) { return it.kind === 'drug' && it.active !== '0' && it.stock > 0 && (!!xParse_(it.x).shop === !!(b && b.shop)); }).map(function (it) { var x = xParse_(it.x); return { id: it.id, name: it.name, unit: it.unit || '', stock: it.stock, sell: drugSell_(it, m, d.lots), auto: !!x.auto, autoBy: by[it.id] || [], cat: it.cat || '' }; }) };
}
function svcStockMap_() { var m = {}; readAll_(svSheet_(), SV_COLS).forEach(function (s) { if (!s.name || !s.stock) return; try { var l = JSON.parse(s.stock) || []; if (l.length) m[s.name] = l; } catch (e) {} }); return m; }
function svcStock_(b) {
  if (!can_('stock_mgr') && !can_('tariff')) return { ok: false, err: 'auth' };
  var sh = svSheet_(), rows = readAll_(sh, SV_COLS), r = rows.filter(function (x) { return x.id === String(b.id || ''); })[0]; if (!r) return { ok: false, err: 'notfound' };
  var d = stkData_(), l = (b.stock || []).slice(0, 20).map(function (x) { return { item: String(x.item || ''), qty: qty_(x.qty) }; }).filter(function (x) { var it = d.by[x.item]; return it && (it.kind === 'cons' || (it.kind === 'drug' && xParse_(it.x).auto)) && x.qty > 0; });
  r.stock = JSON.stringify(l); r.updated = nowIso_(); writeRow_(sh, SV_COLS, r, r._row);
  return { ok: true, id: r.id, stock: l };
}
function lotsOf_(itemId) { var lsh = hsheet_('Lots', LOT_COLS); return { sh: lsh, all: readAll_(lsh, LOT_COLS).filter(function (l) { return l.item === itemId; }) }; }
function consume_(it, q, v, type) {   // از نزدیک‌ترین انقضا؛ کمبود ← سری «کسری» (منفی)
  var L = lotsOf_(it.id), left = q;
  L.all.filter(function (l) { return qty_(l.qty) > 0; }).sort(function (a, c) { return (a.exp || '9999') < (c.exp || '9999') ? -1 : 1; }).forEach(function (l) {
    if (left <= 0) return; var take = Math.min(left, qty_(l.qty)); l.qty = String(Math.round((qty_(l.qty) - take) * 100) / 100); writeRow_(L.sh, LOT_COLS, l, l._row); moveAdd_(it, l.id, -take, type, v); left = Math.round((left - take) * 100) / 100;
  });
  if (left > 0) {
    var n = L.all.filter(function (l) { return l.id === 'N-' + it.id; })[0];
    if (!n) { n = { id: 'N-' + it.id, item: it.id, lot: 'کسری', exp: '', qty: '0', cost: '0', buy: '', created: nowIso_() }; writeRow_(L.sh, LOT_COLS, n, 0); n = lotsOf_(it.id).all.filter(function (l) { return l.id === 'N-' + it.id; })[0]; }
    n.qty = String(Math.round((qty_(n.qty) - left) * 100) / 100); writeRow_(L.sh, LOT_COLS, n, n._row); moveAdd_(it, n.id, -left, type, v);
  }
}
function invStockSync_(inv) {   // موجودی = خدمات فاکتور × مواد هر خدمت؛ ویرایش فقط تفاوت را اعمال می‌کند؛ ابطال برمی‌گرداند
  var svs = svcStockMap_(), P = PropertiesService.getScriptProperties();
  var items = []; try { items = JSON.parse(inv.items || '[]'); } catch (e) {}
  if (!Object.keys(svs).length && !prop_('STK_INV_USED') && !items.some(function (x) { return x.item; })) return;
  var need = {};
  if (inv.status !== 'void') items.forEach(function (x) {
    if (x.item) { need[x.item] = Math.round(((need[x.item] || 0) + num_(x.qty)) * 100) / 100; return; }   // دارو از داروخانه (انتخاب دستی)
    (svs[x.name] || []).forEach(function (l) { need[l.item] = Math.round(((need[l.item] || 0) + qty_(l.qty) * num_(x.qty)) * 100) / 100; });
  });
  var mv = readAll_(hsheet_('Moves', MOVE_COLS), MOVE_COLS).filter(function (m) { return m.ref === inv.id; }), have = {};
  mv.forEach(function (m) { have[m.item] = Math.round(((have[m.item] || 0) - qty_(m.qty)) * 100) / 100; });
  var ids = Object.keys(need).concat(Object.keys(have)).filter(function (x, i, a) { return a.indexOf(x) === i; }); if (!ids.length) return;
  P.setProperty('STK_INV_USED', '1');
  var d = stkData_(), v = { ref: inv.id, pkey: inv.pkey, pname: inv.name, note: 'فاکتور ' + inv.id };
  ids.forEach(function (id) {
    var it = d.by[id]; if (!it || it.kind === 'equip') return; var delta = Math.round(((need[id] || 0) - (have[id] || 0)) * 100) / 100;
    if (delta > 0) consume_(it, delta, v, 'inv');
    else if (delta < 0) {   // برگشت به همان سری‌هایی که از آن‌ها کم شده بود (آخرین‌ها اول)
      var net = {}, order = []; mv.filter(function (m) { return m.item === id; }).forEach(function (m) { if (!(m.lotId in net)) { net[m.lotId] = 0; order.push(m.lotId); } net[m.lotId] -= qty_(m.qty); });
      var L = lotsOf_(id), left = -delta;
      order.reverse().forEach(function (lid) { if (left <= 0 || net[lid] <= 0) return; var l = L.all.filter(function (x) { return x.id === lid; })[0]; if (!l) return; var give = Math.min(left, net[lid]); l.qty = String(Math.round((qty_(l.qty) + give) * 100) / 100); writeRow_(L.sh, LOT_COLS, l, l._row); moveAdd_(it, lid, give, 'inv', v); left = Math.round((left - give) * 100) / 100; });
    }
  });
}
// ---- لینک نتیجه برای صاحب پت ----
function deptOf_(key) { return usersAll_().d.filter(function (d) { return d.key === key; })[0] || null; }
var LINK_NAME_RE = /آزمایش|رادیو|تصویر|سونو|گرافی|اکو|ام.?آر|سی.?تی|پاتولوژی|سیتولوژی|\blab\b|x-?ray|\bmri\b|\bct\b/i;
function deptLinkOn_(d) {   // لینک و پیامک برای صاحب پت: فقط آزمایش و تصویربرداری (یا هر بخشی که مدیر صریحاً روشن کرده)
  if (!d) return false; if (d.link === '1') return true; if (d.link === '0') return false; if (d.type === 'care' || d.kind === 'care') return false;
  if (d.kind === 'lab' || d.kind === 'img') return true; return d.kind === '' && LINK_NAME_RE.test(String(d.name || ''));
}
function refPara_(r) { var d = r.dept ? deptOf_(r.dept) : null; return deptLinkOn_(d); }   // لینک صاحب پت فقط برای پاراکلینیک
function refKind_(r) { var d = r.dept ? deptOf_(r.dept) : null, n = (d ? d.name : '') + ' ' + (r.reason || ''); if (d && d.kind === 'img') return 'تصویربرداری'; if (d && d.kind === 'lab') return 'آزمایش'; return /رادیو|تصویر|سونو|گرافی|x-?ray|ct|mri/i.test(n) ? 'تصویربرداری' : 'آزمایش'; }
function siteUrl_() { return String(prop_('SITE_URL') || 'https://drniloofarmosavat.ir').replace(/\/+$/, ''); }
function shareKey_(kind, id) { return sig16_('share|' + kind + '|' + id + '|' + (prop_('SHARE_SALT') || '')).slice(0, 20); }
function refFind_(id) { var sh = hsheet_('Refs', REF_COLS), rows = readAll_(sh, REF_COLS); for (var i = 0; i < rows.length; i++) if (rows[i].id === String(id || '')) return { sh: sh, r: rows[i] }; return null; }
function refAccess_(r) { return refSees_(r); }
function refShare_(b) {
  if (!can_('msg_send')) return { ok: false, err: 'auth' };
  if (b.pkey) { if (!can_('patients') && !can_('clinical')) return { ok: false, err: 'auth' }; var pk = String(b.pkey); return { ok: true, url: siteUrl_() + '/result.html?p=' + encodeURIComponent(pk) + '&k=' + shareKey_('p', pk) }; }
  var f = refFind_(b.id); if (!f) return { ok: false, err: 'notfound' }; if (!refAccess_(f.r)) return { ok: false, err: 'auth' }; if (!refPara_(f.r)) return { ok: false, err: 'notpara' };
  return { ok: true, kind: refKind_(f.r), url: siteUrl_() + '/result.html?r=' + encodeURIComponent(f.r.id) + '&k=' + shareKey_('r', f.r.id) };
}
function refSms_(b) {
  if (!can_('msg_send')) return { ok: false, err: 'auth' };
  var f = refFind_(b.id); if (!f) return { ok: false, err: 'notfound' }; if (!refAccess_(f.r)) return { ok: false, err: 'auth' }; if (!refPara_(f.r)) return { ok: false, err: 'notpara' };
  return msgSend_({ type: 'res', ref: f.r.id, force: b.force });
}
function resPubOut_(r) {
  var res = xParse_(r.result), files = readAll_(hsheet_('Files', FILE_COLS), FILE_COLS).filter(function (x) { return x.deleted !== '1' && x.ref === r.id; }).map(function (x) { return { id: x.id, name: x.name, mime: x.mime }; });
  return { id: r.id, kind: refKind_(r), fno: r.fno || '', date: r.date, name: r.name, species: r.species, dept: r.toName, reason: r.reason, tpl: res.tpl || '', rows: res.rows || [], text: res.text || '', at: r.resultAt, by: r.resultBy, files: files };
}
function resultPublic_(b) {   // عمومی: فقط با کلید لینک
  var k = String(b.k || '');
  if (b.r) { if (k !== shareKey_('r', String(b.r))) return { ok: false, err: 'auth' }; var f = refFind_(b.r); if (!f || (f.r.status !== 'result' && f.r.status !== 'done') || !refPara_(f.r)) return { ok: false, err: 'notfound' }; return { ok: true, items: [resPubOut_(f.r)], cfg: cfgPub_() }; }
  if (b.p) { var pk = String(b.p); if (k !== shareKey_('p', pk)) return { ok: false, err: 'auth' }; return { ok: true, items: readAll_(hsheet_('Refs', REF_COLS), REF_COLS).filter(function (r) { return r.pkey === pk && (r.status === 'result' || r.status === 'done') && refPara_(r); }).reverse().map(resPubOut_), cfg: cfgPub_() }; }
  return { ok: false, err: 'bad' };
}
// ---- فایل‌ها (تصویر رادیولوژی، PDF و…) در گوگل‌درایو ----
var FILE_COLS = ['id', 'driveId', 'name', 'mime', 'size', 'ref', 'pkey', 'by', 'at', 'deleted'];
function filesFolder_() {
  var id = prop_('FILES_FOLDER'); if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var f = DriveApp.createFolder('vet-site-files'); PropertiesService.getScriptProperties().setProperty('FILES_FOLDER', f.getId()); return f;
}
function fileAccess_(x) { if (String(x.ref || '').indexOf('sig:') === 0) return true; if (x.ref) { var f = refFind_(x.ref); return !!(f && refAccess_(f.r)); } return can_('clinical') || can_('patients'); }
function fileUp_(b) {
  var ref = String(b.ref || ''), pkey = String(b.pkey || ''), mime = String(b.mime || ''), isSig = b.ent === 'sig';
  if (!/^(image\/(jpeg|png|webp|gif)|application\/pdf)$/.test(mime)) return { ok: false, err: 'type' };
  var data = String(b.data || '').replace(/^data:[^,]*,/, ''); if (!data || data.length > 11000000) return { ok: false, err: 'big' };
  if (isSig) { var uid = String(b.uid || myId_()); if (uid !== myId_() && !can_('users')) return { ok: false, err: 'auth' }; if (!/^image\//.test(mime)) return { ok: false, err: 'type' }; ref = 'sig:' + uid; pkey = ''; var fsh = hsheet_('Files', FILE_COLS); readAll_(fsh, FILE_COLS).forEach(function (o) { if (o.ref === ref && o.deleted !== '1') { o.deleted = '1'; writeRow_(fsh, FILE_COLS, o, o._row); try { DriveApp.getFileById(o.driveId).setTrashed(true); } catch (e) {} } }); }
  else if (ref) { var f = refFind_(ref); if (!f || !refAccess_(f.r)) return { ok: false, err: 'auth' }; pkey = f.r.pkey; } else if (!/^PT-[A-Z0-9]{5,10}$/.test(pkey) || !can_('clinical')) return { ok: false, err: 'auth' };
  var bytes = Utilities.base64Decode(data), name = clip_(b.name, 80) || 'file';
  var file = filesFolder_().createFile(Utilities.newBlob(bytes, mime, name));
  var r = { id: 'D' + rnd_(9).toUpperCase(), driveId: file.getId(), name: name, mime: mime, size: String(bytes.length), ref: ref, pkey: pkey, by: myName_(), at: nowIso_(), deleted: '' };
  writeRow_(hsheet_('Files', FILE_COLS), FILE_COLS, r, 0);
  return { ok: true, file: { id: r.id, name: r.name, mime: r.mime, size: bytes.length, by: r.by, at: r.at } };
}
function fileList_(b) {
  var ref = String(b.ref || ''), pkey = String(b.pkey || ''); if (!ref && !pkey) return { ok: false, err: 'bad' };
  if (!fileAccess_({ ref: ref })) return { ok: false, err: 'auth' };
  return { ok: true, items: readAll_(hsheet_('Files', FILE_COLS), FILE_COLS).filter(function (x) { return x.deleted !== '1' && (ref ? x.ref === ref : x.pkey === pkey); }).map(function (x) { return { id: x.id, name: x.name, mime: x.mime, size: num_(x.size), ref: x.ref, by: x.by, at: x.at }; }) };
}
function fileRow_(id) { return readAll_(hsheet_('Files', FILE_COLS), FILE_COLS).filter(function (x) { return x.id === String(id || '') && x.deleted !== '1'; })[0]; }
function fileData_(x) { var bl = DriveApp.getFileById(x.driveId).getBlob(); return { ok: true, name: x.name, mime: x.mime, data: Utilities.base64Encode(bl.getBytes()) }; }
function fileGet_(b) { var x = fileRow_(b.id); if (!x) return { ok: false, err: 'notfound' }; if (!fileAccess_(x)) return { ok: false, err: 'auth' }; return fileData_(x); }
function filePublic_(b) {
  var x = fileRow_(b.id); if (!x) return { ok: false, err: 'notfound' }; var k = String(b.k || '');
  var ok = (b.r && x.ref === String(b.r) && k === shareKey_('r', String(b.r))) || (b.p && x.pkey === String(b.p) && k === shareKey_('p', String(b.p)));
  return ok ? fileData_(x) : { ok: false, err: 'auth' };
}
function fileDel_(b) {
  var sh = hsheet_('Files', FILE_COLS), x = readAll_(sh, FILE_COLS).filter(function (y) { return y.id === String(b.id || '') && y.deleted !== '1'; })[0]; if (!x) return { ok: false, err: 'notfound' };
  if (x.by !== myName_() && !can_('users')) return { ok: false, err: 'auth' };
  x.deleted = '1'; audit_('file-del', x.id, x.name + ' · ' + (x.ref || x.pkey)); writeRow_(sh, FILE_COLS, x, x._row); try { DriveApp.getFileById(x.driveId).setTrashed(true); } catch (e) {} return { ok: true };
}
// ---- تنظیمات آزاد سایت (برای طراحی‌های بعدی بدون تغییر اسکریپت) ----
var CFGS_COLS = ['key', 'val', 'by', 'updated'];
function cfgAll_() {
  var cache = null, hit = null; try { cache = CacheService.getScriptCache(); hit = cache.get('cfg_all'); if (hit) return JSON.parse(hit); } catch (e0) {}
  var o = {}; readAll_(hsheet_('Config', CFGS_COLS), CFGS_COLS).forEach(function (r) { if (r.key) { try { o[r.key] = JSON.parse(r.val); } catch (e) { o[r.key] = r.val; } } });
  try { if (cache) cache.put('cfg_all', JSON.stringify(o), 300); } catch (e2) {}
  return o;
}
function cfgPut_(key, val) {
  var sh = hsheet_('Config', CFGS_COLS), r = readAll_(sh, CFGS_COLS).filter(function (x) { return x.key === key; })[0] || { key: key };
  r.val = JSON.stringify(val === undefined ? null : val); r.by = myName_(); r.updated = nowIso_(); writeRow_(sh, CFGS_COLS, r, r._row || 0);
  try { CacheService.getScriptCache().remove('cfg_all'); } catch (e) {} if (key === 'perm_defs') usersDrop_();
}
function cfgPub_() { var a = cfgAll_(), o = {}; Object.keys(a).forEach(function (k) { if (k.indexOf('pub_') === 0) o[k] = a[k]; }); return o; }
function cfgSet_(b) {
  if (!can_('users')) return { ok: false, err: 'auth' }; var key = String(b.key || ''); if (!/^[a-z0-9_]{1,40}$/.test(key)) return { ok: false, err: 'bad' };
  var val = JSON.stringify(b.val === undefined ? null : b.val); if (val.length > 20000) return { ok: false, err: 'big' };
  cfgPut_(key, b.val); audit_('cfg', key, val.slice(0, 200)); return { ok: true, cfg: cfgAll_() };
}
// ---- گزارش انبار ----
function stkReport_(b) {
  if (!can_('stock_mgr') && !can_('rep_dr')) return { ok: false, err: 'auth' };
  var from = isoOk_(b.from) || today_().slice(0, 8) + '01', to = isoOk_(b.to) || today_(), d = stkData_(), cost = {};
  d.lots.forEach(function (l) { cost[l.id] = num_(l.cost); });
  var agg = {};
  readAll_(hsheet_('Moves', MOVE_COLS), MOVE_COLS).forEach(function (m) {
    if (m.date < from || m.date > to) return; var it = d.by[m.item]; if (!it) return;
    var a = agg[m.item] || (agg[m.item] = { item: m.item, name: it.name, kind: it.kind, unit: it.unit, 'in': 0, use: 0, inv: 0, waste: 0, adj: 0, count: 0, value: 0, wasteVal: 0, shortVal: 0, gainVal: 0 });
    var q = qty_(m.qty); a[m.type] = Math.round(((a[m.type] || 0) + q) * 100) / 100; if (q < 0 && m.type !== 'adj' && m.type !== 'count') a.value += Math.round(-q * (cost[m.lotId] || 0));
    var cv = Math.round(Math.abs(q) * (cost[m.lotId] || 0)); if (m.type === 'waste' && q < 0) a.wasteVal += cv; else if (m.type === 'count') { if (q < 0) a.shortVal += cv; else a.gainVal += cv; }
  });
  var buys = readAll_(hsheet_('Buys', BUY_COLS), BUY_COLS).filter(function (x) { return x.status === 'ok' && x.date >= from && x.date <= to; }), sup = {};
  buys.forEach(function (x) { var s = x.supplier || '—'; sup[s] = (sup[s] || 0) + num_(x.total); });
  return { ok: true, from: from, to: to, items: Object.keys(agg).map(function (k) { return agg[k]; }), buyTotal: buys.reduce(function (s, x) { return s + num_(x.total); }, 0), bySupplier: sup };
}
function buyMeta_(b) {
  if (!can_('stock_mgr')) return { ok: false, err: 'auth' };
  var sh = hsheet_('Buys', BUY_COLS), r = readAll_(sh, BUY_COLS).filter(function (x) { return x.id === String(b.id || ''); })[0]; if (!r) return { ok: false, err: 'notfound' };
  r.x = xMerge_(r.x, b.x); writeRow_(sh, BUY_COLS, r, r._row); return { ok: true, item: buyOut_(r) };
}
function setupAll() {   // یک بار از ویرایشگر اجرا کنید: اجازهٔ ایمیل، زمان‌بندی و گوگل‌درایو
  alertTriggerEnsure_(); filesFolder_();
  try { SpreadsheetApp.getUi().alert('آماده شد: هشدار روزانه، و پوشهٔ فایل‌ها در گوگل‌درایو (vet-site-files).'); } catch (e) {}
}

// ======================= v45: زیرساخت عمومی (برای اینکه بعداً اسکریپت کمتر عوض شود) =======================
var META_COLS = ['ent', 'id', 'json', 'updated', 'by'];
var META_ENT = { pt: ['patients', 'pat_edit'], inv: ['inv_view', 'inv_issue'], svc: ['inv_view', 'tariff'], dept: ['', 'users'], user: ['users', 'users'], role: ['users', 'users'], ap: ['appts', 'appts'], q: ['today', 'today'], rep: ['inv_view', 'inv_issue'], item: ['inv_see', 'stock_mgr'] };
function metaRows_(ent) { return readAll_(hsheet_('Meta', META_COLS), META_COLS).filter(function (r) { return r.ent === ent; }); }
function metaMap_(ent) { var m = {}; metaRows_(ent).forEach(function (r) { m[r.id] = xParse_(r.json); }); return m; }
function metaOne_(ent, id) { var r = metaRows_(ent).filter(function (x) { return x.id === id; })[0]; return r ? xParse_(r.json) : {}; }
function metaPut_(ent, id, patch) {
  var sh = hsheet_('Meta', META_COLS), r = readAll_(sh, META_COLS).filter(function (x) { return x.ent === ent && x.id === id; })[0] || { ent: ent, id: id, json: '{}' };
  var nj = xMerge_(r.json, patch); if (nj === r.json && JSON.stringify(patch).length > 10) { /* بدون تغییر یا خیلی بزرگ */ }
  r.json = nj; r.updated = nowIso_(); r.by = myName_(); writeRow_(sh, META_COLS, r, r._row || 0); return xParse_(nj);
}
function metaGet_(b) {
  var e = META_ENT[b.ent]; if (!e) return { ok: false, err: 'bad' }; if (e[0] && !can_(e[0])) return { ok: false, err: 'auth' };
  if (b.id) return { ok: true, x: metaOne_(b.ent, String(b.id)) };
  var m = metaMap_(b.ent), ids = Array.isArray(b.ids) ? b.ids.slice(0, 500) : null, out = {};
  Object.keys(m).slice(0, 3000).forEach(function (k) { if (!ids || ids.indexOf(k) > -1) out[k] = m[k]; });
  return { ok: true, items: out };
}
function metaSet_(b) {
  var e = META_ENT[b.ent]; if (!e || !can_(e[1])) return { ok: false, err: e ? 'auth' : 'bad' };
  var id = clip_(b.id, 40); if (!id || !b.x || typeof b.x !== 'object') return { ok: false, err: 'bad' };
  var keys = Object.keys(b.x); if (keys.some(function (k) { return k.indexOf('msg') === 0; }) && !can_('msg_cfg')) return { ok: false, err: 'auth' };
  var o = metaPut_(b.ent, id, b.x); audit_('meta', b.ent + ':' + id, keys.join(',')); return { ok: true, x: o };
}
var AUDIT_COLS = ['at', 'by', 'byId', 'kind', 'ref', 'detail'];
function audit_(kind, ref, detail) {   // سابقهٔ تغییرات حساس (چه کسی، کی، چه چیزی)
  try { writeRow_(hsheet_('Audit', AUDIT_COLS), AUDIT_COLS, { at: nowIso_(), by: myName_(), byId: myId_(), kind: clip_(kind, 20), ref: clip_(ref, 60), detail: clip_(typeof detail === 'string' ? detail : JSON.stringify(detail), 300) }, 0); } catch (e) {}
}
function auditList_(b) {
  var from = isoOk_(b.from) || '', to = isoOk_(b.to) || '9999-99-99', kind = clip_(b.kind, 20), lim = Math.max(1, Math.min(500, Math.round(num_(b.limit)) || 200));
  var rows = readAll_(hsheet_('Audit', AUDIT_COLS), AUDIT_COLS).filter(function (r) { var d = String(r.at).slice(0, 10); return d >= from && d <= to && (!kind || r.kind === kind); });
  rows.sort(function (x, y) { return x.at < y.at ? 1 : -1; });
  return { ok: true, items: rows.slice(0, lim).map(function (r) { return { at: r.at, by: r.by, kind: r.kind, ref: r.ref, detail: r.detail }; }) };
}
function dataQuery_(b) {   // خروجی دادهٔ عمومی با بازهٔ تاریخ، برای گزارش‌های تازه (فقط از سایت)
  var DQ = { inv: ['Invoices', INV_COLS, 'rep_dr', 'date'], moves: ['Moves', MOVE_COLS, 'stock_mgr', 'date'], buys: ['Buys', BUY_COLS, 'stock_mgr', 'date'], refs: ['Refs', REF_COLS, 'users', 'date', ['result', 'note']], rep: ['Repeats', REP_COLS, 'inv_view', 'date'], sms: ['SMS', SMS_COLS, 'users', 'time'], ap: ['Appts', AP_COLS, 'appts', 'date'], audit: ['Audit', AUDIT_COLS, 'users', 'at'], eqlog: ['EqLog', EQLOG_COLS, 'stock_mgr', 'date'], pt: ['Patients', PT_COLS, 'patients', 'date', ['note']] };
  var d = DQ[b.tab]; if (!d) return { ok: false, err: 'bad' }; if (!can_(d[2]) && !can_('users')) return { ok: false, err: 'auth' };
  var from = isoOk_(b.from) || '', to = isoOk_(b.to) || '9999-99-99', off = Math.max(0, Math.round(num_(b.offset))), lim = Math.max(1, Math.min(1000, Math.round(num_(b.limit)) || 500));
  var hide = (d[4] && !can_('clinical')) ? d[4] : [], cols = d[1].filter(function (c) { return hide.indexOf(c) < 0; });
  var rows = readAll_(hsheet_(d[0], d[1]), d[1]).filter(function (r) { var x = String(r[d[3]] || '').slice(0, 10); return x >= from && x <= to && r.deleted !== '1'; });
  return { ok: true, cols: cols, total: rows.length, offset: off, rows: rows.slice(off, off + lim).map(function (r) { return cols.map(function (c) { return String(r[c] === undefined ? '' : r[c]).slice(0, 400); }); }) };
}
var GROWS_COLS = ['tbl', 'id', 'json', 'created', 'updated', 'by', 'deleted'];
function tblDef_(t) { var d = (cfgAll_().tables || {})[t]; return d && typeof d === 'object' ? d : null; }
function tblCan_(d, op) { var l = d[op] || (op === 'del' ? d.write : null); if (!l || !l.length) return can_('users'); if (l.indexOf('*') > -1) return true; return can_('users') || l.some(function (p) { return can_(p); }); }
function tblList_(b) {
  var t = String(b.tbl || ''), d = /^[a-z0-9_]{2,30}$/.test(t) ? tblDef_(t) : null; if (!d) return { ok: false, err: 'bad' }; if (!tblCan_(d, 'read')) return { ok: false, err: 'auth' };
  var since = String(b.since || ''), rows = readAll_(hsheet_('GRows', GROWS_COLS), GROWS_COLS).filter(function (r) { return r.tbl === t && r.deleted !== '1' && (!since || r.updated >= since); });
  return { ok: true, items: rows.slice(-3000).map(function (r) { return { id: r.id, x: xParse_(r.json), created: r.created, updated: r.updated, by: r.by }; }) };
}
function tblSave_(b) {
  var t = String(b.tbl || ''), d = /^[a-z0-9_]{2,30}$/.test(t) ? tblDef_(t) : null; if (!d) return { ok: false, err: 'bad' }; if (!tblCan_(d, 'write')) return { ok: false, err: 'auth' };
  if (!b.row || typeof b.row !== 'object' || Array.isArray(b.row)) return { ok: false, err: 'bad' };
  var js = JSON.stringify(b.row); if (js.length > 4000) return { ok: false, err: 'big' };
  var sh = hsheet_('GRows', GROWS_COLS), r = b.id ? readAll_(sh, GROWS_COLS).filter(function (x) { return x.tbl === t && x.id === String(b.id) && x.deleted !== '1'; })[0] : null;
  if (b.id && !r) return { ok: false, err: 'notfound' };
  if (!r) r = { tbl: t, id: 'G' + rnd_(8).toUpperCase(), created: nowIso_(), deleted: '' };
  r.json = js; r.updated = nowIso_(); r.by = myName_(); writeRow_(sh, GROWS_COLS, r, r._row || 0);
  return { ok: true, item: { id: r.id, x: b.row, created: r.created, updated: r.updated, by: r.by } };
}
function tblDel_(b) {
  var t = String(b.tbl || ''), d = /^[a-z0-9_]{2,30}$/.test(t) ? tblDef_(t) : null; if (!d) return { ok: false, err: 'bad' }; if (!tblCan_(d, 'del')) return { ok: false, err: 'auth' };
  var sh = hsheet_('GRows', GROWS_COLS), r = readAll_(sh, GROWS_COLS).filter(function (x) { return x.tbl === t && x.id === String(b.id || '') && x.deleted !== '1'; })[0]; if (!r) return { ok: false, err: 'notfound' };
  r.deleted = '1'; r.updated = nowIso_(); writeRow_(sh, GROWS_COLS, r, r._row); audit_('tbl-del', t + ':' + r.id, r.json.slice(0, 120)); return { ok: true };
}

// ======================= v45: موتور پیام‌ها (هر پیام: دستی / خودکار / خاموش) =======================
var MSG_SRC = { file: 'پرونده تازه', appt: 'نوبت', repeat: 'تاریخ تکرار (واکسن، ضدانگل)', result: 'جواب آماده', follow: 'تاریخ پیگیری', debt: 'بدهی پرداخت‌نشده', visit: 'بعد از ویزیت', birthday: 'تولد پت' };
var MSG_MODES = ['auto', 'manual', 'off'];
var MSG_BUILTIN = [
  { id: 'reg', name: 'تأیید ثبت پرونده', src: 'file', offset: 0, mode: 'manual' },
  { id: 'ap', name: 'یادآور نوبت', src: 'appt', offset: -1, mode: 'manual' },
  { id: 'vax', name: 'یادآور واکسن', src: 'repeat', rt: 'vax', offset: -3, mode: 'manual' },
  { id: 'par', name: 'یادآور ضدانگل', src: 'repeat', rt: 'par', offset: -3, mode: 'manual' },
  { id: 'res', name: 'جواب آزمایش و تصویربرداری', src: 'result', offset: 0, mode: 'manual' },
  { id: 'fu', name: 'یادآور پیگیری', src: 'follow', offset: -1, mode: 'off' },
  { id: 'debt', name: 'یادآور بدهی', src: 'debt', offset: 3, mode: 'off' },
  { id: 'post', name: 'پیام بعد از ویزیت', src: 'visit', offset: 2, mode: 'off' },
  { id: 'bd', name: 'تبریک تولد پت', src: 'birthday', offset: 0, mode: 'off' }
];
var MSG_TEXT = { reg: 'سرپرست گرامی، پروندهٔ {name} در کلینیک ثبت شد.', ap: 'یادآور نوبت {name} {date} {time}', vax: 'یادآور واکسن {name} {date}', par: 'یادآور ضدانگل {name} {date}',
  res: 'جواب {kind} {name} به شمارهٔ پروندهٔ {fno} آماده است. جهت مشاهده 👇\n{link}', fu: 'یادآور پیگیری {name} {date}', debt: 'سرپرست گرامی، مبلغ {amount} تومان بابت پروندهٔ {name} تسویه نشده است.',
  post: 'امیدواریم {name} حالش خوب باشد. برای هر پرسش با مطب تماس بگیرید.', bd: 'تولد {name} مبارک!' };
var MSG_PROP = { ap: 'SMS_TPL_APPT', vax: 'SMS_TPL_VAX', par: 'SMS_TPL_PAR', res: 'SMS_PATTERN_RESULT' };
function msgOff_(v) { v = Math.round(Number(v)); return isFinite(v) ? Math.max(-365, Math.min(365, v)) : 0; }
function msgTypes_(all) {
  var ov = cfgAll_().msg_types, by = {}; (Array.isArray(ov) ? ov : []).forEach(function (o) { if (o && o.id) by[String(o.id)] = o; });
  var out = MSG_BUILTIN.map(function (b) { var o = by[b.id] || {}, t = {}; Object.keys(b).forEach(function (k) { t[k] = b[k]; }); ['name', 'offset', 'mode', 'text', 'tplCode', 'on'].forEach(function (k) { if (o[k] !== undefined) t[k] = o[k]; }); t.builtin = true; t.offset = msgOff_(t.offset); if (MSG_MODES.indexOf(t.mode) < 0) t.mode = 'manual'; return t; });
  Object.keys(by).forEach(function (id) { if (MSG_BUILTIN.some(function (b) { return b.id === id; })) return; var o = by[id]; if (!/^[a-z0-9_]{2,16}$/.test(id) || !MSG_SRC[o.src]) return; out.push({ id: id, name: clip_(o.name || id, 40), src: o.src, rt: o.rt || '', offset: msgOff_(o.offset), mode: MSG_MODES.indexOf(o.mode) > -1 ? o.mode : 'manual', text: clip_(o.text, 400), tplCode: clip_(o.tplCode, 40), on: o.on !== false, builtin: false }); });
  return all ? out : out.filter(function (t) { return t.on !== false; });
}
function msgCtx_() {
  var c = { today: today_(), latest: {}, first: {} };
  c.pts = readAll_(hsheet_('Patients', PT_COLS), PT_COLS).filter(function (r) { return r.deleted !== '1' && r.pkey; });
  c.pts.forEach(function (r) { var l = c.latest[r.pkey]; if (!l || r.date > l.date || (r.date === l.date && r.created > l.created)) c.latest[r.pkey] = r; var f = c.first[r.pkey]; if (!f || r.created < f.created) c.first[r.pkey] = r; });
  c.meta = metaMap_('pt'); c.done = {};
  readAll_(hsheet_('SMS', SMS_COLS), SMS_COLS).forEach(function (r) { if (/^(✅|2)/.test(r.status)) c.done[r.kind] = 1; });
  return c;
}
function msgKind_(t, cd) { return t.id === 'reg' ? 'patient:' + cd.pkey : t.id === 'ap' ? 'apr:' + cd.ref + ':' + cd.eventDate : t.id === 'res' ? 'result:' + cd.ref : 'm:' + t.id + ':' + cd.ref + ':' + cd.eventDate; }
function msgCands_(t, c, o) {
  o = o || {}; var out = [];
  function add(ref, ev, pkey, name, phone, vars, extra) {
    ev = String(ev || '').slice(0, 10); if (!/^\d{4}-\d\d-\d\d$/.test(ev) || isNaN(new Date(ev + 'T12:00:00Z').getTime())) return;
    if (!ev || (o.ref && String(ref) !== String(o.ref)) || (o.pkey && pkey !== o.pkey)) return;
    var li = c.latest[pkey] || {}, fi = c.first[pkey] || {}, cd = { type: t.id, ref: String(ref), pkey: pkey || '', name: name || li.name || '', phone: phone || li.phone || '', fno: fi.fno || li.fno || (extra && extra.fno) || '', eventDate: ev, sendDate: addDays_(ev, msgOff_(t.offset)), vars: vars || {}, extra: extra || {} };
    cd.kind = msgKind_(t, cd); out.push(cd);
  }
  if (t.src === 'file') Object.keys(c.first).forEach(function (pk) { var f = c.first[pk]; add(pk, String(f.created).slice(0, 10), pk, f.name, f.phone, {}, {}); });
  else if (t.src === 'appt') { c.aps = c.aps || readAll_(hsheet_('Appts', AP_COLS), AP_COLS).filter(function (r) { return r.deleted !== '1' && (r.status || 'booked') === 'booked'; }); c.aps.forEach(function (r) { add(r.id, r.date, r.pkey || '', r.name, r.phone, { time: r.time || '' }, { rem: r.rem }); }); }
  else if (t.src === 'repeat') { c.reps = c.reps || readAll_(hsheet_('Repeats', REP_COLS), REP_COLS).filter(function (r) { return r.deleted !== '1' && r.status === 'wait'; }); c.reps.forEach(function (r) { var rt = r.type || svRepEff_(r.service, ''); if (t.rt && rt !== t.rt) return; add(r.id, r.date, r.pkey, r.name, r.phone, { service: r.service }, {}); }); }
  else if (t.src === 'result') { c.refs = c.refs || readAll_(hsheet_('Refs', REF_COLS), REF_COLS).filter(function (r) { return (r.status === 'result' || r.status === 'done') && refPara_(r); }); c.refs.forEach(function (r) { add(r.id, String(r.resultAt || '').slice(0, 10) || r.date, r.pkey, r.name, r.phone, { kind: refKind_(r), test: (xParse_(r.result).tpl || r.reason || 'آزمایش') }, { refId: r.id, fno: r.fno }); }); }
  else if (t.src === 'follow') c.pts.forEach(function (r) { if (date_(r.follow)) add(r.id, r.follow, r.pkey, r.name, r.phone, {}, {}); });
  else if (t.src === 'debt') { c.invs = c.invs || readAll_(hsheet_('Invoices', INV_COLS), INV_COLS).filter(function (r) { return r.status === 'pending' || r.status === 'partial'; }); c.invs.forEach(function (r) { add(r.id, r.date, r.pkey, r.name, r.phone, { amount: String(num_(r.total) - num_(r.paid)).replace(/\B(?=(\d{3})+(?!\d))/g, ',') }, {}); }); }
  else if (t.src === 'visit') c.pts.forEach(function (r) { add(r.id, r.date, r.pkey, r.name, r.phone, {}, {}); });
  else if (t.src === 'birthday') { var yr = c.today.slice(0, 4); Object.keys(c.latest).forEach(function (pk) { var b = date_((c.first[pk] || {}).birth || c.latest[pk].birth); if (b) add(pk + ':' + yr, yr + b.slice(4), pk, c.latest[pk].name, c.latest[pk].phone, {}, {}); }); }
  return out;
}
function msgMode_(t, c, cd) {
  var pm = (c.meta[cd.pkey] || {}).msg || {}; if (pm.all === 'off') return 'off'; if (t.on === false) return 'off';
  var m = pm.types && pm.types[t.id]; if (MSG_MODES.indexOf(m) > -1) return m;
  if (t.src === 'appt' && cd.extra && cd.extra.rem === '1') return 'auto';
  return MSG_MODES.indexOf(t.mode) > -1 ? t.mode : 'manual';
}
function refUrl_(id) { return siteUrl_() + '/result.html?r=' + encodeURIComponent(id) + '&k=' + shareKey_('r', id); }
function msgRender_(t, cd) {
  var v = { name: cd.name, date: faDate_(cd.eventDate), time: '', service: '', fno: cd.fno, link: '', amount: '', kind: '', test: '' }; Object.keys(cd.vars || {}).forEach(function (k) { v[k] = String(cd.vars[k]); });
  if (t.src === 'result') v.link = refUrl_(cd.ref);
  var tpl = t.text || (t.id === 'reg' && prop_('SMS_TEXT_NEW')) || (t.id === 'res' && prop_('SMS_TEXT_RESULT')) || MSG_TEXT[t.id] || 'پیام کلینیک برای {name}';
  if (!v.fno) tpl = tpl.replace(' به شمارهٔ پروندهٔ {fno}', '');
  var text = tpl.replace(/\{(name|date|time|service|fno|link|amount|kind|test)\}/g, function (m0, k) { return v[k]; }).replace(/ {2,}/g, ' ').trim();
  return { text: text, vars: v };
}
function msgDo_(t, cd) {
  var r = msgRender_(t, cd), code = t.tplCode || (MSG_PROP[t.id] ? prop_(MSG_PROP[t.id]) : '') || '', res;
  SMS_CTX_ = { pkey: cd.pkey }; try { res = sendSms_(cd.phone, r.text, cd.kind, r.vars, code); } finally { SMS_CTX_ = null; }
  return res;
}
function msgRunAuto_() {   // اجرای روزانه: فقط پیام‌هایی که حالتشان «خودکار» است
  var c = msgCtx_(), out = { sent: 0, failed: 0, noPhone: 0 }, td = c.today, from = addDays_(td, -3), n = 0;
  msgTypes_(false).forEach(function (t) {
    msgCands_(t, c, {}).forEach(function (cd) {
      if (n >= 40 || cd.sendDate > td || cd.sendDate < from || c.done[cd.kind] || msgMode_(t, c, cd) !== 'auto') return;
      if (!smsPhone_(cd.phone)) { out.noPhone++; return; }
      var res = msgDo_(t, cd); n++; if (res.ok) { out.sent++; c.done[cd.kind] = 1; } else out.failed++;
    });
  });
  return out;
}
function msgAutoNow_(typeId, ref) {   // رویدادهای لحظه‌ای (پرونده تازه، جواب آماده)
  var t = msgTypes_(false).filter(function (x) { return x.id === typeId; })[0]; if (!t) return;
  var c = msgCtx_(); msgCands_(t, c, { ref: ref }).forEach(function (cd) { if (c.done[cd.kind] || cd.sendDate > c.today || msgMode_(t, c, cd) !== 'auto' || !smsPhone_(cd.phone)) return; msgDo_(t, cd); });
}
function msgDueList_(b) {   // «آمادهٔ ارسال»: حالت دستی، موعد رسیده، هنوز نرفته
  var c = msgCtx_(), td = c.today, from = addDays_(td, -7), items = [];
  msgTypes_(false).forEach(function (t) { msgCands_(t, c, {}).forEach(function (cd) {
    if (cd.sendDate > td || cd.sendDate < from || c.done[cd.kind] || msgMode_(t, c, cd) !== 'manual' || !smsPhone_(cd.phone)) return;
    items.push({ type: t.id, typeName: t.name, ref: cd.ref, pkey: cd.pkey, name: cd.name, phone: cd.phone, fno: cd.fno, eventDate: cd.eventDate, sendDate: cd.sendDate, text: msgRender_(t, cd).text });
  }); });
  items.sort(function (x, y) { return x.sendDate < y.sendDate ? -1 : 1; });
  return { ok: true, items: items.slice(0, 300) };
}
function msgSend_(b) {
  var t = msgTypes_(true).filter(function (x) { return x.id === String(b.type || ''); })[0]; if (!t) return { ok: false, err: 'bad' };
  var c = msgCtx_(), cds = msgCands_(t, c, { ref: String(b.ref || '') }); if (!cds.length) return { ok: false, err: 'notfound' };
  cds.sort(function (x, y) { return x.eventDate < y.eventDate ? 1 : -1; }); var cd = cds[0];
  if (msgMode_(t, c, cd) === 'off') return { ok: false, err: 'off' }; if (!smsPhone_(cd.phone)) return { ok: false, err: 'bad_phone' };
  if (c.done[cd.kind] && !b.force) return { ok: false, err: 'done' };
  var res = msgDo_(t, cd); audit_('sms', cd.pkey || cd.ref, t.id + (res.ok ? ' ✓' : ' ✗')); return res.ok ? { ok: true } : res;
}
function msgFree_(b) {   // پیام دلخواه (اگر پنل پیامک متن آزاد را اجازه بدهد)
  var pk = String(b.pkey || ''), text = clip_(b.text, 300).trim(); if (!/^PT-[A-Z0-9]{5,10}$/.test(pk) || text.length < 3) return { ok: false, err: 'bad' };
  var c = msgCtx_(), li = c.latest[pk]; if (!li) return { ok: false, err: 'notfound' }; if (((c.meta[pk] || {}).msg || {}).all === 'off') return { ok: false, err: 'off' }; if (!smsPhone_(li.phone)) return { ok: false, err: 'bad_phone' };
  SMS_CTX_ = { pkey: pk }; var res; try { res = sendSms_(li.phone, text, 'free:' + pk + ':' + Date.now(), { name: li.name, text: text }, ''); } finally { SMS_CTX_ = null; }
  audit_('sms', pk, 'free ' + (res.ok ? '✓' : '✗')); return res.ok ? { ok: true } : res;
}
function msgFile_(b) {
  var pk = String(b.pkey || ''); if (!/^PT-[A-Z0-9]{5,10}$/.test(pk)) return { ok: false, err: 'bad' };
  var c = msgCtx_(), pm = (c.meta[pk] || {}).msg || {}, td = c.today, sms = readAll_(hsheet_('SMS', SMS_COLS), SMS_COLS).filter(function (r) { return r.pkey === pk; });
  var pre = { reg: 'patient:', ap: 'apr:', res: 'result:' };
  var types = msgTypes_(true).map(function (t) {
    var fo = pm.types && MSG_MODES.indexOf(pm.types[t.id]) > -1 ? pm.types[t.id] : '', pref = pre[t.id] || 'm:' + t.id + ':';
    var cds = msgCands_(t, c, { pkey: pk }).filter(function (cd) { return !c.done[cd.kind] && cd.sendDate >= addDays_(td, -7); }).sort(function (x, y) { return x.sendDate < y.sendDate ? -1 : 1; }), nx = cds[0];
    var last = sms.filter(function (r) { return String(r.kind).indexOf(pref) === 0; }).sort(function (x, y) { return x.time < y.time ? 1 : -1; })[0];
    return { id: t.id, name: t.name, src: t.src, on: t.on !== false, def: t.mode, file: fo, mode: msgMode_(t, c, { pkey: pk, extra: {} }), next: nx ? { ref: nx.ref, eventDate: nx.eventDate, sendDate: nx.sendDate } : null, last: last ? { time: last.time, ok: /^(✅|2)/.test(last.status), text: last.text } : null };
  });
  return { ok: true, pkey: pk, all: pm.all === 'off' ? 'off' : 'on', types: types, canCfg: can_('msg_cfg') };
}
function msgFileSet_(b) {
  var pk = String(b.pkey || ''); if (!/^PT-[A-Z0-9]{5,10}$/.test(pk)) return { ok: false, err: 'bad' };
  var cur = metaOne_('pt', pk).msg || {}, types = {}, ids = {}; msgTypes_(true).forEach(function (t) { ids[t.id] = 1; });
  Object.keys(cur.types || {}).forEach(function (k) { types[k] = cur.types[k]; });
  Object.keys(b.types || {}).forEach(function (k) { if (!ids[k]) return; var m = b.types[k]; if (MSG_MODES.indexOf(m) > -1) types[k] = m; else delete types[k]; });
  var nm = { types: types }; if ((b.all !== undefined ? b.all : cur.all) === 'off') nm.all = 'off';
  metaPut_('pt', pk, { msg: nm }); audit_('msgfile', pk, JSON.stringify(nm).slice(0, 200)); return msgFile_({ pkey: pk });
}
function msgCfgGet_() { return { ok: true, types: msgTypes_(true), sources: MSG_SRC, modes: MSG_MODES, canCfg: can_('msg_cfg') }; }
function msgCfgSet_(b) {
  var list = Array.isArray(b.types) ? b.types.slice(0, 60) : null; if (!list) return { ok: false, err: 'bad' };
  var clean = []; list.forEach(function (o) {
    var id = String((o && o.id) || ''), bi = MSG_BUILTIN.filter(function (x) { return x.id === id; })[0]; if (!/^[a-z0-9_]{2,16}$/.test(id) || (!bi && !MSG_SRC[o.src])) return;
    clean.push({ id: id, name: clip_(o.name, 40), src: bi ? bi.src : o.src, rt: ['', 'vax', 'par', 'other'].indexOf(o.rt) > -1 ? o.rt : '', offset: msgOff_(o.offset), mode: MSG_MODES.indexOf(o.mode) > -1 ? o.mode : 'manual', text: clip_(o.text, 400), tplCode: clip_(o.tplCode, 40), on: o.on !== false });
  });
  cfgPut_('msg_types', clean); audit_('msgcfg', 'types', clean.map(function (t) { return t.id + ':' + t.mode + (t.on ? '' : ':off'); }).join(' ')); return msgCfgGet_();
}
// ---- شناسنامه از پروندهٔ همان پت می‌خواند ----
function linkedCodes_() { var m = {}; readAll_(hsheet_('Patients', PT_COLS), PT_COLS).forEach(function (r) { if (r.code && r.deleted !== '1') m[r.code] = r.pkey; }); return m; }
function recsOut_(code) {
  var base = recsOf_(code).map(recOut_), pks = {}; readAll_(hsheet_('Patients', PT_COLS), PT_COLS).forEach(function (r) { if (r.code === code && r.deleted !== '1') pks[r.pkey] = 1; });
  if (!Object.keys(pks).length) return base;
  var done = {}; readAll_(hsheet_('Repeats', REP_COLS), REP_COLS).forEach(function (r) { if (r.deleted !== '1' && r.status === 'done') done[r.invoice + '|' + r.service] = 1; });
  readAll_(hsheet_('Invoices', INV_COLS), INV_COLS).forEach(function (inv) {
    if (!pks[inv.pkey] || inv.status === 'void') return; var items = []; try { items = JSON.parse(inv.items || '[]'); } catch (e) {}
    items.forEach(function (x, i) { var rt = x.rt || (x.rep ? svRepEff_(x.name, '') : ''); if (rt !== 'vax' && rt !== 'par') return;
      base.push({ id: 'F' + String(inv.id).replace(/[^A-Za-z0-9]/g, '') + i, type: rt === 'vax' ? 'واکسن' : (/خارج|کک|کنه/.test(x.name) ? 'ضدانگل خارجی (کک و کنه)' : 'ضدانگل داخلی'), date: inv.date, name: x.name, brand: '', serial: '', place: '', extra: '', freq: '', how: '', dur: '', end: '', weight: 0, next: x.rep || '', closed: !!done[inv.id + '|' + x.name], dr: true, src: 'file' }); });
  });
  return base;
}

// نقش از روی توکن: 'dr' (دکتر) | 'sec' (منشی) | ''
function roleOf_(t) {
  var mu = /^(\d{10,16})\.([0-9a-f]{24})u(\d{1,10})$/.exec(String(t || ''));
  if (mu) { if (Number(mu[1]) <= Date.now() || sig16_('usr|' + mu[1] + '|' + mu[3]) !== mu[2]) return ''; var cx = userCtx_(mu[3]); CUR_CTX_ = cx; return cx ? cx.base : ''; }
  var m = /^(\d{10,16})\.([0-9a-f]{24})([sm]?)(\d{0,2})$/.exec(String(t || '')); if (!m || Number(m[1]) <= Date.now()) return '';
  if (m[3] === 's') {
    if (m[4] === '') return sig16_('sec|' + m[1]) === m[2] ? 'sec' : '';
    if (m[4].length !== 2 || sig16_('sec|' + m[1] + '|' + m[4]) !== m[2]) return '';
    return secUsers_().some(function (u) { return u.id === m[4]; }) ? 'sec' : '';   // منشی حذف‌شده از SEC_USERS دیگر وارد نیست
  }
  if (m[4] !== '') return '';
  if (m[3] === 'm') return sig16_('mgr|' + m[1]) === m[2] ? 'mgr' : '';
  return sig16_('dr|' + m[1]) === m[2] ? 'dr' : '';
}
// کارهایی که منشی اجازه دارد (فقط نوبت، بیماران و امروز؛ نه شناسنامه و واگذاری)
// مدیر: همه‌چیز را می‌بیند (حتی یادداشت پزشکی)؛ تعرفه و باطل کردن فاکتور مجاز؛ ثبت/تغییر پرونده، نوبت و صف نه
var MGR_NO = { savePet: 1, saveRec: 1, delRec: 1, rotate: 1, deletePet: 1, useCode: 1, patSave: 1, patDel: 1, patPatient: 1, patSms: 1, petRemind: 1, petReqSet: 1, adoptSet: 1, apSave: 1, apSet: 1, apRemind: 1, qAdd: 1, qSet: 1, invSave: 1, invPay: 1, invDisc: 1, touch: 1 };
var SEC_OK = { todayBundle: 1, svcList: 1, invList: 1, invPay: 1, invDisc: 1, qList: 1, qAdd: 1, qSet: 1, lookup: 1, apRemind: 1, patList: 1, patSave: 1, patPatient: 1, patSms: 1, touch: 1, todayList: 1, apList: 1, apSave: 1, apSet: 1 };
function ownerOk_(code, key) {
  var pet = findPet_(code); return pet && !pet.deleted && key && pet.key === String(key) ? pet : null;
}
function findPet_(code) {
  code = String(code || '').toUpperCase().trim();
  var all = readAll_(hsheet_('Pets', PET_COLS), PET_COLS);
  for (var i = 0; i < all.length; i++) if (all[i].code === code) return all[i];
  return null;
}
function petOut_(p, withKey) {
  var plan = []; try { plan = JSON.parse(p.plan || '[]'); } catch (e) {}
  var o = { code: p.code, name: p.name, en: p.en, owner: p.owner, guardian: p.guardian, sex: p.sex || '', neut: p.neut || '', species: p.species, breed: p.breed, breedEn: p.breedEn, birth: p.birth, plan: plan, consent: p.consent === '1', updated: p.updated, auth: authCode_(p.code), created: String(p.created || '').slice(0, 10) };
  if (withKey) { o.key = p.key; o.phone = p.phone || ''; o.smsok = p.smsok === '1'; }   // تلفن فقط برای دکتر (withKey) برگردانده می‌شود، هرگز برای صاحب لینک
  return o;
}
function recOut_(r) {
  return { id: r.id, type: r.type, date: r.date, name: r.name, brand: r.brand, serial: r.serial, place: r.place, extra: r.extra, freq: r.freq, how: r.how, dur: r.dur, end: r.end, weight: Number(r.weight) || 0, next: r.next, closed: r.closed === '1', dr: r.dr === '1', src: r.src === 'old' ? 'old' : '' };
}
function recsOf_(code) {
  return readAll_(hsheet_('Records', REC_COLS), REC_COLS).filter(function (r) { return r.code === code && r.deleted !== '1'; });
}
function cleanRec_(b, code, dr) {
  var type = String(b.type || '');
  if (H.allTypes.indexOf(type) < 0) return null;
  var d = date_(b.date); if (!d) return null;
  var w = Number(b.weight) || 0; if (!(w >= 0 && w < 200)) w = 0;
  return { id: /^[A-Za-z0-9]{6,30}$/.test(b.id || '') ? b.id : rnd_(12), code: code, type: type, date: d,
    name: clip_(b.name, 90), brand: clip_(b.brand, 60), serial: clip_(b.serial, 60), place: clip_(b.place, 90), extra: clip_(b.extra, 90),
    freq: clip_(b.freq, 40), how: clip_(b.how, 40), dur: clip_(b.dur, 20), end: date_(b.end), weight: w || '', next: date_(b.next), closed: b.closed ? '1' : '', dr: dr ? '1' : '', src: dr && b.src === 'old' ? 'old' : '' };
}

// ---- کش خواندن‌ها (۲۵ ثانیه) با ابطال خودکار هر بار که چیزی نوشته می‌شود ----
var CACHEABLE_ = { svcList: 1, invList: 1, qList: 1, patList: 1, todayList: 1, apList: 1, todayBundle: 1 };
var NOBUMP_ = { metaGet: 1, dataQuery: 1, tblList: 1, auditList: 1, msgFile: 1, msgDueList: 1, msgCfgGet: 1, drugPick: 1, refShare: 1, refSms: 1, fileList: 1, fileGet: 1, cfgGet: 1, stkReport: 1, stkList: 1, stkGet: 1, buyList: 1, alertCfg: 1, alertTest: 1, tplList: 1, refSvc: 1, refList: 1, refTargets: 1, deptList: 1, me: 1, userNames: 1, secNames: 1, userList: 1, search: 1, get: 1, repList: 1, lookup: 1, secUsers: 1, adoptAdmin: 1, petReqList: 1, touch: 1, verifyCode: 1, verifyPet: 1 };
function health_(b) {
  var a = String(b.a || ''), cache = null, key = ''; CUR_CTX_ = null; var role = (a === 'drLogin' || a === 'userNames' || a === 'secNames') ? '' : roleOf_(b.t);
  CUR_USER_ = role ? userOf_(b.t) : '';
  if (role) { try { cache = CacheService.getScriptCache(); if (CUR_USER_) cache.put('seen_' + hashId_(CUR_USER_), String(Date.now()), 21600); } catch (e0) { cache = null; } }
  if (cache && CACHEABLE_[a] && authOk_(a, role)) {
    try { key = 'c|' + (cache.get('ver') || '0') + '|' + a + '|' + role + '|' + (CUR_CTX_ ? 'u' + CUR_CTX_.id : '') + '|' + String(b.pkey || '') + '|' + String(b.from || ''); var hit = cache.get(key); if (hit) return JSON.parse(hit); } catch (e1) { key = ''; }
  }
  var out = healthRaw_(b);
  try {
    if (cache && out && out.ok) {
      if (key) { var js = JSON.stringify(out); if (js.length < 90000) cache.put(key, js, 25); }
      else if (!CACHEABLE_[a] && !NOBUMP_[a]) cache.put('ver', String(Date.now()), 21600);
    }
  } catch (e2) {}
  return out;
}
function secUsersOut_() {
  var cache = CacheService.getScriptCache(), now = Date.now();
  var names = userNames_({ kind: 'sec' }).names, dn = userNames_({ kind: 'dr' }).names.filter(function (n) { return names.indexOf(n) < 0; });
  return { ok: true, items: names.concat(dn).map(function (n) { var t = Number(cache.get('seen_' + hashId_(n)) || 0); return { name: n, ago: t ? Math.max(0, Math.round((now - t) / 1000)) : -1 }; }) };
}
function todayBundle_(b, role) {
  var out = { ok: true, tl: todayList_(), ap: apList_(), q: qList_(), inv: invList_({}) };
  if (can_('patients')) { out.pt = patList_(); if (!can_('clinical')) out.pt.items.forEach(function (x) { x.note = ''; }); }
  return out;
}
function healthRaw_(b) {
  var a = String(b.a || ''); OPEN_MAP_ = null;
  if (a === 'drLogin') return drLogin_(b);
  if (a === 'secNames') return userNames_({ kind: 'sec' });
  if (a === 'userNames') return userNames_(b);
  // ---- صاحب پت (با کد و کلید لینک) ----
  if (a === 'getOwner') {
    var p = ownerOk_(b.code, b.key); if (!p) return { ok: false, err: 'auth' };
    return { ok: true, pet: petOut_(p, false), recs: recsOut_(p.code) };
  }
  if (a === 'ownerAddRec' || a === 'ownerDelRec') return ownerWrite_(a, b);
  // ---- واگذاری پت: ثبت درخواست و فهرست منتشرشده‌ها برای همه ----
  if (a === 'adoptSubmit') return adoptSubmit_(b);
  if (a === 'adoptList') return adoptList_();
  if (a === 'resultPublic') return resultPublic_(b);
  if (a === 'filePublic') return filePublic_(b);
  if (a === 'cfgPublic') return { ok: true, cfg: cfgPub_() };
  if (a === 'petReqSubmit') return petReqSubmit_(b);
  if (a === 'verifyPublic') return verifyPublic_(b);
  // ---- دکتر ----
  CUR_CTX_ = null; var role0 = roleOf_(b.t); if (!authOk_(a, role0)) return { ok: false, err: 'auth' };
  b.role = role0; CUR_ROLE_ = role0;
  if (!can_('clinical') && a === 'patSave' && b.v) { b.v.note = ''; b.v.follow = ''; }   // منشی یادداشت درمان و پیگیری ثبت نمی‌کند
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    if (!can_('clinical') && a === 'patList') { var pl = patList_(); pl.items.forEach(function (x) { x.note = ''; }); return pl; }
    if (a === 'search') return search_(b);
    if (a === 'get') { var q = findPet_(b.code); if (!q || q.deleted) return { ok: false, err: 'notfound' }; return { ok: true, pet: petOut_(q, true), recs: recsOut_(q.code) }; }
    if (a === 'savePet') return savePet_(b);
    if (a === 'saveRec') return saveRec_(b);
    if (a === 'delRec') return delRec_(b, true);
    if (a === 'rotate') return rotate_(b);
    if (a === 'deletePet') return deletePet_(b);
    if (a === 'verifyCode') return verifyCode_(b, false);
    if (a === 'useCode') return verifyCode_(b, true);
    if (a === 'verifyPet') return verifyPet_(b);
    if (a === 'adoptAdmin') return adoptAdmin_();
    if (a === 'adoptSet') return adoptSet_(b);
    if (a === 'petReqList') return petReqList_();
    if (a === 'petReqSet') return petReqSet_(b);
    if (a === 'patList') return patList_();
    if (a === 'patSave') return patSave_(b);
    if (a === 'patDel') return patDel_(b);
    if (a === 'patPatient') return patPatient_(b);
    if (a === 'patSms') return patSms_(b);
    if (a === 'petRemind') return petRemind_(b);
    if (a === 'touch') return touch_(b);
    if (a === 'todayList') return todayList_();
    if (a === 'apList') return apList_();
    if (a === 'apSave') return apSave_(b);
    if (a === 'apSet') return apSet_(b);
    if (a === 'apRemind') return apRemind_(b);
    if (a === 'lookup') return lookup_(b);
    if (a === 'svcList') return svcList_();
    if (a === 'svcSave') return svcSave_(b);
    if (a === 'invSave') return invSave_(b);
    if (a === 'invList') return invList_(b);
    if (a === 'payList') return payList_(b);
    if (a === 'workList') return workList_(b);
    if (a === 'docList') return docList_(b);
    if (a === 'expList') return expList_(b);
    if (a === 'invPay') return invPay_(b);
    if (a === 'invDisc') return invDisc_(b);
    if (a === 'invVoid') return invVoid_(b);
    if (a === 'repList') return repList_(b);
    if (a === 'qList') return qList_();
    if (a === 'todayBundle') return todayBundle_(b, role0);
    if (a === 'secUsers') return secUsersOut_();
    if (a === 'me') return meOut_();
    if (a === 'pwChange') return pwChange_(b);
    if (a === 'userList') return userListOut_();
    if (a === 'userSave') return userSave_(b);
    if (a === 'roleSave') return roleSave_(b);
    if (a === 'deptSave') return deptSave_(b);
    if (a === 'deptList') return { ok: true, depts: deptsAll_().filter(function (d) { return d.active !== '0'; }).map(function (d) { var o = {}; for (var k in d) o[k] = d[k]; o.linkOn = deptLinkOn_(d); return o; }) };
    if (a === 'refTargets') return refTargets_();
    if (a === 'refSvc') return { ok: true, items: readAll_(svSheet_(), SV_COLS).filter(function (r) { return r.name && r.active !== '0'; }).map(function (r) { return { name: r.name, price: num_(r.price), grp: r.grp || '', repEff: svRepEff_(r.name, r.rep), repDays: num_(r.repDays) }; }) };
    if (a === 'refSave') return refSave_(b);
    if (a === 'refList') return refList_(b);
    if (a === 'refDone') return refDone_(b);
    if (a === 'refResult') return refResult_(b);
    if (a === 'tplList') return tplList_(b);
    if (a === 'tplSave') return tplSave_(b);
    if (a === 'stkList') return stkList_();
    if (a === 'stkGet') return stkGet_(b);
    if (a === 'itemSave') return itemSave_(b);
    if (a === 'stkUse') return stkUse_(b);
    if (a === 'stkAdj') return stkAdj_(b);
    if (a === 'buySave') return buySave_(b);
    if (a === 'buyList') return buyList_();
    if (a === 'buySet') return buySet_(b);
    if (a === 'eqLogSave') return eqLogSave_(b);
    if (a === 'alertCfg') return alertCfg_(b);
    if (a === 'alertTest') return alertTest_();
    if (a === 'svcStock') return svcStock_(b);
    if (a === 'drugPick') return drugPick_(b);
    if (a === 'refShare') return refShare_(b);
    if (a === 'refSeen') return refSeen_(b);
    if (a === 'refSms') return refSms_(b);
    if (a === 'fileUp') return fileUp_(b);
    if (a === 'fileList') return fileList_(b);
    if (a === 'fileGet') return fileGet_(b);
    if (a === 'fileDel') return fileDel_(b);
    if (a === 'cfgGet') return { ok: true, cfg: cfgAll_() };
    if (a === 'cfgSet') return cfgSet_(b);
    if (a === 'stkReport') return stkReport_(b);
    if (a === 'buyMeta') return buyMeta_(b);
    if (a === 'msgCfgGet') return msgCfgGet_();
    if (a === 'msgCfgSet') return msgCfgSet_(b);
    if (a === 'msgFile') return msgFile_(b);
    if (a === 'msgFileSet') return msgFileSet_(b);
    if (a === 'msgDueList') return msgDueList_(b);
    if (a === 'msgSend') return msgSend_(b);
    if (a === 'msgFree') return msgFree_(b);
    if (a === 'metaGet') return metaGet_(b);
    if (a === 'metaSet') return metaSet_(b);
    if (a === 'auditList') return auditList_(b);
    if (a === 'dataQuery') return dataQuery_(b);
    if (a === 'tblList') return tblList_(b);
    if (a === 'tblSave') return tblSave_(b);
    if (a === 'tblDel') return tblDel_(b);
    if (a === 'refSet') return refSet_(b);
    if (a === 'qAdd') return qAdd_(b, role0);
    if (a === 'qSet') return qSet_(b);
  } finally { lock.releaseLock(); }
  return { ok: false, err: 'bad' };
}

function drLogin_(b) {
  var cache = CacheService.getScriptCache(), lkKey = String(b.user || '').trim() ? 'drf_' + hashId_(norm_(String(b.user).trim())) : 'drfails', fails = Number(cache.get(lkKey) || 0);
  if (fails >= H.maxFails) return { ok: false, err: 'locked' };
  var pass = prop_('DR_PASS'), sp = prop_('SEC_PASS'), mp = prop_('MGR_PASS'), given = String(b.pass || ''), role = '', uid = '', uname = '', want = String(b.user || '').trim();
  var login = null;
  if (want) {   // ورود با نام و رمز شخصی
    var all = usersAll_(), ur = all.u.filter(function (u) { return norm_(u.name) === norm_(want) && u.active !== '0'; })[0];
    if (ur && pwCheck_(ur.id, given)) { var cx0 = userCtx_(ur.id); if (cx0) { login = { ctx: cx0 }; role = cx0.base; uname = cx0.name; } }
    if (!role) { var us = secUsers_().filter(function (u) { return u.name === want; })[0]; if (us && given === us.pass) { role = 'sec'; uid = us.id; uname = us.name; } }
  } else if (pass && given === pass) role = 'dr'; else if (sp && given === sp) role = 'sec'; else if (mp && given === mp) role = 'mgr';   // MGR_PASS: حساب مدیر (اختیاری)
  if (!role) { cache.put(lkKey, String(fails + 1), 600); return { ok: false, err: 'auth' }; }
  cache.remove(lkKey);
  try { writeRow_(hsheet_('Activity', ACT_COLS), ACT_COLS, { day: today_(), time: Utilities.formatDate(new Date(), CFG.tz, 'HH:mm'), kind: 'login', ref: uname || role, name: uname || role }, 0); } catch (e) {}
  if (login) return { ok: true, role: role, user: uname, roleName: login.ctx.roleName, perms: Object.keys(login.ctx.perms), must: login.ctx.must, t: mkUserToken_(b.rem ? 30 : 0, login.ctx.id) };
  return { ok: true, role: role, user: uname, roleName: role === 'dr' ? 'دکتر' : role === 'sec' ? 'منشی' : 'مدیر', perms: legacyPerms_(role), must: false, t: mkToken_(b.rem ? 30 : 0, role, uid) };   // «مرا به خاطر بسپار» = ۳۰ روز
}

function search_(b) {
  var qq = norm_(b.q), pets = readAll_(hsheet_('Pets', PET_COLS), PET_COLS).filter(function (p) { return p.deleted !== '1'; });
  if (qq) pets = pets.filter(function (p) { return norm_([p.code, p.name, p.en, p.owner, p.guardian, p.phone].join(' ')).indexOf(qq) > -1; });
  pets.sort(function (x, y) { return x.updated < y.updated ? 1 : -1; });
  return { ok: true, pets: pets.slice(0, 30).map(function (p) { return { code: p.code, name: p.name, en: p.en, owner: p.owner || p.guardian, phone: p.phone || '', species: p.species, birth: p.birth, updated: p.updated }; }) };
}

function newCode_(all) {
  for (var n = 0; n < 50; n++) {
    var c = H.prefix + String(Math.floor(1000 + Math.random() * (n < 30 ? 9000 : 90000)));
    if (!all.some(function (p) { return p.code === c; })) return c;
  }
  return H.prefix + rnd_(6).toUpperCase();
}

function savePet_(b) {
  var sh = hsheet_('Pets', PET_COLS), all = readAll_(sh, PET_COLS), pin = b.pet || {};
  var name = clip_(pin.name, 30); if (!name) return { ok: false, err: 'bad' };
  var species = ['سگ', 'گربه', 'پرنده', 'دیگر'].indexOf(pin.species) > -1 ? pin.species : 'دیگر';
  var plan = []; (Array.isArray(pin.plan) ? pin.plan : []).slice(0, 60).forEach(function (x) { if (x && H.allTypes.indexOf(x.type) > -1 && date_(x.date)) plan.push({ id: /^[A-Za-z0-9]{3,30}$/.test(x.id || '') ? x.id : rnd_(8), type: x.type, date: x.date, label: clip_(x.label, 90), done: !!x.done }); });
  var cur = null, i; if (pin.code) for (i = 0; i < all.length; i++) if (all[i].code === String(pin.code).toUpperCase() && all[i].deleted !== '1') cur = all[i];
  var o = cur || { code: newCode_(all), key: rnd_(14), created: nowIso_(), deleted: '' };
  o.name = name; o.en = clip_(pin.en, 30); o.owner = clip_(pin.owner, 40); o.guardian = clip_(pin.guardian, 40); o.species = species;
  if (pin.phone !== undefined) o.phone = String(pin.phone || '').replace(/[^0-9+]/g, '').slice(0, 16);
  if (pin.smsok !== undefined) o.smsok = pin.smsok ? '1' : '';   // رضایت سرپرست برای پیامک یادآوری
  o.sex = ['نر', 'ماده'].indexOf(pin.sex) > -1 ? pin.sex : ''; o.neut = ['عقیم‌شده', 'عقیم‌نشده'].indexOf(pin.neut) > -1 ? pin.neut : '';
  o.breed = clip_(pin.breed, 40); o.breedEn = clip_(pin.breedEn, 40); o.birth = date_(pin.birth); o.plan = JSON.stringify(plan);
  o.consent = pin.consent ? '1' : (cur ? cur.consent : ''); o.updated = nowIso_(); o.auth = authCode_(o.code);
  writeRow_(sh, PET_COLS, o, cur ? cur._row : 0);
  return { ok: true, pet: petOut_(o, true) };
}

function saveRec_(b) {
  var pet = findPet_(b.code); if (!pet || pet.deleted === '1') return { ok: false, err: 'notfound' };
  var r = cleanRec_(b.rec || {}, pet.code, true); if (!r) return { ok: false, err: 'bad' };
  if ((r.type === 'واکسن' || /^ضدانگل/.test(r.type)) && linkedCodes_()[pet.code]) return { ok: false, err: 'file_managed' };   // واکسن و ضدانگل فقط از صورتحساب پرونده
  var sh = hsheet_('Records', REC_COLS), all = readAll_(sh, REC_COLS), cur = null, i;
  for (i = 0; i < all.length; i++) if (all[i].id === r.id && all[i].code === pet.code) cur = all[i];
  r.created = cur ? cur.created : nowIso_(); r.updated = nowIso_(); r.deleted = '';
  writeRow_(sh, REC_COLS, r, cur ? cur._row : 0);
  if (r.type === 'عقیم‌سازی') pet.neut = 'عقیم‌شده';   // ثبت عقیم‌سازی، وضعیت را خودکار «عقیم‌شده» می‌کند
  touchPet_(pet);
  return { ok: true, rec: recOut_(r), pet: petOut_(pet, true) };
}

function ownerWrite_(a, b) {
  var pet = ownerOk_(b.code, b.key); if (!pet) return { ok: false, err: 'auth' };
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    if (a === 'ownerDelRec') return delRec_({ code: pet.code, id: b.id }, false);
    var type = String((b.rec || {}).type || '');
    if (H.ownerTypes.indexOf(type) < 0) return { ok: false, err: 'forbidden' };
    var r = cleanRec_(b.rec, pet.code, false); if (!r) return { ok: false, err: 'bad' };
    var sh = hsheet_('Records', REC_COLS), all = readAll_(sh, REC_COLS), cur = null, i;
    for (i = 0; i < all.length; i++) if (all[i].id === r.id && all[i].code === pet.code) cur = all[i];
    if (cur && cur.dr === '1') return { ok: false, err: 'forbidden' };
    r.created = cur ? cur.created : nowIso_(); r.updated = nowIso_(); r.deleted = '';
    writeRow_(sh, REC_COLS, r, cur ? cur._row : 0);
    touchPet_(pet);
    return { ok: true, rec: recOut_(r) };
  } finally { lock.releaseLock(); }
}

function delRec_(b, asDr) {
  var sh = hsheet_('Records', REC_COLS), all = readAll_(sh, REC_COLS), i;
  for (i = 0; i < all.length; i++) {
    var r = all[i]; if (r.id !== String(b.id) || r.code !== String(b.code).toUpperCase()) continue;
    if (!asDr && r.dr === '1') return { ok: false, err: 'forbidden' };
    r.deleted = '1'; r.updated = nowIso_(); writeRow_(sh, REC_COLS, r, r._row); return { ok: true };
  }
  return { ok: false, err: 'notfound' };
}

function touchPet_(pet) { var sh = hsheet_('Pets', PET_COLS); pet.updated = nowIso_(); writeRow_(sh, PET_COLS, pet, pet._row); }
function rotate_(b) { var p = findPet_(b.code); if (!p || p.deleted === '1') return { ok: false, err: 'notfound' }; p.key = rnd_(14); p.updated = nowIso_(); writeRow_(hsheet_('Pets', PET_COLS), PET_COLS, p, p._row); return { ok: true, pet: petOut_(p, true) }; }
function deletePet_(b) { var p = findPet_(b.code); if (!p) return { ok: false, err: 'notfound' }; p.deleted = '1'; p.updated = nowIso_(); writeRow_(hsheet_('Pets', PET_COLS), PET_COLS, p, p._row); return { ok: true }; }

// ---- بررسی و ثبت «استفاده شد» برای کد جایزهٔ چرخ (از صفحهٔ دکتر) ----
function lookupCode_(code) {
  code = String(code || '').trim().toUpperCase();
  var m = /^DM-(\d{4})-([0-9A-F]{4})$/.exec(code); if (!m) return { status: 'bad' };
  var sh = sheet_(), data = sh.getDataRange().getValues(), i;
  for (i = 1; i < data.length; i++) {
    if (String(data[i][COL.code]).toUpperCase() !== code) continue;
    var prize = data[i][COL.prize], exp = Number(data[i][COL.exp]);
    if (sig_(m[1], prize, exp) !== m[2]) return { status: 'fake' };
    var o = { label: LABELS[prize] || prize, exp: exp, row: i + 1, sh: sh };
    if (data[i][COL.used]) { o.status = 'used'; o.usedAt = data[i][COL.usedAt] ? Utilities.formatDate(new Date(data[i][COL.usedAt]), CFG.tz, 'yyyy/MM/dd HH:mm') : ''; }
    else if (exp < Date.now()) o.status = 'expired';
    else o.status = 'valid';
    return o;
  }
  return { status: 'notfound' };
}
function verifyCode_(b, use) {
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    var r = lookupCode_(b.code), out = { ok: true, status: r.status, label: r.label || '', exp: r.exp || 0, usedAt: r.usedAt || '' };
    if (use) {
      if (r.status !== 'valid') return { ok: false, err: 'notvalid', status: r.status };
      r.sh.getRange(r.row, COL.used + 1, 1, 2).setValues([[true, new Date()]]);
      out.status = 'usedNow';
    }
    return out;
  } finally { lock.releaseLock(); }
}

function doPost(e) {
  var b = {};
  try { b = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) { return json_({ ok: false, err: 'bad' }); }
  try { return json_(health_(b)); } catch (err) { return json_({ ok: false, err: 'server', msg: String(err).slice(0, 120) }); }
}
function doGet(e) {
  var p = (e && e.parameter) || {};
  // روش جایگزین برای مرورگرهای قدیمی (آیپد iOS 12): همان درخواست‌ها با GET و پاسخ به شکل callback(...)
  if (p.cb && /^[A-Za-z_$][\w$]{0,40}$/.test(p.cb) && p.d) {
    var out; try { out = health_(JSON.parse(p.d)); } catch (err) { out = { ok: false, err: 'server', msg: String(err).slice(0, 120) }; }
    return ContentService.createTextOutput(p.cb + '(' + JSON.stringify(out) + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  if (p.action === 'spin') return json_(spin_(p));
  if (p.action === 'verify') return verifyPage_(p);
  return json_({ ok: true, service: 'sheet-server', wheel: true, health: true, version: 'v46-com' });
}

// ======================= چرخ هدیه =======================
function spin_(p) {
  var dev = String(p.dev || '').replace(/[^A-Za-z0-9\-]/g, '').slice(0, 40);
  if (!dev) return { ok: false, reason: 'bad' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = sheet_(), rows = sh.getDataRange().getValues().slice(1);
    var now = new Date(), today = day_(now), mon = month_(now);
    var mine = [], spinsToday = 0, freeThisMonth = 0;
    rows.forEach(function (r) {
      var t = new Date(r[COL.time]);
      if (day_(t) === today) spinsToday++;
      if (month_(t) === mon && r[COL.prize] === 'free') freeThisMonth++;
      if (String(r[COL.dev]) === dev && day_(t) === today) mine.push(r);
    });
    if (spinsToday >= CFG.maxSpinsPerDay) return { ok: false, reason: 'busy' };
    var real = mine.filter(function (r) { return r[COL.prize] !== 'retry'; });
    if (real.length) {
      var last = real[real.length - 1];
      return { ok: false, reason: 'done', id: last[COL.prize], code: last[COL.code], exp: Number(last[COL.exp]) };
    }
    if (mine.length >= 2) return { ok: false, reason: 'done' };
    var second = mine.length === 1;
    var id = pickPrize_(second, CFG.maxFreePerMonth - freeThisMonth);
    var exp = now.getTime() + CFG.validDays * 86400000;
    var digits = String(Math.floor(1000 + Math.random() * 9000));
    var code = id === 'retry' ? '' : 'DM-' + digits + '-' + sig_(digits, id, exp);
    sh.appendRow([now, code, id, exp, dev, '', '']);
    return { ok: true, id: id, code: code, exp: exp };
  } finally { lock.releaseLock(); }
}

// صفحهٔ بررسی کد برای دکتر:  ...exec?action=verify&key=ADMIN_KEY&code=DM-1234-ABCD
// برای علامت‌گذاری «استفاده شد» همان آدرس را با &use=1 باز کنید.
function verifyPage_(p) {
  var html = function (title, body, color) {
    return HtmlService.createHtmlOutput('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<body style="font-family:Tahoma,sans-serif;direction:rtl;padding:24px;max-width:480px;margin:auto">' +
      '<h2 style="color:' + color + '">' + title + '</h2>' + body + '</body>');
  };
  if (!prop_('ADMIN_KEY') || p.key !== prop_('ADMIN_KEY')) return html('دسترسی ندارید', '<p>کلید نادرست است.</p>', '#b3261e');
  var code = String(p.code || '').trim().toUpperCase();
  var m = /^DM-(\d{4})-([0-9A-F]{4})$/.exec(code);
  if (!m) return html('کد نامعتبر', '<p>قالب کد درست نیست.</p>', '#b3261e');
  var sh = sheet_(), data = sh.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][COL.code]).toUpperCase() !== code) continue;
    var prize = data[i][COL.prize], exp = Number(data[i][COL.exp]);
    if (sig_(m[1], prize, exp) !== m[2]) return html('کد جعلی', '<p>امضای کد با سرور نمی‌خواند.</p>', '#b3261e');
    var expText = Utilities.formatDate(new Date(exp), CFG.tz, 'yyyy/MM/dd HH:mm');
    var base = '<p>جایزه: <b>' + LABELS[prize] + '</b></p><p>اعتبار تا: ' + expText + '</p>';
    if (data[i][COL.used]) return html('قبلاً استفاده شده', base + '<p>زمان استفاده: ' + data[i][COL.usedAt] + '</p>', '#b3261e');
    if (exp < Date.now()) return html('منقضی شده', base, '#b3261e');
    if (p.use === '1') {
      sh.getRange(i + 1, COL.used + 1, 1, 2).setValues([[true, new Date()]]);
      return html('ثبت شد: استفاده شد', base, '#1a8f63');
    }
    var link = ScriptApp.getService().getUrl() + '?action=verify&key=' + encodeURIComponent(p.key) + '&code=' + encodeURIComponent(code) + '&use=1';
    return html('کد معتبر است ✓', base + '<p><a href="' + link + '" style="display:inline-block;padding:12px 20px;background:#1a8f63;color:#fff;border-radius:10px;text-decoration:none">ثبت به‌عنوان استفاده‌شده</a></p>', '#1a8f63');
  }
  return html('کد پیدا نشد', '<p>این کد در شیت ثبت نشده است.</p>', '#b3261e');
}


// ======================= واگذاری پت =======================
var AD = { maxPerHour: 20, days: 60, statuses: ['pending', 'approved', 'done', 'rejected', 'deleted'] };
var AD_COLS = ['id', 'created', 'status', 'species', 'name', 'age', 'sex', 'neutered', 'vaccine', 'temper', 'reason', 'city', 'contact', 'photo', 'note', 'approved', 'updated'];
function faDigits_(s) { return String(s || '').replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; }).replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }); }
function adoptSubmit_(b) {
  if (b.hp) return { ok: true, id: 'AD-000000' };   // ربات‌ها (فیلد مخفی)
  var cache = CacheService.getScriptCache(), key = 'adn' + Utilities.formatDate(new Date(), CFG.tz, 'yyyyMMddHH'), n = Number(cache.get(key) || 0);
  if (n >= AD.maxPerHour) return { ok: false, err: 'busy' };
  var species = clip_(b.species, 12); if (['سگ', 'گربه', 'پرنده', 'دیگر'].indexOf(species) < 0) return { ok: false, err: 'bad' };
  var name = clip_(b.name, 40).trim(), contact = faDigits_(clip_(b.contact, 30)).replace(/[^0-9+]/g, '');
  if (!name || contact.replace(/\D/g, '').length < 10 || !b.consent) return { ok: false, err: 'bad' };
  var o = { id: 'AD-' + rnd_(6).toUpperCase(), created: nowIso_(), status: 'pending', species: species, name: name, age: clip_(b.age, 30), sex: ['نر', 'ماده', 'نامشخص'].indexOf(b.sex) > -1 ? b.sex : 'نامشخص',
    neutered: ['بله', 'خیر', 'نمی‌دانم'].indexOf(b.neutered) > -1 ? b.neutered : 'نمی‌دانم', vaccine: ['بله', 'خیر', 'نمی‌دانم'].indexOf(b.vaccine) > -1 ? b.vaccine : 'نمی‌دانم',
    temper: clip_(b.temper, 300), reason: clip_(b.reason, 300), city: clip_(b.city, 60), contact: contact, photo: '', note: '', approved: '', updated: nowIso_() };
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { writeRow_(hsheet_('Adoptions', AD_COLS), AD_COLS, o); } finally { lock.releaseLock(); }
  cache.put(key, String(n + 1), 3600);
  notify_('🏡 درخواست واگذاری پت', 'کد: ' + o.id + '\nنام: ' + o.name + ' (' + o.species + ')\nشهر: ' + (o.city || '—') + '\nتماس: ' + o.contact + '\n\nبرای بررسی: صفحهٔ دکتر ← تب «🏡 واگذاری»');
  return { ok: true, id: o.id };
}
function adoptPub_(r) { return { id: r.id, species: r.species, name: r.name, age: r.age, sex: r.sex, neutered: r.neutered, vaccine: r.vaccine, temper: r.temper, reason: r.reason, city: r.city, photo: r.photo, approved: r.approved }; }
function adoptList_() {
  var lim = Utilities.formatDate(new Date(Date.now() - AD.days * 86400000), CFG.tz, 'yyyy-MM-dd');
  var rows = readAll_(hsheet_('Adoptions', AD_COLS), AD_COLS).filter(function (r) { return r.status === 'approved' && r.approved >= lim; });
  rows.sort(function (x, y) { return x.approved < y.approved ? 1 : -1; });
  return { ok: true, pets: rows.slice(0, 60).map(adoptPub_) };
}
function adoptAdmin_() {
  var rows = readAll_(hsheet_('Adoptions', AD_COLS), AD_COLS).filter(function (r) { return r.status !== 'deleted'; });
  rows.sort(function (x, y) { return x.created < y.created ? 1 : -1; });
  return { ok: true, items: rows.slice(0, 200).map(function (r) { var o = adoptPub_(r); o.status = r.status; o.created = r.created; o.contact = r.contact; o.note = r.note; return o; }) };
}
function adoptSet_(b) {
  var sh = hsheet_('Adoptions', AD_COLS), rows = readAll_(sh, AD_COLS), r = null, i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) { r = rows[i]; break; }
  if (!r) return { ok: false, err: 'notfound' };
  if (b.status !== undefined) {
    if (AD.statuses.indexOf(b.status) < 0) return { ok: false, err: 'bad' };
    if (b.status === 'approved' && r.status !== 'approved') r.approved = day_(new Date());
    r.status = b.status;
  }
  if (b.photo !== undefined) {
    if (b.photo === '') r.photo = '';
    else if (/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(b.photo) && b.photo.length <= 45000) r.photo = b.photo;
    else return { ok: false, err: 'bad' };
  }
  if (b.note !== undefined) r.note = clip_(b.note, 300);
  r.updated = nowIso_(); writeRow_(sh, AD_COLS, r, r._row);
  return { ok: true };
}


// ======================= درخواست شناسنامه (از طرف صاحب پت) =======================
var PR = { maxPerHour: 30, statuses: ['new', 'done', 'rejected', 'deleted'] };
var PR_COLS = ['id', 'created', 'status', 'name', 'species', 'owner', 'contact', 'birth', 'note', 'code', 'updated'];
function petReqSubmit_(b) {
  if (b.hp) return { ok: true, id: 'RQ-000000' };
  var cache = CacheService.getScriptCache(), key = 'prn' + Utilities.formatDate(new Date(), CFG.tz, 'yyyyMMddHH'), n = Number(cache.get(key) || 0);
  if (n >= PR.maxPerHour) return { ok: false, err: 'busy' };
  var species = clip_(b.species, 12); if (['سگ', 'گربه', 'پرنده', 'دیگر'].indexOf(species) < 0) return { ok: false, err: 'bad' };
  var name = clip_(b.name, 40).trim(), owner = clip_(b.owner, 60).trim(), contact = faDigits_(clip_(b.contact, 30)).replace(/[^0-9+]/g, '');
  if (!name || !owner || contact.replace(/\D/g, '').length < 10) return { ok: false, err: 'bad' };
  var o = { id: 'RQ-' + rnd_(6).toUpperCase(), created: nowIso_(), status: 'new', name: name, species: species, owner: owner, contact: contact,
    birth: clip_(b.birth, 30), note: clip_(b.note, 200), code: '', updated: nowIso_() };
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try { writeRow_(hsheet_('PetReqs', PR_COLS), PR_COLS, o); } finally { lock.releaseLock(); }
  cache.put(key, String(n + 1), 3600);
  notify_('📝 درخواست شناسنامه', 'کد: ' + o.id + '\nپت: ' + o.name + ' (' + o.species + ')\nصاحب: ' + o.owner + '\nتماس: ' + o.contact + (o.note ? '\nتوضیح: ' + o.note : '') + '\n\nبرای صدور: صفحهٔ دکتر ← تب «📝 درخواست‌ها»');
  return { ok: true, id: o.id };
}
function petReqList_() {
  var rows = readAll_(hsheet_('PetReqs', PR_COLS), PR_COLS).filter(function (r) { return r.status !== 'deleted'; });
  rows.sort(function (x, y) { return x.created < y.created ? 1 : -1; });
  return { ok: true, items: rows.slice(0, 200).map(function (r) { return { id: r.id, created: r.created, status: r.status, name: r.name, species: r.species, owner: r.owner, contact: r.contact, birth: r.birth, note: r.note, code: r.code }; }) };
}
// ---- پیامک (ملی‌پیامک): تنظیمات در Script Properties — SMS_TOKEN، SMS_FROM، (اختیاری) SMS_URL و SMS_TEXT_NEW ----
function smsPhone_(v) {
  var d = String(v || '').replace(/[^0-9+]/g, '');
  if (/^\+989\d{9}$/.test(d)) d = '0' + d.slice(3); else if (/^989\d{9}$/.test(d)) d = '0' + d.slice(2); else if (/^9\d{9}$/.test(d)) d = '0' + d;
  return /^09\d{9}$/.test(d) ? d : '';
}
function sendSms_(to, text, kind, vars, tplCode) {
  function logFail_(st, why) { try { writeRow_(hsheet_('SMS', SMS_COLS), SMS_COLS, { time: nowIso_(), to: String(to || '').slice(0, 20), kind: kind || '', text: clip_(text, 300), status: '❌ ناموفق', response: why, raw: st, pkey: SMS_CTX_ ? SMS_CTX_.pkey : '' }, 0); } catch (e0) {} }
  var token = prop_('SMS_TOKEN'); if (!token) { logFail_('NO_TOKEN', 'SMS_TOKEN در Script Properties ثبت نشده است'); return { ok: false, err: 'sms_off' }; }
  var num = smsPhone_(to); if (!num) { logFail_('BAD_PHONE', 'شمارهٔ موبایل معتبر نیست (باید مثل 09123456789 باشد)'); return { ok: false, err: 'bad_phone' }; }
  var provider = String(prop_('SMS_PROVIDER') || 'ippanel').toLowerCase(), from = String(prop_('SMS_FROM') || '').replace(/\s/g, '');
  var status = '', body = '', ok = false, req;
  if (provider === 'smsir') {
    // sms.ir (API v1) — آدرس و فیلدها از حافظه و SDKهای عمومی؛ با نمونهٔ رسمی پنل تأیید شود
    var key = token.replace(/^(apikey|bearer)\s+/i, ''), tpl = tplCode || prop_('SMS_PATTERN_CODE'), mob = num.slice(1);
    if (tpl && vars) {
      var pv = prop_('SMS_PATTERN_VAR') || 'NAME', plist = [];
      Object.keys(vars).forEach(function (k) { plist.push({ name: (k === 'name' ? pv : String(k).toUpperCase()), value: String(vars[k]) }); });
      req = { url: 'https://api.sms.ir/v1/send/verify', opt: { method: 'post', contentType: 'application/json', headers: { 'X-API-KEY': key, Accept: 'application/json' }, muteHttpExceptions: true, payload: JSON.stringify({ mobile: mob, templateId: Number(tpl), parameters: plist }) } };
    } else {
      req = { url: 'https://api.sms.ir/v1/send/bulk', opt: { method: 'post', contentType: 'application/json', headers: { 'X-API-KEY': key, Accept: 'application/json' }, muteHttpExceptions: true, payload: JSON.stringify({ lineNumber: Number(from.replace(/\D/g, '')), messageText: text, mobiles: [mob] }) } };
    }
  } else if (provider === 'melipayamak') {
    req = { url: prop_('SMS_URL') || ('https://console.melipayamak.com/api/send/simple/' + token), opt: { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ from: from, to: num, text: text }) } };
  } else {
    // مدیرپیامک / IPPanel (Edge API): https://ippanelcom.github.io/Edge-Document/docs/send/webservice
    var fromNum = /^\+/.test(from) ? from : (/^98/.test(from) ? '+' + from : (/^0?\d+$/.test(from) ? '+98' + from.replace(/^0/, '') : from));
    var auth = token.replace(/^(apikey|bearer)\s+/i, '');   // آزمایش واقعی: هدر باید فقط خود کلید باشد (بدون پیشوند)، طبق مستندات رسمی
    var e164 = '+98' + num.slice(1), patCode = tplCode || prop_('SMS_PATTERN_CODE'), payload;
    if (patCode && vars) {   // پترن تأییدشده (ارسال لحظه‌ای): docs/send/pattern
      payload = { sending_type: 'pattern', from_number: fromNum, code: patCode, recipients: [e164], params: vars };
    } else {
      payload = { sending_type: 'webservice', from_number: fromNum, message: text, params: { recipients: [e164] } };
    }
    req = { url: prop_('SMS_URL') || 'https://edge.ippanel.com/v1/api/send', opt: { method: 'post', contentType: 'application/json', headers: { Authorization: auth }, muteHttpExceptions: true, payload: JSON.stringify(payload) } };
  }
  var t0 = Date.now(), human = '', provMsg = '', msgId = '';
  try {
    var res = UrlFetchApp.fetch(req.url, req.opt), raw = String(res.getContentText());
    status = String(res.getResponseCode()); ok = res.getResponseCode() >= 200 && res.getResponseCode() < 300;
    body = /<html|<!doctype/i.test(raw) ? 'صفحهٔ خطای HTML از سرور مقصد (' + raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 110) + ')' : raw.slice(0, 260);
    try {
      var jb = JSON.parse(raw);
      provMsg = String(jb.message || (jb.meta && jb.meta.message) || '');
      if (jb && jb.meta && jb.meta.status === false) ok = false;
      if (jb && jb.status !== undefined && jb.status !== 1 && jb.status !== true && jb.data !== undefined && jb.meta === undefined) ok = false;   // sms.ir: status=1 یعنی موفق
      var dd = jb.data || {}; msgId = String((dd.messageIds && dd.messageIds[0]) || dd.messageId || (dd.message_outbox_ids && dd.message_outbox_ids[0]) || '');
    } catch (ej) {}
  } catch (e) { status = 'EXC'; body = String(e).slice(0, 260); }
  var ms = Date.now() - t0;
  human = ok ? 'پیامک پذیرفته شد' + (msgId ? ' · شناسهٔ پیام ' + msgId : '') : (provMsg || (status === '502' ? 'سرور مقصد در دسترس نیست (۵۰۲)' : status === '401' || status === '403' ? 'کلید پذیرفته نشد' : 'ارسال انجام نشد')) + ' (کد ' + status + ')';
  body = human;
  try { writeRow_(hsheet_('SMS', SMS_COLS), SMS_COLS, { time: nowIso_(), to: num, kind: kind || '', pkey: SMS_CTX_ ? SMS_CTX_.pkey : '', text: clip_(text, 300), status: ok ? '✅ موفق' : '❌ ناموفق', response: human, raw: 'HTTP ' + status + ' · ' + ms + ' ms · ' + String(typeof raw !== 'undefined' ? raw : body).replace(/\s+/g, ' ').slice(0, 300) }, 0); } catch (e2) {}
  return ok ? { ok: true, status: status } : { ok: false, err: 'fail', msg: human.slice(0, 160) };
}
function patSms_(b) {
  var rows = readAll_(hsheet_('Patients', PT_COLS), PT_COLS).filter(function (r) { return r.pkey === String(b.pkey || '') && r.deleted !== '1'; });
  if (!rows.length) return { ok: false, err: 'notfound' };
  rows.sort(function (x, y) { return x.date < y.date ? 1 : -1; });
  var r = rows[0], cache = CacheService.getScriptCache(), key = 'sms_' + r.pkey;
  if (cache.get(key)) return { ok: false, err: 'rate' };
  var tpl = prop_('SMS_TEXT_NEW') || 'سرپرست گرامی، پروندهٔ {name} در کلینیک دامپزشکی دکتر نیلوفر مساوات ثبت شد. drniloofarmosavat.ir';
  var out = sendSms_(r.phone, tpl.replace(/\{name\}/g, r.name), 'patient:' + r.pkey, { name: r.name });
  if (out.ok) cache.put(key, '1', 600);   // جلوگیری از ارسال تکراری تا ۱۰ دقیقه
  return out;
}
// ---- امروز، فعالیت پنل و نوبت‌دهی ----
function today_() { return Utilities.formatDate(new Date(), CFG.tz, 'yyyy-MM-dd'); }
// زمان‌های ثبت‌شده با nowIso_ از قبل به وقت تهران‌اند (بدون منطقهٔ زمانی)؛ پس مستقیم از متن بریده می‌شوند
function dayOf_(iso) { return String(iso || '').slice(0, 10); }
function hmOf_(iso) { return String(iso || '').slice(11, 16); }
function touch_(b) {
  var kind = b.kind === 'patient' ? 'patient' : b.kind === 'pet' ? 'pet' : ''; var ref = clip_(b.ref, 30); if (!kind || !ref) return { ok: false, err: 'bad' };
  var day = today_(), key = 'act_' + day + '_' + kind + '_' + ref, cache = CacheService.getScriptCache();
  if (cache.get(key)) return { ok: true, dup: true };
  writeRow_(hsheet_('Activity', ACT_COLS), ACT_COLS, { day: day, time: Utilities.formatDate(new Date(), CFG.tz, 'HH:mm'), kind: kind, ref: ref, name: clip_(b.name, 40) }, 0);
  cache.put(key, '1', 21600); return { ok: true };
}
function todayList_() {
  var day = today_(), map = {}, order = [];
  function add(kind, ref, o, tag, time) {
    var k = kind + '|' + ref;
    if (!map[k]) { map[k] = { kind: kind, ref: ref, name: '', owner: '', phone: '', species: '', tags: [], time: '' }; order.push(k); }
    var m = map[k]; ['name', 'owner', 'phone', 'species'].forEach(function (f) { if (!m[f] && o && o[f]) m[f] = o[f]; });
    if (tag && m.tags.indexOf(tag) < 0) m.tags.push(tag); if (time && time > m.time) m.time = time;
  }
  var pets = readAll_(hsheet_('Pets', PET_COLS), PET_COLS).filter(function (p) { return p.deleted !== '1'; }), petBy = {};
  pets.forEach(function (p) { petBy[p.code] = p; if (dayOf_(p.created) === day) add('pet', p.code, p, 'new', hmOf_(p.created)); });
  var pts = readAll_(hsheet_('Patients', PT_COLS), PT_COLS).filter(function (r) { return r.deleted !== '1'; }), ptBy = {};
  pts.sort(function (x, y) { return x.date < y.date ? 1 : -1; });
  pts.forEach(function (r) { if (!ptBy[r.pkey]) ptBy[r.pkey] = r; });
  pts.forEach(function (r) { if (r.date === day) add('patient', r.pkey, r, 'visit', hmOf_(r.created)); else if (dayOf_(r.created) === day) add('patient', r.pkey, r, 'new', hmOf_(r.created)); });
  readAll_(hsheet_('Activity', ACT_COLS), ACT_COLS).forEach(function (a) {
    if (a.day !== day) return; var src = a.kind === 'pet' ? petBy[a.ref] : ptBy[a.ref]; if (!src) return;
    add(a.kind, a.ref, src, 'opened', a.time);
  });
  var out = order.map(function (k) { return map[k]; });
  out.forEach(function (m) { var src = m.kind === 'pet' ? petBy[m.ref] : ptBy[m.ref]; if (src) { m.name = m.name || src.name; m.owner = m.owner || src.owner; m.phone = m.phone || src.phone; m.species = m.species || src.species; } });
  out.sort(function (x, y) { return x.time < y.time ? 1 : -1; });
  return { ok: true, day: day, items: out.slice(0, 200) };
}
function apOut_(r) { return { breed: r.breed || '', id: r.id, date: r.date, time: r.time, name: r.name, species: r.species, owner: r.owner, phone: r.phone, reason: r.reason, note: r.note, status: r.status || 'booked', pkey: r.pkey, rem: r.rem === '1' ? 1 : 0 }; }
function apList_() {
  var from = Utilities.formatDate(new Date(Date.now() - 14 * 86400000), CFG.tz, 'yyyy-MM-dd');
  var rows = readAll_(hsheet_('Appts', AP_COLS), AP_COLS).filter(function (r) { return r.deleted !== '1' && r.date >= from; });
  rows.sort(function (x, y) { return (x.date + x.time) < (y.date + y.time) ? -1 : 1; });
  var sm = smsAtMap_('apr'), items = rows.slice(0, 400).map(apOut_); items.forEach(function (x) { x.smsAt = sm[x.id] || ''; });
  return { ok: true, today: today_(), items: items };
}
function apSave_(b) {
  var sh = hsheet_('Appts', AP_COLS), rows = readAll_(sh, AP_COLS), r = null, i, v = b.v || {};
  var name = clip_(v.name, 40), d = date_(v.date); if (!name || !d) return { ok: false, err: 'bad' };
  if (b.id) for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id)) { r = rows[i]; break; }
  if (b.id && !r) return { ok: false, err: 'notfound' };
  if (!r) r = { id: 'A-' + rnd_(7).toUpperCase(), created: nowIso_(), deleted: '', status: 'booked' };
  r.date = d; r.time = /^\d{2}:\d{2}$/.test(String(v.time || '')) ? v.time : '';
  r.name = name; r.species = ['سگ', 'گربه', 'پرنده', 'دیگر'].indexOf(v.species) > -1 ? v.species : 'دیگر';
  r.owner = clip_(v.owner, 40); r.phone = String(v.phone || '').replace(/[^0-9+]/g, '').slice(0, 16);
  r.reason = clip_(v.reason, 150); r.note = clip_(v.note, 600); r.pkey = /^PT-[A-Z0-9]{5,10}$/.test(String(v.pkey || '')) ? v.pkey : (r.pkey || '');
  r.rem = v.rem ? '1' : ''; r.breed = clip_(v.breed, 40);
  if (!sh.getRange(1, AP_COLS.length).getValue()) sh.getRange(1, AP_COLS.length).setValue('یادآور پیامکی (۱=بله)');
  r.updated = nowIso_(); writeRow_(sh, AP_COLS, r, r._row || 0);
  return { ok: true, item: apOut_(r) };
}
function apSet_(b) {
  var sh = hsheet_('Appts', AP_COLS), rows = readAll_(sh, AP_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) {
    if (b.del) rows[i].deleted = '1'; else if (['booked', 'done', 'noshow', 'cancelled'].indexOf(b.status) > -1) rows[i].status = b.status; else return { ok: false, err: 'bad' };
    rows[i].updated = nowIso_(); writeRow_(sh, AP_COLS, rows[i], rows[i]._row); return { ok: true };
  }
  return { ok: false, err: 'notfound' };
}
// ---- یادآور خودکار واکسن و ضدانگل (پیامک با قالب جدا) ----
// Script Properties: SMS_TPL_VAX و SMS_TPL_PAR = شمارهٔ قالب‌های تأییدشده؛ متغیرها NAME و DATE
function jalali_(iso) {
  var a = String(iso).split('-'), gy = +a[0], gm = +a[1], gd = +a[2], g = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  var gy2 = gm > 2 ? gy + 1 : gy, days = 355666 + 365 * gy + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) + gd + g[gm - 1];
  var jy = -1595 + 33 * Math.floor(days / 12053); days %= 12053; jy += 4 * Math.floor(days / 1461); days %= 1461;
  if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
  var jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30), jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return [jy, jm, jd];
}
function faDate_(iso) {
  var j = jalali_(iso), p = function (n) { return (n < 10 ? '0' : '') + n; };
  return (j[0] + '/' + p(j[1]) + '/' + p(j[2])).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; });
}
function addDays_(iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function remKind_(type) { return type === 'واکسن' ? 'vax' : (type === 'ضدانگل داخلی' || type === 'ضدانگل خارجی (کک و کنه)') ? 'par' : ''; }
function sendRemindersFor_(recs, petBy, doneKinds, opts) {
  var out = { sent: 0, failed: 0, noPhone: 0, noConsent: 0, noTpl: 0, dup: 0, errs: [] };
  recs.forEach(function (r) {
    var k = remKind_(r.type); if (!k) return;
    var pet = petBy[r.code]; if (!pet || pet.deleted === '1') return; if (opts.linked && opts.linked[r.code]) return;
    if (pet.smsok !== '1') { out.noConsent++; return; }
    if (!smsPhone_(pet.phone)) { out.noPhone++; return; }
    var kind = 'rem:' + r.id + ':' + r.next;
    if (!opts.force && doneKinds[kind]) { out.dup++; return; }
    var tpl = prop_(k === 'vax' ? 'SMS_TPL_VAX' : 'SMS_TPL_PAR'); if (!tpl) { out.noTpl++; return; }
    var res = sendSms_(pet.phone, (k === 'vax' ? 'یادآور واکسن ' : 'یادآور ضدانگل ') + pet.name + ' ' + faDate_(r.next), kind, { name: pet.name, date: faDate_(r.next) }, tpl);
    if (res.ok) { out.sent++; doneKinds[kind] = 1; } else { out.failed++; if (res.msg && out.errs.length < 2) out.errs.push(res.msg); }
  });
  return out;
}
function loadRemData_() {
  var petBy = {}; readAll_(hsheet_('Pets', PET_COLS), PET_COLS).forEach(function (p) { petBy[p.code] = p; });
  var done = {}; readAll_(hsheet_('SMS', SMS_COLS), SMS_COLS).forEach(function (r) { if (/^rem:/.test(r.kind) && /^(✅|2)/.test(r.status)) done[r.kind] = 1; });
  var recs = readAll_(hsheet_('Records', REC_COLS), REC_COLS).filter(function (r) { return r.deleted !== '1' && r.closed !== '1' && /^\d{4}-\d{2}-\d{2}$/.test(r.next || ''); });
  return { petBy: petBy, done: done, recs: recs };
}
// ---- یادآور نوبت: روز قبل از نوبت (Script Property: SMS_TPL_APPT؛ متغیرها NAME، DATE، TIME) ----
function apDone_() { var done = {}; readAll_(hsheet_('SMS', SMS_COLS), SMS_COLS).forEach(function (r) { if (/^apr:/.test(r.kind) && /^(✅|2)/.test(r.status)) done[r.kind] = 1; }); return done; }
function apRemindRows_(rows, done, force) {
  var out = { sent: 0, failed: 0, noPhone: 0, noTpl: 0, dup: 0, errs: [] }, tpl = prop_('SMS_TPL_APPT');
  rows.forEach(function (r) {
    if (!smsPhone_(r.phone)) { out.noPhone++; return; }
    var kind = 'apr:' + r.id + ':' + r.date; if (!force && done[kind]) { out.dup++; return; }
    if (!tpl) { out.noTpl++; return; }
    var res = sendSms_(r.phone, 'یادآور نوبت ' + r.name + ' ' + faDate_(r.date) + ' ' + (r.time || ''), kind, { name: r.name, date: faDate_(r.date), time: r.time || 'طی روز' }, tpl);
    if (res.ok) { out.sent++; done[kind] = 1; } else { out.failed++; if (res.msg && out.errs.length < 2) out.errs.push(res.msg); }
  });
  return out;
}
function apRemind_(b) {
  var rows = readAll_(hsheet_('Appts', AP_COLS), AP_COLS).filter(function (r) { return r.id === String(b.id || '') && r.deleted !== '1'; });
  if (!rows.length) return { ok: false, err: 'notfound' };
  var r = rows[0]; if ((r.status || 'booked') !== 'booked') return { ok: false, err: 'not_booked' };
  if (!smsPhone_(r.phone)) return { ok: false, err: 'no_phone' };
  if (!prop_('SMS_TPL_APPT')) return { ok: false, err: 'no_tpl' };
  var cache = CacheService.getScriptCache(), key = 'apr_' + r.id; if (cache.get(key)) return { ok: false, err: 'rate' };
  var o = apRemindRows_([r], {}, true);
  if (o.sent) { cache.put(key, '1', 600); return { ok: true }; }
  return { ok: false, err: 'fail', msg: o.errs[0] || '' };
}
// اجرای خودکار روزانه: موعد واکسن/ضدانگل ۳ روز دیگر + نوبت‌های فردا
function dailyReminders() {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var d = loadRemData_(), target = addDays_(today_(), 3), out = sendRemindersFor_(d.recs.filter(function (r) { return r.next === target; }), d.petBy, d.done, { linked: linkedCodes_() });
    out.auto = msgRunAuto_();   // پیام‌های «خودکار» طبق تنظیم پیام‌ها (پرونده‌دارها)
    return out;
  } finally { lock.releaseLock(); }
}
function setupReminderTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'dailyReminders') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('dailyReminders').timeBased().everyDays(1).atHour(10).inTimezone(CFG.tz).create();
  SpreadsheetApp.getUi().alert('یادآور خودکار فعال شد: هر روز حدود ساعت ۱۰ صبح، برای موعدهای ۳ روز بعد.');
}
function stopReminderTrigger() {
  var n = 0; ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'dailyReminders') { ScriptApp.deleteTrigger(t); n++; } });
  SpreadsheetApp.getUi().alert(n ? 'یادآور خودکار متوقف شد.' : 'یادآور خودکاری فعال نبود.');
}
function runRemindersNow() {
  var o = dailyReminders(); SpreadsheetApp.getUi().alert('یادآورهای موعد ۳ روز دیگر:\nارسال‌شده: ' + o.sent + '\nناموفق: ' + o.failed + '\nبدون رضایت: ' + o.noConsent + '\nبدون شماره: ' + o.noPhone + '\nقالب تنظیم‌نشده: ' + o.noTpl + '\nتکراری (قبلاً رفته): ' + o.dup + (o.ap ? '\n\nنوبت‌های فردا:\nارسال‌شده: ' + o.ap.sent + '\nناموفق: ' + o.ap.failed + '\nبدون شماره: ' + o.ap.noPhone + '\nقالب تنظیم‌نشده: ' + o.ap.noTpl + '\nتکراری: ' + o.ap.dup : '') + (o.errs.length ? '\nخطا: ' + o.errs[0] : ''));
}
// دکمهٔ دستی در پروندهٔ پت: یادآور موعدهای ۶۰ روز آینده
function petRemind_(b) {
  var code = String(b.code || '').toUpperCase(), pet = findPet_(code); if (!pet || pet.deleted === '1') return { ok: false, err: 'notfound' };
  if (pet.smsok !== '1') return { ok: false, err: 'no_consent' };
  if (!smsPhone_(pet.phone)) return { ok: false, err: 'bad_phone' };
  var cache = CacheService.getScriptCache(), key = 'remind_' + code; if (cache.get(key)) return { ok: false, err: 'rate' };
  var d = loadRemData_(), from = today_(), to = addDays_(from, 60);
  var recs = d.recs.filter(function (r) { return r.code === code && r.next >= from && r.next <= to && remKind_(r.type); });
  if (!recs.length) return { ok: false, err: 'none' };
  var o = sendRemindersFor_(recs, d.petBy, d.done, { force: true });
  if (o.sent) cache.put(key, '1', 600);
  if (!o.sent && o.noTpl) return { ok: false, err: 'no_tpl' };
  return o.sent ? { ok: true, sent: o.sent, failed: o.failed } : { ok: false, err: 'fail', msg: o.errs[0] || '' };
}
// ---- دفتر «بیماران من» (فقط دکتر؛ هر ردیف = یک مراجعه) ----
function patOut_(r) { return { otitle: r.otitle || '', created: r.created || '', birth: r.birth || '', sex: r.sex || '', neut: r.neut || '', fno: r.fno || '', breed: r.breed || '', id: r.id, pkey: r.pkey, date: r.date, name: r.name, species: r.species, owner: r.owner, phone: r.phone, reason: r.reason, note: r.note, follow: r.follow, code: r.code, fee: r.fee || '', paid: r.paid === '1', pay: r.pay || '' }; }
// آخرین پیامک موفق برای هر پرونده/نوبت (از شیت SMS)، تا روی همهٔ دستگاه‌ها دیده شود
function smsAtMap_(prefix) {
  var m = {}, re = new RegExp('^' + prefix + ':([^:]+)');
  readAll_(hsheet_('SMS', SMS_COLS), SMS_COLS).forEach(function (r) { var x = re.exec(r.kind); if (x && /^(✅|2)/.test(r.status)) { var d = String(r.time).slice(0, 10); if (!m[x[1]] || d > m[x[1]]) m[x[1]] = d; } });
  return m;
}
// جستجوی شماره تماس (یا نام) در بیماران، شناسنامه‌ها و نوبت‌ها — برای پرکردن خودکار فرم
// شماره بدون صفر/۹۸ اول، برای مقایسه (0912… و 912… و +98912… یکی حساب شوند)
function phN_(v) { var d = String(v || '').replace(/\D/g, ''); if (/^98\d{10}$/.test(d)) d = d.slice(2); return d.replace(/^0+/, ''); }
function lookup_(b) {
  var raw = String(b.q || '').replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }), byPhone = /^[\s+\d-]+$/.test(raw), qd = phN_(raw), qn = norm_(raw);
  if (byPhone ? qd.length < 3 : qn.length < 2) return { ok: true, items: [] };
  function hit(o) { return byPhone ? (phN_(o.phone).indexOf(qd) > -1 || (qd.length >= 4 && String(o.fno || '').replace(/\D/g, '').indexOf(qd) > -1)) : norm_([o.name, o.en, o.owner, o.guardian, o.fno].join(' ')).indexOf(qn) > -1; }
  var out = [], seen = {};
  function add(o) { var k = phN_(o.phone) + '|' + norm_(o.name); if (seen[k]) return; seen[k] = 1; out.push(o); }
  var pts = readAll_(hsheet_('Patients', PT_COLS), PT_COLS).filter(function (r) { return r.deleted !== '1' && hit(r); });
  pts.sort(function (x, y) { return x.date < y.date ? 1 : -1; });
  pts.forEach(function (r) { add({ kind: 'patient', fno: r.fno || '', pkey: r.pkey, name: r.name, species: r.species, breed: r.breed || '', owner: r.owner, phone: r.phone, last: r.date }); });
  readAll_(hsheet_('Pets', PET_COLS), PET_COLS).forEach(function (p) { if (p.deleted !== '1' && hit(p)) add({ kind: 'pet', code: p.code, name: p.name, species: p.species, breed: p.breed || '', owner: p.owner || p.guardian, phone: p.phone }); });
  readAll_(hsheet_('Appts', AP_COLS), AP_COLS).forEach(function (r) { if (r.deleted !== '1' && hit(r)) add({ kind: 'appt', pkey: r.pkey, name: r.name, species: r.species, breed: r.breed || '', owner: r.owner, phone: r.phone, last: r.date }); });
  return { ok: true, items: out.slice(0, 12) };
}
// ======================= تعرفه‌ها، فاکتورها و صف امروز =======================
var SV_SEED = [['ویزیت', 700000], ['واکسن هاری', 950000], ['واکسن سه‌گانه گربه', 2450000], ['واکسن پلی‌والان سگ', 2250000], ['ضدانگل', 250000], ['کیت تشخیصی', 850000], ['تزریق', 200000], ['دارو', 150000], ['خون‌گیری', 250000], ['آزمایش CBC', 850000], ['آزمایش CBT', 1800000]];
function svSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), isNew = !ss.getSheetByName('Services'), sh = hsheet_('Services', SV_COLS);
  if (isNew) SV_SEED.forEach(function (x, i) { writeRow_(sh, SV_COLS, { id: 'S-' + rnd_(5).toUpperCase(), name: x[0], price: String(x[1]), active: '1', sort: String(i + 1), updated: nowIso_() }, 0); });
  return sh;
}
function num_(v) { return Number(String(v === undefined || v === null ? '' : v).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }).replace(/[^0-9]/g, '')) || 0; }
function svRepEff_(name, rep) { if (rep === 'vax' || rep === 'par' || rep === 'other') return rep; if (rep === 'none') return ''; var n = norm_(name); if (/واکسن/.test(n)) return 'vax'; if (/ضدانگل|ضد انگل/.test(n)) return 'par'; return ''; }
function svcList_() {
  var rows = readAll_(svSheet_(), SV_COLS).filter(function (r) { return r.name; });
  rows.sort(function (x, y) { return num_(x.sort) - num_(y.sort); });
  return { ok: true, items: rows.map(function (r) { var o = { id: r.id, name: r.name, price: num_(r.price), active: r.active !== '0' ? 1 : 0, sort: num_(r.sort), grp: r.grp || '', rep: r.rep || '', repDays: num_(r.repDays), repEff: svRepEff_(r.name, r.rep) }; if (r.stock) { try { o.stock = JSON.parse(r.stock); } catch (e9) {} } if (can_('rep_dr') || can_('tariff')) { o.cost = num_(r.cost); o.pct = r.pct === '' || r.pct == null ? '' : num_(r.pct); } return o; }), defPct: (can_('rep_dr') || can_('tariff')) ? defPct_() : undefined };
}
function svcSave_(b) {   // فقط دکتر: کل فهرست تعرفه‌ها
  if (b.defPct != null && b.defPct !== '') PropertiesService.getScriptProperties().setProperty('DR_PCT', String(Math.max(0, Math.min(100, num_(b.defPct)))));
  var sh = svSheet_(), rows = readAll_(sh, SV_COLS), byId = {}, seen = {}, list = (b.items || []).slice(0, 200);
  rows.forEach(function (r) { byId[r.id] = r; });
  list.forEach(function (it, i) {
    var name = clip_(it.name, 60); if (!name) return;
    var r = byId[it.id] || { id: 'S-' + rnd_(5).toUpperCase() }, prevP = byId[it.id] ? num_(byId[it.id].price) : -1; seen[r.id] = 1;
    r.cost = String(Math.max(0, num_(it.cost))); r.pct = (it.pct === '' || it.pct == null) ? '' : String(Math.max(0, Math.min(100, num_(it.pct))));
    r.name = name; r.price = String(num_(it.price)); r.active = it.active ? '1' : '0'; r.sort = String(i + 1); r.updated = nowIso_();
    if (prevP >= 0 && prevP !== num_(it.price)) audit_('price', r.id, r.name + ': ' + prevP + ' → ' + num_(it.price)); if (it.grp !== undefined) r.grp = it.grp && deptOf_(String(it.grp)) ? String(it.grp) : ''; if (it.rep !== undefined) r.rep = ['', 'vax', 'par', 'other', 'none'].indexOf(it.rep) > -1 ? it.rep : (r.rep || ''); if (it.repDays !== undefined) r.repDays = String(Math.max(0, Math.min(3650, Math.round(num_(it.repDays)))));
    writeRow_(sh, SV_COLS, r, r._row || 0);
  });
  rows.forEach(function (r) { if (!seen[r.id] && r.active !== '0') { r.active = '0'; r.updated = nowIso_(); writeRow_(sh, SV_COLS, r, r._row); } });   // حذف = غیرفعال
  return svcList_();
}
var OPEN_MAP_ = null;
function openOf_(pkey) {   // نام بخش‌هایی که هنوز کارشان با این پرونده تمام نشده (بدون هیچ محتوای بالینی)
  if (!pkey) return [];
  if (!OPEN_MAP_) { OPEN_MAP_ = {}; try { readAll_(hsheet_('Refs', REF_COLS), REF_COLS).forEach(function (x) { if (x.pkey && (x.status === 'open' || x.status === 'result')) { var l = OPEN_MAP_[x.pkey] || (OPEN_MAP_[x.pkey] = []); if (x.toName && l.indexOf(x.toName) < 0) l.push(x.toName); } }); } catch (e) {} }
  return OPEN_MAP_[pkey] || [];
}
function invOut_(r) { var items = []; try { items = JSON.parse(r.items || '[]'); } catch (e) {} if (!can_('rep_dr')) items = items.map(function (x) { var o = {}; for (var k in x) if (k !== 'cost' && k !== 'pct' && k !== 'com' && k !== 'comPct') o[k] = x[k]; return o; });
  return { id: r.id, date: r.date, pkey: r.pkey, vid: r.vid, name: r.name, owner: r.owner, phone: r.phone, items: items, sub: num_(r.sub), disc: num_(r.disc), total: num_(r.total), status: r.status, paid: num_(r.paid), method: r.method, paidAt: r.paidAt, note: r.note, tax: num_(r.tax), payBy: r.payBy || '', openAt: openOf_(r.pkey) }; }
var INV_INT_ = false;   // true فقط وقتی refDone_ داخلی فاکتور را به‌روز می‌کند
function invSave_(b) {   // فقط دکتر: صدور/ویرایش فاکتور یک مراجعه
  var sh = hsheet_('Invoices', INV_COLS), rows = readAll_(sh, INV_COLS), v = b.v || {}, r = null, i;
  if (v.id) for (i = 0; i < rows.length; i++) if (rows[i].id === String(v.id)) { r = rows[i]; break; }
  if (!r && v.vid) for (i = 0; i < rows.length; i++) if (rows[i].vid === String(v.vid) && rows[i].status !== 'void') { r = rows[i]; break; }
  if (!r) r = { id: 'F-' + rnd_(6).toUpperCase(), created: nowIso_(), paid: '0' };
  (v.items || []).forEach(function (x) { if (x && typeof x === 'object') delete x.__doc; });   // برچسب داخلی از کلاینت پذیرفته نمی‌شود
  if (!can_('inv_issue') && !INV_INT_) {   // v46: فروشندهٔ داروخانه/پت‌شاپ؛ فقط ردیف کالاهای مجاز خودش را اضافه/کم می‌کند، بقیهٔ فاکتور دست‌نخورده می‌ماند
    var okPh = can_('c_sellph'), okSh = can_('c_sellsh'), okSv = can_('c_addsvc'); if (!okPh && !okSh && !okSv) return { ok: false, err: 'auth' };
    if (r._row) {
      if (r.status === 'free') return { ok: false, err: 'free' };
      v.date = r.date; v.pkey = r.pkey; v.vid = r.vid; v.name = r.name; v.owner = r.owner; v.phone = r.phone; v.note = r.note; v.disc = num_(r.disc); v.tax = num_(r.tax) > 0; v.free = false;
    } else { v.disc = 0; v.tax = !!v.tax; v.free = false; }
    var sdl = stkData_(), mgl = stkMargin_(), oldL = []; try { oldL = JSON.parse(r.items || '[]'); } catch (eo) {}
    var allow = function (it) { return it && it.kind === 'drug' && it.active !== '0' && (xParse_(it.x).shop ? okSh : okPh); };
    var keepL = oldL.filter(function (x) { return !(x.item && allow(sdl.by[x.item])); }).map(function (x) { var c = {}; for (var k in x) c[k] = x[k]; if (x.doc) c.__doc = x.doc; return c; });
    var mineL = (v.items || []).slice(0, 40).filter(function (x) { return x.item && allow(sdl.by[String(x.item)]); }).map(function (x) {
      var it = sdl.by[String(x.item)], was = oldL.filter(function (y) { return y.item === it.id; })[0], pr = was ? num_(was.price) : (drugSell_(it, mgl, sdl.lots) || num_(x.price));
      return { name: it.name, qty: x.qty, price: pr, item: it.id };
    });
    var svL = [];
    if (okSv && r._row) {   // v46: منشی خدمات فراموش‌شده را به نام دکتر انتخابی اضافه می‌کند (قیمت از تعرفه)
      var svT = {}; readAll_(svSheet_(), SV_COLS).forEach(function (q) { if (q.name && q.active !== '0') svT[q.name] = q; });
      (v.svc || []).slice(0, 15).forEach(function (x) { var sv = svT[String(x.name || '')], dd = docById_(x.docId); if (!sv || !dd) return; svL.push({ name: sv.name, qty: Math.max(1, Math.min(99, num_(x.qty) || 1)), price: num_(sv.price), __doc: dd }); });
    }
    v.items = keepL.concat(mineL, svL); if (!v.items.length) return { ok: false, err: 'bad' };
  }
  var items = (v.items || []).slice(0, 40).map(function (x) { var o = { name: clip_(x.name, 60), qty: Math.max(1, Math.min(9999, num_(x.qty) || 1)), price: num_(x.price) }; if (x.__doc) o.doc = x.__doc; if (date_(x.rep)) o.rep = date_(x.rep); if (x.item && /^[A-Z0-9-]{2,20}$/.test(String(x.item))) o.item = String(x.item); return o; }).filter(function (x) { return x.name; });
  if (items.some(function (x) { return x.item; })) {   // سطرهای داروخانه: فقط داروی تعریف‌شده؛ سهم دکتر صفر؛ هزینه = قیمت خرید
    var sd = stkData_(), freeP = can_('c_price') || can_('users'), oldIt = []; try { oldIt = JSON.parse(r.items || '[]'); } catch (eoi) {}
    items = items.filter(function (x) { if (!x.item) return true; var it = sd.by[x.item]; if (!it || it.kind !== 'drug') return false; x.name = it.name; x.unit = it.unit || ''; x.cost = drugCost_(it, sd.lots); x.pct = 0;
      if (!freeP) { var wasI = oldIt.filter(function (y) { return y.item === it.id; })[0]; x.price = wasI ? num_(wasI.price) : (drugSell_(it, stkMargin_(), sd.lots) || x.price); }   // v46: قیمت کالا فقط با مجوز «تغییر قیمت» دستی
      return true; });
  }
  var svMap = {}; readAll_(svSheet_(), SV_COLS).forEach(function (q) { if (q.name) svMap[q.name] = q; });
  var oldMap = {}; try { JSON.parse(r.items || '[]').forEach(function (q) { oldMap[q.name] = q; }); } catch (e) {}
  items.forEach(function (o) { if (o.item) return; var old = oldMap[o.name], sv = svMap[o.name];
    if (old && old.cost != null && old.price === o.price) { o.cost = old.cost; o.pct = old.pct; return; }   // سهم قبلی ثابت می‌ماند
    o.cost = sv ? num_(sv.cost) : 0; o.pct = sv && sv.pct !== '' && sv.pct != null ? num_(sv.pct) : defPct_(); });
  items.forEach(function (o) { if (o.item) return; var sv1 = svMap[o.name], rt = svRepEff_(o.name, sv1 ? sv1.rep : ''); if (rt) o.rt = rt; });
  items.forEach(function (o) { if (o.item) return; if (o.doc) return; var old = oldMap[o.name]; if (old) { if (old.doc) o.doc = old.doc; } else o.doc = { id: myId_(), name: myName_() }; });   // v46: کارکرد دکتر؛ ردیف تازه به نام صادرکننده، ردیف قدیمی بی‌نام می‌ماند
  // v46: پورسانت دکتر از سود کالاهای داروخانه/پت‌شاپ که به فاکتور پرونده‌اش اضافه می‌شود (پیش‌فرض خاموش؛ تنظیم در cfg: com_on، com_ph، com_sh)
  try {
    var oldAll = []; try { oldAll = JSON.parse(r.items || '[]'); } catch (eo2) {}
    var cfC = cfgAll_(), comOn = cfC.com_on === true || cfC.com_on === 1 || cfC.com_on === '1', goods = items.filter(function (o) { return o.item; });
    if (goods.length) {
      var wts = {}, wsum = 0, wnm = {}; items.forEach(function (o) { if (o.item || !o.doc || !o.doc.id) return; var g = num_(o.qty) * num_(o.price); wts[o.doc.id] = (wts[o.doc.id] || 0) + g; wnm[o.doc.id] = o.doc.name; wsum += g; });
      var sdc = stkData_();
      goods.forEach(function (o) {
        var was = oldAll.filter(function (y) { return y.item === o.item && y.qty === o.qty && y.price === o.price && y.com; })[0];
        if (was) { o.com = was.com; o.comPct = was.comPct; return; }
        if (!comOn || wsum <= 0) return; var it = sdc.by[o.item]; if (!it) return;
        var pct = xParse_(it.x).shop ? num_(cfC.com_sh) : num_(cfC.com_ph), profit = o.qty * (o.price - num_(o.cost)); if (!(pct > 0) || !(num_(o.cost) > 0) || !(profit > 0)) return;   // بدون قیمت خرید، سود معلوم نیست
        var tot = profit * pct / 100; o.comPct = pct; o.com = Object.keys(wts).map(function (k) { return { id: k, name: wnm[k], amt: Math.round(tot * wts[k] / wsum) }; });
      });
    }
  } catch (ecm) {}
  var sub = items.reduce(function (t, x) { return t + x.qty * x.price; }, 0), disc = Math.min(sub, num_(v.disc));
  r.date = date_(v.date) || today_(); r.pkey = /^PT-[A-Z0-9]{5,10}$/.test(String(v.pkey || '')) ? v.pkey : ''; r.vid = clip_(v.vid, 20);
  r.name = clip_(v.name, 40); r.owner = clip_(v.owner, 40); r.phone = String(v.phone || '').replace(/[^0-9+]/g, '').slice(0, 16);
  var tax = v.tax && !v.free ? Math.round((sub - disc) * 0.1) : 0, tot = v.free ? 0 : sub - disc + tax;
  r.items = JSON.stringify(items); r.sub = String(sub); r.disc = String(disc); r.tax = String(tax); r.total = String(tot); r.note = clip_(v.note, 200);
  var paid = num_(r.paid); r.status = v.free ? 'free' : (tot <= 0 ? 'free' : paid >= tot ? 'paid' : paid > 0 ? 'partial' : 'pending');
  r.updated = nowIso_(); writeRow_(sh, INV_COLS, r, r._row || 0);
  try { repSync_(r, items); } catch (er) {}
  try { invStockSync_(r); } catch (er2) {}
  return { ok: true, item: invOut_(r) };
}
// بایگانی تاریخ‌های تکرار (واکسن/ضدانگل) برای پیامک یادآور بعدی
function repSync_(inv, items) {
  var sh = hsheet_('Repeats', REP_COLS), rows = readAll_(sh, REP_COLS), fno = inv.pkey ? fnoOf_(inv.pkey) : '';
  rows.forEach(function (x) { if (x.invoice === inv.id && x.deleted !== '1') { x.deleted = '1'; x.updated = nowIso_(); writeRow_(sh, REP_COLS, x, x._row); } });
  (items || []).forEach(function (x) {
    var rt = x.rt || (x.rep ? svRepEff_(x.name, '') : ''); if (!rt || !inv.pkey) return;
    rows.forEach(function (y) { if (y.pkey === inv.pkey && y.service === x.name && y.invoice !== inv.id && y.deleted !== '1' && y.status === 'wait') { y.status = 'done'; y.updated = nowIso_(); writeRow_(sh, REP_COLS, y, y._row); } });   // همین خدمت دوباره انجام شد: یادآور قبلی بسته می‌شود
    if (x.rep) writeRow_(sh, REP_COLS, { id: 'R-' + rnd_(6).toUpperCase(), created: nowIso_(), updated: nowIso_(), date: x.rep, pkey: inv.pkey, fno: fno, name: inv.name, owner: inv.owner, phone: inv.phone, service: x.name, invoice: inv.id, status: 'wait', note: '', deleted: '', type: rt }, 0);
  });
}
function repList_(b) {   // دکتر/مدیر: تاریخ‌های تکرار ثبت‌شده (پایهٔ پیامک یادآور بعدی)
  var rows = readAll_(hsheet_('Repeats', REP_COLS), REP_COLS).filter(function (r) { return r.deleted !== '1' && r.status === 'wait'; });
  rows.sort(function (x, y) { return x.date < y.date ? -1 : 1; });
  return { ok: true, items: rows.slice(0, 500).map(function (r) { var full = can_('rep_dr'); return { id: r.id, date: r.date, pkey: r.pkey, fno: r.fno, name: r.name, owner: r.owner, phone: r.phone, service: r.service, invoice: full ? r.invoice : '', status: r.status }; }) };
}
function invList_(b) {   // امروز + همهٔ پرداخت‌نشده‌ها؛ یا همهٔ فاکتورهای یک بیمار
  var day = today_(), from = date_(b.from) || day, rows = readAll_(hsheet_('Invoices', INV_COLS), INV_COLS).filter(function (r) { return r.status !== 'void'; });
  rows = b.pkey ? rows.filter(function (r) { return r.pkey === String(b.pkey); }) : rows.filter(function (r) { return r.date >= from || r.status === 'pending' || r.status === 'partial'; });
  rows.sort(function (x, y) { return x.created < y.created ? 1 : -1; });
  return { ok: true, today: day, items: rows.slice(0, 500).map(invOut_) };
}
function invPay_(b) {   // دکتر یا منشی: فقط دریافت وجه
  var sh = hsheet_('Invoices', INV_COLS), rows = readAll_(sh, INV_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) {
    var r = rows[i], total = num_(r.total), amt = num_(b.amount), before = num_(r.paid);
    if (amt <= 0) return { ok: false, err: 'bad' };
    r.paid = String(Math.min(total, num_(r.paid) + amt)); r.method = ['نقد', 'کارت', 'کارت‌به‌کارت'].indexOf(b.method) > -1 ? b.method : 'نقد';
    r.status = num_(r.paid) >= total ? 'paid' : 'partial'; r.paidAt = nowIso_(); r.updated = nowIso_(); if (CUR_USER_) r.payBy = CUR_USER_;
    writeRow_(sh, INV_COLS, r, r._row);
    try { var got = num_(r.paid) - before; if (got > 0) writeRow_(hsheet_('Payments', PAY_COLS), PAY_COLS, { id: 'P' + rnd_(8), time: nowIso_(), date: today_(), inv: r.id, pkey: r.pkey, name: r.name, amount: String(got), method: r.method, by: myName_(), byId: myId_() }, 0); } catch (ep) {}   // v46: دفتر پرداخت‌ها
    audit_('pay', r.id, num_(b.amount) + ' ' + r.method + ' · ' + r.name + ' · مانده ' + (num_(r.total) - num_(r.paid))); return { ok: true, item: invOut_(r) };
  }
  return { ok: false, err: 'notfound' };
}
// ======================= v46: دفتر پرداخت‌ها (شیت Payments): برای هر دریافت یک ردیف با نام دریافت‌کننده =======================
var PAY_COLS = ['id', 'time', 'date', 'inv', 'pkey', 'name', 'amount', 'method', 'by', 'byId'];
function payList_(b) {   // گزارش کل: دارندهٔ «گزارش کل/دکتر/مدیر»؛ بقیه فقط دریافتی‌های خودشان (قفل در سرور)
  var from = date_(b.from) || today_(), to = date_(b.to) || from, all = can_('c_repall') || can_('rep_dr') || can_('users'), me = myId_();
  var rows = readAll_(hsheet_('Payments', PAY_COLS), PAY_COLS).filter(function (r) { return r.date >= from && r.date <= to && (all || r.byId === me); });
  return { ok: true, all: all, items: rows.slice(-2000).map(function (r) { return { id: r.id, time: r.time, date: r.date, inv: r.inv, pkey: r.pkey, name: r.name, amount: num_(r.amount), method: r.method, by: r.by }; }) };
}
function docsAll_() {   // دکترها: حساب اصلی + کاربران نقش پایهٔ دکتر
  var all = usersAll_(), base = {}, out = [{ id: 'dr', name: 'دکتر' }]; all.r.forEach(function (r) { base[r.key] = r.base; });
  all.u.forEach(function (u) { if (u.active === '0') return; if (base[u.role] === 'dr' && u.role !== 'mgr') out.push({ id: String(u.id), name: u.name }); });
  return out;
}
function docById_(id) { id = String(id || ''); var l = docsAll_().filter(function (d) { return d.id === id; })[0]; return l ? { id: l.id, name: l.name } : null; }
function docList_(b) { if (!can_('c_addsvc') && !can_('inv_issue') && !can_('users')) return { ok: false, err: 'auth' }; return { ok: true, items: docsAll_() }; }
function expList_(b) {   // گزارش انقضا: سری‌های دارای موجودی که تا «days» روز آینده منقضی می‌شوند یا گذشته‌اند
  if (!stkCanSee_()) return { ok: false, err: 'auth' };
  var td = today_(), days = Math.max(0, Math.min(1000, Math.round(num_(b.days)) || 30)), lim = addDays_(td, days), d = stkData_(), costOk = can_('stock_mgr') || can_('rep_dr'), buys = {};
  readAll_(hsheet_('Buys', BUY_COLS), BUY_COLS).forEach(function (x) { buys[x.id] = x; });
  var out = [];
  d.lots.forEach(function (l) {
    var it = d.by[l.item], q = qty_(l.qty); if (!it || it.kind === 'equip' || it.active === '0' || !(q > 0) || !l.exp) return; if (l.exp > lim) return;
    var bx = buys[l.buy] || null, x = xParse_(it.x);
    out.push({ item: it.id, name: it.name, kind: it.kind, shop: !!x.shop, unit: it.unit || '', lot: l.lot || '', exp: l.exp, qty: q, cost: costOk ? num_(l.cost) : 0, buyDate: bx ? bx.date : '', supplier: bx ? bx.supplier : '', invNo: bx ? bx.invNo : '', expired: l.exp < td });
  });
  out.sort(function (a, b2) { return a.exp < b2.exp ? -1 : a.exp > b2.exp ? 1 : 0; });
  return { ok: true, today: td, days: days, items: out.slice(0, 1500) };
}
// ======================= v46: گزارش کارکرد (تیک c_work) =======================
function workList_(b) {
  var any = can_('users') || can_('rep_dr') || can_('c_workall'); if (!any && !can_('c_work')) return { ok: false, err: 'auth' };
  var from = date_(b.from) || today_().slice(0, 8) + '01', to = date_(b.to) || today_(), uid = (b.uid && any) ? String(b.uid) : myId_(), dp = defPct_();
  var docs = {}, out = [], tot = { gross: 0, share: 0, com: 0, paidShare: 0, openShare: 0 }, dT = {}, allMode = any && uid === '*';
  readAll_(hsheet_('Invoices', INV_COLS), INV_COLS).forEach(function (r) {
    if (r.status === 'void' || r.status === 'free' || r.date < from || r.date > to) return;
    var its = []; try { its = JSON.parse(r.items || '[]'); } catch (e) {}
    var mine = [], gross = 0, sh = 0, comS = 0, comL = [];
    its.forEach(function (x) {
      if (x.item && x.com) { x.com.forEach(function (cm) { var dd2 = dT[cm.id] || (dT[cm.id] = { id: cm.id, name: cm.name || cm.id, gross: 0, share: 0, paidShare: 0, openShare: 0 }), tl2 = num_(r.total), fl2 = tl2 > 0 ? Math.min(1, num_(r.paid) / tl2) : 0; dd2.share += num_(cm.amt); dd2.paidShare += num_(cm.amt) * fl2; dd2.openShare += num_(cm.amt) * (1 - fl2); if (allMode || String(cm.id) === uid) { comS += num_(cm.amt); comL.push({ name: x.name, qty: num_(x.qty), amt: Math.round(num_(cm.amt)), doc: allMode ? cm.name : '' }); docs[cm.id] = cm.name || cm.id; } }); return; }
      if (x.item || !x.doc || !x.doc.id) return; docs[x.doc.id] = x.doc.name || x.doc.id; if (!allMode && String(x.doc.id) !== uid) return;
      var qy = num_(x.qty), pr = num_(x.price), g = qy * pr, c = qy * num_(x.cost), pc = (x.pct === undefined || x.pct === null || x.pct === '') ? dp : num_(x.pct), ls = (g - c) * pc / 100;
      gross += g; sh += ls; mine.push({ name: x.name, qty: qy, price: pr, share: Math.round(ls), doc: allMode ? (x.doc.name || x.doc.id) : '' });
      var dd = dT[x.doc.id] || (dT[x.doc.id] = { id: x.doc.id, name: x.doc.name || x.doc.id, gross: 0, share: 0, paidShare: 0, openShare: 0 }), tl = num_(r.total), fl = tl > 0 ? Math.min(1, num_(r.paid) / tl) : 0; dd.gross += g; dd.share += ls; dd.paidShare += ls * fl; dd.openShare += ls * (1 - fl);
    });
    if (!mine.length && !comS) return;
    var total = num_(r.total), paid = num_(r.paid), f = total > 0 ? Math.min(1, paid / total) : 0, ps = (sh + comS) * f;
    tot.gross += gross; tot.share += sh + comS; tot.com += comS; tot.paidShare += ps; tot.openShare += sh + comS - ps;
    out.push({ id: r.id, date: r.date, pkey: r.pkey, name: r.name, owner: r.owner, status: r.status, total: total, paid: paid, gross: Math.round(gross), share: Math.round(sh + comS), com: Math.round(comS), comLines: comL, paidShare: Math.round(ps), lines: mine });
  });
  out.sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; });
  Object.keys(tot).forEach(function (k) { tot[k] = Math.round(tot[k]); });
  var dl = []; if (any) Object.keys(docs).forEach(function (k) { dl.push({ id: k, name: docs[k] }); });
  var dtl = []; if (allMode) Object.keys(dT).forEach(function (k) { var o = dT[k]; dtl.push({ id: o.id, name: o.name, gross: Math.round(o.gross), share: Math.round(o.share), paidShare: Math.round(o.paidShare), openShare: Math.round(o.openShare) }); });
  return { ok: true, from: from, to: to, uid: uid, any: any, doctors: dl, docTotals: dtl, items: out.slice(0, 400), total: tot };
}
function invDisc_(b) {   // دکتر یا منشی: تعیین/تغییر تخفیف یک فاکتور پرداخت‌نشده (کل تخفیف، تومان)
  var sh = hsheet_('Invoices', INV_COLS), rows = readAll_(sh, INV_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) {
    var r = rows[i]; if (r.status !== 'pending' && r.status !== 'partial') return { ok: false, err: 'bad' };
    var sub = num_(r.sub), disc = Math.max(0, Math.min(sub, num_(b.disc))), tax = num_(r.tax) > 0 ? Math.round((sub - disc) * 0.1) : 0, tot = sub - disc + tax;
    if (tot < num_(r.paid)) return { ok: false, err: 'bad' };
    r.disc = String(disc); r.tax = String(tax); r.total = String(tot);
    if (num_(r.paid) >= tot) r.status = 'paid';
    r.note = clip_((r.note ? r.note + ' · ' : '') + 'تخفیف ' + (b.role === 'sec' ? 'پذیرش' : 'دکتر') + ': ' + disc, 200); r.updated = nowIso_();
    writeRow_(sh, INV_COLS, r, r._row); audit_('disc', r.id, 'تخفیف ' + disc + ' · ' + r.name); return { ok: true, item: invOut_(r) };
  }
  return { ok: false, err: 'notfound' };
}
function invVoid_(b) {   // فقط دکتر (در SEC_OK نیست): باطل کردن فاکتور با دلیل
  var sh = hsheet_('Invoices', INV_COLS), rows = readAll_(sh, INV_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) {
    var r = rows[i]; r.status = 'void'; r.note = clip_((r.note ? r.note + ' · ' : '') + 'باطل شد: ' + clip_(b.why, 120) + (num_(r.paid) ? ' (پرداختی: ' + num_(r.paid) + ' تومان)' : ''), 400); r.updated = nowIso_();
    writeRow_(sh, INV_COLS, r, r._row); audit_('inv-void', r.id, r.name + ' · ' + clip_(b.why, 80) + ' · مبلغ ' + num_(r.total)); try { repSync_(r, []); } catch (er) {} try { invStockSync_(r); } catch (er2) {} return { ok: true, item: invOut_(r) };
  }
  return { ok: false, err: 'notfound' };
}
function qOut_(r) { return { id: r.id, date: r.date, time: r.time, pkey: r.pkey, name: r.name, species: r.species, breed: r.breed, owner: r.owner, phone: r.phone, status: r.status || 'wait', src: r.src, note: r.note }; }
function qList_() { var day = today_(); return { ok: true, today: day, items: readAll_(hsheet_('Queue', Q_COLS), Q_COLS).filter(function (r) { return r.date === day && r.status !== 'cancelled'; }).map(qOut_) }; }
function qAdd_(b, role) {
  var sh = hsheet_('Queue', Q_COLS), v = b.v || {}, day = today_(), pk = /^PT-[A-Z0-9]{5,10}$/.test(String(v.pkey || '')) ? v.pkey : '';
  if (pk) { var ex = readAll_(sh, Q_COLS).filter(function (r) { return r.date === day && r.pkey === pk && r.status !== 'cancelled'; })[0]; if (ex) return { ok: true, item: qOut_(ex), dup: 1 }; }
  var r = { id: 'Q-' + rnd_(6).toUpperCase(), created: nowIso_(), updated: nowIso_(), date: day, time: Utilities.formatDate(new Date(), CFG.tz, 'HH:mm'), pkey: pk, name: clip_(v.name, 40), species: clip_(v.species, 20), breed: clip_(v.breed, 40), owner: clip_(v.owner, 40), phone: String(v.phone || '').replace(/[^0-9+]/g, '').slice(0, 16), status: v.status === 'done' ? 'done' : 'wait', src: role === 'sec' ? 'پذیرش' : 'دکتر', note: clip_(v.note, 200) };
  if (!r.name) return { ok: false, err: 'bad' };
  writeRow_(sh, Q_COLS, r, 0); return { ok: true, item: qOut_(r) };
}
function qSet_(b) {
  var sh = hsheet_('Queue', Q_COLS), rows = readAll_(sh, Q_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) { if (['wait', 'done', 'cancelled'].indexOf(b.status) < 0) return { ok: false, err: 'bad' }; rows[i].status = b.status; rows[i].updated = nowIso_(); writeRow_(sh, Q_COLS, rows[i], rows[i]._row); return { ok: true }; }
  return { ok: false, err: 'notfound' };
}
function qMarkDone_(pt) {   // ویزیت دکتر امروز → در صف «ویزیت شد» (اگر نبود، ساخته می‌شود)
  var sh = hsheet_('Queue', Q_COLS), day = today_(), rows = readAll_(sh, Q_COLS), hit = false;
  rows.forEach(function (r) { if (r.date === day && r.pkey === pt.pkey && r.status === 'wait') { r.status = 'done'; r.updated = nowIso_(); writeRow_(sh, Q_COLS, r, r._row); hit = true; } else if (r.date === day && r.pkey === pt.pkey && r.status === 'done') hit = true; });
  if (!hit) qAdd_({ v: { pkey: pt.pkey, name: pt.name, species: pt.species, breed: pt.breed, owner: pt.owner, phone: pt.phone, status: 'done', note: 'ویزیت دکتر' } }, 'dr');
}
// ---- شمارهٔ پرونده: NM13701، NM13702، … (یک شمارهٔ ثابت برای هر بیمار؛ هرگز تکرار یا بازاستفاده نمی‌شود) ----
var FNO_PREFIX = 'NM', FNO_FIRST = 13701;
function fnoNum_(f) { var m = /^NM(\d+)$/.exec(String(f || '')); return m ? Number(m[1]) : 0; }
function fnoNext_(rows) { var mx = FNO_FIRST - 1; rows.forEach(function (r) { var n = fnoNum_(r.fno); if (n > mx) mx = n; }); return FNO_PREFIX + (mx + 1); }
function fnoOf_(pkey) { var rows = readAll_(hsheet_('Patients', PT_COLS), PT_COLS); for (var i = 0; i < rows.length; i++) if (rows[i].pkey === pkey && rows[i].fno) return rows[i].fno; return ''; }
function fnoBackfill_(sh, rows) {   // به پرونده‌های قبلی (بدون شماره) به ترتیب تاریخ اولین مراجعه شماره می‌دهد
  var need = {}, first = {}, order = [];
  rows.forEach(function (r) { if (r.deleted === '1') return; if (!r.fno) need[r.pkey] = 1; var k = r.created || r.date || ''; if (!(r.pkey in first) || k < first[r.pkey]) first[r.pkey] = k; });
  Object.keys(need).forEach(function (pk) { if (!rows.some(function (r) { return r.pkey === pk && r.fno; })) order.push(pk); });
  if (!order.length) return false;
  order.sort(function (a, b) { return first[a] < first[b] ? -1 : first[a] > first[b] ? 1 : 0; });
  var mx = FNO_FIRST - 1; rows.forEach(function (r) { var n = fnoNum_(r.fno); if (n > mx) mx = n; });
  order.forEach(function (pk) { mx++; rows.forEach(function (r) { if (r.pkey === pk && !r.fno) { r.fno = FNO_PREFIX + mx; writeRow_(sh, PT_COLS, r, r._row); } }); });
  return true;
}
function patList_() {
  var shP = hsheet_('Patients', PT_COLS), all0 = readAll_(shP, PT_COLS); try { fnoBackfill_(shP, all0); } catch (eb) {}
  var rows = all0.filter(function (r) { return r.deleted !== '1'; });
  rows.sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : (x.created < y.created ? 1 : -1); });
  var sm = smsAtMap_('patient'), items = rows.slice(0, 1500).map(patOut_); items.forEach(function (x) { x.smsAt = sm[x.pkey] || ''; });
  return { ok: true, items: items };
}
function sexNeut_(k, x) { x = String(x || ''); return (k === 'sex' ? ['نر', 'ماده'] : k === 'otitle' ? ['خانم', 'آقا'] : ['عقیم', 'غیرعقیم']).indexOf(x) > -1 ? x : ''; }
function patSave_(b) {
  var sh = hsheet_('Patients', PT_COLS), rows = readAll_(sh, PT_COLS), r = null, i, v = b.v || {};
  var name = clip_(v.name, 40); if (!name) return { ok: false, err: 'bad' };
  if (b.id) for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id)) { r = rows[i]; break; }
  if (b.id && !r) return { ok: false, err: 'notfound' };
  if (!r) r = { id: 'V-' + rnd_(7).toUpperCase(), created: nowIso_(), deleted: '' };
  r.pkey = /^PT-[A-Z0-9]{5,10}$/.test(String(v.pkey || '')) ? v.pkey : (r.pkey || 'PT-' + rnd_(6).toUpperCase());
  if (!r.fno) { var ex0 = rows.filter(function (x) { return x.pkey === r.pkey && x.fno; })[0]; r.fno = ex0 ? ex0.fno : fnoNext_(rows); }   // شمارهٔ پرونده: برای بیمار تازه یکی بعدی، برای قدیمی همان قبلی
  r.name = name; r.species = ['سگ', 'گربه', 'پرنده', 'دیگر'].indexOf(v.species) > -1 ? v.species : 'دیگر';
  r.owner = clip_(v.owner, 40); r.phone = String(v.phone || '').replace(/[^0-9+]/g, '').slice(0, 16); r.breed = clip_(v.breed, 40);
  var sib = rows.filter(function (x) { return x.pkey === r.pkey && x.deleted !== '1' && x !== r; });   // مشخصات پت از سایر مراجعه‌های همین پرونده به ارث می‌رسد
  ['birth', 'sex', 'neut', 'otitle'].forEach(function (k) { if (v[k] !== undefined) r[k] = k === 'birth' ? date_(v[k]) : sexNeut_(k, v[k]); else if (!r[k]) { var o = sib.filter(function (x) { return x[k]; })[0]; r[k] = o ? o[k] : ''; } });
  r.date = date_(v.date) || Utilities.formatDate(new Date(), CFG.tz, 'yyyy-MM-dd');
  r.reason = clip_(v.reason, 200); r.note = clip_(v.note, 1500); r.follow = date_(v.follow); r.code = clip_(v.code, 20);
  if (v.fee !== undefined) r.fee = String(v.fee).replace(/[^0-9]/g, '').slice(0, 12);   // زیرساخت هزینه (فعلاً بدون رابط)
  if (v.paid !== undefined) r.paid = v.paid ? '1' : '';
  if (v.pay !== undefined) r.pay = clip_(v.pay, 20);
  r.updated = nowIso_(); writeRow_(sh, PT_COLS, r, r._row || 0);
  try { clientSync_(r, rows); } catch (ec) {}   // v46: دفتر مراجعین (هر سرپرست یک ردیف)
  if (!b.id && !sib.length) { try { msgAutoNow_('reg', r.pkey); } catch (em) {} }   // پیام «ثبت پرونده» اگر حالتش خودکار باشد
  if (b.role === 'dr' && r.note && r.date === today_()) { try { qMarkDone_(r); } catch (eq) {} }
  return { ok: true, item: patOut_(r) };
}
// ======================= v46: دفتر مراجعین (شیت Clients): هر سرپرست یک ردیف، حتی اگر پرونده‌اش بعداً حذف شود می‌ماند =======================
var CL_COLS = ['key', 'owner', 'phone', 'pets', 'fnos', 'visits', 'first', 'last', 'updated'];
function clKey_(x) { var p = String(x.phone || '').replace(/[^0-9]/g, ''); if (p) return p.slice(-10); var o = norm_(x.owner || x.name); return o ? 'N:' + o : ''; }
function clBuild_(key, all) {
  var mine = all.filter(function (x) { return x.deleted !== '1' && clKey_(x) === key; }); if (!mine.length) return null;
  mine.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  var pets = [], fnos = [], lastRow = mine[mine.length - 1];
  mine.forEach(function (x) { var pn = x.name + (x.species ? ' (' + x.species + ')' : ''); if (pets.indexOf(pn) < 0) pets.push(pn); if (x.fno && fnos.indexOf(x.fno) < 0) fnos.push(x.fno); });
  return { key: key, owner: lastRow.owner || '', phone: lastRow.phone || '', pets: pets.join('، '), fnos: fnos.join('، '), visits: String(mine.length), first: mine[0].date, last: lastRow.date, updated: nowIso_() };
}
function clientSync_(r, rows) {
  var key = clKey_(r); if (!key) return; var all = rows.indexOf(r) > -1 ? rows : rows.concat([r]), o = clBuild_(key, all); if (!o) return;
  var sh = hsheet_('Clients', CL_COLS), ex = readAll_(sh, CL_COLS).filter(function (x) { return x.key === key; })[0];
  writeRow_(sh, CL_COLS, o, ex ? ex._row : 0);
}
function clientsBackfill() {   // یک بار از ویرایشگر اجرا کنید: همهٔ پرونده‌های قبلی را در شیت Clients می‌ریزد
  var all = readAll_(hsheet_('Patients', PT_COLS), PT_COLS), keys = {}, sh = hsheet_('Clients', CL_COLS), ex = {}, n = 0;
  readAll_(sh, CL_COLS).forEach(function (x) { ex[x.key] = x; });
  all.forEach(function (x) { var k = clKey_(x); if (k) keys[k] = 1; });
  Object.keys(keys).forEach(function (k) { var o = clBuild_(k, all); if (!o) return; writeRow_(sh, CL_COLS, o, ex[k] ? ex[k]._row : 0); n++; });
  try { SpreadsheetApp.getUi().alert('دفتر مراجعین ساخته شد: ' + n + ' سرپرست.'); } catch (e) {}
  return n;
}
function patPatient_(b) {
  var sh = hsheet_('Patients', PT_COLS), rows = readAll_(sh, PT_COLS), v = b.v || {}, n = 0, i;
  var name = clip_(v.name, 40); if (!name || !/^PT-[A-Z0-9]{5,10}$/.test(String(b.pkey || ''))) return { ok: false, err: 'bad' };
  var species = ['سگ', 'گربه', 'پرنده', 'دیگر'].indexOf(v.species) > -1 ? v.species : 'دیگر';
  for (i = 0; i < rows.length; i++) if (rows[i].pkey === b.pkey && rows[i].deleted !== '1') {
    rows[i].name = name; rows[i].species = species; rows[i].owner = clip_(v.owner, 40); rows[i].phone = String(v.phone || '').replace(/[^0-9+]/g, '').slice(0, 16); rows[i].breed = clip_(v.breed, 40);
    if (v.birth !== undefined) rows[i].birth = date_(v.birth); if (v.sex !== undefined) rows[i].sex = sexNeut_('sex', v.sex); if (v.neut !== undefined) rows[i].neut = sexNeut_('neut', v.neut); if (v.otitle !== undefined) rows[i].otitle = sexNeut_('otitle', v.otitle);
    rows[i].updated = nowIso_(); writeRow_(sh, PT_COLS, rows[i], rows[i]._row); n++;
  }
  return n ? { ok: true, n: n } : { ok: false, err: 'notfound' };
}
function patDel_(b) {
  var sh = hsheet_('Patients', PT_COLS), rows = readAll_(sh, PT_COLS), i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) { rows[i].deleted = '1'; rows[i].updated = nowIso_(); writeRow_(sh, PT_COLS, rows[i], rows[i]._row); audit_('pt-del', rows[i].pkey, rows[i].name + ' · ' + rows[i].date); return { ok: true }; }
  return { ok: false, err: 'notfound' };
}
function petReqSet_(b) {
  var sh = hsheet_('PetReqs', PR_COLS), rows = readAll_(sh, PR_COLS), r = null, i;
  for (i = 0; i < rows.length; i++) if (rows[i].id === String(b.id || '')) { r = rows[i]; break; }
  if (!r) return { ok: false, err: 'notfound' };
  if (b.status !== undefined) { if (PR.statuses.indexOf(b.status) < 0) return { ok: false, err: 'bad' }; r.status = b.status; }
  if (b.code !== undefined) r.code = clip_(b.code, 20);
  r.updated = nowIso_(); writeRow_(sh, PR_COLS, r, r._row);
  return { ok: true };
}


// ======================= ظاهر جدول‌ها (رنگ، عنوان فارسی، عرض ستون‌ها) =======================
// عنوان‌ها فقط برچسب‌اند؛ سرور ستون‌ها را با ترتیبشان می‌خواند، پس تغییر عنوان به داده‌ها آسیبی نمی‌زند.
// ردیف اول را عوض نکنید و ستون‌ها را جابه‌جا نکنید.
var lastLookError_ = '';
var STATUS_COLORS = {
  pending: ['#fdf1da', '#8a5a0d'], approved: ['#e2f4ea', '#12684a'], done: ['#e7eefb', '#1f5aa6'], rejected: ['#fde8e6', '#b3382c'],
  'new': ['#fdf1da', '#8a5a0d']
};
var LOOK = {
  Spins: { color: '#d97706', labels: ['زمان', 'کد', 'جایزه', 'انقضا', 'دستگاه', 'استفاده شد؟', 'زمان استفاده'], widths: [150, 120, 190, 110, 130, 100, 150], clip: [5] },
  Pets: { color: '#1f5aa6', labels: ['شمارهٔ شناسنامه (کد پت)', 'کلید لینک (محرمانه)', 'نام', 'نام انگلیسی', 'سرپرست', 'سرپرست دوم (قدیمی)', 'گونه', 'نژاد', 'نژاد (انگلیسی)', 'تاریخ تولد', 'برنامهٔ واکسن (داده)', 'رضایت (۱=بله)', 'ساخته شد', 'ویرایش', 'حذف‌شده؟ (۱=بله)', 'کد اصالت', 'جنسیت', 'وضعیت عقیم‌سازی', 'تلفن سرپرست (محرمانه، فقط آرشیو)', 'رضایت پیامک یادآوری (۱=بله)'],
    widths: [130, 140, 110, 110, 130, 110, 80, 110, 120, 100, 120, 90, 150, 150, 90, 100, 90, 130, 150, 120], clip: [2, 11], gray: [2, 11], green: [1, 16], del: 15 },
  Patients: { color: '#0e7490', labels: ['شناسهٔ مراجعه', 'شناسهٔ بیمار', 'ثبت شد', 'ویرایش', 'تاریخ مراجعه', 'نام پت', 'گونه', 'نژاد', 'سرپرست', 'تلفن (محرمانه)', 'دلیل / تشخیص', 'یادداشت', 'تاریخ پیگیری', 'کد شناسنامه', 'حذف‌شده؟ (۱=بله)', 'هزینه (تومان)', 'پرداخت‌شده؟ (۱=بله)', 'روش پرداخت', 'شمارهٔ پرونده'],
    widths: [110, 100, 150, 150, 100, 110, 80, 110, 130, 130, 200, 260, 100, 110, 90, 110, 110, 110, 120], clip: [12], gray: [2, 3, 4, 14], del: 15 },
  Clients: { color: '#0369a1', labels: ['کلید (تلفن)', 'سرپرست', 'تلفن (محرمانه)', 'پت‌ها', 'شمارهٔ پرونده‌ها', 'تعداد مراجعه', 'اولین مراجعه', 'آخرین مراجعه', 'ویرایش'], widths: [120, 150, 130, 240, 170, 90, 110, 110, 150], gray: [1, 9] },
  Payments: { color: '#15803d', labels: ['شناسه', 'زمان دریافت', 'روز', 'شناسهٔ فاکتور', 'شناسهٔ بیمار', 'نام پت', 'مبلغ (تومان)', 'روش', 'دریافت‌کننده', 'شناسهٔ کاربر'], widths: [100, 150, 100, 110, 100, 120, 120, 100, 130, 100], gray: [1, 4, 5, 10] },
  Activity: { color: '#475569', labels: ['روز', 'ساعت', 'نوع', 'شناسه', 'نام'], widths: [100, 80, 80, 120, 140], gray: [1, 2, 3] },
  Services: { color: '#7c3aed', labels: ['شناسه', 'خدمت', 'قیمت (تومان)', 'فعال؟ (۱=بله)', 'ترتیب', 'ویرایش'], widths: [100, 220, 140, 100, 70, 150], gray: [1, 6] },
  Invoices: { color: '#be123c', labels: ['شناسهٔ فاکتور', 'ثبت شد', 'ویرایش', 'تاریخ', 'شناسهٔ بیمار', 'شناسهٔ مراجعه', 'نام پت', 'سرپرست', 'تلفن', 'ردیف‌ها (JSON)', 'جمع', 'تخفیف', 'مبلغ نهایی', 'وضعیت', 'پرداخت‌شده', 'روش پرداخت', 'زمان پرداخت', 'توضیح', 'مالیات (تومان)'],
    widths: [110, 150, 150, 100, 100, 100, 110, 120, 120, 260, 100, 90, 110, 100, 110, 110, 150, 200, 110], clip: [10], gray: [2, 3, 5, 6] },
  Repeats: { color: '#0f766e', labels: ['شناسه', 'ثبت شد', 'ویرایش', 'تاریخ تکرار', 'شناسهٔ بیمار', 'شمارهٔ پرونده', 'نام پت', 'سرپرست', 'تلفن', 'خدمت', 'فاکتور', 'وضعیت (wait=منتظر یادآور)', 'توضیح', 'حذف‌شده؟ (۱=بله)'],
    widths: [100, 150, 150, 110, 100, 110, 110, 120, 120, 160, 110, 130, 160, 90], gray: [2, 3, 5, 11], del: 14 },
  Queue: { color: '#a16207', labels: ['شناسه', 'ثبت شد', 'ویرایش', 'تاریخ', 'ساعت ورود', 'شناسهٔ بیمار', 'نام پت', 'گونه', 'نژاد', 'سرپرست', 'تلفن', 'وضعیت', 'منبع', 'توضیح'],
    widths: [100, 150, 150, 100, 80, 100, 110, 80, 100, 120, 120, 100, 90, 200], gray: [2, 3, 6] },
  Appts: { color: '#0e7490', labels: ['شناسهٔ نوبت', 'ثبت شد', 'ویرایش', 'تاریخ نوبت', 'ساعت', 'نام پت', 'گونه', 'نژاد', 'سرپرست', 'تلفن (محرمانه)', 'دلیل', 'یادداشت', 'وضعیت', 'شناسهٔ بیمار', 'حذف‌شده؟ (۱=بله)', 'یادآور پیامکی (۱=بله)'],
    widths: [110, 150, 150, 100, 70, 110, 80, 110, 130, 130, 180, 240, 100, 100, 90, 90], clip: [12], gray: [2, 3, 14], del: 15 },
  SMS: { color: '#b45309', labels: ['زمان', 'شماره', 'نوع', 'متن', 'نتیجه', 'توضیح', 'جزئیات فنی'], widths: [150, 120, 100, 320, 100, 300, 320], clip: [4, 7], gray: [1, 7] },
  Records: { color: '#0f766e', labels: ['شناسه', 'کد پت', 'نوع', 'تاریخ', 'نام', 'برند', 'سریال', 'محل', 'توضیح', 'تکرار', 'روش', 'مدت', 'پایان', 'وزن', 'نوبت بعدی', 'بسته‌شده؟', 'ثبت دکتر؟', 'ساخته شد', 'ویرایش', 'حذف‌شده؟ (۱=بله)', 'منبع (old=سابقهٔ قبلی)'],
    widths: [110, 90, 130, 100, 150, 110, 110, 110, 140, 90, 90, 80, 100, 70, 100, 80, 80, 150, 150, 90, 110], gray: [1], del: 20 },
  Adoptions: { color: '#b36b00', labels: ['کد', 'زمان ثبت', 'وضعیت', 'گونه', 'نام', 'سن', 'جنس', 'عقیم', 'واکسن', 'رفتار', 'دلیل واگذاری', 'شهر', 'تلفن (محرمانه)', 'عکس (داده)', 'یادداشت', 'تاریخ تأیید', 'ویرایش'],
    widths: [110, 150, 100, 80, 110, 90, 80, 80, 80, 220, 220, 130, 130, 70, 150, 100, 150], clip: [14], gray: [14], status: 3, statusList: 'AD',
    note: 'وضعیت را از لیست کشویی انتخاب کنید. ⏳ pending=در انتظار بررسی · ✅ approved=منتشرشده در سایت · 🎉 done=واگذار شد · ❌ rejected=رد شد · 🗑 deleted=حذف' },
  PetReqs: { color: '#7c3aed', labels: ['کد درخواست', 'زمان ثبت', 'وضعیت', 'نام پت', 'گونه', 'صاحب', 'تلفن (محرمانه)', 'تولد', 'توضیح', 'کد شناسنامه', 'ویرایش'],
    widths: [110, 150, 100, 110, 80, 140, 130, 110, 220, 110, 150], status: 3, statusList: 'PR',
    note: 'وضعیت را از لیست کشویی انتخاب کنید. 🆕 new=جدید · ✅ done=شناسنامه صادر شد · ❌ rejected=رد شد · 🗑 deleted=حذف' }
};
function look_(sh, spec) {
  try {
    var n = spec.labels.length, rows = Math.max(sh.getMaxRows() - 1, 1), i;
    try { sh.setRightToLeft(true); } catch (e0) {}
    try { if (!sh.getBandings().length) sh.getRange(1, 1, Math.max(sh.getMaxRows(), 2), n).applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false); } catch (e1) {}
    var h = sh.getRange(1, 1, 1, n);
    h.setValues([spec.labels]).setBackground(spec.color).setFontColor('#ffffff').setFontWeight('bold').setFontSize(11).setHorizontalAlignment('center').setVerticalAlignment('middle');
    sh.setRowHeight(1, 36); sh.setFrozenRows(1);
    for (i = 0; i < n; i++) sh.setColumnWidth(i + 1, spec.widths[i]);
    var body = sh.getRange(2, 1, rows, n);
    body.setVerticalAlignment('middle').setHorizontalAlignment('center').setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
    (spec.clip || []).forEach(function (c) { sh.getRange(2, c, rows, 1).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP); });
    (spec.gray || []).forEach(function (c) { sh.getRange(2, c, rows, 1).setFontColor('#9aa5b1'); });
    (spec.green || []).forEach(function (c) { sh.getRange(2, c, rows, 1).setFontColor('#12684a').setFontWeight('bold'); });
    var rules = [];
    if (spec.status) {
      var sr = sh.getRange(2, spec.status, rows, 1);
      Object.keys(STATUS_COLORS).forEach(function (k) {
        rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextContains(k).setBackground(STATUS_COLORS[k][0]).setFontColor(STATUS_COLORS[k][1]).setRanges([sr]).build());
      });
      try { sh.getRange(1, spec.status).setNote(spec.note || ''); } catch (e2) {}
      try { if (spec.statusList) sr.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(labelsOf_(spec.statusList === 'AD' ? AD_LABEL : PR_LABEL), true).setAllowInvalid(true).build()); } catch (e3) {}
    }
    if (spec.del) {
      var col = String.fromCharCode(64 + spec.del);
      rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$' + col + '2="1"').setFontColor('#b3382c').setBackground('#f8f0ef').setRanges([body]).build());
    }
    if (rules.length) sh.setConditionalFormatRules(rules);
    try { if (!sh.getFilter()) sh.getDataRange().createFilter(); } catch (e4) {}
    lastLookError_ = '';
  } catch (e) { lastLookError_ = String(e); }
}
// از منوی «🐾 سایت دکتر» (بالای شیت) یا از ویرایشگر اسکریپت اجرا کنید؛ ظاهر همهٔ جدول‌ها را به‌روز می‌کند
function testSms() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('آزمایش پیامک', 'شمارهٔ موبایل خودتان را بنویسید (مثل 09123456789):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var out = sendSms_(r.getResponseText(), 'آزمایش پیامک سایت کلینیک دکتر مساوات', 'test', { name: 'آزمایش' });
  ui.alert(out.ok ? 'درخواست ارسال شد (کد ' + out.status + '). اگر پیامک نرسید، شیت «SMS» را ببینید: ستون «پاسخ سرویس‌دهنده» دلیل را می‌نویسد.' : 'ارسال ناموفق: ' + (out.err || '') + ' ' + (out.msg || ''));
}
function formatSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), done = [];
  try { hsheet_('Patients', PT_COLS); hsheet_('SMS', SMS_COLS); hsheet_('Activity', ACT_COLS); hsheet_('Appts', AP_COLS); svSheet_(); hsheet_('Invoices', INV_COLS); hsheet_('Queue', Q_COLS); hsheet_('Repeats', REP_COLS); hsheet_('Payments', PAY_COLS); hsheet_('Clients', CL_COLS); } catch (ee) { lastLookError_ = 'ensure: ' + String(ee); }   // ساخت تب‌های جدید حتی قبل از اولین استفاده
  try { migrate_(ss); } catch (em) { lastLookError_ = 'migrate: ' + String(em); }
  [['Pets', PET_COLS], ['SMS', SMS_COLS], ['Patients', PT_COLS], ['Activity', ACT_COLS], ['Appts', AP_COLS], ['Invoices', INV_COLS], ['Queue', Q_COLS], ['Repeats', REP_COLS], ['Records', REC_COLS], ['Adoptions', AD_COLS], ['PetReqs', PR_COLS]].forEach(function (x) { try { convDates_(x[0], x[1]); } catch (ec) { lastLookError_ = 'dates: ' + String(ec); } });
  Object.keys(LOOK).forEach(function (name) {
    var sh = ss.getSheetByName(name);
    if (sh) { look_(sh, LOOK[name]); done.push(name); }
  });
  guideSheet_();
  return done;
}


// ======================= اطلاع‌رسانی به دکتر (ایمیل و ربات بله) =======================
// هر دو اختیاری‌اند؛ اگر مقدارشان در Script Properties نباشد، چیزی ارسال نمی‌شود:
//   NOTIFY_EMAIL  ایمیل دکتر (برای نوتیف در گوشی)
//   BALE_TOKEN    توکن ربات بله (از @botfather در بله)
//   BALE_CHAT     شناسهٔ عددی چت دکتر با ربات
// خطا در ارسال هرگز ثبت درخواست را خراب نمی‌کند.
function notify_(subject, text) {
  var res = { email: false, bale: false, err: '' };
  try {
    var to = prop_('NOTIFY_EMAIL');
    if (to) { MailApp.sendEmail(to, subject, text + '\n\n— سایت دکتر نیلوفر مساوات'); res.email = true; }
  } catch (e1) { res.err += 'email: ' + String(e1).slice(0, 80) + ' '; }
  try {
    var tk = prop_('BALE_TOKEN'), chat = prop_('BALE_CHAT');
    if (tk && chat) {
      var r = UrlFetchApp.fetch('https://tapi.bale.ai/bot' + tk + '/sendMessage', { method: 'post', contentType: 'application/json', payload: JSON.stringify({ chat_id: chat, text: subject + '\n\n' + text }), muteHttpExceptions: true });
      res.bale = r.getResponseCode() === 200;
      if (!res.bale) res.err += 'bale: ' + r.getResponseCode() + ' ';
    }
  } catch (e2) { res.err += 'bale: ' + String(e2).slice(0, 80) + ' '; }
  return res;
}
// یک‌بار از ویرایشگر اسکریپت اجرا کنید: هم اجازهٔ دسترسی به ایمیل را می‌گیرد، هم پیام آزمایشی می‌فرستد
function testNotify() {
  if (!prop_('NOTIFY_EMAIL') && !(prop_('BALE_TOKEN') && prop_('BALE_CHAT'))) throw new Error('اول NOTIFY_EMAIL (یا BALE_TOKEN و BALE_CHAT) را در Script Properties بسازید.');
  var r = notify_('✅ آزمایش اطلاع‌رسانی', 'اگر این پیام را می‌بینید، اطلاع‌رسانی درست کار می‌کند.');
  Logger.log(JSON.stringify(r));
  return r;
}


// ======================= اصالت شناسنامه =======================
// کد اصالت: شش نویسه که فقط با رمز سرور (SECRET) از روی کد پت ساخته می‌شود؛ روی شناسنامه چاپ می‌شود و دکتر می‌تواند راستی‌آزمایی کند.
// این کد محرمانه نیست؛ «کلید لینک» محرمانه است و هرگز نباید روی شناسنامه بیاید.
var AUTH_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function authCode_(code) {
  var raw = Utilities.computeHmacSha256Signature('auth|' + String(code || '').toUpperCase(), prop_('SECRET') || 'change-me'), out = '', i;
  for (i = 0; i < 6; i++) out += AUTH_ABC.charAt((raw[i] & 0xff) % 32);
  return out;
}
function verifyPet_(b) {
  var p = findPet_(b.code), auth = String(b.auth || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!p || p.deleted === '1') return { ok: true, valid: false, reason: 'notfound' };
  if (auth !== authCode_(p.code)) return { ok: true, valid: false, reason: 'mismatch' };
  return { ok: true, valid: true, pet: { code: p.code, name: p.name, species: p.species, owner: p.owner, created: String(p.created || '').slice(0, 10) } };
}

// ======================= منوی شیت =======================
function fnoBackfillNow() {
  var sh = hsheet_('Patients', PT_COLS), rows = readAll_(sh, PT_COLS);
  try { fnoBackfill_(sh, rows); } catch (e) { SpreadsheetApp.getUi().alert('خطا: ' + e); return; }
  SpreadsheetApp.getUi().alert('✅ به پرونده‌های بدون شماره، شماره داده شد (NM13701 به بعد).');
}
function onOpen() {
  try {
    SpreadsheetApp.getUi().createMenu('🐾 سایت دکتر')
      .addItem('📖 راهنمای جدول‌ها', 'openGuide')
      .addItem('📊 خلاصهٔ امروز', 'showSummary')
      .addSeparator()
      .addItem('📝 درخواست‌های شناسنامهٔ جدید', 'goPetReqs')
      .addItem('🏡 واگذاری‌های در انتظار', 'goAdoptions')
      .addItem('🔄 نمایش همهٔ ردیف‌ها', 'clearFilters')
      .addItem('🔎 بررسی اصالت یک شناسنامه', 'checkAuthPrompt')
      .addItem('🌐 باز کردن صفحهٔ دکتر در سایت', 'openDoctorPage')
      .addItem('🔑 نمایش رمز ورود دکتر', 'showDrPass')
      .addSeparator()
      .addItem('🔢 شماره‌دادن به پرونده‌های قبلی', 'fnoBackfillNow')
      .addItem('🎨 زیباسازی جدول‌ها', 'formatSheets')
      .addItem('💾 گرفتن پشتیبان', 'backupNow')
      .addItem('🔔 آزمایش اطلاع‌رسانی', 'testNotify')
      .addItem('📩 آزمایش پیامک', 'testSms')
      .addItem('⏰ فعال‌سازی یادآور خودکار (۱۰ صبح)', 'setupReminderTrigger')
      .addItem('⏹ توقف یادآور خودکار', 'stopReminderTrigger')
      .addItem('📨 ارسال یادآورهای ۳ روز آینده (همین حالا)', 'runRemindersNow')
      .addToUi();
  } catch (e) {}
}
function ui_() { try { return SpreadsheetApp.getUi(); } catch (e) { return null; } }
function say_(title, text) { var u = ui_(); if (u) u.alert(title, text, u.ButtonSet.OK); return text; }
function goSheet_(name, status, emptyMsg) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) return say_('هنوز چیزی نیست', emptyMsg);
  ss.setActiveSheet(sh);
  try {
    var f = sh.getFilter() || sh.getDataRange().createFilter();
    f.setColumnFilterCriteria(3, SpreadsheetApp.newFilterCriteria().whenTextContains(status).build());
  } catch (e) {}
  return name;
}
function goPetReqs() { return goSheet_('PetReqs', 'new', 'هنوز درخواست شناسنامه‌ای ثبت نشده است.'); }
function goAdoptions() { return goSheet_('Adoptions', 'pending', 'هنوز درخواست واگذاری‌ای ثبت نشده است.'); }
function clearFilters() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), n = 0;
  Object.keys(LOOK).forEach(function (name) {
    var sh = ss.getSheetByName(name);
    try { var f = sh && sh.getFilter(); if (f) { for (var c = 1; c <= LOOK[name].labels.length; c++) f.removeColumnFilterCriteria(c); n++; } } catch (e) {}
  });
  return n;
}
function countRows_(name, cols, test) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) return 0;
  return readAll_(sh, cols).filter(test).length;
}
function summary_() {
  var today = day_(new Date());
  var spins = 0, ss = SpreadsheetApp.getActiveSpreadsheet(), sp = ss.getSheetByName(CFG.sheetName);
  if (sp) { var v = sp.getDataRange().getValues(); for (var i = 1; i < v.length; i++) { try { if (day_(new Date(v[i][COL.time])) === today) spins++; } catch (e) {} } }
  return {
    petReqsNew: countRows_('PetReqs', PR_COLS, function (r) { return r.status === 'new'; }),
    adoptPending: countRows_('Adoptions', AD_COLS, function (r) { return r.status === 'pending'; }),
    adoptLive: countRows_('Adoptions', AD_COLS, function (r) { return r.status === 'approved'; }),
    pets: countRows_('Pets', PET_COLS, function (r) { return r.deleted !== '1'; }),
    recs: countRows_('Records', REC_COLS, function (r) { return r.deleted !== '1'; }),
    spinsToday: spins
  };
}
function showSummary() {
  var m = summary_();
  say_('📊 خلاصهٔ امروز', '📝 درخواست شناسنامهٔ جدید: ' + m.petReqsNew + '\n🏡 واگذاری در انتظار تأیید: ' + m.adoptPending + '\n🏡 واگذاری منتشرشده: ' + m.adoptLive + '\n📒 شناسنامه‌های فعال: ' + m.pets + '\n💉 ثبت‌های دفترچه: ' + m.recs + '\n🎁 چرخش چرخ امروز: ' + m.spinsToday);
  return m;
}
function checkAuthPrompt() {
  var u = ui_(); if (!u) return '';
  var a = u.prompt('بررسی اصالت شناسنامه', 'کد پت را بنویسید (مثل NM-1234):', u.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== u.Button.OK) return '';
  var b = u.prompt('بررسی اصالت شناسنامه', 'کد اصالت روی شناسنامه را بنویسید (۶ نویسه):', u.ButtonSet.OK_CANCEL);
  if (b.getSelectedButton() !== u.Button.OK) return '';
  var r = verifyPet_({ code: a.getResponseText(), auth: b.getResponseText() });
  if (r.valid) return say_('✅ شناسنامه معتبر است', 'نام پت: ' + r.pet.name + ' (' + r.pet.species + ')\nصاحب: ' + (r.pet.owner || '—') + '\nتاریخ صدور: ' + (r.pet.created || '—'));
  return say_('❌ معتبر نیست', r.reason === 'notfound' ? 'شناسنامه‌ای با این کد پیدا نشد.' : 'کد اصالت با این شناسنامه نمی‌خواند؛ اشتباه تایپی یا شناسنامهٔ تقلبی.');
}
function backupNow() {
  var name = 'پشتیبان سایت دکتر — ' + day_(new Date());
  var f = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId()).makeCopy(name);
  say_('💾 پشتیبان ساخته شد', 'نام فایل در Google Drive:\n' + name);
  return f.getUrl();
}

// ======================= برگهٔ راهنما =======================
var GUIDE = [
  ['📖 راهنمای شیت سایت دکتر نیلوفر مساوات', 'این شیت پایگاه‌دادهٔ سایت است. بیشتر چیزها خودکار پر می‌شوند و لازم نیست دستی ویرایش کنید. کارهای روزانه را از صفحهٔ دکتر در سایت (drniloofarmosavat.ir/dr) انجام دهید و این شیت را بیشتر برای دیدن و پشتیبان‌گیری به کار ببرید.'],
  ['⚠️ چهار قانون مهم', '۱) ردیف اول (عنوان ستون‌ها) و ترتیب ستون‌ها را عوض نکنید.\n۲) ستون‌های خاکستری (کلید، داده‌های فنی) را دستی ویرایش نکنید.\n۳) برای حذف یک ردیف، آن را از صفحهٔ دکتر در سایت حذف کنید؛ ردیف را پاک نکنید.\n۴) مقدار SECRET را در Script properties عوض نکنید؛ با عوض‌شدنش همهٔ کدهای اصالتِ چاپ‌شدهٔ قبلی بی‌اعتبار می‌شود.'],
  ['Pets — شناسنامه‌ها', 'هر ردیف یک پت است. ستون اول («شمارهٔ شناسنامه») همان کد پت است، مثل NM-1234، و ستون آخر (سبز) «کد اصالت» شش‌نویسه‌ای است که روی شناسنامه چاپ می‌شود. «کلید لینک» محرمانه است و مثل رمز عمل می‌کند؛ به کسی نشان ندهید. «رضایت» یعنی صاحب پت اجازهٔ ذخیرهٔ اطلاعات را داده است. ردیف قرمز کم‌رنگ یعنی حذف‌شده.'],
  ['Records — ثبت‌های دفترچه', 'واکسن، ضدانگل، ویزیت، وزن و بقیه. هر ردیف به یک «کد پت» وصل است. «نوبت بعدی» یادآوری را می‌سازد. «ثبت دکتر؟» اگر ۱ باشد، فقط دکتر می‌تواند آن را عوض کند. «منبع» اگر old باشد، یعنی سابقهٔ قبلی است (از گفتهٔ صاحب یا دفترچهٔ کاغذی) و در سایت با برچسب «سابقهٔ قبلی» دیده می‌شود.'],
  ['PetReqs — درخواست‌های شناسنامه', 'درخواستی که صاحب پت از سایت فرستاده. وضعیت را می‌شود از لیست کشویی عوض کرد: 🆕 جدید · ✅ شناسنامه صادر شد · ❌ رد شد. صدور از صفحهٔ دکتر ← تب «📝 درخواست‌ها» انجام می‌شود. شمارهٔ تماس فقط دکتر می‌بیند.'],
  ['Adoptions — واگذاری‌ها', 'درخواست واگذاری پت. وضعیت را می‌شود از لیست کشویی عوض کرد: ⏳ در انتظار بررسی · ✅ منتشرشده در سایت · 🎉 واگذار شد · ❌ رد شد. تأیید و عکس از صفحهٔ دکتر ← تب «🏡 واگذاری» انجام می‌شود. آگهی ۶۰ روز بعد از تأیید از سایت پنهان می‌شود.'],
  ['Spins — چرخ هدیه', 'نتیجهٔ چرخش‌ها و کد جایزه‌ها (مثل DM-1234-ABCD). برای استفاده از یک کد، از صفحهٔ دکتر ← تب «🔎 بررسی کد» استفاده کنید.'],
  ['🔎 اصالت شناسنامه', 'روی هر شناسنامه یک «کد اصالت» شش‌نویسه (مثل A7K2Q9) چاپ می‌شود. برای راستی‌آزمایی: منوی «🐾 سایت دکتر ← بررسی اصالت یک شناسنامه»، صفحهٔ دکتر ← تب «🔎 بررسی کد»، یا صفحهٔ عمومی drniloofarmosavat.ir/verify.html (برای مراجعین و دیگران؛ فقط نام و گونهٔ پت را نشان می‌دهد). کد فقط با رمز سرور ساخته می‌شود و نمی‌شود برایش کد جعلی ساخت. اگر نام پت با نام روی شناسنامه نخواند، شناسنامه جعلی است.'],
  ['🎨 رنگ‌ها', 'سبز = منتشرشده · زرد = در انتظار/جدید · آبی = انجام‌شده · قرمز = ردشده یا حذف‌شده.'],
  ['🐾 منوی «سایت دکتر»', 'بالای شیت: راهنما، خلاصهٔ امروز، رفتن به درخواست‌ها و واگذاری‌های جدید، بررسی اصالت، باز کردن صفحهٔ دکتر، نمایش رمز ورود دکتر، زیباسازی جدول‌ها، گرفتن پشتیبان و آزمایش اطلاع‌رسانی. اگر منو دیده نشد، صفحه را یک بار ببندید و باز کنید.']
];
function guideSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('📖 راهنما');
  if (!sh) sh = ss.insertSheet('📖 راهنما', 0);
  try {
    sh.clear();
    var rows = GUIDE.map(function (g) { return [g[0], g[1]]; });
    sh.getRange(1, 1, rows.length, 2).setValues(rows);
    sh.setRightToLeft(true); sh.setColumnWidth(1, 240); sh.setColumnWidth(2, 640);
    var all = sh.getRange(1, 1, rows.length, 2);
    all.setVerticalAlignment('top').setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP).setFontSize(11);
    sh.getRange(1, 1, rows.length, 1).setFontWeight('bold').setBackground('#eef4fb').setFontColor('#1f5aa6');
    sh.getRange(1, 1, 1, 2).setBackground('#1f5aa6').setFontColor('#ffffff').setFontSize(13);
    sh.getRange(2, 1, 1, 2).setBackground('#fff4de');
    sh.getRange(rows.length + 2, 1).setValue('🌐 صفحهٔ دکتر');
    sh.getRange(rows.length + 2, 2).setFormula('=HYPERLINK("' + SITE + '/dr","باز کردن صفحهٔ دکتر در سایت")');
    sh.getRange(rows.length + 3, 1).setValue('🌐 سایت');
    sh.getRange(rows.length + 3, 2).setFormula('=HYPERLINK("' + SITE + '","' + SITE + '")');
    sh.getRange(rows.length + 2, 1, 2, 1).setFontWeight('bold').setFontColor('#1f5aa6');
    for (var i = 1; i <= rows.length; i++) sh.setRowHeight(i, i === 1 ? 70 : 96);
    sh.setTabColor('#1f5aa6');
  } catch (e) { lastLookError_ = 'guide: ' + String(e); }
  return sh;
}
function openGuide() { var sh = guideSheet_(); try { SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(sh); } catch (e) {} return sh.getName(); }

var SITE = 'https://drniloofarmosavat.ir';
// پنجرهٔ کوچک با لینک؛ شیت نمی‌تواند خودش مرورگر را باز کند، پس لینک نشان می‌دهد
function openDoctorPage() {
  var u = ui_(); if (!u) return SITE + '/dr';
  var html = HtmlService.createHtmlOutput('<div style="font:15px sans-serif;direction:rtl;text-align:right;padding:6px"><p>صفحهٔ دکتر (ثبت شناسنامه، درخواست‌ها، واگذاری‌ها):</p><p><a href="' + SITE + '/dr" target="_blank" style="font-size:17px">باز کردن صفحهٔ دکتر</a></p><p>سایت: <a href="' + SITE + '" target="_blank">' + SITE + '</a></p></div>').setWidth(380).setHeight(190);
  u.showModalDialog(html, '🌐 سایت دکتر');
  return SITE + '/dr';
}


// ======================= اصالت‌سنجی عمومی (بدون ورود) =======================
// هر کس با کد پت و کد اصالت چاپ‌شده روی شناسنامه می‌تواند بپرسد «این شناسنامه واقعی است؟».
// فقط نام و گونهٔ پت و تاریخ صدور برمی‌گردد؛ نام صاحب و تلفن هرگز.
// محافظ حدس‌زدن: بعد از ۵ تلاش اشتباه برای یک کد، همان کد یک ساعت قفل می‌شود؛ و کل سایت ساعتی ۱۲۰ بررسی.
function verifyPublic_(b) {
  var cache = CacheService.getScriptCache(), code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9\-]/g, '').slice(0, 12);
  var hk = 'vph' + Utilities.formatDate(new Date(), CFG.tz, 'yyyyMMddHH'), hn = Number(cache.get(hk) || 0);
  if (hn >= 120) return { ok: false, err: 'busy' };
  var ck = 'vpc' + code, cn = Number(cache.get(ck) || 0);
  if (cn >= 5) return { ok: false, err: 'locked' };
  cache.put(hk, String(hn + 1), 3600);
  var r = verifyPet_({ code: code, auth: b.auth });
  if (!r.valid) { cache.put(ck, String(cn + 1), 3600); return { ok: true, valid: false }; }
  cache.remove(ck);
  return { ok: true, valid: true, pet: { name: r.pet.name, species: r.pet.species, created: r.pet.created } };
}

// رمز ورود دکتر را روی شیت نمی‌نویسیم (نسخهٔ پشتیبان و اشتراک‌گذاری شیت آن را لو می‌دهد)؛ فقط با این گزینه نشان داده می‌شود.
function showDrPass() {
  var pw = prop_('DR_PASS');
  if (!pw) return say_('🔑 رمز ورود دکتر', 'هنوز رمزی تعیین نشده است. در Project Settings ← Script properties مقدار DR_PASS را بسازید.');
  return say_('🔑 رمز ورود دکتر', 'آدرس: ' + SITE + '/dr\nرمز: ' + pw + '\n\nبرای عوض‌کردن رمز: Project Settings ← Script properties ← DR_PASS');
}


// ======================= وضعیت با آیکون و فارسی =======================
// داخل سلول مثلاً «⏳ در انتظار · pending» نوشته می‌شود؛ سرور فقط کلمهٔ انگلیسی را می‌شناسد، پس آیکون و فارسی آزادند.
var AD_LABEL = { pending: '⏳ در انتظار · pending', approved: '✅ منتشرشده · approved', done: '🎉 واگذار شد · done', rejected: '❌ رد شد · rejected', deleted: '🗑 حذف‌شده · deleted' };
var PR_LABEL = { 'new': '🆕 جدید · new', done: '✅ شناسنامه صادر شد · done', rejected: '❌ رد شد · rejected', deleted: '🗑 حذف‌شده · deleted' };
function normStatus_(v) { var m = /(pending|approved|done|rejected|deleted|new)/.exec(String(v || '')); return m ? m[1] : String(v || ''); }
function statusLabel_(map, st) { return map[st] || String(st || ''); }
function labelsOf_(map) { return Object.keys(map).map(function (k) { return map[k]; }); }
// یک‌بار اجرا می‌شود (در زیباسازی): وضعیت‌های قدیمی را به شکل جدید درمی‌آورد و برای پت‌های قدیمی کد اصالت را پر می‌کند
function migrate_(ss) {
  var sh = ss.getSheetByName('Adoptions'), i, v, n;
  [['Adoptions', AD_COLS, AD_LABEL], ['PetReqs', PR_COLS, PR_LABEL]].forEach(function (x) {
    var s2 = ss.getSheetByName(x[0]); if (!s2) return;
    n = s2.getLastRow() - 1; if (n < 1) return;
    var rng = s2.getRange(2, 3, n, 1); v = rng.getValues();
    rng.setValues(v.map(function (r) { return [statusLabel_(x[2], normStatus_(r[0]))]; }));
  });
  var ps = ss.getSheetByName('Pets');
  if (ps) {
    n = ps.getLastRow() - 1;
    if (n >= 1) {
      var codes = ps.getRange(2, 1, n, 1).getValues(), crng = ps.getRange(2, 16, n, 1);
      crng.setValues(codes.map(function (r) { return [r[0] ? authCode_(r[0]) : '']; }));
    }
    // پت‌هایی که سابقهٔ عقیم‌سازی دارند و وضعیتشان خالی است، «عقیم‌شده» می‌شوند
    try {
      var recs = readAll_(hsheet_('Records', REC_COLS), REC_COLS), done = {};
      recs.forEach(function (r) { if (r.type === 'عقیم‌سازی' && r.deleted !== '1') done[r.code] = 1; });
      var allp = readAll_(ps, PET_COLS);
      allp.forEach(function (p2) { if (p2.deleted !== '1' && !p2.neut && done[p2.code]) { p2.neut = 'عقیم‌شده'; writeRow_(ps, PET_COLS, p2, p2._row); } });
    } catch (en) { lastLookError_ = 'neut: ' + String(en); }
  }
}
