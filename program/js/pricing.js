/* محرك التسعير — بيحسب سعر بند من قاعدة الأسعار + النسب المقفولة.
   القواعد: كل مبلغ معاه مصدره وتاريخه · اللي مش موثّق يبقى null (مش صفر) ·
   مجموع المكوّنات = السعر النهائي بالحساب · مفيش رقم مكتوب بالإيد. */
(function (root) {
  'use strict';

  function num(v) { return (typeof v === 'number' && isFinite(v)) ? v : null; }

  /* بنود القاعدة: item فيه benchmark.value و range_min/range_max و as_of (تاريخ السعر) */
  function itemList(db) {
    var it = (db && db.items) || [];
    if (Array.isArray(it)) return it;
    return Object.keys(it).map(function (k) { var v = it[k] || {}; if (!v.id) v.id = k; return v; });
  }
  function itemById(db, id) {
    var items = itemList(db);
    for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
    return null;
  }

  function priceOf(item) {
    var b = (item && item.benchmark) || {};
    var v = num(b.value);
    return {
      value: v,                                  // null لو مش موثّق
      min: num(b.range_min), max: num(b.range_max),
      basis: b.basis || null,
      as_of: b.as_of || b.date || (item && item.price_date) || null,
      source: b.source || (item && item.source) || null
    };
  }

  /* الفقد: لازم يكون موثّق في قاعدة الأسعار أو يدخله المستخدم.
     مفيش منتصف نطاق تلقائي — رقم مش موثّق داخل الإجمالي أخطر من مفيش رقم. */
  function wasteFor(category, db) {
    var fromDb = db && db.waste_by_category && db.waste_by_category[category];
    if (fromDb && typeof fromDb.min === 'number') {
      return { min: fromDb.min, max: fromDb.max, source: 'قاعدة الأسعار — إصدار ' + ((db.release || {}).version || ''),
               as_of: (db.release || {}).price_period || null };
    }
    return { min: null, max: null, source: null, as_of: null, unverified: true };
  }

  /* opts: qty · waste_pct · waste_on ('materials' | 'all') · operation (مفتاح الهامش) · policy */
  function price(item, opts) {
    opts = opts || {};
    var p = priceOf(item);
    var qty = num(opts.qty);
    var out = { item: item ? item.id : null, name: item ? (item.name_ar || item.id) : null, unit: item ? item.unit : null,
                qty: qty, unit_price: p, lines: [], total: null, status: 'ok', notes: [] };

    /* الفئات المميزة بتفتح بكود الترخيص بس — قبل أي حساب */
    var polCats = (opts.policy || {});
    var prem = polCats.premium_categories || [];
    var tier = (root.SF_LICENSE && root.SF_LICENSE.tier) ? root.SF_LICENSE.tier() : 'free';
    if (item && prem.indexOf(item.category) >= 0 && tier !== 'premium') {
      out.status = 'locked';
      out.notes.push('الفئة دي بتفتح بكود الترخيص — السعر مش بيتحسب.');
      return out;
    }
    if (p.value == null) { out.status = 'unverified'; out.notes.push('السعر غير موثّق في القاعدة — مش صفر.'); return out; }
    if (qty == null || qty <= 0) { out.status = 'no_qty'; out.notes.push('الكمية مش مدخلة.'); return out; }

    var base = p.value * qty;
    var rel = (opts.db && opts.db.release) || {};
    var srcBase = 'قاعدة الأسعار — إصدار ' + (rel.version || '');
    var asOfBase = p.as_of || rel.price_period || null;
    if (asOfBase && rel.version && String(asOfBase) === String(rel.version)) asOfBase = null;   // مفيش تكرار لنفس القيمة
    out.lines.push({ k: 'base', ar: 'قيمة الخامة', v: base, src: srcBase, as_of: asOfBase });

    /* العمالة بند منفصل: ساعات × معدل (أو مبلغ صريح). مش داخلة في الفقد إلا لو المستخدم اختار كده. */
    var labor = 0;
    if (opts.labor) {
      var lh = num(opts.labor.hours), lr = num(opts.labor.rate);
      labor = (lh != null && lr != null) ? lh * lr : (num(opts.labor.value) || 0);
      if (labor) out.lines.push({ k: 'labor', ar: 'عمالة', v: labor, src: opts.labor.source || null, as_of: opts.labor.as_of || null });
    }

    var wInfo = wasteFor(item ? item.category : null, opts.db || null);
    var wastePct = num(opts.waste_pct);
    var wasteUser = false;
    if (wastePct == null && wInfo.min != null && wInfo.max != null) {
      wastePct = (wInfo.min + wInfo.max) / 2;      // منتصف نطاق **موثّق** في القاعدة
      out.notes.push('الفقد محسوب على منتصف نطاق القاعدة (' + wInfo.min + '–' + wInfo.max + '٪).');
    } else if (wastePct != null) {
      wasteUser = true;
    }
    if (wastePct == null) {
      out.status = 'need_waste';
      out.notes.push('نسبة الفقد للفئة دي مش موثّقة في قاعدة الأسعار — اكتبها بنفسك. مش هحسب برقم مخترع.');
      out.waste_info = wInfo;
      return out;
    }
    var wasteOnAll = opts.waste_on === 'all';
    var wasteBase = wasteOnAll ? (base + labor) : base;   // الافتراضي: الخامات بس
    var waste = wasteBase * wastePct / 100;
    out.lines.push({ k: 'waste',
      ar: 'الفقد ' + wastePct + '%' + (wasteOnAll ? ' (خامات + عمالة)' : ' (خامات فقط)'),
      v: waste,
      src: wasteUser ? 'نسبة أدخلها المستخدم' : wInfo.source,
      as_of: wasteUser ? null : wInfo.as_of });
    out.waste_info = wInfo;

    var pol = opts.policy || {};
    var sub = base + labor + waste;
    var oh = sub * (num(pol.overhead_pct) || 0) / 100;
    var site = sub * (num(pol.site_setup_pct) || 0) / 100;
    var risk = sub * (num(pol.risk_pct) || 0) / 100;
    var polSrc = 'السياسة المقفولة' + (pol.version ? ' ' + pol.version : '');
    var polAsOf = pol.updated || null;
    out.lines.push({ k: 'overhead', ar: 'إداريات ' + (pol.overhead_pct || 0) + '%', v: oh, src: polSrc, as_of: polAsOf });
    out.lines.push({ k: 'site', ar: 'تجهيز موقع ' + (pol.site_setup_pct || 0) + '%', v: site, src: polSrc, as_of: polAsOf });
    out.lines.push({ k: 'risk', ar: 'مخاطرة ' + (pol.risk_pct || 0) + '%', v: risk, src: polSrc, as_of: polAsOf });

    var cost = sub + oh + site + risk;
    out.cost = cost;

    var mPct = (pol.margin_pct_by_operation || {})[opts.operation || 'construction'];
    if (mPct == null) { out.notes.push('هامش العملية مش محدد — السعر بيطلع بتكلفته بس.'); }
    else {
      var margin = cost * mPct / 100;
      out.lines.push({ k: 'margin', ar: 'هامش ' + mPct + '%', v: margin, src: polSrc, as_of: polAsOf });
      cost += margin;
    }
    out.total = cost;

    /* فحص: مجموع السطور = الإجمالي */
    var sum = out.lines.reduce(function (a, l) { return a + l.v; }, 0);
    out.checksum = { sum: sum, total: out.total, ok: Math.abs(sum - out.total) < 0.01 };
    if (!out.checksum.ok) { out.status = 'mismatch'; out.notes.push('مجموع السطور مش مطابق للإجمالي.'); }
    return out;
  }

  root.SF_PRICING = { price: price, priceOf: priceOf, itemById: itemById, itemList: itemList, wasteFor: wasteFor };
})(typeof window !== 'undefined' ? window : this);
