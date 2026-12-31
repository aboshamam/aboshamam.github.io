/* عامل التصدير: بينفّذ نفس محرّك التعبئة بره الخيط الرئيسي عشان الشاشة تفضل بتستجيب.
   بيستقبل: {type:'run', archive, edition, values, labelMap, extraDocs, fieldLabels, logo, only}
   بيبعت: {type:'progress', done, total, title} · {type:'done', zipBytes, ...} · {type:'error', message} */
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
    self.SFEngine.run({
      archive: archive,
      edition: d.edition,
      values: d.values,
      labelMap: d.labelMap,
      extraDocs: d.extraDocs || [],
      fieldLabels: d.fieldLabels || {},
      withPreview: false,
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
        previewSkipped: true
      }, [res.zipBytes.buffer]);
    }).catch(function (e) {
      self.postMessage({ type: 'error', message: (e && e.message) || String(e) });
    });
  } catch (e) {
    self.postMessage({ type: 'error', message: (e && e.message) || String(e) });
  }
};
