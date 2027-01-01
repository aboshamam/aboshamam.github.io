  /* تصنيفات مكتبة الأنشطة بالإنجليزي (١٥ تصنيفًا) — النص العربي مايتغيّرش في الوضع العربي */
var FIELD_EN = {
  '15 · أعمال عامة': '15 · General works',
  'أعمال عامة': 'General works',
  'عامة': 'General works',
  '1 · الحفر والأساسات': '1 · Excavation & foundations',
  '2 · النجارة والحديد': '2 · Carpentry & steel',
  '3 · الخرسانة': '3 · Concrete',
  '4 · المباني والمحارة': '4 · Masonry & plaster',
  '5 · التشطيبات': '5 · Finishes',
  '6 · العزل': '6 · Waterproofing & insulation',
  '7 · الكهرباء': '7 · Electrical',
  '8 · الصحي والميكانيكا': '8 · Plumbing & mechanical',
  '9 · الطرق': '9 · Roads',
  '10 · الهدم والنقل': '10 · Demolition & haulage',
  '11 · السقالات والوصول': '11 · Scaffolding & access',
  '12 · الأعمال المعدنية واللحام': '12 · Metalwork & welding',
  '13 · الواجهات والزجاج': '13 · Facades & glazing',
  '14 · الأماكن المغلقة والمصانع': '14 · Confined spaces & plants',
  '15 · الأعمال البحرية': '15 · Marine works'
};

/* اسم المجلد في الوضع الإنجليزي: الجزء اللاتيني من اسم المكتبة (المجلدات مسمّاة عربي-لاتيني) */
function __sfFolderEn(f) {
  /* بنسيب رقم المجلد زي ما هو: العربي بيوريه (00-…) والإنجليزي كان بيشيله —
     فالرقم كان بيختلف بين اللغتين من غير أي سبب حقيقي */
  var m = String(f).match(/^(\d+)[-_\s]+[^A-Za-z]*(?:[-_\s]+)([A-Za-z].*)$/);
  if (m) return m[1] + ' · ' + m[2].replace(/[-_]+/g, ' ').trim();
  return String(f).replace(/[\u0600-\u06FF]+/g, '').replace(/^[-_\s]+|[-_\s]+$/g, '').trim() || f;
}

