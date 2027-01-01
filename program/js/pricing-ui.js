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
    /* سطر سعر البند المختار: محلي + عالمي + تاريخ + مصدر + قديم + الفرق */
    var sel = $('prItem');
    if (sel && !$('prPrice')) {
      var box = document.createElement('div');
      box.id = 'prPrice';
      box.className = 'pr-price';
      var host = sel.closest('label') || sel.parentNode;
      if (host && host.parentNode) host.parentNode.insertBefore(box, host.nextSibling);
    }
    if (sel && !sel.__sfPriceBound) {
      sel.__sfPriceBound = true;
      sel.addEventListener('change', function () { paintPrice(); paintOver(); });
    }
    paintPrice();
  }

  function paintPrice() {
    var box = $('prPrice');
    if (!box || !DB) return;
    var id = ($('prItem') || {}).value;
    var item = root.SF_PRICING && id ? root.SF_PRICING.itemById(DB, id) : null;
    box.innerHTML = item ? priceLine(item) : '';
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
    paintPrice();
  }


  /* ---------- سطر سعر البند: محلي + عالمي + تاريخ + مصدر + قديم + الفرق ---------- */
  function money(v, cur) {
    if (v == null || !isFinite(v)) return null;
    return fmt(v) + ' ' + (cur || 'EGP');
  }
  function priceLine(item) {
    if (!item) return '';
    var b = item.benchmark || {};
    var rel = (DB && DB.release) || {};
    var cur = item.currency || rel.currency || 'EGP';
    var asOf = b.price_date || b.as_of || item.as_of || null;
    var stale = b.stale === true || item.stale === true || (b.status && b.status === 'stale');
    var val = (typeof b.value === 'number') ? b.value : (typeof item.value === 'number' ? item.value : null);
    var g = item.global || item.world || null;      // السعر العالمي لو موجود في الإصدار
    var src = b.source || b.source_name || item.source || null;
    if (!src) {
      var basisTxt = b.basis === 'official' ? L('نشرة رسمية', 'Official bulletin')
        : (b.basis === 'market' ? L('سوق', 'Market') : null);
      if (basisTxt) {
        src = basisTxt;
        if (typeof b.sources_count === 'number' && b.sources_count > 1) src += ' · ' + b.sources_count + L(' مصادر', ' sources');
      }
    }
    var ms = b.market_snapshot || null;
    var prev = (typeof b.prev_value === 'number') ? b.prev_value : (typeof item.prev_value === 'number' ? item.prev_value : null);
    var chg = (typeof b.change === 'number') ? b.change : (typeof item.change === 'number' ? item.change : null);
    if (chg == null && prev != null && val != null && prev !== 0) chg = (val - prev) / prev * 100;

    var h = '<div class="pr-price">';
    if (val == null) {
      h += '<div class="pr-prow"><span class="pr-tag need">' + L('محتاج سعر', 'Needs a price') + '</span>' +
           '<span class="pr-pval">' + L('البند ده مش متسعّر في القاعدة — مش هيحسب.', 'This item has no price in the base — it will not be calculated.') + '</span></div>';
    } else {
      h += '<div class="pr-prow"><span class="pr-lab">' + L('المحلي', 'Local') + '</span><b class="pr-pval">' + money(val, cur) + '</b>' +
           (asOf ? '<span class="pr-date">' + iso(asOf) + '</span>' : '') +
           (stale ? '<span class="pr-tag stale">' + L('قديم', 'Stale') + '</span>' : '') + '</div>';
      if (g && (typeof g.value === 'number')) {
        h += '<div class="pr-prow"><span class="pr-lab">' + L('العالمي', 'Global') + '</span><b class="pr-pval">' + money(g.value, g.currency || 'USD') + '</b>' +
             (g.as_of || g.price_date ? '<span class="pr-date">' + iso(g.as_of || g.price_date) + '</span>' : '') +
             (g.source ? '<span class="pr-src">' + g.source + '</span>' : '') + '</div>';
      }
      if (chg != null && isFinite(chg) && Math.abs(chg) >= 0.05) {
        var up = chg > 0;
        h += '<div class="pr-prow"><span class="pr-tag ' + (up ? 'up' : 'down') + '">' +
             (up ? L('أغلى من آخر سعر بـ', 'Up from the last price by ') : L('أرخص من آخر سعر بـ', 'Down from the last price by ')) +
             Math.abs(chg).toFixed(1) + '%</span></div>';
      }
    }
    if (ms && typeof ms.min === 'number' && typeof ms.max === 'number') {
        h += '<div class="pr-prow"><span class="pr-lab">' + L('السوق', 'Market') + '</span><b class="pr-pval">' +
             money(ms.min, cur) + ' – ' + money(ms.max, cur) + '</b>' +
             (ms.date ? '<span class="pr-date">' + iso(ms.date) + '</span>' : '') +
             (ms.relation === 'below_official' ? '<span class="pr-tag need">' + L('أقل من الرسمي', 'Below official') + '</span>' : '') + '</div>';
    }
    if (src) h += '<div class="pr-prow pr-srcrow"><span class="pr-lab">' + L('المصدر', 'Source') + '</span><span class="pr-src">' + src + '</span></div>';
    h += '</div>';
    return h;
  }

  /* ---------- النسب المقفولة: من سياسة قاعدة الأسعار، بتاريخها ومصدرها ---------- */
  function pct(v) { return (typeof v === 'number' && isFinite(v)) ? (v + '%') : '—'; }
  function openCats() { return (POL && POL.open_categories) || []; }
  function isOpen(cat) { return openCats().indexOf(cat) >= 0; }
  function paintPolicy() {
    if (!POL) return;
    var set = function (id, v) { var e = $(id); if (e) e.textContent = v; };
    set('polOh', pct(POL.overheads_pct));
    set('polSite', pct(POL.site_prep_pct));
    set('polRisk', pct(POL.risk_pct));
    set('polDev', pct(POL.price_deviation_alert_pct));
    var names = { labour: L('عمالة', 'labour'), aggregate: L('ركام', 'aggregate'), masonry: L('طوب/بلوك', 'masonry'),
                  steel: L('حديد', 'steel'), cement: L('أسمنت', 'cement'), concrete: L('خرسانة', 'concrete'),
                  paint: L('دهانات', 'paint'), pipes: L('مواسير', 'pipes'), electrical: L('كهرباء', 'electrical'), fuel: L('وقود', 'fuel') };
    set('polOpen', openCats().map(function (c) { return names[c] || c; }).join(' · ') || '—');
    var m = $('polMeta');
    if (m) {
      m.textContent = (POL.version ? 'policy v' + POL.version : '') + (POL.updated ? ' · ' + POL.updated : '') +
        (POL.approved_by ? ' · ' + POL.approved_by : '');
      m.title = POL.source || '';
    }
  }
  /* ---------- سعر المستخدم للفئات المفتوحة: يتخزن محليًا ويُستخدم في الحساب ---------- */
  function overKey(id) { return 'sf_price_over_' + ((DB && DB.country) || 'EG') + '_' + id; }
  function getOver(id) { try { var v = parseFloat(localStorage.getItem(overKey(id))); return isFinite(v) && v > 0 ? v : null; } catch (e) { return null; } }
  function setOver(id, v) { try { if (v == null) localStorage.removeItem(overKey(id)); else localStorage.setItem(overKey(id), String(v)); } catch (e) {} }
  function paintOver() {
    var box = $('prOver'), wrap = $('prOverWrap');
    if (!box || !DB) return;
    var id = ($('prItem') || {}).value;
    var item = root.SF_PRICING && id ? root.SF_PRICING.itemById(DB, id) : null;
    var open = !!(item && isOpen(item.category));
    box.disabled = !open;
    if (!open) { box.value = ''; if (wrap) wrap.title = L('الفئة دي مقفولة — سعرها من القاعدة بس.', 'This category is closed — its price comes from the base only.'); return; }
    if (wrap) wrap.title = L('سعرك بيستخدم في الحساب ويظهر في المصدر كـ«سعرك».', 'Your price is used in the calculation and shown as “yours”.');
    var v = getOver(id);
    box.value = v != null ? v : '';
    box.oninput = function () { var x = parseFloat(box.value); setOver(id, isFinite(x) && x > 0 ? x : null); };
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
    var _ov = (item && isOpen(item.category)) ? getOver(item.id) : null;
    if (_ov != null) {
      item = Object.assign({}, item, { benchmark: Object.assign({}, item.benchmark || {}, {
        value: _ov,
        source: L('سعرك — إدخال المستخدم', 'Your price — entered by you'),
        price_date: new Date().toISOString().slice(0, 10),
        note_ar: L('سعرك الخاص لهذا البند. القاعدة عند ' + fmt((item.benchmark || {}).value) + '.', 'Your own price for this item.')
      }) });
    }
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
    paintPolicy();
    paintOver();
    var go = $('prGo');
    if (go) go.onclick = calc;
    if (!DB) load().then(function () { fillItems(); });
    else fillItems();
  }

  root.SF_PRICING_UI = { init: init, calc: calc, load: load, paint: paintChrome };
  document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { if ($('prCard')) init(); }, 600); });
})(typeof window !== 'undefined' ? window : this);
