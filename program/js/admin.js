/* لوحة إدارة الأسعار — محلية بالكامل، محمية بكلمة سر (هاش فقط، مفيش أي اتصال بسيرفر) */
(function () {
  'use strict';
  var HASH = '3cb104e70cabdd6450f30d99c27110428e0c216b1b250866c72e3c666e3aad2e';
  var KEY = 'sf-admin-ok';
  var W = null;            // نسخة العمل من إصدار البلد
  var ORIG = null;
  var MANIFEST = null;

  function sha256hex(txt) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function unlockScreen() {
    document.getElementById('adGate').hidden = false;
    document.getElementById('adPanel').hidden = true;
    document.getElementById('adPw').focus();
    document.getElementById('adGo').onclick = function () {
      var v = document.getElementById('adPw').value;
      sha256hex(v).then(function (h) {
        if (h === HASH) { sessionStorage.setItem(KEY, '1'); boot(); }
        else { document.getElementById('adMsg').textContent = 'كلمة السر غلط.'; document.getElementById('adMsg').className = 'ad-msg bad'; }
      });
    };
    document.getElementById('adPw').addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('adGo').click(); });
  }
  function boot() {
    document.getElementById('adGate').hidden = true;
    document.getElementById('adPanel').hidden = false;
    fetch('prices/manifest.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (m) {
      MANIFEST = m;
      var eg = (m.releases || []).filter(function (r) { return r.layer === 'country' && r.country === 'EG'; })
        .sort(function (a, b) { return String(b.version).localeCompare(String(a.version)); });
      return fetch('prices/' + eg[0].path, { cache: 'no-store' }).then(function (r) { return r.json(); });
    }).then(function (doc) {
      ORIG = JSON.parse(JSON.stringify(doc));
      W = doc;
      render();
    }).catch(function (e) {
      document.getElementById('adPanel').innerHTML = '<p class="ad-msg bad">مش قادر أقرأ قاعدة الأسعار: ' + (e && e.message || e) + '</p>';
    });
  }
  function render() {
    var p = W.policy || {};
    var h = [];
    h.push('<h2>١. نسب السياسة (مقفولة على المستخدم)</h2>');
    h.push('<div class="ad-grid">');
    [['overheads_pct', 'مصاريف غير مباشرة %'], ['site_prep_pct', 'تجهيز موقع %'], ['risk_pct', 'مخاطر %'], ['price_deviation_alert_pct', 'حد تنبيه الانحراف %']].forEach(function (f) {
      h.push('<label>' + f[1] + '<input type="number" step="any" data-pol="' + f[0] + '" value="' + (p[f[0]] != null ? p[f[0]] : '') + '"></label>');
    });
    h.push('</div><div class="ad-grid">');
    var mo = p.margin_pct_by_operation || {};
    [['construction', 'إنشاء'], ['finishing', 'تشطيبات'], ['maintenance', 'صيانة'], ['supply_only', 'توريد']].forEach(function (o) {
      h.push('<label>هامش ' + o[1] + ' %<input type="number" step="any" data-mar="' + o[0] + '" value="' + (mo[o[0]] != null ? mo[o[0]] : '') + '"></label>');
    });
    h.push('</div>');

    h.push('<h2>٢. الفئات</h2><div class="ad-grid">');
    h.push('<label>مفتوحة (المستخدم يعدّل سعرها)<input type="text" data-cat="open" value="' + ((p.open_categories || []).join(', ')) + '"></label>');
    h.push('<label>مميزة (بالترخيص)<input type="text" data-cat="premium" value="' + ((p.premium_categories || []).join(', ')) + '"></label>');
    h.push('</div>');

    h.push('<h2>٣. البنود (' + (W.items || []).length + ')</h2>');
    h.push('<table class="ad-tbl"><thead><tr><th>البند</th><th>الفئة</th><th>الوحدة</th><th>القيمة</th><th>تاريخ السعر</th><th>المصدر</th><th>الحالة</th></tr></thead><tbody>');
    (W.items || []).forEach(function (it, i) {
      var b = it.benchmark || {};
      h.push('<tr><td>' + it.name_ar + '<div class="ad-id">' + it.id + '</div></td><td>' + it.category + '</td><td>' + it.unit + '</td>' +
        '<td><input type="number" step="any" data-item="' + i + '" data-f="value" value="' + (b.value != null ? b.value : '') + '"></td>' +
        '<td><input type="date" data-item="' + i + '" data-f="price_date" value="' + (b.price_date || '') + '"></td>' +
        '<td><input type="text" data-item="' + i + '" data-f="source_note" value="' + ((b.note_ar || '').slice(0, 60).replace(/"/g, '&quot;')) + '"></td>' +
        '<td>' + (b.status || '') + '</td></tr>');
    });
    h.push('</tbody></table>');

    h.push('<h2>٤. التصدير</h2>');
    h.push('<div class="ad-grid"><label>إصدار جديد (مثال 2027-01)<input type="text" id="adVer" value="' + nextVersion() + '"></label>' +
      '<label>أقدم تاريخ سعر<input type="date" id="adOld" value="' + oldestDate() + '"></label></div>');
    h.push('<div class="ad-row"><button type="button" id="adApply">طبّق التعديلات على نسخة العمل</button>' +
      '<button type="button" id="adExport" class="primary">صدّر الإصدار الجديد (ملفين)</button>' +
      '<button type="button" id="adReset" class="ghost">إرجاع</button></div>');
    h.push('<pre id="adOut" class="ad-out"></pre>');
    document.getElementById('adPanel').innerHTML = h.join('');
    document.getElementById('adApply').onclick = apply;
    document.getElementById('adExport').onclick = exportRelease;
    document.getElementById('adReset').onclick = function () { W = JSON.parse(JSON.stringify(ORIG)); render(); };
  }
  function nextVersion() {
    var d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1;
    return y + '-' + (m < 10 ? '0' + m : m);
  }
  function oldestDate() {
    var o = null;
    (W.items || []).forEach(function (it) { var d = it.benchmark && it.benchmark.price_date; if (d && (!o || d < o)) o = d; });
    return o || '';
  }
  function apply() {
    var p = W.policy = W.policy || {};
    document.querySelectorAll('[data-pol]').forEach(function (i) { p[i.getAttribute('data-pol')] = +i.value; });
    var mo = p.margin_pct_by_operation = p.margin_pct_by_operation || {};
    document.querySelectorAll('[data-mar]').forEach(function (i) { mo[i.getAttribute('data-mar')] = +i.value; });
    var op = document.querySelector('[data-cat="open"]'), pr = document.querySelector('[data-cat="premium"]');
    p.open_categories = op.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    p.premium_categories = pr.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    document.querySelectorAll('[data-item]').forEach(function (i) {
      var it = W.items[+i.getAttribute('data-item')];
      var f = i.getAttribute('data-f');
      it.benchmark = it.benchmark || {};
      if (f === 'value') it.benchmark.value = +i.value;
      else if (f === 'price_date') it.benchmark.price_date = i.value;
      else if (f === 'source_note') it.benchmark.note_ar = i.value;
      it.benchmark.status = 'verified';
      it.benchmark.read_date = new Date().toISOString().slice(0, 10);
    });
    document.getElementById('adOut').textContent = 'تم تطبيق التعديلات على نسخة العمل. لسه ماتصدّرش.';
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    return blob.size;
  }
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
  function exportRelease() {
    apply();
    var ver = document.getElementById('adVer').value.trim();
    var old = document.getElementById('adOld').value;
    if (!/^\d{4}-\d{2}(\.\d+)?$/.test(ver)) { alert('صيغة الإصدار لازم تكون 2027-01 أو 2027-01.1'); return; }
    var now = new Date().toISOString();
    W.release = W.release || {};
    W.release.version = ver;
    W.release.generated_at = now;
    W.release.status = 'published';
    var txt = JSON.stringify(W, null, 1);
    var path = 'EG/prices-EG-' + ver + '.json';
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)).then(function (h) {
      var sha = hex(h);
      var cov = W.coverage || {};
      var rel = {
        layer: 'country', country: 'EG', version: ver, path: path, generated_at: now,
        items_total: (W.items || []).length,
        items_verified: (W.items || []).filter(function (i) { return i.benchmark && i.benchmark.status === 'verified'; }).length,
        items_unverified: (W.items || []).filter(function (i) { return !i.benchmark || i.benchmark.status !== 'verified'; }).length,
        oldest_price_date: old, policy_version: (W.policy && W.policy.version) || '1.1',
        sha256: sha, frozen: false
      };
      var man = JSON.parse(JSON.stringify(MANIFEST));
      man.releases = (man.releases || []).filter(function (r) { return !(r.layer === 'country' && r.country === 'EG' && r.version === ver); });
      man.releases.push(rel);
      man.updated_at = now;
      var mtxt = JSON.stringify(man, null, 1);
      var s1 = download('prices-EG-' + ver + '.json', txt);
      var s2 = download('manifest.json', mtxt);
      document.getElementById('adOut').textContent =
        'نزّل ملفين:\n' + path + '  (' + s1 + ' بايت · sha256 ' + sha.slice(0, 16) + '…)\n' +
        'manifest.json  (' + s2 + ' بايت)\n\n' +
        'خطوات التركيب: حط الملف الأول في مجلد prices/EG/ وجوّه المانيفست في prices/، وبعدين زوّد رقم البناء (version.json + js/version.js) عشان الأجهزة تعرف إن فيه تحديث.';
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    if (sessionStorage.getItem(KEY) === '1') boot(); else unlockScreen();
  });
})();
