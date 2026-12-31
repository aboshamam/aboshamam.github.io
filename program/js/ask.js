/* اسأل بالعربي — بحث أوفلاين في بنود المستندات.
   المصدر: data/ask.json (بنود مقسومة وقت البناء من نفس المستندات: كود + عنوان + معرّف البند + نص).
   القاعدة: مفيش إجابة من غير مصدر — كل نتيجة معاها المستند والبند، ولو مفيش تطابق البرنامج يقول «مش موجود». */
(function (root) {
  'use strict';
  var SECS = null, IDX = null, DF = null, N = 0, loading = false, ready = [];

  var STOP = ('في من على عن الى إلى مع او أو ثم قد ما لا هل هو هي هذا هذه ذلك تلك التي الذي الذين كان كانت يكون تكون ' +
    'كل بعض غير بين عند لكن حتى إذا اذا أنه انه أنها انها فيه فيها منه منها به بها له لها وهو وهي كمان برضه ' +
    'ايه إيه يعني عايز عاوز ممكن لازم').split(/\s+/);

  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')      // تشكيل وتطويل
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064Aa-zA-Z0-9]+/g, ' ')
      .toLowerCase()
      .trim()
      /* شيل السوابق: وال، بال، كال، فال، لل، ال — عشان «للموقع» و«الموقع» و«موقع» يتطابقوا */
      .split(' ')
      .map(function (w) {
        return w.replace(/^(وال|بال|كال|فال|لل|ال)/, '');
      })
      .join(' ')
      .trim();
  }
  function tokens(s) {
    var out = [], seen = {};
    norm(s).split(/\s+/).forEach(function (t) {
      if (!t || t.length < 2) return;
      if (STOP.indexOf(t) >= 0) return;
      if (seen[t]) return;
      seen[t] = 1;
      out.push(t);
      // جذع بسيط: نشيل «ال» و«و»/«ب»/«ل» البادئة لو الكلمة طويلة
      if (t.length > 3 && t.indexOf('ال') === 0) { var b = t.slice(2); if (!seen[b]) { seen[b] = 1; out.push(b); } }
    });
    return out;
  }

  function buildIndex() {
    IDX = {}; DF = {}; N = SECS.length;
    for (var i = 0; i < SECS.length; i++) {
      var s = SECS[i];
      var toks = tokens((s.h || '') + ' ' + (s.t || '') + ' ' + (s.xi || s.x || ''));   // الفهرسة على النص الكامل، والعرض على النص المنظّف
      var seen = {};
      for (var k = 0; k < toks.length; k++) {
        var t = toks[k];
        if (seen[t]) continue;
        seen[t] = 1;
        if (!IDX[t]) { IDX[t] = []; DF[t] = 0; }
        IDX[t].push(i);
        DF[t]++;
      }
    }
  }

  function load(cb) {
    if (SECS) { cb(); return; }
    if (loading) { ready.push(cb); return; }
    loading = true; ready.push(cb);
    (root.SF_PAYLOAD && root.SF_PAYLOAD.json ? root.SF_PAYLOAD.json('data/ask.json', function () { return fetch('data/ask.json').then(function (r) { return r.json(); }); }) : fetch('data/ask.json').then(function (r) { return r.json(); })).then(function (j) {
      SECS = (j && j.sections) || [];
      buildIndex();
      loading = false;
      var q = ready; ready = [];
      q.forEach(function (f) { try { f(); } catch (e) {} });
    }).catch(function () { SECS = []; loading = false; var q = ready; ready = []; q.forEach(function (f) { try { f(); } catch (e) {} }); });
  }

  /* مرادفات المجال — كل مجموعة بتتكلم عن نفس الحاجة بلغات المهندس في مصر.
     الاتجاه متماثل: أي كلمة في المجموعة بتفتح باقي المجموعة. */
  var GROUPS = [
    ['خرسانه', 'صب', 'شده', 'شدات', 'قوالب', 'صبه', 'خرسانه مسلحه', 'صب الخرسانه'],
    ['حفر', 'حفريات', 'خندق', 'خنادق', 'تدعيم الحفر', 'حفره'],
    ['سقاله', 'سقالات', 'سقاله معلقه', 'سلم', 'سلاليم'],
    ['رفع', 'احمال', 'اوناش', 'ونش', 'رافعه', 'رفع الاحمال'],
    ['لحام', 'قطع', 'شرر', 'لحام كهربائي', 'اعمال ساخنه'],
    ['كهرباء', 'كهربائي', 'لوحات', 'كابلات', 'تاريض', 'قواطع'],
    ['اماكن مغلقه', 'مغلق', 'خزان', 'بير', 'بئر', 'حفره مغلقه'],
    ['وقايه', 'حمايه', 'معدات الوقايه', 'مهمات الوقايه', 'خوذه', 'قفازات', 'احذيه', 'حمايه شخصيه'],
    ['حريق', 'طفايات', 'اخلاء', 'انقاذ', 'حرائق'],
    ['تصريح', 'اذن', 'تصاريح', 'ptw'],
    ['تفتيش', 'فحص', 'قايمه فحص'],
    ['غرامات', 'جزاءات', 'مخالفات'],
    ['عمال', 'عاملين', 'موظفين'],
    ['تدريب', 'توعيه', 'toolbox']
  ];
  var SYN = {};
  GROUPS.forEach(function (g) {
    var normed = g.map(function (w) { return norm(w); });
    normed.forEach(function (w, i) {
      SYN[w] = (SYN[w] || []).concat(normed.filter(function (x, j) { return j !== i && x !== w; }));
    });
  });

  function expand(qtoks) {
    var out = qtoks.slice(), seen = {};
    qtoks.forEach(function (t) { seen[t] = 1; });
    qtoks.forEach(function (t) {
      (SYN[t] || []).forEach(function (s) { if (!seen[s]) { seen[s] = 1; out.push(s); } });
    });
    return out;
  }

  function score(qtoks, qraw) {
    var phrase = norm(qraw || '');
    var orig = qtoks.slice();          // كلمات السؤال زي ما هي (من غير المرادفات)
    /* جمل من كلمتين متجاورتين من السؤال (بعد شيل أدوات الاستفهام) — بتتطابق حرفيًا في البند */
    var PHRASES = [];
    (function () {
      var seq = norm(qraw || '').split(' ').filter(function (w) {
        return w.length > 2 && ['ايه', 'ما', 'ماذا', 'كيف', 'امتي', 'فين', 'هل', 'هو', 'هي', 'اكون', 'اكون'].indexOf(w) < 0;
      });
      for (var i = 0; i + 1 < seq.length; i++) PHRASES.push(seq[i] + ' ' + seq[i + 1]);
      if (seq.length > 2) PHRASES.push(seq.join(' '));
    })();
    qtoks = expand(qtoks);
    var hits = {}, cov = {};
    qtoks.forEach(function (t) {
      var arr = IDX[t];
      if (!arr) return;
      var idf = Math.log(1 + N / (1 + DF[t]));
      for (var i = 0; i < arr.length; i++) {
        var idx = arr[i];
        var inHead = norm(SECS[idx].h).indexOf(t) >= 0;
        var inTitle = norm(SECS[idx].t).indexOf(t) >= 0;
        var w = idf * (inHead ? 3 : (inTitle ? 3.5 : 1));   // عنوان البند ×٣ · عنوان المستند ×٣٫٥ (اسم المستند دليل أقوى من ذكر عابر في نص)
        hits[idx] = (hits[idx] || 0) + w;
        cov[idx] = (cov[idx] || 0) + 1;
      }
    });
    var res = Object.keys(hits).map(function (k) {
      var idx = +k, s = SECS[idx];
      var coverage = (cov[idx] || 0) / qtoks.length;
      var bonus = 1.4 * Math.pow(coverage, 1.5);             // اللي يغطي كل كلمات السؤال يتقدم بفارق واضح
      var len = (s.x || '').length;
      var penalty = 1 / (1 + Math.log(1 + len / 800));       // عقوبة البند الطويل
      var phr = (phrase.length > 6 && norm(s.h).indexOf(phrase) >= 0) ? 2.5 : 1;   // الجملة زي ما هي في العنوان
      /* جمل متجاورة من كلمات السؤال: لو ظهرت حرفيًا في البند، ده دليل قوي */
      var grams = 0;
      if (phrase.length > 8) {
        var hay = norm(s.h + ' ' + (s.xi || s.x || ''));
      }
      if (PHRASES.length) {
        var hay2 = norm(s.h + ' ' + (s.xi || s.x || ''));
        for (var pi = 0; pi < PHRASES.length; pi++) { if (hay2.indexOf(PHRASES[pi]) >= 0) grams++; }
        if (grams) phr = phr * (1 + 0.22 * grams);
      }
      /* عنوان مركز: كل ما العنوان فيه كلمات زيادة على كلمات السؤال، كل ما وزنه يقل */
      var hWords = norm(s.h).split(' ').filter(function (x) { return x.length > 1 && STOP.indexOf(x) < 0; }).length;
      var extra = Math.max(0, hWords - Math.round(coverage * qtoks.length));
      var focus = 1 / (1 + 0.22 * extra);
      /* السؤال اسم مستند: كل كلماته في عنوان المستند والعنوان قصير → بنود المستند ده تتقدم */
      var tWords = norm(s.t).split(' ').filter(function (x) { return x.length > 1 && STOP.indexOf(x) < 0; }).length;
      var tAll = true;
      orig.forEach(function (t) {
        var vars = [t].concat(SYN[t] || []);
        var found = false;
        vars.forEach(function (v) { if (norm(s.t).indexOf(v) >= 0) found = true; });
        if (!found) tAll = false;
      });
      var isDoc = (tAll && tWords <= 6) ? 1.8 : 1;
      if (isDoc > 1 && norm(s.h) === norm(s.t)) isDoc = 2.4;   // بند عنوانه هو اسم المستند نفسه
      return { i: idx, sc: hits[k] * bonus * penalty * phr * focus * isDoc, cov: coverage };
    });
    /* الكلمة الأندر في السؤال: اللي مش موجودة في البند خالص وزنه يقل (مش يتشال) */
    var rare = null, rareIdf = -1;
    qtoks.forEach(function (t) {
      if (!IDX[t]) return;
      var v = Math.log(1 + N / (1 + DF[t]));
      if (v > rareIdf) { rareIdf = v; rare = t; }
    });
    if (rare && qtoks.length > 1) {
      res.forEach(function (r) {
        var hay = norm(SECS[r.i].h + ' ' + SECS[r.i].t + ' ' + (SECS[r.i].xi || SECS[r.i].x || ''));
        if (hay.indexOf(rare) < 0) r.sc *= 0.4;
      });
    }
    /* المستند ككل: لو مستند فيه كذا بند بيتكلم عن نفس الموضوع، بنوده تتقدم */
    var docBest = {}, docSum = {};
    res.forEach(function (r) {
      var c = SECS[r.i].c;
      if (!docBest[c] || r.sc > docBest[c]) docBest[c] = r.sc;
      docSum[c] = (docSum[c] || 0) + r.sc;
    });
    var maxDoc = 0;
    Object.keys(docBest).forEach(function (c) { if (docBest[c] > maxDoc) maxDoc = docBest[c]; });
    if (maxDoc > 0) {
      res.forEach(function (r) {
        var c = SECS[r.i].c;
        var prior = 0.7 * docBest[c] + 0.3 * Math.min(docSum[c], 3 * docBest[c]);
        r.sc = r.sc * (0.55 + 0.45 * (prior / (maxDoc * 1.6)));
      });
    }
    res.sort(function (a, b) { return b.sc - a.sc; });
    return res;
  }

  function matchedCount(idx, qtoks) {
    var txt = norm(SECS[idx].h + ' ' + SECS[idx].x);
    var n = 0;
    qtoks.forEach(function (t) { if (txt.indexOf(t) >= 0) n++; });
    return n;
  }

  function excerpt(text, qtoks) {
    var clean = String(text || '').replace(/\s*\|\s*/g, ' · ').replace(/\s+/g, ' ').trim();
    /* أرقام صفوف الجداول (١ · ٢ · ٣) مش محتوى — وبتلخبط اتجاه السطر في الإنجليزي */
    clean = clean.replace(/(^|·)\s*[0-9\u0660-\u0669]{1,3}\s*(?=·|$)/g, '$1');
    clean = clean.replace(/(\s*·\s*){2,}/g, ' · ').replace(/^\s*·\s*/, '').replace(/\s*·\s*$/, '').replace(/\s+/g, ' ').trim();
    var sents = clean.split(/(?<=[.!؟])\s+/);
    if (sents.length < 2) sents = [clean];
    var best = 0, bestN = -1;
    sents.forEach(function (s, i) {
      var ns = norm(s), n = 0;
      qtoks.forEach(function (t) { if (ns.indexOf(t) >= 0) n++; });
      if (n > bestN) { bestN = n; best = i; }
    });
    var out = sents[best] || clean;
    if (out.length > 320) out = out.slice(0, 320) + '…';
    return out;
  }

  function plural(n, one, two, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return many;
    return one + ' ' + n;
  }
  var T = function (x) { return (root.SF_T ? root.SF_T(x) : x); };
  var T2 = function (a, b) { return (root.SF_T2 ? root.SF_T2(a, b) : a); };
  var EN = function () { return (root.SF_EN ? root.SF_EN() : false); };
  function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function render(q) {
    var host = document.getElementById('askOut');
    if (!host) return;
    var qtoks = tokens(q);
    if (!qtoks.length) { host.innerHTML = '<div class="ask-none">' + T('اكتب كلمة أو سؤال — مش أقل من كلمتين.') + '</div>'; return; }
    if (!SECS || !SECS.length) { host.innerHTML = '<div class="ask-none">' + T('فهرس البحث مش موجود على الجهاز ده.') + '</div>'; return; }
    /* السؤال بكود مستند: رجّع المستند نفسه على طول، من غير ترتيب */
    var codeQ = String(q || '').toUpperCase().replace(/\s+/g, '');
    var good = null;
    if (/^[A-Z]{2,4}(-[A-Z0-9]{1,8}){1,3}$/.test(codeQ)) {
      var mine = [];
      for (var mi = 0; mi < SECS.length; mi++) { if (String(SECS[mi].c || '').toUpperCase() === codeQ) mine.push({ i: mi }); }
      if (mine.length) good = mine.slice(0, 8);
    }
    if (!good) {
      var hits = score(qtoks, q);
      var need = Math.min(qtoks.length, Math.max(2, Math.ceil(qtoks.length * 0.4)));
      good = hits.filter(function (h) { return matchedCount(h.i, qtoks) >= need; }).slice(0, 8);
    }
    if (!good.length) {
      host.innerHTML = '<div class="ask-none"><b>' + T2('مش موجود في الأرشيف.', 'Not in the archive.') + '</b> ' +
        T2('مفيش بند فيه الكلمات دي. جرّب كلمة تانية (مثال: «خرسانة»، «تصريح حفر»، «تفتيش»)، أو افتح الفهرس وابحث بالكود.',
           'No section has these words. Try another word (for example: «خرسانة», «تصريح حفر», «تفتيش»), or open the index and search by code.') + '</div>';
      return;
    }
    var docs = {};
    good.forEach(function (h) { docs[SECS[h.i].c] = 1; });
    var h = [];
    var nSec = good.length, nDoc = Object.keys(docs).length;
    h.push('<div class="ask-sum">' + (EN()
      ? ('Found <b>' + nSec + '</b> section' + (nSec === 1 ? '' : 's') + ' in <b>' + nDoc + '</b> document' + (nDoc === 1 ? '' : 's') +
         ' — every result is a real section from the archive, nothing is written by me.')
      : ('لقيت <b>' + nSec + '</b> ' + plural(nSec, 'بند', 'بندين', 'بنود') + ' في <b>' + nDoc + '</b> ' + plural(nDoc, 'مستند', 'مستندين', 'مستندات') +
         ' — كل نتيجة من بند حقيقي في الأرشيف، مفيش صياغة من عندي.')) + '</div>');
    h.push('<div class="ask-list">');
    good.forEach(function (g) {
      var s = SECS[g.i];
      h.push('<div class="ask-card">' +
        '<div class="ask-src" dir="rtl"><b dir="ltr">' + esc(s.c) + '</b> · ' + esc(s.t || '') + '</div>' +
        '<div class="ask-h" dir="rtl">' + esc(s.h || T('المقدمة')) + '</div>' +
        '<div class="ask-x" dir="rtl">' + esc(excerpt(s.x, qtoks)) + '</div>' +
        '<button type="button" class="ask-open" data-code="' + esc(s.c) + '" data-sec="' + esc(s.s || '') + '">' + T('افتح المستند عند البند') + '</button>' +
        '</div>');
    });
    h.push('</div>');
    host.innerHTML = h.join('');
    host.querySelectorAll('.ask-open').forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute('data-code'), sec = b.getAttribute('data-sec');
        if (root.__sfMount) root.__sfMount('inspect', root.__SF_LANG || 'ar');
        setTimeout(function () {
          if (root.SF_INSPECT && root.SF_INSPECT.openAt) root.SF_INSPECT.openAt(code, sec || null);
        }, 220);
      };
    });
  }

  function init(lang) {
    var q = document.getElementById('askQ'), go = document.getElementById('askGo');
    if (!q || !go) return;
    go.onclick = function () { load(function () { render(q.value); }); };
    q.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go.click(); } };
    document.querySelectorAll('.ask-ex b').forEach(function (b) {
      b.onclick = function () { q.value = b.getAttribute('data-q') || b.innerText; go.click(); };
    });
    if (q.value.trim()) go.click();
  }

  root.SF_ASK = { init: init, ready: function () { return !loading && !!SECS && SECS.length > 0; }, render: function (q) { load(function () { render(q); }); }, _norm: norm, _tokens: tokens };
})(typeof window !== 'undefined' ? window : this);
