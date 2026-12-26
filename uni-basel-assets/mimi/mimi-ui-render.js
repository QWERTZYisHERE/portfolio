// Draws the simulator's HUD from the pieces in mimi-ui.js (window.MimiUI, written by sync-ui.cjs from
// artwork/ui-vN.aseprite): 9-slice panels and buttons, the bitmap font, hearts, paw prints and icons. Everything is
// drawn on a canvas in "UI pixels", the grid of Mimi's drawn poses (two of the stage's smoothed pixels), so the HUD
// has the same pixel size as the cat. window.MimiUIRender.create(spec) returns the drawing tools.
window.MimiUIRender = (() => {
  const hexToRgb = (hex) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  const rgbToHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase();
  function decodeRle(str, length) {
    const s = atob(str), out = new Uint8Array(length);
    let o = 0;
    for (let i = 0; i + 1 < s.length && o < length; i += 2) { const n = Math.min(s.charCodeAt(i) + 1, length - o); out.fill(s.charCodeAt(i + 1), o, o + n); o += n; }
    return out;
  }
  // The band's colour as a heart: the fill, its shade and its highlight.
  const shade = (hex, k) => { const [r, g, b] = hexToRgb(hex); return rgbToHex(r * k, g * k, b * k); };
  const tint = (hex, k) => { const [r, g, b] = hexToRgb(hex); return rgbToHex(r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k); };

  function create(spec) {
    if (!spec || !spec.pieces) spec = { colors: [""], pieces: {} }; // without mimi-ui.js: plain boxes and monospace text
    const colors = spec.colors.map((hex) => (hex ? hexToRgb(hex) : null));
    const pieces = {};
    for (const [name, p] of Object.entries(spec.pieces)) pieces[name] = { ...p, px: decodeRle(p.rle, p.w * p.h) };
    const cache = new Map();

    // A piece as a canvas, with colours swapped by `map` ({ '#HEX': '#HEX' }), all opaque pixels set to `flat`, or
    // `grey`: every colour turned to the disabled greys by its lightness (the outline the disabled ink, the rest
    // lighter), so a disabled button's icon fades like its label.
    const GREY_INK = [0x9A, 0x96, 0xAA], GREY_LIGHT = [0xB9, 0xB6, 0xC6], GREY_PALE = [0xE4, 0xE2, 0xEA];
    const greyOf = ([r, g, b]) => {
      const l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      if (l < 0.35) return GREY_INK;
      const t = (l - 0.35) / 0.65;
      return GREY_LIGHT.map((v, i) => Math.round(v + (GREY_PALE[i] - v) * t));
    };
    function sprite(name, { map = null, flat = null, grey = false } = {}) {
      const p = pieces[name];
      if (!p) return null;
      const key = name + '|' + (flat || '') + '|' + (map ? JSON.stringify(map) : '') + (grey ? '|grey' : '');
      let c = cache.get(key);
      if (c) return c;
      c = document.createElement('canvas'); c.width = p.w; c.height = p.h;
      const ctx = c.getContext('2d'), img = ctx.createImageData(p.w, p.h), d = img.data;
      const table = colors.map((rgb, i) => {
        if (!rgb) return null;
        if (flat) return hexToRgb(flat);
        if (grey) return greyOf(rgb);
        const hex = spec.colors[i];
        return map && map[hex] ? hexToRgb(map[hex]) : rgb;
      });
      for (let i = 0; i < p.w * p.h; i++) { const rgb = table[p.px[i]]; if (!rgb) continue; d[i * 4] = rgb[0]; d[i * 4 + 1] = rgb[1]; d[i * 4 + 2] = rgb[2]; d[i * 4 + 3] = 255; }
      ctx.putImageData(img, 0, 0);
      cache.set(key, c);
      return c;
    }
    const size = (name) => { const p = pieces[name]; return p ? { w: p.w, h: p.h } : { w: 0, h: 0 }; };

    // The font: glyph cells, each trimmed to its ink for proportional text (a space is 3 wide).
    const font = pieces.font;
    const glyphs = new Map();
    if (font) {
      const [cw, ch] = font.cell, cols = Math.floor(font.w / cw), first = font.first ?? 32, extra = font.extra || '', gap = font.gap || 1;
      const count = Math.floor(font.h / ch) * cols;
      const index = (chr) => { const c = chr.charCodeAt(0); if (c >= first && c - first < 95) return c - first; const e = extra.indexOf(chr); return e >= 0 ? 95 + e : -1; };
      const cell = (n) => {
        if (n < 0 || n >= count) return null;
        const sx = (n % cols) * cw, sy = Math.floor(n / cols) * ch;
        let x0 = cw, x1 = -1;
        for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (font.px[(sy + y) * font.w + sx + x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
        return x1 < 0 ? { sx, sy, x0: 0, w: 0, adv: Math.round(cw / 2) } : { sx, sy, x0, w: x1 - x0 + 1, adv: x1 - x0 + 1 + gap };
      };
      glyphs.get = ((get) => (chr) => { let g = get.call(glyphs, chr); if (g === undefined) { g = cell(index(chr)) || cell(index('?')); glyphs.set(chr, g); } return g; })(glyphs.get);
    }
    const GAP = (font && font.gap) || 1, LINE = font ? font.cell[1] + GAP : 9;
    const textWidth = (str) => { if (!font) return str.length * 6; let w = 0; for (const chr of String(str)) w += glyphs.get(chr).adv; return w - GAP; };
    // Text at (x, y) (top left), in `color`; align 'left' | 'center' | 'right'. Returns its width.
    function text(ctx, str, x, y, { color = '#2A2530', align = 'left', scale = 1 } = {}) {
      str = String(str);
      const w = textWidth(str) * scale;
      if (align === 'center') x -= Math.round(w / 2); else if (align === 'right') x -= w;
      if (!font) { ctx.fillStyle = color; ctx.font = '7px monospace'; ctx.fillText(str, x, y + 7); return w; }
      const sheet = sprite('font', { flat: color }), ch = font.cell[1];
      let cx = x;
      for (const chr of str) { const g = glyphs.get(chr); if (g.w) ctx.drawImage(sheet, g.sx + g.x0, g.sy, g.w, ch, cx, y, g.w * scale, ch * scale); cx += g.adv * scale; }
      return w;
    }
    const CAP = font ? font.cell[1] - GAP : 7; // the letters' height without the descender row
    const PAD = (pieces.panel && pieces.panel.slice) || 3; // a panel's padding: its slice border
    // Words wrapped to `maxWidth` UI pixels.
    function wrap(str, maxWidth) {
      const lines = [];
      for (const para of String(str).split('\n')) {
        let line = '';
        for (const word of para.split(' ')) {
          const next = line ? line + ' ' + word : word;
          if (line && textWidth(next) > maxWidth) { lines.push(line); line = word; } else line = next;
        }
        lines.push(line);
      }
      return lines;
    }
    // A piece at (x, y).
    function draw(ctx, name, x, y, opts) { const c = sprite(name, opts); if (c) ctx.drawImage(c, x, y); return c; }
    // A 9-slice piece stretched to w x h: the corners as drawn, the edges and the middle repeated pixel by pixel.
    function nine(ctx, name, x, y, w, h, opts) {
      const p = pieces[name], c = sprite(name, opts);
      if (!c) { ctx.fillStyle = '#FFF8EC'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = '#241A14'; ctx.strokeRect(x + .5, y + .5, w - 1, h - 1); return; }
      const s = p.slice || Math.floor(Math.min(p.w, p.h) / 3), mw = p.w - 2 * s, mh = p.h - 2 * s, iw = Math.max(0, w - 2 * s), ih = Math.max(0, h - 2 * s);
      const part = (sx, sy, sw, sh, dx, dy, dw, dh) => { if (dw > 0 && dh > 0) ctx.drawImage(c, sx, sy, sw, sh, dx, dy, dw, dh); };
      part(0, 0, s, s, x, y, s, s); part(p.w - s, 0, s, s, x + w - s, y, s, s); part(0, p.h - s, s, s, x, y + h - s, s, s); part(p.w - s, p.h - s, s, s, x + w - s, y + h - s, s, s);
      part(s, 0, mw, s, x + s, y, iw, s); part(s, p.h - s, mw, s, x + s, y + h - s, iw, s); part(0, s, s, mh, x, y + s, s, ih); part(p.w - s, s, s, mh, x + w - s, y + s, s, ih);
      part(s, s, mw, mh, x + s, y + s, iw, ih);
    }
    // A health bar of five hearts (20 health each) in the band's colour; returns its width.
    function hearts(ctx, x, y, health, bandColor) {
      const base = pieces.heart, gap = base ? base.w + 1 : 10;
      const map = bandColor ? { '#F06F7E': bandColor, '#C94F60': shade(bandColor, .72), '#FFB3BC': tint(bandColor, .5) } : null;
      for (let i = 0; i < 5; i++) {
        const v = health - i * 20, name = v >= 20 ? 'heart' : v >= 10 ? 'heart (half)' : 'heart (empty)';
        draw(ctx, pieces[name] ? name : 'heart', x + i * gap, y, { map });
      }
      return 5 * gap - 1;
    }
    // A panel with a line of text (and an icon before it) at (x, y); `anchor` 'tl' | 'tr' | 'bl' | 'br' says which
    // corner (x, y) is. Returns the box.
    function plaque(ctx, x, y, str, { icon = null, piece = 'panel', pad = PAD, anchor = 'tl', color = '#2A2530', minW = 0 } = {}) {
      const ih = icon ? size(icon).h : 0, iw = icon ? size(icon).w + 2 : 0;
      const w = Math.max(minW, textWidth(str) + iw + pad * 2 + 2), h = Math.max(CAP, ih) + pad * 2;
      if (anchor[1] === 'r') x -= w; if (anchor[0] === 'b') y -= h;
      nine(ctx, piece, x, y, w, h);
      if (icon) draw(ctx, icon, x + pad + 1, y + Math.round((h - ih) / 2));
      text(ctx, str, x + pad + 1 + iw, y + Math.round((h - CAP) / 2), { color });
      return { x, y, w, h };
    }
    // A speech bubble whose tail points at (px, py) from above, kept inside the canvas.
    function bubble(ctx, px, py, str, W) {
      const sl = (pieces.bubble && pieces.bubble.slice) || 3, over = Math.max(1, Math.round(sl / 2)), pad = sl, w = textWidth(str) + pad * 2 + 2, h = CAP + pad * 2, tail = size('bubble tail');
      let x = Math.round(px - w / 2); x = Math.max(1, Math.min(W - w - 1, x));
      const y = Math.max(1, py - h - tail.h + over);
      nine(ctx, 'bubble', x, y, w, h);
      draw(ctx, 'bubble tail', Math.max(x + sl, Math.min(x + w - tail.w - sl, Math.round(px - tail.w / 2))), y + h - over);
      text(ctx, str, x + pad + 1, y + pad);
    }
    // A button: the face for its state, an icon, a label and a right-aligned count.
    function button(ctx, b) {
      const face = b.disabled ? 'button (disabled)' : b.pressed ? 'button (pressed)' : b.on ? 'button (on)' : b.primary ? 'button (primary)' : 'button';
      nine(ctx, pieces[face] ? face : 'button', b.x, b.y, b.w, b.h);
      const ink = b.disabled ? '#9A96AA' : b.primary || b.on ? '#FFFFFF' : '#2A2530', dy = b.pressed ? GAP : 0;
      let tx = b.x + 4;
      const iconOpts = b.disabled ? { grey: true } : undefined; // a disabled button's icons fade with its label
      if (b.icon) { const s = size(b.icon); draw(ctx, b.icon, tx, b.y + Math.round((b.h - s.h) / 2) + dy, iconOpts); tx += s.w + GAP + 1; }
      if (b.label) text(ctx, b.label, tx, b.y + Math.round((b.h - CAP) / 2) + dy, { color: ink });
      if (b.count != null) {
        if (b.countIcon && pieces[b.countIcon]) { const s = size(b.countIcon); draw(ctx, b.countIcon, b.x + b.w - s.w - 4, b.y + Math.round((b.h - s.h) / 2) + dy, iconOpts); }
        else text(ctx, String(b.count), b.x + b.w - 4, b.y + Math.round((b.h - CAP) / 2) + dy, { color: ink, align: 'right' });
      }
    }
    return { pieces, sprite, size, text, textWidth, wrap, draw, nine, hearts, plaque, bubble, button, LINE, CAP, GAP, PAD, shade, tint };
  }
  return { create };
})();
