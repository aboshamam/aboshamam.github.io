/* إدارة الإصدارات المضافة من مجلد — محفوظة على الجهاز في IndexedDB */
(function (root) {
  'use strict';
  var DB = 'sf-editions', STORE = 'editions', VERSION = 1;

  function open() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open(DB, VERSION);
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function run(mode, fn) {
    return open().then(function (db) {
      return new Promise(function (res, rej) {
        var t = db.transaction(STORE, mode), s = t.objectStore(STORE), out;
        var req = fn(s);
        if (req) req.onsuccess = function () { out = req.result; };
        t.oncomplete = function () { db.close(); res(out); };
        t.onerror = function () { db.close(); rej(t.error); };
      });
    });
  }

  function list() {
    return run('readonly', function (s) { return s.getAll(); }).then(function (rows) {
      return (rows || []).filter(function (r) { return r && r.name && r.files && r.files.length; });
    }).catch(function () { return []; });
  }
  function save(name, files) {
    return run('readwrite', function (s) { return s.put({ name: name, files: files, savedAt: Date.now() }, name); });
  }
  function remove(name) {
    return run('readwrite', function (s) { return s.delete(name); });
  }

  /* يدمج الإصدارات المحفوظة مع إصدارات الملف المدمج */
  function merge(state, setEditions, baseNames) {
    return list().then(function (rows) {
      state.added = state.added || {};
      var names = (baseNames || []).slice();
      rows.forEach(function (r) {
        state.added[r.name] = r.files;
        r.files.forEach(function (f) { names.push(r.name + '/' + f.path); });
      });
      if (rows.length) setEditions(names);
      return rows;
    }).catch(function () { return []; });
  }

  /* بيرجّع ملفات الإصدار المختار: من الملف المدمج أو من الإصدارات المضافة */
  function entriesFor(state, edition) {
    var added = state && state.added && state.added[edition];
    if (added && added.length) {
      return Promise.resolve(added.map(function (f) { return { path: edition + '/' + f.path, data: new Uint8Array(f.data) }; }));
    }
    var prefix = edition + '/';
    return root.SFEngine.unzip(state.bytes, function (n) { return n.indexOf(prefix) === 0; })
      .then(function (entries) { return entries.map(function (e) { return { path: e.name, data: e.data }; }); });
  }

  root.SF_EDITIONS = { list: list, save: save, remove: remove, merge: merge, entriesFor: entriesFor };
})(typeof window !== 'undefined' ? window : this);
