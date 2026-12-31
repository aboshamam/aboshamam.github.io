/* وحدة إدارة المشاريع — الحساب فقط (مسار حرج، منحنى S، قيمة مكتسبة).
   قاعدة حاكمة: أي نشاط مالوش مدة أو علاقة = «مش متحدد»، وميتحسبش عليه. النتيجة بتتعلّم «جزئية». */
(function (root) {
  'use strict';
  var KEY = 'sf-pm-v1';
  var DAY = 1;

  function emptyProject(name) {
    return { schema: 'sf-pm-1', name: name || '', created_at: new Date().toISOString(),
      activities: {}, // code -> {dur:null, deps:[], start:null, cost:null, progress:{}}
      weeks: 0, actuals: {} };
  }
  function load() {
    try { return JSON.parse(root.localStorage.getItem(KEY) || 'null') || emptyProject(''); } catch (e) { return emptyProject(''); }
  }
  function save(p) { try { root.localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} return p; }

  function act(p, code) {
    p.activities = p.activities || {};
    if (!p.activities[code]) p.activities[code] = { dur: null, deps: [], cost: null, progress: {} };
    return p.activities[code];
  }
  function setDuration(p, code, days) {
    var a = act(p, code);
    a.dur = (days === null || days === undefined || days === '' || isNaN(+days) || +days <= 0) ? null : +days;
    a.dur_source = a.dur === null ? 'none' : (a.dur_edited ? 'manual' : 'suggested');
    return a;
  }
  function setManualDuration(p, code, days) { var a = setDuration(p, code, days); a.dur_edited = a.dur !== null; a.dur_source = a.dur === null ? 'none' : 'manual'; return a; }
  function setDeps(p, code, deps) { var a = act(p, code); a.deps = (deps || []).filter(function (d) { return d && d !== code; }); return a; }
  function setCost(p, code, cost) { var a = act(p, code); a.cost = (cost === null || cost === '' || isNaN(+cost)) ? null : +cost; return a; }
  function setProgress(p, code, week, pct) {
    var a = act(p, code);
    a.progress = a.progress || {};
    if (pct === null || pct === undefined || pct === '') delete a.progress[week];
    else a.progress[week] = Math.max(0, Math.min(100, +pct));
    return a;
  }

  /* المسار الحرج — علاقات نهاية/بداية (FS). بيرجع حالة صريحة عن الناقص والدوري */
  function cpm(p, codes) {
    codes = codes || Object.keys(p.activities || {});
    var dur = {}, deps = {}, undated = [], missingDep = [], unknownDep = [];
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      if (a.dur === null || a.dur === undefined || !(+a.dur > 0)) { undated.push(c); dur[c] = null; }
      else dur[c] = +a.dur;
      deps[c] = (a.deps || []).slice();
    });
    var known = {}; codes.forEach(function (c) { known[c] = 1; });
    codes.forEach(function (c) {
      deps[c] = deps[c].filter(function (d) {
        if (!known[d]) { unknownDep.push(c + '→' + d); return false; }
        return true;
      });
    });
    // كشف الدورات
    var color = {}, stack = [], cycles = [];
    function dfs(c) {
      color[c] = 1; stack.push(c);
      deps[c].forEach(function (d) {
        if (color[d] === 1) cycles.push(stack.slice(stack.indexOf(d)).concat([d]).join(' → '));
        else if (!color[d]) dfs(d);
      });
      stack.pop(); color[c] = 2;
    }
    codes.forEach(function (c) { if (!color[c]) dfs(c); });

    // الترتيب الطوبولوجي (لو فيه دورة نوقف ونقول)
    var order = [], seen = {};
    function topo(c) { if (seen[c]) return; seen[c] = 1; deps[c].forEach(topo); order.push(c); }
    codes.forEach(topo);

    var ES = {}, EF = {}, LF = {}, LS = {}, TF = {};
    order.forEach(function (c) {
      if (dur[c] === null) { ES[c] = null; EF[c] = null; return; }
      var maxEnd = 0, allDated = true;
      deps[c].forEach(function (d) {
        if (EF[d] === null || EF[d] === undefined) { allDated = false; return; }
        if (EF[d] > maxEnd) maxEnd = EF[d];
      });
      if (!allDated) { ES[c] = null; EF[c] = null; missingDep.push(c); return; }
      ES[c] = maxEnd; EF[c] = maxEnd + dur[c];
    });
    var horizon = 0;
    Object.keys(EF).forEach(function (c) { if (EF[c] !== null && EF[c] > horizon) horizon = EF[c]; });
    var rev = order.slice().reverse();
    rev.forEach(function (c) {
      if (dur[c] === null || EF[c] === null) { LF[c] = null; LS[c] = null; TF[c] = null; return; }
      var succ = codes.filter(function (x) { return (deps[x] || []).indexOf(c) >= 0; });
      if (!succ.length) { LF[c] = horizon; }
      else {
        var minStart = Infinity, allOk = true;
        succ.forEach(function (s) { if (LS[s] === null || LS[s] === undefined) { allOk = false; return; } if (LS[s] < minStart) minStart = LS[s]; });
        LF[c] = allOk ? minStart : null;
      }
      if (LF[c] === null) { LS[c] = null; TF[c] = null; return; }
      LS[c] = LF[c] - dur[c];
      TF[c] = LS[c] - ES[c];
    });
    var critical = codes.filter(function (c) { return TF[c] !== null && TF[c] === 0; });
    var dated = codes.filter(function (c) { return dur[c] !== null; }).length;
    return {
      status: cycles.length ? 'cycle' : (undated.length || missingDep.length ? 'partial' : 'complete'),
      total: codes.length, dated: dated, undated: undated,
      blocked_by_undated: missingDep, unknown_deps: unknownDep, cycles: cycles,
      horizon_days: horizon, weeks: Math.ceil(horizon / 7),
      ES: ES, EF: EF, LS: LS, LF: LF, float: TF, critical: critical,
      note_ar: cycles.length ? 'فيه دورة في العلاقات — المسار الحرج مش محسوب.'
        : (undated.length ? undated.length + ' نشاط بلا مدة — النتيجة جزئية.' : '')
    };
  }

  /* منحنى S: توزيع التكلفة على الأسابيع بالتناسب الخطي على مدة النشاط */
  function sCurve(p, codes) {
    var s = cpm(p, codes);
    var weeks = s.weeks || 0;
    var planned = [], plannedCost = [];
    for (var i = 0; i < weeks; i++) { planned.push(0); plannedCost.push(0); }
    var totalCost = 0, missingCost = [], included = 0;
    codes.forEach(function (c) { if (s.ES[c] !== null && s.ES[c] !== undefined) included++; });
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      if (s.ES[c] === null || s.ES[c] === undefined) return;
      var st = Math.floor(s.ES[c] / 7), en = Math.max(st, Math.ceil(s.EF[c] / 7) - 1);
      var span = en - st + 1;
      var cost = (a.cost === null || a.cost === undefined) ? null : +a.cost;
      if (cost === null) missingCost.push(c);
      for (var w = st; w <= en; w++) {
        if (w >= weeks) break;
        planned[w] += (included ? 100 / span / included : 0);
        if (cost !== null) plannedCost[w] += cost / span;
      }
      if (cost !== null) totalCost += cost;
    });
    // نسب تراكمية
    var cum = [], run = 0, cumCost = [], runCost = 0;
    planned.forEach(function (v) { run += v; cum.push(Math.round(run * 10) / 10); });
    plannedCost.forEach(function (v) { runCost += v; cumCost.push(Math.round(runCost)); });
    return { weeks: weeks, cpm: s, planned_pct_cum: cum, planned_cost_cum: cumCost, included: included,
      total_cost: totalCost, missing_cost: missingCost,
      note_ar: [s.note_ar, missingCost.length ? (missingCost.length + ' نشاط بلا تكلفة — منحنى التكلفة جزئي.') : ''].filter(Boolean).join(' ') };
  }

  /* القيمة المكتسبة: PV من المنحنى، EV من نسب الإنجاز الأسبوعية، AC من الصرف المسجل */
  /* weeksElapsed: عدد الأسابيع المنقضية (١ = نهاية أول أسبوع). أسابيع الإنجاز مرقّمة ١..N */
  function evm(p, codes, weeksElapsed, acSpent) {
    var sc = sCurve(p, codes);
    var wi = Math.max(1, Math.min(+weeksElapsed || 1, sc.weeks || 1));
    var plannedPct = sc.planned_pct_cum[wi - 1] || 0;
    var pv = sc.total_cost * plannedPct / 100;
    var ev = 0, missing = [];
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      if (a.cost === null || a.cost === undefined) { if (a.dur) missing.push(c); return; }
      var pr = a.progress || {};
      var keys = Object.keys(pr).map(Number).filter(function (k) { return k <= wi; }).sort(function (x, y) { return x - y; });
      var pct = keys.length ? pr[keys[keys.length - 1]] : 0;
      ev += (+a.cost) * pct / 100;
    });
    var ac = (acSpent === null || acSpent === undefined || isNaN(+acSpent)) ? null : +acSpent;
    var out = { weeks_elapsed: wi, pv: Math.round(pv), ev: Math.round(ev), ac: ac,
      partial: sc.cpm.status !== 'complete' || missing.length > 0,
      missing_cost: missing, note_ar: sc.note_ar };
    if (ac !== null && ac > 0) { out.cpi = Math.round((ev / ac) * 100) / 100; }
    if (pv > 0) { out.spi = Math.round((ev / pv) * 100) / 100; }
    return out;
  }

  var SUGGEST = null;
  function loadSuggest() {
    if (SUGGEST) return Promise.resolve(SUGGEST);
    return (root.SF_PAYLOAD && root.SF_PAYLOAD.json ? root.SF_PAYLOAD.json('data/pm-suggest.json', function () { return root.fetch('data/pm-suggest.json').then(function (r) { return r.json(); }); }) : root.fetch('data/pm-suggest.json').then(function (r) { return r.json(); }))
      .then(function (j) { SUGGEST = j; return j; }).catch(function () { return null; });
  }
  /* اقتراح مدة لنشاط — بيرجع {days, source:'suggested', why} أو null لو مفيش اقتراح */
  function suggestFor(actv) {
    if (!SUGGEST || !actv) return null;
    var doc = String(actv.doc || '').replace(/-\d+$/, '');
    if (doc && SUGGEST.by_doc_prefix && SUGGEST.by_doc_prefix[doc] != null)
      var why = (SUGGEST.why_ar && SUGGEST.why_ar[doc]) ? (doc + ' — ' + SUGGEST.why_ar[doc]) : doc;
      return { days: SUGGEST.by_doc_prefix[doc], source: 'suggested', why: why };
    return null;   // مفيش عائلة RAMS = مفيش اقتراح (بيفضل «مش متحدد»)
  }
  function applySuggestions(p, acts) {
    var n = 0;
    (acts || []).forEach(function (a) {
      var cur = (p.activities || {})[a.code];
      if (cur && (cur.dur !== null && cur.dur !== undefined)) return;   // متسابش اللي اتحدد
      var s = suggestFor(a);
      if (!s) return;
      var rec = act(p, a.code);
      rec.dur = s.days; rec.dur_source = 'suggested'; rec.dur_why = s.why; rec.dur_edited = false;
      n++;
    });
    return n;
  }


  /* ---------- المستخلص الشهري: من تكلفة النشاط × نسبة إنجازه ---------- */
  function latestProgress(a, uptoWeek) {
    var pr = (a && a.progress) || {};
    var keys = Object.keys(pr).map(Number).filter(function (k) { return !uptoWeek || k <= uptoWeek; }).sort(function (x, y) { return x - y; });
    return keys.length ? pr[keys[keys.length - 1]] : null;
  }
  /* opts: {retention_pct, advance_amount, advance_recovery_pct, deductions, vat_pct, upto_week}
     كل نسبة فاضية = «مش محسوب»، مفيش افتراضات */
  function certificate(p, codes, opts) {
    opts = opts || {};
    var rows = [], totalCost = 0, executed = 0, withCost = 0, withProgress = 0, missingCost = [], missingProgress = [];
    codes.forEach(function (c) {
      var a = (p.activities || {})[c] || {};
      var cost = (a.cost === null || a.cost === undefined) ? null : +a.cost;
      var pct = latestProgress(a, opts.upto_week);
      if (cost === null) { missingCost.push(c); }
      else { withCost++; totalCost += cost; }
      if (pct === null) missingProgress.push(c);
      else withProgress++;
      var value = (cost !== null && pct !== null) ? cost * pct / 100 : null;
      if (value !== null) executed += value;
      rows.push({ code: c, cost: cost, pct: pct, value: value });
    });
    var retPct = (opts.retention_pct === '' || opts.retention_pct === undefined || opts.retention_pct === null) ? null : +opts.retention_pct;
    var advAmt = (opts.advance_amount === '' || opts.advance_amount === undefined || opts.advance_amount === null) ? null : +opts.advance_amount;
    var advPct = (opts.advance_recovery_pct === '' || opts.advance_recovery_pct === undefined || opts.advance_recovery_pct === null) ? null : +opts.advance_recovery_pct;
    var ded = (opts.deductions === '' || opts.deductions === undefined || opts.deductions === null) ? null : +opts.deductions;
    var vatPct = (opts.vat_pct === '' || opts.vat_pct === undefined || opts.vat_pct === null) ? null : +opts.vat_pct;

    var retention = retPct === null ? null : executed * retPct / 100;
    var advanceRecovery = advPct === null ? null : executed * advPct / 100;
    if (advAmt !== null && advanceRecovery !== null && advanceRecovery > advAmt) advanceRecovery = advAmt;
    var net = executed;
    var parts = [];
    if (retention !== null) { net -= retention; parts.push('استقطاع ' + retPct + '%'); }
    if (advanceRecovery !== null) { net -= advanceRecovery; parts.push('استرداد مقدمة ' + advPct + '%'); }
    if (ded !== null) { net -= ded; parts.push('استقطاعات أخرى'); }
    var vat = vatPct === null ? null : net * vatPct / 100;
    var due = vat === null ? null : net + vat;
    return {
      rows: rows,
      executed: Math.round(executed),
      total_cost: Math.round(totalCost),
      with_cost: withCost, total: codes.length,
      with_progress: withProgress,
      missing_cost: missingCost, missing_progress: missingProgress,
      retention: retention === null ? null : Math.round(retention),
      advance_recovery: advanceRecovery === null ? null : Math.round(advanceRecovery),
      deductions: ded,
      net: (retention === null || advanceRecovery === null || ded === null) ? null : Math.round(net),
      vat: vat === null ? null : Math.round(vat),
      due: due === null ? null : Math.round(due),
      incomplete: (retention === null || advanceRecovery === null || ded === null || vatPct === null || missingCost.length > 0 || missingProgress.length > 0),
      note_ar: [
        missingCost.length ? missingCost.length + ' نشاط بلا تكلفة' : '',
        missingProgress.length ? missingProgress.length + ' نشاط بلا نسبة إنجاز' : '',
        (retPct === null || advPct === null || ded === null || vatPct === null) ? 'فيه شروط تعاقد لسه مش مدخلة' : ''
      ].filter(Boolean).join(' · ')
    };
  }

  /* التدفق النقدي: من المستخلصات (شهر + مستحق) ومدة السداد */
  function cashflow(p, certs, termDays) {
    certs = certs || [];
    var term = (termDays === '' || termDays === undefined || termDays === null) ? null : +termDays;
    var rows = [], cum = 0;
    certs.forEach(function (c) {
      var due = (c.due === null || c.due === undefined) ? null : +c.due;
      var paid = (c.paid === null || c.paid === undefined) ? null : +c.paid;
      var expected = (due === null || term === null) ? null : due;
      if (due !== null) cum += due;
      rows.push({ month: c.month || '', due: due, term_days: term, expected_month: (term === null || !c.month) ? null : shiftMonth(c.month, Math.ceil(term / 30)), paid: paid, cum: Math.round(cum) });
    });
    return { rows: rows, total_due: Math.round(cum), term_days: term,
      note_ar: term === null ? 'مدة السداد مش مدخلة — التدفق الزمني مش محسوب.' : '' };
  }
  function shiftMonth(ym, n) {
    var m = /^(\d{4})-(\d{2})$/.exec(String(ym));
    if (!m) return null;
    var y = +m[1], mo = +m[2] - 1 + n;
    y += Math.floor(mo / 12); mo = ((mo % 12) + 12) % 12;
    return y + '-' + (mo + 1 < 10 ? '0' + (mo + 1) : mo + 1);
  }

  root.SF_PM = { KEY: KEY, certificate: certificate, cashflow: cashflow, loadSuggest: loadSuggest, suggestFor: suggestFor, applySuggestions: applySuggestions, emptyProject: emptyProject, load: load, save: save, act: act,
    setDuration: setDuration, setManualDuration: setManualDuration, setDeps: setDeps, setCost: setCost,
    setProgress: setProgress, cpm: cpm, sCurve: sCurve, evm: evm };
})(typeof window !== 'undefined' ? window : this);
