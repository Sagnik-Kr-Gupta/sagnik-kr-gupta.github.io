/* Fun stuff page: small pixel-art canvases drawn in code. */
(function () {
  'use strict';
  var root = document.querySelector('.px');
  if (!root) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]px=still/.test(location.search);
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function bay(x, y) { return BAYER[(y & 3) * 4 + (x & 3)] / 16; }
  function dark() { return document.documentElement.getAttribute('data-theme') === 'dark'; }
  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  function css(v) { return getComputedStyle(root).getPropertyValue(v).trim(); }
  function P(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w || 1, h || 1); }
  function line(g, c, x0, y0, x1, y1) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx + dy;
    g.fillStyle = c;
    for (;;) { g.fillRect(x0, y0, 1, 1); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
  }
  function disc(g, c, cx, cy, r, test) {
    g.fillStyle = c;
    for (var y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (var x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      var dx = x + .5 - cx, dy = y + .5 - cy;
      if (dx * dx + dy * dy <= r * r && (!test || test(x, y))) g.fillRect(x, y, 1, 1);
    }
  }
  function sprite(g, rows, pal, x, y, flip, clipY) {
    for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++) {
      var ch = rows[j][i], c = pal[ch]; if (!c) continue;
      var yy = y + j; if (clipY !== undefined && yy >= clipY) continue;
      P(g, c, flip ? x + rows[j].length - 1 - i : x + i, yy);
    }
  }
  function layer(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  /* shared clock: about 10 frames a second, only for canvases on screen */
  var items = [], F = 0, last = 0;
  function add(el, it) {
    it.el = el; it.vis = true; items.push(it);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { it.vis = es[es.length - 1].isIntersecting; }, { rootMargin: '80px' }).observe(el);
    return it;
  }
  function loop(ts) {
    requestAnimationFrame(loop);
    if (ts - last < 95) return; last = ts; F++;
    for (var k = 0; k < items.length; k++) if (items[k].vis && !document.hidden) items[k].tick(F);
  }
  window.__px = { items: items, frame: function (n) { for (var k = 0; k < items.length; k++) items[k].tick(n); } };
  function fit(cv, scale, h) {
    var cw = cv.parentNode.clientWidth || 300, w = Math.max(20, Math.floor(cw / scale));
    cv.width = w; cv.height = h; cv.style.width = (w * scale) + 'px'; cv.style.height = (h * scale) + 'px';
    return w;
  }

  /* ---------- the study: coding late, lamp on, puppy at my feet ---------- */
  (function () {
    var cv = document.getElementById('px-room'); if (!cv) return;
    var g = cv.getContext('2d'), W = 160, H = 86, S = 4, OX = 0, base = null, win = null, lampOn = true, pet = -99, plane = -1, dyn = null;
    var C = {
      wall: ['#3b3346', '#433a4f', '#4b4157'], glow1: '#57475a', glow2: '#4f4357', baseb: '#241e2c',
      floor: '#5a3d2d', plank: '#472f22', floorHi: '#684733', rug: '#6b3035', rugD: '#5a272c', rugB: '#c9a66a',
      frame: '#241e2e', sky: ['#0e132e', '#151d45', '#1f2b57'], moon: '#f3eed6', city: '#0b0f22', cityWin: '#f0c46a', curtain: '#8c4b3c', curtain2: '#6f392e', rod: '#2a2028',
      shelf: '#4a3122', shelfD: '#33221a', books: ['#a63d32', '#d9a441', '#3f6f8f', '#5e8c61', '#cfc6b2', '#7d4f8c', '#2f4858', '#b86b3e', '#8a8f5a'],
      desk: '#7a5236', deskHi: '#9a6c48', deskD: '#553823', mon: '#17171c', monHi: '#2e2e36', scr: '#0d1320',
      kb: '#26262c', key: '#62626e', skin: '#b07a5c', skinD: '#8a5a43', hair: '#1a1315', tee: '#3f6f8f', teeD: '#2e5670', pant: '#33334a', pantD: '#28283b', shoe: '#1c1c23',
      chair: '#202026', chairHi: '#34343c', mug: '#ece6da', mugD: '#b9b1a2', coffee: '#4a2c1c', lamp: '#2f5d50', lampHi: '#4a8a77', bulb: '#ffe6a6',
      pup: '#d9b089', pupD: '#a97b54', pupL: '#f2dcc0', nose: '#2a1d18', tongue: '#e8848a', heart: '#e0566a',
      paper: '#efe9dc', paperD: '#cbc3b1', cork: '#a57c52', corkD: '#8a6541', note: ['#f6d55c', '#f19bb0', '#9fd7c7', '#f6d55c'], plant: '#5a8a52', plantD: '#3f6638', pot: '#b5633e'
    };
    var TOK = ['#c678dd', '#9fb3c8', '#e5c07b', '#98c379', '#61afef', '#9fb3c8'];
    var cr = rng(23), lines = [];
    function newLine() {
      var ind = Math.floor(cr() * 3) * 2, toks = [], len = ind, n = 1 + Math.floor(cr() * 4);
      if (cr() < .15) toks.push({ c: '#5c6370', n: 4 + Math.floor(cr() * 10) });
      else for (var i = 0; i < n && len < 20; i++) { var l = 1 + Math.floor(cr() * 5); toks.push({ c: TOK[Math.floor(cr() * TOK.length)], n: l }); len += l + 1; }
      return { ind: ind, toks: toks, shown: 0, total: toks.reduce(function (a, t) { return a + t.n + 1; }, 0) };
    }
    for (var i0 = 0; i0 < 8; i0++) { var L0 = newLine(); L0.shown = L0.total; lines.push(L0); }
    lines[7].shown = 0;
    var PUPZ = ['....pppp....', '..ppppppppp.', '.eppppppppp.', 'nkpLLppppppp', '.pppppppppp.'];
    var PUP = ['..pppp......', '.ppppppe....', '.pkpppee....', 'nLpppppe....', '.LLppe......', '..pLpp......', '..pLpppppp..', '..pLppppppp.', '..pp.ppppppp', '..pp.pppppp.', '.ppp.ppp.pp.'];
    var HEART = ['h.h', 'hhh', '.h.'];
    function build() {
      var cw = cv.parentNode.clientWidth || 640;
      S = Math.max(2, Math.min(4, Math.floor(cw / 160)));
      W = Math.floor(cw / S); OX = Math.floor((W - 160) / 2);
      cv.width = W; cv.height = H; cv.style.width = W * S + 'px'; cv.style.height = H * S + 'px';
      dyn = layer(W, H);
      var b = (base = layer(W, H)).getContext('2d'), w2 = (win = layer(W, H)).getContext('2d'), r = rng(5);
      function p(c, x, y, w, h) { P(b, c, OX + x, y, w, h); }
      function ln(c, x0, y0, x1, y1) { line(b, c, OX + x0, y0, OX + x1, y1); }
      /* wall with a warm pool of lamplight */
      for (var y = 0; y < 62; y++) for (var x = 0; x < W; x++) {
        var t = y / 61 * 2, i = Math.floor(t), c = C.wall[Math.min(2, t - i > bay(x, y) ? i + 1 : i)];
        if (lampOn) { var d = Math.hypot(x - OX - 53, (y - 34) * 1.2); if (d < 34 && bay(x, y) < (1 - d / 34) * 1.1) c = d < 18 ? C.glow1 : C.glow2; }
        P(b, c, x, y);
      }
      P(b, C.baseb, 0, 62, W, 2);
      /* wooden floor and a rug */
      for (y = 64; y < H; y++) {
        var off = ((y - 64) >> 2) * 13;
        for (x = 0; x < W; x++) P(b, (y - 64) % 4 === 0 ? C.plank : ((x + off) % 37 === 0 ? C.plank : (bay(x, y) < .08 ? C.floorHi : C.floor)), x, y);
      }
      for (y = 72; y < 84; y++) for (x = 36; x < 108; x++) {
        var e = Math.pow((x - 72) / 36, 2) + Math.pow((y - 78) / 6.2, 2);
        if (e > 1) continue;
        p(e > .78 ? C.rugB : (e > .6 ? C.rugD : ((x + y) % 6 === 0 && e < .35 ? C.rugB : C.rug)), x, y);
      }
      /* window with the night outside */
      function q(c, x, y, w, h) { P(w2, c, OX + x, y, w, h); }
      for (y = 10; y < 39; y++) { t = (y - 10) / 28 * 2; i = Math.floor(t); for (x = 12; x < 41; x++) q(C.sky[Math.min(2, t - i > bay(x, y) ? i + 1 : i)], x, y); }
      for (var s = 0; s < 14; s++) q(r() < .7 ? '#c9cfee' : '#fffbe6', 12 + Math.floor(r() * 29), 11 + Math.floor(r() * 18));
      disc(w2, C.moon, OX + 34.5, 15.5, 3.2, function (x, y) { return Math.hypot(x + .5 - OX - 36, y + .5 - 14.5) > 2.6; });
      for (x = 12; x < 41; ) { var bw = 2 + Math.floor(r() * 4), bh = 3 + Math.floor(r() * 6); for (var xx = x; xx < Math.min(41, x + bw); xx++) for (var yy = 39 - bh; yy < 39; yy++) q(r() < .12 ? C.cityWin : C.city, xx, yy); x += bw; }
      q(C.frame, 10, 8, 33, 2); q(C.frame, 10, 39, 33, 2); q(C.frame, 10, 8, 2, 33); q(C.frame, 41, 8, 2, 33); q(C.frame, 26, 10, 1, 29); q(C.frame, 12, 24, 29, 1);
      q('#3a3040', 9, 41, 35, 1);
      b.drawImage(win, 0, 0);
      /* curtains */
      p(C.rod, 3, 5, 46, 1);
      for (y = 6; y < 46; y++) { for (x = 4; x < 11 - (y > 30 ? (y - 30) >> 2 : 0); x++) p((x + (y >> 3)) % 3 ? C.curtain : C.curtain2, x, y); for (x = 43 + (y > 30 ? (y - 30) >> 2 : 0); x < 48; x++) p((x + (y >> 3)) % 3 ? C.curtain : C.curtain2, x, y); }
      /* cork board of deadlines */
      p(C.shelfD, 57, 11, 24, 18); p(C.cork, 58, 12, 22, 16);
      for (y = 12; y < 28; y++) for (x = 58; x < 80; x++) if (bay(x, y) < .15) p(C.corkD, x, y);
      [[60, 14, 0], [67, 13, 1], [74, 15, 2], [62, 21, 3], [70, 20, 2]].forEach(function (n) { p(C.note[n[2]], n[0], n[1], 5, 5); p('rgba(0,0,0,.15)', n[0], n[1] + 4, 5, 1); p('#d64545', n[0] + 2, n[1], 1, 1); for (var k = 1; k < 4; k += 2) p('rgba(0,0,0,.25)', n[0] + 1, n[1] + k + 1, 3, 1); });
      /* bookshelf */
      p(C.shelf, 124, 14, 2, 48); p(C.shelf, 151, 14, 2, 48);
      [14, 28, 42, 56].forEach(function (sy) { p(C.shelf, 124, sy, 29, 2); p(C.shelfD, 126, sy + 2, 25, 1); });
      [16, 30, 44].forEach(function (sy) {
        var bx = 126;
        while (bx < 149) {
          var bw2 = 2 + Math.floor(r() * 2), bh2 = 8 + Math.floor(r() * 4), col = C.books[Math.floor(r() * C.books.length)];
          if (bx + bw2 > 151) break;
          if (r() < .12 && bx < 145) { for (var k = 0; k < bh2 - 1; k++) p(col, bx + Math.floor(k / 4), sy + 12 - k, 2, 1); bx += 4; continue; }
          p(col, bx, sy + 12 - bh2, bw2, bh2); p('rgba(255,255,255,.18)', bx, sy + 12 - bh2, 1, bh2); p('rgba(0,0,0,.25)', bx, sy + 13 - bh2 + 2, bw2, 1);
          bx += bw2 + (r() < .2 ? 1 : 0);
        }
      });
      p(C.pot, 133, 9, 6, 5); p('rgba(0,0,0,.2)', 137, 9, 2, 5); p(C.plant, 132, 5, 3, 4); p(C.plantD, 136, 4, 3, 5); p(C.plant, 134, 2, 2, 4); p(C.plant, 138, 6, 2, 2);
      /* desk */
      p('rgba(0,0,0,.22)', 38, 78, 86, 2);
      p(C.deskHi, 40, 50, 81, 1); p(C.desk, 40, 51, 81, 1); p(C.deskD, 40, 52, 81, 2);
      p(C.deskD, 41, 54, 2, 25); p(C.deskD, 117, 54, 2, 25);
      p(C.desk, 104, 54, 13, 20); p(C.deskD, 104, 60, 13, 1); p(C.deskD, 104, 67, 13, 1); p(C.deskHi, 109, 57, 3, 1); p(C.deskHi, 109, 63, 3, 1); p(C.deskHi, 109, 70, 3, 1);
      /* papers, keyboard, mouse */
      p(C.paperD, 47, 49, 11, 1); p(C.paper, 46, 48, 11, 1); p(C.paper, 48, 47, 9, 1);
      p(C.kb, 75, 49, 15, 1); for (x = 76; x < 89; x += 2) p(C.key, x, 48, 1, 1); p(C.kb, 75, 48, 1, 1); p(C.kb, 89, 48, 1, 1);
      p(C.mon, 99, 48, 3, 2); p(C.monHi, 99, 48, 1, 1);
      /* monitor */
      p(C.mon, 79, 28, 28, 20); p(C.monHi, 79, 28, 28, 1); p(C.monHi, 79, 28, 1, 20);
      p(C.mon, 91, 48, 3, 1); p(C.mon, 87, 49, 11, 1);
      /* mug */
      p(C.mug, 110, 45, 4, 5); p(C.mugD, 113, 45, 1, 5); p(C.coffee, 111, 45, 2, 1); p(C.mug, 114, 46, 1, 1); p(C.mug, 115, 47, 1, 1); p(C.mug, 114, 48, 1, 1);
      /* chair */
      p(C.chair, 55, 36, 3, 21); p(C.chairHi, 55, 36, 1, 21);
      p(C.chair, 55, 57, 18, 2); p(C.chairHi, 55, 57, 6, 1);
      p(C.chair, 63, 59, 2, 13); p(C.chair, 57, 72, 15, 1); p(C.chairHi, 57, 73, 2, 1); p(C.chairHi, 63, 73, 2, 1); p(C.chairHi, 70, 73, 2, 1);
      /* me: at the keys while the lamp is on, asleep on my arms once it is off */
      if (lampOn) {
        p(C.hair, 63, 25, 7, 4); p(C.hair, 62, 27, 3, 6); p(C.hair, 69, 26, 2, 2);
        p(C.skin, 65, 29, 6, 5); p(C.skinD, 65, 30, 1, 2); p(C.skin, 71, 31, 1, 1); p(C.skinD, 66, 34, 4, 1);
        p('#cfe0ff', 69, 30, 2, 1); p(C.hair, 68, 30, 1, 1); p('#dfe8ff', 71, 30, 1, 2);
        p(C.skinD, 66, 35, 2, 2);
        p(C.tee, 62, 37, 8, 13); p(C.teeD, 62, 37, 2, 13); p(C.tee, 70, 38, 1, 3);
        p(C.tee, 62, 50, 7, 4); p(C.teeD, 62, 50, 2, 4);
      } else {
        for (var y3 = 42; y3 < 54; y3++) { var sx0 = 62 + Math.round((53 - y3) * .5); p(C.tee, sx0, y3, 8, 1); p(C.teeD, sx0, y3, 2, 1); }
        p(C.tee, 70, 45, 5, 3); p(C.skin, 74, 48, 9, 2); p(C.skinD, 74, 49, 9, 1);
        p(C.hair, 72, 41, 7, 6); p(C.hair, 71, 43, 1, 3); p(C.skinD, 73, 44, 1, 2); p(C.skin, 78, 46, 1, 1);
      }
      p(C.pant, 62, 54, 16, 3); p(C.pantD, 62, 56, 16, 1);
      p(C.pant, 75, 57, 3, 15); p(C.pantD, 75, 57, 1, 15);
      p(C.shoe, 75, 72, 6, 2); p('#3a3a44', 75, 72, 6, 1);
      /* desk lamp and its light */
      p(C.lamp, 41, 49, 7, 1); p(C.lampHi, 42, 48, 5, 1);
      ln(C.lamp, 43, 47, 41, 38); ln(C.lamp, 41, 38, 46, 32); disc(b, C.lampHi, OX + 41.5, 38.5, 1.1);
      [[47, 30, 3], [46, 31, 5], [46, 32, 6], [47, 33, 6]].forEach(function (sr) { p(C.lamp, sr[0], sr[1], sr[2], 1); });
      p(C.lampHi, 47, 30, 2, 1);
      if (lampOn) {
        p(C.bulb, 49, 34, 3, 1);
        for (y = 35; y < 50; y++) { var xl = Math.round(48 - (y - 35) * .45), xr = Math.round(52 + (y - 35) * .7); for (x = xl; x <= xr; x++) if (bay(x + OX, y) < .32) p('rgba(255,224,160,.45)', x, y); }
        p('rgba(255,236,190,.35)', 45, 47, 13, 2);
      } else {
        b.fillStyle = 'rgba(8,6,22,.5)'; b.fillRect(0, 0, W, H);
        b.drawImage(win, 0, 0);
      }
      /* screen glow on my face and the desk */
      p('rgba(150,180,255,.25)', 70, 29, 2, 6); p('rgba(150,180,255,.18)', 76, 48, 22, 2);
    }
    function frame(t) {
      g.drawImage(base, 0, 0);
      function p(c, x, y, w, h) { P(g, c, OX + x, y, w, h); }
      /* code on screen, typed a character at a time */
      p(C.scr, 81, 30, 24, 16);
      var cur = lines[lines.length - 1];
      var petting = pet >= 0 && t - pet < 34 && lampOn;
      if (!still && lampOn && !petting) { cur.shown += (t % 5 === 0) ? 0 : 1; if (cur.shown > cur.total + 3) { lines.shift(); lines.push(newLine()); cur = lines[lines.length - 1]; } }
      if (lampOn) lines.forEach(function (L, j) {
        var y = 31 + j * 2, x = 82 + L.ind, left = L.shown;
        L.toks.forEach(function (tk) { var n = Math.min(tk.n, Math.max(0, left)); if (n > 0) p(tk.c, x, y, Math.min(n, 104 - x), 1); x += tk.n + 1; left -= tk.n + 1; });
        if (L === cur && ((t >> 2) & 1)) { var cx = 82 + L.ind + Math.min(L.shown, L.total); if (cx < 104) p('#e6e6e6', cx, y, 1, 1); }
      });
      p('rgba(255,255,255,.05)', 81, 30, 24, 8);
      if (!lampOn) { var bx = Math.abs(((t * .5) % 40) - 20), by = Math.abs(((t * .3) % 26) - 13); p('#24345e', 82 + bx, 31 + by, 3, 1); p('#1a2645', 82 + bx, 32 + by, 3, 1); }
      var d = dyn.getContext('2d'); d.clearRect(0, 0, W, H);
      function q(c, x, y, w, h) { P(d, c, OX + x, y, w, h); }
      function ql(c, x0, y0, x1, y1) { line(d, c, OX + x0, y0, OX + x1, y1); }
      var px0 = 79, py0 = 63;
      if (lampOn && petting) {
        /* reaching down to pet the puppy */
        var k = t - pet, tx = 82 + (((k >> 1) & 1) ? 1 : -1), ty = py0 - 1, f2 = Math.min(1, k / 4);
        var hx = Math.round(75 + (tx - 75) * f2), hy = Math.round(47 + (ty - 47) * f2);
        q(C.tee, 69, 39, 2, 4); ql(C.skinD, 69, 43, hx - 1, hy); ql(C.skin, 70, 43, hx, hy); q(C.skin, hx - 1, hy - 1, 3, 2);
      } else if (lampOn) {
        /* hands on the keys */
        q(C.tee, 69, 39, 2, 4); ql(C.skin, 71, 43, 75, 47); ql(C.skinD, 70, 43, 74, 47);
        var up = !still && cur.shown < cur.total && (t & 1);
        q(C.skin, 75, up ? 46 : 47, 3, 1); q(C.skinD, 76, up ? 47 : 48, 2, 1);
      }
      /* steam off the coffee */
      if (!still || true) for (var k = 0; k < 3; k++) {
        var ph = (t * .45 + k * 2.4) % 7, sy = 44 - ph, sx = 111 + k % 2 + Math.round(Math.sin((t + k * 4) * .45));
        P(g, 'rgba(255,255,255,' + (.5 - ph * .06).toFixed(2) + ')', OX + sx, Math.round(sy));
      }
      /* now and then a plane crosses the window */
      if (plane < 0 && t % 140 === 30) plane = 0;
      if (plane >= 0) { var px2 = 13 + plane * .25; if (px2 > 40) plane = -1; else { plane++; if ((t >> 2) & 1) p('#ff5a4a', Math.round(px2), 13, 1, 1); else p('#f4f4f4', Math.round(px2), 13, 1, 1); } }
      /* the puppy */
      if (lampOn) {
        var happy = petting;
        sprite(d, PUP, { e: C.pupD, p: C.pup, L: C.pupL, k: happy ? C.pupD : C.nose, n: C.nose }, OX + px0, py0);
        var wag = happy ? (t & 1) : ((t >> 1) & 1);
        q(C.pupD, px0 + 12, py0 + 6 - wag, 1, 1); q(C.pupD, px0 + 13, py0 + 5 - wag * 2, 1, 1);
        if (happy || (t % 90) < 12) q(C.tongue, 1 + px0, py0 + 4, 1, 1);
        if (happy) sprite(d, HEART, { h: C.heart }, OX + px0 + 4, py0 - 6 - (((t - pet) >> 3) % 3));
        q('rgba(0,0,0,.25)', px0 + 1, 74, 11, 1);
      } else {
        sprite(d, PUPZ, { e: C.pupD, p: C.pup, L: C.pupL, k: C.pupD, n: C.nose }, OX + px0, 69);
        q('rgba(0,0,0,.25)', px0, 74, 13, 1);
        d.globalCompositeOperation = 'source-atop'; d.fillStyle = 'rgba(8,6,22,.5)'; d.fillRect(0, 0, W, H); d.globalCompositeOperation = 'source-over';
      }
      g.drawImage(dyn, 0, 0);
      if (!lampOn) [[77, 38], [86, 65]].forEach(function (z, i) {
        for (var j = 0; j < 2; j++) {
          var ph = ((t * .12) + j * 2 + i) % 4;
          g.globalAlpha = Math.max(0, .9 - ph * .22);
          sprite(g, ['zzz', '..z', '.z.', 'zzz'], { z: '#d5dcf7' }, OX + z[0] + Math.round(ph * 1.5), Math.round(z[1] - ph * 3));
        }
        g.globalAlpha = 1;
      });
    }
    cv.addEventListener('click', function (e) {
      var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W - OX, y = (e.clientY - r.top) / r.height * H;
      if (x >= 38 && x <= 56 && y >= 28 && y <= 51) { lampOn = !lampOn; build(); frame(F); return; }
      if (x >= 77 && x <= 95 && y >= 58 && y <= 76) { if (lampOn) { pet = F; if (still) frame(F + 6); } return; }
      if (x >= 78 && x <= 107 && y >= 27 && y <= 48) { for (var k = 0; k < 6; k++) { lines.shift(); var L = newLine(); L.shown = L.total; lines.push(L); } lines[7].shown = 0; frame(F); }
    });
    var rt2 = document.getElementById('px-roomtap'); if (rt2 && matchMedia('(hover: none)').matches) rt2.textContent = 'tap the lamp or the puppy';
    build(); frame(0);
    add(cv, { tick: frame });
    var ww = cv.parentNode.clientWidth;
    addEventListener('resize', function () { var cw = cv.parentNode.clientWidth; if (cw !== ww) { ww = cw; build(); frame(F); } });
  })();

  /* ---------- YouTube helpers ---------- */
  window.__ytLoad = window.__ytLoad || function (cb) {
    if (window.YT && window.YT.Player) return cb();
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { if (prev) prev(); cb(); };
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) { var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s); }
  };
  function capsOff(p) { try { p.setOption('captions', 'track', {}); } catch (x) {} try { p.unloadModule('captions'); } catch (x) {} try { p.unloadModule('cc'); } catch (x) {} }
  var music = { pause: function () {} };

  /* ---------- the video store ---------- */