var __SF_UI = {
  ar: function () {
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var toastEl = $('toast'), toastTimer = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function toast(msg, warn) {
    toastEl.textContent = msg;
    try { toastEl.classList.toggle('warn', !!warn); } catch (e) {}
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 4400);
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  // أسماء الملفات النازلة: كروم بيرمي الاسم العربي ويحط "download" بدون امتداد
  function asciiName(s, fallback) {
    var t = String(s == null ? '' : s).replace(/[^\x20-\x7E]/g, '').replace(/[\\/:*?"<>|]/g, '-')
      .replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
    return t || (fallback || 'safety-file');
  }
  window.__sfAsciiName = asciiName;
  window.addEventListener('error', function (e) {
    toast('حصل خطأ غير متوقع: ' + (e.message || 'مش معروف') + ' — جرّب تحديث الصفحة.');
  });

  var DUMMY = {
    company: 'شركة الأفق للمقاولات العامة',
    code: 'PRJ-DEMO-001',
    project: 'إنشاء مبنى إداري — المرحلة الثانية',
    site: 'منطقة صناعية — المرحلة الثانية',
    client: 'العميل النموذجي',
    safety: 'م. أحمد سامي',
    pm: 'م. كريم عبد الله'
  };

  var TYPES = {
    project: {
      name: 'مشروع / مقاولات', title: 'بيانات المشروع', hero: 'باسم شركتك وكود مشروعك',
      req: ['company', 'code', 'project'], hidden: [],
      fields: {
        company: { l: 'اسم الشركة', h: 'يُكتب في ترويسة كل مستند.', p: 'شركة النيل للإنشاءات' },
        code: { l: 'كود المشروع', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'PRJ-2027-014' },
        project: { l: 'اسم المشروع', h: 'اسم المشروع زي ما بيتكتب في العقد والمراسلات.', p: 'إنشاء هيكل معدني — المرحلة الثانية' },
        site: { l: 'الموقع أو المنطقة', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'منطقة صناعية' },
        client: { l: 'العميل / المقاول الرئيسي', h: 'اختياري — نفس الكلام، تفضل «تُستكمل من الموقع».', p: 'العميل النموذجي' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد على الموقع.', p: 'م. أحمد سالم' },
        pm: { l: 'مدير المشروع', h: 'اختياري.', p: 'م. كريم فؤاد' }
      },
      preview: { code: 'كود المشروع', site: 'الموقع', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: DUMMY
    },
    factory: {
      name: 'مصنع', title: 'بيانات المصنع', hero: 'باسم مصنعك وكود المنشأة',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المصنع', h: 'يُكتب في ترويسة كل مستند.', p: 'مصنع الدلتا للصناعات الغذائية' },
        code: { l: 'كود المصنع', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'FAC-2027-006' },
        project: { l: 'خط الإنتاج أو المبنى', h: 'اختياري — لو الملف للمصنع كله سيبه فاضي.', p: 'خط التعبئة رقم 2' },
        site: { l: 'الموقع / العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'العاشر من رمضان — الشرقية' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. طارق سعيد' },
        pm: { l: 'مدير المصنع', h: 'اختياري.', p: 'م. وليد عبد الحميد' }
      },
      preview: { code: 'كود المصنع', site: 'الموقع', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مصنع الدلتا للصناعات الغذائية', code: 'PRJ-DEMO-001', project: 'خط التعبئة رقم 2', site: 'العاشر من رمضان — الشرقية', safety: 'م. طارق سعيد', pm: 'م. وليد عبد الحميد' }
    },
    hospital: {
      name: 'مستشفى', title: 'بيانات المنشأة', hero: 'باسم منشأتك وكودها',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المنشأة', h: 'اسم المستشفى زي ما هو في الترخيص.', p: 'مستشفى الأمل التخصصي' },
        code: { l: 'كود المنشأة', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'HSP-2027-011' },
        project: { l: 'القسم أو الوحدة', h: 'اختياري — لو الملف للمستشفى كله سيبه فاضي.', p: 'قسم الطوارئ' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'المعادي — القاهرة' },
        safety: { l: 'مسؤول السلامة والصحة المهنية', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'د. هالة منير' },
        pm: { l: 'مدير المنشأة', h: 'اختياري.', p: 'د. شريف عادل' }
      },
      preview: { code: 'كود المنشأة', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مستشفى الأمل التخصصي', code: 'PRJ-DEMO-001', project: 'قسم الطوارئ', site: 'المعادي — القاهرة', safety: 'د. هالة منير', pm: 'د. شريف عادل' }
    },
    school: {
      name: 'مدرسة', title: 'بيانات المدرسة', hero: 'باسم مدرستك وكودها',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المدرسة', h: 'يُكتب في ترويسة كل مستند.', p: 'مدرسة النور الدولية' },
        code: { l: 'كود المدرسة', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'SCH-2027-003' },
        project: { l: 'المبنى أو المرحلة', h: 'اختياري — لو الملف للمدرسة كلها سيبه فاضي.', p: 'مبنى المرحلة الإعدادية' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'الشيخ زايد — الجيزة' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'أ. منى فتحي' },
        pm: { l: 'مدير المدرسة', h: 'اختياري.', p: 'أ. خالد رمضان' }
      },
      preview: { code: 'كود المدرسة', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مدرسة النور الدولية', code: 'PRJ-DEMO-001', project: 'مبنى المرحلة الإعدادية', site: 'الشيخ زايد — الجيزة', safety: 'أ. منى فتحي', pm: 'أ. خالد رمضان' }
    },
    hotel: {
      name: 'فندق', title: 'بيانات الفندق', hero: 'باسم فندقك وكود المنشأة',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم الفندق', h: 'يُكتب في ترويسة كل مستند.', p: 'فندق كورال بيتش' },
        code: { l: 'كود الفندق', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'HTL-2027-009' },
        project: { l: 'المبنى أو الجناح', h: 'اختياري — لو الملف للفندق كله سيبه فاضي.', p: 'جناح البحر — الدور الثالث' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'شرم الشيخ — جنوب سيناء' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. عمرو لطفي' },
        pm: { l: 'مدير الفندق', h: 'اختياري.', p: 'أ. سامح جمال' }
      },
      preview: { code: 'كود الفندق', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'فندق كورال بيتش', code: 'PRJ-DEMO-001', project: 'جناح البحر — الدور الثالث', site: 'شرم الشيخ — جنوب سيناء', safety: 'م. عمرو لطفي', pm: 'أ. سامح جمال' }
    },
    office: {
      name: 'مبنى إداري', title: 'بيانات المبنى', hero: 'باسم مبنى إدارتك وكوده',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'اسم المبنى أو الشركة', h: 'يُكتب في ترويسة كل مستند.', p: 'برج النيل الإداري' },
        code: { l: 'كود المبنى', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'BLD-2027-002' },
        project: { l: 'المبنى أو الطابق', h: 'اختياري — لو الملف للمبنى كله سيبه فاضي.', p: 'الدور الثاني عشر' },
        site: { l: 'العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'وسط البلد — القاهرة' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. هشام أنور' },
        pm: { l: 'مدير المبنى', h: 'اختياري.', p: 'أ. داليا سامي' }
      },
      preview: { code: 'كود المبنى', site: 'العنوان', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'برج النيل الإداري', code: 'PRJ-DEMO-001', project: 'الدور الثاني عشر', site: 'وسط البلد — القاهرة', safety: 'م. هشام أنور', pm: 'أ. داليا سامي' }
    },
    other: {
      name: 'أخرى', title: 'بيانات المنشأة', hero: 'باسم منشأتك وكودها',
      req: ['company', 'code'], hidden: [],
      fields: {
        company: { l: 'اسم المنشأة', h: 'يُكتب في ترويسة كل مستند.', p: 'مخبز الرحمة الآلي' },
        code: { l: 'كود المنشأة', h: 'يُكتب مكان PRJCODE في تذييل كل مستند.', p: 'FAC-2027-014' },
        project: { l: 'المشروع أو النشاط', h: 'اختياري — النشاط اللي الملف بيتعمل له.', p: 'التوسعة الجديدة' },
        site: { l: 'الموقع / العنوان', h: 'لو سبتها فاضية تفضل «تُستكمل من الموقع».', p: 'الإسكندرية' },
        client: { l: 'العميل / الجهة', h: 'اختياري — تفضل «تُستكمل من الموقع» لو فاضية.', p: 'العميل النموذجي' },
        safety: { l: 'مسؤول السلامة', h: 'سيبها فاضية لو هتتكتب باليد.', p: 'م. ياسر فؤاد' },
        pm: { l: 'مدير المنشأة', h: 'اختياري.', p: 'أ. إيمان حسن' }
      },
      preview: { code: 'كود المنشأة', site: 'الموقع', client: 'العميل', safety: 'مسؤول السلامة' },
      dummy: { company: 'مخبز الرحمة الآلي', code: 'PRJ-DEMO-001', project: 'التوسعة الجديدة', site: 'الإسكندرية', client: 'العميل النموذجي', safety: 'م. ياسر فؤاد', pm: 'أ. إيمان حسن' }
    }
  };
  var TYPE_ORDER = ['project', 'factory', 'hospital', 'school', 'hotel', 'office', 'other'];

  var state = { editions: [], edition: null, archive: null, bytes: null, result: null, busy: false, startedAt: 0, type: 'project' };
  var SHOW_ADD_EDITION = true;
  var EDITION_LABEL = 'مصر';
  function edLabel(n) { return EDITION_LABEL || n; }

  /* ---------- فك الأرشيف المدمج ---------- */
  function b64ToBytes(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function setEditions(names) {
    var counts = {};
    names.forEach(function (n) {
      var e = n.split('/')[0];
      if (!e) return;
      counts[e] = counts[e] || { all: 0, docx: 0, xlsx: 0, folders: {} };
      counts[e].all++;
      if (/\.(docx|pdf)$/i.test(n)) counts[e].docx++;
      if (/\.xlsx$/i.test(n)) counts[e].xlsx++;
      var parts = n.split('/');
      if (parts.length > 2) counts[e].folders[parts[1]] = 1;
    });
    state.editions = Object.keys(counts).map(function (k) {
      return {
        name: k, docx: counts[k].docx, all: counts[k].all, xlsx: counts[k].xlsx,
        folders: Object.keys(counts[k].folders).length
      };
    }).sort(function (a, b) { return b.docx - a.docx; });
    if (!state.edition || !counts[state.edition]) state.edition = state.editions.length ? state.editions[0].name : null;
    renderEditions();
  }

  function currentEdition() {
    return state.editions.filter(function (e) { return e.name === state.edition; })[0] || null;
  }

  function renderEditions() {
    var box = $('editionChips');
    box.innerHTML = '';
    var cur = currentEdition();
    if (state.editions.length <= 1) {
      var sp = document.createElement('span');
      sp.className = 'static';
      sp.innerHTML = '<i></i>';
      sp.appendChild(document.createTextNode(cur ? edLabel(cur.name) : ((window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? ('إصدار مصر · ' + fmt(window.SF_ARCHIVE_STATS.docs) + ' مستند') : 'مفيش إصدار')));
      box.appendChild(sp);
    } else {
      state.editions.filter(function (ed) { return (ed.docx || 0) > 0; }).forEach(function (ed) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip' + (ed.name === state.edition ? ' active' : '');
        b.appendChild(document.createTextNode(edLabel(ed.name)));
        var s = document.createElement('span');
        s.textContent = ed.docx + ' مستند';
        b.appendChild(s);
        b.onclick = function () { state.edition = ed.name; renderEditions(); };
        box.appendChild(b);
      });
    }
    var er = $('editionRow');
    if (er) er.hidden = false;   // صف الإصدار ظاهر دايمًا عشان «إضافة إصدار من مجلد» تبقى متاحة
    $('addEdition').hidden = !SHOW_ADD_EDITION;
    var _stD = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    var _acP = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nP = _acP ? Object.keys(_acP).length : 0;
    var _partP = !!(_nP && window.__sfLibSize && _nP < window.__sfLibSize);
    $('pillEditions').textContent = cur ? ('إصدار ' + edLabel(cur.name) + ' · ' + fmt(_partP ? _nP : (_stD || cur.docx)) + ' مستند')
      : (_stD ? ('إصدار مصر · ' + fmt(_stD) + ' مستند') : 'مفيش إصدار');
    updateCounts();
  }

  // مستندات PDF بس (ملاحق قوانين) بتتسلّم مع الإصدار — بتتعد في كل عدّاد
  var EXTRA_N = (function () {
    try { return (JSON.parse(($('extraDocs') && $('extraDocs').textContent) || '[]') || []).length; } catch (e) { return 0; }
  })();
  function updateCounts() {
    var cur = currentEdition();
    /* كارت «اللي هيطلع من التشغيل» بيتولّد من الأرشيف المحمّل نفسه — نفس المصدر اللي التصدير بياخد منه */
    var a = archCounts();
    var nAll = a ? a.docx : 0;
    var _hs = window.SF_ARCHIVE_STATS || {};
    if ($('heroDocs')) $('heroDocs').textContent = fmt(_hs.docs || 263);
    if ($('heroFolders')) $('heroFolders').textContent = fmt(_hs.folders || 16);
    if (a) {
      var _pdf = a.pdf || 0, _dx = a.docx || 0, _xl = a.xlsx || 0;
      /* العدّادات بتعرض اللي موجود فعلًا — والصف بصفر بيتخفي بدل ما يكدب على الزائر */
      if ($('flDocx')) $('flDocx').textContent = fmt(_dx);
      if ($('rowDocx')) $('rowDocx').hidden = (_dx === 0);
      if ($('flXlsx')) $('flXlsx').textContent = fmt(_xl);
      if ($('rowXlsx')) $('rowXlsx').hidden = (_xl === 0);
      if ($('flPdf')) $('flPdf').textContent = fmt(_pdf);
      if ($('rowPdf')) $('rowPdf').hidden = (_pdf === 0);
      if ($('flGen')) $('flGen').textContent = '2';
      if ($('flTotal')) $('flTotal').textContent = fmt(_dx + _xl + _pdf + 2);
      if ($('flOther')) $('flOther').textContent = '0';
      if ($('railEmpty')) $('railEmpty').hidden = true;
      if ($('rowOther')) $('rowOther').hidden = true;
    } else {
      if ($('flDocx')) $('flDocx').textContent = '—';
      if ($('rowDocx')) $('rowDocx').hidden = false;
      if ($('flXlsx')) $('flXlsx').textContent = '—';
      if ($('rowXlsx')) $('rowXlsx').hidden = false;
      if ($('flPdf')) $('flPdf').textContent = '—';
      if ($('rowPdf')) $('rowPdf').hidden = false;
      if ($('flGen')) $('flGen').textContent = '—';
      if ($('flTotal')) $('flTotal').textContent = '—';
      if ($('railEmpty')) $('railEmpty').hidden = false;
      if ($('rowOther')) $('rowOther').hidden = true;
    }
    /* مفيش إصدار محمّل = مفيش مشروع؛ الكارت بيتخفي بدل ما يعرض أصفار */
    if ($('railFiles')) $('railFiles').hidden = !cur;
    var _stD2 = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    /* سطر المنتج ثابت: ٢٦٣ مستندًا في ١٦ مجلدًا · ٦ إصدارات — مش بيتحسب من الأرشيف المحمّل */
    var _fTot = (window.SF_ARCHIVE_STATS && (window.SF_ARCHIVE_STATS.files_total || window.SF_ARCHIVE_STATS.files)) || 0;
    if ($('specFiles')) $('specFiles').textContent = _fTot ? fmt(_fTot) : (cur ? fmt(window.SF_FILES_OVERRIDE || cur.all) : '0');
    /* عدد المجلدات والإصدارات جزء من وصف المنتج الثابت */
    if ($('specPages')) { var _p = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.pages) ? window.SF_ARCHIVE_STATS.pages : 0; $('specPages').textContent = _p ? fmt(_p) : '—'; }
    /* سطر توضيحي: كل رقم مقيس من الحزمة وقت البناء — مفيش رقم مكتوب بالإيد */
    /* شريط العينة: الديمو بيتوصف هنا، مش في سطر المنتج */
    /* حجم الزيب بيتقاس من تصدير فعلي — مش تقدير من حجم الأرشيف */
    // سطر الملفات الأخرى: يقفل مجموع البانل على عدد ملفات الـZIP بالظبط
  }

  /* سطر العينة وزرار التصدير بيتظبطوا مع كل تحديث للعدادات */
  try { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); } catch (e) {}

  /* ---------- الحقول ---------- */

  /* ---------- بطاقة البيانات: مبنية من فهرس الحقول المحسوب من الأرشيف ---------- */
  function jsonOf(id) { try { return JSON.parse($(id).textContent || '[]'); } catch (e) { return []; } }
  var CATALOG = jsonOf('fieldsJson');
  var DOCS = jsonOf('docsJson');
  // مستندات PDF بس (ملاحق قوانين محلية) بتيجي في extraDocs — بتتضم للفهرس
  // عشان كل عدّاد في الصفحة يقيس على نفس القايمة
  (function () {
    var ex = [];
    try { ex = JSON.parse(($('extraDocs') && $('extraDocs').textContent) || '[]'); } catch (e) { ex = []; }
    (ex || []).forEach(function (d) {
      var code = d.code || d.c || '';
      if (!code) return;
      for (var i = 0; i < DOCS.length; i++) if (DOCS[i].c === code) return;
      DOCS.push({ c: code, t: d.title || d.t || code, f: d.folder || d.f || '', k: [], x: '' });
    });
    DOCS.sort(function (a, b) { return (a.f || '').localeCompare(b.f || '') || (a.c || '').localeCompare(b.c || ''); });
  })();
  var GEO = (function () { try { return JSON.parse($('geoJson').textContent || '{}'); } catch (e) { return {}; } })();
  var EDITION = ($('meta') && $('meta').getAttribute('data-edition')) || '';
  var ED2COUNTRY = { EG: 'مصر', KSA: 'السعودية', UAE: 'الإمارات', QAT: 'قطر', KWT: 'الكويت', OMN: 'عمان' };
  var PRIMARY = ['company', 'code', 'project', 'site', 'client', 'safety', 'pm'];
  var VALUE_KEY = {
    company: 'company_ar', code: 'code', project: 'project_name', site: 'site',
    client: 'client', safety: 'safety_officer', pm: 'project_manager'
  };
  var CAT2CARD = { company_ar: 'company', project_name: 'project', safety_officer: 'safety', project_manager: 'pm' };
  var FIELD_DOCS = {};       // مفتاح البطاقة → عدد المستندات
  var FIELDS = [];           // [{key, input, wrap, ek}]
  var FIELD_META = {};       // مفتاح البطاقة → {label, group, docs}

  (function () {
    CATALOG.forEach(function (f) {
      var key = CAT2CARD[f.key] || f.key;
      FIELD_META[key] = { label: f.label, group: f.group, docs: f.docs, ek: f.key };
      FIELD_DOCS[key] = f.docs;
    });
    // كود المشروع مش تسمية في المستندات — بيتحسب من عدد المستندات اللي فيها PRJCODE (الكل)
    FIELD_META.code = { label: 'كود المشروع', group: 'المشروع والجهة', docs: DOCS.length, ek: 'code' };
    FIELD_DOCS.code = (function(){ var ac=window.__sfArchiveCodes?window.__sfArchiveCodes():null; var n=ac?Object.keys(ac).length:0; var part=!!(n&&window.__sfLibSize&&n<window.__sfLibSize); return part?n:DOCS.length; })();
  })();
  function isReq(k) { return (TYPES[state.type].req || []).indexOf(k) >= 0; }
  var PREVIEW = {
    company: 'pvCompany', project: 'pvProject', code: 'pvCode',
    site: 'pvSite', client: 'pvClient', safety: 'pvSafety'
  };

  /* ---------- بناء البطاقة ---------- */
  var ICONS = {
    company: '<path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M15 9h4a2 2 0 0 1 2 2v10"/><path d="M9 7h2M9 11h2M9 15h2"/>',
    code: '<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>',
    project: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    site: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    client: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    safety: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    pm: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    person: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };
  function iconFor(key) {
    var d = ICONS[key] || ICONS.person;
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  }
  function fieldOrder() {
    var order = [];
    CATALOG.forEach(function (f) {
      var k = CAT2CARD[f.key] || f.key;
      if (order.indexOf(k) < 0) order.push(k);
    });
    var i = order.indexOf('company');
    order.splice(i < 0 ? 0 : i + 1, 0, 'code');
    PRIMARY.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    return order;
  }
  function buildCard() {
    var box = $('fieldsGrid');
    box.innerHTML = '';
    FIELDS = [];
    var lastGroup = '';
    fieldOrder().forEach(function (key) {
      var meta = FIELD_META[key] || { label: key, group: '', docs: 0, ek: key };
      if (meta.group && meta.group !== lastGroup && meta.docs > 0) {
        lastGroup = meta.group;
        var g = document.createElement('div');
        g.className = 'grp';
        g.textContent = meta.group;
        box.appendChild(g);
      }
      var lab = document.createElement('label');
      lab.className = 'field' + (key === 'project' ? ' full' : '');
      lab.id = 'w_' + key;
      var html = '<span class="lab">' + iconFor(key) + '<span class="lt">' + esc(meta.label || key) + '</span> <b class="req">★</b></span>' +
        '<span class="wrap"><input id="f_' + key + '" autocomplete="off" spellcheck="false">' +
        '<span class="mark-ok"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></span></span>';
      if (key === 'site') {
        html += '<span class="cascade">' +
          '<select id="geoCountry" aria-label="الدولة"></select>' +
          '<select id="geoRegion" aria-label="المحافظة أو المنطقة"></select>' +
          '<select id="geoCity" aria-label="المدينة"></select>' +
          '</span>';
      }
      html += '<em class="msg"></em>';
      var _uc = __sfUseCount(meta.ek || key); if (_uc === null) _uc = meta.docs; if (_uc) html += '<span class="use">يُستخدم في <b>' + _uc + '</b> مستند</span>';
      lab.innerHTML = html;
      box.appendChild(lab);
      FIELDS.push({ key: key, input: 'f_' + key, wrap: 'w_' + key, ek: meta.ek || key });
      bindField(FIELDS[FIELDS.length - 1]);
    });
  }

  /* ---------- الموقع: دولة ← محافظة/منطقة ← مدينة ---------- */
  function fillSelect(sel, items, keep, ph) {
    var cur = keep || sel.value;
    sel.innerHTML = '';
    if (ph) {
      var o0 = document.createElement('option');
      o0.value = ''; o0.textContent = ph;
      sel.appendChild(o0);
    }
    items.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t; o.textContent = t;
      sel.appendChild(o);
    });
    if (cur && items.indexOf(cur) >= 0) sel.value = cur;
  }
  function regionsOf(c) { return Object.keys(GEO[c] || {}); }
  function citiesOf(c, r) { return ((GEO[c] || {})[r] || []).slice(); }
  function composeSite() {
    var c = $('geoCountry') ? $('geoCountry').value : '';
    var r = $('geoRegion') ? $('geoRegion').value : '';
    var t = $('geoCity') ? $('geoCity').value : '';
    if (!t) return;
    var v = [t, r].filter(Boolean).join(' — ');
    if (c && c !== 'مصر') v += '، ' + c;
    var el = $('f_site');
    if (!el) return;
    el.value = v;
    paintField({ key: 'site', input: 'f_site', wrap: 'w_site' }, true);
    paintPreview();
    paintRing();
    applyFilter();
  }
  function initGeo() {
    if (!$('geoCountry')) return;
    var countries = Object.keys(GEO);
    if (!countries.length) return;
    var pref = ED2COUNTRY[EDITION] || countries[0];
    fillSelect($('geoCountry'), countries, pref);
    fillSelect($('geoRegion'), regionsOf($('geoCountry').value), '', '— المحافظة / المنطقة —');
    fillSelect($('geoCity'), citiesOf($('geoCountry').value, $('geoRegion').value), '', '— المدينة —');
    $('geoCountry').onchange = function () {
      fillSelect($('geoRegion'), regionsOf(this.value), '', '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(this.value, $('geoRegion').value), '', '— المدينة —');
      composeSite();
    };
    $('geoRegion').onchange = function () {
      fillSelect($('geoCity'), citiesOf($('geoCountry').value, this.value), '', '— المدينة —');
      composeSite();
    };
    $('geoCity').onchange = composeSite;
  }

  /* ---------- إيه اللي ينطبق على مشروعك ---------- */
  var FAM_LABEL = {
    POL: 'سياسات', PRC: 'إجراءات', RA: 'تقييم مخاطر', PTW: 'تصاريح عمل', CHK: 'قوائم فحص',
    REG: 'سجلات', PLN: 'خطط', TRN: 'تدريب', ENV: 'بيئة', OH: 'صحة مهنية', KPI: 'مؤشرات',
    AUD: 'تدقيق', DOC: 'ضبط وثائق', IDX: 'فهارس', XRF: 'مراجع', PREQ: 'تأهيل', FS: 'أوراق سلامة',
    LOC: 'ملاحق محلية', MLF: 'نماذج إحصاء', JSA: 'تحليل سلامة عمل', ERP: 'طوارئ وإخلاء', HSE: 'عام',
    FIR: 'حريق', ELE: 'سلامة كهربائية', SEC: 'أمن ودخول', EXC: 'حفر وردم', TBT: 'توعية يومية',
    QMS: 'جودة وفحص', INC: 'حوادث وإخطار', FSF: 'أوراق سلامة ميدانية', MFG: 'تشغيل المصنع',
    DWG: 'مخططات', CLO: 'إغلاق وتسليم', REF: 'مواصفات مرجعية', ORG: 'تنظيم ومهام',
    SUB: 'مقاولون فرعيون', CTL: 'تراخيص ونطاق', INS: 'تأمين وتراخيص', SGN: 'لافتات',
    LP: 'خطة رفع', TMP: 'تنظيم مرور', BLK: 'مباني وبلوك', CS: 'أماكن مغلقة', DEM: 'هدم',
    FAC: 'واجهات وارتفاع', LFT: 'رفع أحمال', MEC: 'ميكانيكا', MEP: 'كهروميكانيكا',
    RC: 'خرسانة', RD: 'طرق وأسفلت', RF: 'عزل وأسطح', SCF: 'سقالات', STL: 'حديد وإنشاء',
    WLD: 'لحام', NCR: 'عدم مطابقة', OBS: 'ملاحظات سلوك', PPE: 'وقاية شخصية',
    WST: 'مخلفات', WEL: 'مرافق وسكن', MRV: 'مراجعة إدارة', RPT: 'تقارير',
    MOD: 'وحدات مضافة', FRM: 'نماذج', OFF: 'مكتبي', PIL: 'أساسات', OBJ: 'أهداف'
  };
  // الطبقات: أساسي لكل مشروع · تشغيلي للمتوسط والكبير · متقدم للكبير فقط
  var TIER = {
    core: ['POL', 'PRC', 'RA', 'REG', 'CHK'],
    mid: ['PTW', 'TRN', 'PLN', 'AUD', 'KPI', 'ERP', 'JSA'],
    big: ['ENV', 'OH', 'DOC', 'IDX', 'XRF', 'PREQ', 'LOC', 'MLF', 'FS']
  };
  // النشاط بيزوّد عائلات على الأساس
  var ACTIVITY = {
    construction: { name: 'إنشاءات ومقاولات', add: ['PTW', 'CHK', 'JSA', 'FS'] },
    critical: { name: 'المنشآت الحيوية العامة', add: ['ERP', 'FIR', 'ELE', 'OH', 'ENV', 'SEC'] },
    industry: { name: 'مصنع / صناعة', add: ['ENV', 'OH', 'MLF'] },
    health: { name: 'منشأة صحية', add: ['OH', 'MLF', 'FS'] },
    education: { name: 'مدرسة / تعليم', add: ['FS', 'ERP'] },
    hospitality: { name: 'فندق / ضيافة', add: ['FS', 'ENV'] },
    infra: { name: 'بنية تحتية', add: ['PTW', 'ENV', 'JSA'] },
    other: { name: 'أخرى', add: [] }
  };
  var SIZE = { small: { name: 'صغير', tiers: ['core'] }, medium: { name: 'متوسط', tiers: ['core', 'mid'] }, large: { name: 'كبير', tiers: ['core', 'mid', 'big'] } };
  var scopeState = { act: 'construction', size: 'large' };

  function famOf(code) {
    var m = String(code || '').toUpperCase().match(/^[A-Z]{2,6}-([A-Z0-9]{2,8})-/);
    return m ? m[1] : 'HSE';
  }
  // مستند تقييم المخاطر (RAMS-…) بيتحسب في «تقييم مخاطر» بس.
  // حروف موضوعه (زي PRC في RAMS-PRC-001) بتتقري غلط كأنها عائلة نوع المستند،
  // فكان المستند بيتعد مرتين: مرة إجراءات ومرة تقييم مخاطر.
  function famsOf(code) {
    var up = String(code || '').toUpperCase();
    if (up.indexOf('RAMS-') === 0) return ['RA'];
    return [famOf(up)];
  }
  function inScope(d, fams) {
    var ff = famsOf(d.c);
    for (var i = 0; i < ff.length; i++) if (fams.indexOf(ff[i]) >= 0) return true;
    return false;
  }
  /* أكواد المستندات الموجودة فعلًا في الأرشيف المحمّل — عشان المطلوب يتقاس من الأرشيف مش من قايمة ثابتة */
  /* أعداد المستندات من أسماء الأرشيف المحمّل — مش من جدول المكتبة */
  function archCounts() {
    var names = window.SF_ARCHIVE_NAMES || [];
    if (!names.length) return null;
    var docx = 0, xlsx = 0, pdf = 0;
    for (var i = 0; i < names.length; i++) {
      var e = String(names[i]).split('.').pop().toLowerCase();
      if (e === 'docx') docx++; else if (e === 'xlsx') xlsx++; else if (e === 'pdf') pdf++;
    }
    return { docx: docx, xlsx: xlsx, pdf: pdf };
  }
  /* عدد المستندات اللي بتستخدم حقل معيّن — من الأرشيف المحمّل في وضع الديمو، ومن المكتبة في نسخة العميل */
  function __sfUseCount(ek) {
    try {
      var ac = window.__sfArchiveCodes ? window.__sfArchiveCodes() : null;
      var n = ac ? Object.keys(ac).length : 0;
      var part = !!(n && window.__sfLibSize && n < window.__sfLibSize);
      if (!part) return null;
      return DOCS.filter(function (d) { return ac[d.c] && d.k && d.k.indexOf(ek) >= 0; }).length;
    } catch (e) { return null; }
  }
  function enableWhenReady() {
    try {
      var ready = !!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length);
      ['btnRun', 'btnPkg'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.disabled = !ready;
      });
      if (ready) { try { applyFilter(); } catch (e) {} }
    } catch (e) {}
  }
  function archiveCodes() {
    try {
      var n = (window.SF_ARCHIVE_NAMES || []);
      if (!n.length) return null;
      var set = {}, any = false;
      for (var i = 0; i < n.length; i++) {
        var m = String(n[i]).match(/[A-Z]{2,5}(?:-[A-Z0-9]{1,6})*?(?=\s*-\s*Rev)/i);
        if (m) { set[m[0]] = 1; any = true; }
      }
      return any ? set : null;
    } catch (e) { return null; }
  }
  try { window.__sfArchiveCodes = archiveCodes; window.__sfLibSize = DOCS.length; } catch (e) {}
  function requiredFams() {
    var fams = [];
    SIZE[scopeState.size].tiers.forEach(function (t) { TIER[t].forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); }); });
    (ACTIVITY[scopeState.act].add || []).forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); });
    return fams;
  }
  function renderScope() {
    if (!$('scope')) return;
    var fams = requiredFams();
    var _ac = archiveCodes();
    var req = DOCS.filter(function (d) { return inScope(d, fams) && (!_ac || _ac[d.c]); });
    var done = 0, known = false;
    if (state.result && state.result.rows) {
      known = true;
      var byCode = {};
      state.result.rows.slice(1).forEach(function (r) { byCode[r[1]] = r; });
      req.forEach(function (d) {
        var r = byCode[d.c];
        if (r && (r[7] | 0) === 0 && (r[6] | 0) > 0) done++;
      });
    }
    $('scopeStat').innerHTML = 'المطلوب لمشروعك: <b>' + fmt(req.length) + '</b> من ' + fmt(_ac ? Object.keys(_ac).length : DOCS.length) + ' مستند' +
      (known ? ' · جاهز <b>' + fmt(done) + '</b> (' + (req.length ? Math.round(done / req.length * 100) : 0) + '%)' : ' · بتتحسب بعد إدخال بيانات المشروع');
    // عائلة بعدد صفر متعرضش (زي قاعدة بيانات الكارت: أي حقل بصفر مش بيظهر)
    /* كل مستند بيتحسب في فئة واحدة بس (أول فئة ليه) — عشان مجموع الشرائح يساوي الرقم الكبير بالظبط */
    var cnt = {};
    req.forEach(function (d) {
      var f = famsOf(d.c)[0];
      if (f) cnt[f] = (cnt[f] || 0) + 1;
    });
    $('scopeFams').innerHTML = fams.map(function (f) {
      var n = cnt[f] || 0;
      return n ? '<span class="fm">' + (FAM_LABEL[f] || f) + ' <b>' + n + '</b></span>' : '';
    }).join('');
    var list = $('scopeList');
    if (list && !list.hidden) {
      list.innerHTML = req.slice(0, 400).map(function (d) {
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr"><span>مفيش مستندات في النطاق ده.</span></div>';
    }
    if ($('scToggle')) $('scToggle').textContent = (list && list.hidden ? 'اعرض' : 'اخفي') + ' المستندات المطلوبة (' + fmt(req.length) + ')';
  }
  function saveScope() {
    try { localStorage.setItem('sf-scope-v1', JSON.stringify(scopeState)); } catch (e) {}
  }
  /* واجهة النطاق للتفتيش — لازم تتعرف في النسختين (عربي/إنجليزي) */
  window.__sfScopeApi = {
    requiredCodes: function () { var fams = requiredFams(); var ac = archiveCodes(); return DOCS.filter(function (d) { return inScope(d, fams) && (!ac || ac[d.c]); }).map(function (d) { return d.c; }); },
    rows: function () { return (state && state.result && state.result.rows) || null; },
    fmt: fmt, fieldEl: function (k) { return document.getElementById('f_' + k); }
  };
  function loadScope() {
    try {
      var s = JSON.parse(localStorage.getItem('sf-scope-v1') || 'null');
      if (s && ACTIVITY[s.act]) scopeState.act = s.act;
      if (s && SIZE[s.size]) scopeState.size = s.size;
    } catch (e) {}
  }
  function initScope() {
    if (!$('scope')) return;
    $('scActivity').innerHTML = Object.keys(ACTIVITY).map(function (k) { return '<option value="' + k + '">' + ACTIVITY[k].name + '</option>'; }).join('');
    $('scSize').innerHTML = Object.keys(SIZE).map(function (k) { return '<option value="' + k + '">' + SIZE[k].name + '</option>'; }).join('');
    $('scActivity').value = scopeState.act;
    $('scSize').value = scopeState.size;
    $('scActivity').onchange = function () { scopeState.act = this.value; renderScope(); saveScope(); };
    $('scSize').onchange = function () { scopeState.size = this.value; renderScope(); saveScope(); };
    $('scToggle').onclick = function () { $('scopeList').hidden = !$('scopeList').hidden; renderScope(); };
    renderScope();
  }

  /* ---------- فلتر المستندات ---------- */
  function visibleFields() {
    return FIELDS.filter(function (f) { return !$(f.wrap).hidden; });
  }
  function filledEkeys() {
    return visibleFields().filter(function (f) {
      return f.key !== 'code' && ($(f.input).value || '').trim();
    }).map(function (f) { return f.ek; });
  }
  function applyFilter() {
    if (!$('fltField')) return;
    if (!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length)) {
      var _le = (window.__SF_LANG === 'en');
      if ($('fltStat')) $('fltStat').textContent = window.SF_ARCHIVE_ERROR ? (_le ? 'No archive loaded.' : 'مفيش أرشيف محمّل.') : (_le ? 'Loading the archive…' : 'بيتم تحميل الأرشيف…');
      if ($('fltToggle')) $('fltToggle').textContent = _le ? 'Show documents' : 'اعرض المستندات';
      return;
    }
    /* في وضع الديمو كل عدّاد بيتحسب من مستندات الأرشيف المحمّل، مش من مكتبة البرنامج */
    var _ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nA = _ac ? Object.keys(_ac).length : 0;
    var _partA = !!(_nA && window.__sfLibSize && _nA < window.__sfLibSize);
    var BASE = _partA ? DOCS.filter(function (d) { return _ac[d.c]; }) : DOCS;
    var fk = $('fltField').value;
    var fd = $('fltFolder') ? $('fltFolder').value : '';
    var q = ($('fltSearch').value || '').trim();
    var parts = [], why = [];
    if (fd) {
      parts.push(function (d) { return d.f === fd; });
      why.push('مجلد «' + fd.replace(/^\d+-/, '').replace(/-/g, ' ') + '»');
    }
    if (fk) {
      parts.push(function (d) { return d.k.indexOf(fk) >= 0; });
      var lab = '';
      Object.keys(FIELD_META).forEach(function (k) { if (FIELD_META[k].ek === fk) lab = FIELD_META[k].label; });
      why.push('حقل «' + lab + '»');
    } else {
      var act = filledEkeys();
      if (_partA) act = [];   /* ديمو: مفيش فلتر تلقائي */
      /* في وضع الديمو مفيش فلتر تلقائي: كل مستندات النسخة التجريبية */
      if (_partA) act = [];
      if (act.length) {
        parts.push(function (d) { return d.k.some(function (k) { return act.indexOf(k) >= 0; }); });
        why.push('هتتأثر بالبيانات اللي كتبتها');
      }
    }
    var ql = q.toLowerCase();
    if (q) {
      parts.push(function (d) {
        return (d.t + ' ' + d.c + ' ' + d.f).toLowerCase().indexOf(ql) >= 0 ||
               (d.x || '').toLowerCase().indexOf(ql) >= 0;
      });
      why.push('بحث في النص «' + q + '»');
    }
    var pool = parts.length ? BASE.filter(function (d) { return parts.every(function (f) { return f(d); }); }) : BASE;
    var stat = $('fltStat');
    if (stat) { var _acS=(window.__sfArchiveCodes?window.__sfArchiveCodes():null); var _nS=_acS?Object.keys(_acS).length:0; var _partS=!!(_nS && window.__sfLibSize && _nS < window.__sfLibSize); var _totS=_partS?_nS:DOCS.length; var _poolS=_partS?pool.filter(function(d){return _acS[d.c];}).length:pool.length; stat.innerHTML = '<b>' + fmt(_poolS) + '</b> من ' + fmt(_totS) + ' مستند — ' + (why.length ? why.join(' + ') : (_partS ? 'كل مستندات النسخة التجريبية' : 'كل مستندات الإصدار')); };
    var list = $('fltList');
    if (list && !list.hidden) {
      list.innerHTML = pool.slice(0, 400).map(function (d) {
        var snip = '';
        if (ql && (d.x || '').toLowerCase().indexOf(ql) >= 0) {
          var i = (d.x || '').toLowerCase().indexOf(ql);
          var a = Math.max(0, i - 45), b = Math.min(d.x.length, i + ql.length + 75);
          snip = '<u>' + esc(d.x.slice(a, b)) + '</u>';
        }
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) +
          (snip ? '<em class="snip">…' + snip + '…</em>' : '') + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr empty">مفيش مستند بالفلتر ده.</div>';
    }
    if ($('fltToggle')) $('fltToggle').textContent = (list && list.hidden ? 'اعرض' : 'اخفي') + ' المستندات (' + fmt(pool.length) + ')';
  }
  function initFilters() {
    if (!$('fltField')) return;
    var _ac0 = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _n0 = _ac0 ? Object.keys(_ac0).length : 0;
    var _part0 = !!(_n0 && window.__sfLibSize && _n0 < window.__sfLibSize);
    var BASE = _part0 ? DOCS.filter(function (d) { return _ac0[d.c]; }) : DOCS;
    var opts = '<option value="">كل الحقول</option>';
    CATALOG.forEach(function (f) {
      var _cnt = BASE.filter(function (d) { return d.k.indexOf(f.key) >= 0; }).length;
      opts += '<option value="' + esc(f.key) + '">' + esc(f.label) + ' — ' + _cnt + ' مستند</option>';
    });
    $('fltField').innerHTML = opts;
    if ($('fltFolder')) {
      var fds = [];
      BASE.forEach(function (d) { if (d.f && fds.indexOf(d.f) < 0) fds.push(d.f); });
      fds.sort();
      var _enF = !!(window.SF_EN && window.SF_EN());
      var _fname = function (f) {
        if (!_enF) return f;
        return __sfFolderEn(f);
      };
      $('fltFolder').innerHTML = '<option value="">' + (_enF ? 'All folders' : 'كل المجلدات') + '</option>' +
        fds.map(function (f) { return '<option value="' + esc(f) + '">' + esc(_fname(f)) + '</option>'; }).join('');
      $('fltFolder').onchange = applyFilter;
    }
    $('fltField').onchange = applyFilter;
    $('fltSearch').oninput = applyFilter;
    $('fltClear').onclick = function () {
      $('fltField').value = ''; $('fltSearch').value = '';
      if ($('fltFolder')) $('fltFolder').value = '';
      applyFilter();
    };
    $('fltToggle').onclick = function () {
      $('fltList').hidden = !$('fltList').hidden;
      applyFilter();
    };
    $('fltStat').onclick = $('fltToggle').onclick;
    applyFilter();
  }

  /* ---------- حفظ واسترجاع البطاقة ---------- */
  function cardData() {
    return {
      kind: 'safety-file-card', version: 1,
      edition: EDITION, type: state.type,
      country: $('geoCountry') ? $('geoCountry').value : '',
      region: $('geoRegion') ? $('geoRegion').value : '',
      city: $('geoCity') ? $('geoCity').value : '',
      values: readFields(),
      savedAt: new Date().toISOString()
    };
  }
  function loadCard(data) {
    if (!data || data.kind !== 'safety-file-card' || !data.values) { toast('الملف ده مش بطاقة بيانات للبرنامج.'); return; }
    if (data.type && TYPES[data.type]) applyType(data.type);
    if (data.country && $('geoCountry') && GEO[data.country]) {
      $('geoCountry').value = data.country;
      fillSelect($('geoRegion'), regionsOf(data.country), data.region, '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(data.country, $('geoRegion').value), data.city, '— المدينة —');
    }
    Object.keys(data.values).forEach(function (k) {
      var el = $('f_' + k);
      if (el) el.value = data.values[k] || '';
    });
    paintAll(false);
    applyFilter();
    toast('اترسترت البطاقة' + (data.savedAt ? ' — محفوظة ' + data.savedAt.slice(0, 10) : '') + '.');
  }

  /* ---------- حفظ تلقائي لبيانات البطاقة (localStorage) ---------- */
  var DRAFT_KEY = 'sf-draft-v1', draftTimer = null;
  function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(function () {
      try {
        var d = cardData();
        localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
      } catch (e) {}
    }, 400);
  }
  function restoreDraft() {
    var raw = null;
    try { raw = localStorage.getItem(DRAFT_KEY); } catch (e) { raw = null; }
    if (!raw) return false;
    var d = null;
    try { d = JSON.parse(raw); } catch (e) { return false; }
    if (!d || d.kind !== 'safety-file-card' || !d.values) return false;
    var any = Object.keys(d.values).some(function (k) { return (d.values[k] || '').trim(); });
    if (!any) return false;
    if (d.type && TYPES[d.type]) applyType(d.type);
    if (d.country && $('geoCountry') && GEO[d.country]) {
      $('geoCountry').value = d.country;
      fillSelect($('geoRegion'), regionsOf(d.country), d.region, '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(d.country, $('geoRegion').value), d.city, '— المدينة —');
    }
    Object.keys(d.values).forEach(function (k) {
      var el = $('f_' + k);
      if (el && !$(FIELDS.filter(function (f) { return f.key === k; }).map(function (f) { return f.wrap; })[0] || '').hidden) el.value = d.values[k] || '';
    });
    paintAll(false);
    applyFilter();
    return true;
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  }
  function readFields() {
    var v = {};
    FIELDS.forEach(function (f) {
      v[f.key] = $(f.wrap).hidden ? '' : ($(f.input).value || '').trim();
    });
    return v;
  }
  function isBadCode(v) { return v && v.toUpperCase() === 'PRJ-2027-014'; }

  var MSG_DEFAULT = {};
  function paintField(f, touched) {
    var el = $(f.input), wrap = $(f.wrap);
    if (wrap.hidden) { wrap.classList.remove('ok', 'err'); return; }
    var v = (el.value || '').trim();
    var invalid = (isReq(f.key) && (!v || (f.key === 'code' && isBadCode(v))));
    var msg = wrap.querySelector('.msg');
    if (msg) {
      if (!MSG_DEFAULT[f.key]) MSG_DEFAULT[f.key] = msg.textContent;
      msg.textContent = (invalid && touched) ? 'الحقل ده مطلوب — اكتبه قبل التشغيل.' : MSG_DEFAULT[f.key];
    }
    wrap.classList.toggle('ok', !!v && !invalid);
    wrap.classList.toggle('err', !!invalid && !!touched);
  }
  // النجمة تظهر على الحقول الإجبارية بس — مش على كل حقل
  function paintStars() {
    FIELDS.forEach(function (f) {
      var w = $(f.wrap); if (!w) return;
      var b = w.querySelector('.req'); if (!b) return;
      b.style.display = (isReq(f.key) && !w.hidden) ? '' : 'none';
    });
  }
  function paintAll(touched) {
    FIELDS.forEach(function (f) { paintField(f, touched); });
    paintStars();
    paintPreview();
    paintRing();
  }

  var PREVIEW_EMPTY = {
    company: 'لسه فاضية', project: 'اسم المشروع هيظهر هنا',
    code: '—', site: '—', client: '—', safety: '—'
  };
  function paintPreview() {
    var v = readFields();
    FIELDS.forEach(function (f) {
      var el = $(PREVIEW[f.key]);
      if (!el) return;
      var val = v[f.key];
      el.textContent = val || PREVIEW_EMPTY[f.key];
      el.classList.toggle('empty', !val);
    });
    var ch = $('pvRowClient');
    if (ch) ch.hidden = (TYPES[state.type].hidden || []).indexOf('client') >= 0;
  }

  function paintRing() {
    var req = FIELDS.filter(function (f) { return isReq(f.key) && !$(f.wrap).hidden; });
    var done = req.filter(function (f) {
      var v = ($(f.input).value || '').trim();
      return v && !(f.key === 'code' && isBadCode(v));
    }).length;
    var C = 97.4;
    $('ringFill').style.strokeDashoffset = String(C - (C * done / Math.max(1, req.length)));
    $('reqDone').textContent = done;
    if ($('reqTotal')) $('reqTotal').textContent = req.length;
  }

  function validateAll() {
    var v = readFields(), bad = null;
    FIELDS.forEach(function (f) {
      if ($(f.wrap).hidden) return;
      paintField(f, true);
      var el = $(f.input);
      var empty = !v[f.key] || (f.key === 'code' && isBadCode(v[f.key]));
      if (isReq(f.key) && empty && !bad) bad = el;
    });
    if (bad) {
      bad.focus();
      try { bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { bad.scrollIntoView(); }
      return null;
    }
    return v;
  }

  /* ---------- نوع الجهة ---------- */
  function renderTypes() {
    var box = $('typeChips');
    if (!box) return;
    box.innerHTML = '';
    TYPE_ORDER.forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (k === state.type ? ' active' : '');
      b.appendChild(document.createTextNode(TYPES[k].name));
      b.onclick = function () { applyType(k); };
      box.appendChild(b);
    });
  }

  function applyType(k) {
    if (!TYPES[k]) return;
    state.type = k;
    var T = TYPES[k];
    FIELDS.forEach(function (f) {
      var cfg = T.fields[f.key];
      var wrap = $(f.wrap);
      if (cfg) {
        var lt = wrap.querySelector('.lt');
        if (lt) lt.textContent = cfg.l;
        var el = $(f.input);
        if (cfg.p) el.placeholder = cfg.p;
        var msg = wrap.querySelector('.msg');
        if (msg && cfg.h != null) { msg.textContent = cfg.h; MSG_DEFAULT[f.key] = cfg.h; }
      }
      var hide = (T.hidden || []).indexOf(f.key) >= 0;
      wrap.hidden = hide;
      if (hide) { $(f.input).value = ''; wrap.classList.remove('ok', 'err'); }
    });
    if ($('formTitleTxt')) $('formTitleTxt').textContent = T.title;
    if ($('heroAccent')) $('heroAccent').textContent = T.hero;
    var pv = T.preview || {};
    if ($('pvLblCode') && pv.code) $('pvLblCode').textContent = pv.code;
    if ($('pvLblSite') && pv.site) $('pvLblSite').textContent = pv.site;
    if ($('pvLblClient') && pv.client) $('pvLblClient').textContent = pv.client;
    if ($('pvLblSafety') && pv.safety) $('pvLblSafety').textContent = pv.safety;
    PREVIEW_EMPTY.project = (k === 'project') ? 'اسم المشروع هيظهر هنا' : 'اختياري — لو الملف للمنشأة كلها';
    renderTypes();
    paintAll(false);
    $('demoBanner').hidden = true;
  }

  function bindField(f) {
    var el = $(f.input);
    if (!el) return;
    el.addEventListener('input', function () { paintField(f, true); paintPreview(); paintRing(); applyFilter(); saveDraft(); });
    el.addEventListener('blur', function () { paintField(f, true); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (!state.busy) $('btnRun').click(); }
    });
  }

  /* ---------- بيانات وهمية ---------- */
  $('btnDummy').onclick = function () {
    var map = { company: 'f_company', code: 'f_code', project: 'f_project', site: 'f_site', client: 'f_client', safety: 'f_safety', pm: 'f_pm' };
    var d = TYPES[state.type].dummy;
    Object.keys(d).forEach(function (k) {
      if (!map[k]) return;
      var el = $(map[k]);
      var field = el.closest('.field');
      if (field && field.hidden) return;
      el.value = d[k];
    });
    paintAll(false);
    saveDraft();
    $('demoBanner').hidden = false;
    toast('اتملّت ببيانات تجريبية — اضغط «ابدأ التعبئة» وشوف النتيجة.');
  };
  $('demoClose').onclick = function () { $('demoBanner').hidden = true; };
  if ($('btnClearDraft')) $('btnClearDraft').onclick = function () {
    clearDraft();
    FIELDS.forEach(function (f) { var el = $(f.input); if (el) el.value = ''; });
    paintAll(false); applyFilter();
    toast('اتمسحت البيانات المحفوظة على الجهاز.');
  };

  /* ---------- إضافة إصدار من مجلد ---------- */
  $('addEdition').onclick = function () { $('editionInput').click(); };
  $('editionInput').addEventListener('change', function (ev) {
    var files = Array.prototype.slice.call(ev.target.files || []);
    if (!files.length) return;
    var added = 0, skipped = 0;
    files.forEach(function (f) {
      var rel = f.webkitRelativePath || '';
      var parts = rel.split('/');
      if (parts.length > 1 && /أرشيف|archive/i.test(parts[0])) rel = parts.slice(1).join('/');
      if (rel.split('/').length < 2) { skipped++; return; }
      state.pending = state.pending || [];
      state.pending.push({ path: rel, file: f });
      added++;
    });
    if (!added) { toast('اختار مجلد الإصدار نفسه (اللي جواه مجلدات المستندات) — مش الملفات لوحدها.'); return; }
    toast('اتضاف ' + added + ' ملف من المجلد' + (skipped ? ' (واتجاهل ' + skipped + ' برّه مجلد إصدار)' : '') + '. جارٍ القراءة…');
    readPending();
  });

  function readPending() {
    var list = state.pending || [];
    if (!list.length) return;
    state.pending = [];
    var out = [], i = 0;
    function step() {
      if (i >= list.length) {
        state.archive = state.archive.concat(out);
        setEditions(state.archive.map(function (f) { return f.path; }));
        var eds = {};
        out.forEach(function (f) { eds[f.path.split('/')[0]] = 1; });
        var edName = Object.keys(eds)[0];
        if (edName) {
          state.added = state.added || {};
          state.added[edName] = out;
          state.edition = edName;
          SF_EDITIONS.save(edName, out);
          SF_EDITIONS.merge(state, setEditions, state.archive.map(function (f) { return f.path; }));
        }
        toast('اتضاف إصدار: ' + Object.keys(eds).join('، '));
        return;
      }
      var item = list[i++];
      item.file.arrayBuffer().then(function (buf) {
        out.push({ path: item.path, data: new Uint8Array(buf) });
        if (i % 20 === 0) setTimeout(step, 0); else step();
      }).catch(function () { step(); });
    }
    step();
  }

  /* ---------- التنقل بين الشاشات ---------- */
  function show(view) {
    ['viewForm', 'viewRun', 'viewDone'].forEach(function (id) {
      var el = $(id);
      el.hidden = id !== ('view' + view.charAt(0).toUpperCase() + view.slice(1));
      el.classList.remove('view-in');
    });
    var cur = $('view' + view.charAt(0).toUpperCase() + view.slice(1));
    void cur.offsetWidth;
    cur.classList.add('view-in');
  }

  function setStage(n) {
    var box = $('stages');
    if (!box) return;
    Array.prototype.forEach.call(box.children, function (el) {
      var i = +el.getAttribute('data-s');
      el.classList.toggle('done', i < n);
      el.classList.toggle('active', i === n);
    });
  }

  function setProgress(pct, countText, docName) {
    pct = Math.max(0, Math.min(100, pct));
    $('barFill').style.width = pct + '%';
    $('pct').textContent = String(Math.round(pct));
    if (countText != null) $('runCount').textContent = countText;
    if (docName != null && docName) $('runDoc').textContent = docName;
  }

  function etaText(ms) {
    var s = Math.max(1, Math.round(ms / 1000));
    if (s < 3) return 'الباقي لحظات';
    if (s < 60) return 'الباقي ' + s + ' ثانية';
    var m = Math.round(s / 60);
    return 'الباقي ' + m + ' دقيقة';
  }

  var recent = [];
  function pushRecent(title) {
    if (!title) return;
    if (recent[0] === title) return;
    recent.unshift(title);
    recent = recent.slice(0, 3);
    var box = $('recentList');
    box.innerHTML = '';
    recent.slice(1).forEach(function (t) {
      var d = document.createElement('div');
      d.className = 'r';
      d.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
      var s = document.createElement('span');
      s.textContent = t;
      d.appendChild(s);
      box.appendChild(d);
    });
  }

  /* سبب تعذّر تحميل الأرشيف — رسالة بتقول السبب الحقيقي بدل «مفيش إصدار» */
  /* شبكة أمان: أي وعد بيفشل من غير معالجة يظهر للمستخدم، مش في الكونسول بس */
  if (!window.__sfRejGuard) {
    window.__sfRejGuard = true;
    window.addEventListener('unhandledrejection', function (e) {
      try {
        var m = (e.reason && (e.reason.message || e.reason.code)) || e.reason || '';
        toast((window.__SF_LANG === 'en' ? 'Something failed: ' : 'حصل خطأ: ') + String(m).slice(0, 140));
      } catch (x) {}
    });
  }
  /* رسالة الزائر: حاجة يقدر يعملها — مفيش أسماء ملفات ولا أكواد ولا سيرفر.
     التفاصيل التقنية بتتكتب في الكونسول بس (archiveDev). */
  function archiveWhy(lang) {
    return (lang === 'en')
      ? 'Export is available in the licensed edition — the full edition is available after purchase.'
      : 'التصدير متاح في النسخة المرخَّصة — النسخة الكاملة بتتاح بعد الشراء.';
  }
  function archiveDev() {
    try {
      var e = (typeof window !== 'undefined' && window.SF_ARCHIVE_ERROR) || {};
      console.warn('[sf] archive not usable:', e.code || 'unknown', e.detail || '');
    } catch (x) {}
  }
  /* ---------- تنفيذ التصدير: worker لو متاح، وإلا الخيط الرئيسي ---------- */
  /* مكتبة PDF: بتتحمّل مرة واحدة عند أول تصدير (مش مع تحميل الصفحة) */
  var __pdfsCache = null;
  function loadPdfs() {
    if (__pdfsCache) return Promise.resolve(__pdfsCache);
    var grab = function () {
      return fetch('data/pdfs.b64').then(function (r) {
        if (!r.ok) throw new Error('pdfs ' + r.status);
        return r.text();
      });
    };
    /* محاولة تانية بعد ٨٠٠ مللي: أول تحميل بعد الأوفلاين ممكن يسبق ما الـSW يخلّص الكاش */
    return grab().catch(function () {
      return new Promise(function (res) { setTimeout(res, 800); }).then(grab);
    }).then(function (t) {
      var bin = atob(t.replace(/\s+/g, ''));
      var u8 = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      __pdfsCache = u8;
      window.SF_PDF_UNAVAILABLE = false;
      return u8;
    }).catch(function () { window.SF_PDF_UNAVAILABLE = true; return null; });
  }
  /* شريط الهوية: بيتحول صورة عشان العربي يتشكّل صح جوه PDF */
  function makeBand(values) {
    try {
      var line = [values.company_ar, values.project_name, values.code].filter(Boolean).join(' · ');
      var cv = document.createElement('canvas');
      cv.width = 1400; cv.height = 64;
      var g = cv.getContext('2d');
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, cv.width, cv.height);
      g.fillStyle = '#16333C';
      g.font = 'bold 30px Arial';
      g.textAlign = 'right';
      try { g.direction = 'rtl'; } catch (e) {}
      g.fillText(line, cv.width - 16, 42);
      g.strokeStyle = '#C8A24A'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, 60); g.lineTo(cv.width, 60); g.stroke();
      return cv.toDataURL('image/png');
    } catch (e) { return null; }
  }
  function runExport(archive, edition, values, labelMap, extraDocs, labelByEk, onProgress, fieldKeys) {
    /* اللوجو بيتجهّز مرة واحدة على الخيط الرئيسي وبعدين يتبعت للـworker جاهز */
    if (window.SF_ENGINE_LOGO === undefined && SFEngine.prepareLogo) {
      return SFEngine.prepareLogo().then(function (l) {
        window.SF_ENGINE_LOGO = l || null;
        return runExport(archive, edition, values, labelMap, extraDocs, labelByEk, onProgress, fieldKeys);
      });
    }
    var canWorker = (typeof Worker !== 'undefined') && (window.SF_USE_WORKER !== false);
    if (!canWorker) {
      return SFEngine.run({ archive: archive, edition: edition, values: values, labelMap: labelMap, footerLang: (window.__SF_LANG === 'en') ? 'en' : 'ar', editionEn: edLabel(edition),
        extraDocs: extraDocs, fieldLabels: labelByEk, withPreview: true, fieldKeys: fieldKeys || {}, onProgress: onProgress });
    }
    return new Promise(function (resolve, reject) {
      var w;
      try { w = new Worker('js/export-worker.js'); }
      catch (e) { return resolve(SFEngine.run({ archive: archive, edition: edition, values: values, labelMap: labelMap,
        extraDocs: extraDocs, fieldLabels: labelByEk, withPreview: true, fieldKeys: fieldKeys || {}, onProgress: onProgress })); }
      var settled = false;
      w.onmessage = function (ev) {
        var m = ev.data || {};
        if (m.type === 'progress') { try { onProgress(m.done, m.total, m.title); } catch (e) {} return; }
        if (m.type === 'done') {
          settled = true;
          try { window.__sfLastStats = m.stats; } catch (e) {}
          resolve({
            zipBytes: new Uint8Array(m.zipBytes), safeCode: m.safeCode, rows: m.rows,
            docsCount: m.docsCount, stats: m.stats, topLeft: m.topLeft,
            previewHtml: m.previewHtml || '', previewSkipped: !!m.previewSkipped
          });
          try { w.terminate(); } catch (e) {}
          return;
        }
        if (m.type === 'error') {
          settled = true;
          reject(new Error(m.message || 'worker error'));
          try { w.terminate(); } catch (e) {}
        }
      };
      w.onerror = function (e) {
        if (settled) return;
        settled = true;
        try { w.terminate(); } catch (x) {}
        // فشل تحميل الـworker نفسه: نكمل على الخيط الرئيسي بدل ما نقف
        try {
          SFEngine.run({ archive: archive, edition: edition, values: values, labelMap: labelMap,
            extraDocs: extraDocs, fieldLabels: labelByEk, onProgress: onProgress }).then(resolve, reject);
        } catch (err) { reject(err); }
      };
      var payload = {
        type: 'run', edition: edition, values: values, labelMap: labelMap,
        extraDocs: extraDocs, fieldLabels: labelByEk,
        only: (typeof window !== 'undefined' && window.SF_ONLY_CODES) || null,
        archive: archive.map(function (f) { return { path: f.path, data: f.data }; }),
        fieldKeys: fieldKeys || {},
        withPreview: true
      };
      var logo = (window.SF_ENGINE_LOGO || null);
      if (logo) payload.logo = logo;
      payload.band = makeBand(values);
      /* المستند الإنجليزي: تسميات التوقيع في الفوتر بالإنجليزي */
      payload.footerLang = (window.__SF_LANG === 'en') ? 'en' : 'ar';
      payload.editionEn = edLabel(edition);
      /* Word مقفول = الحزمة PDF بس */
      try {
        payload.pdfOnly = !(window.SF_LICENSE && SF_LICENSE.wordOk && SF_LICENSE.wordOk(edition));
      } catch (e) { payload.pdfOnly = true; }
      var go = function (pdfs) {
        if (pdfs) { payload.pdfsZip = pdfs; }
        var transfer = [];
        if (payload.pdfsZip) transfer.push(payload.pdfsZip.buffer);
        try { w.postMessage(payload, transfer); } catch (e) { w.postMessage(payload); }
      };
      if (window.SF_PDF_MODE === false) go(null);
      else loadPdfs().then(go);
    });
  }

  /* ---------- التشغيل ---------- */
  $('btnRun').onclick = function () {
    if (state.busy) return;
    var v = validateAll();
    if (!v) { toast('فيه خانة إجبارية فاضية — شوف الحقول المعلّمة بالأحمر.'); return; }
    if (!state.edition) { toast(archiveWhy('ar')); return; }
    /* بوابة Word: الترخيص لازم يكون فيه علم Word للإصدار ده. من غير ترخيص خالص = وضع التجربة زي ما هو. */
    if (window.SF_LICENSE && SF_LICENSE.load && SF_LICENSE.load() && SF_LICENSE.wordOk && !SF_LICENSE.wordOk(state.edition)) {
      toast('التصدير إلى Word متاح بموافقة الإدارة.');
      return;
    }
    if (typeof DecompressionStream === 'undefined') {
      toast('المتصفح ده قديم شوية. افتح الملف بـ Edge أو Chrome حديث.');
      return;
    }
    state.busy = true;
    $('btnRun').disabled = true;
    state.startedAt = Date.now();
    recent = [];
    $('recentList').innerHTML = '';
    show('run');
    $('runTitle').textContent = 'جارٍ تجهيز المكتبة…';
    $('runStage').textContent = 'فك الأرشيف وقراءة المستندات';
    $('etaText').textContent = 'جارٍ التقدير…';
    $('runDoc').textContent = 'جارٍ فتح الأرشيف…';
    setStage(0);
    var cur = currentEdition() || { docx: 0 };
    setProgress(0, '0 / ' + fmt(cur.docx));

    var labelMap = JSON.parse($('labelmap').textContent);
    var values = {};
    FIELDS.forEach(function (f) {
      values[VALUE_KEY[f.key] || f.key] = v[f.key] || '';
    });
    values.code = v.code;

    setTimeout(function () {
      SF_EDITIONS.entriesFor(state, state.edition).then(function (archive) {
        setStage(1);
        $('runTitle').textContent = 'جارٍ تعبئة المستندات…';
        $('runStage').textContent = 'كل مستند بيتفتح، بيتعبّى، وبيتقفل من جديد';
        var labelByEk = {};
        Object.keys(FIELD_META).forEach(function (k) { labelByEk[FIELD_META[k].ek] = FIELD_META[k].label; });
        var extraDocsList = (function () { try { return JSON.parse($('extraDocs').textContent || '[]'); } catch (e) { return []; } })();
        var onProg = function (done, total, title) {
          var elapsed = Date.now() - state.startedAt;
          setProgress(done / total * 100, fmt(done) + ' / ' + fmt(total), title || '');
          pushRecent(title || '');
          if (done > 0 && done < total) $('etaText').textContent = etaText(elapsed / done * (total - done));
          else if (done >= total) { $('etaText').textContent = 'بنجهّز الملف النهائي…'; setStage(2); }
        };
        /* مفاتيح الحقول لكل مستند — تتبني هنا وتتمرر كوسيط (مش متغيّر عام) */
        var _fk = {};
        try { (DOCS || []).forEach(function (d) { if (d && d.c) _fk[d.c] = d.k || []; }); } catch (e) {}
        return runExport(archive, state.edition, values, labelMap, extraDocsList, labelByEk, onProg, _fk);
      }).then(function (res) {
        finish(res, v);
        try { if (window.__sfPaintReady) window.__sfPaintReady(); } catch (e) {}
      }).catch(function (err) {
        state.busy = false;
        $('btnRun').disabled = false;
        show('form');
        toast('التشغيل وقف: ' + (err && err.message ? err.message : 'خطأ غير معروف') + ' — البيانات زي ما هي، جرّب تاني.');
        console.error(err);
      });
    }, 60);
  };

  function countUp(el, to) {
    var from = 0, t0 = performance.now(), dur = 760;
    function frame(t) {
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderDash(rows) {
    if (!$('dash')) return;
    var body = rows.slice(1);
    var full = 0, part = 0, empty = 0, noField = 0, items = [];
    body.forEach(function (r) {
      var filled = r[6] | 0, left = r[7] | 0;
      if (filled === 0 && left === 0) { noField++; return; }
      if (left === 0) full++;
      else if (filled > 0) part++;
      else empty++;
      if (left > 0) items.push({ code: r[1], title: r[2], left: left, filled: filled });
    });
    var withFields = full + part + empty;
    var pct = withFields ? Math.round(full / withFields * 100) : 0;
    $('dashFull').textContent = fmt(full);
    $('dashPart').textContent = fmt(part);
    $('dashEmpty').textContent = fmt(empty);
    $('dashNoField').textContent = fmt(noField);
    $('dashReady').textContent = withFields
      ? ('الجاهزية ' + pct + '% — ' + fmt(full) + ' من ' + fmt(withFields) + ' مستند فيه حقول هوية')
      : ('مفيش حقول هوية في ' + fmt(noField) + ' مستند — الملفات PDF، والملء بيتطبق على Word');
    $('dashFill').style.width = pct + '%';
    items.sort(function (a, b) { return b.left - a.left; });
    $('dashList').innerHTML = items.slice(0, 40).map(function (it) {
      return '<div class="dr"><b class="code" dir="ltr">' + esc(it.code) + '</b><span>' + esc(it.title) +
        '</span><i>' + fmt(it.filled) + ' متعبّأ</i><em>' + fmt(it.left) + ' فاضي</em></div>';
    }).join('') || '<div class="dr"><span>كل المستندات اللي فيها حقول اتعبّأت بالكامل.</span></div>';
  }

  function finish(res, v) {
    state.result = res;
    state.busy = false;
    $('btnRun').disabled = false;
    /* نروح لشاشة النتيجة فورًا: لو أي خطوة تانية وقعت، المستخدم لازم يلاقي زرار التنزيل */
    try { show('done'); } catch (e) {}
    var s = res.stats;
    countUp($('stDocs'), (s.total || s.docx));
    countUp($('stFilled'), s.filled);
    countUp($('stLeft'), s.left);
    $('doneSub').innerHTML = 'إصدار ' + esc(edLabel(state.edition)) + ' · ' + esc(v.company) + ' · <bdi dir="ltr">' + esc(v.code) + '</bdi>';
    $('doneSub2').textContent = s.withCode + ' من ' + (s.total || s.docx) + ' مستند فيهم كود المشروع في الفوتر · '
      + s.xlsx + ' ملفات Excel منقولة زي ما هي · الملف ' + (res.zipBytes.length / 1048576).toFixed(1) + ' ميجا';
    $('doneCode').textContent = res.safeCode;
    try { if ($('zipSize')) $('zipSize').textContent = '~' + (res.zipBytes.length / 1048576).toFixed(1) + (window.__SF_LANG === 'en' ? ' MB' : ' ميجا'); } catch (e) {}
var warn = $('codeWarn');
    if (warn && s.pdfAvailable === false && s.pdfOnlyFlag) {
      warn.hidden = false;
      $('codeWarnTxt').textContent = 'الحزمة دي طلعت Word مش PDF: ملف مكتبة نسخ PDF مش موجود في النسخة اللي شغالة. لو ده العرض التجريبي على الموقع فده متوقع؛ لو العميل دافع، متسلّمهاش.';
    } else if (warn) {
      var _tot = (s.total || s.docx);
      var ratio = _tot ? (s.withCode / _tot) : 0;
      if (s.docx && ratio === 0) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = 'المستندات دي مفيهاش خانة PRJCODE — كود المشروع اتكتب في شريط الهوية أعلى ترويسة كل مستند بدل الخانة.';
      } else if (s.docx && ratio < 0.5) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = s.withCode + ' من ' + (s.total || s.docx) + ' مستند بس فيهم كود المشروع — المفروض يكونوا كلهم. راجع الأرشيف قبل التسليم.';
      } else {
        warn.hidden = true;
      }
    }
        var tags = $('leftTags');
    tags.innerHTML = '';
    var shown = res.topLeft.filter(function (t) {
      return t[0].indexOf('(نص حر)') < 0 && t[0].indexOf('(بدون تسمية)') < 0;
    }).slice(0, 8);
    shown.forEach(function (t) {
      var d = document.createElement('span');
      d.className = 'tag';
      d.appendChild(document.createTextNode(t[0]));
      var b = document.createElement('b');
      b.textContent = t[1];
      d.appendChild(b);
      tags.appendChild(d);
    });
    try { $('leftTags').closest('.ll').hidden = !shown.length; } catch (e) {}
    try { renderDash(res.rows || []); } catch (e) { console.warn('dash', e); }
    try { renderScope(); } catch (e) { console.warn('scope', e); }
    show('done');
    setProgress(100, '', '');
    if (s && s.pdfAvailable === false && s.pdfOnlyFlag) {
      toast('الحزمة اتجهزت بس ناقصة نسخ PDF — راجع التحذير فوق قبل التنزيل.', true);
    } else if (s && (s.pdfFail > 0 || s.pdfMissing > 0)) {
      toast('خلصت التعبئة، بس ' + (s.pdfFail + s.pdfMissing) + ' مستند طلع من غير ختم PDF — راجع التفاصيل قبل التنزيل.', true);
    } else {
      toast('خلصت التعبئة — الملف جاهز للتنزيل.');
    }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  $('btnDownload').onclick = function () {
    var r = state.result;
    if (!r || !r.zipBytes || !r.zipBytes.length) {
      toast(window.SF_ARCHIVE_ERROR ? archiveWhy(window.__SF_LANG || 'ar') : (window.__SF_LANG === 'en'
        ? 'Nothing is ready to download yet — press "Start filling" first.'
        : 'مفيش ملف جاهز للتنزيل — اضغط «ابدأ التعبئة» الأول.'));
      return;
    }
    var blob = new Blob([r.zipBytes], { type: 'application/zip' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = asciiName(r.safeCode, 'safety-file') + '.zip';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
    toast('بنزّل ' + r.safeCode + '.zip — فك ضغطه وشوف مجلد المستندات.');
  };

  var PV_LABEL = {};
  function pvInit() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    var keys = [];
    docs.forEach(function (d) {
      (d.getAttribute('data-k') || '').split(' ').forEach(function (k) { if (k && keys.indexOf(k) < 0) keys.push(k); });
    });
    keys.sort(function (a, b) { return (PV_LABEL[a] || a).localeCompare(PV_LABEL[b] || b, 'ar'); });
    var sel = $('pvField');
    var keep = sel.value;
    sel.innerHTML = '<option value="">كل المستندات</option>' + keys.map(function (k) {
      return '<option value="' + k + '">' + (PV_LABEL[k] || k) + '</option>';
    }).join('');
    if (keep && keys.indexOf(keep) >= 0) sel.value = keep;
    pvRun();
  }
  function pvRun() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var k = $('pvField').value, q = ($('pvQ').value || '').trim().toLowerCase(), n = 0;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    docs.forEach(function (d) {
      var ok = !k || (' ' + (d.getAttribute('data-k') || '') + ' ').indexOf(' ' + k + ' ') > -1;
      if (ok && q) ok = (d.textContent || '').toLowerCase().indexOf(q) > -1;
      d.classList.toggle('hide', !ok);
      if (ok) n++;
    });
    $('pvCount').textContent = n + ' / ' + docs.length;
  }
  $('pvField').onchange = pvRun;
  $('pvQ').oninput = pvRun;
  $('btnPreview').onclick = function () {
    if (!state.result) return;
    PV_LABEL = {};
    Object.keys(FIELD_META).forEach(function (k) { PV_LABEL[FIELD_META[k].ek] = FIELD_META[k].label; });
    $('overlay').hidden = false;
    $('previewFrame').onload = function () { setTimeout(pvInit, 120); };
    $('previewFrame').srcdoc = state.result.previewHtml;
  };
  $('overlayClose').onclick = function () { $('overlay').hidden = true; $('previewFrame').srcdoc = ''; };
  $('overlay').addEventListener('click', function (e) { if (e.target === $('overlay')) $('overlayClose').click(); });
  document.addEventListener('keydown', function (e) { var _o = $('overlay'), _c = $('overlayClose'); if (e.key === 'Escape' && _o && _c && !_o.hidden) _c.click(); });

  $('btnAgain').onclick = function () {
    show('form');
    state.result = null;
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  };

  /* ---------- أزرار البطاقة ---------- */
  if ($('btnSaveCard')) $('btnSaveCard').onclick = function () {
    var blob = new Blob([JSON.stringify(cardData(), null, 1)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var nm = (readFields().company || 'بطاقة').replace(/[\\/:*?"<>|]/g, '-');
    a.href = url; a.download = 'safety-file-card-' + asciiName(nm, 'card') + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 3000);
    toast('نزّلت البطاقة — استرجعها في أي وقت من نفس الزر.');
  };
  if ($('btnLoadCard')) $('btnLoadCard').onclick = function () { $('cardInput').click(); };
  if ($('cardInput')) $('cardInput').addEventListener('change', function (ev) {
    var f = (ev.target.files || [])[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () { try { loadCard(JSON.parse(String(rd.result))); } catch (e) { toast('الملف مش JSON صالح.'); } };
    rd.readAsText(f);
    ev.target.value = '';
  });

  /* ---------- الإقلاع ---------- */
  function boot() {
    if (window.__sfBooted) return;   // متتنفذش مرتين
    window.__sfBooted = true;
    try {
      var t0 = Date.now();
      var _rawB64 = ($('archiveB64') && $('archiveB64').textContent || '').replace(/\s+/g, '');
      if (!_rawB64) {
        /* الأرشيف لسه ما وصلش: نعرض الهيكل وليستة الإصدارات من docs.json فورًا،
           ونطلب الأرشيف في الخلفية، وأول ما يوصل نعيد الإقلاع مرة واحدة. */
        try { window.__sfBooted = false; } catch (e0) {}
        try {
          if (typeof __SF_MOUNT_ONE === 'function') __SF_MOUNT_ONE(__SF_MOD || 'safety', window.__SF_LANG || 'ar');
          var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
            return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
          });
          if (_en.length) setEditions(_en);
        } catch (e1) {}
        try { if (typeof window.__sfEnsureArchive === 'function') window.__sfEnsureArchive(); } catch (e2) {}
        return;
      }
      var bytes = b64ToBytes(_rawB64);
      state.bytes = bytes;
      var names = SFEngine.zipNames(bytes);
      try { window.SF_ARCHIVE_NAMES = names; } catch (e) {}
      state.archive = [];
      setEditions(names);
      SF_EDITIONS.merge(state, setEditions, names).then(function (rows) {
        if (rows.length && state.edition && state.added && state.added[state.edition]) { /* إصدار محفوظ مختار */ }
      });
      buildCard();
      initGeo();
      initFilters();
      initScope();
      loadScope();
      initScope();
      applyType('project');
      paintAll(false);
      try { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); } catch (e) {}
      applyFilter();
      if (restoreDraft()) toast('استرجعنا آخر بيانات كتبتها على الجهاز.');
      enableWhenReady();
      enableWhenReady();
      /* التوست يظهر بس لما يكون فيه أرشيف محمّل فعلًا — الزائر في النسخة الأونلاين مش بيعمل حاجة */
      if (names.length && !state.editions.length) toast('مفيش إصدار جوه الأرشيف — الملف ممكن يكون ناقص.');
      console.log('archive ready in', Date.now() - t0, 'ms ·', names.length, 'files');
      try { performance.mark('sf-ready'); performance.measure('sf-ready', 'navigationStart', 'sf-ready'); } catch (e) {}
    } catch (err) {
      window.SF_ARCHIVE_ERROR = { code: 'corrupt', detail: (err && err.message) || String(err) };
      archiveDev();
      // الخطأ يبان على شاشة التحميل نفسها، مش في toast مستخبي وراها
      var boots0 = document.querySelectorAll('#boot');
      for (var k = 0; k < boots0.length; k++) {
        var t = boots0[k].querySelector('.bootmsg, p, div');
        if (t) t.textContent = 'تعذّر فتح الأرشيف المدمج: ' + ((err && err.message) || err) + ' — نزّل الملف تاني وجرّب.';
      }
      toast('مش قادر أفتح الأرشيف المدمج. نزّل الملف تاني وجرّب.');
      console.error(err);
    }
    // فيه أكتر من نسخة واجهة في الملف الواحد (عربي/إنجليزي) وكلها فيها #boot —
    // لازم كلها تتشال، وإلا واحدة تفضل على الشاشة
    var boots = document.querySelectorAll('#boot');
    for (var i = 0; i < boots.length; i++) {
      (function (b) {
        if (!b) return;
        b.classList.add('gone');
        setTimeout(function () { if (b && b.isConnected && b.parentNode) b.parentNode.removeChild(b); }, 600);
      })(boots[i]);
    }
  }
  /* عرض فوري: ليستة الإصدارات من فهرس docs.json (٦٥ كيلو) — مش من الأرشيف (١٫٩ ميجا) */
  try {
    if (!state.editions || !state.editions.length) {
      var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
        return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
      });
      if (_en.length) setEditions(_en);
    }
  } catch (e) {}
  if (typeof window.__sfWhenArchiveReady === 'function') {
    boot();                                               /* أول رسم فورًا: الهيكل + ليستة الإصدارات من docs.json */
    window.__sfWhenArchiveReady(boot);                    /* ولما الأرشيف يوصل، إقلاع كامل مرة واحدة */
    setTimeout(function () { try { window.__sfEnsureArchive(); } catch (e) {} }, 300);
  }
  else if (document.readyState === 'loading') window.addEventListener('load', function () { setTimeout(boot, 40); });
  else setTimeout(boot, 40);
})();
  },
  en: function () {
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var toastEl = $('toast'), toastTimer = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function toast(msg, warn) {
    toastEl.textContent = msg;
    try { toastEl.classList.toggle('warn', !!warn); } catch (e) {}
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 4400);
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  // أسماء الملفات النازلة: كروم بيرمي الاسم العربي ويحط "download" بدون امتداد
  function asciiName(s, fallback) {
    var t = String(s == null ? '' : s).replace(/[^\x20-\x7E]/g, '').replace(/[\\/:*?"<>|]/g, '-')
      .replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
    return t || (fallback || 'safety-file');
  }
  window.__sfAsciiName = asciiName;
  window.addEventListener('error', function (e) {
    toast('Unexpected error: ' + (e.message || 'unknown') + ' — try reloading the page.');
  });

  var DUMMY = {
    company: 'Horizon General Contracting',
    code: 'PRJ-DEMO-001',
    project: 'Administrative building — Phase 2',
    site: 'Industrial zone — phase two',
    client: 'Sample client',
    safety: 'Ahmed Sami',
    hse: 'Sara Hassan',
    pm: 'Karim Abdallah'
  };

  var TYPES = {
    project: {
      name: 'Project / Contracting', title: 'Project details', hero: 'in your company name and project code',
      req: ['company', 'code', 'project'], hidden: [],
      fields: {
        company: { l: 'Company name', h: 'Written into the header of every document.', p: 'Nile Construction Co.' },
        code: { l: 'Project code', h: 'Replaces PRJCODE in the footer of every document.', p: 'PRJ-2027-014' },
        project: { l: 'Project name', h: 'As written in the contract and correspondence.', p: 'Steel structure — Phase 2' },
        site: { l: 'Location / area', h: 'Left empty, it stays "To be completed on site".', p: 'Industrial zone' },
        client: { l: 'Client / main contractor', h: 'Optional — stays "To be completed on site".', p: 'Sample client' },
        safety: { l: 'Safety officer', h: 'Leave empty if written by hand on site.', p: 'Ahmed Salem' },
        pm: { l: 'Project manager', h: 'Optional.', p: 'Karim Fouad' }
      },
      preview: { code: 'Project code', site: 'Location', client: 'Client', safety: 'Safety officer' },
      dummy: DUMMY
    },
    factory: {
      name: 'Factory', title: 'Facility details', hero: 'in your facility name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Factory name', h: 'Written into the header of every document.', p: 'Delta Food Industries' },
        code: { l: 'Facility code', h: 'Replaces PRJCODE in the footer of every document.', p: 'FAC-2027-006' },
        project: { l: 'Production line or building', h: 'Optional — empty covers the whole factory.', p: 'Packaging line 2' },
        site: { l: 'Location / address', h: 'Left empty, it stays "To be completed on site".', p: '10th of Ramadan City' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Tarek Said' },
        pm: { l: 'Factory manager', h: 'Optional.', p: 'Walid Abdel Hamid' }
      },
      preview: { code: 'Facility code', site: 'Location', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Delta Food Industries', code: 'PRJ-DEMO-001', project: 'Packaging line 2', site: '10th of Ramadan City', safety: 'Tarek Said', hse: 'Sara Hassan', pm: 'Walid Abdel Hamid' }
    },
    hospital: {
      name: 'Hospital', title: 'Facility details', hero: 'in your facility name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Facility name', h: 'As written on the licence.', p: 'Al Amal Specialist Hospital' },
        code: { l: 'Facility code', h: 'Replaces PRJCODE in the footer of every document.', p: 'HSP-2027-011' },
        project: { l: 'Department or unit', h: 'Optional — empty covers the whole hospital.', p: 'Emergency department' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Maadi, Cairo' },
        safety: { l: 'HSE officer — site', h: 'Leave it empty if it will be written by hand.', p: 'Hala Mounir' },
        pm: { l: 'Facility manager', h: 'Optional.', p: 'Sherif Adel' }
      },
      preview: { code: 'Facility code', site: 'Address', client: 'Client', safety: 'HSE officer' },
      dummy: { company: 'Al Amal Specialist Hospital', code: 'PRJ-DEMO-001', project: 'Emergency department', site: 'Maadi, Cairo', safety: 'Hala Mounir', hse: 'Sara Hassan', pm: 'Sherif Adel' }
    },
    school: {
      name: 'School', title: 'School details', hero: 'in your school name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'School name', h: 'Written into the header of every document.', p: 'Al Noor International School' },
        code: { l: 'School code', h: 'Replaces PRJCODE in the footer of every document.', p: 'SCH-2027-003' },
        project: { l: 'Building or stage', h: 'Optional — empty covers the whole school.', p: 'Middle school building' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Sheikh Zayed, Giza' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Mona Fathy' },
        pm: { l: 'School principal', h: 'Optional.', p: 'Khaled Ramadan' }
      },
      preview: { code: 'School code', site: 'Address', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Al Noor International School', code: 'PRJ-DEMO-001', project: 'Middle school building', site: 'Sheikh Zayed, Giza', safety: 'Mona Fathy', hse: 'Sara Hassan', pm: 'Khaled Ramadan' }
    },
    hotel: {
      name: 'Hotel', title: 'Hotel details', hero: 'in your hotel name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Hotel name', h: 'Written into the header of every document.', p: 'Coral Beach Hotel' },
        code: { l: 'Hotel code', h: 'Replaces PRJCODE in the footer of every document.', p: 'HTL-2027-009' },
        project: { l: 'Building or wing', h: 'Optional — empty covers the whole hotel.', p: 'Sea wing — 3rd floor' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Sharm El Sheikh' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Amr Lotfy' },
        pm: { l: 'Hotel manager', h: 'Optional.', p: 'Sameh Gamal' }
      },
      preview: { code: 'Hotel code', site: 'Address', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Coral Beach Hotel', code: 'PRJ-DEMO-001', project: 'Sea wing — 3rd floor', site: 'Sharm El Sheikh', safety: 'Amr Lotfy', hse: 'Sara Hassan', pm: 'Sameh Gamal' }
    },
    office: {
      name: 'Office building', title: 'Building details', hero: 'in your building name and its code',
      req: ['company', 'code'], hidden: ['client'],
      fields: {
        company: { l: 'Building or company name', h: 'Written into the header of every document.', p: 'Nile Tower Offices' },
        code: { l: 'Building code', h: 'Replaces PRJCODE in the footer of every document.', p: 'BLD-2027-002' },
        project: { l: 'Building or floor', h: 'Optional — empty covers the whole building.', p: '12th floor' },
        site: { l: 'Address', h: 'Left empty, it stays "To be completed on site".', p: 'Downtown Cairo' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Hisham Anwar' },
        pm: { l: 'Building manager', h: 'Optional.', p: 'Dalia Sami' }
      },
      preview: { code: 'Building code', site: 'Address', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Nile Tower Offices', code: 'PRJ-DEMO-001', project: '12th floor', site: 'Downtown Cairo', safety: 'Hisham Anwar', hse: 'Sara Hassan', pm: 'Dalia Sami' }
    },
    other: {
      name: 'Other', title: 'Facility details', hero: 'in your facility name and its code',
      req: ['company', 'code'], hidden: [],
      fields: {
        company: { l: 'Facility name', h: 'Written into the header of every document.', p: 'Al Rahma Automated Bakery' },
        code: { l: 'Facility code', h: 'Replaces PRJCODE in the footer of every document.', p: 'FAC-2027-014' },
        project: { l: 'Project or activity', h: 'Optional — the activity this file covers.', p: 'New extension' },
        site: { l: 'Location / address', h: 'Left empty, it stays "To be completed on site".', p: 'Alexandria' },
        client: { l: 'Client / entity', h: 'Optional — stays "To be completed on site".', p: 'Sample client' },
        safety: { l: 'Safety officer', h: 'Leave it empty if it will be written by hand.', p: 'Yasser Fouad' },
        pm: { l: 'Facility manager', h: 'Optional.', p: 'Eman Hassan' }
      },
      preview: { code: 'Facility code', site: 'Location', client: 'Client', safety: 'Safety officer' },
      dummy: { company: 'Al Rahma Automated Bakery', code: 'PRJ-DEMO-001', project: 'New extension', site: 'Alexandria', client: 'Sample client', safety: 'Yasser Fouad', hse: 'Sara Hassan', pm: 'Eman Hassan' }
    }
  };
  var TYPE_ORDER = ['project', 'factory', 'hospital', 'school', 'hotel', 'office', 'other'];

  var state = { editions: [], edition: null, archive: null, bytes: null, result: null, busy: false, startedAt: 0, type: 'project' };
  var SHOW_ADD_EDITION = true;
  var EDITION_LABEL = 'Egypt';
  function edLabel(n) { return EDITION_LABEL || n; }

  /* ---------- فك الأرشيف المدمج ---------- */
  function b64ToBytes(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function setEditions(names) {
    var counts = {};
    names.forEach(function (n) {
      var e = n.split('/')[0];
      if (!e) return;
      counts[e] = counts[e] || { all: 0, docx: 0, xlsx: 0, folders: {} };
      counts[e].all++;
      if (/\.(docx|pdf)$/i.test(n)) counts[e].docx++;
      if (/\.xlsx$/i.test(n)) counts[e].xlsx++;
      var parts = n.split('/');
      if (parts.length > 2) counts[e].folders[parts[1]] = 1;
    });
    state.editions = Object.keys(counts).map(function (k) {
      return {
        name: k, docx: counts[k].docx, all: counts[k].all, xlsx: counts[k].xlsx,
        folders: Object.keys(counts[k].folders).length
      };
    }).sort(function (a, b) { return b.docx - a.docx; });
    if (!state.edition || !counts[state.edition]) state.edition = state.editions.length ? state.editions[0].name : null;
    renderEditions();
  }

  function currentEdition() {
    return state.editions.filter(function (e) { return e.name === state.edition; })[0] || null;
  }

  function renderEditions() {
    var box = $('editionChips');
    box.innerHTML = '';
    var cur = currentEdition();
    if (state.editions.length <= 1) {
      var sp = document.createElement('span');
      sp.className = 'static';
      sp.innerHTML = '<i></i>';
      sp.appendChild(document.createTextNode(cur ? edLabel(cur.name) : ((window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? ('Edition Egypt · ' + fmt(window.SF_ARCHIVE_STATS.docs) + ' documents') : 'No edition')));
      box.appendChild(sp);
    } else {
      state.editions.forEach(function (ed) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip' + (ed.name === state.edition ? ' active' : '');
        b.appendChild(document.createTextNode(edLabel(ed.name)));
        var s = document.createElement('span');
        s.textContent = ed.docx + ' documents';
        b.appendChild(s);
        b.onclick = function () { state.edition = ed.name; renderEditions(); };
        box.appendChild(b);
      });
    }
    var er = $('editionRow');
    if (er) er.hidden = false;   // صف الإصدار ظاهر دايمًا عشان «إضافة إصدار من مجلد» تبقى متاحة
    $('addEdition').hidden = !SHOW_ADD_EDITION;
    var _stD = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    var _acPe = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nPe = _acPe ? Object.keys(_acPe).length : 0;
    var _partPe = !!(_nPe && window.__sfLibSize && _nPe < window.__sfLibSize);
    $('pillEditions').textContent = cur ? ('Edition ' + edLabel(cur.name) + ' · ' + fmt(_partPe ? _nPe : (_stD || cur.docx)) + ' documents')
      : (_stD ? ('Edition Egypt · ' + fmt(_stD) + ' documents') : 'No edition');
    updateCounts();
  }

  function updateCounts() {
    var cur = currentEdition();
    var a = archCounts();
    var nAll = a ? a.docx : 0;
    var _hs = window.SF_ARCHIVE_STATS || {};
    if ($('heroDocs')) $('heroDocs').textContent = fmt(_hs.docs || 263);
    if ($('heroFolders')) $('heroFolders').textContent = fmt(_hs.folders || 16);
    if (a) {
      var _pdf = a.pdf || 0, _dx = a.docx || 0, _xl = a.xlsx || 0;
      /* العدّادات بتعرض اللي موجود فعلًا — والصف بصفر بيتخفي بدل ما يكدب على الزائر */
      if ($('flDocx')) $('flDocx').textContent = fmt(_dx);
      if ($('rowDocx')) $('rowDocx').hidden = (_dx === 0);
      if ($('flXlsx')) $('flXlsx').textContent = fmt(_xl);
      if ($('rowXlsx')) $('rowXlsx').hidden = (_xl === 0);
      if ($('flPdf')) $('flPdf').textContent = fmt(_pdf);
      if ($('rowPdf')) $('rowPdf').hidden = (_pdf === 0);
      if ($('flGen')) $('flGen').textContent = '2';
      if ($('flTotal')) $('flTotal').textContent = fmt(_dx + _xl + _pdf + 2);
      if ($('flOther')) $('flOther').textContent = '0';
      if ($('railEmpty')) $('railEmpty').hidden = true;
      if ($('rowOther')) $('rowOther').hidden = true;
    } else {
      if ($('flDocx')) $('flDocx').textContent = '—';
      if ($('rowDocx')) $('rowDocx').hidden = false;
      if ($('flXlsx')) $('flXlsx').textContent = '—';
      if ($('rowXlsx')) $('rowXlsx').hidden = false;
      if ($('flPdf')) $('flPdf').textContent = '—';
      if ($('rowPdf')) $('rowPdf').hidden = false;
      if ($('flGen')) $('flGen').textContent = '—';
      if ($('flTotal')) $('flTotal').textContent = '—';
      if ($('railEmpty')) $('railEmpty').hidden = false;
      if ($('rowOther')) $('rowOther').hidden = true;
    }
    var _stD2 = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.docs) ? window.SF_ARCHIVE_STATS.docs : 0;
    /* سطر المنتج ثابت: ٢٦٣ مستندًا في ١٦ مجلدًا · ٦ إصدارات — مش بيتحسب من الأرشيف المحمّل */
    var _fTot = (window.SF_ARCHIVE_STATS && (window.SF_ARCHIVE_STATS.files_total || window.SF_ARCHIVE_STATS.files)) || 0;
    if ($('specFiles')) $('specFiles').textContent = _fTot ? fmt(_fTot) : (cur ? fmt(window.SF_FILES_OVERRIDE || cur.all) : '0');
    /* عدد المجلدات والإصدارات جزء من وصف المنتج الثابت */
    if ($('specPages')) { var _p = (window.SF_ARCHIVE_STATS && window.SF_ARCHIVE_STATS.pages) ? window.SF_ARCHIVE_STATS.pages : 0; $('specPages').textContent = _p ? fmt(_p) : '—'; }
    /* شريط العينة: الديمو بيتوصف هنا، مش في سطر المنتج */
    /* حجم الزيب بيتقاس من تصدير فعلي — مش تقدير من حجم الأرشيف */
  }

  /* ---------- الحقول ---------- */
  function jsonOf(id) { try { return JSON.parse($(id).textContent || '[]'); } catch (e) { return []; } }
  var CATALOG = jsonOf('fieldsJson');
  var DOCS = jsonOf('docsJson');
  var GEO = (function () { try { return JSON.parse($('geoJson').textContent || '{}'); } catch (e) { return {}; } })();
  var EDITION = ($('meta') && $('meta').getAttribute('data-edition')) || '';
  var ED2COUNTRY = { EG: 'مصر', KSA: 'السعودية', UAE: 'الإمارات', QAT: 'قطر', KWT: 'الكويت', OMN: 'عمان', English: 'مصر' };
  var PRIMARY = ['company', 'code', 'project', 'site', 'client', 'safety', 'pm'];
  var VALUE_KEY = {
    company: 'company_ar', code: 'code', project: 'project_name', site: 'site',
    client: 'client', safety: 'safety_officer', pm: 'project_manager'
  };
  var CAT2CARD = { company_ar: 'company', project_name: 'project', safety_officer: 'safety', project_manager: 'pm' };
  var FIELD_META = {}, FIELDS = [];
  (function () {
    CATALOG.forEach(function (f) {
      var key = CAT2CARD[f.key] || f.key;
      FIELD_META[key] = { label: f.label_en || f.label, group: f.group_en || f.group, docs: f.docs, ek: f.key };
    });
    FIELD_META.code = { label: 'Project code', group: 'Project and party', docs: DOCS.length, ek: 'code' };
  })();
  function isReq(k) { return (TYPES[state.type].req || []).indexOf(k) >= 0; }
  var PREVIEW = {
    company: 'pvCompany', project: 'pvProject', code: 'pvCode',
    site: 'pvSite', client: 'pvClient', safety: 'pvSafety'
  };

  /* ---------- data card (built from the archive field index) ---------- */
  function fieldOrder() {
    var order = [];
    CATALOG.forEach(function (f) {
      var k = CAT2CARD[f.key] || f.key;
      if (order.indexOf(k) < 0) order.push(k);
    });
    var i = order.indexOf('company');
    order.splice(i < 0 ? 0 : i + 1, 0, 'code');
    PRIMARY.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    return order;
  }
  function buildCard() {
    var box = $('fieldsGrid');
    box.innerHTML = '';
    FIELDS = [];
    var lastGroup = '';
    fieldOrder().forEach(function (key) {
      var meta = FIELD_META[key] || { label: key, group: '', docs: 0, ek: key };
      if (meta.group && meta.group !== lastGroup && meta.docs > 0) {
        lastGroup = meta.group;
        var g = document.createElement('div');
        g.className = 'grp';
        g.textContent = meta.group;
        box.appendChild(g);
      }
      var lab = document.createElement('label');
      lab.className = 'field' + (key === 'project' ? ' full' : '');
      lab.id = 'w_' + key;
      var html = '<span class="lab"><span class="lt">' + esc(meta.label || key) + '</span> <b class="req">★</b></span>' +
        '<span class="wrap"><input id="f_' + key + '" autocomplete="off" spellcheck="false">' +
        '<span class="mark-ok"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></span></span>';
      // English edition: the location is typed as free text — no country/region lists
      html += '<em class="msg"></em>';
      var _uc2 = __sfUseCount(meta.ek || key); if (_uc2 === null) _uc2 = meta.docs; if (_uc2) html += '<span class="use">Used in <b>' + _uc2 + '</b> documents</span>';
      lab.innerHTML = html;
      box.appendChild(lab);
      FIELDS.push({ key: key, input: 'f_' + key, wrap: 'w_' + key, ek: meta.ek || key });
      bindField(FIELDS[FIELDS.length - 1]);
    });
  }
  function bindField(f) {
    var el = $(f.input);
    if (!el) return;
    el.addEventListener('input', function () { paintField(f, true); paintPreview(); paintRing(); applyFilter(); saveDraft(); });
    el.addEventListener('blur', function () { paintField(f, true); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (!state.busy) $('btnRun').click(); }
    });
  }

  /* ---------- location: country → region → city ---------- */
  function fillSelect(sel, items, keep, ph) {
    var cur = keep || sel.value;
    sel.innerHTML = '';
    if (ph) { var o0 = document.createElement('option'); o0.value = ''; o0.textContent = ph; sel.appendChild(o0); }
    items.forEach(function (t) { var o = document.createElement('option'); o.value = t; o.textContent = t; sel.appendChild(o); });
    if (cur && items.indexOf(cur) >= 0) sel.value = cur;
  }
  function regionsOf(c) { return Object.keys(GEO[c] || {}); }
  function citiesOf(c, r) { return ((GEO[c] || {})[r] || []).slice(); }
  function composeSite() {
    var c = $('geoCountry') ? $('geoCountry').value : '';
    var r = $('geoRegion') ? $('geoRegion').value : '';
    var t = $('geoCity') ? $('geoCity').value : '';
    if (!t) return;
    var v = [t, r].filter(Boolean).join(' — ');
    if (c && c !== 'مصر') v += ', ' + c;
    var el = $('f_site');
    if (!el) return;
    el.value = v;
    paintField({ key: 'site', input: 'f_site', wrap: 'w_site' }, true);
    paintPreview(); paintRing(); applyFilter();
  }
  function initGeo() {
    if (!$('geoCountry')) return;
    var countries = Object.keys(GEO);
    if (!countries.length) return;
    var pref = ED2COUNTRY[EDITION] || countries[0];
    fillSelect($('geoCountry'), countries, pref);
    fillSelect($('geoRegion'), regionsOf($('geoCountry').value), '', '— Governorate / region —');
    fillSelect($('geoCity'), citiesOf($('geoCountry').value, $('geoRegion').value), '', '— City —');
    $('geoCountry').onchange = function () {
      fillSelect($('geoRegion'), regionsOf(this.value), '', '— Governorate / region —');
      fillSelect($('geoCity'), citiesOf(this.value, $('geoRegion').value), '', '— City —');
      composeSite();
    };
    $('geoRegion').onchange = function () {
      fillSelect($('geoCity'), citiesOf($('geoCountry').value, this.value), '', '— City —');
      composeSite();
    };
    $('geoCity').onchange = composeSite;
  }

  /* ---------- what applies to your project ---------- */
  var FAM_LABEL = {
    POL: 'Policies', PRC: 'Procedures', RA: 'Risk assessments', PTW: 'Work permits', CHK: 'Inspection checklists',
    REG: 'Registers', PLN: 'Plans', TRN: 'Training', ENV: 'Environment', OH: 'Occupational health', KPI: 'KPIs',
    AUD: 'Audits', DOC: 'Document control', IDX: 'Indexes', XRF: 'Cross-references', PREQ: 'Pre-qualification',
    FS: 'Safety forms', LOC: 'Local annexes', MLF: 'Statistical forms', JSA: 'Job safety analysis',
    ERP: 'Emergency & evacuation', HSE: 'General', FIR: 'Fire', ELE: 'Electrical safety', SEC: 'Security & access',
    EXC: 'Excavation', TBT: 'Toolbox talks', QMS: 'Quality & inspection', INC: 'Incidents & notification',
    FSF: 'Field safety forms', MFG: 'Plant operations', DWG: 'Drawings', CLO: 'Closeout & handover',
    REF: 'Reference specs', ORG: 'Organisation', SUB: 'Subcontractors', CTL: 'Licences & scope', INS: 'Insurance',
    SGN: 'Signage', LP: 'Lifting plan', TMP: 'Traffic', BLK: 'Building & block', CS: 'Confined space',
    DEM: 'Demolition', FAC: 'Facades & height', LFT: 'Heavy lifts', MEC: 'Mechanical', MEP: 'MEP',
    RC: 'Concrete', RD: 'Roads', RF: 'Roofing', SCF: 'Scaffolds', STL: 'Steel', WLD: 'Welding',
    NCR: 'Non-conformance', OBS: 'Observations', PPE: 'PPE', WST: 'Waste', WEL: 'Welfare',
    MRV: 'Management review', RPT: 'Reports', MOD: 'Added modules', FRM: 'Forms', OFF: 'Office',
    PIL: 'Piles', OBJ: 'Objectives', CNA: 'Country annex', AR: 'Country annex'
  };
  // Tiers: core for every project, operational from medium, advanced for large only
  var TIER = {
    core: ['POL', 'PRC', 'RA', 'REG', 'CHK'],
    mid: ['PTW', 'TRN', 'PLN', 'AUD', 'KPI', 'ERP', 'JSA'],
    big: ['ENV', 'OH', 'DOC', 'IDX', 'XRF', 'PREQ', 'LOC', 'MLF', 'FS']
  };
  // An activity adds families on top of the size tiers
  var ACTIVITY = {
    construction: { name: 'Construction & contracting', add: ['PTW', 'CHK', 'JSA', 'FS'] },
    critical: { name: 'Critical public facilities', add: ['ERP', 'FIR', 'ELE', 'OH', 'ENV', 'SEC'] },
    industry: { name: 'Plant / manufacturing', add: ['ENV', 'OH', 'MLF'] },
    health: { name: 'Healthcare facility', add: ['OH', 'MLF', 'FS'] },
    education: { name: 'School / education', add: ['FS', 'ERP'] },
    hospitality: { name: 'Hotel / hospitality', add: ['FS', 'ENV'] },
    infra: { name: 'Infrastructure', add: ['PTW', 'ENV', 'JSA'] },
    other: { name: 'Other', add: [] }
  };
  var SIZE = { small: { name: 'Small', tiers: ['core'] }, medium: { name: 'Medium', tiers: ['core', 'mid'] }, large: { name: 'Large', tiers: ['core', 'mid', 'big'] } };
  var scopeState = { act: 'construction', size: 'large' };

  function famOf(code) {
    var m = String(code || '').toUpperCase().match(/^[A-Z]{2,6}-([A-Z0-9]{2,8})-/);
    return m ? m[1] : 'HSE';
  }
  // A RAMS document belongs to two families: its topic and risk assessments
  function famsOf(code) {
    /* لازم يطابق نسخة العربي بالحرف: RAMS = عائلة «تقييم مخاطر» بس.
       النسخة الإنجليزية كانت بترجّع [famOf, 'RA'] فالشرائح بتتحسب في عائلة تانية
       وشريحة «تقييم مخاطر» كانت بتختفي من الواجهة الإنجليزية. */
    var up = String(code || '').toUpperCase();
    if (up.indexOf('RAMS-') === 0) return ['RA'];
    return [famOf(up)];
  }
  function inScope(d, fams) {
    var ff = famsOf(d.c);
    for (var i = 0; i < ff.length; i++) if (fams.indexOf(ff[i]) >= 0) return true;
    return false;
  }
  /* أكواد المستندات الموجودة فعلًا في الأرشيف المحمّل — عشان المطلوب يتقاس من الأرشيف مش من قايمة ثابتة */
  /* أعداد المستندات من أسماء الأرشيف المحمّل — مش من جدول المكتبة */
  function archCounts() {
    var names = window.SF_ARCHIVE_NAMES || [];
    if (!names.length) return null;
    var docx = 0, xlsx = 0, pdf = 0;
    for (var i = 0; i < names.length; i++) {
      var e = String(names[i]).split('.').pop().toLowerCase();
      if (e === 'docx') docx++; else if (e === 'xlsx') xlsx++; else if (e === 'pdf') pdf++;
    }
    return { docx: docx, xlsx: xlsx, pdf: pdf };
  }
  function __sfUseCount(ek) {
    try {
      var ac = window.__sfArchiveCodes ? window.__sfArchiveCodes() : null;
      var n = ac ? Object.keys(ac).length : 0;
      var part = !!(n && window.__sfLibSize && n < window.__sfLibSize);
      if (!part) return null;
      return DOCS.filter(function (d) { return ac[d.c] && d.k && d.k.indexOf(ek) >= 0; }).length;
    } catch (e) { return null; }
  }
  function enableWhenReady() {
    try {
      var ready = !!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length);
      ['btnRun', 'btnPkg'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.disabled = !ready;
      });
      if (ready) { try { applyFilter(); } catch (e) {} }
    } catch (e) {}
  }
  function archiveCodes() {
    try {
      var n = (window.SF_ARCHIVE_NAMES || []);
      if (!n.length) return null;
      var set = {}, any = false;
      for (var i = 0; i < n.length; i++) {
        var m = String(n[i]).match(/[A-Z]{2,5}(?:-[A-Z0-9]{1,6})*?(?=\s*-\s*Rev)/i);
        if (m) { set[m[0]] = 1; any = true; }
      }
      return any ? set : null;
    } catch (e) { return null; }
  }
  try { window.__sfArchiveCodes = archiveCodes; window.__sfLibSize = DOCS.length; } catch (e) {}
  function requiredFams() {
    var fams = [];
    SIZE[scopeState.size].tiers.forEach(function (t) { TIER[t].forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); }); });
    (ACTIVITY[scopeState.act].add || []).forEach(function (f) { if (fams.indexOf(f) < 0) fams.push(f); });
    return fams;
  }
  function renderScope() {
    if (!$('scope')) return;
    var fams = requiredFams();
    var _ac = archiveCodes();
    var req = DOCS.filter(function (d) { return inScope(d, fams) && (!_ac || _ac[d.c]); });
    var done = 0, known = false;
    if (state.result && state.result.rows) {
      known = true;
      var byCode = {};
      state.result.rows.slice(1).forEach(function (r) { byCode[r[1]] = r; });
      req.forEach(function (d) {
        var r = byCode[d.c];
        if (r && (r[7] | 0) === 0 && (r[6] | 0) > 0) done++;
      });
    }
    var _acE = archiveCodes();
    $('scopeStat').innerHTML = 'Required for your project: <b>' + fmt(req.length) + '</b> of ' + fmt(_acE ? Object.keys(_acE).length : DOCS.length) + ' documents' +
      (known ? ' · ready <b>' + fmt(done) + '</b> (' + (req.length ? Math.round(done / req.length * 100) : 0) + '%)' : ' · counted after you enter the project details');
    var _cntE = {};
    req.forEach(function (d) {
      var f = famsOf(d.c)[0];
      if (f) _cntE[f] = (_cntE[f] || 0) + 1;
    });
    $('scopeFams').innerHTML = fams.map(function (f) {
      var n = _cntE[f] || 0;
      return n ? '<span class="fm">' + (FAM_LABEL[f] || f) + ' <b>' + n + '</b></span>' : '';
    }).join('');
    var list = $('scopeList');
    if (list && !list.hidden) {
      list.innerHTML = req.slice(0, 400).map(function (d) {
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr empty">No documents in this scope.</div>';
    }
    if ($('scToggle')) $('scToggle').textContent = (list && list.hidden ? 'Show' : 'Hide') + ' the required documents (' + fmt(req.length) + ')';
  }
  function saveScope() {
    try { localStorage.setItem('sf-scope-v1', JSON.stringify(scopeState)); } catch (e) {}
  }
  /* واجهة النطاق للتفتيش — لازم تتعرف في النسختين (عربي/إنجليزي) */
  window.__sfScopeApi = {
    requiredCodes: function () { var fams = requiredFams(); var ac = archiveCodes(); return DOCS.filter(function (d) { return inScope(d, fams) && (!ac || ac[d.c]); }).map(function (d) { return d.c; }); },
    rows: function () { return (state && state.result && state.result.rows) || null; },
    fmt: fmt, fieldEl: function (k) { return document.getElementById('f_' + k); }
  };
  function loadScope() {
    try {
      var s = JSON.parse(localStorage.getItem('sf-scope-v1') || 'null');
      if (s && ACTIVITY[s.act]) scopeState.act = s.act;
      if (s && SIZE[s.size]) scopeState.size = s.size;
    } catch (e) {}
  }
  function initScope() {
    if (!$('scope')) return;
    $('scActivity').innerHTML = Object.keys(ACTIVITY).map(function (k) { return '<option value="' + k + '">' + ACTIVITY[k].name + '</option>'; }).join('');
    $('scSize').innerHTML = Object.keys(SIZE).map(function (k) { return '<option value="' + k + '">' + SIZE[k].name + '</option>'; }).join('');
    $('scActivity').value = scopeState.act;
    $('scSize').value = scopeState.size;
    $('scActivity').onchange = function () { scopeState.act = this.value; renderScope(); saveScope(); };
    $('scSize').onchange = function () { scopeState.size = this.value; renderScope(); saveScope(); };
    $('scToggle').onclick = function () { $('scopeList').hidden = !$('scopeList').hidden; renderScope(); };
    renderScope();
  }

  /* ---------- document filter ---------- */
  function filledEkeys() {
    return FIELDS.filter(function (f) {
      return !$(f.wrap).hidden && f.key !== 'code' && ($(f.input).value || '').trim();
    }).map(function (f) { return f.ek; });
  }
  function applyFilter() {
    if (!$('fltField')) return;
    if (!(window.SF_ARCHIVE_NAMES && window.SF_ARCHIVE_NAMES.length)) {
      var _le = (window.__SF_LANG === 'en');
      if ($('fltStat')) $('fltStat').textContent = window.SF_ARCHIVE_ERROR ? (_le ? 'No archive loaded.' : 'مفيش أرشيف محمّل.') : (_le ? 'Loading the archive…' : 'بيتم تحميل الأرشيف…');
      if ($('fltToggle')) $('fltToggle').textContent = _le ? 'Show documents' : 'اعرض المستندات';
      return;
    }
    /* في وضع الديمو كل عدّاد بيتحسب من مستندات الأرشيف المحمّل، مش من مكتبة البرنامج */
    var _ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nA = _ac ? Object.keys(_ac).length : 0;
    var _partA = !!(_nA && window.__sfLibSize && _nA < window.__sfLibSize);
    var BASE = _partA ? DOCS.filter(function (d) { return _ac[d.c]; }) : DOCS;
    var fk = $('fltField').value;
    var fd = $('fltFolder') ? $('fltFolder').value : '';
    var q = ($('fltSearch').value || '').trim();
    var parts = [], why = [];
    if (fd) { parts.push(function (d) { return d.f === fd; }); why.push('folder “' + fd.replace(/^\d+-/, '').replace(/-/g, ' ') + '”'); }
    if (fk) {
      parts.push(function (d) { return d.k.indexOf(fk) >= 0; });
      var lab = '';
      Object.keys(FIELD_META).forEach(function (k) { if (FIELD_META[k].ek === fk) lab = FIELD_META[k].label; });
      why.push('field “' + lab + '”');
    } else {
      var act = filledEkeys();
      if (_partA) act = [];   /* ديمو: مفيش فلتر تلقائي */
      if (act.length) {
        parts.push(function (d) { return d.k.some(function (k) { return act.indexOf(k) >= 0; }); });
        why.push('affected by the data you entered');
      }
    }
    if (q) {
      var ql = q.toLowerCase();
      parts.push(function (d) {
        return (d.t + ' ' + d.c + ' ' + d.f).toLowerCase().indexOf(ql) >= 0 ||
               (d.x || '').toLowerCase().indexOf(ql) >= 0;
      });
      why.push('search “' + q + '”');
    }
    var _ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _nA = _ac ? Object.keys(_ac).length : 0;
    var _partA = !!(_nA && window.__sfLibSize && _nA < window.__sfLibSize);
    var BASE = _partA ? DOCS.filter(function (d) { return _ac[d.c]; }) : DOCS;
    var pool = parts.length ? BASE.filter(function (d) { return parts.every(function (f) { return f(d); }); }) : BASE;
    if ($('fltStat')) $('fltStat').innerHTML = '<b>' + fmt(pool.length) + '</b> of ' + fmt(_partA ? _nA : DOCS.length) + ' documents — ' + (why.length ? why.join(' + ') : (_partA ? 'every document in the trial copy' : 'every document in this edition'));
    var list = $('fltList');
    if (list && !list.hidden) {
      var ql2 = q.toLowerCase();
      list.innerHTML = pool.slice(0, 400).map(function (d) {
        var snip = '';
        if (ql2 && (d.x || '').toLowerCase().indexOf(ql2) >= 0) {
          var i = (d.x || '').toLowerCase().indexOf(ql2);
          var a = Math.max(0, i - 45), b = Math.min(d.x.length, i + ql2.length + 75);
          snip = '<u>' + esc(d.x.slice(a, b)) + '</u>';
        }
        return '<div class="fr"><b class="code" dir="ltr">' + esc(d.c) + '</b><span>' + esc(d.t) +
          (snip ? '<br><small class="snip">…' + snip + '…</small>' : '') + '</span><i>' + esc(d.f) + '</i></div>';
      }).join('') || '<div class="fr empty">No document matches this filter.</div>';
    }
    if ($('fltToggle')) $('fltToggle').textContent = (list && list.hidden ? 'Show' : 'Hide') + ' documents (' + fmt(pool.length) + ')';
  }
  function initFilters() {
    if (!$('fltField')) return;
    var _ac0 = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _n0 = _ac0 ? Object.keys(_ac0).length : 0;
    var _part0 = !!(_n0 && window.__sfLibSize && _n0 < window.__sfLibSize);
    var BASE = _part0 ? DOCS.filter(function (d) { return _ac0[d.c]; }) : DOCS;
    var opts = '<option value="">All fields</option>';
    CATALOG.forEach(function (f) { var _c = BASE.filter(function (d) { return d.k.indexOf(f.key) >= 0; }).length; opts += '<option value="' + esc(f.key) + '">' + esc(f.label_en || f.label) + ' — ' + _c + '</option>'; });
    $('fltField').innerHTML = opts;
    $('fltField').onchange = applyFilter;
    $('fltSearch').oninput = applyFilter;
    $('fltClear').onclick = function () {
      $('fltField').value = ''; $('fltSearch').value = '';
      if ($('fltFolder')) $('fltFolder').value = '';
      applyFilter();
    };
    $('fltToggle').onclick = function () { $('fltList').hidden = !$('fltList').hidden; applyFilter(); };
    $('fltStat').onclick = $('fltToggle').onclick;
    if ($('fltFolder')) {
      var fds = [];
      BASE.forEach(function (d) { if (d.f && fds.indexOf(d.f) < 0) fds.push(d.f); });
      fds.sort();
      $('fltFolder').innerHTML = '<option value="">All folders</option>' + fds.map(function (f) { return '<option value="' + esc(f) + '">' + esc(__sfFolderEn(f)) + '</option>'; }).join('');
      $('fltFolder').onchange = applyFilter;
    }
    applyFilter();
  }

  /* ---------- save / load the card ---------- */
  function cardData() {
    return {
      kind: 'safety-file-card', version: 1, edition: EDITION, type: state.type,
      country: $('geoCountry') ? $('geoCountry').value : '',
      region: $('geoRegion') ? $('geoRegion').value : '',
      city: $('geoCity') ? $('geoCity').value : '',
      values: readFields(), savedAt: new Date().toISOString()
    };
  }
  function loadCard(data) {
    if (!data || data.kind !== 'safety-file-card' || !data.values) { toast('That file is not a safety-file data card.'); return; }
    if (data.type && TYPES[data.type]) applyType(data.type);
    if (data.country && $('geoCountry') && GEO[data.country]) {
      $('geoCountry').value = data.country;
      fillSelect($('geoRegion'), regionsOf(data.country), data.region, '— Governorate / region —');
      fillSelect($('geoCity'), citiesOf(data.country, $('geoRegion').value), data.city, '— City —');
    }
    Object.keys(data.values).forEach(function (k) { var el = $('f_' + k); if (el) el.value = data.values[k] || ''; });
    paintAll(false); applyFilter();
    toast('Card loaded.');
  }

  /* ---------- حفظ تلقائي لبيانات البطاقة (localStorage) ---------- */
  var DRAFT_KEY = 'sf-draft-v1', draftTimer = null;
  function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(function () {
      try {
        var d = cardData();
        localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
      } catch (e) {}
    }, 400);
  }
  function restoreDraft() {
    var raw = null;
    try { raw = localStorage.getItem(DRAFT_KEY); } catch (e) { raw = null; }
    if (!raw) return false;
    var d = null;
    try { d = JSON.parse(raw); } catch (e) { return false; }
    if (!d || d.kind !== 'safety-file-card' || !d.values) return false;
    var any = Object.keys(d.values).some(function (k) { return (d.values[k] || '').trim(); });
    if (!any) return false;
    if (d.type && TYPES[d.type]) applyType(d.type);
    if (d.country && $('geoCountry') && GEO[d.country]) {
      $('geoCountry').value = d.country;
      fillSelect($('geoRegion'), regionsOf(d.country), d.region, '— المحافظة / المنطقة —');
      fillSelect($('geoCity'), citiesOf(d.country, $('geoRegion').value), d.city, '— المدينة —');
    }
    Object.keys(d.values).forEach(function (k) {
      var el = $('f_' + k);
      if (el && !$(FIELDS.filter(function (f) { return f.key === k; }).map(function (f) { return f.wrap; })[0] || '').hidden) el.value = d.values[k] || '';
    });
    paintAll(false);
    applyFilter();
    return true;
  }
  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  }
  function readFields() {
    var v = {};
    FIELDS.forEach(function (f) {
      v[f.key] = $(f.wrap).hidden ? '' : ($(f.input).value || '').trim();
    });
    return v;
  }
  function isBadCode(v) { return v && v.toUpperCase() === 'PRJ-2027-014'; }

  var MSG_DEFAULT = {};
  function paintField(f, touched) {
    var el = $(f.input), wrap = $(f.wrap);
    if (wrap.hidden) { wrap.classList.remove('ok', 'err'); return; }
    var v = (el.value || '').trim();
    var invalid = (isReq(f.key) && (!v || (f.key === 'code' && isBadCode(v))));
    var msg = wrap.querySelector('.msg');
    if (msg) {
      if (!MSG_DEFAULT[f.key]) MSG_DEFAULT[f.key] = msg.textContent;
      msg.textContent = (invalid && touched) ? 'This field is required — fill it before generating.' : MSG_DEFAULT[f.key];
    }
    wrap.classList.toggle('ok', !!v && !invalid);
    wrap.classList.toggle('err', !!invalid && !!touched);
  }
  // النجمة تظهر على الحقول الإجبارية بس — مش على كل حقل
  function paintStars() {
    FIELDS.forEach(function (f) {
      var w = $(f.wrap); if (!w) return;
      var b = w.querySelector('.req'); if (!b) return;
      b.style.display = (isReq(f.key) && !w.hidden) ? '' : 'none';
    });
  }
  function paintAll(touched) {
    FIELDS.forEach(function (f) { paintField(f, touched); });
    paintStars();
    paintPreview();
    paintRing();
  }

  var PREVIEW_EMPTY = {
    company: 'still empty', project: 'the project name appears here',
    code: '—', site: '—', client: '—', safety: '—'
  };
  function paintPreview() {
    var v = readFields();
    FIELDS.forEach(function (f) {
      var el = $(PREVIEW[f.key]);
      if (!el) return;
      var val = v[f.key];
      el.textContent = val || PREVIEW_EMPTY[f.key];
      el.classList.toggle('empty', !val);
    });
    var ch = $('pvRowClient');
    if (ch) ch.hidden = (TYPES[state.type].hidden || []).indexOf('client') >= 0;
  }

  function paintRing() {
    var req = FIELDS.filter(function (f) { return isReq(f.key) && !$(f.wrap).hidden; });
    var done = req.filter(function (f) {
      var v = ($(f.input).value || '').trim();
      return v && !(f.key === 'code' && isBadCode(v));
    }).length;
    var C = 97.4;
    $('ringFill').style.strokeDashoffset = String(C - (C * done / Math.max(1, req.length)));
    $('reqDone').textContent = done;
    if ($('reqTotal')) $('reqTotal').textContent = req.length;
  }

  function validateAll() {
    var v = readFields(), bad = null;
    FIELDS.forEach(function (f) {
      if ($(f.wrap).hidden) return;
      paintField(f, true);
      var el = $(f.input);
      var empty = !v[f.key] || (f.key === 'code' && isBadCode(v[f.key]));
      if (isReq(f.key) && empty && !bad) bad = el;
    });
    if (bad) {
      bad.focus();
      try { bad.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { bad.scrollIntoView(); }
      return null;
    }
    return v;
  }

  /* ---------- نوع الجهة ---------- */
  function renderTypes() {
    var box = $('typeChips');
    if (!box) return;
    box.innerHTML = '';
    TYPE_ORDER.forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (k === state.type ? ' active' : '');
      b.appendChild(document.createTextNode(TYPES[k].name));
      b.onclick = function () { applyType(k); };
      box.appendChild(b);
    });
  }

  function applyType(k) {
    if (!TYPES[k]) return;
    state.type = k;
    var T = TYPES[k];
    FIELDS.forEach(function (f) {
      var cfg = T.fields[f.key];
      var wrap = $(f.wrap);
      if (cfg) {
        var lt = wrap.querySelector('.lt');
        if (lt) lt.textContent = cfg.l;
        var el = $(f.input);
        if (cfg.p) el.placeholder = cfg.p;
        var msg = wrap.querySelector('.msg');
        if (msg && cfg.h != null) { msg.textContent = cfg.h; MSG_DEFAULT[f.key] = cfg.h; }
      }
      var hide = (T.hidden || []).indexOf(f.key) >= 0;
      wrap.hidden = hide;
      if (hide) { $(f.input).value = ''; wrap.classList.remove('ok', 'err'); }
    });
    if ($('formTitleTxt')) $('formTitleTxt').textContent = T.title;
    if ($('heroAccent')) $('heroAccent').textContent = T.hero;
    var pv = T.preview || {};
    if ($('pvLblCode') && pv.code) $('pvLblCode').textContent = pv.code;
    if ($('pvLblSite') && pv.site) $('pvLblSite').textContent = pv.site;
    if ($('pvLblClient') && pv.client) $('pvLblClient').textContent = pv.client;
    if ($('pvLblSafety') && pv.safety) $('pvLblSafety').textContent = pv.safety;
    PREVIEW_EMPTY.project = (k === 'project') ? 'the project name appears here' : 'optional — empty covers the whole facility';
    renderTypes();
    paintAll(false);
    $('demoBanner').hidden = true;
  }



  /* ---------- بيانات وهمية ---------- */
  $('btnDummy').onclick = function () {
    var map = { company: 'f_company', code: 'f_code', project: 'f_project', site: 'f_site', client: 'f_client', safety: 'f_safety', pm: 'f_pm' };
    var d = TYPES[state.type].dummy;
    Object.keys(d).forEach(function (k) {
      if (!map[k]) return;
      var el = $(map[k]);
      var field = el.closest('.field');
      if (field && field.hidden) return;
      el.value = d[k];
    });
    paintAll(false);
    saveDraft();
    $('demoBanner').hidden = false;
    toast('Filled with sample data — press “Generate documents” to see the result.');
  };
  $('demoClose').onclick = function () { $('demoBanner').hidden = true; };
  if ($('btnClearDraft')) $('btnClearDraft').onclick = function () {
    clearDraft();
    FIELDS.forEach(function (f) { var el = $(f.input); if (el) el.value = ''; });
    paintAll(false); applyFilter();
    toast('Cleared the details saved on this device.');
  };

  /* ---------- إضافة إصدار من مجلد ---------- */
  $('addEdition').onclick = function () { $('editionInput').click(); };
  $('editionInput').addEventListener('change', function (ev) {
    var files = Array.prototype.slice.call(ev.target.files || []);
    if (!files.length) return;
    var added = 0, skipped = 0;
    files.forEach(function (f) {
      var rel = f.webkitRelativePath || '';
      var parts = rel.split('/');
      if (parts.length > 1 && /أرشيف|archive/i.test(parts[0])) rel = parts.slice(1).join('/');
      if (rel.split('/').length < 2) { skipped++; return; }
      state.pending = state.pending || [];
      state.pending.push({ path: rel, file: f });
      added++;
    });
    if (!added) { toast('Pick the edition folder itself (the one holding the document folders), not loose files.'); return; }
    toast('Added ' + added + ' files from the folder' + (skipped ? ' (' + skipped + ' ignored outside an edition folder)' : '') + '. Reading…');
    readPending();
  });

  function readPending() {
    var list = state.pending || [];
    if (!list.length) return;
    state.pending = [];
    var out = [], i = 0;
    function step() {
      if (i >= list.length) {
        state.archive = state.archive.concat(out);
        setEditions(state.archive.map(function (f) { return f.path; }));
        var eds = {};
        out.forEach(function (f) { eds[f.path.split('/')[0]] = 1; });
        var edName = Object.keys(eds)[0];
        if (edName) {
          state.added = state.added || {};
          state.added[edName] = out;
          state.edition = edName;
          SF_EDITIONS.save(edName, out);
          SF_EDITIONS.merge(state, setEditions, state.archive.map(function (f) { return f.path; }));
        }
        toast('Edition added: ' + Object.keys(eds).join(', '));
        return;
      }
      var item = list[i++];
      item.file.arrayBuffer().then(function (buf) {
        out.push({ path: item.path, data: new Uint8Array(buf) });
        if (i % 20 === 0) setTimeout(step, 0); else step();
      }).catch(function () { step(); });
    }
    step();
  }

  /* ---------- التنقل بين الشاشات ---------- */
  function show(view) {
    ['viewForm', 'viewRun', 'viewDone'].forEach(function (id) {
      var el = $(id);
      el.hidden = id !== ('view' + view.charAt(0).toUpperCase() + view.slice(1));
      el.classList.remove('view-in');
    });
    var cur = $('view' + view.charAt(0).toUpperCase() + view.slice(1));
    void cur.offsetWidth;
    cur.classList.add('view-in');
  }

  function setStage(n) {
    var box = $('stages');
    if (!box) return;
    Array.prototype.forEach.call(box.children, function (el) {
      var i = +el.getAttribute('data-s');
      el.classList.toggle('done', i < n);
      el.classList.toggle('active', i === n);
    });
  }

  function setProgress(pct, countText, docName) {
    pct = Math.max(0, Math.min(100, pct));
    $('barFill').style.width = pct + '%';
    $('pct').textContent = String(Math.round(pct));
    if (countText != null) $('runCount').textContent = countText;
    if (docName != null && docName) $('runDoc').textContent = docName;
  }

  function etaText(ms) {
    var s = Math.max(1, Math.round(ms / 1000));
    if (s < 3) return 'almost there';
    if (s < 60) return s + ' seconds left';
    var m = Math.round(s / 60);
    return m + ' minutes left';
  }

  var recent = [];
  function pushRecent(title) {
    if (!title) return;
    if (recent[0] === title) return;
    recent.unshift(title);
    recent = recent.slice(0, 3);
    var box = $('recentList');
    box.innerHTML = '';
    recent.slice(1).forEach(function (t) {
      var d = document.createElement('div');
      d.className = 'r';
      d.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
      var s = document.createElement('span');
      s.textContent = t;
      d.appendChild(s);
      box.appendChild(d);
    });
  }

  /* ---------- التشغيل ---------- */
  $('btnRun').onclick = function () {
    if (state.busy) return;
    var v = validateAll();
    if (!v) { toast('A required field is empty — check the fields marked in red.'); return; }
    if (!state.edition) { toast(archiveWhy('en')); return; }
    if (window.SF_LICENSE && SF_LICENSE.load && SF_LICENSE.load() && SF_LICENSE.wordOk && !SF_LICENSE.wordOk(state.edition)) {
      toast('Word export is available with admin approval.');
      return;
    }
    if (typeof DecompressionStream === 'undefined') {
      toast('This browser is a bit old. Open the file in a recent Edge or Chrome.');
      return;
    }
    state.busy = true;
    $('btnRun').disabled = true;
    state.startedAt = Date.now();
    recent = [];
    $('recentList').innerHTML = '';
    show('run');
    $('runTitle').textContent = 'Preparing the library…';
    $('runStage').textContent = 'Unpacking the archive and reading the documents';
    $('etaText').textContent = 'Estimating…';
    $('runDoc').textContent = 'Opening the archive…';
    setStage(0);
    var cur = currentEdition() || { docx: 0 };
    setProgress(0, '0 / ' + fmt(cur.docx));

    var labelMap = JSON.parse($('labelmap').textContent);
    var values = {};
    FIELDS.forEach(function (f) { values[VALUE_KEY[f.key] || f.key] = v[f.key] || ''; });
    values.code = v.code;

    setTimeout(function () {
      SF_EDITIONS.entriesFor(state, state.edition).then(function (archive) {
        setStage(1);
        $('runTitle').textContent = 'Filling the documents…';
        $('runStage').textContent = 'Each document is opened, filled and saved again';
        return __sfPdfsMap().then(function (pdfsMap) { return SFEngine.run({
          archive: archive,
          edition: state.edition,
          values: values,
          labelMap: labelMap,
          extraDocs: (function () { try { return JSON.parse($('extraDocs').textContent || '[]'); } catch (e) { return []; } })(),
          lang: 'en',
          pdfs: pdfsMap,
          pdfOnly: !(window.SF_LICENSE && SF_LICENSE.wordOk && SF_LICENSE.wordOk(state.edition)),
          withPreview: true,
          fieldKeys: (function () {
            var m = {};
            try { (DOCS || []).forEach(function (d) { if (d && d.c) m[d.c] = d.k || []; }); } catch (e) {}
            return m;
          })(),
          footerLang: (window.__SF_LANG === 'en') ? 'en' : 'ar',
          editionEn: edLabel(state.edition),
          fieldLabels: (function () {
            var m = {};
            Object.keys(FIELD_META).forEach(function (k) { m[FIELD_META[k].ek] = FIELD_META[k].label; });
            return m;
          })(),
          onProgress: function (done, total, title) {
            var elapsed = Date.now() - state.startedAt;
            setProgress(done / total * 100, fmt(done) + ' / ' + fmt(total), title || '');
            pushRecent(title || '');
            if (done > 0 && done < total) $('etaText').textContent = etaText(elapsed / done * (total - done));
            else if (done >= total) { $('etaText').textContent = 'Building the final file…'; setStage(2); }
          }
        }); });
      }).then(function (res) {
        finish(res, v);
      }).catch(function (err) {
        state.busy = false;
        $('btnRun').disabled = false;
        show('form');
        toast('Run stopped: ' + (err && err.message ? err.message : 'unknown error') + ' — your details are kept, try again.');
        console.error(err);
      });
    }, 60);
  };

  function countUp(el, to) {
    var from = 0, t0 = performance.now(), dur = 760;
    function frame(t) {
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderDash(rows) {
    if (!$('dash')) return;
    var body = rows.slice(1);
    var full = 0, part = 0, empty = 0, noField = 0, items = [];
    body.forEach(function (r) {
      var filled = r[6] | 0, left = r[7] | 0;
      if (filled === 0 && left === 0) { noField++; return; }
      if (left === 0) full++;
      else if (filled > 0) part++;
      else empty++;
      if (left > 0) items.push({ code: r[1], title: r[2], left: left, filled: filled });
    });
    var withFields = full + part + empty;
    var pct = withFields ? Math.round(full / withFields * 100) : 0;
    $('dashFull').textContent = fmt(full);
    $('dashPart').textContent = fmt(part);
    $('dashEmpty').textContent = fmt(empty);
    $('dashNoField').textContent = fmt(noField);
    $('dashReady').textContent = withFields
      ? ('Readiness ' + pct + '% — ' + fmt(full) + ' of ' + fmt(withFields) + ' documents with identity fields')
      : ('No identity fields in ' + fmt(noField) + ' documents — these are PDFs; filling applies to Word');
    $('dashFill').style.width = pct + '%';
    items.sort(function (a, b) { return b.left - a.left; });
    $('dashList').innerHTML = items.slice(0, 40).map(function (it) {
      return '<div class="dr"><b class="code" dir="ltr">' + esc(it.code) + '</b><span>' + esc(it.title) +
        '</span><i>' + fmt(it.filled) + ' filled</i><em>' + fmt(it.left) + ' left</em></div>';
    }).join('') || '<div class="dr"><span>Every document with identity fields is fully filled.</span></div>';
  }

  function finish(res, v) {
    state.result = res;
    state.busy = false;
    $('btnRun').disabled = false;
    /* نروح لشاشة النتيجة فورًا: لو أي خطوة تانية وقعت، المستخدم لازم يلاقي زرار التنزيل */
    try { show('done'); } catch (e) {}
    var s = res.stats;
    countUp($('stDocs'), (s.total || s.docx));
    countUp($('stFilled'), s.filled);
    countUp($('stLeft'), s.left);
    $('doneSub').innerHTML = 'Edition ' + esc(edLabel(state.edition)) + ' · ' + esc(v.company) + ' · <bdi dir="ltr">' + esc(v.code) + '</bdi>';
    $('doneSub2').textContent = s.withCode + ' of ' + (s.total || s.docx) + ' documents carry the project code in the footer · '
      + s.xlsx + ' Excel files copied as they are · the ZIP is ' + (res.zipBytes.length / 1048576).toFixed(1) + ' MB';
    $('doneCode').textContent = res.safeCode;
    try { if ($('zipSize')) $('zipSize').textContent = '~' + (res.zipBytes.length / 1048576).toFixed(1) + (window.__SF_LANG === 'en' ? ' MB' : ' ميجا'); } catch (e) {}
    renderDash(res.rows);
    renderScope();
var warn = $('codeWarn');
    if (warn && s.pdfAvailable === false && s.pdfOnlyFlag) {
      warn.hidden = false;
      $('codeWarnTxt').textContent = 'This package came out as Word, not PDF: the stamped-PDF library file is not present in this build. Expected on the demo site; do not deliver it to a paying client.';
    } else if (warn) {
      var _tot = (s.total || s.docx);
      var ratio = _tot ? (s.withCode / _tot) : 0;
      if (s.docx && ratio === 0) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = 'These documents have no PRJCODE field — the project code is written into the identity band at the top of every document header instead.';
      } else if (s.docx && ratio < 0.5) {
        warn.hidden = false;
        $('codeWarnTxt').textContent = 'Only ' + s.withCode + ' of ' + (s.total || s.docx) + ' documents carry the project code — it should be all of them. Check the archive before delivery.';
      } else {
        warn.hidden = true;
      }
    }
        var tags = $('leftTags');
    tags.innerHTML = '';
    var shown = res.topLeft.filter(function (t) {
      return t[0].indexOf('(free text)') < 0 && t[0].indexOf('(no label)') < 0;
    }).slice(0, 8);
    shown.forEach(function (t) {
      var d = document.createElement('span');
      d.className = 'tag';
      d.appendChild(document.createTextNode(t[0]));
      var b = document.createElement('b');
      b.textContent = t[1];
      d.appendChild(b);
      tags.appendChild(d);
    });
    $('leftTags').closest('.ll').hidden = !shown.length;
    show('done');
    setProgress(100, '', '');
    if (s && s.pdfAvailable === false && s.pdfOnlyFlag) {
      toast('Package ready, but the stamped PDFs are missing — read the warning above before downloading.', true);
    } else if (s && (s.pdfFail > 0 || s.pdfMissing > 0)) {
      toast('Generation finished, but ' + (s.pdfFail + s.pdfMissing) + ' document(s) came out without a PDF stamp — check the details before downloading.', true);
    } else {
      toast('Generation finished — your file is ready to download.');
    }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  $('btnDownload').onclick = function () {
    var r = state.result;
    if (!r || !r.zipBytes || !r.zipBytes.length) {
      toast(window.SF_ARCHIVE_ERROR ? archiveWhy(window.__SF_LANG || 'ar') : (window.__SF_LANG === 'en'
        ? 'Nothing is ready to download yet — press "Start filling" first.'
        : 'مفيش ملف جاهز للتنزيل — اضغط «ابدأ التعبئة» الأول.'));
      return;
    }
    var blob = new Blob([r.zipBytes], { type: 'application/zip' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = asciiName(r.safeCode, 'safety-file') + '.zip';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
    toast('Downloading ' + r.safeCode + '.zip — unzip it to see the document folder.');
  };

  var PV_LABEL = {};
  function pvInit() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    var keys = [];
    docs.forEach(function (d) {
      (d.getAttribute('data-k') || '').split(' ').forEach(function (k) { if (k && keys.indexOf(k) < 0) keys.push(k); });
    });
    keys.sort(function (a, b) { return (PV_LABEL[a] || a).localeCompare(PV_LABEL[b] || b); });
    var sel = $('pvField');
    var keep = sel.value;
    sel.innerHTML = '<option value="">All documents</option>' + keys.map(function (k) {
      return '<option value="' + k + '">' + (PV_LABEL[k] || k) + '</option>';
    }).join('');
    if (keep && keys.indexOf(keep) >= 0) sel.value = keep;
    pvRun();
  }
  function pvRun() {
    var doc = null;
    try { doc = $('previewFrame').contentDocument; } catch (e) { doc = null; }
    if (!doc) return;
    var k = $('pvField').value, q = ($('pvQ').value || '').trim().toLowerCase(), n = 0;
    var docs = [].slice.call(doc.querySelectorAll('.doc'));
    docs.forEach(function (d) {
      var ok = !k || (' ' + (d.getAttribute('data-k') || '') + ' ').indexOf(' ' + k + ' ') > -1;
      if (ok && q) ok = (d.textContent || '').toLowerCase().indexOf(q) > -1;
      d.classList.toggle('hide', !ok);
      if (ok) n++;
    });
    $('pvCount').textContent = n + ' / ' + docs.length;
  }
  $('pvField').onchange = pvRun;
  $('pvQ').oninput = pvRun;
  $('btnPreview').onclick = function () {
    if (!state.result) return;
    PV_LABEL = {};
    Object.keys(FIELD_META).forEach(function (k) { PV_LABEL[FIELD_META[k].ek] = FIELD_META[k].label; });
    $('overlay').hidden = false;
    $('previewFrame').onload = function () { setTimeout(pvInit, 120); };
    $('previewFrame').srcdoc = state.result.previewHtml;
  };
  $('overlayClose').onclick = function () { $('overlay').hidden = true; $('previewFrame').srcdoc = ''; };
  $('overlay').addEventListener('click', function (e) { if (e.target === $('overlay')) $('overlayClose').click(); });
  document.addEventListener('keydown', function (e) { var _o = $('overlay'), _c = $('overlayClose'); if (e.key === 'Escape' && _o && _c && !_o.hidden) _c.click(); });

  $('btnAgain').onclick = function () {
    show('form');
    state.result = null;
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  };

  if ($('btnSaveCard')) $('btnSaveCard').onclick = function () {
    var blob = new Blob([JSON.stringify(cardData(), null, 1)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var nm = (readFields().company || 'card').replace(/[\\/:*?"<>|]/g, '-');
    a.href = url; a.download = 'safety-file-card-' + asciiName(nm, 'card') + '.json';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 3000);
    toast('Card saved — load it any time from the same button.');
  };
  if ($('btnLoadCard')) $('btnLoadCard').onclick = function () { $('cardInput').click(); };
  if ($('cardInput')) $('cardInput').addEventListener('change', function (ev) {
    var f = (ev.target.files || [])[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () { try { loadCard(JSON.parse(String(rd.result))); } catch (e) { toast('That file is not valid JSON.'); } };
    rd.readAsText(f);
    ev.target.value = '';
  });

  /* ---------- الإقلاع ---------- */
  function boot() {
    if (window.__sfBooted) return;   // متتنفذش مرتين (نفس حارس البلوك العربي)
    window.__sfBooted = true;
    try {
      var t0 = Date.now();
      var _rawB64 = ($('archiveB64') && $('archiveB64').textContent || '').replace(/\s+/g, '');
      if (!_rawB64) {
        /* الأرشيف لسه ما وصلش: نعرض الهيكل وليستة الإصدارات من docs.json فورًا،
           ونطلب الأرشيف في الخلفية، وأول ما يوصل نعيد الإقلاع مرة واحدة. */
        try { window.__sfBooted = false; } catch (e0) {}
        try {
          if (typeof __SF_MOUNT_ONE === 'function') __SF_MOUNT_ONE(__SF_MOD || 'safety', window.__SF_LANG || 'ar');
          var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
            return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
          });
          if (_en.length) setEditions(_en);
        } catch (e1) {}
        try { if (typeof window.__sfEnsureArchive === 'function') window.__sfEnsureArchive(); } catch (e2) {}
        return;
      }
      var bytes = b64ToBytes(_rawB64);
      state.bytes = bytes;
      var names = SFEngine.zipNames(bytes);
      try { window.SF_ARCHIVE_NAMES = names; } catch (e) {}
      state.archive = [];
      setEditions(names);
      SF_EDITIONS.merge(state, setEditions, names).then(function (rows) {
        if (rows.length && state.edition && state.added && state.added[state.edition]) { /* إصدار محفوظ مختار */ }
      });
      buildCard();
      initGeo();
      initScope();
      initFilters();
      loadScope();
      initScope();
      applyType('project');
      paintAll(false);
      try { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); } catch (e) {}
      applyFilter();
      if (restoreDraft()) toast('Restored the last details you entered on this device.');
      enableWhenReady();
      if (names.length && !state.editions.length) toast('No edition inside the archive — the file may be incomplete.');
      console.log('archive ready in', Date.now() - t0, 'ms ·', names.length, 'files');
      try { performance.mark('sf-ready'); performance.measure('sf-ready', 'navigationStart', 'sf-ready'); } catch (e) {}
    } catch (err) {
      window.SF_ARCHIVE_ERROR = { code: 'corrupt', detail: (err && err.message) || String(err) };
      archiveDev();
      var _b2 = document.querySelector('#boot');
      if (_b2) { var _m2 = _b2.querySelector('.bootmsg, p, div'); if (_m2) _m2.textContent = archiveWhy('en'); }
      toast(archiveWhy('en'));
      console.error(err);
    }
    var b = $('boot');
    if (b) {
      b.classList.add('gone');
      setTimeout(function () { if (b && b.parentNode) b.parentNode.removeChild(b); }, 600);
    }
  }
  /* عرض فوري: ليستة الإصدارات من فهرس docs.json (٦٥ كيلو) — مش من الأرشيف (١٫٩ ميجا) */
  try {
    if (!state.editions || !state.editions.length) {
      var _en = (typeof DOCS !== 'undefined' && DOCS ? DOCS : []).map(function (d) {
        return 'EG/' + (d.f || '') + '/' + (d.t || d.c) + '.pdf';
      });
      if (_en.length) setEditions(_en);
    }
  } catch (e) {}
  if (typeof window.__sfWhenArchiveReady === 'function') {
    boot();                                               /* أول رسم فورًا: الهيكل + ليستة الإصدارات من docs.json */
    window.__sfWhenArchiveReady(boot);                    /* ولما الأرشيف يوصل، إقلاع كامل مرة واحدة */
    setTimeout(function () { try { window.__sfEnsureArchive(); } catch (e) {} }, 300);
  }
  else if (document.readyState === 'complete') setTimeout(boot, 40);
  else window.addEventListener('load', function () { setTimeout(boot, 40); });
})();
  }
};
(function () {
  'use strict';
  var T = {
    ar: {
      brandN: 'مكسب المشروع', brandS: 'حساب احتياج المشروع', offline: 'يعمل أوفلاين — بدون إنترنت',
      h1a: 'كم عمالة ومعدات وكام يوم،', h1b: 'وأقل سعر يحقق الهامش',
      heroP: 'اختار النشاط من مكتبة الأداة، اكتب الكمية ومعدل الإنتاج، واليوميات اللي أنت عارفها. البرنامج يحسب يوم-صنايعي ويوم-معدة والمدة والتكلفة وأقل سعر للهامش اللي تحدده.',
      cardTitle: 'بيانات النشاط', fActivity: 'النشاط', fQty: 'الكمية', fProd: 'معدل الإنتاج (وحدة/يوم)',
      fProdHint: 'من واقع موقعك أو خبرتك — مفيش رقم جوه البرنامج.',
      fFixed: 'تكاليف ثابتة يومية', fFixedHint: 'إشراف، مكاتب موقع، أي تكلفة يومية.',
      fMarkup: 'نسبة الإضافة على التكلفة %', fMarkupHint: 'السعر = التكلفة + النسبة دي من التكلفة.',
      fMargin: 'الهامش من سعر البيع %', fMarginHint: 'السعر = التكلفة ÷ (١ − النسبة دي).',
      fBasis: 'بتحسب بأنهي؟', basisMarkup: 'إضافة على التكلفة', basisMargin: 'هامش من سعر البيع',
      fBasisHint: 'اكتب في أي خانة وهيختارها لوحده. النتيجة بتعرض النسبتين على أي حال.',
      opt: 'اختياري',
      crewTitle: 'الطاقم المطلوب', eqTitle: 'المعدات',
      thProf: 'المهنة', thNum: 'العدد', thRate: 'اليومية', thManDays: 'يوم-صنايعي', thCost: 'التكلفة',
      thEq: 'المعدة', thEqRate: 'الإيجار/يوم', thEqDays: 'يوم-معدة',
      export: 'نزّل الحساب (CSV)', reset: 'ابدأ من جديد',
      mini: 'كل رقم في النتيجة جاي من خانة كتبتها أنت — مفيش تقديرات جوه البرنامج.',
      resTitle: 'النتيجة', live: 'تتحدّث فورًا',
      rDur: 'المدة', rMan: 'إجمالي يوم-صنايعي', rEq: 'إجمالي يوم-معدة',
      rLab: 'تكلفة العمالة', rEqc: 'تكلفة المعدات', rFix: 'التكاليف الثابتة',
      missLead: 'ناقص عشان يطلع السعر:',
      missQty: 'الكمية ومعدل الإنتاج',
      missCrew: 'عدد وأجر صف واحد على الأقل من العمالة',
      missEq: 'عدد وأجر صف واحد على الأقل من المعدات',
      missRate: 'نسبة الإضافة أو الهامش',
      rCost: 'إجمالي التكلفة', rPrice: 'السعر المحسوب', rProfit: 'الربح',
      rProfitPrice: 'الربح % من سعر البيع', rProfitCost: 'الربح % من التكلفة',
      howTitle: 'إزاي بيحسب', how1: 'المدة = الكمية ÷ معدل الإنتاج.',
      how2: 'يوم-صنايعي = عدد المهنة × المدة، ولكل مهنة يوميتها.',
      how3: 'إضافة على التكلفة: السعر = التكلفة × (١ + النسبة).',
      how4: 'هامش من سعر البيع: السعر = التكلفة ÷ (١ − النسبة).',
      how5: 'الربح % من السعر = الربح ÷ السعر · الربح % من التكلفة = الربح ÷ التكلفة.',
      day: 'يوم', noEq: 'النشاط ده مش محتاج معدات في المكتبة.', pick: '— اختار نشاط —',
      src: 'المصدر: أداة احتياج المشروع Rev04 — ١٣٠ نشاط · ١١٧ مهنة · الطواقم والمعدات من الأرشيف.',
      csvName: 'حساب-المشروع',
      matTitle: 'الخامات', matItem: 'الخامة', matQty: 'الكمية لكل وحدة', matWaste: 'الفقد %', matCost: 'التكلفة',
      matAdd: 'أضف خامة من قاعدة الأسعار', matHint: 'السعر من قاعدة الأسعار بتاريخه. البند غير المتسعّر بيظهر «محتاج سعر» ومش بيتحسب صفر.',
      matNone: 'مفيش خامات في الحساب — البند بيتحسب عمالة ومعدات بس.', matNeed: 'محتاج سعر',
      scenTitle: 'سيناريوهات السعر', scenOp: 'نوع العملية', scenMargin: 'الهامش %', scenPrice: 'السعر', scenProfit: 'الربح',
      scenHint: 'الهوامش من سياسة الأسعار المقفولة — مش أرقام مكتوبة في البرنامج.', scenNeed: 'السعر لسه مش جاهز — كمّل الطاقم والمعدات والأجر.',
      polMissing: 'نسب السياسة (إداريات/تجهيز موقع/مخاطرة) مش موثّقة في قاعدة الأسعار — السعر مش نهائي.',
      rMat: 'الخامات'
    },
    en: {
      matTitle: 'Materials', matItem: 'Material', matQty: 'Qty per unit', matWaste: 'Waste %', matCost: 'Cost',
      matAdd: 'Add a material from the price base', matHint: 'The price comes from the dated price base. An item with no documented price shows “needs a price” and is never counted as zero.',
      matNone: 'No materials in this calculation — labour and equipment only.', matNeed: 'Needs a price',
      scenTitle: 'Price scenarios', scenOp: 'Operation type', scenMargin: 'Margin %', scenPrice: 'Price', scenProfit: 'Profit',
      scenHint: 'Margins come from the locked price policy — not numbers written into the program.', scenNeed: 'Price is not ready yet — complete the crew, equipment and rates.',
      polMissing: 'Policy percentages (overheads / site setup / risk) are not documented in the price base — the price is not final.',
      rMat: 'Materials',
      fOpType: 'Operation type', rDirect: 'Direct cost', rOh: 'Overheads', rSite: 'Site setup', rRisk: 'Risk',
      opTypeMsg: 'Defaults to the activity — change it if the project differs.',
      brandN: 'Maksab Project', brandS: 'Project requirement calculator', offline: 'Works offline — no internet',
      h1a: 'How much labour, equipment and time,', h1b: 'and the lowest price that holds your margin',
      heroP: 'Pick the activity from the tool library, enter the quantity and productivity, and the day rates you know. The program works out man-days, equipment-days, duration, cost and the lowest price for the margin you set.',
      cardTitle: 'Activity details', fActivity: 'Activity', fQty: 'Quantity', fProd: 'Productivity (unit/day)',
      fProdHint: 'From your site or your experience — no built-in figure.',
      fFixed: 'Fixed daily costs', fFixedHint: 'Supervision, site offices, any daily cost.',
      fMarkup: 'Mark-up on cost %', fMarkupHint: 'Price = cost + this percentage of cost.',
      fMargin: 'Margin on selling price %', fMarginHint: 'Price = cost ÷ (1 − this percentage).',
      fBasis: 'Which one are you calculating with?', basisMarkup: 'Mark-up on cost', basisMargin: 'Margin on price',
      fBasisHint: 'Type in either field and it is selected. The result shows both percentages anyway.',
      opt: 'optional',
      crewTitle: 'Crew required', eqTitle: 'Equipment',
      thProf: 'Profession', thNum: 'Count', thRate: 'Day rate', thManDays: 'Man-days', thCost: 'Cost',
      thEq: 'Equipment', thEqRate: 'Rent/day', thEqDays: 'Equip-days',
      export: 'Download the calculation (CSV)', reset: 'Start again',
      mini: 'Every number in the result comes from a field you typed — nothing is estimated inside the program.',
      resTitle: 'Result', live: 'updates instantly',
      rDur: 'Duration', rMan: 'Total man-days', rEq: 'Total equipment-days',
      rLab: 'Labour cost', rEqc: 'Equipment cost', rFix: 'Fixed costs',
      missLead: 'Still needed before a price:',
      missQty: 'quantity and productivity',
      missCrew: 'count and rate for at least one labour row',
      missEq: 'count and rate for at least one equipment row',
      missRate: 'mark-up or margin percentage',
      rCost: 'Total cost', rPrice: 'Calculated price', rProfit: 'Profit',
      rProfitPrice: 'Profit % of selling price', rProfitCost: 'Profit % of cost',
      howTitle: 'How it calculates', how1: 'Duration = quantity ÷ productivity.',
      how2: 'Man-days = count × duration, at that trade\'s day rate.',
      how3: 'Mark-up on cost: price = cost × (1 + rate).',
      how4: 'Margin on price: price = cost ÷ (1 − rate).',
      how5: 'Profit % of price = profit ÷ price · profit % of cost = profit ÷ cost.',
      day: 'days', noEq: 'This activity needs no equipment in the library.', pick: '— pick an activity —',
      src: 'Source: Project Requirement Tool Rev04 — 130 activities · 117 professions · crews and equipment from the archive.',
      csvName: 'project-calculation'
    }
  };

  var LANG = 'ar';
  var DATA = null;
  var ACT = null;
  var BASIS = 'markup';
  var PROFS = 0;

  function $(id) { return document.getElementById(id); }
  function fmt(n) {
    if (n === null || n === undefined || isNaN(n)) return '—';
    var s = (Math.round(n * 100) / 100).toString();
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }
  function num(el) {
    var v = parseFloat(String(el && el.value || '').replace(/,/g, ''));
    return isNaN(v) ? 0 : v;
  }

  function applyLang(lang) {
    LANG = lang === 'en' ? 'en' : 'ar';
    var d = T[LANG];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    var b = $('calcLangBtn');
    if (b) { b.textContent = LANG === 'ar' ? 'EN' : 'AR'; b.title = LANG === 'ar' ? 'Switch to English' : 'Switch to Arabic';
      b.setAttribute('aria-label', LANG === 'ar' ? 'Switch to English' : 'Switch to Arabic'); }
    if ($('opTypeMsg')) $('opTypeMsg').textContent = d.opTypeMsg || '';
    if ($('calcSrc')) $('calcSrc').textContent = d.src;
    if ($('calcSource')) $('calcSource').textContent = 'Rev04 · ' + DATA.activities.length + (LANG === 'ar' ? ' نشاط' : ' activities') + ' · ' + PROFS + (LANG === 'ar' ? ' مهنة' : ' trades');
    if (ACT) { $('qtyUnit').textContent = window.SF_UNIT ? window.SF_UNIT(ACT.unit) : (ACT.unit || '—');
      var _crewTxt = ACT.crewText || '';
      if (window.SF_EN && window.SF_EN() && ACT.crew && ACT.crew.length) _crewTxt = ACT.crew.map(function (c) { return c.en || ''; }).filter(Boolean).join(', ');
      $('actDoc').textContent = (ACT.doc || '') + (_crewTxt ? ' · ' + _crewTxt : ''); }
    render();
  }

  function fillActivities() {
    var sel = $('c_activity');
    sel.innerHTML = '';
    var opt = document.createElement('option');
    opt.value = '';
    opt.textContent = T[LANG].pick;
    sel.appendChild(opt);
    var groups = {};
    var _enPick = (LANG === 'en');
    DATA.activities.forEach(function (a) {
      var g = a.field || '—';
      if (!groups[g]) {
        var og = document.createElement('optgroup');
        og.label = _enPick ? (FIELD_EN[g] || g.replace(/^\d+\s*·\s*/, '')) : g;
        groups[g] = og;
        sel.appendChild(og);
      }
      var o = document.createElement('option');
      o.value = a.code;
      o.textContent = a.code + ' · ' + (_enPick ? (a.en || '') : a.ar);
      groups[g].appendChild(o);
    });
  }

  function buildRows() {
    if (!ACT) return;
    var tb = $('crewTable').querySelector('tbody');
    tb.innerHTML = '';
    ACT.crew.forEach(function (c) {
      var tr = document.createElement('tr');
      var pid = (window.SF_PRICES && window.SF_PRICES.labourId) ? window.SF_PRICES.labourId(c.code) : null;
      if (pid) tr.setAttribute('data-pid', pid);
      var ovr = pid && window.SF_PRICES ? window.SF_PRICES.overrides()[pid] : null;
      var _en2 = !!(window.SF_EN && window.SF_EN());
      tr.innerHTML = '<td class="nm">' + (_en2 ? (c.en || c.ar) : c.ar) + '<div class="u">' + c.code + (!_en2 && c.en ? ' · ' + c.en : '') + '</div></td>' +
        '<td><input type="number" min="0" step="1" data-k="num" placeholder="—"></td>' +
        '<td><input type="number" min="0" step="any" data-k="rate" placeholder="—"' + (ovr ? ' value="' + ovr + '"' : '') + '><div class="bm" data-bm></div></td>' +
        '<td class="num md">—</td><td class="num cost">—</td>';
      tb.appendChild(tr);
    });
    $('crewCount').textContent = ACT.crew.length + (LANG === 'ar' ? ' مهنة' : ' trades');
    annotateBenchmarks();
    Array.prototype.forEach.call($('crewTable').querySelectorAll('tbody tr'), function (tr) {
      var inp = tr.querySelector('[data-k=rate]'); if (!inp) return;
      inp.addEventListener('input', function () {
        var pid = tr.getAttribute('data-pid'); if (!pid || !window.SF_PRICES) return;
        var e = window.SF_PRICES.effective('EG', pid); if (!e) return;
        var v = parseFloat(inp.value);
        if (e.open) window.SF_PRICES.setOverride(pid, isNaN(v) ? '' : v);
        var box = tr.querySelector('[data-bm]'); if (!box) return;
        if (isNaN(v) || !e.documented || !e.benchmark) { box.classList.remove('warn'); return; }
        var pct = (v - e.benchmark) / e.benchmark * 100;
        var lim = (window.SF_PRICES.policy() && window.SF_PRICES.policy().deviation_alert_pct) || 25;
        if (Math.abs(pct) >= lim) {
          box.classList.add('warn');
          box.innerHTML = 'تنبيه: سعرك ' + fmt(Math.round(pct)) + '٪ ' + (pct > 0 ? 'أعلى' : 'أقل') +
            ' من الاسترشادي (' + fmt(e.benchmark) + ' ' + (e.currency || '') + ') — الحد المسموح ' + lim + '٪';
        } else { box.classList.remove('warn'); annotateBenchmarks(); }
      });
    });

    var eb = $('eqTable').querySelector('tbody');
    eb.innerHTML = '';
    if (!ACT.equipment.length) {
      var tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="5" class="empty">' + T[LANG].noEq + '</td>';
      eb.appendChild(tr);
      $('eqHead').style.display = '';
    } else {
      ACT.equipment.forEach(function (e) {
        var tr = document.createElement('tr');
        tr.innerHTML = '<td class="nm">' + ((window.SF_EN && window.SF_EN() && e.en) ? e.en : e.ar) + '<div class="u">' + e.code + '</div></td>' +
          '<td><input type="number" min="0" step="1" data-k="num" placeholder="—"></td>' +
          '<td><input type="number" min="0" step="any" data-k="rate" placeholder="—"></td>' +
          '<td class="num ed">—</td><td class="num cost">—</td>';
        eb.appendChild(tr);
      });
    }
    $('eqCount').textContent = ACT.equipment.length ? ACT.equipment.length + (LANG === 'ar' ? ' معدة' : ' items') : '';
    $('qtyUnit').textContent = window.SF_UNIT ? window.SF_UNIT(ACT.unit) : (ACT.unit || '—');
    var _ct = ACT.crewText || '';
    if (window.SF_EN && window.SF_EN() && ACT.crew && ACT.crew.length) _ct = ACT.crew.map(function (c) { return c.en || ''; }).filter(Boolean).join(', ');
    $('actDoc').textContent = (ACT.doc || '') + (_ct ? ' · ' + _ct : '');
    if ($('actField')) { var _f = ACT.field || ''; if (window.SF_EN && window.SF_EN()) _f = FIELD_EN[_f] || _f.replace(/^\d+\s*·\s*/, ''); $('actField').textContent = _f; $('actField').style.display = _f ? '' : 'none'; }
  }

  var OP_TYPE = null, OP_DEFAULT = null;
  /* سعر اليومية: سعر المستخدم، ولو فاضي يمشي على الاسترشادي من القاعدة */
  function rateOf(tr) {
    var inp = tr.querySelector('[data-k=rate]');
    var v = inp ? num(inp) : 0;
    if (v > 0) return v;
    var pid = tr.getAttribute('data-pid');
    if (pid && window.SF_PRICES) {
      var e = window.SF_PRICES.effective('EG', pid);
      if (e && e.value) return e.value;
    }
    return 0;
  }
  /* سطر الاسترشادي تحت خانة اليومية */
  function annotateBenchmarks() {
    if (!window.SF_PRICES || !$('crewTable')) return;
    window.SF_PRICES.loadCountry('EG').then(function () {
      Array.prototype.forEach.call($('crewTable').querySelectorAll('tbody tr'), function (tr) {
        var pid = tr.getAttribute('data-pid'); if (!pid) return;
        var e = window.SF_PRICES.effective('EG', pid); if (!e) return;
        var box = tr.querySelector('[data-bm]'); if (!box) return;
        var cur = e.currency || 'EGP';
        var txt;
        var ENb = LANG === 'en';
        if (!e.documented) {
          txt = '<span class="und">' + (ENb ? 'Undocumented' : 'غير موثّق') + '</span>' +
            ((ENb ? (e.note_en || '') : (e.note_ar || '')) ? ' — ' + (ENb ? (e.note_en || '') : e.note_ar) : '');
        } else {
          txt = (ENb ? 'Indicative ' : 'استرشادي ') + fmt(e.benchmark) + ' ' + cur;
          if (e.market && e.market.min != null) {
            var rel = e.market.relation === 'below_official' ? (ENb ? 'below official' : 'أقل من الرسمي')
              : (e.market.relation === 'above_official' ? (ENb ? 'above official' : 'أعلى من الرسمي') : (ENb ? 'inside the range' : 'داخل النطاق'));
            txt += (ENb ? ' · market ' : ' · السوق ') + fmt(e.market.min) + '–' + fmt(e.market.max) + ' (' + rel + ')';
          }
          if (e.computed) txt += ENb ? ' · computed' : ' · محسوب';
          if ((e.flags || []).indexOf('low_confidence') >= 0) txt += ENb ? ' · low confidence' : ' · ثقة ضعيفة';
          if ((e.flags || []).indexOf('verify_with_contractor') >= 0) txt += ENb ? ' · check with a contractor' : ' · راجع مع مقاول';
          if (e.price_date) txt += ' · ' + e.price_date;
        }
        box.innerHTML = txt;
        var _note = ENb ? (e.note_en || '') : (e.note_ar || '');
        var _src = '';
        if (e.sources && e.sources[0]) {
          var _nm = ENb ? (e.sources[0].name_en || '') : (e.sources[0].name || '');
          var _u = e.sources[0].url || '';
          _src = ((ENb ? 'Source: ' : 'المصدر: ') + [_nm, _u].filter(Boolean).join(' — ')).replace(/\s+$/, '');
        }
        box.title = [_note, _src].filter(Boolean).join('\n');
      });
    }).catch(function (e) { console.warn('prices', e); });
  }
  function policyNums() {
    var p = (window.SF_PRICES && window.SF_PRICES.policy && window.SF_PRICES.policy()) || {};
    return {
      oh: (p.overhead_pct != null ? p.overhead_pct : null),
      site: (p.site_setup_pct != null ? p.site_setup_pct : null),
      risk: (p.risk_pct != null ? p.risk_pct : null),
      margins: p.margin_pct_by_operation || {},
      dev: p.deviation_alert_pct != null ? p.deviation_alert_pct : null,
      version: p.version || null, updated: p.updated || null
    };
  }
  function initOpType() {
    var sel = $('c_optype');
    if (!sel || !window.SF_PRICES) return;
    window.SF_PRICES.loadCountry('EG').then(function () {
      var names = { construction: 'إنشاءات', finishing: 'تشطيبات', maintenance: 'صيانة', supply_only: 'توريد فقط' };
      if (LANG === 'en') names = { construction: 'Construction', finishing: 'Finishing', maintenance: 'Maintenance', supply_only: 'Supply only' };
      var types = Object.keys(names);
      sel.innerHTML = types.map(function (k) { return '<option value="' + k + '">' + names[k] + '</option>'; }).join('');
      OP_DEFAULT = (ACT && ACT.op_type) || 'construction';
      OP_TYPE = OP_TYPE || OP_DEFAULT;
      sel.value = OP_TYPE;
      sel.onchange = function () { OP_TYPE = sel.value; render(); };
      render();
    });
  }
  /* ---------- الخامات: بنود من قاعدة الأسعار + كمية لكل وحدة + فقد ---------- */
  var MATDB = null;
  function matItems() {
    if (!MATDB || !window.SF_PRICING) return [];
    return window.SF_PRICING.itemList(MATDB);
  }
  function matPriceOf(id) {
    if (!MATDB || !window.SF_PRICING) return null;
    var it = window.SF_PRICING.itemById(MATDB, id);
    if (!it) return null;
    var p = window.SF_PRICING.priceOf(it);
    return (p && typeof p.value === 'number') ? p : { value: null, as_of: (p && p.as_of) || null, currency: it.currency || 'EGP' };
  }
  function matRows() {
    var tb = $('matTable') && $('matTable').querySelector('tbody');
    if (!tb) return [];
    return Array.prototype.map.call(tb.querySelectorAll('tr'), function (tr) {
      var sel = tr.querySelector('[data-mk=item]');
      var id = sel ? sel.value : '';
      var qty = num(tr.querySelector('[data-mk=qty]'));
      var waste = num(tr.querySelector('[data-mk=waste]'));
      var pr = id ? matPriceOf(id) : null;
      var unit = pr ? pr.value : null;
      var cost = (unit != null && qty > 0) ? unit * qty * (1 + waste / 100) : null;
      return { id: id, qty: qty, waste: waste, unit: unit, as_of: pr ? pr.as_of : null, cost: cost, ok: cost != null };
    });
  }
  function matAdd() {
    var tb = $('matTable') && $('matTable').querySelector('tbody');
    if (!tb) return;
    var items = matItems();
    var tr = document.createElement('tr');
    var opts = '<option value="">' + (LANG === 'ar' ? '— اختار خامة —' : '— pick a material —') + '</option>' +
      items.map(function (it) {
        var nm = (LANG === 'en' && it.name_en) ? it.name_en : (it.name_ar || it.id);
        var und = (it.benchmark && typeof it.benchmark.value === 'number') ? '' : (LANG === 'ar' ? ' (محتاج سعر)' : ' (needs a price)');
        return '<option value="' + it.id + '">' + nm + und + '</option>';
      }).join('');
    tr.innerHTML = '<td class="nm"><select data-mk="item">' + opts + '</select></td>' +
      '<td><input type="number" min="0" step="any" data-mk="qty" placeholder="—"></td>' +
      '<td><input type="number" min="0" step="any" data-mk="waste" placeholder="—"></td>' +
      '<td class="num cost">—</td>';
    tb.appendChild(tr);
    tr.querySelectorAll('select,input').forEach(function (el) { el.addEventListener('input', render); el.addEventListener('change', render); });
    render();
  }
  function matRender(r) {
    var tb = $('matTable') && $('matTable').querySelector('tbody');
    if (!tb) return;
    Array.prototype.forEach.call(tb.querySelectorAll('tr'), function (tr, i) {
      var row = r.materials[i] || {};
      var cell = tr.querySelector('.cost');
      if (cell) cell.textContent = (row.cost != null) ? fmt(row.cost) : (row.id ? (LANG === 'ar' ? 'محتاج سعر' : 'needs a price') : '—');
    });
    if ($('matCount')) $('matCount').textContent = r.materials.length ? (r.materials.length + (LANG === 'ar' ? ' بند' : ' items')) : '';
    if ($('matNote')) $('matNote').textContent = r.materials.length ? T[LANG].matHint : T[LANG].matNone;
  }
  function matInit() {
    if ($('matAdd') && !$('matAdd').__sfBound) {
      $('matAdd').__sfBound = 1;
      $('matAdd').onclick = matAdd;
    }
    if (!MATDB && window.SF_PRICES) {
      window.SF_PRICES.loadCountry('EG').then(function (db) { MATDB = db; }).catch(function () {});
    }
  }
  function compute() {
    if (!ACT) return null;
    var qty = num($('c_qty')), prod = num($('c_prod'));
    var fixed = num($('c_fixed'));
    var markup = num($('c_markup')), margin = num($('c_margin'));
    var rate = BASIS === 'margin' ? margin : markup;
    var rateFilled = markup > 0 || margin > 0;   // مفيش هامش مدخل = مفيش سعر
    var days = (qty > 0 && prod > 0) ? qty / prod : 0;

    var labour = 0, manDays = 0, eqCost = 0, eqDays = 0;
    $('crewTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var n = num(tr.querySelector('[data-k=num]')), r = rateOf(tr);
      var md = days * n;
      var cost = md * r;
      tr.querySelector('.md').textContent = days && n ? fmt(md) : '—';
      tr.querySelector('.cost').textContent = cost ? fmt(cost) : '—';
      manDays += md; labour += cost;
    });
    $('eqTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var inp = tr.querySelector('[data-k=num]');
      if (!inp) return;
      var n = num(inp), r = num(tr.querySelector('[data-k=rate]'));
      var ed = days * n;
      var cost = ed * r;
      tr.querySelector('.ed').textContent = days && n ? fmt(ed) : '—';
      tr.querySelector('.cost').textContent = cost ? fmt(cost) : '—';
      eqDays += ed; eqCost += cost;
    });

    var crewRows = $('crewTable').querySelectorAll('tbody tr');
    var crewOk = false, eqOk = false, wageRows = 0;
    crewRows.forEach(function (tr) {
      var inp = tr.querySelector('[data-k=num]');
      var rt = tr.querySelector('[data-k=rate]');
      if (inp && rt && num(inp) > 0 && rateOf(tr) > 0) { crewOk = true; wageRows++; }
    });
    $('eqTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var inp = tr.querySelector('[data-k=num]');
      var rt = tr.querySelector('[data-k=rate]');
      if (inp && rt && num(inp) > 0 && num(rt) > 0) eqOk = true;
    });
    // المعدات اختيارية: صف فاضي = تكلفة 0، مش مانع لظهور السعر
    eqOk = true;
    var fixedCost = fixed * days;
    /* الخامات: سعر القاعدة × الكمية لكل وحدة × كمية النشاط × (١+الفقد). غير المتسعّر مايدخلش كصفر. */
    var materials = matRows(), matCost = 0, matPending = 0;
    materials.forEach(function (m) {
      if (m.ok && qty > 0) { matCost += m.cost * qty; } else if (m.id) { matPending += 1; }
    });
    var direct = labour + eqCost + fixedCost + matCost;
    var pol = policyNums();
    var polMissing = (pol.oh == null || pol.site == null || pol.risk == null);
    var oh = direct * (pol.oh || 0) / 100, siteC = direct * (pol.site || 0) / 100, riskC = direct * (pol.risk || 0) / 100;
    var total = direct + oh + siteC + riskC;
    var effRate = rate;
    if (!rateFilled) {
      var m = pol.margins[OP_TYPE || (ACT && ACT.op_type) || 'construction'];
      if (m != null) { effRate = m; rateFilled = true; }
    }
    var price;
    if (BASIS === 'margin') {
      price = (effRate > 0 && effRate < 100) ? total / (1 - effRate / 100) : total;
    } else {
      price = total * (1 + effRate / 100);
    }
    var profit = price - total;
    var pctPrice = price > 0 ? profit / price * 100 : 0;
    var pctCost = total > 0 ? profit / total * 100 : 0;
    return { rateFilled: rateFilled, crewOk: crewOk, eqOk: eqOk, wageRows: wageRows, qty: qty, prod: prod, days: days, manDays: manDays, eqDays: eqDays,
             labour: labour, eqCost: eqCost, fixed: fixedCost, matCost: matCost, matPending: matPending, materials: materials, direct: direct, oh: oh, site: siteC, risk: riskC,
             total: total, price: price, profit: profit, basis: BASIS, rate: effRate, pctPrice: pctPrice, pctCost: pctCost,
             polMissing: polMissing, pol: pol };
  }

  /* سيناريوهات السعر: لكل نوع عملية في السياسة — الهامش المقفول والسعر الناتج */
  function scenRender(r) {
    var tb = $('scenTable') && $('scenTable').querySelector('tbody');
    if (!tb) return;
    var marg = (r && r.pol && r.pol.margins) || {};
    var keys = Object.keys(marg);
    var opNames = { construction: LANG === 'ar' ? 'إنشاءات' : 'Construction', finishing: LANG === 'ar' ? 'تشطيبات' : 'Finishing',
                    maintenance: LANG === 'ar' ? 'صيانة' : 'Maintenance', supply_only: LANG === 'ar' ? 'توريد فقط' : 'Supply only' };
    if (!keys.length) {
      tb.innerHTML = '<tr><td colspan="4">' + (LANG === 'ar' ? 'السياسة مش فيها هوامش لكل نوع عملية — مفيش سيناريوهات.' : 'The policy has no margins per operation type — no scenarios.') + '</td></tr>';
      return;
    }
    var cost = (r && r.total) || 0;
    var cur = OP_TYPE || (ACT && ACT.op_type) || 'construction';
    var basis = BASIS;
    tb.innerHTML = keys.map(function (k) {
      var m = marg[k];
      var price = null;
      if (cost > 0) price = (basis === 'margin') ? (m < 100 ? cost / (1 - m / 100) : null) : cost * (1 + m / 100);
      var profit = (price != null) ? price - cost : null;
      var isCur = (k === cur);
      var formula = (basis === 'margin') ? ('cost / (1 - ' + m + '/100)') : ('cost * (1 + ' + m + '/100)');
      return '<tr' + (isCur ? ' class="cur"' : '') + ' title="' + (LANG === 'ar' ? 'السعر = ' : 'Price = ') + formula + ' · cost = ' + fmt(cost) + '">' +
        '<td>' + (opNames[k] || k) + (isCur ? ' ●' : '') + '</td>' +
        '<td class="num">' + m + '%</td>' +
        '<td class="num">' + (price != null ? fmt(price) : '—') + '</td>' +
        '<td class="num">' + (profit != null ? fmt(profit) : '—') + '</td></tr>';
    }).join('');
    if ($('scenNote')) $('scenNote').textContent = (cost > 0) ? T[LANG].scenHint : T[LANG].scenNeed;
  }
  /* كل رقم في النتيجة: الصيغة بتاعته على العنصر نفسه (title) */
  function formulaTitles(r) {
    if (!r) return;
    var set = function (id, txt) { var el = $(id); if (el) el.title = txt; };
    var ar = LANG === 'ar';
    set('r_days', ar ? 'المدة = الكمية ÷ معدل الإنتاج = ' + fmt(r.qty) + ' ÷ ' + fmt(r.prod) : 'Duration = qty ÷ productivity = ' + fmt(r.qty) + ' ÷ ' + fmt(r.prod));
    set('r_man', ar ? 'مجموع (عدد المهنة × المدة) لكل مهنة' : 'Sum of (trade count × duration) for every trade');
    set('r_lab', ar ? 'تكلفة العمالة = مجموع (يوم-صنايعي × اليومية)' : 'Labour cost = sum of (man-days × day rate)');
    set('r_eqc', ar ? 'تكلفة المعدات = مجموع (يوم-معدة × إيجار اليوم)' : 'Equipment cost = sum of (equipment-days × day rate)');
    set('r_mat', ar ? 'الخامات = سعر القاعدة × الكمية لكل وحدة × كمية النشاط × (١ + الفقد)' : 'Materials = base price × qty per unit × activity qty × (1 + waste)');
    set('r_direct', ar ? 'التكلفة المباشرة = عمالة + معدات + خامات + تكاليف ثابتة' : 'Direct cost = labour + equipment + materials + fixed');
    set('r_oh', ar ? 'إداريات = التكلفة المباشرة × نسبة السياسة' : 'Overheads = direct cost × policy %');
    set('r_site', ar ? 'تجهيز الموقع = التكلفة المباشرة × نسبة السياسة' : 'Site setup = direct cost × policy %');
    set('r_risk', ar ? 'مخاطرة = التكلفة المباشرة × نسبة السياسة' : 'Risk = direct cost × policy %');
    set('r_cost', ar ? 'الإجمالي = التكلفة المباشرة + إداريات + تجهيز موقع + مخاطرة' : 'Total = direct + overheads + site setup + risk');
    set('r_price', ar ? (r.basis === 'margin' ? 'السعر = الإجمالي ÷ (١ − الهامش)' : 'السعر = الإجمالي × (١ + النسبة)') : (r.basis === 'margin' ? 'Price = total ÷ (1 − margin)' : 'Price = total × (1 + markup)'));
    set('r_profit', ar ? 'الربح = السعر − الإجمالي' : 'Profit = price − total');
  }
  function render() {
    var r = compute();
    if (!r) {
      ['r_days','r_man','r_eq','r_lab','r_eqc','r_fix','r_direct','r_oh','r_site','r_risk','r_cost','r_price','r_profit','r_profit_pct_price','r_profit_pct_cost'].forEach(function (id) {
        if ($(id)) $(id).textContent = '—';
      });
      return;
    }
    var ready = r.qty > 0 && r.prod > 0;
    var priced = ready && r.crewOk && r.eqOk && r.rateFilled;
    var miss = [];
    if (!ready) miss.push(T[LANG].missQty);
    if (!r.crewOk) miss.push(T[LANG].missCrew);
    if (!r.eqOk) miss.push(T[LANG].missEq);
    if (!r.rateFilled) miss.push(T[LANG].missRate);
    if (r.polMissing) miss.push(T[LANG].polMissing);
    var mEl = $('calcMissing');
    if (mEl) {
      if (miss.length) { mEl.style.display = ''; mEl.textContent = T[LANG].missLead + ' ' + miss.join(' · '); }
      else { mEl.style.display = 'none'; mEl.textContent = ''; }
    }
    $('r_days').textContent = ready ? fmt(r.days) + ' ' + T[LANG].day : '—';
    $('r_man').textContent = r.crewOk ? fmt(r.manDays) : '—';
    $('r_lab').textContent = r.crewOk ? fmt(r.labour) : '—';
    $('r_eq').textContent = r.eqOk ? fmt(r.eqDays) : '—';
    $('r_eqc').textContent = r.eqOk ? fmt(r.eqCost) : '—';
    formulaTitles(r);
    scenRender(r);
    if ($('r_mat')) $('r_mat').textContent = (r.materials && r.materials.length) ? (fmt(r.matCost) + (r.matPending ? ' + ' + r.matPending + (LANG === 'ar' ? ' محتاج سعر' : ' needs a price') : '')) : '—';
    matRender(r);
    $('r_fix').textContent = ready ? fmt(r.fixed) : '—';
    if ($('r_direct')) $('r_direct').textContent = ready ? fmt(r.direct) : '—';
    if ($('r_oh')) $('r_oh').textContent = ready ? fmt(r.oh) : '—';
    if ($('r_site')) $('r_site').textContent = ready ? fmt(r.site) : '—';
    if ($('r_risk')) $('r_risk').textContent = ready ? fmt(r.risk) : '—';
    $('r_cost').textContent = priced ? fmt(r.total) : '—';
    $('r_price').textContent = priced ? fmt(r.price) : '—';
    $('r_profit').textContent = priced ? fmt(r.profit) : '—';
    $('r_profit_pct_price').textContent = priced ? fmt(r.pctPrice) + '%' : '—';
    $('r_profit_pct_cost').textContent = priced ? fmt(r.pctCost) + '%' : '—';
  }

  function exportCsv() {
    var r = compute();
    if (!r) return;
    var d = T[LANG];
    var lines = [];
    lines.push([d.brandN, ACT.code + ' · ' + ACT.ar].join(';'));
    lines.push([d.fQty, r.qty, ACT.unit].join(';'));
    lines.push([d.fProd, r.prod].join(';'));
    lines.push([d.rDur, Math.round(r.days * 100) / 100].join(';'));
    lines.push('');
    lines.push([d.thProf, d.thNum, d.thRate, d.thManDays, d.thCost].join(';'));
    $('crewTable').querySelectorAll('tbody tr').forEach(function (tr) {
      var cells = tr.querySelectorAll('td');
      var n = tr.querySelector('[data-k=num]').value, rate = tr.querySelector('[data-k=rate]').value;
      lines.push([cells[0].childNodes[0].textContent.trim(), n, rate, cells[3].textContent, cells[4].textContent].join(';'));
    });
    if (ACT.equipment.length) {
      lines.push('');
      lines.push([d.thEq, d.thNum, d.thEqRate, d.thEqDays, d.thCost].join(';'));
      $('eqTable').querySelectorAll('tbody tr').forEach(function (tr) {
        var inp = tr.querySelector('[data-k=num]');
        if (!inp) return;
        var cells = tr.querySelectorAll('td');
        lines.push([cells[0].childNodes[0].textContent.trim(), inp.value, tr.querySelector('[data-k=rate]').value, cells[3].textContent, cells[4].textContent].join(';'));
      });
    }
    /* الخامات في الملف المصدَّر — نفس اللي على الشاشة بالحرف */
    if (r.materials && r.materials.length) {
      lines.push('');
      lines.push([d.matItem, d.matQty, d.matWaste, d.matCost].join(';'));
      var mrows = document.querySelectorAll('#matTable tbody tr');
      r.materials.forEach(function (m, i) {
        var nm = m.id;
        try {
          var sel = mrows[i] && mrows[i].querySelector('[data-mk=item]');
          if (sel && sel.selectedIndex >= 0) nm = sel.options[sel.selectedIndex].textContent.replace(/\s*\((محتاج سعر|needs a price)\)\s*$/, '');
        } catch (e) {}
        lines.push([nm, m.qty, m.waste, (m.cost != null ? (Math.round(m.cost * 100) / 100) : d.matNeed)].join(';'));
      });
    }
    lines.push('');
    var r2 = function (v) { return Math.round((Number(v) || 0) * 100) / 100; };
    lines.push([d.rLab, r2(r.labour)].join(';'));
    lines.push([d.rEqc, r2(r.eqCost)].join(';'));
    if (r.materials && r.materials.length) lines.push([d.rMat, r2(r.matCost)].join(';'));
    lines.push([d.rFix, r2(r.fixed)].join(';'));
    lines.push([d.rCost, r2(r.total)].join(';'));
    lines.push([d.rPrice, r2(r.price)].join(';'));
    lines.push([d.rProfit, r2(r.profit)].join(';'));
    lines.push([d.rProfitPrice, Math.round(r.pctPrice * 100) / 100].join(';'));
    lines.push([d.rProfitCost, Math.round(r.pctCost * 100) / 100].join(';'));
    lines.push([d.fBasis, BASIS === 'margin' ? d.basisMargin : d.basisMarkup].join(';'));
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    var an = window.__sfAsciiName || function (v, f) { return f || 'file'; };
    a.download = an(d.csvName, 'project-needs') + '-' + an(ACT.code, 'activity') + '.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 3000);
  }

  function reset() {
    $('c_qty').value = ''; $('c_prod').value = ''; $('c_fixed').value = ''; $('c_markup').value = ''; $('c_margin').value = '';
    document.querySelectorAll('.tbl input').forEach(function (i) { i.value = ''; });
    render();
  }

  /* ================= لوحة أسعار الخامات (قاعدة الأسعار) ================= */
  var CAT_AR = { steel:'حديد', cement:'أسمنت', aggregate:'ركام', masonry:'طوب وبلوك', concrete:'خرسانة',
                 paint:'دهانات', pipes:'مواسير', electrical:'كهرباء', fuel:'وقود', labour:'عمالة' };
  var UNIT_AR = { tonne:'طن', cubic_metre:'م³', thousand_pieces:'ألف قطعة', kg:'كجم', gallon_3_75l:'جالون 3.75ل',
                  linear_metre:'متر طولي', roll_100m:'لفة 100م', litre:'لتر', day:'يومية' };
  var CAT_EN = { steel:'Steel', cement:'Cement', aggregate:'Aggregate', masonry:'Bricks and blocks', concrete:'Concrete',
                 paint:'Paint', pipes:'Pipes', electrical:'Electrical', fuel:'Fuel', labour:'Labour' };
  function fmtD(d) { return d ? d : '—'; }
  function renderMaterials() {
    if (!window.SF_PRICES) return;
    window.SF_PRICES.loadCountry('EG').then(function () {
      var c = window.SF_PRICES.cache().EG; if (!c) return;
      var host = document.getElementById('matPanel');
      if (!host) {
        var wrap = document.querySelector('.calc-wrap') || document.body;
        host = document.createElement('div');
        host.id = 'matPanel';
        host.className = 'rail-card light matpanel';
        wrap.appendChild(host);
      }
      /* عربي وإنجليزي: العناوين والفئات بالإنجليزي، وأسماء البنود والمصادر عربي زي ما هي
         لأنها بتغذّي حساب السعر — ترجمتها بتفتح باب مصطلح غلط */
      var _en = !!(window.SF_EN && window.SF_EN());
      var T = function (ar, en) { return _en ? en : ar; };
      var cats = {};
      Object.keys(c.items).forEach(function (id) { var it = c.items[id]; (cats[it.category] = cats[it.category] || []).push(id); });
      var pol = window.SF_PRICES.policy() || {};
      var mode = window.SF_PRICES.projectBasis();
      var html = '<div class="rail-head"><div class="t"><i></i> ' + T('أسعار الخامات والعمالة (قاعدة ', 'Material and labour prices (base ') + '<bdi dir="ltr">' +
        (c.release ? c.release.version : '') + '</bdi>)</div><div class="h">' + T('استرشادي — القاعدة مش بديل عن عرض سعر', 'Indicative — the base is not a substitute for a quotation') + '</div></div>';
      if (_en) html += '<div class="matnote" style="background:#FBF6EA;color:#41556b;border-radius:10px;padding:10px 12px;margin:10px 0 0;font-size:11.5px;line-height:1.5;font-weight:600">Prices are for the Egyptian market. Item names and source notes are kept in Arabic so the price calculation stays unchanged.</div>';
      var lic = (window.SF_LICENSE && window.SF_LICENSE.load()) || null;
      var licTier = window.SF_LICENSE ? window.SF_LICENSE.tier() : 'free';
      html += '<div class="licbar">' + T('الترخيص: ', 'Licence: ') + '<b>' + (licTier === 'premium' ? T('مميز', 'Premium') + (lic && lic.name ? ' — ' + lic.name : '') + (lic && lic.exp ? ' · ' + T('ينتهي ', 'expires ') + lic.exp : '') : T('مجاني', 'Free')) +
        '</b><span id="licBox"></span> <button type="button" id="licBtn">' + (licTier === 'premium' ? T('تغيير الكود', 'Change code') : T('أدخل كود الترخيص', 'Enter licence code')) + '</button></div>';
      html += '<div class="basissw">' + T('سعر الحساب: ', 'Price basis: ') +
        '<button type="button" data-basis="market" class="' + (mode === 'market' ? 'on' : '') + '">' + T('متوسط السوق', 'Market average') + '</button>' +
        '<button type="button" data-basis="official" class="' + (mode === 'official' ? 'on' : '') + '">' + T('النشرة الرسمية', 'Official bulletin') + '</button>' +
        '<span class="bhint">' + T('الاتنين معروضين بتاريخهم — التبديل بيتحفظ للمشروع', 'Both are shown with their dates — the choice is saved with the project') + '</span></div>';
      html += '<div class="matnote">' + T('الفئات المفتوحة: ', 'Open categories: ') + (pol.open_categories || []).map(function (x) { return _en ? (CAT_EN[x] || x) : x; }).join(' · ') +
        T(' — تقدر تعدّلها بمصدر وتاريخ. الفئات المقفولة منشورات رسمية.', ' — you can edit them with a source and date. Locked categories are official bulletins.') + '</div>';
      var _licensed = !!(window.SF_LICENSE && window.SF_LICENSE.has('prices'));
      Object.keys(cats).forEach(function (cat) {
        html += '<div class="matgrp">' + ((_en ? CAT_EN[cat] : CAT_AR[cat]) || cat) + '</div>';
        var _hasLocked = !_licensed && cats[cat].some(function (id) {
          var _e = window.SF_PRICES.effective('EG', id);
          return _e && _e.premium;
        });
        if (_hasLocked) {
          html += '<div class="locked catnote">🔒 ' + T('فئة منشورة رسميًا — التعديل مقفول. عدّل هامشك بدل السعر. (الاشتراك المميز بيفتح تعديل أسعار الخامات بكود ترخيص)',
            'Officially published category — prices are locked. Adjust your margin instead of the price. (The premium licence unlocks editing the material prices.)') + '</div>';
        }
        cats[cat].forEach(function (id) {
          var e = window.SF_PRICES.effective('EG', id);
          if (!e) return;
          var priceCell;
          if (e.derived) {
            priceCell = '<b class="der">مشتق</b> <span class="f">' + (e.derived.formula_ar || '') + '</span>';
            priceCell += '<div class="comp">' + (e.derived.components || []).map(function (x) {
              return (x ? x.name_ar + ': ' + (x.value != null ? fmt(x.value) : 'غير موثّق') : '—');
            }).join(' · ') + '</div>';
            if (e.derived.ratio == null) {
              priceCell += '<div class="warnline">نسبة الحديد كجم/م³ مطلوبة — القيمة «—» لحد ما تتحدد</div>' +
                '<div class="ratio"><input type="number" min="0" step="any" data-ratio="' + id + '" placeholder="كجم/م³"><button data-setratio="' + id + '">احسب</button></div>';
            } else {
              priceCell += '<div class="calc">' + fmt(e.derived.ratio) + ' كجم/م³ → <b>' + fmt(e.derived_value || 0) + '</b> ' + (e.currency || '') + '</div>';
            }
          } else if (e.manual) {
            priceCell = '<b>' + fmt(e.manual.value) + '</b> ' + (e.currency || '') +
              ' <span class="man">مُدخل يدويًا — ' + e.manual.source_name + ' — ' + e.manual.price_date + '</span>';
            if (e.documented_value != null && e.documented_value !== e.manual.value) {
              priceCell += '<div class="comp">موثّق في القاعدة: ' + fmt(e.documented_value) + ' ' + (e.currency || '') + ' — الاثنان معروضان</div>';
            }
          } else if (!e.documented) {
            priceCell = '<b class="und">غير موثّق</b> <span class="f">' + (e.note_ar || '') + '</span>';
          } else {
            var cur = e.currency || '';
            priceCell = '<b class="calc">' + fmt(e.value) + ' ' + cur + '</b> <span class="tagc">سعر الحساب</span>';
            priceCell += '<div class="both"><span class="off">النشرة: ' + fmt(e.official_value) + ' ' + cur + (e.price_date ? ' · ' + e.price_date : '') + '</span>';
            if (e.market_avg != null) {
              priceCell += ' <span class="mk">السوق: ' + fmt(e.market.min) + '–' + fmt(e.market.max) +
                ' (متوسط ' + fmt(e.market_avg) + ')' + (e.market.date ? ' · ' + e.market.date : '') + '</span>';
            }
            priceCell += '</div>';
            if (e.gap_pct != null && Math.abs(e.gap_pct) >= 10) {
              priceCell += '<div class="gapw">النشرة الرسمية ' + (e.gap_pct > 0 ? 'أعلى' : 'أقل') + ' ' +
                fmt(Math.abs(Math.round(e.gap_pct))) + '٪ من السوق — راجع قبل التسعير</div>';
            }
            if (e.computed) priceCell += ' <span class="tagc">محسوب</span>';
            if ((e.flags || []).indexOf('low_confidence') >= 0) priceCell += ' <span class="tagw">ثقة ضعيفة</span>';
            if ((e.flags || []).indexOf('verify_with_contractor') >= 0) priceCell += ' <span class="tagw">راجع مع مقاول</span>';
            if (e.market_avg != null) {
              priceCell += '<div class="basisrow"><button type="button" data-item-basis="' + id + '" data-to="' +
                (e.basis_used === 'market' ? 'official' : 'market') + '">استخدم ' +
                (e.basis_used === 'market' ? 'النشرة الرسمية' : 'متوسط السوق') + ' للبند ده</button></div>';
            }
          }
          var edit = '';
          if (e.open) {
            edit = '<div class="manrow"><input type="number" step="any" data-mval="' + id + '" placeholder="قيمتك">' +
              '<input type="text" data-msrc="' + id + '" placeholder="المصدر (مطلوب)">' +
              '<input type="date" data-mdate="' + id + '" title="تاريخ السعر (مطلوب)">' +
              '<button data-msave="' + id + '">حفظ</button></div>';
          } else if (e.premium) {
            /* الشرح بيتكتب مرة تحت عنوان الفئة — هنا علامة صغيرة بس */
            edit = '<div class="locked"><span class="lk" title="' + T('فئة منشورة رسميًا — السعر مقفول', 'Officially published category — price locked') + '">🔒</span></div>';
            if (_licensed) {
              edit += '<div class="manrow"><input type="number" step="any" data-mval="' + id + '" placeholder="قيمتك">' +
                '<input type="text" data-msrc="' + id + '" placeholder="المصدر (مطلوب)">' +
                '<input type="date" data-mdate="' + id + '" title="تاريخ السعر (مطلوب)">' +
                '<button data-msave="' + id + '">حفظ</button></div>';
            }
          }
          /* الصف كله عربي (اسم البند + المصدر) — بنعزله RTL عشان في الواجهة الإنجليزية
             الأرقام والعملة ما تتقلبش حوالين النص العربي */
          html += '<div class="matrow" dir="rtl"><div class="mn">' + e.name_ar + ' <span class="u">' + (UNIT_AR[e.unit] || e.unit) + '</span></div>' +
            '<div class="mp">' + priceCell + edit + '</div></div>';
        });
      });
      host.innerHTML = html;
      // handlers
      var lb = document.getElementById('licBtn');
      if (lb) lb.onclick = function () {
        var box = document.getElementById('licBox');
        box.innerHTML = '<input id="licIn" type="text" placeholder="الصق كود الترخيص" dir="ltr" style="min-width:260px">' +
          '<button type="button" id="licGo">تحقق</button>';
        document.getElementById('licGo').onclick = function () {
          var _li = document.getElementById('licIn');
          var code = _li ? _li.value : '';
          window.SF_LICENSE.verify(code).then(function (r) {
            if (!r.ok) { alert(r.reason); return; }
            window.SF_LICENSE.save(code, r.payload);
            renderMaterials();
          });
        };
      };
      host.querySelectorAll('[data-basis]').forEach(function (b) {
        b.onclick = function () { window.SF_PRICES.setProjectBasis(b.getAttribute('data-basis')); renderMaterials(); };
      });
      host.querySelectorAll('[data-item-basis]').forEach(function (b) {
        b.onclick = function () { window.SF_PRICES.setItemBasis(b.getAttribute('data-item-basis'), b.getAttribute('data-to')); renderMaterials(); };
      });
      host.querySelectorAll('[data-msave]').forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-msave');
          var v = host.querySelector('[data-mval="' + id + '"]').value;
          var sname = host.querySelector('[data-msrc="' + id + '"]').value;
          var dt = host.querySelector('[data-mdate="' + id + '"]').value;
          var r = window.SF_PRICES.setManual(id, { value: v, source_name: sname, price_date: dt });
          if (r.rejected) alert(r.reason); else renderMaterials();
        };
      });
      host.querySelectorAll('[data-setratio]').forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-setratio');
          var kg = host.querySelector('[data-ratio="' + id + '"]').value;
          window.SF_PRICES.setRatio(id, kg);
          renderMaterials();
        };
      });
    }).catch(function (e) { console.warn('materials', e); });
  }
  window.__SF_CALC = function (lang) {
    var rawCalc = (document.getElementById('calcData') || {}).textContent || '';
    if (!rawCalc || rawCalc.trim().length < 2) return;   // النسخة الأونلاين: البيانات لسه مقفولة
    try { DATA = JSON.parse(rawCalc); } catch (e) { console.warn('calcData', e); return; }
    var seen = {};
    DATA.activities.forEach(function (a) { (a.crew || []).forEach(function (c) { seen[c.code] = 1; }); });
    PROFS = (DATA.professions && Object.keys(DATA.professions).length) || Object.keys(seen).length;
    var sel = $('c_activity');
    LANG = lang === 'en' ? 'en' : 'ar';
    fillActivities();
    matInit();
    sel.onchange = function () {
      ACT = DATA.activities.filter(function (a) { return a.code === sel.value; })[0] || null;
      buildRows();
      render();
    };
    document.querySelectorAll('#c_qty,#c_prod,#c_fixed,#c_markup,#c_margin').forEach(function (i) {
      i.addEventListener('input', render);
    });
    function setBasis(b) {
      BASIS = b;
      document.querySelectorAll('#c_basis button').forEach(function (x) {
        x.classList.toggle('on', x.getAttribute('data-basis') === b);
      });
      render();
    }
    document.querySelectorAll('#c_basis button').forEach(function (x) {
      x.onclick = function () { setBasis(x.getAttribute('data-basis')); };
    });
    $('c_markup').addEventListener('input', function () { if ($('c_markup').value !== '') setBasis('markup'); });
    $('c_margin').addEventListener('input', function () { if ($('c_margin').value !== '') setBasis('margin'); });
    setBasis('markup');
    document.querySelectorAll('.tbl').forEach(function (t) {
      t.addEventListener('input', render);
    });
    $('c_export').onclick = exportCsv;
    $('c_reset').onclick = reset;
    $('calcLangBtn').onclick = function () {
      var next = LANG === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('sf-lang', next); } catch (e) {}
      location.reload();
    };
    initOpType();
    renderMaterials();
    var first = DATA.activities[0];
    if (first) {
      sel.value = first.code;
      ACT = first;
      buildRows();
    }
    applyLang(LANG);
  };
})();
/* المخرجات اللي البرنامج بيولّدها غير المستندات — أي إضافة هنا بتظهر في العدّاد تلقائيًا */
var SF_GEN_ARTIFACTS = ['preview.html', 'result.txt', 'report.json'];
var __SF_MOD = 'safety', __SF_LANG = 'ar';
function __SF_MOUNT_ONE(mod, lang) {
  __SF_MOD = mod; __SF_LANG = lang;
  var id = (mod === 'calc') ? 'tpl-calc' : (mod === 'project' ? ('tpl-project-' + lang) : ('tpl-' + mod + '-' + lang));
  var tpl = document.getElementById(id)
    || document.getElementById('tpl-' + mod + '-ar')     // قوالب محايدة اللغة (التفتيش/المقارنة/السؤال)
    || document.getElementById('tpl-' + mod)
    || document.getElementById('tpl-safety-ar');
  /* الشاشة بتتبني مرة واحدة وتتخزن؛ الرجوع ليها بيلزقها تاني بدل ما يهدمها ويعيد بناءها.
     السبب: innerHTML + init من جديد كان بياخد 327 مللي في تاب إدارة المشروع. */
  var _root = document.getElementById('sfroot');
  var _key = mod + ':' + lang;
  window.__SF_VIEWS = window.__SF_VIEWS || {};
  var _nodes = window.__SF_VIEWS[_key];
  var _reuse = !!(_nodes && _nodes.length) && window.SF_NO_CACHE !== true;
  if (!_reuse) {
    /* أول زيارة: نبني زي الأول بالظبط، وبعدين نحتفظ بالعُقد نفسها — من غير حاوية زيادة
       (الحاوية الزيادة كانت بتكسر قواعد #sfroot > … وتخلي الشاشة أعرض من الشاشة) */
    _root.innerHTML = tpl.innerHTML;
    window.__SF_VIEWS[_key] = Array.prototype.slice.call(_root.childNodes);
  } else {
    while (_root.firstChild) _root.removeChild(_root.firstChild);
    for (var _i = 0; _i < _nodes.length; _i++) _root.appendChild(_nodes[_i]);
  }
  var __reusedView = _reuse;
  if (mod === 'project' || mod === 'calc' || mod === 'inspect' || mod === 'ask' || mod === 'compare' || mod === 'expiry') {
    var b0 = document.getElementById('boot');
    if (b0) { b0.classList.add('gone'); setTimeout(function () { if (b0 && b0.parentNode) b0.parentNode.removeChild(b0); }, 500); }
  }
  document.documentElement.lang = lang;
  // شريط المعاينة عنصر واحد مشترك — نصوصه بتتغير مع اللغة
  (function () {
    var t = document.getElementById('ovTitle'), c = document.getElementById('overlayClose');
    var f = document.getElementById('pvField'), q = document.getElementById('pvQ');
    if (t) t.textContent = (lang === 'en') ? 'Preview the index and documents' : 'معاينة الفهرس والمستندات';
    if (c) c.textContent = (lang === 'en') ? 'Close' : 'إغلاق';
    if (f) f.setAttribute('aria-label', (lang === 'en') ? 'Filter by field' : 'فلتر الحقل');
    if (q) q.placeholder = (lang === 'en') ? 'Search name or code' : 'بحث بالاسم أو الكود';
    var lb = document.getElementById('langBtn');
  if (lb) { lb.onclick = function () { __sfSetLang(lang === 'en' ? 'ar' : 'en'); };
    lb.title = (lang === 'en') ? 'Switch to Arabic' : 'التبديل للإنجليزية'; }
  /* زرار اللغة في الشريط العلوي — موجود في كل الشاشات، مش في شاشة ملف السلامة بس */
  var lbt = document.getElementById('langBtnTop');
  if (lbt) {
    lbt.textContent = (lang === 'en') ? 'ع' : 'EN';
    lbt.title = (lang === 'en') ? 'Switch to Arabic' : 'التبديل للإنجليزية';
    lbt.setAttribute('aria-label', (lang === 'en') ? 'Switch to Arabic' : 'Switch to English');
    lbt.onclick = function () { __sfSetLang(lang === 'en' ? 'ar' : 'en'); };
  }
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
      b.querySelectorAll('.ab-ar').forEach(function (s) { s.style.display = (lang === 'en') ? 'none' : ''; });
      b.querySelectorAll('.ab-en').forEach(function (s) { s.style.display = (lang === 'en') ? '' : 'none'; });
    });
  })();
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  var m = document.querySelector('meta[name="sf-title-' + lang + '"]');
  if (m) document.title = m.getAttribute('content');
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-mod') === mod);
  });
  document.querySelectorAll('header.topbar').forEach(function (h) {
    h.style.display = (mod === 'safety' || h.classList.contains('calc-top')) ? '' : 'none';
  });
  var pb = document.getElementById('sfPwaBar');
  if (pb) pb.style.display = (mod === 'safety') ? '' : 'none';
  try { localStorage.setItem('sf-mod', mod); } catch (e) {}
  window.__sfBooted = false;   // كل تركيب جديد لازم يقلع من جديد (التبديل بين التابين)
  if (window.SF_PWA_RELANG) { try { window.SF_PWA_RELANG(); } catch (e) {} }
  if (!__reusedView) {
    if (mod === 'calc') { window.__SF_CALC(lang); if (window.SF_PRICING_UI && SF_PRICING_UI.paint) SF_PRICING_UI.paint(); }
    else if (mod === 'project') { var PU = (lang === 'en' && window.__SF_PM_UI_EN) ? window.__SF_PM_UI_EN : window.__SF_PM_UI; if (PU) PU(lang); }
    else if (mod === 'inspect') { var IN = (lang === 'en' && window.SF_INSPECT_EN) ? window.SF_INSPECT_EN : window.SF_INSPECT; if (IN) IN.init(lang); }
    else if (mod === 'ask') { if (window.SF_ASK) window.SF_ASK.init(lang); }
    else if (mod === 'compare') { if (window.SF_DIFF) window.SF_DIFF.init(lang); }
    else if (mod === 'expiry') { if (window.SF_EXPIRY) window.SF_EXPIRY.init(lang); }
    else { __SF_UI[lang](); }
    if (mod === 'safety') setTimeout(function () { if (window.__sfProjectUI) window.__sfProjectUI(); }, 120);
    if (mod === 'safety') setTimeout(function () { if (window.__sfPaintPkgLabels) window.__sfPaintPkgLabels(); }, 260);
    if (mod === 'calc') {
      /* التاب بيبني فورم الحاسبة بعد شوية — نستنى لحد ما #c_margin يظهر بدل ميعاد ثابت */
      var _ct = 0;
      (function _calcGo() {
        if (document.getElementById('c_margin')) { if (window.__sfCalcIndicators) window.__sfCalcIndicators(); return; }
        if (++_ct < 20) setTimeout(_calcGo, 250);
      })();
    }
  } else {
    /* رجوع لشاشة موجودة: تحديث رخيص بس (أسعار/مؤشرات) — مفيش إعادة بناء */
    if (mod === 'calc') { if (window.SF_PRICING_UI && SF_PRICING_UI.paint) SF_PRICING_UI.paint(); if (window.__sfCalcIndicators) window.__sfCalcIndicators(); }
    if (mod === 'expiry' && window.SF_EXPIRY && SF_EXPIRY.refresh) SF_EXPIRY.refresh(lang);
    if (mod === 'safety') { try { if (window.__sfProjectUI) window.__sfProjectUI(); } catch (e) {} }
    if (mod === 'safety' && window.__sfPaintPkgLabels) try { window.__sfPaintPkgLabels(); } catch (e) {}
  }
}
/* مكتبة الـPDF: التحميل والفك مشتركين بين اللغتين — قبل كده مسار الإنجليزي مكانش
   بيبعت الـpdfs خالص، فالتصدير الإنجليزي كان بيطلع Word بس وصفر PDF في صمت. */
