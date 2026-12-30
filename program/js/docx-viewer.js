/* ===================== عارض المستند: docx → HTML منسّق =====================
   بيقرأ word/document.xml ويبني نفس الهيكل: فقرات بأنماطها، جداول كجداول
   (خلايا مدموجة، تظليل، حدود)، اتجاه RTL/LTR، وأحجام الخطوط الحقيقية.
   مفيش نص بيتجمّع تحت بعض: كل عنصر بيرجع لعنصره.
*/
(function (root) {
  'use strict';
  const dec = new TextDecoder('utf-8');

  function decodeXml(s) {
    return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'").replace(/&amp;/g, '&')
      .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCodePoint(parseInt(h, 16)))
      .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(parseInt(d, 10)));
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function attr(tag, name) {
    const m = tag && tag.match(new RegExp(name + '="([^"]*)"'));
    return m ? m[1] : null;
  }
  function blocks(xml, tag) {
    const rx = new RegExp('<' + tag + '\\b[^>]*?(/?)>|</' + tag + '>', 'g');
    const out = []; const stack = []; let m;
    while ((m = rx.exec(xml))) {
      if (m[0].startsWith('</')) {
        const s = stack.pop();
        if (s !== undefined && !stack.length) out.push({ start: s, end: m.index + m[0].length });
      } else if (m[1] === '/') {
        if (!stack.length) out.push({ start: m.index, end: m.index + m[0].length, empty: true });
      } else stack.push(m.index);
    }
    return out;
  }
  /* الفقرات والجداول على المستوى الأعلى بالترتيب */
  function topBlocks(xml) {
    const marks = [];
    for (const b of blocks(xml, 'w:tbl')) marks.push({ start: b.start, end: b.end, kind: 'tbl' });
    for (const b of blocks(xml, 'w:p')) {
      if (marks.some(t => b.start > t.start && b.end <= t.end)) continue;
      marks.push({ start: b.start, end: b.end, kind: 'p', empty: b.empty });
    }
    marks.sort((a, b) => a.start - b.start);
    const out = []; let last = -1;
    for (const m of marks) { if (m.start < last) continue; out.push(m); last = m.end; }
    return out.map(m => ({ kind: m.kind, xml: xml.slice(m.start, m.end) }));
  }

  const SIZE = v => (v ? Math.round(parseFloat(v) / 2 * 10) / 10 : null);

  function runStyle(rPr) {
    const st = {};
    if (!rPr) return st;
    if (/<w:b\b(?![^>]*w:val="(0|false)")/.test(rPr)) st.bold = true;
    if (/<w:i\b(?![^>]*w:val="(0|false)")/.test(rPr)) st.italic = true;
    if (/<w:u\b[^>]*w:val="(single|double|thick|wave)"/.test(rPr)) st.underline = true;
    const sz = attr((rPr.match(/<w:sz w:val="(\d+)"[^>]*>/) || [''])[0], 'w:val');
    if (sz) st.pt = SIZE(sz);
    const col = (rPr.match(/<w:color w:val="([0-9A-Fa-f]{6})"/) || [])[1];
    if (col) st.color = '#' + col;
    const hl = (rPr.match(/<w:highlight w:val="([a-z]+)"/) || [])[1];
    if (hl && hl !== 'none') st.hl = hl;
    return st;
  }

  function inlineHtml(pxml) {
    let out = '';
    const rx = /<w:r\b[^>]*>([\s\S]*?)<\/w:r>/g;
    let m;
    while ((m = rx.exec(pxml))) {
      const inner = m[1];
      const rPr = (inner.match(/<w:rPr>[\s\S]*?<\/w:rPr>/) || [''])[0];
      const st = runStyle(rPr);
      let text = '';
      const trx = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>|<w:br\b[^>]*\/>|<w:tab\b[^>]*\/>/g;
      let r;
      while ((r = trx.exec(inner))) {
        if (r[0].startsWith('<w:br')) text += '\n';
        else if (r[0].startsWith('<w:tab')) text += '\u00A0\u00A0';
        else text += decodeXml(r[1]);
      }
      if (!text) continue;
      const parts = text.split('\n');
      const css = [];
      if (st.pt) css.push('font-size:' + st.pt + 'pt');
      if (st.bold) css.push('font-weight:700');
      if (st.italic) css.push('font-style:italic');
      if (st.underline) css.push('text-decoration:underline');
      if (st.color) css.push('color:' + st.color);
      const span = (t) => t ? '<span' + (css.length ? ' style="' + css.join(';') + '"' : '') + '>' + esc(t) + '</span>' : '';
      out += parts.map((p, i) => (i ? '<br>' : '') + span(p)).join('');
    }
    return out;
  }

  function paraStyle(pxml) {
    const pPr = (pxml.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
    const css = [];
    // في بعض الملفات فيه أكتر من w:jc في نفس pPr (تعديل الإنتاج بيضيف واحد جديد) — الأخير هو المعمول به
    const jcAll = [...pPr.matchAll(/<w:jc w:val="([a-z]+)"/g)];
    const jc = jcAll.length ? jcAll[jcAll.length - 1][1] : null;
    if (jc === 'center') css.push('text-align:center');
    else if (jc === 'both') css.push('text-align:justify');
    else if (jc === 'left') css.push('text-align:left');
    else if (jc === 'right') css.push('text-align:right');
    const ind = pPr.match(/<w:ind\b[^>]*>/);
    if (ind) {
      const l = attr(ind[0], 'w:left') || attr(ind[0], 'w:start');
      const r = attr(ind[0], 'w:right') || attr(ind[0], 'w:end');
      if (l) css.push('margin-inline-start:' + Math.round(parseInt(l) / 20) + 'pt');
      if (r) css.push('margin-inline-end:' + Math.round(parseInt(r) / 20) + 'pt');
    }
    const bdr = pPr.match(/<w:pBdr>[\s\S]*?<\/w:pBdr>/);
    if (bdr && /<w:bottom\b/.test(bdr[0])) {
      const szv = (bdr[0].match(/<w:bottom[^>]*w:sz="(\d+)"/) || [])[1] || '6';
      const col = (bdr[0].match(/<w:bottom[^>]*w:color="([0-9A-Fa-f]{6})"/) || [])[1];
      css.push('border-bottom:' + Math.max(1, Math.round(parseInt(szv) / 8)) + 'px solid ' + (col ? '#' + col : '#d8d3c8'));
      css.push('padding-bottom:2px');
    }
    const shd = (pPr.match(/<w:shd[^>]*w:fill="([0-9A-Fa-f]{6})"/) || [])[1];
    if (shd && shd !== 'auto') css.push('background:#' + shd);
    const sp = pPr.match(/<w:spacing\b[^>]*>/);
    if (sp) {
      const before = attr(sp[0], 'w:before'), after = attr(sp[0], 'w:after');
      if (before) css.push('margin-top:' + Math.round(parseInt(before) / 20) + 'pt');
      if (after) css.push('margin-bottom:' + Math.round(parseInt(after) / 20) + 'pt');
    }
    return css.join(';');
  }

  function renderPara(pxml, inCell) {
    const body = inlineHtml(pxml);
    if (!body.trim() && !inCell) return '<p class="p empty">&nbsp;</p>';
    const css = paraStyle(pxml);
    return '<p class="p"' + (css ? ' style="' + css + '"' : '') + '>' + (body || '&nbsp;') + '</p>';
  }

  function cellBorders(tcPr) {
    if (!tcPr) return '';
    const b = tcPr.match(/<w:tcBorders>[\s\S]*?<\/w:tcBorders>/);
    if (!b) return '';
    const side = (n) => {
      const t = (b[0].match(new RegExp('<' + n + '\\b[^>]*>')) || [''])[0];
      if (!t || /w:val="(nil|none)"/.test(t)) return null;
      const szv = attr(t, 'w:sz') || '4';
      const col = attr(t, 'w:color');
      return Math.max(1, Math.round(parseInt(szv) / 8)) + 'px solid ' + (col && col !== 'auto' ? '#' + col : '#cfc9bc');
    };
    const css = [];
    ['top', 'bottom', 'left', 'right'].forEach(s => { const v = side(s); if (v) css.push('border-' + s + ':' + v); });
    return css.join(';');
  }

  function tableStyle(tblXml) {
    const pr = (tblXml.match(/<w:tblPr>[\s\S]*?<\/w:tblPr>/) || [''])[0];
    let b = (pr.match(/<w:tblBorders>[\s\S]*?<\/w:tblBorders>/) || [''])[0];
    // جداول Table Grid من غير w:tblBorders لازم يظهر لها حدود
    if (!b) {
      const st = (pr.match(/<w:tblStyle w:val="([^"]+)"/) || [])[1];
      if (st && /grid/i.test(st)) b = '<w:top w:val="single" w:sz="4" w:color="000000"/>';
    }
    const side = (n, scope) => {
      const src = scope || b;
      const t = (src.match(new RegExp('<w:' + n + '\\b[^>]*>')) || [''])[0];
      if (!t) return null;
      if (/w:val="(nil|none)"/.test(t)) return { nil: true };
      return { sz: parseInt(attr(t, 'w:sz') || '4', 10), color: attr(t, 'w:color') || 'auto' };
    };
    const top = side('top'), insideV = side('insideV'), insideH = side('insideH');
    const css = [];
    if (top && !top.nil) {
      const px = Math.max(1, Math.round((top.sz || 4) / 8));
      const col = (top.color && top.color !== 'auto') ? '#' + top.color : '#cfc9bc';
      css.push('--dtb:' + px + 'px solid ' + col);
      if (insideV && insideV.nil) css.push('--dtv:0');
      if (insideH && insideH.nil) css.push('--dth:0');
    } else css.push('--dtb:0');
    const mar = (pr.match(/<w:tblCellMar>[\s\S]*?<\/w:tblCellMar>/) || [''])[0];
    // وورد: افتراضي 0 فوق/تحت و108dxa (5.4pt) يمين/شمال
    const g = (n, dflt) => {
      if (!mar) return dflt;
      const t = (mar.match(new RegExp('<w:' + n + '\\b[^>]*>')) || [''])[0];
      const w = t ? attr(t, 'w:w') : null;
      return w ? Math.max(0, Math.round(parseInt(w, 10) / 15)) : dflt;
    };
    css.push('--dtpv:' + g('top', 0) + 'px');
    css.push('--dtph:' + g('left', 7) + 'px');
    const jc = (pr.match(/<w:jc w:val="([a-z]+)"/) || [])[1];
    if (jc === 'center') css.push('margin-inline:auto');
    return css.join(';');
  }

  function renderTable(tblXml) {
    const rows = blocks(tblXml, 'w:tr');
    const gridCols = (tblXml.match(/<w:gridCol[^>]*>/g) || []).map(t => parseInt(attr(t, 'w:w') || '0', 10));
    const totalW = gridCols.reduce((a, b) => a + b, 0) || 1;
    const tstyle = tableStyle(tblXml);

    let html = '<table class="dt"' + (tstyle ? ' style="' + tstyle + '"' : '') + '>';
    if (gridCols.length) {
      html += '<colgroup>' + gridCols.map(w => '<col style="width:' + (w / totalW * 100).toFixed(2) + '%">').join('') + '</colgroup>';
    }
    const grid = [];
    rows.forEach((rb, ri) => {
      const rowXml = tblXml.slice(rb.start, rb.end);
      const cells = blocks(rowXml, 'w:tc');
      const trPr = (rowXml.match(/<w:trPr>[\s\S]*?<\/w:trPr>/) || [''])[0];
      const trH = parseInt((trPr.match(/<w:trHeight w:val="(\d+)"/) || [])[1] || '0', 10);
      let col = 0;
      let tr = '<tr>';
      cells.forEach(cb => {
        const tcXml = rowXml.slice(cb.start, cb.end);
        const tcPr = (tcXml.match(/<w:tcPr>[\s\S]*?<\/w:tcPr>/) || [''])[0];
        const span = parseInt((tcPr.match(/<w:gridSpan w:val="(\d+)"/) || [])[1] || '1', 10);
        const vMerge = /<w:vMerge\b/.test(tcPr);
        const vRestart = /<w:vMerge w:val="restart"/.test(tcPr);
        while (grid[ri] && grid[ri][col]) col++;
        let rowspan = 1;
        if (vRestart) {
          for (let k = ri + 1; k < rows.length; k++) {
            const rk = tblXml.slice(rows[k].start, rows[k].end);
            const cks = blocks(rk, 'w:tc');
            let cc = 0;
            for (const c2 of cks) {
              const t2 = rk.slice(c2.start, c2.end);
              const p2 = (t2.match(/<w:tcPr>[\s\S]*?<\/w:tcPr>/) || [''])[0];
              const s2 = parseInt((p2.match(/<w:gridSpan w:val="(\d+)"/) || [])[1] || '1', 10);
              while (grid[k] && grid[k][cc]) cc++;
              if (cc === col && /<w:vMerge\b/.test(p2) && !/w:val="restart"/.test(p2)) {
                rowspan++;
                grid[k] = grid[k] || [];
                for (let q = 0; q < s2; q++) grid[k][cc + q] = 1;
              } else break;
              cc += s2;
            }
          }
        } else if (vMerge) { col += span; return; }
        grid[ri] = grid[ri] || [];
        for (let q = 0; q < span; q++) grid[ri][col + q] = 1;
        col += span;

        const shd = (tcPr.match(/<w:shd[^>]*w:fill="([0-9A-Fa-f]{6})"/) || [])[1];
        const css = [];
        if (shd && shd !== 'auto' && shd !== 'FFFFFF') css.push('background:#' + shd);
        const vb = (tcPr.match(/<w:vAlign w:val="([a-z]+)"/) || [])[1];
        if (vb) css.push('vertical-align:' + (vb === 'center' ? 'middle' : vb));
        const bord = cellBorders(tcPr);
        if (bord) css.push(bord);
        if (trH) css.push('height:' + Math.round(trH / 15) + 'px');
        const pIn = blocks(tcXml, 'w:p');
        let inner = pIn.map(p => renderPara(tcXml.slice(p.start, p.end), true)).join('');
        if (!inner.trim()) inner = '&nbsp;';
        tr += '<td' + (span > 1 ? ' colspan="' + span + '"' : '') + (rowspan > 1 ? ' rowspan="' + rowspan + '"' : '') +
              (css.length ? ' style="' + css.join(';') + '"' : '') + '>' + inner + '</td>';
      });
      html += tr + '</tr>';
    });
    return html + '</table>';
  }

  function docxToHtml(xml, limit) {
    const bodyM = xml.match(/<w:body>([\s\S]*)<\/w:body>/);
    const body = bodyM ? bodyM[1] : xml;
    const list = topBlocks(body);
    let html = '', blocksDone = 0;
    for (const b of list) {
      if (b.kind === 'p') {
        const plain = b.xml.replace(/<w:drawing>[\s\S]*?<\/w:drawing>/g, '');
        if (!inlineHtml(plain).trim() && /<w:sectPr/.test(b.xml)) continue;
        html += renderPara(plain, false);
      } else {
        html += renderTable(b.xml);
      }
      blocksDone++;
      if (limit && blocksDone >= limit) break;
    }
    return { html, blocks: list.length };
  }

  root.SF_DOCX = { docxToHtml, blocks: topBlocks, renderTable, renderPara, esc };
})(typeof window !== 'undefined' ? window : this);