(function () {
  function lines(words, n) {
    var total = words.join(' ').length, out = [], cur = [], target = total / n;
    words.forEach(function (w) {
      var len = cur.join(' ').length;
      if (cur.length && out.length < n - 1 && len + w.length / 2 > target) { out.push(cur.join(' ')); cur = []; }
      cur.push(w);
    });
    out.push(cur.join(' '));
    return out;
  }
  function fit(c) {
    var body = c.querySelector('.case__body'), t = c.querySelector('.case__t'), d = c.querySelector('.case__d');
    var title = c.dataset.title; if (!body || !t || !title) return;
    var dir = c.dataset.dir, yr = c.dataset.year, words = title.split(/\s+/);
    var W = body.clientWidth * 0.86, H = body.clientHeight * 0.97, best = null;
    d.textContent = dir ? 'By ' + dir : yr;
    var f2 = Math.max(9, Math.round(W * 0.16)); c.style.setProperty('--fd', f2 + 'px');
    while (d.offsetHeight > H && f2 > 7) { f2 -= .5; c.style.setProperty('--fd', f2 + 'px'); }
    for (var n = 1; n <= Math.min(4, words.length); n++) {
      var ls = lines(words, n);
      t.textContent = '';
      ls.forEach(function (l, i) { if (i) t.appendChild(document.createElement('br')); t.appendChild(document.createTextNode(l)); });
      var lo = 6, hi = 64;
      while (hi - lo > .5) { var m = (lo + hi) / 2; c.style.setProperty('--fs', m + 'px'); if (t.offsetHeight <= H && t.offsetWidth + d.offsetWidth <= W) lo = m; else hi = m; }
      if (!best || lo > best.fs * 1.12) best = { fs: lo, ls: ls };
    }
    t.textContent = '';
    best.ls.forEach(function (l, i) { if (i) t.appendChild(document.createElement('br')); t.appendChild(document.createTextNode(l)); });
    c.style.setProperty('--fs', best.fs + 'px');
  }
  function fitAll() { document.querySelectorAll('.case').forEach(fit); }
  fitAll(); addEventListener('load', fitAll);
  if (document.fonts) { document.fonts.ready.then(fitAll); document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', fitAll); if (document.fonts.load) document.fonts.load('800 30px Inter').then(fitAll); }
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fitAll, 150); });
})();
(function () {
  var dlg = document.getElementById('vhs'); if (!dlg || !dlg.showModal) return;
  var $ = function (id) { return document.getElementById(id); };
  var clam = dlg.querySelector('.clam'), cass = $('vhs-cass'), screen = $('vhs-screen'), pl = $('vhs-pl'), last = null, yp = null;
  function stopTrailer() { clam.classList.remove('rolling'); if (yp && yp.destroy) { try { yp.destroy(); } catch (x) {} } yp = null; screen.innerHTML = ''; }
  function open(b) {
    var d = b.dataset, cov = $('vhs-cover');
    stopTrailer();
    cov.style.setProperty('--c', getComputedStyle(b).getPropertyValue('--c'));
    cov.textContent = '';
    if (d.cover) { var im = document.createElement('img'); im.src = d.cover; im.alt = 'Cover of ' + d.title; im.referrerPolicy = 'no-referrer'; cov.appendChild(im); }
    else { var g = document.createElement('div'); g.className = 'gen'; g.textContent = d.title; cov.appendChild(g); }
    var can = !!d.yt;
    $('vhs-lt').textContent = can ? '\u25b6 Play trailer' : d.title;
    $('vhs-ls').textContent = can ? '' : ((d.stars || (d.date ? 'unrated' : 'staff pick')) + (d.liked === 'true' ? '  \u2665' : ''));
    $('vhs-ld').textContent = can ? '' : d.date ? 'watched ' + d.date + (d.rewatch === 'true' ? ' (rewatch)' : '') : (d.note || 'one of my favourites');
    $('vhs-t').textContent = d.title + (d.year ? ' (' + d.year + ')' : '');
    var bits = [];
    if (d.stars) { bits.push('My rating ' + d.stars); }
    if (d.liked === 'true') { bits.push(d.date ? 'Liked' : 'One of my all-time top 4'); }
    if (d.date) { bits.push('Watched ' + d.date); }
    if (d.note) { bits.push(d.note); }
    $('vhs-m').textContent = bits.join(' \u00b7 ');
    $('vhs-a').href = d.link || '#';
    cass.classList.toggle('can', can); pl.hidden = true;
    if (can) { cass.setAttribute('role', 'button'); cass.tabIndex = 0; cass.setAttribute('aria-label', 'Play the trailer of ' + d.title); }
    else { cass.removeAttribute('role'); cass.removeAttribute('tabindex'); cass.removeAttribute('aria-label'); }
    last = b; b.classList.add('out');
    setTimeout(function () { dlg.showModal(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220);
  }
  function play() {
    if (!last || !last.dataset.yt || clam.classList.contains('rolling')) return;
    var id = last.dataset.yt;
    music.pause(); clam.classList.add('rolling');
    if (location.protocol === 'file:') { screen.innerHTML = '<p>Trailers play when the page is opened from the web.</p>'; return; }
    var d = document.createElement('div'); screen.appendChild(d);
    __ytLoad(function () {
      if (!dlg.open || !clam.classList.contains('rolling')) return;
      yp = new YT.Player(d, { host: 'https://www.youtube-nocookie.com', videoId: id, playerVars: { autoplay: 1, playsinline: 1, rel: 0, cc_load_policy: 0, iv_load_policy: 3 },
        events: { onReady: function (e) { capsOff(e.target); e.target.playVideo(); }, onApiChange: function (e) { capsOff(e.target); },
          onStateChange: function (e) { if (e.data === 1) { capsOff(e.target); setTimeout(function () { capsOff(e.target); }, 1500); } else if (e.data === 0) stopTrailer(); },
          onError: function () { screen.innerHTML = ''; var p = document.createElement('p'), a = document.createElement('a'); a.href = 'https://www.youtube.com/watch?v=' + id; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'This trailer only plays on YouTube itself \u2197'; p.appendChild(a); screen.appendChild(p); } } });
    });
  }
  cass.addEventListener('click', play);
  cass.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
  document.querySelectorAll('.case').forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  $('vhs-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });
  dlg.addEventListener('close', function () { stopTrailer(); if (last) { last.classList.remove('out'); last.focus(); } });
})();
(function () {
  var store = document.querySelector('.store'); if (!store) return;
  store.querySelectorAll('.case').forEach(function (c, i) { c.style.setProperty('--i', i); c.addEventListener('animationend', function (e) { if (e.animationName === 'slidein') c.classList.add('settled'); }); });
  function lit() { store.classList.add('lit'); }
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { lit(); io.disconnect(); } }); }, { threshold: .15 }); io.observe(store); } else lit();
  var picks = store.querySelectorAll('.shelfset--picks .case');
  setInterval(function () { if (!picks.length || document.hidden) return; var c = picks[Math.floor(Math.random() * picks.length)]; if (!c.classList.contains('settled')) return; c.classList.add('peek'); setTimeout(function () { c.classList.remove('peek'); }, 1300); }, 4200);
})();

  /* ---------- football ---------- */
  (function () {
    var afc = document.getElementById('px-afc'), eb = document.getElementById('px-ebfc');
    var H = 30, SC = 6;
    if (afc) (function () {
      var g = afc.getContext('2d'), W, shot = -1;
      var RED = '#b7202e', RED2 = '#a01c29', G1 = '#f2cf6b', G2 = '#d6a943', G3 = '#a57b2a', DK = '#5c1118';
      function draw(t) {
        W = afc.width;
        P(g, RED, 0, 0, W, H);
        var cx = Math.round(W / 2) - 12, cy = 12, k = shot >= 0 ? t - shot : 99, rec = k < 2 ? -1 : 0;
        /* barrel pointing right: cascabel, reinforce rings, muzzle swell */
        var prof = [1, 1.5, 3, 3, 3, 3, 3, 2.6, 2.6, 2.5, 2.5, 2.4, 2.4, 2.3, 2.2, 2.2, 2.1, 2.1, 2, 2, 2, 2.6, 2.6];
        for (var i = 0; i < prof.length; i++) {
          var th = prof[i], bx = cx + i + rec;
          for (var j = -3; j <= 3; j++) {
            if (Math.abs(j + .5) > th) continue;
            var c = j < -th * .35 ? G1 : j > th * .3 ? G3 : G2;
            if (i === 6 || i === 13) c = j > th * .3 ? G2 : G1;
            P(g, c, bx, cy + j);
          }
        }
        P(g, G3, cx + prof.length - 1 + rec, cy - 1, 1, 2);
        /* carriage and wheel */
        for (i = 0; i < 13; i++) P(g, i < 2 ? G2 : G3, cx + 3 + i, cy + 3, 1, 2 + (i > 3 && i < 10 ? 1 : 0));
        P(g, G2, cx + 3, cy + 3, 13, 1);
        P(g, G3, cx + 1, cy + 5, 4, 1); P(g, G3, cx, cy + 6, 3, 1);
        disc(g, G3, cx + 11, cy + 7, 4.6); disc(g, RED, cx + 11, cy + 7, 3.2);
        line(g, G2, cx + 8, cy + 4, cx + 14, cy + 10); line(g, G2, cx + 14, cy + 4, cx + 8, cy + 10); P(g, G2, cx + 11, cy + 3, 1, 9); P(g, G2, cx + 7, cy + 7, 9, 1);
        disc(g, G1, cx + 11, cy + 7, 1.2);
        P(g, RED2, cx - 1, cy + 12, 22, 1); P(g, RED2, cx + 4, cy + 13, 14, 1);
        if (k < 26) {
          var mx = cx + prof.length + 1, my = cy;
          if (k < 2) { disc(g, '#fff3c4', mx + 2, my, 2.6); disc(g, G1, mx + 3, my, 1.4); }
          for (var p = 0; p < 6; p++) { var age = k - p * .4; if (age < 0 || age > 14) continue; P(g, age > 9 ? '#d58b8f' : '#f5d9d4', mx - 2 + Math.sin(p * 2) * 2 + age * .2, my - age * .7 - p * .5, age < 5 ? 2 : 1, age < 5 ? 2 : 1); }
          var bt = k * 1.3, ballx = mx + bt * 1.6, bally = my - bt * .35 + bt * bt * .028;
          if (ballx < W + 2) { P(g, '#2b0a10', ballx, bally, 2, 2); P(g, '#5c1118', ballx, bally, 1, 1); }
        }
      }
      function size() { fit(afc, SC, H); draw(F); }
      afc.addEventListener('click', function () { shot = F; if (still) { draw(shot + 1); } });
      add(afc, { tick: function (t) { if (shot >= 0 && t - shot < 30) draw(t); } });
      size(); addEventListener('resize', size);
    })();
    if (eb) (function () {
      var g = eb.getContext('2d'), W, swim = -1, x0 = 0;
      var RED = '#b3232b', GOLD = '#e7b23c', BK = '#5b6f85', BK2 = '#7c8fa3', SV = '#c3ced6', BL = '#eef2f3', EYE = '#1a1f26', TL = '#8a99a8';
      function bgd() {
        for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) P(g, (x / W) + (y / H) * .6 < .8 ? RED : GOLD, x, y);
      }
      function fish(x, y, wag) {
        var L = 22;
        for (var i = 0; i <= L; i++) {
          var u = i / L, h = 4.6 * Math.pow(Math.sin(Math.PI * Math.min(.98, u * .92 + .04)), .75);
          for (var j = -Math.ceil(h); j <= Math.ceil(h); j++) {
            if (Math.abs(j) > h) continue;
            var c = j < -h * .45 ? BK : j < -h * .1 ? BK2 : j < h * .45 ? SV : BL;
            if (c === SV && (i + j) % 3 === 0 && i > 4 && i < 18) c = BL;
            P(g, c, x + L - i, y + j);
          }
        }
        var ty = y + wag;
        line(g, TL, x - 1, ty, x - 5, ty - 4); line(g, TL, x - 1, ty, x - 5, ty + 4); P(g, TL, x - 2, ty - 1, 1, 3); P(g, BK, x - 6, ty - 5); P(g, BK, x - 6, ty + 5);
        P(g, EYE, x + L - 4, y - 1); P(g, BL, x + L - 5, y - 2);
        line(g, BK, x + L - 7, y - 3, x + L - 7, y + 2);
        P(g, BK2, x + 9, y - 6, 4, 1); P(g, BK2, x + 10, y - 7, 2, 1);
      }
      function draw(t) {
        W = eb.width; bgd();
        var k = swim >= 0 ? t - swim : -1, fx, fy = 15 + Math.round(Math.sin(t * .25));
        if (k >= 0 && k < 40) {
          var s = k / 40, travel = W + 34;
          fx = Math.round((Math.round(W / 2) - 11) + s * travel); if (fx > W + 6) fx -= travel;
        } else { fx = Math.round(W / 2) - 11; if (k >= 40) swim = -1; }
        fish(fx, fy, k >= 0 ? ((t & 1) ? 1 : -1) : ((t >> 2) & 1 ? 1 : 0));
        if (k >= 0 && k < 40) for (var b = 0; b < 3; b++) { var by = fy - 6 - ((k * .6 + b * 3) % 10); P(g, 'rgba(255,255,255,.6)', fx + 24 + b * 2 - (k * .3 % 3), by); }
      }
      function size() { fit(eb, SC, H); draw(F); }
      eb.addEventListener('click', function () { if (swim < 0) swim = F; });
      add(eb, { tick: draw });
      size(); addEventListener('resize', size);
    })();
  })();

  /* ---------- music: a pixel record player ---------- */
  (function () {
    var cv = document.getElementById('px-tt'), btn = document.getElementById('px-play'), deck = document.querySelector('.px-deck');
    var items2 = [].map.call(document.querySelectorAll('#px-songs li'), function (li) { return { id: li.dataset.id, t: li.textContent, c: li.dataset.cover || 'https://i.ytimg.com/vi/' + li.dataset.id + '/hqdefault.jpg' }; });
    if (!cv) return;
    var g = cv.getContext('2d'), W = 72, H = 44, on = false, ang = 0, arm = 0, label = null, i = 0;
    cv.width = W; cv.height = H;
    function loadLabel() {
      if (!items2.length) return;
      var im = new Image(); im.referrerPolicy = 'no-referrer';
      im.onload = function () {
        var r = 8, lc = layer(2 * r, 2 * r), lg = lc.getContext('2d'), s = Math.min(im.width, im.height);
        lg.imageSmoothingQuality = 'high'; lg.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 2 * r, 2 * r);
        label = lc; draw(F);
      };
      im.src = items2[i].c;
    }
    var CX = 25, CY = 22, R = 18;
    function draw() {
      var d = dark(), ink = css('--ink') || '#222';
      g.clearRect(0, 0, W, H);
      /* plinth */
      var wood = d ? '#3a2b24' : '#6e4a30', wood2 = d ? '#30231d' : '#5e3e28', edge = d ? '#211813' : '#3e2819';
      P(g, wood, 1, 1, W - 2, H - 3); P(g, edge, 1, H - 2, W - 2, 1); P(g, wood, 0, 2, 1, H - 5); P(g, wood, W - 1, 2, 1, H - 5);
      for (var y = 3; y < H - 3; y += 4) for (var x = 2; x < W - 2; x++) if (bay(x * 3, y) < .3) P(g, wood2, x, y);
      P(g, d ? '#4b3a30' : '#8a5e3d', 1, 1, W - 2, 1);
      /* platter and record */
      disc(g, '#3c3c40', CX, CY, R + 1.2);
      disc(g, '#151518', CX, CY, R);
      for (var rr = 9; rr < R - .5; rr += 2) disc(g, '#202026', CX, CY, rr + .6, function (x, y) { var q = Math.hypot(x + .5 - CX, y + .5 - CY); return q > rr - .2; });
      disc(g, '#151518', CX, CY, 9.5);
      /* the label spins */
      if (label) {
        var tmp = layer(16, 16), tg = tmp.getContext('2d');
        tg.imageSmoothingEnabled = false; tg.translate(8, 8); tg.rotate(ang); tg.drawImage(label, -8, -8); tg.setTransform(1, 0, 0, 1, 0, 0);
        var mk = layer(16, 16); disc(mk.getContext('2d'), '#000', 8, 8, 7.6);
        tg.globalCompositeOperation = 'destination-in'; tg.drawImage(mk, 0, 0);
        g.imageSmoothingEnabled = false; g.drawImage(tmp, CX - 8, CY - 8);
      } else {
        disc(g, '#c4462f', CX, CY, 7.5);
        P(g, '#f2d7a0', CX + Math.round(Math.cos(ang) * 4), CY + Math.round(Math.sin(ang) * 4), 2, 1);
      }
      disc(g, '#d9d9dc', CX, CY, 1.1);
      /* fixed sheen on the grooves */
      for (var a = -2.5; a < -1.7; a += .06) { P(g, '#55555f', CX + Math.cos(a) * (R - 3), CY + Math.sin(a) * (R - 3)); P(g, '#3a3a44', CX + Math.cos(a) * (R - 6), CY + Math.sin(a) * (R - 6)); }
      for (a = .7; a < 1.3; a += .07) P(g, '#3a3a44', CX + Math.cos(a) * (R - 4), CY + Math.sin(a) * (R - 4));
      /* tonearm */
      var px = W - 12, py = 8, rest = [W - 9, H - 9], play = [CX + 11, CY + 7];
      var hx = rest[0] + (play[0] - rest[0]) * arm, hy = rest[1] + (play[1] - rest[1]) * arm;
      disc(g, '#9a9aa2', px + .5, py + .5, 3.2); disc(g, '#cfcfd4', px + .5, py + .5, 1.6);
      line(g, '#d7d7dc', px, py, hx, hy); line(g, '#8d8d95', px + 1, py, hx + 1, hy);
      P(g, '#e8e8ec', Math.round(hx) - 1, Math.round(hy) - 1, 3, 3); P(g, '#555', Math.round(hx), Math.round(hy) + 1);
      P(g, '#2d2d33', W - 9, H - 11, 4, 2);
      /* switch and lamp */
      P(g, '#1e1e22', W - 18, H - 8, 5, 3); P(g, on ? '#ff5a4a' : '#5a2a28', W - 25, H - 7, 2, 2);
      if (on) P(g, 'rgba(255,90,74,.35)', W - 26, H - 8, 4, 4);
    }
    add(cv, { tick: function () {
      var moved = false;
      if (on && arm < 1) { arm = Math.min(1, arm + .2); moved = true; }
      if (!on && arm > 0) { arm = Math.max(0, arm - .2); moved = true; }
      if (on && arm >= 1) { ang += .58; moved = true; }
      if (moved) draw();
    } });
    draw(); loadLabel();
    if (!items2.length || !btn) { if (btn) btn.hidden = true; return; }
    var now = document.getElementById('px-song'), out = deck.querySelector('.px-out'), player = null, ready = false, want = false;
    function setOn(p) { on = p; deck.classList.toggle('on', p); btn.innerHTML = p ? '&#10074;&#10074; Pause' : '&#9654; Play'; btn.setAttribute('aria-label', p ? 'Pause' : 'Play'); if (still) { arm = p ? 1 : 0; draw(); } }
    function offsite(msg) {
      out.hidden = false; out.textContent = msg || '';
      if (!msg) { out.appendChild(document.createTextNode('This song only plays on YouTube itself: ')); var a = document.createElement('a'); a.href = 'https://www.youtube.com/watch?v=' + items2[i].id; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'listen there \u2197'; out.appendChild(a); }
    }
    function next() { i = (i + 1) % items2.length; now.textContent = items2[i].t; loadLabel(); player.loadVideoById(items2[i].id); }
    function build() {
      if (location.protocol === 'file:') return;
      __ytLoad(function () {
        player = new YT.Player('px-yt', { host: 'https://www.youtube-nocookie.com', videoId: items2[i].id, width: 200, height: 200, playerVars: { autoplay: 0, playsinline: 1, rel: 0, controls: 0 },
          events: { onReady: function () { ready = true; player.unMute(); player.setVolume(85); if (want) player.playVideo(); },
            onStateChange: function (e) { if (e.data === 1) setOn(true); else if (e.data === 2) setOn(false); else if (e.data === 0) { if (items2.length > 1) next(); else setOn(false); } },
            onError: function () { setOn(false); items2[i].bad = true; if (items2.every(function (x) { return x.bad; })) offsite(); else { do { i = (i + 1) % items2.length; } while (items2[i].bad); next(); } } } });
      });
    }
    function toggle() {
      if (location.protocol === 'file:') { setOn(!on); offsite('The song plays when the page is opened from the web, not as a file.'); return; }
      if (on) { setOn(false); want = false; if (ready) player.pauseVideo(); return; }
      setOn(true); want = true; if (ready) player.playVideo(); else if (!player) build();
    }
    music.pause = function () { if (on) toggle(); };
    btn.addEventListener('click', toggle); cv.addEventListener('click', toggle);
    build();
  })();

  /* ---------- rabbit hole ---------- */
  (function () {
    var cv = document.getElementById('px-rabbit'); if (!cv) return;
    var g = cv.getContext('2d'), W, H = 24, GY = 18, SC = 5, x = -12, st = 'in', k = 0, hole, hop = 0, face = 1;
    var SIT = ['......bb..', '......pb..', '.....bpb..', '.....bbbb.', '..bbbbbbeb', '.bbbbbbbbn', 'wbbbbbbbb.', '..bb..bb..'];
    var AIR = ['..........', '.......bb.', '......bpbb', '..bbbbbbbb', '.bbbbbbbeb', 'wbbbbbbbbn', 'bb.....bb.', 'b........b'];
    var LOOK = ['......bb..', '......pb..', '.....bpb..', '.....bbbb.', '.....bbbeb', '.....bbbbn', '..........', '..........'];
    var ARC = [0, -2, -3, -3, -2, 0];
    var rr = rng(11), tufts = [];
    function pal() { var d = dark(); return { b: d ? '#a08b76' : '#8c7461', p: '#e6a3a0', e: '#1a1310', n: '#d98c8c', w: '#f4efe6', g: d ? '#6a7a5a' : '#6f8456', gd: d ? '#3c4636' : '#a9b597', ground: d ? '#5b5148' : '#cdbfae', hole: d ? '#0c0a08' : '#2a211b', soil: d ? '#3f362e' : '#9c8571' }; }
    function size() { W = fit(cv, SC, H); hole = Math.round(W * .72); tufts = []; for (var i = 0; i < W / 9; i++) tufts.push(Math.floor(rr() * W)); }
    function draw(t) {
      var c = pal();
      g.clearRect(0, 0, W, H);
      for (var xx = 0; xx < W; xx++) { P(g, c.ground, xx, GY); if (bay(xx, GY + 1) < .5) P(g, c.ground, xx, GY + 1); if (bay(xx, GY + 2) < .2) P(g, c.ground, xx, GY + 2); }
      tufts.forEach(function (tx) { if (Math.abs(tx - hole) < 7) return; P(g, c.g, tx, GY - 1); P(g, c.g, tx + 1, GY - 2); P(g, c.g, tx + 2, GY - 1); });
      P(g, c.soil, hole - 6, GY - 1, 2, 1); P(g, c.soil, hole + 5, GY - 1, 2, 1); P(g, c.soil, hole + 7, GY, 1, 1);
      P(g, c.hole, hole - 4, GY, 9, 1); P(g, c.hole, hole - 3, GY + 1, 7, 1); P(g, c.hole, hole - 2, GY - 1, 5, 1);
      var rows = SIT, y = GY - 8, clip;
      if (st === 'in' || st === 'off') { var ph = hop % 6; rows = ph ? AIR : SIT; y += ARC[ph]; }
      else if (st === 'sniff') { rows = SIT; if ((k >> 1) & 1) y += 0; }
      else if (st === 'dive') { rows = AIR; y = GY - 8 + Math.min(9, k * 1.5); clip = GY; }
      else if (st === 'under') return;
      else if (st === 'peek') { rows = LOOK; y = GY - 8 + Math.max(2, 8 - k * 2); clip = GY; face = (k >> 3) & 1 ? -1 : 1; }
      var p2 = { b: c.b, p: c.p, e: c.e, n: (st === 'sniff' && (k & 2)) ? c.p : c.n, w: c.w };
      sprite(g, rows, p2, Math.round(x), Math.round(y), face < 0, clip);
    }
    function step() {
      k++;
      if (st === 'in') { hop++; if (hop % 6) x += 1.6; face = 1; if (x >= hole - 22 && hop % 6 === 0) { st = 'sniff'; k = 0; } }
      else if (st === 'sniff') { if (k > 14) { st = 'go'; k = 0; } }
      else if (st === 'go') { st = 'in2'; }
      if (st === 'in2') { hop++; if (hop % 6) x += 1.6; if (x >= hole - 5) { st = 'dive'; k = 0; x = hole - 5; } }
      else if (st === 'dive') { if (k > 6) { st = 'under'; k = 0; } }
      else if (st === 'under') { if (k > 30) { st = 'peek'; k = 0; x = hole - 5; } }
      else if (st === 'peek') { if (k > 28) { st = 'dive'; k = 4; if (rr() < .5) { st = 'wait'; k = 0; } } }
      else if (st === 'wait') { if (k > 22) { st = 'in'; x = -12; hop = 0; k = 0; } }
      else if (st === 'off') { hop++; if (hop % 6) x += 2; if (x > W + 4) { st = 'wait'; k = 0; } }
    }
    function view() { if (st === 'in2') { st = 'in'; draw(F); st = 'in2'; } else if (st === 'wait') { var s = st; st = 'under'; draw(F); st = s; } else draw(F); }
    cv.addEventListener('click', function () { if (st === 'under' || st === 'wait' || st === 'dive' || st === 'peek') { st = 'peek'; k = 0; x = hole - 5; } else { st = 'off'; face = 1; } });
    size();
    if (still) { x = hole - 24; st = 'sniff'; }
    view();
    add(cv, { tick: function () { step(); view(); } });
    addEventListener('resize', function () { size(); view(); });
  })();

  /* ---------- a dog that runs along as you scroll and does a trick in every section ---------- */
  (function () {
    var cv = document.getElementById('px-dog'); if (!cv) return;
    document.body.appendChild(cv);
    var g = cv.getContext('2d'), W = cv.width, H = cv.height, GY = 22;
    var spr = layer(16, 10), sg = spr.getContext('2d');
    var C = { p: '#d9b089', d: '#a97b54', L: '#f2dcc0', k: '#2a1d18', n: '#2a1d18', t: '#a97b54', r: '#c0392b' };
    var HEAD = ['...........dd...', '..........pppp..', '..........pkppn.', '..........ppLL..', '.........ppp....'];
    var BODY = ['..pppppppppp....', '..pppppppppL....', '..pppppppppp....'];
    var LEGS = {
      stand: ['..p..p....p..p..', '..p..p....p..p..'],
      runA: ['.pp...p..p...pp.', 'p......pp......p'],
      runB: ['...pp.....pp....', '...p.p...p.p....'],
      tuck: ['..pppp....pppp..', '................']
    };
    function paint(legs, tail, opts) {
      opts = opts || {};
      sg.clearRect(0, 0, 16, 10);
      var rows = HEAD.concat(BODY, LEGS[legs]);
      for (var y = 0; y < rows.length; y++) for (var x = 0; x < 16; x++) {
        var ch = rows[y][x]; if (ch === '.') continue;
        var c = C[ch];
        if (ch === 'k' && opts.blink) c = C.d;
        sg.fillStyle = c; sg.fillRect(x, y, 1, 1);
      }
      sg.fillStyle = C.t;
      if (tail) { sg.fillRect(1, 4, 1, 1); sg.fillRect(0, 3, 1, 1); } else { sg.fillRect(1, 5, 1, 1); sg.fillRect(0, 6, 1, 1); }
      if (opts.tongue) { sg.fillStyle = '#e8848a'; sg.fillRect(13, 4, 1, 1); }
    }
    function put(x, y, rot, flip, px, py) {
      /* draw the sprite rotated about (px, py) within the sprite, its pivot landing at (x, y) */
      g.save(); g.imageSmoothingEnabled = false;
      g.translate(Math.round(x), Math.round(y)); if (flip) g.scale(-1, 1); g.rotate(rot || 0);
      g.drawImage(spr, -px, -py); g.restore();
    }
    var NOTE = ['..xx', '..x.', '..x.', 'xxx.', 'xx..'], BALL = ['.ww.', 'wkkw', 'wkkw', '.ww.'], Z = ['zzz', '..z', '.z.', 'zzz'];
    var mode = 'top', dir = 1, flipAt = -99, mk = 0, T = 0, dogX = null;
    var ids = ['films', 'football', 'music', 'rabbit-holes'], secs = ids.map(function (id) { return document.getElementById(id); });
    var force = null; window.__dog = function (m) { force = m; };
    function where() {
      if (force) return force;
      var mid = innerHeight * .5, m = 'top';
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < mid) m = ids[i]; });
      var room = document.getElementById('px-room');
      if (room && room.getBoundingClientRect().top < innerHeight * .75) m = 'end';
      return m;
    }
    function tick(t) {
      T = t;
      g.clearRect(0, 0, W, H);
      var m = where(); if (m !== mode) { mode = m; mk = t; }
      /* stand on the section bar and walk to the section you are in */
      var nav = document.querySelector('.px-nav'), S2 = innerWidth > 700 ? 3 : 2;
      cv.style.width = W * S2 + 'px'; cv.style.height = H * S2 + 'px';
      var k = t - mk, cx = 9, walking = false;
      if (nav) {
        var nr = nav.getBoundingClientRect(), on = nav.querySelector('a.on'), tx;
        if (mode === 'end') tx = nr.right - 12;
        else if (on) { var ar = on.getBoundingClientRect(); tx = ar.left + ar.width / 2; }
        else tx = nr.left + 12;
        var want = tx - (cx + 8) * S2;
        if (dogX === null) dogX = want;
        var diff = want - dogX, step = 7 * S2;
        if (Math.abs(diff) > 2 && !still) { walking = true; dir = diff > 0 ? 1 : -1; dogX += Math.abs(diff) < step ? diff : dir * step; mk = t; k = 0; }
        else dogX = want;
        cv.style.left = Math.round(dogX) + 'px';
        cv.style.top = Math.round(nr.top - 2 - GY * S2) + 'px';
      }
      if (t - flipAt < 10) {
        /* backflip when clicked */
        var f = (t - flipAt) / 10, hy = Math.sin(f * Math.PI) * 9;
        paint('tuck', true); put(cx + 8, GY - 5 - hy, f * Math.PI * 2 * -1, false, 8, 5); return;
      }
      if (walking) {
        var fr = t & 1;
        paint(fr ? 'runA' : 'stand', fr, { tongue: true });
        put(cx + 8, GY - 10 + (fr ? -1 : 0), 0, dir < 0, 8, 0);
        return;
      }
      var wag = (t >> 1) & 1;
      if (mode === 'top') {
        /* chases its tail in a spin */
        paint(k % 8 < 4 ? 'runA' : 'runB', wag, { tongue: true });
        put(cx + 8, GY - 10, 0, ((k >> 2) & 1) === 1, 8, 0);
      } else if (mode === 'films') {
        /* sits up and begs, like at the snack counter */
        paint('stand', wag, { tongue: (k % 20) < 10 });
        put(cx + 4, GY - 1, -1.05 + Math.sin(k * .5) * .05, false, 3, 9);
      } else if (mode === 'football') {
        /* keeps the ball up with its nose */
        paint('stand', wag); put(cx + 8, GY - 10, 0, false, 8, 0);
        var ph = (k % 8) / 8, by = GY - 10 - Math.sin(ph * Math.PI) * 9;
        sprite(g, BALL, { w: '#f4f4f4', k: '#222' }, cx + 13, Math.round(by) - 3);
      } else if (mode === 'music') {
        /* dances on its hind legs, side to side */
        paint('stand', wag, { tongue: true, blink: (k % 4) === 0 });
        var sway = Math.sin(k * .9) * .35, hop = (k & 1) ? 1 : 0;
        put(cx + 4, GY - 1 - hop, -1.2 + sway, (k >> 2) & 1, 3, 9);
        for (var n = 0; n < 2; n++) { var nph = ((k * .6) + n * 4) % 8; g.globalAlpha = Math.max(0, 1 - nph / 8); sprite(g, NOTE, { x: n ? '#7d4f8c' : '#b4462f' }, cx + 14 + n * 6 + Math.round(Math.sin(nph) * 1.5), Math.round(GY - 16 - nph * 1.2)); }
        g.globalAlpha = 1;
      } else if (mode === 'rabbit-holes') {
        /* digs, nose down, dirt flying */
        paint('stand', 1); put(cx + 8, GY - 10, .28 + ((k & 1) ? .05 : 0), false, 8, 0);
        g.fillStyle = '#8a6a4e'; g.fillRect(cx + 11, GY, 7, 1);
        for (var dd = 0; dd < 4; dd++) { var dph = ((k + dd * 2) % 6); g.fillStyle = dd & 1 ? '#8a6a4e' : '#6d523b'; g.fillRect(cx + 4 - dph * 2, GY - 2 - Math.round(Math.sin(dph / 6 * Math.PI) * 6), 1, 1); }
      } else {
        /* rolls over for a belly rub, then naps */
        if (k < 24) { paint('stand', wag, { tongue: true }); put(cx + 8, GY - 4, Math.PI + ((k & 1) ? .08 : -.08), false, 8, 5); }
        else { paint('tuck', 0, { blink: true }); put(cx + 8, GY - 5, 0, false, 8, 5); var zp = ((k * .15) % 4); g.globalAlpha = 1 - zp / 4; sprite(g, Z, { z: '#8e9ac7' }, cx + 18 + Math.round(zp), Math.round(GY - 12 - zp * 3)); g.globalAlpha = 1; }
      }
    }
    cv.addEventListener('click', function () { flipAt = T; if (still) tick(T + 5); });
    add(cv, { tick: tick }).vis = true;
    tick(0);
  })();

  /* ---------- section index ---------- */
  (function () {
    var nav = document.querySelector('.px-nav'); if (!nav) return;
    var links = [].slice.call(nav.querySelectorAll('a')), secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    function upd() {
      var mid = innerHeight * .45, on = -1;
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < mid) on = i; });
      links.forEach(function (a, i) { a.classList.toggle('on', i === on); });
      var ft = document.querySelector('.page__footer'), r = document.querySelector('.px-reach');
      var nb = innerWidth <= 520 ? 10 : 16;
      nav.style.bottom = (ft ? Math.max(nb, innerHeight - ft.getBoundingClientRect().top + 12) : nb) + 'px';
    }
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  })();

  if (!still) requestAnimationFrame(loop);
})();