function __sfPdfsMap() {
  return fetch('data/pdfs.b64').then(function (r) {
    if (!r.ok) throw new Error('pdfs ' + r.status);
    return r.text();
  }).then(function (t) {
    var bin = atob(t.replace(/\s+/g, '')), u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return SFEngine.unzip(u8);
  }).then(function (list) {
    var m = new Map();
    list.forEach(function (e) { if (/\.pdf$/i.test(e.name)) m.set(e.name, e.data); });
    window.SF_PDF_UNAVAILABLE = false;
    return m;
  }).catch(function () { window.SF_PDF_UNAVAILABLE = true; return new Map(); });
}
var __SF_EN_OK = ['safety', 'calc', 'ask', 'compare', 'inspect', 'expiry', 'project'];
function __sfMount(mod, lang) {
  if (lang === 'en' && __SF_EN_OK.indexOf(mod) < 0) mod = 'safety';   // شاشة مش مترجمة بالكامل متتفتحش مكسورة
  __SF_MOUNT_ONE(mod, lang);
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
    var m = b.getAttribute('data-mod');
    b.style.display = (lang === 'en' && __SF_EN_OK.indexOf(m) < 0) ? 'none' : '';
  });
}
function __sfSetLang(lang) {
  try { localStorage.setItem('sf-lang', lang); } catch (e) {}
  location.reload();
}
window.__sfSetLang = __sfSetLang;
(function () {
  var lang = 'ar', mod = 'safety';
  try {
    lang = localStorage.getItem('sf-lang') || 'ar';
    mod = localStorage.getItem('sf-mod') || 'safety';
  } catch (e) {}
  if (lang !== 'en') lang = 'ar';
  if (['calc','project','inspect','ask','compare','expiry'].indexOf(mod) < 0) mod = 'safety';
  document.querySelectorAll('.ab-tabs button').forEach(function (b) {
    b.onclick = function () { __sfMount(b.getAttribute('data-mod'), __SF_LANG); };
  });
  __sfMount(mod, lang);
  /* رابط عميق: #doc=CODE&s=sN — يفتح المستند على البند */
  (function () {
    var h = String(location.hash || '');
    if (h.indexOf('doc=') < 0) return;
    var m = /doc=([^&]+)/.exec(h), sec = /s=([A-Za-z0-9]+)/.exec(h);
    if (!m) return;
    setTimeout(function () {
      __sfMount('inspect', lang);
      setTimeout(function () {
        if (window.SF_INSPECT && window.SF_INSPECT.openAt) window.SF_INSPECT.openAt(decodeURIComponent(m[1]), sec ? sec[1] : null);
      }, 240);
    }, 220);
  })();
})();


