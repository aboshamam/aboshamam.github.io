/* المؤشرات اللونية: هامش · انحراف السعر عن السوق · انحراف التكلفة.
   كل الحدود مشتقة من سياسة قاعدة الأسعار (مفيش رقم مخترع في الكود):
   - الهامش: أخضر لو ≥ هامش نوع العملية · أصفر لو ≥ ٨٠٪ منه · أحمر أقل.
   - الانحراف: أخضر لو ≤ نصف حد التنبيه · أصفر ≤ حد التنبيه · أحمر أكثر.
   الحدود دي بتتغير مع تحديث قاعدة الأسعار تلقائيًا. */
(function (root) {
  'use strict';
  var NEAR = 0.8;   // «قريب من الحد»

  function policy() {
    try { return (root.SF_PRICES && root.SF_PRICES.policy && root.SF_PRICES.policy()) || null; } catch (e) { return null; }
  }
  function marginThresholds(opType) {
    var p = policy();
    if (!p || !p.margin_pct_by_operation) return null;
    var m = p.margin_pct_by_operation[opType];
    if (m == null) return null;
    return { green: m, amber: Math.round(m * NEAR * 10) / 10, base: m };
  }
  function deviationThresholds() {
    var p = policy();
    if (!p || p.deviation_alert_pct == null) return null;
    var a = +p.deviation_alert_pct;
    return { green: Math.round(a / 2 * 10) / 10, amber: a, base: a };
  }
  function level(value, th) {
    if (value == null || !th) return null;
    if (value >= th.green) return 'green';
    if (value >= th.amber) return 'amber';
    return 'red';
  }
  function levelDev(absPct, th) {
    if (absPct == null || !th) return null;
    if (absPct <= th.green) return 'green';
    if (absPct <= th.amber) return 'amber';
    return 'red';
  }
  function margin(marginPct, opType) {
    var th = marginThresholds(opType);
    var lv = level(marginPct, th);
    if (!lv) return { level: null, text: 'مفيش مرجع', why: 'مفيش هامش معتمد لنوع العملية ده في قاعدة الأسعار.' };
    var word = lv === 'green' ? 'آمن' : (lv === 'amber' ? 'قريب من الحد' : 'تحت الحد');
    return { level: lv, value: marginPct, text: word + ' · ' + marginPct + '%',
      why: 'هامش نوع العملية المعتمد ' + th.base + '% — الأخضر ≥ ' + th.green + '% والأصفر ≥ ' + th.amber + '%' };
  }
  function priceDeviation(calcPrice, marketAvg) {
    var th = deviationThresholds();
    if (!calcPrice || !marketAvg) return { level: null, text: 'مفيش مقارنة', why: 'مفيش سعر سوق مسجّل للبند.' };
    var dev = (calcPrice - marketAvg) / marketAvg * 100;
    var lv = levelDev(Math.abs(dev), th);
    var dir = dev > 0 ? '↑ أعلى من السوق' : (dev < 0 ? '↓ أقل من السوق' : '= السوق');
    var word = lv === 'green' ? 'في المدى' : (lv === 'amber' ? 'بعيد شوية' : (dev > 0 ? 'أغلى من السوق' : 'أرخص من السوق'));
    return { level: lv, dev: Math.round(dev * 10) / 10, dir: dir, text: word + ' · ' + dir + ' ' + Math.abs(Math.round(dev * 10) / 10) + '%',
      why: 'حد التنبيه في السياسة ' + th.amber + '% — الأخضر ≤ ' + th.green + '%' };
  }
  function costDeviation(actual, estimate) {
    var th = deviationThresholds();
    if (actual == null || !estimate) return { level: null, text: 'مفيش صرف مسجل', why: 'التكلفة الفعلية لسه مش مسجلة.' };
    var dev = (actual - estimate) / estimate * 100;
    var lv = levelDev(Math.abs(dev), th);
    var word = lv === 'green' ? 'مطابق' : (lv === 'amber' ? 'انحراف متوسط' : 'انحراف كبير');
    return { level: lv, dev: Math.round(dev * 10) / 10, text: word + ' · ' + (dev > 0 ? '+' : '') + (Math.round(dev * 10) / 10) + '%',
      why: 'الفرق بين المصروف والمقدر — الحدود من سياسة الأسعار (' + th.amber + '%)' };
  }
  function chip(r) {
    if (!r || !r.level) return '<span class="ind ind-none" title="' + (r ? r.why : '') + '">— ' + (r ? r.text : '') + '</span>';
    var icon = r.level === 'green' ? '●' : (r.level === 'amber' ? '▲' : '▼');
    return '<span class="ind ind-' + r.level + '" title="' + r.why + '"><b>' + icon + '</b> ' + r.text + '</span>';
  }
  root.SF_IND = { margin: margin, priceDeviation: priceDeviation, costDeviation: costDeviation, chip: chip,
    marginThresholds: marginThresholds, deviationThresholds: deviationThresholds };
})(typeof window !== 'undefined' ? window : this);
