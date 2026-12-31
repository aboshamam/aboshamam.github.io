/* بصمة الجهاز: معرّف تثبيت ثابت ومقروء، بيتولد أول مرة ويتخزن على الجهاز.
   الهدف: كود الترخيص يتربط بالجهاز، فلو اتنسخ على جهاز تاني ما يشتغلش. */
(function (root) {
  'use strict';
  var KEY = 'sf-device-id';
  var ALPHA = 'ACDEFGHJKLMNPQRTUVWXY34679';   /* من غير حروف/أرقام بتتلخبط في الكتابة */

  function rand(n) {
    var out = '';
    var buf = new Uint8Array(n);
    (root.crypto || {}).getRandomValues ? root.crypto.getRandomValues(buf) : (function () { for (var i = 0; i < n; i++) buf[i] = Math.floor(Math.random() * 256); })();
    for (var i = 0; i < n; i++) out += ALPHA[buf[i] % ALPHA.length];
    return out;
  }
  function read() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function id() {
    var v = read();
    if (v) return v;
    v = 'SF-' + rand(4) + '-' + rand(4) + '-' + rand(4);
    write(v);
    return v;
  }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} return id(); }
  /* بصمة مختصرة للعرض في الترخيص (نفس المعرّف) */
  root.SF_DEVICE = { id: id, reset: reset, ALPHA: ALPHA };
})(typeof window !== 'undefined' ? window : this);
