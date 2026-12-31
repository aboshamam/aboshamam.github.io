/* الحزمة المشفّرة: قاعدة الأسعار + فهرس «اسأل» + HTML المستندات + اقتراحات المشروع.
   AES-256-GCM، والمفتاح PBKDF2-SHA256 من قيمة `k` اللي جوه كود الترخيص الموقّع (مش في أي ملف في البرنامج).
   مفيش كتابة على الديسك ومفيش كاش للنسخة المفكوكة — الفك في الذاكرة بس وبعد التحقق من التوقيع. */
(function (root) {
  'use strict';
  var CACHE = null, LOADING = null, LAST = null;

  function fail(code, msg) { var e = new Error(msg || code); e.code = code; throw e; }

  function licence() {
    try { return root.SF_LICENSE && root.SF_LICENSE.load ? root.SF_LICENSE.load() : null; } catch (e) { return null; }
  }

  function load() {
    if (CACHE) return Promise.resolve(CACHE);
    if (LOADING) return LOADING;
    var lic = licence();
    var k = lic && lic.k;
    if (!k) { LAST = 'no-license'; return Promise.reject(Object.assign(new Error('no-license'), { code: 'no-license' })); }
    LOADING = fetch('data/payload.bin', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) fail('fetch', 'payload ' + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      var u = new Uint8Array(buf);
      if (u.length < 49) fail('short', 'payload too short');
      if (String.fromCharCode(u[0], u[1], u[2], u[3]) !== 'SFP1') fail('magic', 'bad header');
      var salt = u.slice(4, 20), iv = u.slice(20, 32), tag = u.slice(32, 48), ct = u.slice(48);
      var body = new Uint8Array(ct.length + tag.length);
      body.set(ct, 0); body.set(tag, ct.length);
      return crypto.subtle.importKey('raw', new TextEncoder().encode(String(k)), 'PBKDF2', false, ['deriveKey'])
        .then(function (base) {
          return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 310000, hash: 'SHA-256' },
            base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        })
        .then(function (key) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: iv, tagLength: 128 }, key, body); });
    }).then(function (plain) {
      CACHE = JSON.parse(new TextDecoder().decode(plain));
      LAST = 'ok';
      return CACHE;
    }).catch(function (e) {
      LAST = e && e.code || 'fail';
      LOADING = null;
      throw e;
    });
    return LOADING;
  }

  function has(path) { return !!(CACHE && CACHE.files && CACHE.files[path] !== undefined); }
  function get(path) {
    if (has(path)) return CACHE.files[path];
    fail('missing', 'not in payload: ' + path);
  }
  /* ملف من الحزمة لو متاحة، وإلا شبكة — المسار النسبي زي prices/manifest.json */
  function json(path, fetchFn) {
    var key = String(path).replace(/^\.?\//, '');
    return load().then(function () {
      return has(key) ? get(key) : fetchFn();
    }).catch(function () { return fetchFn(); });
  }

  root.SF_PAYLOAD = {
    load: load, get: get, has: has, json: json,
    ready: function () { return !!CACHE; },
    state: function () { return LAST; }
  };
})(typeof window !== 'undefined' ? window : this);
