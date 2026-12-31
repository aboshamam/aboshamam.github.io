/* واجهة تسعير البند — عربي/إنجليزي من البداية.
   مفيش رقم مكتوب بالإيد: كل حاجة من قاعدة الأسعار أو من مدخلات المستخدم. */
(function (root) {
  'use strict';
  var DB = null, POL = null;

  function EN() { return !!(root.SF_EN && root.SF_EN()); }
  function L(ar, en) { return EN() ? en : ar; }

  function $(id) { return document.getElementById(id); }
  function fmt(v) { return (v == null) ? '—' : Math.round(v).toLocaleString('en-US'); }
  /* أي رقم إصدار أو تاريخ لاتيني بيتعزل عشان ما يتقلبش في السياق العربي */
  function iso(t) {
    return String(t == null ? '' : t).replace(/(\d{4}-\d{2}(?:-\d{2})?(?:\.\d+)?)/g, '<bdi dir="ltr">$1</bdi>');
  }

  function load() {
    if (!root.SF_PRICES) return Promise.resolve(null);
    return Promise.all([root.SF_PRICES.loadCountry('EG'), root.SF_PRICES.loadManifest().catch(function () { return null; })])
      .then(function (r) {
        DB = r[0];
        POL = root.SF_PRICES.policy ? root.SF_PRICES.policy() : null;
        return DB;
      }).catch(function () { return null; });
  }

  /* نصوص الواجهة: بتتطبق على العناصر الثابتة وقت التهيئة */
  function paintChrome() {
    var card = $('prCard');
    if (!card) return;
    var h = card.querySelector('h3');
    if (h) h.textContent = L('تسعير بند من قاعدة الأسعار', 'Price an item from the price base');
    var lead = card.querySelector('p.lead');
    if (lead) lead.textContent = L('السعر بيتبني من قاعدة أسعار بتاريخها + النسب المقفولة. أي بند سعره غير موثّق بيظهر كده ومش بيتحسب صفر.',
      'The price is built from the dated price base plus the locked ratios. An item with no documented price says so and is never counted as zero.');
    var labels = card.querySelectorAll('.pr-grid label');
    var arLabels = ['البند', 'الكمية', 'ساعات العمالة', 'معدل الساعة (ج.م)', 'أساس الفقد', 'نسبة الفقد % (اختياري)'];
    var enLabels = ['Item', 'Quantity', 'Labour hours', 'Hourly rate (EGP)', 'Waste basis', 'Waste % (optional)'];
    labels.forEach(function (lb, i) {
      var txt = lb.childNodes[0];
      if (txt && txt.nodeType === 3) txt.nodeValue = L(arLabels[i] || '', enLabels[i] || '');
    });
    var qty = $('prQty'); if (qty) qty.placeholder = '0';
    var wEl = $('prWaste');
    if (wEl) wEl.placeholder = L('إلزامية لو الفئة مش موثّقة', 'required if no range');
    var wLab = $('prWaste') && $('prWaste').parentNode && $('prWaste').parentNode.childNodes[0];
    if (wLab && wLab.nodeType === 3) wLab.nodeValue = L('نسبة الفقد %', 'Waste %');
    var wo = $('prWasteOn');
    if (wo && wo.options.length >= 2) {
      wo.options[0].text = L('خامات فقط', 'Materials only');
      wo.options[1].text = L('خامات + عمالة', 'Materials + labour');
    }
    var go = $('prGo'); if (go) go.textContent = L('احسب', 'Calculate');
  }

  function fillItems() {
    var sel = $('prItem');
    if (!sel || !DB) return;
    var list = root.SF_PRICING ? root.SF_PRICING.itemList(DB) : [];
    if (!list.length) { sel.innerHTML = '<option value="">' + L('مفيش بنود في القاعدة', 'No items in the base') + '</option>'; return; }
    sel.innerHTML = list.map(function (it) {
      var ok = it.benchmark && typeof it.benchmark.value === 'number';
      var locked = ((POL && POL.premium_categories) || []).indexOf(it.category) >= 0 && (!window.SF_LICENSE || window.SF_LICENSE.tier() !== 'premium');
      return '<option value="' + it.id + '">' + (EN() && it.name_en ? it.name_en : (it.name_ar || it.id)) + ' — ' + (window.SF_UNIT ? window.SF_UNIT(it.unit) : it.unit) +
        (locked ? L(' (بالترخيص)', ' (license only)') : (ok ? '' : L(' (غير موثّق)', ' (undocumented)'))) + '</option>';
    }).join('');
  }

  function render(res) {
    var out = $('prOut');
    if (!out) return;
    if (!res) { out.innerHTML = '<div class="pr-none">' + L('قاعدة الأسعار مش متاحة على الجهاز ده.', 'The price base is not available on this device.') + '</div>'; return; }
    if (res.status === 'need_waste') {
      out.innerHTML = '<div class="pr-none"><b>' + L('خانة الفقد إلزامية للفئة دي.', 'The waste field is required for this category.') + '</b> ' +
        L('نسبتها مش موثّقة في قاعدة الأسعار — اكتب النسبة بنفسك. مش هحسب برقم مخترع.', 'Its range is not documented in the price base — enter the percentage yourself. I will not calculate with an invented number.') + '</div>';
      var w = $('prWaste'); if (w) { w.classList.add('req'); w.focus(); }
      return;
    }
    if (res.status === 'unverified') {
      out.innerHTML = '<div class="pr-none"><b>' + L('مش هينفع أحسب.', 'Cannot calculate.') + '</b> ' + (res.notes || []).join(' ') + '</div>';
      return;
    }
    var rows = res.lines.map(function (l) {
      return '<tr><td>' + l.ar + '</td><td class="n">' + fmt(l.v) + '</td><td class="s">' +
        (l.src ? '<bdi>' + iso(l.src) + '</bdi>' + (l.as_of ? ' · ' + iso(l.as_of) : '') : '—') + '</td></tr>';
    }).join('');
    out.innerHTML =
      '<table class="pr-tbl"><thead><tr><th>' + L('البند', 'Line') + '</th><th>' + L('القيمة (ج.م)', 'Amount (EGP)') + '</th><th>' + L('المصدر والتاريخ', 'Source and date') + '</th></tr></thead><tbody>' + rows +
      '<tr class="tot"><td>' + L('الإجمالي', 'Total') + '</td><td class="n">' + fmt(res.total) + '</td><td class="s">' +
      (res.checksum && res.checksum.ok ? L('مجموع السطور مطابق', 'Lines add up') : L('مش مطابق — راجع', 'Does not add up — check')) + '</td></tr></tbody></table>' +
      (res.notes && res.notes.length ? '<div class="pr-note">' + res.notes.join(' ') + '</div>' : '');
  }

  function calc() {
    if (!root.SF_PRICING || !DB) return;
    var id = ($('prItem') || {}).value;
    var item = root.SF_PRICING.itemById(DB, id);
    var hours = parseFloat(($('prHours') || {}).value);
    var rate = parseFloat(($('prRate') || {}).value);
    var waste = parseFloat(($('prWaste') || {}).value);
    var wEl = $('prWaste'); if (wEl) wEl.classList.remove('req');
    var res = root.SF_PRICING.price(item, {
      qty: parseFloat(($('prQty') || {}).value),
      waste_pct: isFinite(waste) ? waste : null,
      waste_on: ($('prWasteOn') || {}).value || 'materials',
      labor: (isFinite(hours) && isFinite(rate)) ? { hours: hours, rate: rate, source: L('مدخل من المستخدم', 'Entered by the user') } : null,
      operation: 'construction',
      policy: POL,
      db: DB
    });
    render(res);
  }

  function init() {
    if (!$('prCard')) return;
    paintChrome();
    var go = $('prGo');
    if (go) go.onclick = calc;
    if (!DB) load().then(function () { fillItems(); });
    else fillItems();
  }

  root.SF_PRICING_UI = { init: init, calc: calc, load: load, paint: paintChrome };
  document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { if ($('prCard')) init(); }, 600); });
})(typeof window !== 'undefined' ? window : this);
