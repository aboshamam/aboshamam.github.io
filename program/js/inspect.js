/* وضع التفتيش — يمشي المستند مستند قبل التفتيش، أوفلاين، خطوة واحدة في الشاشة.
   البيانات: docs.json (الفهرس) + docsHtml.json (HTML جاهز من البناء: {docs, notes}).
   التخزين: localStorage 'sf-inspect-v1' مفتاح كل مشروع باسمه. */
(function (root) {
  'use strict';
  var KEY = 'sf-inspect-v1';
  var st = { docs: [], list: [], i: 0, scopeKey: 'pid:init', lang: 'ar' };
  var HTMLDOCS = null, NOTEMAP = {};

  function load() { try { return migrate(JSON.parse(root.localStorage.getItem(KEY) || '{}')); } catch (e) { return {}; } }
  function save(o) { try { root.localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function data() { var o = load(); if (!o[st.scopeKey]) o[st.scopeKey] = {}; return o; }
  function rec(code) { var d = data(); return d[st.scopeKey][code] || null; }
  function setRec(code, patch) {
    var o = load();
    if (!o[st.scopeKey]) o[st.scopeKey] = {};
    var cur = o[st.scopeKey][code] || { status: null, reason: '', note: '', ref: '', at: null };
    Object.keys(patch).forEach(function (k) { cur[k] = patch[k]; });
    cur.at = new Date().toISOString();
    o[st.scopeKey][code] = cur;
    save(o);
  }
  function loadHtml(cb) {
    if (HTMLDOCS) { cb(HTMLDOCS); return; }
    try {
      (root.SF_PAYLOAD && root.SF_PAYLOAD.json ? root.SF_PAYLOAD.json('data/docsHtml.json', function () { return fetch('data/docsHtml.json').then(function (r) { return r.json(); }); }) : fetch('data/docsHtml.json').then(function (r) { return r.json(); })).then(function (j) {
        HTMLDOCS = (j && j.docs) || {};
        NOTEMAP = (j && j.notes) || {};
        cb(HTMLDOCS);
      }).catch(function () { HTMLDOCS = {}; cb(HTMLDOCS); });
    } catch (e) { HTMLDOCS = {}; cb(HTMLDOCS); }
  }
  function docs() {
    if (st.docs.length) return st.docs;
    try { st.docs = JSON.parse(document.getElementById('docsJson').textContent) || []; } catch (e) { st.docs = []; }
    return st.docs;
  }
  function labels() {
    try {
      var a = JSON.parse(document.getElementById('fieldsJson').textContent) || [];
      var o = {};
      var en = !!(root.SF_EN && root.SF_EN());
      a.forEach(function (f) { if (f && f.key) o[f.key] = (en ? (f.label_en || f.label) : f.label) || f.key; });
      return o;
    } catch (e) { return {}; }
  }
  function scopeCodes() {
    var all = docs().map(function (d) { return d.c; });
    try {
      var api = root.__sfScopeApi;
      var req = api && api.requiredCodes ? api.requiredCodes() : null;
      if (req && req.length) return req;
    } catch (e) {}
    return all;
  }
  /* اسم المشروع للعرض بس — مش مفتاح تخزين */
  function scopeName() {
    var n = '';
    try { n = (root.SF_PROJ && root.SF_PROJ.company && root.SF_PROJ.company().project_name) || ''; } catch (e) {}
    return n || ((root.SF_EN && root.SF_EN()) ? 'No project name' : 'بدون اسم مشروع');
  }
  /* مفتاح ثابت للمشروع: يتولد مرة واحدة ويفضل زي ما هو مهما اتغير الاسم أو اللغة */
  var PID_KEY = 'sf-proj-id';
  function projectId() {
    var id = '';
    try { id = root.localStorage.getItem(PID_KEY) || ''; } catch (e) {}
    if (!id) {
      id = 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
      try { root.localStorage.setItem(PID_KEY, id); } catch (e) {}
    }
    return id;
  }
  function scopeKeyOf() { return 'pid:' + projectId(); }
  /* ترحيل: أي حالة قديمة متخزنة بالاسم تتحول للمفتاح الثابت أول مرة */
  function migrate(o) {
    var key = scopeKeyOf();
    if (o[key] && Object.keys(o[key]).length) return o;      // عنده بيانات بالمفتاح الجديد خلاص
    var legacy = Object.keys(o).filter(function (k) { return k.indexOf('pid:') !== 0; });
    if (!legacy.length) return o;
    // أول مفتاح قديم فيه بيانات فعلية
    for (var i = 0; i < legacy.length; i++) {
      var bucket = o[legacy[i]] || {};
      if (Object.keys(bucket).length) {
        o[key] = bucket;
        delete o[legacy[i]];
        save(o);
        break;
      }
    }
    return o;
  }
  function byCode(c) {
    var a = docs();
    for (var i = 0; i < a.length; i++) if (a[i].c === c) return a[i];
    return { c: c, t: '', f: '', k: [], x: '' };
  }

  /* القايمة: مستندات النطاق + مذكرة المجلد قبل أول مستند في كل مجلد */
  function buildList() {
    var codes = scopeCodes(), out = [], lastF = null, seen = {};
    codes.forEach(function (c) {
      var d = byCode(c);
      if (d.f !== lastF) {
        if (d.f && !seen[d.f]) { out.push({ k: 'note', f: d.f }); seen[d.f] = 1; }
        lastF = d.f;
      }
      out.push({ k: 'doc', c: c });
    });
    return out;
  }
  function docCount() { return st.list.filter(function (x) { return x.k === 'doc'; }).length; }
  function counts() {
    var d = data()[st.scopeKey] || {};
    var c = { have: 0, missing: 0, na: 0, none: 0 };
    st.list.forEach(function (it) {
      if (it.k !== 'doc') return;
      var r = d[it.c];
      var s = r && r.status;
      if (s === 'have') c.have++; else if (s === 'missing') c.missing++; else if (s === 'na') c.na++; else c.none++;
    });
    c.total = docCount();
    c.done = c.have + c.missing + c.na;
    c.denom = c.total - c.na;
    c.ready = c.denom > 0 ? Math.round(c.have / c.denom * 100) : 0;
    return c;
  }

  /* ---------- الرسم ---------- */
  function head() {
    var c = counts();
    /* كل مستند في المكتبة لازم يبان في العدّاد: اللي بره نطاق المشروع بيتقال صريح */
    var outN = docs().length - c.total;
    var pct = c.total ? Math.round(c.done / c.total * 100) : 0;   // المستندات بس — المذكرات مش داخلة
    return '<div class="insp-top">' +
      '<div class="insp-prog"><div class="insp-bar" style="width:' + pct + '%"></div></div>' +
      '<div class="insp-counts"><b>' + c.done + ' من ' + c.total + '</b> · موجود ' + c.have + ' · ناقص ' + c.missing + ' · مش مطلوب ' + c.na + (c.none ? ' · لسه ' + c.none : '') +
      (outN ? ' · خارج نطاق المشروع ' + outN : '') +
      ' · <button type="button" id="inspCompare" class="insp-link">مقارنة نسختين</button></div>' +
      '</div>';
  }

  function noteCard(it) {
    var h = [];
    h.push('<div class="insp-card insp-note-card">');
    h.push('<div class="insp-step">خطوة ' + (st.i + 1) + ' من ' + st.list.length + ' · مذكرة مجلد</div>');
    h.push('<div class="insp-code">مذكرة</div>');
    h.push('<div class="insp-title">' + it.f + '</div>');
    h.push('<div class="insp-meta">ملاحظة المجلد — مش مستند، ومش داخلة في العدّ ولا في الجاهزية.</div>');
    h.push('<button type="button" id="inspOpen" class="insp-open">اقرأ مذكرة المجلد</button>');
    h.push('<div class="insp-doc" id="inspDoc" hidden></div>');
    h.push('<div class="insp-nav"><button type="button" id="inspPrev"' + (st.i === 0 ? ' disabled' : '') + '>السابق</button>' +
      '<button type="button" id="inspNext">التالي</button></div>');
    h.push('</div>');
    return h.join('');
  }

  /* اسم المجلد جاي من الأرشيف عربي+إنجليزي («00-ضبط-الحزمة-Archive-Control»).
     في الواجهة العربية بنعرض الجزء العربي بس، والباقي بيفضل في التلميح. */
  function folderName(f) {
    var name = String(f || '').trim();
    if (!name) return 'بدون مجلد';
    var m = name.match(/^(.*[\u0600-\u06FF])(?:[-_\s]+[A-Za-z].*)$/);
    var cut = m ? m[1].trim() : '';
    return cut || name;
  }
  /* نصوص المستندات بقت في ملف منفصل بيتحمّل عند الحاجة بس (الفهرس لوحده في data.js) */
  var XCACHE = null, XLOAD = null;
  function docText(code, cb) {
    if (XCACHE) return cb(XCACHE[code] || '');
    if (!XLOAD) {
      XLOAD = fetch('data/docs-x.json').then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (j) { XCACHE = j || {}; return XCACHE; })
        .catch(function () { XCACHE = {}; return XCACHE; });
    }
    XLOAD.then(function (m) { cb(m[code] || ''); });
  }
  function card() {
    var it = st.list[st.i];
    if (!it) return '<div class="insp-card"><div class="insp-title">مفيش مستندات في النطاق ده.</div></div>';
    if (it.k === 'note') return noteCard(it);
    var code = it.c;
    var d = byCode(code), r = rec(code) || {};
    var lm = labels();
    var fields = (d.k || []).map(function (k) { return lm[k] || k; });
    var h = [];
    h.push('<div class="insp-card">');
    h.push('<div class="insp-step">خطوة ' + (st.i + 1) + ' من ' + st.list.length + '</div>');
    h.push('<div class="insp-code">' + d.c + '</div>');
    h.push('<div class="insp-title">' + (d.t || '') + '</div>');
    /* بيانات المستند: سطر لكل حقل — مش ملزوقة بفواصل */
    h.push('<div class="insp-meta">' +
      '<div class="insp-row"><span class="insp-lbl">المجلد</span><span>' + folderName(d.f) + '</span></div>' +
      (fields.length
        ? '<div class="insp-row"><span class="insp-lbl">حقول مطلوبة</span><span>' + fields.join(' · ') + '</span></div>'
        : '<div class="insp-row"><span class="insp-lbl">حقول مطلوبة</span><span>مفيش</span></div>') +
      '</div>');
    h.push('<div class="insp-btns">' +
      '<button type="button" data-st="have" class="insp-b have' + (r.status === 'have' ? ' on' : '') + '">● موجود</button>' +
      '<button type="button" data-st="missing" class="insp-b missing' + (r.status === 'missing' ? ' on' : '') + '">▼ ناقص</button>' +
      '<button type="button" data-st="na" class="insp-b na' + (r.status === 'na' ? ' on' : '') + '">— مش مطلوب</button>' +
      '</div>');
    h.push('<div class="insp-reason" id="inspReasonBox"' + (r.status === 'na' ? '' : ' hidden') + '>' +
      '<label>سبب إن المستند مش مطلوب (لازم يتكتب)<input id="inspReason" value="' + String(r.reason || '').replace(/"/g, '&quot;') + '" placeholder="مثال: المشروع مفيش فيه أعمال لحام"></label>' +
      '<div class="insp-err" id="inspErr" hidden>اكتب السبب الأول — «مش مطلوب» من غير سبب مش مقبولة.</div></div>');
    h.push('<button type="button" id="inspOpen" class="insp-open">افتح المستند</button>');
    h.push('<div class="insp-doc" id="inspDoc" hidden></div>');
    h.push('<label class="insp-f">ملاحظة<input id="inspNote" value="' + String(r.note || '').replace(/"/g, '&quot;') + '" placeholder="اختياري"></label>');
    h.push('<label class="insp-f">مرجع / صورة<input id="inspRef" value="' + String(r.ref || '').replace(/"/g, '&quot;') + '" placeholder="رقم صورة أو مرجع"></label>');
    h.push('<div class="insp-nav">' +
      '<button type="button" id="inspPrev"' + (st.i === 0 ? ' disabled' : '') + '>السابق</button>' +
      '<button type="button" id="inspNext">' + (st.i >= st.list.length - 1 ? 'الملخص' : 'التالي') + '</button>' +
      '</div>');
    h.push('</div>');
    return h.join('');
  }

  function summary() {
    var c = counts();
    var d = data()[st.scopeKey] || {};
    var miss = st.list.filter(function (x) { return x.k === 'doc' && (!d[x.c] || d[x.c].status === 'missing' || !d[x.c].status); });
    var h = [];
    h.push('<div class="insp-sum">');
    h.push('<h3>ملخص التفتيش</h3>');
    h.push('<div class="insp-sum-grid">' +
      '<div><b>' + c.have + '</b><span>موجود</span></div>' +
      '<div><b>' + c.missing + '</b><span>ناقص</span></div>' +
      '<div><b>' + c.na + '</b><span>مش مطلوب</span></div>' +
      '<div><b>' + c.ready + '%</b><span>جاهزية التفتيش</span></div>' +
      '</div>');
    h.push('<div class="insp-note">جاهزية التفتيش = الموجود ÷ (الإجمالي − مش مطلوب) = ' + c.have + ' ÷ ' + c.denom + '. المستندات اللي لسه مااتقيمتش بتتحسب ناقصة في القايمة المطبوعة. مذكرات المجلدات مش داخلة في العدّ.</div>');
    h.push('<button type="button" id="inspExport" class="insp-open">تصدير قايمة النواقص (مرتبة بالمجلد)</button>');
    h.push('<div class="insp-note">النواقص (ناقص + لسه مااتقيمش): ' + miss.length + ' مستند.</div>');
    h.push('</div>');
    return h.join('');
  }

  function paint() {
    var host = document.getElementById('inspRoot');
    if (!host) return;
    host.innerHTML = head() + card() + (st.i >= st.list.length - 1 ? summary() : '');
    bind();
  }

  function goto(i) {
    st.i = Math.max(0, Math.min(st.list.length - 1, i));
    paint();
    try { root.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { root.scrollTo(0, 0); }
  }

  function openDoc(code, sectionId) {
    var box = document.getElementById('inspDoc');
    if (!box) return;
    var d = code ? byCode(code) : null;
    var title = code ? (code + ' — ' + (d.t || '')) : ('مذكرة مجلد — ' + (st.list[st.i] || {}).f);
    box.innerHTML = '<div class="insp-doc-h">' + title + '</div><div class="docview" id="inspDocBody">جارٍ التحضير…</div>';
    box.hidden = false;
    loadHtml(function (map) {
      var body = document.getElementById('inspDocBody');
      if (!body) return;
      var html;
      if (code && !map[code]) {
        body.innerHTML = '<pre>جارٍ تحميل النص…</pre>';
        return docText(code, function (t) {
          body.innerHTML = '<pre>' + String(t || 'مفيش نص محفوظ للمستند ده.').replace(/</g, '&lt;') + '</pre>';
          decorateQR(body, code);
        });
      }
      if (code) html = map[code];
      else html = NOTEMAP[(st.list[st.i] || {}).f] || '<p>مفيش مذكرة محفوظة للمجلد ده.</p>';
      body.innerHTML = html;
      decorateQR(body, code);
      if (sectionId) {
        var t = document.getElementById(sectionId);
        if (t) { t.scrollIntoView({ block: 'start' }); t.classList.add('insp-hit'); }
      }
    });
  }

  function deepLink(code, sec) {
    var base = root.location.origin + root.location.pathname;
    return base + '#doc=' + encodeURIComponent(code) + (sec ? '&s=' + sec : '');
  }

  function qrToken(code, sec) { return 'SF1|' + code + '|' + (sec || ''); }
  function parseToken(txt) {
    var m = /^SF1\|([A-Za-z0-9\-]+)\|([A-Za-z0-9]*)$/.exec(String(txt || '').trim());
    return m ? { code: m[1], sec: m[2] || null } : null;
  }
  function qrFor(code, sec, px) {
    if (!root.SF_QR) return null;
    return root.SF_QR.svg(qrToken(code, sec), px || 64);
  }
  function decorateQR(body, code) {
    if (!root.SF_QR || !code) return;
    var heads = body.querySelectorAll('h2[id], h3[id]');
    var bar = document.createElement('div');
    bar.className = 'qr-bar';
    bar.innerHTML = '<button type="button" class="qr-all">أكواد الطباعة لكل البنود</button>' +
      '<button type="button" class="qr-scan">امسح كود</button>' +
      '<span>الكود ٦٤ بكسل بيتقرا بالكاميرا ويفتح البند</span>';
    var sc = bar.querySelector('.qr-scan');
    if (sc) sc.onclick = function () { scan(); };
    if (heads.length) body.insertBefore(bar, body.firstChild);
    var allOn = false;
    bar.querySelector('.qr-all').onclick = function () {
      allOn = !allOn;
      Array.prototype.forEach.call(heads, function (h) {
        var has = h.nextElementSibling && h.nextElementSibling.classList && h.nextElementSibling.classList.contains('qr-inline');
        var inside = h.querySelector('.qr-inline');
        if (allOn && !inside) {
          var sp = document.createElement('span');
          sp.className = 'qr-inline';
          sp.innerHTML = qrFor(code, h.id, 64) || '';
          h.appendChild(sp);
        } else if (!allOn && inside) {
          inside.parentNode.removeChild(inside);
        }
      });
      bar.classList.toggle('on', allOn);
    };
    Array.prototype.forEach.call(heads, function (h) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qr-btn';
      btn.textContent = 'QR';
      btn.title = 'كود البند — يفتح المستند على البند ده';
      btn.onclick = function () {
        var inside = h.querySelector('.qr-inline');
        if (inside) { inside.parentNode.removeChild(inside); return; }
        var sp = document.createElement('span');
        sp.className = 'qr-inline';
        sp.innerHTML = qrFor(code, h.id, 64) || '';
        h.appendChild(sp);
      };
      h.appendChild(btn);
    });
  }

  function scan() {
    if (!root.BarcodeDetector) { alert('المتصفح ده مش بيدعم قراءة الأكواد بالكاميرا. افتح الرابط أو استخدم كود المستند.'); return; }
    var box = document.getElementById('inspScan');
    if (!box) {
      box = document.createElement('div');
      box.id = 'inspScan';
      box.className = 'qr-scanbox';
      box.innerHTML = '<div class="qr-scanh">وجّه الكاميرا ناحية الكود <button type="button" class="qr-scanx">إغلاق</button></div>' +
        '<video id="inspScanVideo" playsinline muted></video><div class="qr-scanm" id="inspScanMsg">جارٍ تشغيل الكاميرا…</div>';
      document.getElementById('inspDoc').appendChild(box);
      box.querySelector('.qr-scanx').onclick = function () {
        if (box._stream) box._stream.getTracks().forEach(function (t) { t.stop(); });
        box.remove();
      };
    }
    var video = document.getElementById('inspScanVideo'), msg = document.getElementById('inspScanMsg');
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
      box._stream = stream;
      video.srcObject = stream; video.play();
      msg.textContent = 'الكاميرا شغالة — قرّب الكود.';
      var det = new root.BarcodeDetector({ formats: ['qr_code'] });
      var stop = false;
      function tick() {
        if (stop || !box.isConnected) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
        det.detect(video).then(function (codes) {
          if (codes && codes.length) {
            var t = parseToken(codes[0].rawValue);
            if (t) { stop = true; stream.getTracks().forEach(function (x) { x.stop(); }); box.remove(); openAt(t.code, t.sec); return; }
            msg.textContent = 'الكود مش بتاع البرنامج.';
          }
          setTimeout(tick, 350);
        }).catch(function () { setTimeout(tick, 600); });
      }
      tick();
    }).catch(function () { msg.textContent = 'مش قادر أفتح الكاميرا — لازم إذن الكاميرا.'; });
  }

  function openFromHash() {
    var h = String(root.location.hash || '');
    if (!h || h.indexOf('doc=') < 0) return false;
    var m = /doc=([^&]+)/.exec(h), s = /s=([A-Za-z0-9]+)/.exec(h);
    if (!m) return false;
    var code = decodeURIComponent(m[1]);
    if (root.__sfMount) root.__sfMount('inspect', root.__SF_LANG || 'ar');
    setTimeout(function () { openAt(code, s ? s[1] : null); }, 260);
    return true;
  }

  function bind() {
    var it = st.list[st.i] || {};
    var code = it.k === 'doc' ? it.c : null;
    document.querySelectorAll('.insp-b').forEach(function (b) {
      b.onclick = function () {
        var s = b.getAttribute('data-st');
        if (s === 'na') {
          var box = document.getElementById('inspReasonBox');
          var inp = document.getElementById('inspReason');
          var existing = (rec(code) || {}).reason || '';
          if (!existing) { box.hidden = false; inp.focus(); return; }
          setRec(code, { status: 'na', reason: inp.value.trim() || existing });
          if (st.i < st.list.length - 1) goto(st.i + 1); else paint();
          return;
        }
        setRec(code, { status: s, reason: (rec(code) || {}).reason || '' });
        if (st.i < st.list.length - 1) goto(st.i + 1); else paint();
      };
    });
    var reason = document.getElementById('inspReason');
    if (reason) {
      reason.onchange = reason.oninput = function () {
        var v = reason.value.trim();
        var btn = document.querySelector('.insp-b[data-st="na"]');
        if (v) { setRec(code, { status: 'na', reason: v }); var er = document.getElementById('inspErr'); if (er) er.hidden = true; if (btn) btn.classList.add('on'); }
        else { if (btn) btn.classList.remove('on'); }
      };
    }
    var note = document.getElementById('inspNote'), ref = document.getElementById('inspRef');
    if (note) note.onchange = function () { setRec(code, { note: note.value }); };
    if (ref) ref.onchange = function () { setRec(code, { ref: ref.value }); };
    var op = document.getElementById('inspOpen');
    if (op) op.onclick = function () {
      var box = document.getElementById('inspDoc');
      if (!box.hidden) { box.hidden = true; return; }
      openDoc(code, null);
    };
    var pv = document.getElementById('inspPrev'), nx = document.getElementById('inspNext');
    if (pv) pv.onclick = function () { goto(st.i - 1); };
    if (nx) nx.onclick = function () { goto(st.i + 1); };
    var cmp = document.getElementById('inspCompare');
    if (cmp) cmp.onclick = function () { if (root.__sfMount) root.__sfMount('compare', st.lang); };
    var ex = document.getElementById('inspExport');
    if (ex) ex.onclick = exportList;
  }

  function exportList() {
    var d = data()[st.scopeKey] || {};
    var rows = st.list.filter(function (x) { return x.k === 'doc'; }).map(function (x) {
      var doc = byCode(x.c), r = d[x.c] || {};
      var s = r.status === 'have' ? 'موجود' : (r.status === 'na' ? 'مش مطلوب' : 'ناقص');
      return { f: doc.f || '', c: doc.c, t: doc.t || '', s: s, reason: r.reason || '' };
    }).filter(function (x) { return x.s !== 'موجود'; });
    rows.sort(function (a, b) { return a.f.localeCompare(b.f, 'ar') || a.c.localeCompare(b.c); });
    var c = counts();
    var lines = ['قايمة النواقص — ' + scopeName() + ' — ' + new Date().toLocaleDateString('ar-EG'),
      'موجود ' + c.have + ' · ناقص ' + c.missing + ' · مش مطلوب ' + c.na + ' · جاهزية ' + c.ready + '%', ''];
    var lastF = null;
    rows.forEach(function (x) {
      if (x.f !== lastF) { lines.push(''); lines.push('== ' + (x.f || 'بدون مجلد') + ' =='); lastF = x.f; }
      lines.push(x.c + ' | ' + x.t + ' | ' + x.s + (x.reason ? ' — السبب: ' + x.reason : ''));
    });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'قايمة-النواقص-' + scopeName().replace(/\s+/g, '-') + '.txt';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  function init(lang) {
    st.lang = lang || 'ar';
    st.scopeKey = scopeKeyOf();
    st.list = buildList();
    var d = data()[st.scopeKey] || {};
    st.i = 0;
    for (var i = 0; i < st.list.length; i++) {
      var it = st.list[i];
      if (it.k !== 'doc') continue;
      if (!d[it.c] || !d[it.c].status) { st.i = i; break; }
    }
    paint();
  }

  /* واجهة لفتح مستند من شاشة تانية (اسأل بالعربي) على بند معيّن */
  function openAt(code, sectionId) {
    var idx = -1;
    for (var i = 0; i < st.list.length; i++) if (st.list[i].k === 'doc' && st.list[i].c === code) { idx = i; break; }
    if (idx >= 0) { st.i = idx; paint(); }
    openDoc(code, sectionId);
  }

  /* بوابة التصدير: حزمة ناقصة ماتتصدّرش */
  function gate() {
    st.scopeKey = scopeKeyOf();          // مفتاح ثابت للمشروع — الاسم مش مفتاح
    var d = data()[st.scopeKey] || {};
    var list = buildList().filter(function (x) { return x.k === 'doc'; });
    var missing = [], unassessed = [];
    list.forEach(function (x) {
      var r = d[x.c];
      if (!r || !r.status) unassessed.push(x.c);
      else if (r.status === 'missing') missing.push(x.c);
    });
    return { ok: missing.length === 0 && unassessed.length === 0, missing: missing, unassessed: unassessed, total: list.length };
  }

  root.SF_INSPECT = {
    gate: gate,
    init: init, counts: counts, openAt: openAt, fromHash: openFromHash, deepLink: deepLink,
    reset: function () { var o = load(); delete o[st.scopeKey]; save(o); init(st.lang); }
  };
})(typeof window !== 'undefined' ? window : this);
