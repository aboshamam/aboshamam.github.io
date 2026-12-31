/* مقارنة نسختين — فرق سطر بسطر، أوفلاين.
   المصادر: ملف من جهاز العميل (.txt أو .docx) أو مستند من الأرشيف.
   مفيش أي استنتاج: بيعرض اللي اتغيّر بالحرف. */
(function (root) {
  'use strict';
  var A = { name: '', text: '' }, B = { name: '', text: '' }, HTMLDOCS = null;

  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /* ---------- قراءة ملفات ---------- */
  function readTxt(file, cb) {
    var r = new FileReader();
    r.onload = function () { cb(String(r.result || '')); };
    r.readAsText(file, 'utf-8');
  }
  function readDocx(file, cb) {
    file.arrayBuffer().then(function (buf) {
      var u8 = new Uint8Array(buf);
      // نلاقي word/document.xml جوه zip ونفكّه بـDecompressionStream
      var dv = new DataView(buf), eocd = -1;
      for (var i = u8.length - 22; i >= 0 && i > u8.length - 66000; i--) {
        if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
      }
      if (eocd < 0) { cb(null); return; }
      var cdOff = dv.getUint32(eocd + 16, true), count = dv.getUint16(eocd + 10, true);
      var p = cdOff, found = null;
      for (var n = 0; n < count; n++) {
        if (dv.getUint32(p, true) !== 0x02014b50) break;
        var nameLen = dv.getUint16(p + 28, true), extraLen = dv.getUint16(p + 30, true), commLen = dv.getUint16(p + 32, true);
        var lho = dv.getUint32(p + 42, true);
        var name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nameLen));
        if (name === 'word/document.xml') { found = lho; break; }
        p += 46 + nameLen + extraLen + commLen;
      }
      if (found === null) { cb(null); return; }
      var method = dv.getUint16(found + 8, true);
      var csize = dv.getUint32(found + 18, true);
      var nl = dv.getUint16(found + 26, true), el = dv.getUint16(found + 28, true);
      var start = found + 30 + nl + el;
      var data = u8.subarray(start, start + csize);
      function finish(xmlText) {
        var doc = new DOMParser().parseFromString(xmlText, 'application/xml');
        var ps = doc.getElementsByTagNameNS('*', 'p');
        var lines = [];
        for (var k = 0; k < ps.length; k++) {
          var ts = ps[k].getElementsByTagNameNS('*', 't'), s = '';
          for (var j = 0; j < ts.length; j++) s += ts[j].textContent;
          if (s.trim()) lines.push(s.trim());
        }
        cb(lines.join('\n'));
      }
      if (method === 0) { finish(new TextDecoder('utf-8').decode(data)); return; }
      try {
        var ds = new DecompressionStream('deflate-raw');
        new Response(new Blob([data]).stream().pipeThrough(ds)).text().then(finish).catch(function () { cb(null); });
      } catch (e) { cb(null); }
    }).catch(function () { cb(null); });
  }
  function readFile(file, cb) {
    var low = (file.name || '').toLowerCase();
    if (low.endsWith('.docx')) readDocx(file, cb);
    else readTxt(file, cb);
  }

  /* ---------- الفرق ---------- */
  function lines(t) {
    return String(t || '').replace(/\r\n?/g, '\n').split('\n').map(function (l) { return l.replace(/\s+$/, ''); });
  }
  function diff(aText, bText) {
    var a = lines(aText), b = lines(bText);
    var n = a.length, m = b.length;
    if (n * m > 9000000) return { tooBig: true, a: a, b: b };
    var dp = [], i, j;
    for (i = 0; i <= n; i++) { dp.push(new Int32Array(m + 1)); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
    var out = [], add = 0, del = 0, same = 0;
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { out.push({ t: 'same', x: a[i], la: i + 1, lb: j + 1 }); i++; j++; same++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ t: 'del', x: a[i], la: i + 1 }); i++; del++; }
      else { out.push({ t: 'add', x: b[j], lb: j + 1 }); j++; add++; }
    }
    while (i < n) { out.push({ t: 'del', x: a[i], la: i + 1 }); i++; del++; }
    while (j < m) { out.push({ t: 'add', x: b[j], lb: j + 1 }); j++; add++; }
    return { rows: out, add: add, del: del, same: same, a: a, b: b };
  }

  /* ---------- الواجهة ---------- */
  function slotHtml(id, label, val) {
    /* سطر حالة واحد بس: «مفيش ملف» قبل الاختيار، و«تم اختيار: الاسم» بعده */
    var none = (window.SF_T2 ? SF_T2('لسه مفيش ملف', 'No file yet') : 'لسه مفيش ملف');
    var picked = (window.SF_T2 ? SF_T2('تم اختيار: ', 'Selected: ') : 'تم اختيار: ');
    var has = val && val !== 'لسه مفيش ملف' && val !== 'No file yet';
    return '<div class="cmp-slot"><div class="cmp-h">' + label + '</div>' +
      '<div class="cmp-name" id="cmpName' + id + '"' + (has ? '' : ' hidden') + '>' + (has ? esc(val) : '') + '</div>' +
      '<div class="cmp-pick"><input type="file" id="cmpFile' + id + '" accept=".txt,.docx" class="cmp-hidden">' +
      '<button type="button" class="cmp-choose" data-for="' + id + '">' + (window.SF_T2 ? SF_T2('اختار ملف','Choose file') : 'اختار ملف') + '</button>' +
      '<span class="cmp-picked" id="cmpPicked' + id + '">' + (has ? picked + esc(val) : none) + '</span></div>' +
      '</div>';
  }
  function render() {
    var host = document.getElementById('cmpRoot');
    if (!host) return;
    var h = [];
    h.push('<div class="cmp-wrap">');
    h.push('<h2>' + (window.SF_T2 ? SF_T2('مقارنة نسختين','Compare two versions') : 'مقارنة نسختين') + '</h2>');
    h.push('<p class="cmp-lead">' + (window.SF_T2 ? SF_T2('حطّ النسخة القديمة والنسخة الجديدة — البرنامج يوريك الفرق سطر بسطر: اللي اتشال بالأحمر واللي اتضاف بالأخضر. كل اللي بيتعرض جاي من الملفين نفسهم، مفيش أي استنتاج.','Put the old version and the new version — the program shows the difference line by line: removed lines in red, added lines in green. Everything shown comes from the two files themselves; nothing is inferred.') : 'حطّ النسخة القديمة والنسخة الجديدة — البرنامج يوريك الفرق سطر بسطر: اللي اتشال بالأحمر واللي اتضاف بالأخضر. كل اللي بيتعرض جاي من الملفين نفسهم، مفيش أي استنتاج.') + '</p>');
    h.push('<div class="cmp-slots">' + slotHtml('A', (window.SF_T2 ? SF_T2('النسخة القديمة','Old version') : 'النسخة القديمة'), A.name || (window.SF_T2 ? SF_T2('لسه مفيش ملف','No file yet') : 'لسه مفيش ملف')) + slotHtml('B', (window.SF_T2 ? SF_T2('النسخة الجديدة','New version') : 'النسخة الجديدة'), B.name || (window.SF_T2 ? SF_T2('لسه مفيش ملف','No file yet') : 'لسه مفيش ملف')) + '</div>');
    h.push('<div class="cmp-actions"><button type="button" id="cmpGo">' + (window.SF_T2 ? SF_T2('قارن','Compare') : 'قارن') + '</button><button type="button" id="cmpClear">' + (window.SF_T2 ? SF_T2('تفريغ','Clear') : 'تفريغ') + '</button></div>');
    h.push('<div id="cmpOut"></div>');
    h.push('</div>');
    host.innerHTML = h.join('');
    bind();
  }
  function bind() {
    document.querySelectorAll('.cmp-choose').forEach(function (b) {
      b.onclick = function () { var i = document.getElementById('cmpFile' + b.getAttribute('data-for')); if (i) i.click(); };
    });
    ['A', 'B'].forEach(function (id) {
      var inp = document.getElementById('cmpFile' + id);
      if (!inp) return;
      inp.onchange = function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        readFile(f, function (txt) {
          if (txt == null) { alert(window.SF_T2 ? SF_T2('مش قادر أقرا الملف ده. جرّب ملف .txt.',"Can't read this file. Try a .txt file.") : 'مش قادر أقرا الملف ده. جرّب ملف .txt.'); return; }
          var slot = (id === 'A') ? A : B;
          slot.name = f.name; slot.text = txt;
          var pk = document.getElementById('cmpPicked' + id);
          if (pk) pk.textContent = (window.SF_T2 ? SF_T2('تم اختيار: ','Selected: ') : 'تم اختيار: ') + f.name;
          var nm = document.getElementById('cmpName' + id); if (nm) { nm.hidden = true; nm.textContent = ''; }
        });
      };
    });
    var go = document.getElementById('cmpGo'), cl = document.getElementById('cmpClear');
    if (go) go.onclick = run;
    if (cl) cl.onclick = function () { A = { name: '', text: '' }; B = { name: '', text: '' }; render(); };
  }
  function run() {
    var out = document.getElementById('cmpOut');
    if (!out) return;
    if (!A.text && !B.text) { out.innerHTML = '<div class="cmp-none">' + (window.SF_T2 ? SF_T2('اختار ملفين الأول.','Choose both files first.') : 'اختار ملفين الأول.') + '</div>'; return; }
    var d = diff(A.text, B.text);
    if (d.tooBig) { out.innerHTML = '<div class="cmp-none">الملفين كبار أوي للمقارنة سطر بسطر (أكتر من ٣٠٠٠ سطر لكل ملف).</div>'; return; }
    var h = [];
    h.push('<div class="cmp-sum">' +
      '<span class="cmp-badge add">+' + d.add + (window.SF_T2 ? SF_T2(' سطر مضاف',' added') : ' سطر مضاف') + '</span>' +
      '<span class="cmp-badge del">−' + d.del + (window.SF_T2 ? SF_T2(' سطر مشال',' removed') : ' سطر مشال') + '</span>' +
      '<span class="cmp-badge same">' + d.same + (window.SF_T2 ? SF_T2(' سطر زي ما هو',' unchanged') : ' سطر زي ما هو') + '</span>' +
      '</div>');
    h.push('<div class="cmp-table">');
    d.rows.forEach(function (r) {
      var cls = r.t === 'add' ? 'add' : (r.t === 'del' ? 'del' : 'same');
      var sign = r.t === 'add' ? '+' : (r.t === 'del' ? '−' : ' ');
      h.push('<div class="cmp-row ' + cls + '"><span class="cmp-sign">' + sign + '</span>' +
        '<span class="cmp-no">' + (r.la || '') + '</span><span class="cmp-no">' + (r.lb || '') + '</span>' +
        '<span class="cmp-txt">' + (r.x ? esc(r.x) : '&nbsp;') + '</span></div>');
    });
    h.push('</div>');
    if (!d.add && !d.del) h.push('<div class="cmp-none">الملفين متطابقين سطر بسطر — مفيش فرق.</div>');
    out.innerHTML = h.join('');
  }

  function init() { render(); }
  root.SF_DIFF = { init: init, diff: diff, _set: function (a, b) { A = { name: 'A', text: a }; B = { name: 'B', text: b }; } };
})(typeof window !== 'undefined' ? window : this);
