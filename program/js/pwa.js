/* PWA: تسجيل الـservice worker، شريط الجهاز/النسخة الاحتياطية، التحديث، وتنبيه قاعدة الأسعار القديمة */
(function (root) {
  'use strict';
  var BUILD = root.SF_BUILD || 'dev';
  var STALE_DAYS = 30;
  var doc = document;
  var bar = null, rows = {};

  function el(tag, cls, txt) { var e = doc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function btn(txt, fn, cls) { var b = el('button', 'sfpb-btn' + (cls ? ' ' + cls : ''), txt); b.type = 'button'; b.onclick = fn; return b; }

  function ensureBar() {
    if (bar) return bar;
    bar = el('div'); bar.id = 'sfPwaBar';
    var body = doc.body || doc.documentElement;
    body.insertBefore(bar, body.firstChild);
    return bar;
  }
  function row(name, cls) {
    if (rows[name]) return rows[name];
    var r = el('div', 'sfpb-row' + (cls ? ' ' + cls : ''));
    ensureBar().appendChild(r);
    rows[name] = r;
    return r;
  }
  function hide(name) { if (rows[name]) { rows[name].remove(); delete rows[name]; } }

  /* إعادة بناء الشريط باللغة الحالية — الشريط بيتبني مرة واحدة وقت الإقلاع قبل ما اللغة تتطبق */
  root.SF_PWA_RELANG = function () {
    try { hide('data'); dataRow(); } catch (e) {}
  };

  /* ---------- شريط الجهاز + النسخة الاحتياطية ---------- */
  function dataRow() {
    var r = row('data');
    r.appendChild(el('span', 'sfpb-txt', (window.SF_T2 ? SF_T2('بياناتك على الجهاز ده — اعمل نسخة احتياطية قبل ما تغيّر جهاز.', 'Your data lives on this device — take a backup before you change devices.') : 'بياناتك على الجهاز ده — اعمل نسخة احتياطية قبل ما تغيّر جهاز.')));
    r.appendChild(btn((window.SF_T2 ? SF_T2('نسخة احتياطية', 'Backup') : 'نسخة احتياطية'), function () {
      var res = root.SF_BACKUP.exportFile('manual');
      r.querySelector('.sfpb-note') && r.querySelector('.sfpb-note').remove();
      var n = el('span', 'sfpb-note ok', (window.SF_T2 ? SF_T2('نزل ملف: ', 'Downloaded: ') : 'نزل ملف: ') + res.file + ' (' + res.keys + (window.SF_T2 ? SF_T2(' مفتاح)', ' keys)') : ' مفتاح)'));
      r.appendChild(n);
    }));
    var fileIn = el('input'); fileIn.type = 'file'; fileIn.accept = '.json,application/json'; fileIn.style.display = 'none';
    fileIn.onchange = function () {
      var f = fileIn.files && fileIn.files[0]; if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        var p = root.SF_BACKUP.parse(String(fr.result || ''));
        if (!p.ok) { alert(p.reason); fileIn.value = ''; return; }
        var keys = Object.keys(p.data.keys).length;
        var when = (p.data.created_at || '').slice(0, 16).replace('T', ' ');
        var _q = window.SF_T2 ? SF_T2('استيراد نسخة احتياطية فيها ' + keys + ' مفتاح (اتعملت ' + when + ').\nهيتم استبدال البيانات الحالية على الجهاز.',
          'Import a backup with ' + keys + ' keys (created ' + when + ').\nThis replaces the data on this device.') : 'Import backup';
        if (!confirm(_q)) { fileIn.value = ''; return; }
        var n = root.SF_BACKUP.restore(p.data, 'replace');
        alert((window.SF_T2 ? SF_T2('تم استيراد ', 'Imported ') : 'تم استيراد ') + n + (window.SF_T2 ? SF_T2(' مفتاح. هيعيد التحميل.', ' keys. The page will reload.') : ' مفتاح. هيعيد التحميل.'));
        location.reload();
      };
      fr.readAsText(f);
    };
    r.appendChild(fileIn);
    r.appendChild(btn((window.SF_T2 ? SF_T2('استيراد', 'Import') : 'استيراد'), function () { fileIn.click(); }, 'ghost'));
    if (!root.SF_BACKUP.hasData()) {
      var m = el('div', 'sfpb-row sub');
      m.appendChild(el('span', 'sfpb-txt', (window.SF_T2 ? SF_T2('مفيش بيانات مشاريع على الجهاز ده. لو كنت بتستخدم نسخة الإكستنشن، صدّر منها بـ«نسخة احتياطية» واستورد الملف هنا.', 'No project data on this device. If you use the extension, export a backup there and import the file here.') : 'مفيش بيانات مشاريع على الجهاز ده. لو كنت بتستخدم نسخة الإكستنشن، صدّر منها بـ«نسخة احتياطية» واستورد الملف هنا.')));
      ensureBar().appendChild(m);
      rows.migrate = m;
    }
  }

  /* ---------- تنبيه قاعدة الأسعار القديمة ---------- */
  function staleness() {
    var rel = root.SF_PRICES && root.SF_PRICES.releaseInfo ? root.SF_PRICES.releaseInfo() : null;
    if (!rel || !rel.newest_price_date) return;
    var d = new Date(rel.newest_price_date + 'T00:00:00');
    var days = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (days <= STALE_DAYS) return;
    var r = row('stale');
    r.appendChild(el('span', 'sfpb-txt warn',
      'قاعدة الأسعار من إصدار ' + rel.release + ' — أحدث سعر فيها بتاريخ ' + rel.newest_price_date + ' (أقدم من ' + STALE_DAYS + ' يوم). ' +
      'الأسعار دي مش أسعار النهارده؛ عدّلها من لوحة الأسعار أو استنى الإصدار الجديد.'));
  }

  /* ---------- التحديث ---------- */
  var reg = null;
  function checkUpdate() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    fetch('version.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      if (!v || !v.build) return;
      if (String(v.build) !== String(BUILD)) showUpdate(v);
    }).catch(function () {});
  }
  function showUpdate(v) {
    hide('update');
    var r = row('update', 'upd');
    r.appendChild(el('span', 'sfpb-txt', 'فيه تحديث جديد (' + v.build + ').'));
    r.appendChild(btn('تحديث', function () {
      // النسخة الاحتياطية إجبارية قبل التفعيل
      var res = root.SF_BACKUP.exportFile('before-update');
      r.innerHTML = '';
      r.appendChild(el('span', 'sfpb-txt', 'نزّل ملف النسخة الاحتياطية: ' + res.file + ' (' + res.keys + ' مفتاح).'));
      var lab = el('label', 'sfpb-chk');
      var cb = el('input'); cb.type = 'checkbox';
      lab.appendChild(cb); lab.appendChild(el('span', null, 'الملف اتنزّل عندي'));
      r.appendChild(lab);
      var go = btn('فعّل التحديث', function () {
        go.disabled = true;
        if (reg && reg.waiting) { reg.waiting.postMessage({ type: 'SKIP_WAITING' }); }
        else { location.reload(); }
      });
      go.disabled = true;
      cb.onchange = function () { go.disabled = !cb.checked; };
      r.appendChild(go);
    }));
  }
  /* الموقع العام مالوش بيانات محلية → يتحدّث لوحده. نسخة العميل فيها بيانات → تسأل الأول */
  function hasLocalData() {
    try {
      var ks = Object.keys(localStorage);
      for (var i = 0; i < ks.length; i++) {
        if (/^sf-(proj|data|fields|state|vals|input)/.test(ks[i])) return true;
      }
    } catch (e) {}
    return false;
  }
  function registerSw() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (r) {
      reg = r;
      if (r.waiting) { if (hasLocalData()) showUpdate({ build: 'جديد' }); else r.waiting.postMessage({ type: 'SKIP_WAITING' }); }
      r.addEventListener('updatefound', function () {
        var nw = r.installing;
        if (!nw) return;
        nw.addEventListener('statechange', function () {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            if (hasLocalData()) showUpdate({ build: 'جديد' });
            else nw.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    }).catch(function (e) { console.warn('SW', e && e.message); });
    var reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (reloaded) return; reloaded = true; location.reload();
    });
  }

  function init() {
    dataRow();
    var tries = 0;
    (function waitPrices() {
      if (root.SF_PRICES && root.SF_PRICES.releaseInfo && root.SF_PRICES.releaseInfo()) { staleness(); return; }
      if (++tries > 40) return;
      setTimeout(waitPrices, 250);
    })();
    registerSw();
    setTimeout(checkUpdate, 1500);
    setInterval(checkUpdate, 30 * 60 * 1000);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : this);
