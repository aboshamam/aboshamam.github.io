/* قارئ قاعدة الأسعار (Schema v1.2) — بيشتغل أوفلاين من ملفات محلية */
(function (root) {
  'use strict';
  var CACHE = {}, POLICY = null, MANIFEST = null;
  var DB = 'sf-prices';

  function fetchJson(url) {
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  /* لو فيه حزمة مشفّرة مفتوحة بالترخيص، الأسعار بتتقرأ منها — مش من الشبكة */
  function get(url) {
    if (root.SF_PAYLOAD && root.SF_PAYLOAD.json) {
      return root.SF_PAYLOAD.json(url, function () { return fetchJson(url); });
    }
    return fetchJson(url);
  }
  function base() { return document.documentElement.getAttribute('data-prices-base') || 'prices/'; }

  /* مخطط v1.3: بلوك policy جوه ملف الإصدار بمفاتيح مختلفة — نوحّدها */
  function normalizePolicy(p) {
    if (!p) return null;
    return {
      version: p.version, updated: p.updated,
      overhead_pct: p.overheads_pct, site_setup_pct: p.site_prep_pct, risk_pct: p.risk_pct,
      deviation_alert_pct: p.price_deviation_alert_pct,
      margin_pct_by_operation: p.margin_pct_by_operation || {},
      open_categories: p.open_categories || [],
      premium_categories: p.premium_categories || [],
      unverified: p.unverified || [], note_ar: p.note_ar || ''
    };
  }

  function loadManifest() {
    if (MANIFEST) return Promise.resolve(MANIFEST);
    return get(base() + 'manifest.json').then(function (m) { MANIFEST = m; return m; });
  }
  function loadPolicy() {
    if (POLICY) return Promise.resolve(POLICY);
    return get(base() + 'policy.json').then(function (p) { POLICY = p; return p; }).catch(function () { POLICY = null; return null; });
  }

  /* يحمّل طبقة بلد: الأحدث، ولو فشل أو البند ناقص يرجع للإصدار السابق */
  function loadCountry(cc) {
    cc = cc || 'EG';
    if (CACHE[cc] && POLICY) return Promise.resolve(CACHE[cc]);
    return loadManifest().then(function (m) {
      var rel = (m.releases || []).filter(function (r) { return r.layer === 'country' && r.country === cc; })
        .sort(function (a, b) { return String(b.version).localeCompare(String(a.version)); });
      if (!rel.length) throw new Error('مفيش إصدار للبلد ' + cc);
      var latest = rel[0];
      return get(base() + latest.path).then(function (doc) {
        // الإصدار السابق للـfallback: أول إصدار أقدم بيتم تحميله فعلًا (مش بالضرورة اللي بعده مباشرة)
        var older = (function () {
          var chain = rel.slice(1);
          function next(i) {
            if (i >= chain.length) return Promise.resolve(null);
            return get(base() + chain[i].path).catch(function () { return next(i + 1); });
          }
          return next(0);
        })();
        return older.then(function (prev) {
          var idx = {};
          (doc.items || []).forEach(function (it) { idx[it.id] = it; });
          var prevIdx = {};
          if (prev) (prev.items || []).forEach(function (it) { prevIdx[it.id] = it; });
          // السياسة: من الأحدث، وإلا من الإصدار السابق (v1.3)، وإلا ملف policy.json القديم
          if (doc.policy) POLICY = normalizePolicy(doc.policy);
          else if (prev && prev.policy) POLICY = normalizePolicy(prev.policy);
          if (!POLICY) loadPolicy();
          var out = {
            doc: doc, prev: prev, items: idx, prevItems: prevIdx,
            country: doc.country, release: doc.release, fx: doc.fx,
            coverage: doc.coverage, caveats: doc.caveats_ar || []
          };
          CACHE[cc] = out;
          return out;
        });
      });
    });
  }

  /* تعديلات المستخدم — للفئات المفتوحة بس، وبتفضل بعد التحديث الشهري */
  function overrides() {
    try { return JSON.parse(localStorage.getItem(DB + '-overrides') || '{}'); } catch (e) { return {}; }
  }
  function setOverride(id, value) {
    // فئات النشرات الرسمية مقفولة: مفيش تعديل مستخدم عليها
    var cc = 'EG', c = CACHE[cc];
    if (c && c.items[id] && isPremium(c.items[id].category)) {
      var licensed = !!(root.SF_LICENSE && root.SF_LICENSE.has('prices'));
      if (!licensed) return { blocked: true, category: c.items[id].category, needs_license: true };
    }
    var o = overrides();
    if (value === '' || value === null || value === undefined || isNaN(+value)) delete o[id];
    else o[id] = +value;
    try { localStorage.setItem(DB + '-overrides', JSON.stringify(o)); } catch (e) {}
    return o;
  }
  function clearOverrides() { try { localStorage.removeItem(DB + '-overrides'); } catch (e) {} }

  /* ---------- الإدخال اليدوي المتعاقد عليه (SCHEMA §10) ---------- */
  function manualAll() {
    try { return JSON.parse(localStorage.getItem(DB + '-manual') || '{}'); } catch (e) { return {}; }
  }
  function manualFor(id) { var m = manualAll()[id]; return m || null; }
  /* الحد الأدنى: value + source_name + price_date — من غيرهم مرفوض */
  function setManual(id, entry) {
    entry = entry || {};
    var v = parseFloat(entry.value);
    var src = (entry.source_name || '').trim();
    var dt = (entry.price_date || '').trim();
    if (isNaN(v) || !src || !/^\d{4}-\d{2}-\d{2}$/.test(dt)) {
      return { rejected: true, reason: 'الإدخال اليدوي لازم قيمة + اسم المصدر + تاريخ السعر (سنة-شهر-يوم).' };
    }
    var all = manualAll();
    all[id] = {
      item_id: id, value: v, source_name: src, source_url: entry.source_url || null,
      price_date: dt, entered_at: new Date().toISOString(), entered_by: 'user', confidence: 'manual'
    };
    try { localStorage.setItem(DB + '-manual', JSON.stringify(all)); } catch (e) {}
    return { saved: true, entry: all[id] };
  }
  function clearManual(id) {
    var all = manualAll();
    if (id) delete all[id]; else all = {};
    try { localStorage.setItem(DB + '-manual', JSON.stringify(all)); } catch (e) {}
  }

  /* ---------- أساس سعر الحساب: السوق (افتراضي) أو النشرة الرسمية ---------- */
  var BASIS_KEY = DB + '-basis';
  function basisAll() { try { return JSON.parse(localStorage.getItem(BASIS_KEY) || '{}'); } catch (e) { return {}; } }
  function projectBasis() { var b = basisAll(); return b.__project === 'official' ? 'official' : 'market'; }
  function setProjectBasis(mode) {
    var b = basisAll(); b.__project = (mode === 'official') ? 'official' : 'market';
    try { localStorage.setItem(BASIS_KEY, JSON.stringify(b)); } catch (e) {}
  }
  function setItemBasis(id, mode) {
    var b = basisAll();
    if (!mode) delete b[id]; else b[id] = (mode === 'official' ? 'official' : 'market');
    try { localStorage.setItem(BASIS_KEY, JSON.stringify(b)); } catch (e) {}
  }
  function basisFor(id) { var b = basisAll(); return b[id] || projectBasis(); }
  function marketAvg(m) { return (m && m.min != null && m.max != null) ? (m.min + m.max) / 2 : null; }

  /* ---------- نسبة الحديد للبند المشتق ---------- */
  function ratioAll() { try { return JSON.parse(localStorage.getItem(DB + '-ratios') || '{}'); } catch (e) { return {}; } }
  function setRatio(id, kg) {
    var all = ratioAll();
    if (kg === '' || kg === null || isNaN(+kg) || +kg <= 0) delete all[id]; else all[id] = +kg;
    try { localStorage.setItem(DB + '-ratios', JSON.stringify(all)); } catch (e) {}
    return all;
  }

  function isOpen(category) {
    return !!(POLICY && (POLICY.open_categories || []).indexOf(category) >= 0);
  }
  function isPremium(category) {
    return !!(POLICY && (POLICY.premium_categories || []).indexOf(category) >= 0);
  }

  /* السعر الفعّال: تعديل المستخدم (لو الفئة مفتوحة) وإلا الاسترشادي */
  function effective(cc, id) {
    var c = CACHE[cc || 'EG'];
    if (!c) return null;
    var it = c.items[id];
    var usedFallback = false;
    if (it && (it.benchmark.value === null || it.benchmark.value === undefined) && c.prevItems[id] && c.prevItems[id].benchmark.value !== null) {
      it = c.prevItems[id]; usedFallback = true;
    }
    if (!it) return null;
    var o = overrides();
    var user = (isOpen(it.category) && o[id] !== undefined) ? o[id] : null;
    var bm = it.benchmark;
    var man = manualFor(id);
    var derivedInfo = null;
    var derivedValue = null;
    if (it.derived) {
      var ratio = ratioAll()[id];
      var comps = (it.derived.components || []).map(function (cid) { return effective(cc, cid); });
      derivedInfo = {
        formula_ar: it.derived.formula_ar, components: comps,
        ratio: (ratio != null ? ratio : it.derived.steel_ratio_kg_per_m3),
        ratioStatus: it.derived.ratio_status, note_ar: it.derived.note_ar
      };
      if (ratio != null && comps.length === 2 && comps[0] && comps[1] && comps[0].value && comps[1].value) {
        derivedValue = comps[0].value + (ratio / 1000 * comps[1].value);
      }
    }
    var flags = (bm.ui_flags || []).slice();
    if (bm.computed) flags.push('computed');
    if (usedFallback) flags.push('from_previous_release');
    return {
      id: it.id, name_ar: it.name_ar, name_en: it.name_en, category: it.category,
      unit: it.unit, currency: bm.currency || (c.country && c.country.currency),
      benchmark: bm.value, range_min: bm.range_min, range_max: bm.range_max,
      basis: bm.basis, computed: !!bm.computed, confidence: bm.confidence,
      status: bm.status, note_ar: bm.note_ar, price_date: bm.price_date, read_date: bm.read_date,
      market: bm.market_snapshot || null, sources: it.sources || [],
      official_value: (bm.value != null ? bm.value : null),
      market_avg: marketAvg(bm.market_snapshot),
      basis_used: basisFor(id),
      gap_pct: (function () {
        var avg = marketAvg(bm.market_snapshot);
        if (avg == null || bm.value == null) return null;
        return (bm.value - avg) / avg * 100;
      })(),
      flags: flags, user_value: user,
      manual: man,
      derived: derivedInfo,
      derived_value: derivedValue,
      value: (function () {
        if (man) return man.value;
        if (derivedValue != null) return derivedValue;
        if (user !== null) return user;
        var useMarket = basisFor(id) === 'market';
        var avg = marketAvg(bm.market_snapshot);
        if (useMarket && avg != null) return Math.round(avg * 100) / 100;
        return bm.value;
      })(),
      documented: bm.value !== null && bm.value !== undefined,
      documented_value: (bm.value !== null && bm.value !== undefined) ? bm.value : null,
      confidence_effective: man ? 'manual' : bm.confidence,
      open: isOpen(it.category), premium: isPremium(it.category),
      release: (usedFallback && c.prev ? c.prev.release : c.release)
    };
  }

  function deviation(cc, id) {
    var e = effective(cc, id);
    if (!e || !e.documented || e.user_value === null || !e.benchmark) return null;
    var pct = (e.user_value - e.benchmark) / e.benchmark * 100;
    var lim = (POLICY && POLICY.deviation_alert_pct) || 25;
    return { pct: pct, alert: Math.abs(pct) >= lim, limit: lim };
  }

  /* ربط المهن في الحاسبة بفئات العمالة في القاعدة */
  var LABOUR_MAP = {
    TR01: 'labor_steel_fixer', TR02: 'labor_carpenter_reinforced',
    TR10: 'labor_plumber', TR11: 'labor_electrician',
    TR28: 'labor_supervisor', TR29: 'labor_laborer',
    TR31: 'labor_laborer', TR32: 'labor_laborer', TR37: 'labor_laborer', TR38: 'labor_laborer',
    TR41: 'labor_laborer', TR42: 'labor_laborer', TR44: 'labor_laborer', TR48: 'labor_laborer',
    TR50: 'labor_laborer', TR65: 'labor_laborer'
  };
  function labourId(code) { return LABOUR_MAP[code] || null; }

  root.SF_PRICES = {
    loadCountry: loadCountry, loadPolicy: loadPolicy, loadManifest: loadManifest,
    effective: effective, deviation: deviation, overrides: overrides, setOverride: setOverride,
    clearOverrides: clearOverrides, isOpen: isOpen, isPremium: isPremium,
    manualAll: manualAll, manualFor: manualFor, setManual: setManual, clearManual: clearManual,
    setRatio: setRatio, ratioAll: ratioAll,
    projectBasis: projectBasis, setProjectBasis: setProjectBasis, setItemBasis: setItemBasis, basisFor: basisFor,
    labourId: labourId, policy: function () { return POLICY; },
    cache: function () { return CACHE; },
    releaseInfo: function () {
      var c = CACHE['EG']; if (!c || !c.release) return null;
      var r = c.release, newest = null;
      var arr = Array.isArray(c.items) ? c.items : Object.keys(c.items || {}).map(function (k) { return c.items[k]; });
      arr.forEach(function (it) {
        var d = it.benchmark && it.benchmark.price_date;
        if (d && (!newest || d > newest)) newest = d;
      });
      return { release: r.version, generated_at: r.generated_at, newest_price_date: newest };
    }
  };
})(typeof window !== 'undefined' ? window : this);
