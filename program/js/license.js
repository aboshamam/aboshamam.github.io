/* كود الترخيص — تحقق أوفلاين بتوقيع Ed25519 (المفتاح الخاص مش بيتوزّع مع البرنامج) */
(function (root) {
  'use strict';
  var PUBLIC_PEM = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEATQwENg5IHCEuui4SaQIWaXckLg66vsAd+iYQ6DMj28Q=
-----END PUBLIC KEY-----`;
  var KEY = 'sf-license-v1', cached = null, keyPromise = null;

  function b64urlToBytes(s) {
    s = String(s).replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function pemToKey() {
    if (keyPromise) return keyPromise;
    var b64 = PUBLIC_PEM.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
    var der = b64urlToBytes(b64.replace(/\+/g, '-').replace(/\//g, '_'));
    keyPromise = crypto.subtle.importKey('spki', der, { name: 'Ed25519' }, false, ['verify']);
    return keyPromise;
  }
  function parse(code) {
    var parts = String(code || '').trim().split('.');
    if (parts.length !== 2) return null;
    try {
      var payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
      return { payload: payload, sig: b64urlToBytes(parts[1]), raw: parts[0] };
    } catch (e) { return null; }
  }
  function verify(code) {
    var p = parse(code);
    if (!p) return Promise.resolve({ ok: false, reason: 'صيغة الكود غلط.' });
    return pemToKey().then(function (key) {
      return crypto.subtle.verify({ name: 'Ed25519' }, key, p.sig, new TextEncoder().encode(p.raw));
    }).then(function (ok) {
      if (!ok) return { ok: false, reason: 'الكود مش صالح — التوقيع مش مطابق.' };
      var pl = p.payload || {};
      if (pl.exp) {
        var exp = new Date(pl.exp + 'T23:59:59');
        if (isAfter(exp)) return { ok: false, reason: 'الكود منتهي في ' + pl.exp + '.', payload: pl };
      }
      return { ok: true, payload: pl };
    }).catch(function (e) { return { ok: false, reason: 'تعذّر التحقق: ' + (e && e.message || e) }; });
  }
  function isAfter(d) { return d.getTime() < Date.now(); }
  function save(code, payload) {
    try { localStorage.setItem(KEY, JSON.stringify({ code: code, payload: payload, at: new Date().toISOString() })); } catch (e) {}
    cached = payload;
  }
  function load() {
    if (cached) return cached;
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); cached = o && o.payload ? o.payload : null; } catch (e) { cached = null; }
    return cached;
  }
  /* الجهاز اللي الكود اتربط بيه — لو الكود فيه dev ولجهاز تاني، الكود مش صالح هنا */
  function deviceId() {
    try { return (root.SF_DEVICE && root.SF_DEVICE.id) ? root.SF_DEVICE.id() : ''; } catch (e) { return ''; }
  }
  function deviceOk() {
    var p = load();
    if (!p) return { ok: false, reason: 'no-license' };
    if (!p.dev) return { ok: true };                       /* كود قديم من غير ربط جهاز */
    if (p.dev === deviceId()) return { ok: true };
    return { ok: false, reason: 'device-mismatch', dev: p.dev };
  }
  /* علم Word: لازم يكون في الكود نفسه، ولنفس الإصدار المدفوع */
  function wordOk(edition) {
    var p = load();
    if (!p) return false;
    if (p.exp && isAfter(new Date(p.exp + 'T23:59:59'))) return false;
    var d = deviceOk();
    if (!d.ok) return false;
    var flags = p.flags || {};
    if (!(flags.word === true || (p.features || []).indexOf('word') >= 0)) return false;
    if (edition && p.editions && p.editions.length && p.editions.indexOf(edition) < 0) return false;
    return true;
  }
  function tier() {
    var p = load();
    if (!p) return 'free';
    if (p.exp && isAfter(new Date(p.exp + 'T23:59:59'))) return 'free';
    return p.tier || 'premium';
  }
  function has(feature) {
    if (tier() !== 'premium') return false;
    var p = load() || {};
    if (feature === 'prices' || feature === 'premium_categories') return true;
    return (p.features || []).indexOf(feature) >= 0;
  }
  root.SF_LICENSE = { verify: verify, save: save, load: load, tier: tier, has: has, deviceOk: deviceOk, wordOk: wordOk, deviceId: deviceId, clear: function () { try { localStorage.removeItem(KEY); } catch (e) {} cached = null; } };
})(typeof window !== 'undefined' ? window : this);