/* ---------- مؤشرات لونية في تاب الحاسبة (هامش · سعر مقابل السوق · انحراف التكلفة) ---------- */
function __sfCalcIndicators() {
  var host = document.getElementById('c_margin');
  if (!host || !window.SF_IND) return;
  var panel = document.getElementById('indPanel');
  if (!panel || !panel.isConnected) {
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'indPanel';
      panel.style.cssText = 'margin:10px 0;padding:10px 12px;border:1px solid #E3DAC8;border-radius:12px;background:#FBF8F1';
    }
    /* التاب بيتبني من جديد في كل دخول، فالمرساة ممكن ماتكونش موجودة — لازم مكان بديل مضمون */
    var anchor = document.querySelector('.res, #res, .results');
    var box = (anchor && anchor.parentNode) || document.getElementById('sfroot') || host.parentNode || document.body;
    if (box) {
      if (anchor && anchor.parentNode === box) box.insertBefore(panel, anchor);
      else box.appendChild(panel);
    }
  }
  function opType() {
    var sel = document.querySelector('[data-op], #c_op, select[name="op"]');
    if (!sel) return 'construction';
    var v = sel.value || '';
    if (['construction', 'finishing', 'maintenance', 'supply_only'].indexOf(v) >= 0) return v;
    var opt = sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
    var t = opt ? (opt.textContent || '') : '';
    if (/تشطيب/.test(t)) return 'finishing';
    if (/صيانة/.test(t)) return 'maintenance';
    if (/توريد/.test(t)) return 'supply_only';
    return 'construction';
  }
  function paint() {
    /* التاب ممكن يكون اتفكّ والـDOM اتغيّر — الحراسة هنا وفي المستمع وفي الـsetTimeout */
    var _el = document.getElementById('c_margin');
    if (!_el || !panel || !panel.isConnected) return;
    var m = parseFloat(_el.value);
    var op = opType();
    var marginRes = window.SF_IND.margin(isNaN(m) ? null : m, op);
    var devRes = { level: null, text: 'مفيش مقارنة', why: 'مفيش بند خامات محدد.' };
    try {
      var e = window.SF_PRICES && window.SF_PRICES.effective ? window.SF_PRICES.effective('EG', 'rebar_12mm') : null;
      if (e && e.market && e.market.min != null && e.market.max != null) {
        var avg = (e.market.min + e.market.max) / 2;
        var chosen = (e.chosen && e.chosen.value) || e.benchmark;
        devRes = window.SF_IND.priceDeviation(chosen, avg);
      }
    } catch (err) {}
    var costRes = window.SF_IND.costDeviation(null, null);
    /* المؤشرات بالعربي والإنجليزي: نفس الحدود ونفس الألوان، والنص بيتغيّر بس */
    var _enI = !!(window.SF_EN && window.SF_EN());
    var _chip = function (r) {
      if (!_enI) return window.SF_IND.chip(r);
      if (!r || !r.level) return '<span class="ind ind-none" title="' + ((r && r.why) || '') + '">—</span>';
      var icon = r.level === 'green' ? '●' : (r.level === 'amber' ? '▲' : '▼');
      var txt = r.level === 'green' ? 'Safe' : (r.level === 'amber' ? 'Near the limit' : 'Below the limit');
      return '<span class="ind ind-' + r.level + '" title="' + (r.why || '') + '"><b>' + icon + '</b> ' + txt + '</span>';
    };
    panel.innerHTML = '<div style="font-size:11px;color:#41556b;margin-bottom:6px;font-weight:600">' + (_enI ? 'Quick indicators' : 'مؤشرات سريعة') + '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<span style="font-size:10.5px;color:#64758A">' + (_enI ? 'Margin:' : 'الهامش:') + '</span>' + _chip(marginRes) +
      '<span style="font-size:10.5px;color:#64758A">' + (_enI ? 'Price vs market:' : 'السعر مقابل السوق:') + '</span>' + _chip(devRes) +
      '<span style="font-size:10.5px;color:#64758A">' + (_enI ? 'Cost variance:' : 'انحراف التكلفة:') + '</span>' + _chip(costRes) +
      '</div><div class="ind-legend">' + (_enI ? '● Safe · ▲ Near the limit · ▼ Below the limit or far · Limits derived from the price-base policy' : '● آمن · ▲ قريب من الحد · ▼ تحت الحد أو بعيد · الحدود مشتقة من سياسة قاعدة الأسعار') + '</div>';
  }
  document.getElementById('c_margin').addEventListener('input', paint);
  /* مستمع واحد على مستوى الصفحة: يتشال قبل ما نضيف واحد جديد، وبيشيل نفسه أول ما التاب يختفي.
     قبله كان بيتراكم مع كل دخول للتاب، ويفضل شغال بعد ما #c_margin يتشال. */
  if (window.__sfCalcChangeHandler) {
    document.removeEventListener('change', window.__sfCalcChangeHandler);
    window.__sfCalcChangeHandler = null;
  }
  var _onChange = function (e) {
    if (!document.getElementById('c_margin')) {
      document.removeEventListener('change', _onChange);
      if (window.__sfCalcChangeHandler === _onChange) window.__sfCalcChangeHandler = null;
      return;
    }
    if (e.target && e.target.matches && e.target.matches('[data-op],#c_op')) paint();
  };
  window.__sfCalcChangeHandler = _onChange;
  document.addEventListener('change', _onChange);
  setTimeout(function () { if (document.getElementById('c_margin')) paint(); }, 400);
}

