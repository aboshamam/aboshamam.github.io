/* ===================================================================
   محرّك ملف السلامة — نقل أمين لمحرّك PowerShell إلى JavaScript
   نفس المنطق: استبدال «تُستكمل من الموقع» وPRJCODE وخريطة labelmap.json
   نفس المخرجات: مستندات + فهرس xlsx + معاينة html + النتيجة + تقرير
   =================================================================== */
(function (root) {
  'use strict';

  /* ------------------------------ ZIP ------------------------------ */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(u8) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  async function streamThrough(u8, kind, format) {
    const CS = kind === 'inflate' ? root.DecompressionStream : root.CompressionStream;
    const stream = new Blob([u8]).stream().pipeThrough(new CS(format));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  const inflateRaw = (u8) => streamThrough(u8, 'inflate', 'deflate-raw');
  const deflateRaw = (u8) => streamThrough(u8, 'deflate', 'deflate-raw');

  const u16 = (dv, o) => dv.getUint16(o, true);
  const u32 = (dv, o) => dv.getUint32(o, true);
  const dec = new TextDecoder('utf-8');
  const enc = new TextEncoder();

  /* يقرأ zip ويرجّع [{name, data}] بالترتيب */
  function zipNames(bytes) {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 66000); i--) {
      if (u32(dv, i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) return [];
    const count = u16(dv, eocd + 10);
    let p = u32(dv, eocd + 16);
    const names = [];
    for (let i = 0; i < count; i++) {
      const nameLen = u16(dv, p + 28), extraLen = u16(dv, p + 30), commentLen = u16(dv, p + 32);
      const name = dec.decode(bytes.subarray(p + 46, p + 46 + nameLen));
      p += 46 + nameLen + extraLen + commentLen;
      if (!name.endsWith('/')) names.push(name);
    }
    return names;
  }

  async function unzip(bytes, filter) {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 66000); i--) {
      if (u32(dv, i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('الملف مش ZIP سليم');
    const count = u16(dv, eocd + 10);
    let p = u32(dv, eocd + 16);
    const out = [];
    for (let i = 0; i < count; i++) {
      if (u32(dv, p) !== 0x02014b50) throw new Error('فهرس ZIP تالف');
      const method = u16(dv, p + 10);
      const compSize = u32(dv, p + 20);
      const nameLen = u16(dv, p + 28);
      const extraLen = u16(dv, p + 30);
      const commentLen = u16(dv, p + 32);
      const localOff = u32(dv, p + 42);
      const name = dec.decode(bytes.subarray(p + 46, p + 46 + nameLen));
      p += 46 + nameLen + extraLen + commentLen;
      if (name.endsWith('/')) continue;
      if (filter && !filter(name)) continue;
      const lnameLen = u16(dv, localOff + 26);
      const lextraLen = u16(dv, localOff + 28);
      const dataStart = localOff + 30 + lnameLen + lextraLen;
      const raw = bytes.subarray(dataStart, dataStart + compSize);
      const data = method === 0 ? raw.slice() : await inflateRaw(raw);
      out.push({ name, data });
    }
    return out;
  }

  /* يبني zip من [{name, data}] */
  async function zip(entries) {
    const chunks = [];
    const central = [];
    let offset = 0;
    for (const e of entries) {
      const nameBytes = enc.encode(e.name);
      /* الملفات المضغوطة أصلاً (docx/pdf/xlsx/صور) بتتخزن زي ما هي:
         ضغطها تاني بيكسب ٢–٥٪ وبيكلّف وقت أطول من الرحلة كلها. */
      const STORE_RX = /\.(docx|docm|dotx|xlsx|xlsm|pptx|pptm|pdf|png|jpe?g|gif|zip|rar|7z|woff2?|bin|b64)$/i;
      let method = 0, body = e.data;
      if (!STORE_RX.test(e.name)) {
        try { const d = await deflateRaw(e.data); if (d.length < e.data.length) { body = d; method = 8; } } catch (err) { body = e.data; method = 0; }
      }
      const crc = crc32(e.data);
      const lh = new Uint8Array(30 + nameBytes.length);
      const ldv = new DataView(lh.buffer);
      ldv.setUint32(0, 0x04034b50, true);
      ldv.setUint16(4, 20, true);
      ldv.setUint16(6, 0x0800, true);
      ldv.setUint16(8, method, true);
      ldv.setUint16(10, 0, true);
      ldv.setUint16(12, 0x2100, true);
      ldv.setUint32(14, crc, true);
      ldv.setUint32(18, body.length, true);
      ldv.setUint32(22, e.data.length, true);
      ldv.setUint16(26, nameBytes.length, true);
      ldv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);
      chunks.push(lh, body);
      const cd = new Uint8Array(46 + nameBytes.length);
      const cdv = new DataView(cd.buffer);
      cdv.setUint32(0, 0x02014b50, true);
      cdv.setUint16(4, 20, true);
      cdv.setUint16(6, 20, true);
      cdv.setUint16(8, 0x0800, true);
      cdv.setUint16(10, method, true);
      cdv.setUint16(14, 0x2100, true);
      cdv.setUint32(16, crc, true);
      cdv.setUint32(20, body.length, true);
      cdv.setUint32(24, e.data.length, true);
      cdv.setUint16(28, nameBytes.length, true);
      cdv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      central.push(cd);
      offset += lh.length + body.length;
    }
    const cdSize = central.reduce((a, b) => a + b.length, 0);
    const end = new Uint8Array(22);
    const edv = new DataView(end.buffer);
    edv.setUint32(0, 0x06054b50, true);
    edv.setUint16(8, central.length, true);
    edv.setUint16(10, central.length, true);
    edv.setUint32(12, cdSize, true);
    edv.setUint32(16, offset, true);
    const all = chunks.concat(central, [end]);
    const total = all.reduce((a, b) => a + b.length, 0);
    const out = new Uint8Array(total);
    let at = 0;
    for (const c of all) { out.set(c, at); at += c.length; }
    return out;
  }

  /* ------------------------- نصوص و XML ------------------------- */
  const PHRASES = ['تُستكمل من الموقع', 'تستكمل من الموقع', 'تُستكمل في الموقع', 'تستكمل في الموقع'];
  const PHRASE_RX = /تُ?ستكمل\s+(?:من|في)\s+الموقع/;
  const CTRL_RX = /[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;

  function decodeXml(s) {
    return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'").replace(/&amp;/g, '&')
      .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCodePoint(parseInt(h, 16)))
      .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(parseInt(d, 10)));
  }
  function encodeXml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escapeXml(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function normalizeLabel(s) {
    if (s == null) return '';
    let v = String(s).replace(CTRL_RX, '');
    v = v.replace(/\u0623/g, 'ا').replace(/\u0625/g, 'ا').replace(/\u0622/g, 'ا');
    v = v.replace(/\u0649/g, 'ي').replace(/\u0626/g, 'ي').replace(/\u0624/g, 'و');
    v = v.replace(/\u0629/g, 'ه').replace(/\u0640/g, '');
    v = v.replace(/\s*\/\s*/g, ' / ');
    v = v.replace(/\s*[\u2014\u2013-]\s*/g, ' - ');
    v = v.replace(/\s+/g, ' ');
    v = v.replace(/\s*[:\uFF1A]\s*$/, '');
    return v.trim();
  }

  function buildRules(rules) { return rules.map(r => ({ find: r.find, replace: r.replace })); }

  /* استبدال داخل فقرة واحدة مع احترام تقسيم Word للنص على أكتر من run */
  function replaceInParagraph(para, rules) {
    const runs = [];
    const rx = /<w:t\b([^>]*?)(\/)?>/g;
    let m;
    while ((m = rx.exec(para))) {
      if (m[2]) continue; // <w:t/> فاضي
      const openEnd = m.index + m[0].length;
      const close = para.indexOf('</w:t>', openEnd);
      if (close < 0) break;
      runs.push({
        attrs: m[1], tagStart: m.index, innerStart: openEnd, innerEnd: close,
        text: decodeXml(para.slice(openEnd, close))
      });
      rx.lastIndex = close + 6;
    }
    if (!runs.length) return { xml: para, count: 0 };
    const full = runs.map(r => r.text).join('');
    if (!full.trim()) return { xml: para, count: 0 };

    const hits = [];
    for (const rule of rules) {
      let from = 0;
      for (;;) {
        const at = full.indexOf(rule.find, from);
        if (at < 0) break;
        hits.push({ start: at, end: at + rule.find.length, value: rule.replace });
        from = at + rule.find.length;
      }
    }
    if (!hits.length) return { xml: para, count: 0 };
    hits.sort((a, b) => a.start - b.start);

    const owner = new Int32Array(full.length);
    let idx = 0;
    for (let i = 0; i < runs.length; i++) for (let j = 0; j < runs[i].text.length; j++) owner[idx++] = i;

    const outText = new Array(runs.length).fill('');
    let i = 0, k = 0, count = 0;
    while (i < full.length) {
      if (k < hits.length && i === hits[k].start) {
        outText[owner[i]] += hits[k].value;
        i = hits[k].end; k++; count++;
      } else { outText[owner[i]] += full[i]; i++; }
    }
    if (!count) return { xml: para, count: 0 };

    let result = '', last = 0;
    for (let r = 0; r < runs.length; r++) {
      result += para.slice(last, runs[r].tagStart);
      let attrs = runs[r].attrs;
      if (!/xml:space/.test(attrs)) attrs += ' xml:space="preserve"';
      result += '<w:t' + attrs + '>' + encodeXml(outText[r]) + '</w:t>';
      last = runs[r].innerEnd + 6;
    }
    result += para.slice(last);
    return { xml: result, count };
  }

  function applyRules(xml, rules) {
    let total = 0, out = '', pos = 0;
    const rx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = rx.exec(xml))) {
      out += xml.slice(pos, m.index);
      const res = replaceInParagraph(m[0], rules);
      out += res.xml;
      total += res.count;
      pos = m.index + m[0].length;
    }
    out += xml.slice(pos);
    return { xml: out, count: total };
  }

  /* عناصر مفتوحة ومقفولة بنفس الاسم مع احترام التداخل */
  function findBlocks(xml, tag) {
    const rx = new RegExp('<' + tag + '\\b[^>]*>|</' + tag + '>', 'g');
    const stack = [];
    const blocks = [];
    let m;
    while ((m = rx.exec(xml))) {
      if (m[0].startsWith('</')) {
        if (stack.length) blocks.push({ start: stack.pop(), end: m.index + m[0].length });
      } else stack.push(m.index);
    }
    blocks.sort((a, b) => a.start - b.start);
    const res = [];
    let lastEnd = -1;
    for (const b of blocks) if (b.start >= lastEnd) { res.push(b); lastEnd = b.end; }
    return res;
  }

  function fragmentText(xml) {
    const parts = [];
    const prx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = prx.exec(xml))) {
      let t = '';
      const trx = /<w:t\b[^>]*>[\s\S]*?<\/w:t>/g;
      let r;
      while ((r = trx.exec(m[0]))) {
        t += decodeXml(r[0].replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''));
      }
      parts.push(t);
    }
    return parts.join(' ').trim();
  }

  function inside(block, ranges) {
    for (const r of ranges) if (block.start >= r.start && block.start < r.end) return true;
    return false;
  }

  function fillDocument(xml, map, values) {
    let filled = 0, left = 0;
    const used = new Set();
    const unknown = new Map();
    const addUnknown = (k) => unknown.set(k, (unknown.get(k) || 0) + 1);
    const rulesFor = (v) => PHRASES.map(p => ({ find: p, replace: String(v) }));

    const rows = findBlocks(xml, 'w:tr');

    // ١) الفقرات اللي برّه صفوف الجداول
    const paraBlocks = findBlocks(xml, 'w:p');
    let out = '', cursor = 0;
    for (const b of paraBlocks) {
      if (inside(b, rows)) continue;
      const frag = xml.slice(b.start, b.end);
      const text = fragmentText(frag);
      if (!PHRASE_RX.test(text)) continue;
      const mm = text.match(/^([\s\S]{2,40}?)\s*[:\uFF1A]/);
      const key = mm ? normalizeLabel(mm[1]) : '';
      const field = key && map.has(key) ? map.get(key) : null;
      const value = field && values[field] ? values[field] : null;
      if (!field || !value) {
        left++;
        addUnknown(key || '(نص حر)');
        continue;
      }
      const res = applyRules(frag, rulesFor(value));
      if (!res.count) { left++; addUnknown(key); continue; }
      used.add(field);
      out += xml.slice(cursor, b.start) + res.xml;
      cursor = b.end;
      filled += res.count;
    }
    out += xml.slice(cursor);
    const stage1 = out;

    // ٢) الصفوف نفسها (التسمية في الخانة اللي قبلها)
    const rows2 = findBlocks(stage1, 'w:tr');
    let out2 = '', cursor2 = 0;
    for (const rb of rows2) {
      const row = stage1.slice(rb.start, rb.end);
      const cells = findBlocks(row, 'w:tc');
      if (!cells.length) continue;
      const info = cells.map(c => {
        const cx = row.slice(c.start, c.end);
        return { start: c.start, end: c.end, xml: cx, text: fragmentText(cx) };
      });
      if (!info.some(c => PHRASE_RX.test(c.text))) continue;

      for (let i = 0; i < info.length; i++) {
        if (!PHRASE_RX.test(info[i].text)) continue;
        let label = '';
        for (let j = i - 1; j >= 0; j--) if (info[j].text) { label = info[j].text; break; }
        if (!label) {
          const mm = info[i].text.match(/^([\s\S]{2,40}?)\s*[:\uFF1A]/);
          if (mm) label = mm[1];
        }
        const key = normalizeLabel(label);
        const field = key && map.has(key) ? map.get(key) : null;
        const value = field && values[field] ? values[field] : null;
        if (field && value) {
          const res = applyRules(info[i].xml, rulesFor(value));
          if (res.count > 0) { info[i].xml = res.xml; filled += res.count; used.add(field); continue; }
        }
        left++;
        addUnknown(key || '(بدون تسمية)');
      }

      let rowOut = '', last = 0;
      for (const c of info) { rowOut += row.slice(last, c.start) + c.xml; last = c.end; }
      rowOut += row.slice(last);
      out2 += stage1.slice(cursor2, rb.start) + rowOut;
      cursor2 = rb.end;
    }
    out2 += stage1.slice(cursor2);
    return { xml: out2, filled, left, unknown, used };
  }

  function parasFromXml(xml) {
    const out = [];
    const prx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = prx.exec(xml))) {
      let t = '';
      const trx = /<w:t\b[^>]*>[\s\S]*?<\/w:t>/g;
      let r;
      while ((r = trx.exec(m[0]))) t += decodeXml(r[0].replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''));
      if (t.trim()) out.push(t);
    }
    return out;
  }

  /* -------------------------- تشغيل مستند -------------------------- */

  /* ---------- هوية الشركة في ترويسة كل مستند ---------- */
  /* الاسم · المشروع · كود المشروع — نص واحد في أول الترويسة، مقاس 8pt رمادي.
     مفيش أي قيمة بتتكتب بالإيد: كلها من مدخلات المشروع. */
  /* فوتر المستند الإنجليزي: تسميات التوقيع بالإنجليزي بدل العربي */
  /* أي توكن متغيّر لسه في النص بيتحوّل لقيمته — المصادر القديمة بتشتغل زي الجديدة */
  function fillTokens(xml, values) {
    const v = values || {};
    const map = {
      'PRJCODE': v.code, 'PROJECT_CODE': v.code, 'CODE': v.code,
      'PROJECTNAME': v.project_name, 'PROJECT_NAME': v.project_name,
      'COMPANY': v.company_ar, 'COMPANY_AR': v.company_ar,
      'SITE': v.site, 'CLIENT': v.client,
      'SAFETY_OFFICER': v.safety_officer, 'PROJECT_MANAGER': v.project_manager
    };
    let out = xml, hit = 0;
    Object.keys(map).forEach(function (k) {
      const val = map[k];
      if (!val) return;
      const rx = new RegExp('\\{\\{\\s*' + k + '\\s*\\}\\}|\\[\\[?' + k + '\\]?\\]', 'g');
      const before = out;
      out = out.replace(rx, escapeXml(String(val)));
      if (out !== before) hit++;
    });
    return { xml: out, hits: hit };
  }
  function englishFooter(xml, editionEn) {
    const pairs = [
      ['أُعدّ: ', 'Prepared by: '],
      ['رُوجع: ', 'Reviewed by: '],
      ['اعتمد: ', 'Approved by: '],
      ['الاسم: .........  التاريخ: .........', 'Name: .........  Date: .........'],
      ['صفحة ', 'Page ']
    ];
    let out = xml;
    pairs.forEach(function (p) { out = out.split(p[0]).join(p[1]); });
    /* اسم الإصدار جوه الفوتر ثابت في القالب بالعربي — يتحوّل للإنجليزي لو الإصدار معروف */
    if (editionEn) out = out.replace(/النسخة\s+\S+?ية/g, editionEn + ' edition');
    return out;
  }
  function identityText(values) {
    const v = values || {};
    return [v.company_ar, v.project_name, v.code]
      .map(x => String(x == null ? '' : x).trim()).filter(Boolean).join(' · ');
  }
  /* ------------------------- لوجو الترويسة ------------------------- */
  /* اللوجو بيتحط في ترويسة كل مستند Word. المصدر: لوجو الشركة لو المستخدم رفعه
     (localStorage sf-logo كـdataURL)، وإلا علامة البرنامج نفسها (icons/icon-192.png).
     بيتم تصغيره لـ96px قبل الحط عشان حجم الحزمة ما يتضخمش ٢٦٣ مرة. */
  let __logoCache;                     // {bytes:Uint8Array, w:int, h:int} أو null
  function userLogoDataUrl() {
    try {
      const v = root.localStorage && localStorage.getItem('sf-logo');
      if (v && /^data:image\/(png|jpeg);base64,/.test(v)) return v;
    } catch (e) {}
    return '';
  }
  async function headerLogo() {
    try { if (root.localStorage && localStorage.getItem('sf-no-logo') === '1') return null; } catch (e) {}
    /* مسار الـworker: الصورة بتوصل جاهزة من الخيط الرئيسي — مفيش canvas هنا */
    if (root.SF_LOGO_BYTES && root.SF_LOGO_BYTES.bytes) return root.SF_LOGO_BYTES;
    if (__logoCache !== undefined) return __logoCache;
    __logoCache = null;
    try {
      let src = userLogoDataUrl();
      let bmp;
      if (src) {
        bmp = await createImageBitmap(await (await fetch(src)).blob());
      } else {
        const r = await fetch('icons/icon-192.png', { cache: 'force-cache' });
        if (!r.ok) return __logoCache;
        bmp = await createImageBitmap(await r.blob());
      }
      const H = 96, W = Math.max(1, Math.round(H * bmp.width / bmp.height));
      const cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      cv.getContext('2d').drawImage(bmp, 0, 0, W, H);
      const blob = await new Promise(function (res) { cv.toBlob(res, 'image/png'); });
      if (!blob) return __logoCache;
      const bytes = new Uint8Array(await blob.arrayBuffer());
      __logoCache = { bytes: bytes, w: W, h: H };
    } catch (e) { __logoCache = null; }
    return __logoCache;
  }
  /* اللوجو عائم (anchor) مش inline — عشان ما يزوّدش ارتفاع سطر الترويسة
     وما يغيّرش ترقيم الصفحات. بيتحط على ناحية النهاية من الهامش (شمال في RTL)
     في المساحة الفاضية جانب سطر الهوية. EMU = بكسل × 9525 */
  function logoAnchorRun(relId, w, h) {
    const H = 20, W = Math.max(1, Math.round(H * w / h));
    const cx = W * 9525, cy = H * 9525;
    return '<w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0"'
      + ' relativeHeight="251658240" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1">'
      + '<wp:simplePos x="0" y="0"/>'
      + '<wp:positionH relativeFrom="margin"><wp:align>left</wp:align></wp:positionH>'
      + '<wp:positionV relativeFrom="paragraph"><wp:posOffset>0</wp:posOffset></wp:positionV>'
      + '<wp:extent cx="' + cx + '" cy="' + cy + '"/>'
      + '<wp:effectExtent l="0" t="0" r="0" b="0"/>'
      + '<wp:wrapNone/>'
      + '<wp:docPr id="9001" name="SF Logo"/>'
      + '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
      + '<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
      + '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">'
      + '<pic:nvPicPr><pic:cNvPr id="9001" name="SF Logo"/><pic:cNvPicPr/></pic:nvPicPr>'
      + '<pic:blipFill><a:blip r:embed="' + relId + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
      + '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm>'
      + '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>'
      + '</a:graphicData></a:graphic></wp:anchor></w:drawing></w:r>';
  }
  /* بيرجّع الترويسة بعد ما يحط اللوجو أول سطر (بداية السطر = يمين في RTL) */
  function stampHeader(xml, logo) {
    if (!logo || !xml || xml.indexOf('name="SF Logo"') >= 0) return xml;
    const m = xml.match(/<w:p\b[^>]*>/);
    if (!m) return xml;
    const at = m.index + m[0].length;
    const rest = xml.slice(at);
    const ppr = rest.match(/^<w:pPr>[\s\S]*?<\/w:pPr>/);
    const ins = ppr ? ppr[0].length : 0;
    return xml.slice(0, at + ins) + logoAnchorRun('rIdSfLogo1', logo.w, logo.h) + xml.slice(at + ins);
  }

  function prependIdentity(xml, values) {
    const txt = identityText(values);
    if (!txt || !xml) return xml;
    const esc = escapeXml(txt);
    if (xml.indexOf(esc) >= 0) return xml;
    const rpr = '<w:rPr><w:rFonts w:cs="Arial"/><w:sz w:val="16"/><w:szCs w:val="16"/><w:color w:val="44546A"/></w:rPr>';
    const para = '<w:p><w:pPr><w:bidi/><w:spacing w:after="0"/><w:jc w:val="right"/>' + rpr + '</w:pPr>'
      + '<w:r>' + rpr + '<w:t xml:space="preserve">' + esc + '</w:t></w:r></w:p>';
    const m = xml.match(/<w:(?:hdr|ftr)\b[^>]*>/);
    if (!m) return xml;
    const at = m.index + m[0].length;
    return xml.slice(0, at) + para + xml.slice(at);
  }
  /* الترويسة: الهوية سطر مستقل فوق سطر المستند — رانز + فاصل سطر جوه أول فقرة،
     عشان الترتيب والمحاذاة يفضلوا زي سطر المستند نفسه مهما كان اتجاه الصفحة. */
  function inlineIdentity(xml, values) {
    const txt = identityText(values);
    if (!txt || !xml) return xml;
    const esc = escapeXml(txt);
    if (xml.indexOf(esc) >= 0) return xml;
    const rpr = '<w:rPr><w:rFonts w:cs="Arial"/><w:sz w:val="16"/><w:szCs w:val="16"/><w:color w:val="44546A"/></w:rPr>';
    const runs = '<w:r>' + rpr + '<w:t xml:space="preserve">' + esc + '</w:t></w:r><w:r><w:br/></w:r>';
    const m = xml.match(/<w:p\b[^>]*>/);
    if (!m) return prependIdentity(xml, values);
    const at = m.index + m[0].length;
    const rest = xml.slice(at);
    const ppr = rest.match(/^<w:pPr>[\s\S]*?<\/w:pPr>/);
    const ins = ppr ? ppr[0].length : 0;
    return xml.slice(0, at + ins) + runs + xml.slice(at + ins);
  }


  async function processDocx(srcBytes, map, values, code, ownCode, footerLang, editionEn) {
    const entries = await unzip(srcBytes);
    const outEntries = [];
    let filled = 0, left = 0, codes = 0, docHtml = '', glimpse = '', logoUsed = false;
    const unknown = new Map();
    const used = new Set();
    for (const e of entries) {
      const isDoc = e.name === 'word/document.xml';
      const isHF = /^word\/(header|footer)\d*\.xml$/.test(e.name);
      if (!isDoc && !isHF) { outEntries.push(e); continue; }
      let xml = dec.decode(e.data);
      if (isDoc) {
        const res = fillDocument(xml, map, values);
        xml = res.xml;
        if (root.SF_DOCX) {
          const r = root.SF_DOCX.docxToHtml(xml);
          docHtml = r.html;
          glimpse = root.SF_DOCX.docxToHtml(xml, 12).html;
        } else {
          docHtml = parasFromXml(xml).map(t => '<p>' + t + '</p>').join('');
          glimpse = docHtml;
        }
        filled += res.filled; left += res.left;
        for (const k of res.used) used.add(k);
        for (const [k, v] of res.unknown) unknown.set(k, (unknown.get(k) || 0) + v);
      }
      if (isHF && xml.indexOf('PRJCODE') >= 0) {
        const res2 = applyRules(xml, [{ find: 'PRJCODE', replace: code }]);
        xml = res2.xml;
        codes += res2.count;
      }
      /* كود المشروع التجريبي المحفور في القالب — لازم يتحول لكود المشروع الحقيقي */
      if (isHF && code && String(code) !== 'PRJ-DEMO-001' && xml.indexOf('PRJ-DEMO-001') >= 0) {
        const b4 = xml;
        xml = xml.split('PRJ-DEMO-001').join(escapeXml(String(code)));
        if (xml !== b4) codes += 1;
      }
      /* لوجو الترويسة — مرة واحدة لكل مستند */
      if (/^word\/header\d*\.xml$/.test(e.name)) {
        xml = stampHeader(xml, await headerLogo());
        if (xml.indexOf('name="SF Logo"') >= 0) logoUsed = true;
      }
      if (isHF && /^word\/header\d*\.xml$/.test(e.name)) {
        xml = inlineIdentity(xml, values);
      }
      if (isHF && /^word\/footer\d*\.xml$/.test(e.name)) {
        xml = prependIdentity(xml, values);
        if (footerLang === 'en') xml = englishFooter(xml, editionEn);
      }
      if (isHF) {
        const ft = fillTokens(xml, values);
        if (ft.hits) { xml = ft.xml; }
      }
      if (isHF && ownCode) {
        // كود المستند في الترويسة/التذييل لازم يطابق كود اسم الملف (EG-HSE-FRM-001 مش HSE-FRM-001)
        const tail = ownCode.replace(/^[A-Z]{2,4}-HSE-/, 'HSE-');
        if (tail !== ownCode) {
          const pre = ownCode.slice(0, ownCode.length - tail.length);
          const rx = new RegExp('(?<!' + pre + ')' + tail, 'g');
          const before = xml;
          xml = xml.replace(rx, ownCode);
          if (xml !== before) codes += 1;
        }
      }
      outEntries.push({ name: e.name, data: enc.encode(xml) });
    }
    /* اللوجو: ملف الصورة + علاقة الترويسة + نوع المحتوى — تلاتتهم لازمة مع بعض */
    if (logoUsed) {
      const logo = await headerLogo();
      const mediaName = 'word/media/sf-logo.png';
      if (!outEntries.some(x => x.name === mediaName)) {
        outEntries.push({ name: mediaName, data: logo.bytes });
      }
      const relsName = 'word/_rels/header1.xml.rels';
      const relEntry = outEntries.find(x => x.name === relsName);
      const relXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + '<Relationship Id="rIdSfLogo1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/sf-logo.png"/>'
        + '</Relationships>';
      if (!relEntry) outEntries.push({ name: relsName, data: enc.encode(relXml) });
      else {
        const old = dec.decode(relEntry.data);
        if (old.indexOf('rIdSfLogo1') < 0) {
          const merged = old.replace('</Relationships>',
            '<Relationship Id="rIdSfLogo1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/sf-logo.png"/></Relationships>');
          relEntry.data = enc.encode(merged);
        }
      }
      const ctEntry = outEntries.find(x => x.name === '[Content_Types].xml');
      if (ctEntry) {
        const ct = dec.decode(ctEntry.data);
        if (!/Extension="png"/i.test(ct)) {
          ctEntry.data = enc.encode(ct.replace('<Types', '<Types').replace(/(<Types[^>]*>)/, '$1<Default Extension="png" ContentType="image/png"/>'));
        }
      }
    }
    const bytes = await zip(outEntries);
    return { bytes, filled, left, codes, unknown, docHtml, glimpse, used: [...used], logo: logoUsed };
  }

  /* ------------------------- xlsx + معاينة ------------------------- */
  function colName(n) {
    let s = '';
    n++;
    while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }
  function sheetXml(rows, widths) {
    let sb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"/></sheetViews>';
    if (widths) {
      sb += '<cols>';
      widths.forEach((w, i) => { sb += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; });
      sb += '</cols>';
    }
    sb += '<sheetData>';
    rows.forEach((row, r) => {
      sb += '<row r="' + (r + 1) + '">';
      row.forEach((v, c) => {
        if (v === null || v === undefined || v === '') return;
        const ref = colName(c) + (r + 1);
        if (typeof v === 'number') sb += '<c r="' + ref + '"><v>' + v + '</v></c>';
        else sb += '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + escapeXml(v) + '</t></is></c>';
      });
      sb += '</row>';
    });
    sb += '</sheetData></worksheet>';
    return sb;
  }
  async function writeXlsx(sheets) {
    const enc8 = enc;
    let ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>';
    sheets.forEach((s, i) => { ct += '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; });
    ct += '</Types>';
    let tags = '', rels = '';
    sheets.forEach((s, i) => {
      tags += '<sheet name="' + escapeXml(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>';
      rels += '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>';
    });
    const entries = [
      { name: '[Content_Types].xml', data: enc8.encode(ct) },
      { name: '_rels/.rels', data: enc8.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>') },
      { name: 'xl/workbook.xml', data: enc8.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + tags + '</sheets></workbook>') },
      { name: 'xl/_rels/workbook.xml.rels', data: enc8.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + '</Relationships>') }
    ];
    sheets.forEach((s, i) => entries.push({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml', data: enc8.encode(sheetXml(s.rows, s.widths)) }));
    return zip(entries);
  }

  async function docxParagraphs(bytes) {
    const entries = await unzip(bytes);
    const doc = entries.find(e => e.name === 'word/document.xml');
    if (!doc) return [];
    const xml = dec.decode(doc.data);
    const out = [];
    const prx = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
    let m;
    while ((m = prx.exec(xml))) {
      let t = '';
      const trx = /<w:t\b[^>]*>[\s\S]*?<\/w:t>/g;
      let r;
      while ((r = trx.exec(m[0]))) t += decodeXml(r[0].replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''));
      if (t.trim()) out.push(t);
    }
    return out;
  }

  const docMeta = (name) => {
    const base = name.replace(/\.(docx|xlsx|pdf)$/i, '');
    const codeM = base.match(/\b([A-Z]{2,6}(?:-[A-Z0-9]{2,8}){1,4})\b/);
    const docCode = codeM ? codeM[1] : '';
    const revM = base.match(/\bRev\s*0*(\d+)\b/i);
    const rev = revM ? 'Rev ' + String(revM[1]).padStart(2, '0') : '';
    let title = base;
    if (docCode) title = title.split(docCode).join(' ');
    if (revM) title = title.split(revM[0]).join(' ');
    for (let n = 0; n < 4; n++) title = title.replace(/\s*[\u2014\u2013-]\s*$/, '').replace(/^\s*[\u2014\u2013-]\s*/, '');
    title = title.replace(/\s{2,}/g, ' ').trim();
    if (!title) title = docCode;
    return { base, docCode, rev, title };
  };

  async function buildPreview(docs, idxRows, edition, company, stamp, fieldLabels, lang, fieldKeys) {
    const EN = lang === 'en';
    const L = EN ? {
      title: 'Preview ', h1: 'Preview — edition ', docsInIndex: ' documents in the index',
      docsFull: ' documents in full', note: 'This preview shows the overall layout — the finished file keeps its printed fonts.',
      sec1: '1. Full index', sec2: '2. Start of every document', sec3: '3. Full documents',
      sec2sub: 'Same formatting: tables as tables, headings as headings',
      sec3sub: 'From the first line to the last',
      lead: 'This is not an image and not extracted text: the same Word structure — cells in their tables, borders, shading and font sizes as in the file.',
      thNo: 'No.', thCode: 'Code', thTitle: 'Document', thRev: 'Revision', thFolder: 'Folder',
      papernote: 'Header and footer are not shown here. The file itself in the documents folder keeps its full formatting and fonts.',
      foot: 'On-screen preview only. No Word or Excel file is downloaded from here.',
      skipExcel: 'Excel file — opens from the archive folder.', skipPdf: 'Official legal text (PDF) — copied as is.'
    } : {
      title: 'معاينة ', h1: 'معاينة إصدار ', docsInIndex: ' مستندًا في الفهرس',
      docsFull: ' مستندات كاملة', note: 'المعاينة للشكل العام — الملف النهائي بخطوطه المطبوعة.',
      sec1: '١. الفهرس الكامل', sec2: '٢. أول جزء من كل مستند', sec3: '٣. مستندات كاملة',
      sec2sub: 'بالتنسيق نفسه: جداول كجداول وعناوين كعناوين', sec3sub: 'من أول سطر لآخر سطر',
      lead: 'دي مش صورة ولا نص مسحوب: نفس هيكل ملف Word — الخلايا في جداولها، الحدود والتظليل وأحجام الخطوط زي الملف.',
      thNo: 'م', thCode: 'الكود', thTitle: 'اسم المستند', thRev: 'المراجعة', thFolder: 'المجلد',
      papernote: 'الترويسة والتذييل مش معروضين هنا. الملف نفسه في مجلد المستندات فيه تنسيقه وخطوطه كاملة.',
      foot: 'معاينة للعرض على الشاشة. مفيش ملف Word أو Excel بيتنزّل من هنا.',
      skipExcel: 'ملف Excel — يُفتح من مجلد الأرشيف.', skipPdf: 'قانون رسمي PDF — منقول كما هو.'
    };
    const core = ['POL', 'PLN', 'RA', 'PTW', 'TRN', 'INC', 'ERP', 'PEN'];
    const picked = [];
    for (const k of core) {
      const hit = docs.find(d => d.code.toUpperCase().indexOf(k) >= 0 && picked.indexOf(d) < 0);
      if (hit) picked.push(hit);
    }
    for (const d of docs) { if (picked.length >= 10) break; if (picked.indexOf(d) < 0) picked.push(d); }

    const CSS = [
      'body{margin:0;background:#f4f1ea;color:#16202B;font-family:"Segoe UI",Tahoma,"Noto Naskh Arabic","Arial",sans-serif;line-height:1.7}',
      '.wrap{max-width:980px;margin:0 auto;padding:34px 22px 120px}',
      'h1{font-size:25px;margin:0 0 6px}.sub{color:#6b6b70;font-size:13.5px}',
      'h2{font-size:19px;margin:38px 0 8px;padding-top:16px;border-top:1px solid #e2ddd2}',
      'h2 small{font-size:12.5px;font-weight:400;color:#7c7c82;margin-inline-start:8px}',
      '.lead{font-size:13px;color:#5c6672;margin:0 0 12px}',
      'table.idx{width:100%;border-collapse:collapse;font-size:12.5px;background:#fff;table-layout:fixed}',
      'table.idx th,table.idx td{border:1px solid #e6e2da;padding:6px 8px;text-align:right;vertical-align:top}',
      'table.idx th{background:#f2efe9}',
      'table.idx th.c,table.idx td.c{text-align:center}',
      'table.idx td.num{font-variant-numeric:tabular-nums;color:#5c6672}',
      'table.idx td.fold{font-size:11.5px;line-height:1.45;word-break:break-word;color:#4a5a6b}',
      '.code{color:#3d4b58;font-size:11px;font-family:"Consolas","Courier New",monospace;letter-spacing:0}',
      '.docbar{display:flex;align-items:baseline;gap:10px;margin:26px 0 8px;flex-wrap:wrap}',
      '.docbar .t{font-size:15px;font-weight:700}',
      '.docbar .m{font-size:11.5px;color:#7c7c82}',
      '.paper{background:#fff;border:1px solid #e2ddd2;border-radius:8px;padding:34px 32px;margin:0 0 10px;box-shadow:0 2px 12px rgba(20,25,35,.06);direction:rtl}',
      '.paper .p{margin:0 0 7px;font-size:10.5pt;line-height:1.65;text-align:right}',
      '.paper .p.empty{height:4px;margin:0}',
      '.paper table.dt{width:100%;border-collapse:collapse;margin:8px 0 14px;table-layout:fixed}',
      '.paper table.dt td{padding:var(--dtpv,0px) var(--dtph,7px);vertical-align:top;font-size:9pt;line-height:1.5;word-wrap:break-word;overflow-wrap:anywhere;border-top:var(--dth,var(--dtb,0));border-bottom:var(--dth,var(--dtb,0));border-inline-start:var(--dtv,var(--dtb,0));border-inline-end:var(--dtv,var(--dtb,0))}',
      '.paper table.dt td p{margin:0 0 3px}',
      '.paper table.dt td p:last-child{margin:0}',
      '.papernote{font-size:11.5px;color:#8a8a90;margin:0 0 26px}',
      '.paper.pvskip{color:#6b6b70;font-size:13px;padding:26px 28px;background:#fbf9f4;border-style:dashed}',
      '.pvnote{display:inline-block;margin:10px 0 0;padding:7px 12px;border-radius:8px;background:#FBF3E2;border:1px solid #EBDCBB;color:#7A6431;font-size:12px}',
      '.wm{position:fixed;inset:0;pointer-events:none;z-index:9;display:flex;align-items:center;justify-content:center}',
      '.wm span{font-size:42px;color:rgba(15,107,92,.07);transform:rotate(-24deg);font-weight:800;white-space:nowrap}',
      '.pvbar{position:sticky;top:0;z-index:20;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#fbf8f1;border:1px solid #e2ddd2;border-radius:10px;padding:9px 11px;margin:12px 0 4px;font-size:12.5px}',
      '.pvbar select,.pvbar input{padding:6px 8px;border-radius:8px;border:1px solid #ddd6c8;background:#fff;font-family:inherit;font-size:12.5px}',
      '.pvbar .c{color:#5c6672}.pvbar .c b{color:#16202B}',
      '.doc.hide,.idxrow.hide{display:none}',
      '@media print{body{display:none}}',
      '@media (max-width:700px){',
      '.wrap{padding:18px 12px 90px}',
      'h1{font-size:20px}',
      'table.idx{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}',
      'table.idx thead,table.idx tbody,table.idx tr{display:table;width:100%;table-layout:fixed}',
      '.paper{padding:16px 12px;overflow-x:auto;-webkit-overflow-scrolling:touch}',
      '.paper table.dt{min-width:560px}',
      '.docbar{gap:6px}',
      '.pvbar{position:sticky;top:0}',
      '}'
    ].join('');

    let s = '<!doctype html><html lang="' + (EN ? 'en' : 'ar') + '" dir="' + (EN ? 'ltr' : 'rtl') + '"><head><meta charset="utf-8"><title>' + L.title + escapeXml(edition) + '</title><style>' + CSS + '</style></head><body>';
    s += '<div class="wm"><span>معاينة · ' + escapeXml(company) + ' · ' + stamp + '</span></div><div class="wrap">';
    s += '<h1>' + L.h1 + escapeXml(edition) + '</h1>';
    s += '<div class="sub">' + escapeXml(company) + ' — ' + stamp + ' · ' + idxRows.length + L.docsInIndex + '</div>';

    s += '<div class="pvnote">' + L.note + '</div>';
    s += '<h2>' + L.sec1 + ' \u2014 <small>' + idxRows.length + L.docsInIndex + '</small></h2>';
    s += '<table class="idx"><colgroup><col style="width:44px"><col style="width:118px"><col><col style="width:92px"><col style="width:230px"></colgroup>' +
         '<thead><tr><th class="c">' + L.thNo + '</th><th class="c">' + L.thCode + '</th><th>' + L.thTitle + '</th><th class="c">' + L.thRev + '</th><th>' + L.thFolder + '</th></tr></thead><tbody>';
    idxRows.forEach(r => {
      s += '<tr><td class="c num">' + r.seq + '</td><td class="c code" dir="auto">' + escapeXml(r.code) +
           '</td><td>' + escapeXml(r.title) + '</td><td class="c code" dir="auto">' + escapeXml(r.rev || '') +
           '</td><td class="fold" dir="auto">' + escapeXml(r.folder) + '</td></tr>';
    });
    s += '</tbody></table>';

    const present = [];
    docs.forEach(d => (d.fields || []).forEach(k => { if (present.indexOf(k) < 0) present.push(k); }));
    const labels = fieldLabels || {};
    s += '<h2>' + L.sec2 + ' \u2014 <small>' + L.sec2sub + '</small></h2>';

    s += '<p class="lead">' + L.lead + '</p>';
    const byCode = {};
    docs.forEach(d => { byCode[d.code] = d; });
    for (const r of idxRows) {
      const d = byCode[r.code];
      const demoLocked = !!(root.SF_DEMO && root.SF_DEMO.real_codes && root.SF_DEMO.real_codes.indexOf(r.code) < 0);
      const _fk = (fieldKeys && fieldKeys[r.code]) || (d && (d.k || d.fields)) || [];
      s += '<div class="doc' + (demoLocked ? ' demo-locked' : '') + '" data-k="' + escapeXml(_fk.join(' ')) + '">';
      s += '<div class="docbar"><span class="t">' + escapeXml(r.title) + '</span><span class="m code" dir="ltr">' + escapeXml(r.code) + '</span><span class="m">· ' + escapeXml(r.folder) + '</span>' +
           (demoLocked ? '<span class="m demo-tag">نسخة تجربة</span>' : '') + '</div>';
      if (demoLocked) s += '<div class="paper pvskip demo-lockmsg">نسخة تجربة — المستند ده مش متاح. النسخة التجريبية فيها ٥ مستندات مفتوحة.</div>';
      else if (d) s += '<div class="paper">' + d.glimpse + '</div>';
      else {
        const why = r.type === 'Excel' ? L.skipExcel : L.skipPdf;
        s += '<div class="paper pvskip">' + why + '</div>';
      }
      s += '</div>';
    }

    s += '<h2>' + L.sec3 + ' \u2014 <small>' + L.sec3sub + '</small></h2>';
    for (const d of picked) {
      s += '<div class="docbar"><span class="t">' + escapeXml(d.title) + '</span><span class="m code" dir="ltr">' + escapeXml(d.code) + '</span><span class="m">· ' + escapeXml(d.folder) + '</span></div>';
      s += '<div class="paper">' + d.html + '</div>';
      s += '<p class="papernote">' + L.papernote + '</p>';
    }
    s += '<p class="sub" style="margin-top:36px">' + L.foot + '</p></div>';
    s += '</body></html>';
    return s;
  }


  /* ---- إجماليات مستند الفهرس: تتكتب من الملفات المولّدة، مش نص ثابت ---- */
  function paraPlain(para) {
    return (para.match(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g) || [])
      .map(t => decodeXml(t.replace(/^<w:t\b[^>]*>/, '').replace(/<\/w:t>$/, ''))).join('');
  }
  function setParaText(para, text) {
    let first = true;
    return para.replace(/<w:t\b([^>]*?)(\/)?>([\s\S]*?)<\/w:t>/g, function (all, attrs, selfClose, inner) {
      if (selfClose) return all;
      let a = attrs;
      if (!/xml:space/.test(a)) a += ' xml:space="preserve"';
      if (first) { first = false; return '<w:t' + a + '>' + encodeXml(text) + '</w:t>'; }
      return '<w:t' + a + '></w:t>';
    });
  }
  function rewriteIndexTotals(xml, total, folders, isIndex, ownCode, deliveredNames) {
    const CODE_RE = /(?:[A-Z]{2,3}-)?HSE-[A-Z]{2,5}-[A-Z0-9-]+|(?:KSA|UAE|OMN|EG|KWT|QAT)-[A-Z]{3}-\d{3}|RAMS-[A-Z]{2,4}-\d{3}/;
    if (isIndex && deliveredNames && deliveredNames.length) {
      // صف بيشاور على مستند مش موجود في الحزمة (زي ملحق قانون PDF مش متنقل) — يتشال
      // عشان عدد الصفوف = عدد المستندات المسلَّمة بالظبط
      xml = xml.replace(/<w:tr\b[\s\S]*?<\/w:tr>/g, function (row) {
        const txt = row.replace(/<[^>]+>/g, '');
        const m = txt.match(CODE_RE);
        if (!m) return row;
        const found = deliveredNames.some(function (n) { return n.indexOf(m[0]) >= 0; });
        return found ? row : '';
      });
    }
    if (isIndex) {
      // صف «الإجمالي» في جدول المستندات: عدد المستندات = العدّاد، وخلية الصفحات تتشال
      xml = xml.replace(/<w:tr\b[\s\S]*?<\/w:tr>/g, function (row) {
        const cells = row.match(/<w:tc\b[\s\S]*?<\/w:tc>/g) || [];
        if (!cells.length) return row;
        const texts = cells.map(function (c) { return paraPlain(c).replace(/[\u200e\u200f]/g, '').trim(); });
        const at = texts.indexOf('الإجمالي');
        if (at < 0) return row;
        let seen = 0;
        let out = row;
        cells.forEach(function (cell) {
          const t = paraPlain(cell).replace(/[\u200e\u200f]/g, '').trim();
          if (!/^\d[\d,]*$/.test(t)) return;
          seen++;
          const repl = (seen === 1) ? ('\u0001' + total) : '';
          const newCell = cell.replace(/<w:p\b[\s\S]*?<\/w:p>/, function (para) { return setParaText(para, repl); });
          out = out.replace(cell, newCell);
        });
        return out;
      });
    }
    return xml.replace(/<w:p\b[\s\S]*?<\/w:p>/g, function (para) {
      const txt = paraPlain(para);
      if (!txt.trim()) return para;
      if (txt.charAt(0) === '\u0001') return para; // خلية الإجمالي المحسوبة — متلمسهاش
      const t = txt.replace(/[\u200e\u200f]/g, '');
      // «261 مستندًا في 16 مجلدًا — 185 جاهزًا و76 نموذجًا، ومجموع الصفحات 566 صفحة.»
      if (/مستند/.test(t) && /مجلد/.test(t) && /(جاهز|نموذج)/.test(t) && /\d/.test(t)) {
        return setParaText(para, total + ' مستندًا في ' + folders + ' مجلدًا.');
      }
      // «... 566 مستندًا، 583 صفحة.» — العدد يتحسب، والصفحات تتشال
      const cnt = t.match(/\d+\s*مستند[ًا]*\s*[،,]\s*\d+\s*صفحة/);
      if (cnt) {
        let nt = txt.replace(/\d+\s*مستند[ًا]*\s*[،,]\s*\d+\s*صفحة/, total + ' مستندًا');
        nt = nt.replace(/\s*وعدد صفحاتها\s*[.،]?/, '').replace(/\.\.+$/, '.').replace(/\s+$/, '');
        return setParaText(para, nt);
      }
      // خلية إجمالي في جدول الوحدات: «260 مستندًا» لوحدها = عدّاد الإصدار
      if (/^\s*\d[\d,]*\s*مستند[ًا]*\s*$/.test(t)) {
        return setParaText(para, total + ' مستندًا');
      }
      // «الإجمالي … N مستندًا» = عدّاد الإصدار بالظبط
      if (/الإجمالي/.test(t) && /مستند/.test(t)) {
        const n = t.match(/\d[\d,]*/);
        if (n) return setParaText(para, txt.replace(n[0], String(total)));
      }
      // صفوف «عدد الصفحات» في المستندات الفردية بتفضل زي ما هي — ممنوع نلمسها
      // كود المستند جوّه نصه لازم يطابق كود اسم الملف (KSA-HSE-CHG-001 مش HSE-CHG-001)
      if (ownCode) {
        const tail = ownCode.replace(/^[A-Z]{2,4}-HSE-/, 'HSE-');
        const pre = ownCode.slice(0, ownCode.length - tail.length);
        if (tail !== ownCode && t.indexOf(tail) >= 0) {
          // بس لو مش متسبوق بالبادئة أصلًا (ممنوع EG-EG-HSE-...)
          const rx = new RegExp('(?<!' + pre + ')' + tail, 'g');
          if (rx.test(txt)) return setParaText(para, txt.replace(rx, ownCode));
        }
      }
      // «203 ملفًا» = أرشيف سابق، يتكتب كتاريخ مش كرقم حالي
      if (/203\s*ملف/.test(t)) {
        return setParaText(para, txt.replace(/203\s*ملف[ًا]*/g, 'الأرشيف السابق Rev 03'));
      }
      // سطر أرشيف قديم مكتوب كأنه الحالي
      if (/^\s*[\d,]+\s*ملف[ًا]*\s*=/.test(t) || /\d+\s*Word\s*\+\s*\d+\s*Excel/.test(t)) return setParaText(para, '');
      return para;
    }).replace(/\u0001/g, '');
  }

  /* ------------------------- ختم PDF باسم العميل ------------------------- */
  /* الشريط بيترسم صورة على canvas (عشان العربي يتشكّل صح) وبيتحط على كل صفحة بـpdf-lib.
     مفيش تحويل ولا لمس لنصوص القالب — بس شريط فوق. */
  /* pdf-lib ٢٠٧ كيلو مضغوط — بيتحمّل عند أول توليد PDF، مش عند فتح البرنامج */
  function ensurePdfLib() {
    if (root.PDFLib) return Promise.resolve(root.PDFLib);
    if (root.__sfPdfLibLoading) return root.__sfPdfLibLoading;
    root.__sfPdfLibLoading = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'js/vendor-pdf-lib.js';
      s.onload = function () { res(root.PDFLib); };
      s.onerror = function () { rej(new Error('pdf-lib load failed')); };
      document.head.appendChild(s);
    });
    return root.__sfPdfLibLoading;
  }

  async function stampPdf(bytes, bandPng, pages) {
    await ensurePdfLib();
    const PL = root.PDFLib;
    if (!PL || !bandPng) return bytes;
    const doc = await PL.PDFDocument.load(bytes);
    const img = await doc.embedPng(bandPng);
    const list = doc.getPages();
    for (let i = 0; i < list.length; i++) {
      const pg = list[i];
      const w = pg.getWidth(), h = pg.getHeight();
      const bw = Math.min(w - 36, w), bh = bw * img.height / img.width;
      pg.drawImage(img, { x: 18, y: h - bh - 4, width: bw - 36, height: bh });
    }
    return await doc.save();
  }

  /* --------------------------- التشغيل الكامل --------------------------- */
  /* archive: [{path, data}] حيث path = "مصر/01-.../ملف.docx" */
  async function run(opts) {
    const { archive, edition, values, labelMap, onProgress } = opts;
    const stamp = new Date().toLocaleString('en-GB', { hour12: false }).replace(',', '');
    const isoStamp = new Date().toISOString().slice(0, 10) + ' ' + new Date().toTimeString().slice(0, 5);
    const safeCode = String(values.code).replace(/[\\/:*?"<>|]/g, '-');
    const prefix = edition + '/';
    const only = root.SF_ONLY_CODES || null;   // حزمة مشروع: المطلوبة بس (root = window في الصفحة و self في الـworker)
    const files = archive.filter(f => f.path.startsWith(prefix)).map(f => ({ ...f, rel: f.path.slice(prefix.length) }));
    /* هل مكتبة نسخ PDF موجودة في النسخة اللي شغالة؟ لو مش موجودة لازم العميل يعرف، مش ياخد Word في صمت */
    const pdfAvail = !!(opts.pdfs && opts.pdfs.size);
    if (only && only.length) {
      const keep = new Set(only);
      for (let i = files.length - 1; i >= 0; i--) {
        const nm = files[i].rel.slice(files[i].rel.lastIndexOf('/') + 1);
        const cd = docMeta(nm).docCode;
        if (!keep.has(cd)) files.splice(i, 1);
      }
    }
    files.sort((a, b) => a.rel.localeCompare(b.rel));

    const map = new Map();
    for (const k of Object.keys(labelMap)) map.set(normalizeLabel(k), labelMap[k]);

    const rows = [['م', 'الكود', 'اسم المستند', 'المراجعة', 'المجلد', 'النوع', 'خانات مملوءة', 'سايبها زي ما هي', 'ملاحظات']];
    const docs = [];
    const idxRows = [];
    const outEntries = [];
    let seq = 0, docxCount = 0, xlsxCount = 0, copied = 0, pdfOnly = 0, pdfCount = 0, pdfFail = 0, xlsxFromExcel = 0;
    const pdfMissing = [];
    let totalFilled = 0, totalLeft = 0, withCode = 0;
    const leftLabels = new Map();
    let done = 0;

    for (const f of files) {
      const folder = f.rel.includes('/') ? f.rel.slice(0, f.rel.lastIndexOf('/')) : '';
      const name = f.rel.slice(f.rel.lastIndexOf('/') + 1);
      const meta = docMeta(name);
      if (/\.docx$/i.test(name)) {
        docxCount++;
        if (!f.data || f.data.length === 0) {
          // نسخة تجربة: المستند موجود بالاسم والكود لكن محتواه مش في الملف
          seq++;
          rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'Word', 0, 0, 'نسخة تجربة — مقفول']);
          idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'Word' });
          done++;
          continue;
        }
        const res = await processDocx(f.data, map, values, values.code, meta.docCode, opts.footerLang, opts.editionEn);
        totalFilled += res.filled; totalLeft += res.left;
        if (res.codes > 0) withCode++;
        for (const [k, v] of res.unknown) leftLabels.set(k, (leftLabels.get(k) || 0) + v);
        /* نسخة PDF مختومة — لو المستند ليه PDF في المكتبة.
           في الوضع الافتراضي (من غير علم Word) الحزمة بتطلع PDF بس؛
           والمستند اللي مالهوش PDF بيتحط كـWord مع تنبيه في النتيجة. */
        let pdfAdded = false;
        if (opts.pdfs && opts.pdfs.size) {
          const pdfRel = f.rel.replace(/\.docx$/i, '.pdf');
          const src = opts.pdfs.get(pdfRel);
          if (src) {
            try {
              const stamped = await stampPdf(src, opts.band);
              outEntries.push({ name: safeCode + '/' + pdfRel, data: stamped });
              pdfCount++;
              pdfAdded = true;
            } catch (e) { pdfFail++; }
          } else { pdfMissing.push(pdfRel); }
        }
        if (!opts.pdfOnly || !pdfAdded) outEntries.push({ name: safeCode + '/' + f.rel, data: res.bytes });
        const notes = res.codes === 0 ? 'مفيش خانة كود في المستند' : '';
        seq++;
        rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'Word', res.filled, res.left, notes]);
        docs.push({ seq, code: meta.docCode, title: meta.title, folder, html: res.docHtml, glimpse: res.glimpse, fields: res.used });
        idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'Word' });
      } else if (/\.xlsx$/i.test(name)) {
        xlsxCount++;
        /* الإكسل كمان له PDF مختوم — العميل اللي دافع بياخد كل مستند مطبوع */
        let xlsxPdf = false;
        if (opts.pdfs && opts.pdfs.size) {
          /* الإكسل له PDF من الإكسل نفسه باسم واضح، ولو مش موجود نرجع لاسم المستند */
          const xlRel = f.rel.replace(/\.xlsx$/i, ' - Excel.pdf');
          const pdfRel = opts.pdfs.has(xlRel) ? xlRel : f.rel.replace(/\.xlsx$/i, '.pdf');
          const src = opts.pdfs.get(pdfRel);
          if (src) xlsxFromExcel++;
          if (src) {
            try {
              const stamped = await stampPdf(src, opts.band);
              outEntries.push({ name: safeCode + '/' + pdfRel, data: stamped });
              pdfCount++; xlsxPdf = true;
            } catch (e) { pdfFail++; }
          } else { pdfMissing.push(pdfRel); }
        }
        if (!opts.pdfOnly || !xlsxPdf) outEntries.push({ name: safeCode + '/' + f.rel, data: f.data });
        seq++;
        rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'Excel', 0, 0, 'Excel منقول زي ما هو']);
        idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'Excel' });
      } else if (/\.pdf$/i.test(name)) {
        copied++;
        outEntries.push({ name: safeCode + '/' + f.rel, data: f.data });
        // مستند PDF من غير ملف Word (ملاحق قوانين الدولة): بيتسجل في الفهرس عشان العدد يطابق الأرشيف
        const paired = files.some(x => x !== f && x.rel.replace(/\.(docx|xlsx)$/i, '') === f.rel.replace(/\.pdf$/i, ''));
        if (!paired) {
          pdfOnly++;
          seq++;
          rows.push([seq, meta.docCode, meta.title, meta.rev, folder, 'PDF', 0, 0, 'PDF منقول زي ما هو']);
          idxRows.push({ seq, code: meta.docCode, title: meta.title, rev: meta.rev, folder, type: 'PDF' });
        }
      } else {
        copied++;
        outEntries.push({ name: safeCode + '/' + f.rel, data: f.data });
      }
      done++;
      if (onProgress && (done % 4 === 0 || done === files.length)) {
        onProgress(done, files.length, meta.title);
        await new Promise(r => setTimeout(r, 0));
      }
    }

    // مستندات موجودة في الأرشيف الكامل بس (PDF من غير Word) — بتتضاف للفهرس في نسخة العرض
    const extra = (opts.extraDocs || []);
    for (const ex of extra) {
      if (idxRows.some(r => r.code === ex.code)) continue;
      seq++;
      rows.push([seq, ex.code, ex.title, ex.rev || '', ex.folder || '', ex.type || 'PDF', 0, 0, 'PDF منقول زي ما هو']);
      idxRows.push({ seq, code: ex.code, title: ex.title, rev: ex.rev || '', folder: ex.folder || '', type: ex.type || 'PDF' });
    }

    // إجماليات مستند الفهرس: محسوبة من الملفات المولّدة — مفيش رقم مكتوب بالإيد
    // العدّاد = Word + Excel + أي PDF بلا مصدر — والفهرس المولَّد واحد من الـExcel
    const deliveredNames = outEntries.map(function (e) { return e.name; });
    const idxTotal = docxCount + xlsxCount + pdfOnly;
    const folderCount = new Set(idxRows.map(r => r.folder).filter(Boolean)).size;
    for (const ent of outEntries) {
      if (!/\.docx$/i.test(ent.name)) continue;
      try {
        const parts = await unzip(ent.data);
        const di = parts.findIndex(p => p.name === 'word/document.xml');
        if (di < 0) continue;
        const xml = dec.decode(parts[di].data);
        const im2 = docMeta(ent.name.split('/').pop());
        const isIdx = (im2.docCode === 'HSE-IDX-003' || im2.docCode === 'HSE-IDX-004');
        const out = rewriteIndexTotals(xml, idxTotal, folderCount, isIdx, im2.docCode, deliveredNames);
        if (out !== xml) { parts[di].data = enc.encode(out); ent.data = await zip(parts); }
      } catch (e) { (root.__idxErr = root.__idxErr || []).push(String(e && e.message || e)); }
    }

    const summary = [
      ['الإصدار', edition], ['الشركة', values.company_ar], ['كود المشروع', values.code],
      ['المشروع', values.project_name], ['الموقع', values.site], ['العميل', values.client],
      ['مسؤول السلامة', values.safety_officer], ['مدير المشروع', values.project_manager],
      ['مستندات Word', docxCount], ['مستندات PDF (منقولة زي ما هي)', pdfOnly], ['ملفات Excel', xlsxCount], ['ملفات تانية', copied],
      ['خانات مملوءة', totalFilled], ['خانات سايبينها زي ما هي', totalLeft],
      ['مستندات فيها كود المشروع', withCode], ['وقت التوليد', isoStamp]
    ];
    // الفهرس المولَّد اتشال: الفهرس الوحيد اللي المستخدم بيقراه هو HSE-IDX-003 (Word)

    /* المعاينة **عند الطلب** — مش في مسار التصدير.
       بناء المعاينة ثقيل (بيقفل الواجهة)، واللي المستخدم مستنيه الملفات مش المعاينة. */
    let previewHtml = '', previewSkipped = !opts.withPreview;
    if (opts.withPreview) {
      try { previewHtml = await buildPreview(docs, idxRows, edition, values.company_ar, isoStamp.slice(0, 10), opts.fieldLabels || {}, opts.lang || 'ar', opts.fieldKeys || {}); }
      catch (e) { try { console.error('preview build failed:', e); } catch (e2) {} previewHtml = ''; previewSkipped = true; }
    }
    if (previewHtml) outEntries.push({ name: safeCode + '/معاينة.html', data: enc.encode(previewHtml) });

    const topLeft = [...leftLabels.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
    const L = [];
    L.push('برنامج مكسب المشروع — نتيجة التشغيل', 'التاريخ: ' + isoStamp, '');
    L.push('الإصدار: ' + edition, 'الشركة: ' + values.company_ar, 'كود المشروع: ' + values.code,
      'المشروع: ' + values.project_name,
      'الموقع أو المنطقة: ' + (values.site || '— فاضية زي ما هي'),
      'العميل / المقاول الرئيسي: ' + (values.client || '— فاضية زي ما هي'),
      'مسؤول السلامة: ' + (values.safety_officer || '— فاضية'),
      'مدير المشروع: ' + (values.project_manager || '— فاضية'), '');
    if (pdfAvail && pdfCount) {
      L.push('نسخ PDF مختومة باسم المشروع: ' + pdfCount + (opts.pdfOnly ? ' (الحزمة PDF — الـWord متاح بالترخيص)' : ''));
      if (pdfMissing.length) {
        L.push('مستندات مالهاش PDF في المكتبة فطلعت Word بس: ' + pdfMissing.length);
        pdfMissing.slice(0, 30).forEach(function (n) { L.push('  - ' + n); });
      }
    } else if (!pdfAvail && opts.pdfOnly) {
      L.push('نسخ PDF المختومة: مش متاحة في النسخة دي — الحزمة طلعت Word بدل الـPDF.',
        'لو العميل دافع، متسلّمهاش كده: النسخة الكاملة فيها ملف المكتبة (data/pdfs.b64).');
    }
    if (xlsxFromExcel) L.push('نسخ PDF للإكسل (من الإكسل نفسه): ' + xlsxFromExcel);
    /* الأعداد من اللي طلع فعلاً في الحزمة، مش من اللي اتقرأ — عشان ما نقولش «١٢ Word» والزيب PDF بس */
    const _outDocx = outEntries.filter(e => /\.docx$/i.test(e.name)).length;
    const _outPdf = outEntries.filter(e => /\.pdf$/i.test(e.name)).length;
    const _outXlsx = outEntries.filter(e => /\.xlsx$/i.test(e.name)).length;
    L.push('مستندات PDF: ' + _outPdf, 'مستندات Word: ' + _outDocx, 'ملفات Excel: ' + _outXlsx + ' (منقولة زي ما هي)',
      'خانات مملوءة: ' + totalFilled, 'خانات سايبينها زي ما هي: ' + totalLeft,
      'مستندات فيها كود المشروع: ' + withCode + ' من ' + (docxCount + pdfOnly), '');
    L.push('أكتر التسميات اللي اتسابت (عشان تعرف لو فيه حاجة ناقصة):');
    topLeft.forEach(([k, v]) => L.push('   ' + v + '   ' + k));
    L.push('', 'الملفات:', '   المستندات: مجلد ' + safeCode, '   الفهرس: فهرس الأرشيف HSE-IDX-003 داخل مجلد 00',
      previewSkipped ? '   المعاينة: اتجاهلت في التشغيل ده (علّقت) — الملفات كلها موجودة.' : '   المعاينة: معاينة.html (بتفتح في المتصفح)', '');
    L.push('اللي بيتغير: اسم الشركة، المشروع، الموقع، العميل، مسؤول السلامة، مدير المشروع،',
      'وكود المشروع في ترويسة وتذييل كل مستند.',
      'اللي مبيتغيرش: رقم المستند، رقم المراجعة، التاريخ، عدد الصفحات.',
      'التوقيعات وأسماء الأدوار بتفضل فاضية عن قصد، لأنها بتتملا باليد على الموقع.');
    outEntries.push({ name: safeCode + '/النتيجة.txt', data: enc.encode('\ufeff' + L.join('\r\n')) });

    const report = {
      edition, company: values.company_ar, code: values.code, project: values.project_name,
      site: values.site, client: values.client, safetyOfficer: values.safety_officer,
      projectManager: values.project_manager, docx: docxCount, xlsx: xlsxCount,
      filled: totalFilled, left: totalLeft, withCode,
      leftLabels: Object.fromEntries(leftLabels)
    };
    outEntries.push({ name: safeCode + '/تقرير.json', data: enc.encode(JSON.stringify(report, null, 2)) });

    const zipBytes = await zip(outEntries);
    return {
      zipBytes, safeCode, previewHtml, previewSkipped, rows, docsCount: files.length,
      stats: { docx: docxCount, xlsx: xlsxCount, copied, filled: totalFilled, left: totalLeft, withCode, total: docxCount + pdfOnly, pdfOnly, pdf: pdfCount, pdfFail: pdfFail, pdfMissing: pdfMissing.length, pdfOnlyFlag: !!opts.pdfOnly, pdfAvailable: pdfAvail, xlsxPdf: xlsxFromExcel, pdfMissingList: pdfMissing.slice(0, 12) },
      topLeft
    };
  }

  /* اللوجو بيتجهّز على الخيط الرئيسي مرة واحدة (canvas) وبعدين يتبعت للـworker جاهز */
  function prepareLogo() {
    return headerLogo().then(function (l) { return l ? { bytes: l.bytes, w: l.w, h: l.h } : null; })
      .catch(function () { return null; });
  }
  root.SFEngine = { run, unzip, zipNames, zip, fillDocument, normalizeLabel, PHRASES, prependIdentity, inlineIdentity, identityText, prepareLogo };
})(typeof globalThis !== 'undefined' ? globalThis : this);
