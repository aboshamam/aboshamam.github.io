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
      ? 'Fully calculated — ' + res.dated + ' activities with duration'
      : (res.status === 'cycle'
        ? 'There is a cycle in the dependencies — critical path not calculated'
        : 'Partial — ' + res.undated.length + ' activities without duration out of ' + res.total + ' (critical path incomplete)');
    var s = el('span', 'pm-badge ' + cls, txt);
    b.appendChild(s);
    if (res.status !== 'complete') {
      b.appendChild(el('span', 'pm-note', 'The numbers below are calculated from the selected activities only, and do not represent the whole project.'));
    }
  }
  var PM_PAGE = 25, pmShown = PM_PAGE;   /* الرسم على دفعات: أول ٤٠ صف والباقي بزر — نفس الأعمدة والترتيب */
  function renderTable() {
    var host = document.getElementById('pmTblBody');
    if (!host) return;
    var h = [];
    var _allActs = readActs();
    var _acts = _allActs.slice(0, pmShown);
    _acts.forEach(function (a) {
      var rec = (P.activities || {})[a.code] || {};
      var dur = (rec.dur === null || rec.dur === undefined) ? '' : rec.dur;
      var src = rec.dur_source === 'manual' ? 'Manual' : (rec.dur_source === 'suggested' ? 'Suggested' : 'Not set');
      var srcCls = rec.dur_source === 'manual' ? 'manual' : (rec.dur_source === 'suggested' ? 'sugg' : 'none');
      h.push('<tr data-code="' + a.code + '">' +
        '<td class="pm-code">' + a.code + '</td>' +
        '<td>' + a.ar + '<div class="pm-sub">' + a.field + ' · ' + a.unit + '</div></td>' +
        '<td><input type="number" min="1" step="1" class="pm-dur" data-dur="' + a.code + '" value="' + dur + '" placeholder="—"></td>' +
        '<td><span class="pm-src ' + srcCls + '">' + src + '</span></td>' +
        '<td><input type="text" class="pm-deps" data-deps="' + a.code + '" value="' + ((rec.deps || []).join(', ')) + '" placeholder="codes" dir="ltr"></td>' +
        '<td><button type="button" class="pm-sug" data-sug="' + a.code + '">Suggest</button></td>' +
        '</tr>');
    });
    host.innerHTML = h.join('');
    if (_allActs.length > pmShown) {
      var _tr = document.createElement('tr');
      _tr.className = 'pm-more-row';
      _tr.innerHTML = '<td colspan="6"><button type="button" class="pm-more">Show more (' + (_allActs.length - pmShown) + ')</button></td>';
      host.appendChild(_tr);
      _tr.querySelector('.pm-more').onclick = function () { pmShown += PM_PAGE; renderTable(); };
    }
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
        if (!s) { alert('No suggestion for this activity — type the duration yourself.'); return; }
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
    h.push('<h3>Critical path</h3>');
    h.push('<div class="pm-kv"><span>Project span</span><b>' + (RES.horizon_days || 0) + ' days (' + (RES.weeks || 0) + ' weeks)</b></div>');
    h.push('<div class="pm-kv"><span>Activities computed</span><b>' + RES.dated + ' of ' + RES.total + '</b></div>');
    h.push('<div class="pm-kv"><span>On the critical path</span><b>' + RES.critical.length + '</b></div>');
    if (RES.undated.length) h.push('<div class="pm-warn">' + RES.undated.length + ' activities without duration: ' + RES.undated.slice(0, 8).join(', ') + (RES.undated.length > 8 ? ' …' : '') + '</div>');
    if (RES.cycles.length) h.push('<div class="pm-bad">Cycle: ' + RES.cycles[0] + '</div>');
    h.push('<h3>S-curve (planned)</h3><table class="pm-mini"><thead><tr><th>Week</th><th>Cumulative %</th><th>Cumulative cost</th></tr></thead><tbody>');
    (s.planned_pct_cum || []).slice(0, 12).forEach(function (v, i) {
      h.push('<tr><td>' + (i + 1) + '</td><td>' + v + '%</td><td>' + ((s.planned_cost_cum || [])[i] || 0).toLocaleString('en-US') + '</td></tr>');
    });
    h.push('</tbody></table>');
    h.push('<h3>Earned value</h3>');
    h.push('<div class="pm-kv"><span>PV planned</span><b>' + e.pv.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>EV earned</span><b>' + e.ev.toLocaleString('en-US') + '</b></div>');
    h.push('<div class="pm-kv"><span>AC actual</span><b>' + (e.ac === null ? '—' : e.ac.toLocaleString('en-US')) + '</b></div>');
    h.push('<div class="pm-kv"><span>SPI</span><b>' + (e.spi === undefined ? '—' : e.spi) + '</b></div>');
    h.push('<div class="pm-kv"><span>CPI</span><b>' + (e.cpi === undefined ? '—' : e.cpi) + '</b></div>');
    if (root.SF_IND) {
      var acv = (ac === '' || ac === null || ac === undefined) ? null : +ac;
      var cd = root.SF_IND.costDeviation(acv, (e.ev || null));
      /* الشريحة بالعربي جاية من SF_IND — في الإنجليزي بنبني نص إنجليزي بنفس اللون والأيقونة */
      var _chipEn = function (r) {
        if (!r || !r.level) return '<span class="ind ind-none">—</span>';
        var ic = r.level === 'green' ? '●' : (r.level === 'amber' ? '▲' : '▼');
        var tx = r.level === 'green' ? 'Safe' : (r.level === 'amber' ? 'Near the limit' : 'Below the limit');
        return '<span class="ind ind-' + r.level + '"><b>' + ic + '</b> ' + tx + '</span>';
      };
      h.push('<div class="pm-kv"><span>Cost variance (actual vs earned)</span><b>' + _chipEn(cd) + '</b></div>');
      h.push('<div style="font-size:10px;color:#7C8B9C;line-height:1.6;margin:-2px 0 6px">' + (cd.level ? '' : 'No actual cost recorded yet.') + '</div>');
    }
    if (e.partial) h.push('<div class="pm-warn">' + (e.note_ar || 'The result is partial.') + '</div>');
    if (!s.total_cost) h.push('<div class="pm-warn">No costs recorded on the activities — the cost curve and earned value are zero. Enter the cost in the calculator.</div>');
    host.innerHTML = h.join('');
  }

  /* ---------- المستخلص والتدفق النقدي ---------- */
  function certInputs() {
    var g = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };
    return { month: g('ctMonth'), retention_pct: g('ctRet'), advance_amount: g('ctAdv'),
      advance_recovery_pct: g('ctAdvPct'), deductions: g('ctDed'), vat_pct: g('ctVat'), term: g('ctTerm') };
  }
  function money(n) { return (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US'); }
  function renderCert() {
    var host = document.getElementById('ctOut');
    if (!host) return;
    var codes = readActs().map(function (a) { return a.code; });
    var v = certInputs();
    var week = +(document.getElementById('pmWeeks') || {}).value || null;
    var c = root.SF_PM.certificate(P, codes, { retention_pct: v.retention_pct, advance_amount: v.advance_amount,
      advance_recovery_pct: v.advance_recovery_pct, deductions: v.deductions, vat_pct: v.vat_pct, upto_week: week });
    var store = certStore();
    if (v.month && c.due !== null) store[v.month] = { month: v.month, due: c.due, paid: (store[v.month] || {}).paid || null };
    saveCertStore(store);
    var cf = root.SF_PM.cashflow(P, Object.keys(store).sort().map(function (k) { return store[k]; }), v.term);
    var h = [];
    h.push('<div class="cert-kv"><span>Value of work done</span><b>' + money(c.executed) + '</b></div>');
    h.push('<div class="cert-kv"><span>Retention</span><b>' + money(c.retention) + '</b></div>');
    h.push('<div class="cert-kv"><span>Advance recovery</span><b>' + money(c.advance_recovery) + '</b></div>');
    h.push('<div class="cert-kv"><span>Other deductions</span><b>' + money(c.deductions) + '</b></div>');
    h.push('<div class="cert-kv"><span>Net before tax</span><b>' + money(c.net) + '</b></div>');
    h.push('<div class="cert-kv"><span>Tax</span><b>' + money(c.vat) + '</b></div>');
    h.push('<div class="cert-kv" style="font-size:13px"><span><b>Due</b></span><b>' + money(c.due) + '</b></div>');
    var both = c.rows.filter(function (r) { return r.cost !== null && r.pct !== null; }).length;
    var gap = c.total - both;
    var line1 = 'The calculation is based on ' + both + (both === 1 ? ' recorded activities' : ' recorded activities') + ' (cost and progress)' +
      (gap > 0 ? ' · ' + gap + ' activities have missing data and are not included in the calculation.' : ' out of ' + c.total + '.');
    h.push('<div class="cert-warn">' + line1 + '</div>');
    var missTerms = [];
    if (!v.retention_pct) missTerms.push('Retention rate');
    if (!v.advance_amount) missTerms.push('Advance payment');
    if (!v.advance_recovery_pct) missTerms.push('Advance recovery');
    if (!v.deductions) missTerms.push('Other deductions');
    if (!v.vat_pct) missTerms.push('VAT');
    if (!v.term) missTerms.push('Payment term');
    if (missTerms.length) h.push('<div class="cert-warn">Contract terms not entered yet: ' + missTerms.join(', ') + '.</div>');
    h.push('<h4 style="font-size:11.5px;margin:12px 0 4px;color:#0B3A5B">Cash flow (from recorded certificates)</h4>');
    if (!cf.rows.length) h.push('<div class="cert-warn">No certificates recorded — enter the month and calculate.</div>');
    else {
      h.push('<table><thead><tr><th>Certificate month</th><th>Due</th><th>Expected collection</th><th>Paid</th><th>Cumulative</th></tr></thead><tbody>');
      cf.rows.forEach(function (r) {
        h.push('<tr><td>' + r.month + '</td><td>' + money(r.due) + '</td><td>' + (r.expected_month || '—') + '</td><td>' + money(r.paid) + '</td><td>' + money(r.cum) + '</td></tr>');
      });
      h.push('</tbody></table>');
      if (cf.note_ar) h.push('<div class="cert-warn">' + cf.note_ar + '</div>');
    }
    host.innerHTML = h.join('');
  }
  function certStore() {
    try { return JSON.parse(root.localStorage.getItem('sf-certs-v1') || '{}'); } catch (e) { return {}; }
  }
  function saveCertStore(o) { try { root.localStorage.setItem('sf-certs-v1', JSON.stringify(o)); } catch (e) {} }

  function init() {
    P = root.SF_PM.load();
    readActs();
    var ready = root.SF_PM.loadSuggest ? root.SF_PM.loadSuggest() : Promise.resolve(null);
    ready.then(function () { var m = document.getElementById('pmMsg'); if (m && !m.textContent) m.textContent = 'Suggestions are ready — press “Suggest for all”.'; });
    var all = document.getElementById('pmSuggestAll');
    if (all) all.onclick = function () {
      var go = function () {
      var n = root.SF_PM.applySuggestions(P, readActs());
      root.SF_PM.save(P); renderTable(); recalc();
      var m = document.getElementById('pmMsg');
      if (m) m.textContent = n ? ('Suggestion applied to ' + n + ' activities. Any duration you typed yourself was not changed.') : 'Every activity already has a duration.';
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
    if (root.SF_PRICES && root.SF_PRICES.policy && !root.SF_PRICES.policy()) {
      try { root.SF_PRICES.loadCountry('EG').then(function () { if (RES) renderRes(); }).catch(function () {}); } catch (e) {}
    }
    var cb = document.getElementById('ctCalc');
    if (cb) cb.onclick = function () { renderCert(); };
    if (document.getElementById('ctOut')) renderCert();
  }
  root.__SF_PM_UI_EN = function () { init(); };
})(typeof window !== 'undefined' ? window : this);
