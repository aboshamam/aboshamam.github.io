/* النسخة الأونلاين: الأرشيف مشفر ولا يُفتح إلا بكلمة السر */
(function () {
  var META = null, BUF = null, opened = false;
  function put(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }
  var queue = [];
  window.__sfWhenArchiveReady = function (cb) { if (opened) return cb(); queue.push(cb); };
  function flush() {
    opened = true;
    var q = queue.slice(); queue.length = 0;
    q.forEach(function (cb) { try { cb(); } catch (e) { console.error(e); } });
  }
  function b64ToBytes(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function msg(t, bad) {
    var el = document.getElementById('lockMsg');
    if (!el) return;
    el.textContent = t || '';
    el.className = 'lock-msg' + (bad ? ' bad' : '');
  }
  function fail(t) { msg(t, true); var b = document.getElementById('lockBtn'); if (b) { b.disabled = false; b.textContent = 'افتح'; } }

  fetch('data/meta.json').then(function (r) { return r.json(); }).then(function (m) {
    META = m;
    return fetch('data/payload.bin');
  }).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
    BUF = b;
    var f = document.getElementById('lockForm');
    if (f) f.hidden = false;
    var inp = document.getElementById('lockPw');
    if (inp) inp.focus();
  }).catch(function (e) { fail('مش قادر أقرأ ملفات البرنامج — جرّب تحديث الصفحة.'); console.error(e); });

  async function unlock(pw) {
    var enc = new Uint8Array(BUF);
    var iv = enc.slice(0, 12);          // أول ١٢ بايت = الـ IV، والباقي ciphertext + tag
    var data = enc.slice(12);
    var base = crypto.subtle;
    var keyMat = await base.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    var key = await base.deriveKey(
      { name: 'PBKDF2', salt: b64ToBytes(META.salt), iterations: META.iter, hash: 'SHA-256' },
      keyMat, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
    );
    var buf = await base.decrypt({ name: 'AES-GCM', iv: iv }, key, data);
    var text = new TextDecoder().decode(buf);
    var P = JSON.parse(text);
    put('fieldsJson', P.fields); put('extraDocs', P.extraDocs); put('docsJson', P.docs);
    put('geoJson', P.geo); put('labelmap', P.labelmap); put('calcData', P.calcData);
    put('archiveB64', P.archiveB64);
    window.SF_FILES_OVERRIDE = 278;
    flush();
    // الواجهة اتركبت قبل ما البيانات تتفتح — نعيد تركيبها عشان تقرا الفهرس كامل
    if (window.__sfMount) window.__sfMount(window.__SF_MOD || 'safety', window.__SF_LANG || 'ar');
  }

  window.__sfUnlock = function (ev) {
    if (ev) ev.preventDefault();
    var inp = document.getElementById('lockPw');
    var b = document.getElementById('lockBtn');
    var pw = (inp && inp.value) || '';
    if (!pw) { msg('اكتب كلمة السر الأول.', true); return false; }
    if (!BUF || !META) { msg('البرنامج لسه بيتحمّل — استنى لحظة.', true); return false; }
    if (b) { b.disabled = true; b.textContent = 'جارٍ الفتح…'; }
    msg('بنجهّز المكتبة على جهازك…', false);
    unlock(pw).then(function () {
      var lock = document.getElementById('lock');
      if (lock) { lock.classList.add('gone'); setTimeout(function () { if (lock && lock.parentNode) lock.parentNode.removeChild(lock); }, 400); }
      var app = document.getElementById('appbar');
      if (app) app.hidden = false;
    }).catch(function (e) {
      console.error(e);
      fail('كلمة السر غلط. جرّب تاني.');
    });
    return false;
  };
  document.addEventListener('DOMContentLoaded', function () {
    var f = document.getElementById('lockForm');
    if (f) f.addEventListener('submit', window.__sfUnlock);
  });
})();
