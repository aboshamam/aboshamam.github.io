/* QR — غلاف صغير فوق مكتبة qrcode (MIT) المضمّنة في vendor-qrcode.js.
   بيرسم SVG مباشرة من المصفوفة، بدون canvas وبدون إنترنت. */
(function (root) {
  'use strict';
  function matrix(text) {
    var lib = root.SF_QR_LIB;
    if (!lib || !lib.create) return null;
    var q = lib.create(text, { errorCorrectionLevel: 'M' });
    var n = q.modules.size, data = q.modules.data;
    var rows = [];
    for (var r = 0; r < n; r++) {
      var row = [];
      for (var c = 0; c < n; c++) row.push(data[r * n + c] ? 1 : 0);
      rows.push(row);
    }
    return { size: n, version: q.version, modules: rows };
  }
  function svg(text, px) {
    var q = matrix(text);
    if (!q) return null;
    var n = q.size, quiet = 4, total = n + quiet * 2, s = px || 168;
    var parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s +
      '" viewBox="0 0 ' + total + ' ' + total + '" shape-rendering="crispEdges" role="img" aria-label="QR">',
      '<rect width="' + total + '" height="' + total + '" fill="#fff"/>'];
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      if (q.modules[r][c]) parts.push('<rect x="' + (c + quiet) + '" y="' + (r + quiet) + '" width="1" height="1" fill="#0B1B2C"/>');
    }
    parts.push('</svg>');
    return parts.join('');
  }
  root.SF_QR = { svg: svg, matrix: matrix };
})(typeof window !== 'undefined' ? window : this);
