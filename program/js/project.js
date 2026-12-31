/* ملف الشركة الدائم + درجة الجاهزية + حزمة المشروع */
(function (root) {
  'use strict';
  var CK = 'sf-company-v1';
  // مفاتيح ملف الشركة = نفس مفاتيح خانات الفورم (ids: f_<key>)
  var COMPANY_KEYS = ['company', 'address', 'ceo', 'safety_manager', 'safety_officer', 'project_manager', 'quality_manager', 'client', 'site', 'insurance_no', 'permit_no'];

  function company() {
    try { return JSON.parse(root.localStorage.getItem(CK) || 'null') || {}; } catch (e) { return {}; }
  }
  function saveCompany(obj) {
    var cur = company(), n = 0;
    COMPANY_KEYS.forEach(function (k) {
      if (obj && obj[k] != null && String(obj[k]).trim() !== '') { cur[k] = String(obj[k]).trim(); n++; }
    });
    cur.saved_at = new Date().toISOString();
    try { root.localStorage.setItem(CK, JSON.stringify(cur)); } catch (e) {}
    return { saved: n, company: cur };
  }
  /* درجة الجاهزية: المطلوب من قايمة النشاط الحقيقية × اللي اتولد فعلًا */
  function readiness(reqCodes, resultRows) {
    if (!reqCodes || !reqCodes.length) return { known: false, pct: null, total: 0, done: 0, missing: [] };
    if (!resultRows || !resultRows.length) return { known: false, pct: null, total: reqCodes.length, done: 0, missing: reqCodes.slice() };
    var by = {};
    resultRows.slice(1).forEach(function (r) { by[r[1]] = r; });
    // نفس قاعدة «لوحة الاكتمال»: المستند اللي فيه خانات هو اللي بيتحسب في المقام
    var done = 0, missing = [], withFields = 0;
    reqCodes.forEach(function (c) {
      var r = by[c];
      if (!r) { missing.push(c); return; }
      var filled = r[6] | 0, left = r[7] | 0;
      if (filled + left === 0) return;            // مستند مالوش خانات — مش داخل في النسبة
      withFields++;
      if (left === 0 && filled > 0) done++;
      else missing.push(c);
    });
    if (!withFields) return { known: false, pct: null, total: reqCodes.length, done: 0, missing: reqCodes.slice() };
    return { known: true, pct: Math.round(done / withFields * 100), total: withFields, required: reqCodes.length, done: done, missing: missing };
  }
  root.SF_PROJ = { COMPANY_KEYS: COMPANY_KEYS, company: company, saveCompany: saveCompany, readiness: readiness };
})(typeof window !== 'undefined' ? window : this);
