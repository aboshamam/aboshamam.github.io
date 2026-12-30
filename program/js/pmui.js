/* شاشة إدارة المشروع: مدد وعلاقات الأنشطة + نتيجة المسار الحرج والمنحنى والقيمة المكتسبة */
(function (root) {
  'use strict';
  var ACTS = null, P = null, RES = null;

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function readActs() {
    if (ACTS) return ACTS;
    var tag = document.getElementById('calcData');
    if (tag && tag.textContent && tag.textContent.trim().length > 2) {
      try { ACTS = JSON.parse(tag.textContent).activities || []; } catch (e) { ACTS = []; }
    } else { ACTS = []; }
    return ACTS;
  }
  function badge(res) {
    var b = document.getElementById('pmBadge');
    if (!b) return;
    b.innerHTML = '';
    var cls = res.status === 'complete' ? 'ok' : (res.status === 'cycle' ? 'bad' : 'warn');
    var txt = res.status === 'complete'
      ? 'محسوب بالكامل — ' + res.dated + ' نشاط بمدة'
      : (res.status === 'cycle'
        ? 'فيه دورة في العلاقات — المسار الحرج مش محسوب'
        : 'جزئي — ' + res.undated.length + ' نشاط بلا مدة من ' + res.total + ' (المسار الحرج ناقص)');
    var s = el('span', 'pm-badge ' + cls, txt);
    b.appendChild(s);
    if (res.status !== 'complete') {
      b.appendChild(el('span', 'pm-note', 'الأرقام اللي تحت محسوبة على الأنشطة المحددة بس، ومش تعبير عن المشروع كامل.'));
    }
  }
  function renderTable() {
    var host = document.getElementById('pmTblBody');
    if (!host) return;
    var h = [];
    readActs().forEach(function (a) {
      var rec = (P.activities || {})[a.code] || {};
      var dur = (rec.dur === null || rec.dur === undefined) ? '' : rec.dur;
      var src = rec.dur_source === 'manual' ? 'يدوي' : (rec.dur_source === 'suggested' ? 'مقترح' : 'مش متحدد');
      var srcCls = rec.dur_source === 'manual' ? 'manual' : (rec.dur_source === 'suggested' ? 'sugg' : 'none');
      h.push('<tr data-code="' + a.code + '">' +
        '<td class="pm-code">' + a.code + '</td>' +
        '<td>' + a.ar + '<div class="pm-sub">' + a.field + ' · ' + a.unit + '</div></td>' +
        '<td><input type="number" min="1" step="1" class="pm-dur" data-dur="' + a.code + '" value="' + dur + '" placeholder="—"></td>' +
        '<td><span class="pm-src ' + srcCls + '">' + src + '</span></td>' +
        '<td><input type="text" class="pm-deps" data-deps="' + a.code + '" value="' + ((rec.deps || []).join(', ')) + '" placeholder="أكواد" dir="ltr"></td>' +
        '<td><button type="button" class="pm-sug" data-sug="' + a.code + '">اقترح</button></td>' +
        '</tr>');
    });
    host.innerHTML = h.join('');
    host.querySelectorAll('[data-dur]').forEach(function (inp) {
      inp.onchange = function () {
        var c = inp.getAttribute('data-dur');
        if (inp.value === '') { root.SF_PM.setDuration(P, c, null); }
        else root.SF_PM.setManualDuration(P, c, inp.value);
        root.SF_PM.save(P); recalc(); renderTable();
      };
    });
    host.querySelectorAll('[data-deps]').forEach(function (inp) {
      inp.onchange = function () {
        var c = inp.getAttribute('data-deps');
        root.SF_PM.setDeps(P, c, inp.value.split(/[,،\s]+/).filter(Boolean));
        root.SF_PM.save(P); recalc();
      };
    });
    host.querySelectorAll('[data-sug]').forEach(function (b) {
      b.onclick = function () {
        var c = b.getAttribute('data-sug');
        var a = readActs().filter(function (x) { return x.code === c; })[0];
        var s = root.SF_PM.suggestFor(a);
        if (!s) { alert('مفيش اقتراح للنشاط ده — اكتب المدة بنفسك.'); return; }
        var rec = root.SF_PM.act(P, c);
        rec.dur = s.days; rec.dur_source = 'suggested'; rec.dur_why = s.why; rec.dur_edited = false;
        root.SF_PM.save(P); recalc(); renderTable();
      };
    });
  }
  function recalc() {
    var codes = readActs().map(function (a) { return a.code; });
    RES = root.SF_PM.cpm(P, codes);
    badge(RES);
    renderRes();
  }
  function renderRes() {
    var host = document.getElementById('pmRes');
    if (!host || !RES) return;
    var s = root.SF_PM.sCurve(P, readActs().map(function (a) { return a.code; }));
    var w = +(document.getElementById('pmWeeks') || {}).value || 1;
    var ac = (document.getElementById('pmAC') || {}).value;
    var e = root.SF_PM.evm(P, readActs().map(function (a) { return a.code; }), w, ac);
    var h = [];
    h.push('<h3>المسار الحرج</h3>');
    h.push('<div class="pm-kv"><span>مدى المشروع</span><b>' + (RES.horizon_days || 0) + ' يوم (' + (RES.weeks || 0) + ' أسبوع)</b></div>');
    h.push('<div class="pm-kv"><span>أنشطة محسوبة</span><b>' + RES.dated + ' من ' + RES.total + '</b></div>');
    h.push('<div class="pm-kv"><span>على المسار الحرج</span><b>' + RES.critical.length + '</b></div>');
    if (RES.undated.length) h.push('<div class="pm-warn">' + RES.undated.length + ' نشاط بلا مدة: ' + RES.undated.slice(0, 8).join(', ') + (RES.undated.length > 8 ? ' …' : '') + '</div>');
    if (RES.cycles.length) h.push('<div class="pm-bad">دورة: ' + RES.cycles[0] + '</div>');
    h.push('<h3>منحنى S (مخطط)</h3><table class="pm-mini"><thead><tr><th>أسبوع</th><th>تراكمي %</th><th>تكلفة تراكمية</th></tr></thead><tbody>');
    (s.planned_pct_cum || []).slice(0, 12).forEach(function (v, i) {
      h.push('<tr><td>' + (i + 1) + '</td><td>' + v + '%</td><td>' + ((s.planned_cost_cum || [])[i] || 0).toLocaleString('en-US') + '</td></tr>');
    });
    h.push('</tbody></table>');
    h.push('<h3>القيمة المكتسبة</h3>');
    h.push('<div class="pm-kv"><span>PV مخطط</span><b>' + e.pv.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>EV مكتسب</span><b>' + e.ev.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>AC مصروف</span><b>' + (e.ac === null ? '—' : e.ac.toLocaleString('en-US')) + '</b></div>');
    h.push('<div class="pm-kv"><span>SPI</span><b>' + (e.spi === undefined ? '—' : e.spi) + '</b></div>');
    h.push('<div class="pm-kv"><span>CPI</span><b>' + (e.cpi === undefined ? '—' : e.cpi) + '</b></div>');
    if (e.partial) h.push('<div class="pm-warn">' + (e.note_ar || 'النتيجة جزئية.') + '</div>');
    if (!s.total_cost) h.push('<div class="pm-warn">مفيش تكاليف مسجلة على الأنشطة — منحنى التكلفة والقيمة المكتسبة = صفر. املأ التكلفة من الحاسبة.</div>');
    host.innerHTML = h.join('');
  }
  function init() {
    P = root.SF_PM.load();
    readActs();
    var ready = root.SF_PM.loadSuggest ? root.SF_PM.loadSuggest() : Promise.resolve(null);
    ready.then(function () { var m = document.getElementById('pmMsg'); if (m && !m.textContent) m.textContent = 'الاقتراحات جاهزة — اضغط «اقترح للكل».'; });
    var all = document.getElementById('pmSuggestAll');
    if (all) all.onclick = function () {
      var go = function () {
      var n = root.SF_PM.applySuggestions(P, readActs());
      root.SF_PM.save(P); renderTable(); recalc();
      var m = document.getElementById('pmMsg');
      if (m) m.textContent = n ? ('اتطبّق اقتراح على ' + n + ' نشاط. أي مدة كتبتها بنفسك ما اتغيّرتش.') : 'كل الأنشطة ليها مدة بالفعل.';
      };
      if (root.SF_PM.loadSuggest) root.SF_PM.loadSuggest().then(go); else go();
    };
    var btn = document.getElementById('pmCalc');
    if (btn) btn.onclick = function () { root.SF_PM.save(P); recalc(); };
    ['pmWeeks', 'pmAC'].forEach(function (id) {
      var i = document.getElementById(id);
      if (i) i.onchange = function () { renderRes(); };
    });
    renderTable(); recalc();
  }
  root.__SF_PM_UI = function () { init(); };
})(typeof window !== 'undefined' ? window : this);
