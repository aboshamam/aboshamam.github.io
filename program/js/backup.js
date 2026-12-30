/* نسخة احتياطية لبيانات المشاريع — صيغة موثّقة بإصدار (sf-backup-1) */
(function (root) {
  'use strict';
  var SCHEMA = 'sf-backup-1';
  var PREFIX = 'sf-';
  var SKIP = { 'sf-pwa-bar-hidden': 1 };

  function collect() {
    var keys = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(PREFIX) !== 0 || SKIP[k]) continue;
        keys[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return keys;
  }
  function count(keys) {
    var n = 0;
    for (var k in keys) if (Object.prototype.hasOwnProperty.call(keys, k)) {
      var v = keys[k];
      try { var o = JSON.parse(v); n += (o && typeof o === 'object') ? Object.keys(o).length : 1; } catch (e) { n += 1; }
    }
    return n;
  }
  function make() {
    var keys = collect();
    var rel = (root.SF_PRICES && root.SF_PRICES.releaseInfo) ? root.SF_PRICES.releaseInfo() : null;
    return {
      schema_version: SCHEMA,
      app: 'safety-file',
      app_version: (root.SF_BUILD || 'dev'),
      created_at: new Date().toISOString(),
      prices_release: rel && rel.release ? rel.release : null,
      keys: keys
    };
  }
  function stamp() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }
  function exportFile(reason) {
    var data = make();
    var blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    var name = 'safety-file-backup-' + stamp() + '.json';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    try { localStorage.setItem('sf-last-backup', JSON.stringify({ at: new Date().toISOString(), reason: reason || 'manual', keys: Object.keys(data.keys).length, file: name })); } catch (e) {}
    return { file: name, keys: Object.keys(data.keys).length, items: count(data.keys), bytes: blob.size };
  }
  function parse(text) {
    var d;
    try { d = JSON.parse(text); } catch (e) { return { ok: false, reason: 'الملف مش JSON صالح.' }; }
    if (!d || d.schema_version !== SCHEMA) return { ok: false, reason: 'الملف مش نسخة احتياطية من البرنامج (إصدار غير معروف).' };
    if (!d.keys || typeof d.keys !== 'object') return { ok: false, reason: 'الملف ناقص بيانات.' };
    return { ok: true, data: d };
  }
  function restore(data, mode) {
    var keys = data.keys || {}, n = 0;
    if (mode !== 'merge') {
      Object.keys(collect()).forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
    }
    Object.keys(keys).forEach(function (k) { try { localStorage.setItem(k, keys[k]); n++; } catch (e) {} });
    return n;
  }
  function lastBackup() { try { return JSON.parse(localStorage.getItem('sf-last-backup') || 'null'); } catch (e) { return null; } }
  function hasData() {
    var k = collect();
    for (var key in k) if (Object.prototype.hasOwnProperty.call(k, key)) {
      if (key === 'sf-lang' || key === 'sf-mod') continue;
      return true;
    }
    return false;
  }
  root.SF_BACKUP = { SCHEMA: SCHEMA, exportFile: exportFile, parse: parse, restore: restore, lastBackup: lastBackup, hasData: hasData, collect: collect };
})(typeof window !== 'undefined' ? window : this);
