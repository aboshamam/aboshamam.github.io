/* واجهة الترخيص: زرار ثابت في كل الشاشات + نافذة إدخال الكود (تحقق أوفلاين بتوقيع Ed25519) */
(function (root) {
  'use strict';
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function state() {
    var L = root.SF_LICENSE;
    if (!L) return { tier: 'free', name: '', exp: '' };
    var p = L.load() || {};
    return { tier: L.tier(), name: p.name || '', exp: p.exp || '' };
  }
  function label() {
    var s = state();
    return s.tier === 'premium' ? ((window.SF_T2 ? SF_T2('مرخّص', 'Licensed') : 'مرخّص') + (s.name ? ' · ' + s.name : '')) : (window.SF_T2 ? SF_T2('ترخيص / تفعيل', 'License / Activate') : 'ترخيص / تفعيل');
  }
  function paintFab() {
    var b = document.getElementById('licFab');
    if (!b) return;
    b.textContent = label();
    b.classList.toggle('on', state().tier === 'premium');
  }
  function wordState() {
    try { return !!(root.SF_LICENSE && root.SF_LICENSE.wordOk && root.SF_LICENSE.wordOk()); } catch (e) { return false; }
  }
  function close() {
    var m = document.getElementById('licModal');
    if (m) m.remove();
  }
  function open() {
    close();
    var s = state();
    var h = [];
    h.push('<div id="licModal" class="lic-modal"><div class="lic-card">');
    h.push('<h3>ترخيص البرنامج</h3>');
    h.push('<div class="lic-state">' + (s.tier === 'premium'
      ? 'النسخة الحالية: <b>مرخّصة</b>' + (s.name ? ' — ' + esc(s.name) : '') + (s.exp ? ' · تنتهي ' + esc(s.exp) : '')
      : 'النسخة الحالية: <b>غير مرخّصة</b> — تدخل كود التفعيل اللي وصلك مع النسخة الكاملة.') + '</div>');
    h.push('<div class="lic-dev"><span class="k">كود الجهاز</span><code id="licDev">' + esc((root.SF_DEVICE && root.SF_DEVICE.id()) || '—') + '</code>' +
      '<button type="button" id="licDevCopy" class="lic-ghost sm">نسخ</button>' +
      '<div class="lic-devhint">ابعت الكود ده للمطوّر عند الشراء — الترخيص بيتربط بالجهاز ده.</div></div>');
    h.push('<div class="lic-word">التصدير إلى Word: <b>' + (wordState() ? 'مفتوح' : 'مقفول') + '</b>' +
      (wordState() ? '' : ' — متاح بموافقة الإدارة') + '</div>');
    h.push('<label class="lic-l">كود الترخيص<input id="licCode" dir="ltr" placeholder="الصق الكود هنا" autocomplete="off"></label>');
    h.push('<div id="licMsg" class="lic-msg"></div>');
    h.push('<div class="lic-btns"><button type="button" id="licOk" class="lic-primary">تحقق وفعّل</button>' +
      '<button type="button" id="licClose" class="lic-ghost">إغلاق</button></div>');
    h.push('<div class="lic-note">التحقق بيحصل على الجهاز بدون إنترنت — التوقيع الرقمي بيتأكد محليًا، ومفيش أي بيانات بتتبعت.</div>');
    h.push('</div></div>');
    var host = document.createElement('div');
    host.innerHTML = h.join('');
    document.body.appendChild(host.firstChild);
    var msg = document.getElementById('licMsg');
    var cp = document.getElementById('licDevCopy');
    if (cp) cp.onclick = function () {
      var t = (root.SF_DEVICE && root.SF_DEVICE.id()) || '';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t);
        else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
        cp.textContent = 'اتنسخ';
        setTimeout(function () { cp.textContent = 'نسخ'; }, 1500);
      } catch (e) {}
    };
    document.getElementById('licClose').onclick = close;
    document.getElementById('licOk').onclick = function () {
      var _lc = document.getElementById('licCode');
      var code = ((_lc && _lc.value) || '').trim();
      if (!code) { msg.className = 'lic-msg bad'; msg.textContent = 'الصق الكود الأول.'; return; }
      msg.className = 'lic-msg';
      msg.textContent = 'جارٍ التحقق…';
      root.SF_LICENSE.verify(code).then(function (r) {
        if (!r.ok) { msg.className = 'lic-msg bad'; msg.textContent = r.reason; return; }
        var dchk = root.SF_LICENSE.deviceOk && root.SF_LICENSE.deviceOk();
        if (dchk && dchk.ok === false && dchk.reason === 'device-mismatch') {
          msg.className = 'lic-msg bad';
          msg.textContent = 'الكود ده متسجّل على جهاز تاني (' + (dchk.dev || '') + '). ابعت كود الجهاز الجديد للمطوّر.';
          return;
        }
        root.SF_LICENSE.save(code, r.payload);
        var pl = r.payload || {};
        msg.className = 'lic-msg good';
        msg.textContent = 'تم التفعيل: ' + (pl.name || (window.SF_T2 ? SF_T2('نسخة مرخّصة', 'Licensed copy') : 'نسخة مرخّصة')) + (pl.exp ? ' · تنتهي ' + pl.exp : '') +
          (pl.docs === 'all' ? ' · كل المستندات مفتوحة' : '');
        paintFab();
        setTimeout(function () { close(); if (root.location) root.location.reload(); }, 1400);
      });
    };
  }
  function init() {
    if (!document.getElementById('licFab')) {
      var b = document.createElement('button');
      b.type = 'button';
      b.id = 'licFab';
      b.onclick = open;
      /* جوّه الفوتر، مش عائم: أي عنصر عائم بيغطي حاجة في مكان ما */
      var host = document.querySelector('footer') || document.querySelector('.foot') || document.body;
      host.appendChild(b);
    }
    paintFab();
  }
  root.SF_LICENSE_UI = { init: init, open: open, paint: paintFab };
  if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(init, 300);
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 300); });
})(typeof window !== 'undefined' ? window : this);
