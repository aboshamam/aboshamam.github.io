/* متتبع صلاحية المستندات — كل تاريخ بيدخله المستخدم، وكل عدّاد محسوب من البيانات.
   مفيش تاريخ افتراضي ومفيش رقم مكتوب بالإيد. */
(function () {
  var KEY = 'sf-expiry';           // {"HSE-PRC-010":"2027-03-01"}
  var SOON = 60;                   // عتبة «قارب على الانتهاء» بالأيام
  var L = {
    ar: {
      title: 'صلاحية المستندات',
      sub: 'حدّد تاريخ انتهاء كل مستند. الحالة بتتحسب من تاريخ اليوم على جهازك — مفيش تاريخ افتراضي.',
      today: 'تاريخ اليوم',
      filter: 'الحالة',
      fAll: 'الكل', fExpired: 'منتهي', fSoon: 'قارب على الانتهاء', fValid: 'ساري', fNone: 'من غير تاريخ',
      search: 'بحث بالاسم أو الكود',
      csv: 'تصدير القائمة CSV',
      total: 'مستندات',
      dated: 'لها تاريخ',
      expired: 'منتهية',
      soon: 'تنتهي خلال ' + SOON + ' يوم',
      valid: 'سارية',
      none: 'من غير تاريخ',
      code: 'الكود', doc: 'المستند', date: 'تاريخ الانتهاء', state: 'الحالة',
      expiredChip: 'منتهي', soonChip: 'قريب', validChip: 'ساري', noneChip: '—',
      days: 'يوم',
      empty: 'مفيش مستندات مطابقة للفلتر.',
      csvHead: ['الكود', 'المستند', 'المجلد', 'تاريخ الانتهاء', 'الحالة', 'الأيام المتبقية'],
      clear: 'مسح التاريخ',
      note: 'الصلاحية محفوظة على الجهاز ده بس (مفيش حساب ولا مزامنة).',
      more: 'اعرض المزيد',
      showing: 'بيعرض'
    },
    en: {
      title: 'Document expiry',
      sub: 'Set an expiry date per document. Status is computed from today on your device — no default dates.',
      today: 'Today',
      filter: 'Status',
      fAll: 'All', fExpired: 'Expired', fSoon: 'Expiring soon', fValid: 'Valid', fNone: 'No date',
      search: 'Search by name or code',
      csv: 'Export CSV',
      total: 'documents',
      dated: 'dated',
      expired: 'expired',
      soon: 'expiring in ' + SOON + ' days',
      valid: 'valid',
      none: 'no date',
      code: 'Code', doc: 'Document', date: 'Expiry date', state: 'Status',
      expiredChip: 'Expired', soonChip: 'Soon', validChip: 'Valid', noneChip: '—',
      days: 'days',
      empty: 'No documents match this filter.',
      csvHead: ['Code', 'Document', 'Folder', 'Expiry date', 'Status', 'Days left'],
      clear: 'Clear date',
      note: 'Dates are stored on this device only (no account, no sync).',
      more: 'Show more',
      showing: 'showing'
    }
  };

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function write(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function daysLeft(iso) {
    if (!iso) return null;
    var p = String(iso).split('-');
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(d.getTime())) return null;
    var t = new Date();
    t.setHours(0, 0, 0, 0);
    return Math.round((d.getTime() - t.getTime()) / 86400000);
  }
  function statusOf(iso) {
    var n = daysLeft(iso);
    if (n === null) return 'none';
    if (n < 0) return 'expired';
    if (n <= SOON) return 'soon';
    return 'valid';
  }
  var LASTCODES = null;   // آخر مجموعة أكواد شوفناها — بتفضل لو الواجهة فضّت القايمة
  /* أكواد الأرشيف المحمّل — محسوبة هنا كمان، مش مستنية تاب الواجهة يركّب */
  function localCodes() {
    try {
      var n = window.SF_ARCHIVE_NAMES || [];
      if (!n.length) return null;
      var set = {}, any = false;
      for (var i = 0; i < n.length; i++) {
        var m = String(n[i]).match(/[A-Z]{2,5}(?:-[A-Z0-9]{1,6})*?(?=\s*-\s*Rev)/i);
        if (m) { set[m[0]] = 1; any = true; }
      }
      return any ? set : null;
    } catch (e) { return null; }
  }
  /* نلتقط أكواد الأرشيف من بدري (وقت التحميل) قبل ما أي تاب يتركّب —
     لأن تركيب تاب تاني ممكن يفضّي قايمة الأرشيف من الواجهة */
  (function seed(n) {
    try { if ((window.SF_ARCHIVE_NAMES || []).length) { var c = localCodes(); if (c) LASTCODES = c; return; } } catch (e) {}
    if (n < 40) setTimeout(function () { seed(n + 1); }, 300);
  })(0);
  function docs() {
    try {
      var el = document.getElementById('docsJson');
      var arr = JSON.parse((el && el.textContent) || '[]');
      if (!Array.isArray(arr)) return [];
      /* وضع الديمو: الصلاحية بتعرض مستندات الأرشيف المحمّل بس.
         حجم المكتبة = طول الفهرس نفسه — مفيش رقم ثابت هنا. */
      /* لو التاب اتركب تاني والواجهة فضّت قايمة الأرشيف، نستخدم آخر قايمة معروفة
         بدل ما نرجع لمكتبة البرنامج كلها */
      var ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null) || localCodes();
      if (ac) { LASTCODES = ac; } else if ((window.SF_ARCHIVE_NAMES || []).length === 0 && LASTCODES) { ac = LASTCODES; }
      var n = ac ? Object.keys(ac).length : 0;
      var libSize = window.__sfLibSize || arr.length;
      if (n && n < libSize) {
        arr = arr.filter(function (d) { return ac[d.c]; });
      }
      return arr;
    } catch (e) { return []; }
  }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  function init(lang) {
    lang = (lang === 'en') ? 'en' : 'ar';
    var d = L[lang];
    var host = document.getElementById('expList');
    if (!host) return;
    var statsBox = document.getElementById('expStats');
    var sel = document.getElementById('expFilter');
    var q = document.getElementById('expSearch');
    var csvBtn = document.getElementById('expCsv');
    var todayEl = document.getElementById('expToday');
    if (todayEl) todayEl.textContent = d.today + ': ' + todayISO();
    if (sel) {
      sel.innerHTML = '';
      [['all', d.fAll], ['expired', d.fExpired], ['soon', d.fSoon], ['valid', d.fValid], ['none', d.fNone]].forEach(function (o) {
        var op = el('option', null, o[1]);
        op.value = o[0];
        sel.appendChild(op);
      });
    }
    if (q) q.placeholder = d.search;
    if (csvBtn) csvBtn.textContent = d.csv;
    var note = document.getElementById('expNote');
    if (note) note.textContent = d.note;

    var all = docs();
    var PAGE = 30, shown = PAGE;
    /* الأرشيف وفهرسه بيوصلوا بعد تركيب التاب بشوية: نعيد الرسم لما العدد يتغيّر،
       بدل ما نعرض مكتبة البرنامج كلها (263) مكان مستندات النسخة التجريبية (12). */
    var paintedCount = -1;
    (function settle(n) {
      if (n > 40) return;
      setTimeout(function () {
        try { var now = docs(); if (now.length !== paintedCount) { all = now; paint(); } } catch (e) {}
        settle(n + 1);
      }, 400);
    })(0);
    function paint() {
      all = docs();                 // كل رسم بيقرأ الأرشيف الحالي
      paintedCount = all.length;
      var store = read();
      var f = (sel && sel.value) || 'all';
      var term = ((q && q.value) || '').trim().toLowerCase();
      var counts = { expired: 0, soon: 0, valid: 0, none: 0 };
      var rows = [];
      all.forEach(function (doc) {
        var iso = store[doc.c] || '';
        var st = statusOf(iso);
        counts[st]++;
        rows.push({ doc: doc, iso: iso, st: st, n: daysLeft(iso) });
      });
      // الإحصاءات — كلها محسوبة من نفس المصفوفة
      if (statsBox) {
        statsBox.innerHTML = '';
        var items = [
          [d.total, String(all.length), ''],
          [d.dated, String(all.length - counts.none), ''],
          [d.expired, String(counts.expired), 'bad'],
          [d.soon, String(counts.soon), 'warn'],
          [d.valid, String(counts.valid), 'ok'],
          [d.none, String(counts.none), 'muted']
        ];
        items.forEach(function (it) {
          var b = el('div', 'exp-stat' + (it[2] ? ' ' + it[2] : ''));
          b.appendChild(el('span', 'n', it[1]));
          b.appendChild(el('span', 'l', it[0]));
          statsBox.appendChild(b);
        });
      }
      // الفلتر والترتيب: الأقرب انتهاءً الأول
      var view = rows.filter(function (r) {
        if (f !== 'all' && r.st !== f) return false;
        if (!term) return true;
        return (r.doc.c + ' ' + (r.doc.t || '')).toLowerCase().indexOf(term) >= 0;
      });
      view.sort(function (a, b) {
        var ra = (a.n === null) ? 1e9 : a.n, rb = (b.n === null) ? 1e9 : b.n;
        if (ra !== rb) return ra - rb;
        return String(a.doc.c).localeCompare(String(b.doc.c));
      });
      host.innerHTML = '';
      if (!view.length) { host.appendChild(el('p', 'exp-empty', d.empty)); return; }
      var head = el('div', 'exp-row head');
      head.appendChild(el('span', 'c', d.code));
      head.appendChild(el('span', 't', d.doc));
      head.appendChild(el('span', 'd', d.date));
      head.appendChild(el('span', 's', d.state));
      host.appendChild(head);
      var visible = view.slice(0, shown);
      visible.forEach(function (r) {
        var row = el('div', 'exp-row');
        row.appendChild(el('span', 'c', r.doc.c));
        row.appendChild(el('span', 't', r.doc.t || ''));
        var inp = document.createElement('input');
        inp.type = 'date';
        inp.className = 'exp-date';
        inp.value = r.iso || '';
        inp.setAttribute('aria-label', d.date + ' — ' + r.doc.c);
        inp.onchange = function () {
          var st = read();
          if (inp.value) st[r.doc.c] = inp.value; else delete st[r.doc.c];
          write(st);
          paint();
        };
        var cell = el('span', 'd');
        cell.appendChild(inp);
        if (r.iso) {
          var clr = el('button', 'exp-clr', '×');
          clr.type = 'button';
          clr.title = d.clear;
          clr.setAttribute('aria-label', d.clear + ' — ' + r.doc.c);
          clr.onclick = function () {
            var st = read(); delete st[r.doc.c]; write(st); paint();
          };
          cell.appendChild(clr);
        }
        row.appendChild(cell);
        var chip = el('span', 'exp-chip ' + r.st,
          r.st === 'expired' ? d.expiredChip : r.st === 'soon' ? d.soonChip : r.st === 'valid' ? d.validChip : d.noneChip);
        if (r.n !== null && r.st !== 'none') {
          chip.appendChild(el('i', null, (r.n < 0 ? Math.abs(r.n) + ' ' + d.days : r.n + ' ' + d.days)));
        }
        row.appendChild(chip);
        host.appendChild(row);
      });
      if (view.length > shown) {
        var more = el('button', 'btn ghost exp-more', d.more + ' (' + (view.length - shown) + ')');
        more.type = 'button';
        more.onclick = function () { shown += PAGE; paint(); };
        host.appendChild(more);
      }
    }
    if (sel) sel.onchange = function () { shown = PAGE; paint(); };
    if (q) q.oninput = function () { shown = PAGE; paint(); };
    if (csvBtn) csvBtn.onclick = function () {
      var store = read();
      var lines = [d.csvHead.join(';')];
      all.slice().sort(function (a, b) { return String(a.c).localeCompare(String(b.c)); }).forEach(function (doc) {
        var iso = store[doc.c] || '';
        var st = statusOf(iso);
        var nm = st === 'expired' ? d.fExpired : st === 'soon' ? d.fSoon : st === 'valid' ? d.fValid : d.fNone;
        var n = daysLeft(iso);
        lines.push([doc.c, doc.t || '', doc.f || '', iso, nm, (n === null ? '' : n)].join(';'));
      });
      var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'document-expiry.csv';
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    };
    paint();
  }
  window.SF_EXPIRY = { init: init, _daysLeft: daysLeft, _status: statusOf };
})();
