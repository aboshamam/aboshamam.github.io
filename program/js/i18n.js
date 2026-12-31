/* طبقة اللغة: النص الإنجليزي للموديولات اللي بتتبني بالجافاسكربت.
   الشاشات المترجمة بالكامل: ملف السلامة (قالب إنجليزي) · مكسب المشروع · اسأل.
   أي شاشة مش مترجمة بالكامل بتختفي من التبويبات وهي على الإنجليزية. */
(function () {
  var root = typeof window !== 'undefined' ? window : this;
  root.SF_LANG = function () {
    try { return (localStorage.getItem('sf-lang') || 'ar') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  };
  root.SF_EN = function () { return root.SF_LANG() === 'en'; };
  /* نص من اختيار: بتاخد العربي والإنجليزي وبترجع حسب اللغة الحالية */
  root.SF_T2 = function (ar, en) { return root.SF_EN() ? en : ar; };
  var D = {
    'اكتب كلمة أو سؤال — مش أقل من كلمتين.': 'Type a word or a question — at least two words.',
    'فهرس البحث مش موجود على الجهاز ده.': 'The search index is not on this device.',
    'افتح المستند عند البند': 'Open the document at this section',
    'المقدمة': 'Introduction'
  };
  /* وحدات القياس: الوحدة جاية من المكتبة عربي — في الوضع الإنجليزي بتتعرض بالإنجليزي */
  var UNITS = { 'طن': 'ton', 'كجم': 'kg', 'م2': 'm²', 'م٢': 'm²', 'م3': 'm³', 'م٣': 'm³', 'متر': 'm',
    'متر طولي': 'lin. m', 'متر مسطح': 'm²', 'متر مكعب': 'm³', 'قطعة': 'piece', 'عدد': 'unit',
    'يوم': 'day', 'ساعة': 'hour', 'لتر': 'litre', 'لفة': 'roll', 'شكارة': 'bag', 'مقطوعية': 'lump sum' };
  /* وحدات قاعدة الأسعار مكتوبة بالإنجليزي (tonne · cubic_metre…) — في العربي بتتعرض عربي */
  var UNITS_AR = { tonne: 'طن', 'kg': 'كجم', cubic_metre: 'م³', linear_metre: 'متر طولي', litre: 'لتر',
    thousand_pieces: 'ألف قطعة', roll_100m: 'لفة ١٠٠ م', bag_50kg: 'شكارة ٥٠ كجم', gallon_3_75l: 'جالون ٣٫٧٥ لتر',
    gallon_us: 'جالون أمريكي', piece: 'قطعة', dmt: 'طن متري جاف', barrel: 'برميل', day: 'يوم' };
  root.SF_UNIT = function (u) {
    var k = String(u == null ? '' : u).trim();
    if (root.SF_EN()) return Object.prototype.hasOwnProperty.call(UNITS, k) ? UNITS[k] : k;
    return Object.prototype.hasOwnProperty.call(UNITS_AR, k) ? UNITS_AR[k] : k;
  };
  root.SF_T = function (ar) {
    if (!root.SF_EN()) return ar;
    return Object.prototype.hasOwnProperty.call(D, ar) ? D[ar] : ar;
  };
})();