/* ---------- الدفعة ١: ملف الشركة + درجة الجاهزية + حزمة المشروع ---------- */
function __sfProjectUI() {
  var $ = function (id) { return document.getElementById(id); };
  if (!$('btnPkg') && !$('btnCompany')) return;

  function requiredCodes() {
    try { return (window.__sfScopeApi && window.__sfScopeApi.requiredCodes()) || []; } catch (e) { return []; }
  }
  function rowsNow() {
    try { return (window.__sfScopeApi && window.__sfScopeApi.rows()) || null; } catch (e) { return null; }
  }
  function fmtN(n) { return (window.__sfScopeApi && window.__sfScopeApi.fmt) ? window.__sfScopeApi.fmt(n) : String(n); }
  function paintReady() {
    var box = $('readyBox'); if (!box) return;
    var req = requiredCodes();
    if (!window.SF_PROJ || !window.SF_PROJ.readiness) { box.hidden = true; return; }
    var r = window.SF_PROJ.readiness(req, rowsNow());
    box.hidden = false;
    /* النص بيتكتب في JS مش في القالب — فلازم يتبع اللغة، مش يفضل عربي في الواجهة الإنجليزية */
    var _en = !!(window.SF_EN && window.SF_EN());
    if (!r.total) { box.innerHTML = _en ? 'No document list for this activity — <b>readiness is not available</b>.'
                                        : 'مفيش قايمة مستندات للنشاط ده — <b>الجاهزية مش متاحة</b>.'; return; }
    var miss = r.known
      ? (r.missing.length
        ? '<div class="miss">' + (_en ? 'Missing ' : 'ناقص ') + fmtN(r.missing.length) + (_en ? ' document(s): ' : ' مستند: ') +
          r.missing.slice(0, 6).join(_en ? ', ' : '، ') + (r.missing.length > 6 ? ' …' : '') + '</div>'
        : '<div class="miss" style="background:#E4F2E7;color:#22683A">' + (_en ? 'Every required document is generated with its fields.' : 'كل المطلوب اتولد بخاناته.') + '</div>')
      : '';
    box.innerHTML = (_en ? 'Readiness: ' : 'درجة الجاهزية: ') + '<b>' + (r.known ? r.pct + '%' : '—') + '</b>' +
      '<div class="ready-bar"><i style="width:' + (r.known ? r.pct : 0) + '%"></i></div>' +
      '<div style="margin-top:6px">' + (r.known
        ? (_en ? (r.done + ' of ' + r.total + ' documents have fields · out of ' + (r.required || r.total) + ' required')
               : (r.done + ' من ' + r.total + ' مستند فيه خانات · من أصل ' + (r.required || r.total) + ' مستند مطلوب'))
        : (_en ? (r.total + ' documents required for your activity — counted after you enter the project details')
               : (r.total + ' مستندات مطلوبة لنشاطك — بتتحسب بعد إدخال بيانات المشروع'))) + '</div>' + miss;
  }
  // نسخة مصغّرة من الجاهزية جوه شاشة النتيجة (لأن فورم المشروع بيتخفي بعد التوليد)
  function paintReadyMini() {
    var host = document.getElementById('dash') || document.querySelector('.dash');
    if (!host) return;
    var mini = document.getElementById('readyMini');
    if (!mini) {
      mini = document.createElement('div');
      mini.id = 'readyMini';
      mini.style.cssText = 'margin:8px 0 0;font-size:11.5px;color:#28425C';
      host.parentNode.insertBefore(mini, host.nextSibling);
    }
    mini.innerHTML = document.getElementById('readyBox') ? document.getElementById('readyBox').innerHTML : '';
  }
  var _paint = paintReady;
  window.__sfPaintReady = function () { _paint(); paintReadyMini(); };
  /* على النسخة التجريبية: زرار بيصدّر العينة كلها، وسطر بيربط العينة بالمنتج الكامل */
  function paintPkgLabels() {
    var ac = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var n = ac ? Object.keys(ac).length : 0;
    var partial = !!(n && window.__sfLibSize && n < window.__sfLibSize);
    var en = (window.__SF_LANG === 'en');
    var btn = $('btnPkg');
    if (btn) btn.textContent = partial
      ? (en ? ('Export the trial set (' + n + ')') : ('صدّر النسخة التجريبية (' + n + ')'))
      : (en ? 'Export my project package (required only)' : 'صدّر حزمة مشروعي (المطلوبة بس)');
    var line = $('demoLine');
    if (line) {
      var _s = window.SF_ARCHIVE_STATS || {};
      var _d = _s.docs || 0, _f = _s.folders || 0;
      line.hidden = !partial;
      if (partial) line.textContent = en
        ? ('Trial copy: ' + n + ' documents, watermarked. The full program: ' + _d + ' documents across ' + _f + ' folders.')
        : ('النسخة التجريبية: ' + n + ' مستندًا بعلامة مائية. البرنامج الكامل: ' + _d + ' مستندًا في ' + _f + ' مجلدًا.');
    }
  }
  window.__sfPaintPkgLabels = paintPkgLabels;
  try { paintPkgLabels(); } catch (e) {}
  if ($('btnPkg')) $('btnPkg').onclick = function () {
    var req = requiredCodes();
    if (!req.length) { alert('مفيش قايمة مستندات للنشاط اللي مختاره.'); return; }
    /* تحقق قبل التصدير: حزمة ناقصة ماتتصدّرش */
    var g = (window.SF_INSPECT && window.SF_INSPECT.gate) ? window.SF_INSPECT.gate() : null;
    /* أرشيف جزئي (نسخة تجريبية): البوابة بتنبّه بس وماتمنعش — الزائر لازم يجرّب التصدير */
    var _ac2 = (window.__sfArchiveCodes ? window.__sfArchiveCodes() : null);
    var _partial = !!(_ac2 && window.__sfLibSize && Object.keys(_ac2).length < window.__sfLibSize);
    if (g && !g.ok && !_partial) {
      var miss = g.missing.length, un = g.unassessed.length;
      var sample = (g.missing.concat(g.unassessed)).slice(0, 8).join(' · ');
      var box = document.createElement('div');
      box.style.cssText = 'position:fixed;inset:0;z-index:140;background:rgba(6,15,26,.72);display:flex;align-items:center;justify-content:center;padding:16px';
      box.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:460px;width:100%;padding:18px;direction:rtl">' +
        '<h3 style="margin:0 0 8px;font-size:15px;color:#8E2F22">مش هينفع تصدّر حزمة ناقصة</h3>' +
        '<div style="font-size:11.5px;color:#41556b;line-height:1.9">' +
        'الحزمة فيها <b>' + miss + '</b> مستند متسجّل «ناقص» و<b>' + un + '</b> مستند لسه مااتفتش من ' + g.total + '. ' +
        'التصدير بيقف لحد ما كل مستند يكون «موجود» أو «مش مطلوب» بسبب مكتوب.<br><br>' +
        'أول النواقص: <span style="font-family:monospace;direction:ltr">' + sample + '</span></div>' +
        '<div style="display:flex;gap:8px;margin-top:14px">' +
        '<button type="button" id="gateGo" style="flex:1;height:40px;border:0;border-radius:10px;background:#0F2B45;color:#F3E8CE;font-family:inherit;font-weight:700;cursor:pointer">افتح وضع التفتيش</button>' +
        '<button type="button" id="gateNo" style="height:40px;padding:0 16px;border:1px solid #DCD3C0;border-radius:10px;background:#fff;font-family:inherit;cursor:pointer">إغلاق</button></div></div>';
      document.body.appendChild(box);
      box.querySelector('#gateNo').onclick = function () { box.remove(); };
      box.querySelector('#gateGo').onclick = function () { box.remove(); window.__sfMount('inspect', window.__SF_LANG || 'ar'); };
      return;
    }
    /* الديمو: الأرشيف اللي فيه كله بيتصدّر — الفلترة بالنشاط والحجم مالهاش معنى في نسخة عرض من ١٢ مستند */
    if (_partial && _ac2) req = Object.keys(_ac2);
    if (!confirm('هيتصدّر ' + req.length + ' مستند' + (_partial ? ' (كل مستندات النسخة التجريبية)' : ' بس (المطلوبة لنشاطك)') + '. تكمل؟')) return;
    window.SF_ONLY_CODES = req;
    var run = $('btnRun');
    if (!run) { window.SF_ONLY_CODES = null; return; }
    run.click();
    var t = setInterval(function () {
      if (!run.disabled) { clearInterval(t); window.SF_ONLY_CODES = null; paintReady(); }
    }, 900);
  };
  if ($('btnCompany') && window.SF_PROJ && window.SF_PROJ.company) $('btnCompany').onclick = function () {
    var c = window.SF_PROJ.company();
    var labels = { company: 'اسم الشركة', address: 'العنوان', ceo: 'المدير العام', safety_manager: 'مدير السلامة', safety_officer: 'مسؤول السلامة', project_manager: 'مدير المشروع', quality_manager: 'مدير الجودة', client: 'العميل الافتراضي', site: 'الموقع الافتراضي', insurance_no: 'رقم التأمين', permit_no: 'رقم التصريح' };
    var html = '<div id="coModal" style="position:fixed;inset:0;z-index:120;background:rgba(6,15,26,.72);display:flex;align-items:center;justify-content:center;padding:16px">' +
      '<div style="background:#fff;border-radius:16px;max-width:520px;width:100%;padding:18px;max-height:86vh;overflow:auto;direction:rtl">' +
      '<h3 style="margin:0 0 4px;font-size:15px;color:#0B3A5B">ملف الشركة</h3>' +
      '<p style="margin:0 0 12px;font-size:11.5px;color:#64758A">تُدخل مرة واحدة، وكل مشروع جديد بياخدها أوتوماتيك.</p>';
    window.SF_PROJ.COMPANY_KEYS.forEach(function (k) {
      html += '<label style="display:block;font-size:11.5px;margin-bottom:8px;color:#41556b">' + (labels[k] || k) +
        '<input data-co="' + k + '" value="' + String(c[k] || '').replace(/"/g, '&quot;') + '" style="width:100%;height:34px;border:1px solid #E3DAC8;border-radius:8px;padding:0 8px;font-family:inherit;font-size:12px;margin-top:3px"></label>';
    });
    html += '<div style="display:flex;gap:8px;margin-top:10px"><button type="button" id="coSave" style="flex:1;height:38px;border:0;border-radius:10px;background:#0F2B45;color:#F3E8CE;font-family:inherit;font-weight:700;cursor:pointer">احفظ</button>' +
      '<button type="button" id="coClose" style="height:38px;padding:0 14px;border:1px solid #E3DAC8;border-radius:10px;background:#fff;font-family:inherit;cursor:pointer">إلغاء</button></div></div></div>';
    var host = document.createElement('div'); host.innerHTML = html; document.body.appendChild(host);
    var close = function () { host.remove(); };
    host.querySelector('#coClose').onclick = close;
    host.querySelector('#coSave').onclick = function () {
      var obj = {};
      host.querySelectorAll('[data-co]').forEach(function (i) { obj[i.getAttribute('data-co')] = i.value; });
      var r = window.SF_PROJ.saveCompany(obj);
      // يطبّق على الفورم الحالي فورًا
      Object.keys(obj).forEach(function (k) {
        var el = (window.__sfScopeApi && window.__sfScopeApi.fieldEl(k)) || document.getElementById('f_' + k);
        if (el && !el.value) { el.value = obj[k]; el.dispatchEvent(new Event('input', { bubbles: true })); }
      });
      close();
      alert('اتحفظ ' + r.saved + ' خانة في ملف الشركة، وهتتعبّى أوتوماتيك في كل مشروع جديد.');
    };
  };
  // تعبئة أوتوماتيك من ملف الشركة لو الفورم فاضي
  var co = (window.SF_PROJ && window.SF_PROJ.company) ? window.SF_PROJ.company() : {};
  Object.keys(co).forEach(function (k) {
    if (k === 'saved_at') return;
    var el = (window.__sfScopeApi && window.__sfScopeApi.fieldEl(k)) || document.getElementById('f_' + k);
    if (el && !el.value && co[k]) el.value = co[k];
  });
  paintReady();
}
