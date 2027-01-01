/* عامل التصدير: بينفّذ نفس محرّك التعبئة بره الخيط الرئيسي عشان الشاشة تفضل بتستجيب.
   بيستقبل: {type:'run', archive, edition, values, labelMap, extraDocs, fieldLabels, logo, only}
   بيبعت: {type:'progress', done, total, title} · {type:'done', zipBytes, ...} · {type:'error', message} */
importScripts('vendor-pdf-lib.js');
importScripts('engine.js');

self.onmessage = function (ev) {
  var d = ev.data || {};
  if (d.type !== 'run') return;
  try {
    if (d.logo && d.logo.bytes) {
      self.SF_LOGO_BYTES = { bytes: new Uint8Array(d.logo.bytes), w: d.logo.w, h: d.logo.h };
    }
    self.SF_ONLY_CODES = d.only || null;
    var archive = (d.archive || []).map(function (f) {
      return { path: f.path, data: f.data instanceof Uint8Array ? f.data : new Uint8Array(f.data) };
    });
    /* مكتبة PDF: نفس أسماء المستندات بامتداد .pdf — بتتفك هنا مرة واحدة */
    var pdfs = new Map();
    if (d.pdfsZip) {
      var entries = null;
      self.SFEngine.unzip(new Uint8Array(d.pdfsZip)).then(function (list) {
        list.forEach(function (e) { if (/\.pdf$/i.test(e.name)) pdfs.set(e.name, e.data); });
        start(archive, pdfs);
      }).catch(function (e) { postMessage({ type: 'error', message: 'pdfs: ' + ((e && e.message) || e) }); });
      return;
    }
    start(archive, pdfs);
    function start(archive, pdfs) {
    self.SFEngine.run({
      archive: archive,
      pdfs: pdfs,
      band: d.band || null,
      footerLang: d.footerLang || 'ar',
      editionEn: d.editionEn || '',
      pdfOnly: !!d.pdfOnly,   /* dataURL string — pdf-lib بيقبلها زي ما هي */
      edition: d.edition,
      values: d.values,
      labelMap: d.labelMap,
      extraDocs: d.extraDocs || [],
      fieldLabels: d.fieldLabels || {},
      fieldKeys: d.fieldKeys || {},
      withPreview: !!d.withPreview,
      onProgress: function (done, total, title) {
        self.postMessage({ type: 'progress', done: done, total: total, title: title || '' });
      }
    }).then(function (res) {
      self.postMessage({
        type: 'done',
        zipBytes: res.zipBytes.buffer,
        safeCode: res.safeCode,
        rows: res.rows,
        docsCount: res.docsCount,
        stats: res.stats,
        topLeft: res.topLeft,
        previewHtml: res.previewHtml || '',
        previewSkipped: !!res.previewSkipped
      }, [res.zipBytes.buffer]);
    }).catch(function (e) {
      self.postMessage({ type: 'error', message: (e && e.message) || String(e) });
    });
    }
  } catch (e) {
    self.postMessage({ type: 'error', message: (e && e.message) || String(e) });
  }
};
