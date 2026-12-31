'use strict';
// ===== Pixel art desenhada em código (nada de fotos): paleta, ícones, personagens e cenários =====
const P = {
  skin: '#e9b894', skinSh: '#d39a76', blush: '#f08f8a', hair: '#4a281a', hairHi: '#7b4a2e', hairD: '#2f170e',
  eye: '#22120c', white: '#ffffff', dress: '#a9c9a0', dressL: '#bcd8b2', dressD: '#86aa80',
  pearl: '#fffaf0', bead: '#f29ac2', beadD: '#cf6a9c', shoe: '#f4efe6', shoeD: '#cdc3b3', gold: '#f2c94c',
  mouth: '#8a3b3b', mouthIn: '#b0434a', ink: '#383848'
};
const BOWS = {
  verde: ['#9fbf9b', '#76986f'], rosa: ['#f6a6c4', '#d8709a'], amarelo: ['#f8d95e', '#d6b02c'],
  azul: ['#8fc6f2', '#5c97d0'], vermelho: ['#e6484e', '#b02a32'], lilas: ['#c8a6ee', '#9873cc']
};
const NAILS = { rosa: '#f26aa6', vermelho: '#d6283a', azul: '#3a86e0', roxo: '#8a52d8', verde: '#3aa860', dourado: '#f2c230' };

const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };
const disc = (c, cx, cy, rx, ry, col) => {
  c.fillStyle = col;
  for (let y = -ry; y <= ry; y++) {
    const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.0001))));
    c.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1);
  }
};
const limb = (c, x0, y0, x1, y1, col, th = 2) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) R(c, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, th, th, col);
};
const box = (c, x, y, w, h, o = {}) => {
  const fill = o.fill || '#f8f8f4', line = o.line || '#383848', inner = o.inner || '#7f94c8';
  R(c, x + 2, y, w - 4, 1, line); R(c, x + 2, y + h - 1, w - 4, 1, line);
  R(c, x, y + 2, 1, h - 4, line); R(c, x + w - 1, y + 2, 1, h - 4, line);
  R(c, x + 1, y + 1, 1, 1, line); R(c, x + w - 2, y + 1, 1, 1, line);
  R(c, x + 1, y + h - 2, 1, 1, line); R(c, x + w - 2, y + h - 2, 1, 1, line);
  R(c, x + 2, y + 1, w - 4, 1, inner); R(c, x + 2, y + h - 2, w - 4, 1, inner);
  R(c, x + 1, y + 2, 1, h - 4, inner); R(c, x + w - 2, y + 2, 1, h - 4, inner);
  R(c, x + 2, y + 2, w - 4, h - 4, fill);
};

// ---------- ícones (mapas de caracteres) ----------
const REPINTAR = [];   // para redesenhar os ícones se o celular apagar as imagens guardadas
const mk = (map, pal) => {
  const rows = map.split('/');
  const cv = document.createElement('canvas');
  cv.width = rows[0].length; cv.height = rows.length;
  const c = cv.getContext('2d', { willReadFrequently: true });
  const pintar = () => { c.clearRect(0, 0, cv.width, cv.height); rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) { const k = pal[r[x]]; if (k) { c.fillStyle = k; c.fillRect(x, y, 1, 1); } } }); };
  pintar(); REPINTAR.push(pintar);
  return cv;
};
const ICON = {
  heart: mk('.rr..rr./rrrrrrrr/rwrrrrrr/rrrrrrrr/.rrrrrr./..rrrr../...rr...', { r: '#e8486a', w: '#ffb6c6' }),
  star: mk('...yy.../...yy.../yyyyyyyy/.yyyyyy./..yyyy../.yyyyyy./.yy..yy.', { y: '#f6c744' }),
  apple: mk('....b.../...bgg../.rrrrrr./rrwrrrrr/rrrrrrrr/rrrrrrrr/.rrrrrr./..rr.rr.', { b: '#7a4a2a', g: '#4a9a3a', r: '#d83a3a', w: '#ffc8c8' }),
  grapes: mk('...b..../..gg..../.pp.pp../pppppp../.pppppp./..pppp../...pp.../........', { b: '#7a4a2a', g: '#4a9a3a', p: '#8a4ab8' }),
  bottle: mk('...pp.../..pppp../..wwww../.wmmmmw./.wmmmmw./.wmmmmw./.wmmmmw./..wwww..', { p: '#f0a0b0', w: '#cfe0f6', m: '#fffdf6' }),
  acai: mk('..y.y.../.vvvvv../vvVvvvv./vvvvvvv./wvvvvvvw/.wwwwww./..wwww../........', { v: '#6a2a8a', V: '#8a4ab0', w: '#f4f4f4', y: '#f6d44a' }),
  sweet: mk('...c..../..rrr.../.rrrrr../rrrrrrr./bbbbbbb./.bbbbb../.bbbbb../..bbb...', { c: '#e84a5a', r: '#f6a6c4', b: '#e0a060' }),
  book: mk('.bbbbbb./bwwbwwb./bwwbwwb./bwwbwwb./bwwbwwb./bwwbwwb./.bbbbbb./........', { b: '#4a86d0', w: '#fff8e8' }),
  note: mk('...#####/...#...#/...#...#/...#...#/.###.###/####.###/.##..##./........', { '#': '#4a4a78' }),
  bubble: mk('..wwww../.wffffw./wfhhffbw/wfhfffbw/wfffffbw/wfffbbbw/.wbbbbw./..wwww..', { w: '#58b4e8', f: '#d8f2fc', h: '#ffffff', b: '#a8dcf6' }),
  brush: mk('......pp/.....ppp/....www./...www../..www.../.bbb..../.bb...../........', { p: '#f2a0c0', w: '#e8f0f8', b: '#4a86d0' }),
  diaper: mk('wwwwwwww/wwwwwwww/wcwwwwcw/.wwwwww./.wwwwww./..wwww../...ww.../........', { w: '#f8f8f8', c: '#9ac8f0' }),
  drop: mk('...b..../...b..../..bbb.../.bbbbb../bbwbbbb./bbbbbbb./.bbbbb../..bbb...', { b: '#4aa8e8', w: '#cfeeff' }),
  moon: mk('..mmmm../.mmm..../mmm...../mmm...../mmm...../.mmm..../..mmmm../........', { m: '#f2c94c' }),
  ball: mk('..rrrr../.rwrrrr./rwrryyyy/rrrryyyy/bbbbyyrr/bbbbrrrr/.bbbrrr./..bbbb..', { r: '#e84a4a', w: '#ffb0b0', y: '#f6d44a', b: '#4a8ae0' }),
  polish: mk('...bb.../...bb.../..pppp../.pppppp./.pppppp./.pppppp./.pppppp./..pppp../', { b: '#383848', p: '#f26aa6' }),
  egg: mk('..wwww../.wwwwww./wwwwwwww/wwwwwwyw/wwwwwwww/.wwwwww./..wwww../........', { w: '#fff4e0', y: '#e8c070' }),
  flour: mk('.wwwwww./.wllllw./wwwwwwww/wwwlwwww/wwwwwwww/wwwwwwww/wwwwwwww/.wwwww..', { w: '#f2eee4', l: '#c8c0b0' }),
  choc: mk('bbbbbbbb/bBbbBbbB/bbbbbbbb/bBbbBbbB/bbbbbbbb/bBbbBbbB/bbbbbbbb/........', { b: '#6a3a22', B: '#8a5a3a' }),
  milk: mk('..bbbb../..bbbb../.wwwwww./.wmmmmw./.wmmmmw./.wmmmmw./.wmmmmw./..wwww..', { b: '#4a86d0', w: '#dfe8f6', m: '#fffdf6' }),
  poop: mk('....p.../...ppp../.pwdpwdp/.pppppp./.pppdppp/pppppppp/pppppppp/.pppppp.', { p: '#8a5a2a', d: '#2a1a0a', w: '#ffffff' }),
  fish: mk('......../..bbb..b/.bbbbb.bb/bbwbbbbb./.bbbbb.bb/..bbb..b/......../........', { b: '#4aa8e8', w: '#fff' }),
  coxinha: mk('...yy.../..yyyy../.yyoyyy./yyyoyyyy/yyyyyyyy/.yyyyyy./..yyyy../...yy...', { y: '#e8a43a', o: '#c07a20' }),
  pan: mk('......../.gggggg./gddddddg/gddddddg/.gggggg./.....ggg/......gg/........', { g: '#7a7a88', d: '#4a4a58' }),
  cup: mk('..r...../..r.www./.wwwwwww/.wmmmmw./.wmmmmw./.wmmmmw./..wmmw../..wwww..', { r: '#e84a4a', w: '#dfe8f6', m: '#f2a23a' }),
  cookie: mk('..bbbb../.bkbbbb./bbbbkbbb/bkbbbbkb/bbbkbbbb/bbbbbkbb/.bbkbbb./..bbbb..', { b: '#d8a05a', k: '#5a3a22' }),
  cupcake: mk('...c..../..pppp../.pppppp./pppppppp/.wwwwww./.wwwwww./..wwww../........', { c: '#e84a5a', p: '#f6a6c4', w: '#e0a060' }),
  sun: mk('y..yy..y/.yyyyyy./.yyyyyy./yyyyyyyy/yyyyyyyy/.yyyyyy./.yyyyyy./y..yy..y', { y: '#f8d03a' }),
  cat: mk('b......b/bb....bb/bbbbbbbb/bwbbbbwb/bbbbbbbb/bbbppbbb/.bbbbbb./..b..b..', { b: '#a8a8b8', w: '#222', p: '#f08a9a' }),
  dog: mk('bb....bb/bbbbbbbb/bbbbbbbb/bwbbbbwb/bbbkkbbb/.bbkkbb./..bbbb../........', { b: '#c89060', w: '#222', k: '#222' }),
  flower: mk('..pp.pp./..pppp../...yy.../..pppp../.pp.pp../....g.../...gg.../..ggg...', { p: '#f6a6c4', y: '#f8d03a', g: '#4a9a3a' }),
  float: mk('..rrrr../.rwwwwr./rw....wr/rw....wr/rw....wr/.rwwwwr./..rrrr../........', { r: '#e84a4a', w: '#f8f8f8' })
};
const NEEDS = [
  { k: 'fome', ic: 'apple', col: '#f08a3c', name: 'Fome' },
  { k: 'sono', ic: 'moon', col: '#8a7ad8', name: 'Sono' },
  { k: 'higiene', ic: 'bubble', col: '#4cb8e8', name: 'Banho' },
  { k: 'diversao', ic: 'ball', col: '#f2c230', name: 'Diversão' },
  { k: 'carinho', ic: 'heart', col: '#ee5a8a', name: 'Carinho' }
];
const big = (c, ic, x, y, s = 2) => { c.drawImage(ICON[ic], Math.round(x), Math.round(y), ICON[ic].width * s, ICON[ic].height * s); };

// ---------- cabeça ----------
function drawHead(c, cx, top, o) {
  const w = o.w, h = o.h, L = cx - (w >> 1), Rr = L + w;
  const mood = o.mood || 'ok', bw = BOWS[o.bow || 'verde'];
  const bowAt = o.bow === 'none' ? () => {} : (x0, y0) => {
    R(c, x0 - 3, y0 - 3, 3, 3, bw[0]); R(c, x0 + 1, y0 - 3, 3, 3, bw[0]);
    R(c, x0 - 3, y0 - 1, 3, 1, bw[1]); R(c, x0 + 1, y0 - 1, 3, 1, bw[1]); R(c, x0, y0 - 2, 1, 2, bw[1]);
  };
  if (o.style === 'pig') {
    const pw = o.pw || 5, ph = o.ph || 9, py = top + 4;
    [-1, 1].forEach(s => {
      const px = s < 0 ? L - pw + 2 : Rr - 2;
      R(c, px, py, pw, ph, P.hair);
      R(c, px + (s < 0 ? 1 : 0), py + ph, pw - 1, 1, P.hair);
      R(c, px + 1, py + 1, 1, 1, P.hairHi); R(c, px + pw - 2, py + 3, 1, 1, P.hairHi);
      R(c, px + 1, py + 5, 1, 1, P.hairHi); R(c, px + pw - 2, py + ph - 2, 1, 1, P.hairHi);
      R(c, px + (pw >> 1), py + 2, 1, 1, P.hairD); R(c, px + (pw >> 1), py + 6, 1, 1, P.hairD);
      bowAt(px + (pw >> 1), py + 1);
    });
  }
  if (o.style === 'long') { R(c, L - 2, top + 3, w + 4, h + 9, P.hair); R(c, L - 1, top + 8, 1, h + 3, P.hairHi); R(c, Rr, top + 10, 1, h, P.hairD); }
  if (o.style === 'tail') { R(c, Rr - 1, top + 4, 5, h + 6, P.hair); R(c, Rr + 1, top + 8, 1, 8, P.hairHi); R(c, Rr, top + h + 5, 3, 2, P.hair); }
  // cabelo (calota) e rosto
  R(c, L, top + 1, w, 6, P.hair); R(c, L + 2, top, w - 4, 1, P.hair);
  R(c, L + 4, top + 1, 3, 1, P.hairHi); R(c, Rr - 7, top + 2, 2, 1, P.hairHi);
  R(c, L, top + 5, w, h - 6, P.skin); R(c, L + 1, top + h - 1, w - 2, 1, P.skin);
  R(c, L, top + 5, 2, 5, P.hair); R(c, Rr - 2, top + 5, 2, 5, P.hair);
  R(c, L + 2, top + 5, w - 4, 1, P.hair);
  R(c, L + 2, top + 6, 4, 1, P.hair); R(c, Rr - 6, top + 6, 4, 1, P.hair);
  R(c, L + 5, top + 6, 1, 1, P.hairHi);
  if (o.style === 'tuft') {
    R(c, cx - 2, top - 2, 4, 2, P.hair); R(c, cx - 1, top - 3, 2, 1, P.hair); R(c, cx + 1, top - 3, 1, 1, P.hairHi);
    bowAt(cx + 5, top + 3);
  }
  if (o.style === 'long') bowAt(L + 1, top + 5);
  if (o.style === 'tail') bowAt(Rr + 1, top + 5);
  if (o.style === 'bun') { disc(c, cx, top - 1, 6, 5, P.hair); R(c, cx + 1, top - 4, 2, 1, P.hairHi); bowAt(cx + 5, top + 2); }
  // rosto
  const ey = top + (o.eyeY || 9), dx = o.eyeDx || 5;
  const ex = [cx - dx, cx + dx - 2];
  const blink = (o.t || 0) % 200 < 6;
  if (o.closed || blink || mood === 'sleepy') {
    ex.forEach(x => { R(c, x - 1, ey + 1, 1, 1, P.eye); R(c, x, ey + 2, 2, 1, P.eye); R(c, x + 2, ey + 1, 1, 1, P.eye); });
  } else {
    ex.forEach(x => { R(c, x, ey, 2, 3, P.eye); R(c, x, ey, 1, 1, P.white); });
  }
  if (mood === 'cry' || mood === 'sad') {
    R(c, ex[0] - 1, ey - 2, 3, 1, P.hairD); R(c, ex[1], ey - 2, 3, 1, P.hairD);
    R(c, ex[0] - 1, ey - 3, 1, 1, P.hairD); R(c, ex[1] + 2, ey - 3, 1, 1, P.hairD);
  }
  if (mood === 'cry') {
    const dy = ((o.t || 0) >> 3) % 4;
    R(c, ex[0], ey + 3 + dy, 1, 2, '#6cc4f4'); R(c, ex[1] + 1, ey + 3 + dy, 1, 2, '#6cc4f4');
  }
  if (mood !== 'sad' && mood !== 'cry') { R(c, ex[0] - 2, ey + 4, 2, 1, P.blush); R(c, ex[1] + 2, ey + 4, 2, 1, P.blush); }
  const my = ey + 5;
  if (o.eating) { R(c, cx - 1, my - 1, 3, 3, P.mouthIn); }
  else if (mood === 'happy') { R(c, cx - 2, my - 1, 1, 1, P.mouth); R(c, cx - 1, my, 3, 1, P.mouth); R(c, cx + 2, my - 1, 1, 1, P.mouth); R(c, cx - 1, my + 1, 3, 1, P.mouthIn); }
  else if (mood === 'cry') { R(c, cx - 2, my - 1, 5, 3, P.mouthIn); R(c, cx - 1, my + 1, 3, 1, '#e87a8a'); }
  else if (mood === 'sad') { R(c, cx - 1, my - 1, 3, 1, P.mouth); R(c, cx - 2, my, 1, 1, P.mouth); R(c, cx + 2, my, 1, 1, P.mouth); }
  else if (mood === 'sleepy') { R(c, cx - 1, my, 3, 2, P.mouthIn); }
  else { R(c, cx - 1, my, 3, 1, P.mouth); }
  R(c, L, top + h - 5, 1, 1, P.gold); R(c, Rr - 1, top + h - 5, 1, 1, P.gold);
}

// ---------- corpo de pé (2 anos pra cima) ----------
const DIMS = [
  null, null,
  { hw: 16, hh: 17, torso: 9, leg: 4, arm: 6, pw: 4, ph: 7 },
  { hw: 16, hh: 17, torso: 11, leg: 7, arm: 8, pw: 5, ph: 9 },
  { hw: 16, hh: 17, torso: 13, leg: 11, arm: 10, pw: 5, ph: 10 },
  { hw: 16, hh: 17, torso: 15, leg: 14, arm: 11, pw: 5, ph: 11 },
  { hw: 14, hh: 15, torso: 15, leg: 15, arm: 12, pw: 4, ph: 11, eyeY: 8 },
  { hw: 14, hh: 15, torso: 16, leg: 17, arm: 13, pw: 4, ph: 11, eyeY: 8 }
];
function drawGirl(c, cx, fy, o) {
  const d = DIMS[Math.max(2, Math.min(7, o.stage))];
  const t = o.t || 0, hop = o.hop || 0, step = o.step || 0;
  fy += hop;
  const legTop = fy - 2 - d.leg, torsoTop = legTop - d.torso;
  const nails = o.nails ? NAILS[o.nails] : null;
  // pernas e sapatos
  const sw = step ? 1 : 0;
  R(c, cx - 4, legTop, 3, d.leg, P.skin); R(c, cx + 1, legTop, 3, d.leg, P.skin);
  R(c, cx - 5, fy - 2 - sw, 4, 2, P.shoe); R(c, cx - 5, fy - 1 - sw, 4, 1, P.shoeD);
  R(c, cx + 1, fy - 2 + sw - 1 + (1 - sw) * 0, 4, 2, P.shoe); R(c, cx + 1, fy - 1 + sw - 1 + (1 - sw) * 0, 4, 1, P.shoeD);
  // braços (atrás do vestido)
  const pose = o.pose || 'idle';
  const sy = torsoTop + 3, lx = cx - 7, rx = cx + 6;
  const sway = Math.round(Math.sin(t / 25) * 1);
  const A = d.arm;
  let hl = [-1 + sway, A], hr = [1 - sway, A];
  if (pose === 'dance') { const f = (t >> 4) & 1; hl = f ? [-5, -A + 3] : [-2, A - 1]; hr = f ? [2, A - 1] : [5, -A + 3]; }
  else if (pose === 'front') { hl = [4, A - 3]; hr = [-4, A - 3]; }
  else if (pose === 'hug') { hl = [8, A - 4]; hr = [-8, A - 4]; }
  else if (pose === 'wave') { hr = [5, -A + 2 + (((t >> 3) & 1) ? 0 : 2)]; }
  else if (pose === 'up') { hl = [-4, -A + 3]; hr = [4, -A + 3]; }
  limb(c, lx, sy, lx + hl[0], sy + hl[1], P.skin); limb(c, rx, sy, rx + hr[0], sy + hr[1], P.skin);
  R(c, lx + hl[0], sy + hl[1], 2, 2, P.skin); R(c, rx + hr[0], sy + hr[1], 2, 2, P.skin);
  if (nails) { R(c, lx + hl[0], sy + hl[1] + 1, 1, 1, nails); R(c, rx + hr[0] + 1, sy + hr[1] + 1, 1, 1, nails); }
  if (o.swim) roupaDeBanho(c, cx, torsoTop, d.torso, 5, o.swim);
  else {
  // vestido
  for (let i = 0; i < d.torso; i++) {
    const f = i / d.torso;
    const hw = f < 0.4 ? 5 : f < 0.7 ? 6 : f < 0.9 ? 7 : 8;
    R(c, cx - hw, torsoTop + i, hw * 2, 1, i === d.torso - 1 ? P.dressD : (i % 2 ? P.dress : P.dressL));
  }
  R(c, cx - 3, torsoTop, 6, 2, P.skin);
  [-4, 3].forEach(x => R(c, cx + x, torsoTop + 1, 1, 1, P.pearl));
  R(c, cx - 4, torsoTop + 2, 1, 1, P.pearl); R(c, cx + 3, torsoTop + 2, 1, 1, P.pearl);
  // mangas
  R(c, cx - 9, torsoTop, 4, 3, P.dress); R(c, cx - 9, torsoTop + 2, 4, 1, P.dressD); R(c, cx - 8, torsoTop, 1, 1, P.pearl);
  R(c, cx + 5, torsoTop, 4, 3, P.dress); R(c, cx + 5, torsoTop + 2, 4, 1, P.dressD); R(c, cx + 7, torsoTop, 1, 1, P.pearl);
  // colar rosa com anjinho
  if (d.torso >= 9) {
    R(c, cx - 3, torsoTop + 2, 1, 1, P.bead); R(c, cx - 3, torsoTop + 3, 1, 1, P.beadD); R(c, cx - 2, torsoTop + 4, 1, 1, P.bead);
    R(c, cx + 2, torsoTop + 2, 1, 1, P.bead); R(c, cx + 2, torsoTop + 3, 1, 1, P.beadD); R(c, cx + 1, torsoTop + 4, 1, 1, P.bead);
    R(c, cx - 1, torsoTop + 5, 2, 1, P.beadD); R(c, cx - 1, torsoTop + 6, 2, 2, '#fbd6e4');
  }
  }
  // cabeça
  R(c, cx - 2, torsoTop - 2, 4, 3, P.skinSh);
  drawHead(c, cx, torsoTop - d.hh + 3, {
    w: d.hw, h: d.hh, style: (o.stage >= 5 && o.hair) ? o.hair : 'pig', pw: d.pw, ph: d.ph, mood: o.mood, bow: o.bow, closed: o.closed, eating: o.eating, eyeY: d.eyeY, t
  });
  if (o.job && typeof jobDeco === 'function') jobDeco(c, cx, torsoTop, torsoTop - d.hh + 3, d, o.job, t);
  const htop = torsoTop - d.hh + 3;
  return { top: htop - 4, h: fy - htop + 4, mx: 0, my: htop + 14 - fy };
}

// roupa de banho das crianças: biquíni (duas peças) ou sunga/short
function roupaDeBanho(c, cx, topo, alt, hw, tipo) {
  R(c, cx - hw, topo, hw * 2, alt, P.skin);
  const short = Math.max(4, Math.round(alt * 0.36));
  if (tipo === 'sunga') { R(c, cx - hw, topo + alt - short, hw * 2, short, '#2a6ad8'); R(c, cx - hw, topo + alt - short, hw * 2, 1, '#8ac0f8'); return; }
  const faixa = Math.max(3, Math.round(alt * 0.28)), y = topo + Math.max(2, Math.round(alt * 0.18));
  R(c, cx - hw, y, hw * 2, faixa, '#f04a8a'); R(c, cx - hw + 1, topo, 1, y - topo, '#f04a8a'); R(c, cx + hw - 2, topo, 1, y - topo, '#f04a8a');
  R(c, cx - hw, topo + alt - short, hw * 2, short, '#f04a8a'); [-hw + 2, 0, hw - 3].forEach(d => R(c, cx + d, y + 1, 1, 1, '#ffd0e4'));
}
// ---------- bebê sentadinha (0 a 6 meses) ----------
function drawBaby(c, cx, fy, o) {
  const t = o.t || 0, hop = o.hop || 0;
  fy += hop;
  disc(c, cx, fy - 1, 30, 5, '#f7cfdc'); disc(c, cx, fy - 2, 26, 4, '#fbe3ea');
  // pernas e pés
  R(c, cx - 11, fy - 7, 8, 6, P.skin); R(c, cx + 3, fy - 7, 8, 6, P.skin);
  R(c, cx - 12, fy - 5, 4, 4, P.skin); R(c, cx + 8, fy - 5, 4, 4, P.skin);
  R(c, cx - 8, fy - 6, 1, 1, P.skinSh); R(c, cx + 7, fy - 6, 1, 1, P.skinSh);
  if (o.swim) roupaDeBanho(c, cx, fy - 18, 13, 7, o.swim);
  else {
  // body onesie
  R(c, cx - 7, fy - 18, 14, 13, o.suit || '#f2f6ee'); R(c, cx - 8, fy - 16, 16, 9, o.suit || '#f2f6ee');
  R(c, cx - 7, fy - 8, 14, 1, '#cfe0c8'); R(c, cx - 5, fy - 14, 2, 1, '#cfe0c8'); R(c, cx + 3, fy - 12, 2, 1, '#cfe0c8');
  }
  // bracinhos
  const f = (t >> 4) & 1;
  const pose = o.pose || 'idle';
  if (pose === 'dance' || pose === 'up') { limb(c, cx - 8, fy - 15, cx - 12, fy - 22 + f * 2, P.skin, 3); limb(c, cx + 7, fy - 15, cx + 11, fy - 22 + (1 - f) * 2, P.skin, 3); }
  else if (pose === 'front' || pose === 'hug') { limb(c, cx - 8, fy - 15, cx - 4, fy - 10, P.skin, 3); limb(c, cx + 7, fy - 15, cx + 3, fy - 10, P.skin, 3); }
  else { limb(c, cx - 8, fy - 15, cx - 11, fy - 9 + f, P.skin, 3); limb(c, cx + 7, fy - 15, cx + 10, fy - 9 + (1 - f), P.skin, 3); }
  drawHead(c, cx, fy - 37, { w: 20, h: 19, style: 'tuft', mood: o.mood, bow: o.bow, closed: o.closed, eating: o.eating, eyeDx: 6, eyeY: 11, t });
  return { top: fy - 41, h: 41, mx: 0, my: -21 };
}

// ---------- engatinhando (6 a 12 meses) ----------
function drawCrawler(c, cx, fy, o) {
  // engatinhando de frente, vindo na direção de quem olha: mãozinhas no chão e bumbum atrás
  const t = o.t || 0, hop = o.hop || 0, st = o.crawl ? (Math.floor(t / 14) & 1) : 0;
  fy += hop;
  const suit = o.suit || '#f2f6ee';
  // joelhos e pezinhos atrás, dos lados
  [[-1, st], [1, 1 - st]].forEach(([d, s]) => {
    const x = cx + d * 10;
    R(c, x - 3, fy - 9 - s, 6, 6, P.skin); R(c, x - 2, fy - 4 - s, 5, 2, P.skinSh);
    R(c, x + d * 3 - 2, fy - 12 - s, 4, 4, P.skin); R(c, x + d * 3 - 2, fy - 12 - s, 4, 1, P.skinSh);
  });
  // costas e bumbum com a fralda
  if (o.swim) { R(c, cx - 8, fy - 22, 16, 3, P.skin); R(c, cx - 10, fy - 19, 20, 10, P.skin); R(c, cx - 11, fy - 16, 22, 6, o.swim === 'sunga' ? '#2a6ad8' : '#f04a8a'); R(c, cx - 8, fy - 10, 16, 3, o.swim === 'sunga' ? '#1c4a9a' : '#c82a6a'); }
  else { R(c, cx - 8, fy - 22, 16, 3, P.dressL); R(c, cx - 10, fy - 19, 20, 10, P.dress); R(c, cx - 11, fy - 16, 22, 6, P.dress); R(c, cx - 8, fy - 10, 16, 3, suit); }
  // bracinhos na frente, um de cada vez
  [[-1, st], [1, 1 - st]].forEach(([d, s]) => {
    const x = cx + d * 5 - 2;
    R(c, x, fy - 14 - s, 4, 13, P.skin); if (!o.swim) R(c, x, fy - 14 - s, 4, 4, P.dress);
    R(c, x - 1, fy - 2 - s, 6, 2, P.skin); R(c, x + (d < 0 ? 0 : 3), fy - 1 - s, 1, 1, P.skinSh);
  });
  // cabeça de frente, levantada
  drawHead(c, cx, fy - 32, { w: 18, h: 18, style: 'tuft', mood: o.mood, bow: o.bow, closed: o.closed, eating: o.eating, eyeDx: 5, eyeY: 10, t });
  return { top: fy - 37, h: 37, mx: 0, my: -18 };
}

// ---------- dormindo (qualquer idade) ----------
function drawSleeper(c, cx, fy, o) {
  const baby = o.stage <= 1;
  // cama / berço
  R(c, cx - 36, fy - 6, 72, 6, '#9a6a44'); R(c, cx - 36, fy - 8, 72, 2, '#c08a58');
  R(c, cx - 34, fy - 18, 68, 12, '#f6ecdc');
  R(c, cx - 36, fy - 32, 4, 28, '#b27a4c'); R(c, cx + 32, fy - 24, 4, 20, '#b27a4c');
  R(c, cx - 33, fy - 22, 22, 9, '#ffffff'); R(c, cx - 33, fy - 14, 22, 1, '#e4ecf6');
  drawHead(c, cx - 22, fy - 38, { w: 16, h: 17, style: baby ? 'tuft' : 'pig', pw: 4, ph: 6, mood: 'sleepy', closed: true, bow: o.bow, t: 0 });
  // coberta
  R(c, cx - 12, fy - 22, 46, 15, '#cfe0c8'); R(c, cx - 12, fy - 22, 46, 2, '#e2eedc'); R(c, cx - 12, fy - 9, 46, 2, '#a9c9a0');
  for (let x = -8; x < 32; x += 8) { R(c, cx + x, fy - 18, 3, 3, '#f6fff0'); R(c, cx + x + 4, fy - 13, 3, 3, '#f6fff0'); }
  if (baby) for (let x = -34; x <= 34; x += 6) R(c, cx + x, fy - 44, 1, 38, '#b27a4c');
  if (baby) R(c, cx - 36, fy - 44, 72, 2, '#b27a4c');
}

// ---------- adultos e crianças do jogo ----------
function drawPerson(c, cx, fy, o) {
  const t = o.t || 0, kid = !!o.kid;
  const d = kid ? { hw: 14, hh: 13, torso: 9, leg: 7 } : o.teen ? { hw: 14, hh: 13, torso: 12, leg: 10 } : { hw: 14, hh: 13, torso: 15, leg: 13 };
  const bob = (Math.sin(t / 30 + (o.ph || 0)) > 0.6) ? -1 : 0;
  fy += bob;
  const legTop = fy - 2 - d.leg, torsoTop = legTop - d.torso, headTop = torsoTop - d.hh + 3;
  const skin = o.skin || '#e9b894', hair = o.hair || '#4a281a', top = o.top || '#d8708a', bottom = o.bottom || '#5a6aa8';
  const L = cx - (d.hw >> 1);
  // capa de cosplay, atrás do corpo
  if (o.cosplay) for (let i = 0; i < d.torso + d.leg - 4; i++) { const w = 9 + (i >> 2); R(c, cx - w, torsoTop + i, w * 2, 1, o.cosplay === 'maga' ? '#3a2468' : '#1f7a78'); }
  R(c, cx - 4, legTop, 3, d.leg, skin); R(c, cx + 1, legTop, 3, d.leg, skin);
  if (o.swim === 'regata') { const s2 = Math.round(d.leg * 0.5); R(c, cx - 4, legTop, 3, s2, bottom); R(c, cx + 1, legTop, 3, s2, bottom); }
  else if (!o.skirt && !o.swim) { R(c, cx - 4, legTop, 3, d.leg - 1, bottom); R(c, cx + 1, legTop, 3, d.leg - 1, bottom); }
  R(c, cx - 5, fy - 2, 4, 2, o.shoe || '#5a4a40'); R(c, cx + 1, fy - 2, 4, 2, o.shoe || '#5a4a40');
  // corpo
  const hw = (kid ? 6 : 7) + (o.wide ? 3 : 0) + (o.muscle || o.broad ? 2 : 0), aw = o.muscle ? 4 : o.broad ? 3 : 2;
  R(c, cx - hw, torsoTop, hw * 2, d.torso, top);
  if (o.swim) {
    R(c, cx - hw, torsoTop, 3, 3, skin); R(c, cx + hw - 3, torsoTop, 3, 3, skin);   // ombros de fora
    if (o.swim === 'maio') { R(c, cx - 2, torsoTop, 4, 3, skin); R(c, cx - hw + 1, legTop, hw * 2 - 2, 3, top); R(c, cx - hw, torsoTop + Math.round(d.torso * 0.55), hw * 2, 1, '#ffffff'); }
    else { R(c, cx - hw, legTop - 1, hw * 2, 3, bottom); R(c, cx - 2, torsoTop, 4, 2, skin); }
  }
  if (o.skirt && !o.swim) { for (let i = 0; i < (kid ? 5 : 9); i++) R(c, cx - hw - (i >> 2), legTop - (kid ? 5 : 9) + i, hw * 2 + (i >> 2) * 2, 1, bottom); }
  if (o.apron) { R(c, cx - 5, torsoTop + 3, 10, d.torso - 3 + (o.skirt ? 5 : 0), o.apron); R(c, cx - 5, torsoTop + 3, 10, 1, '#fff'); }
  if (o.stripe) for (let i = 1; i < d.torso; i += 3) R(c, cx - hw, torsoTop + i, hw * 2, 1, o.stripe);
  // braços
  const f = ((t >> 4) & 1) && o.wave ? 1 : 0;
  const braco = o.muscle || o.swim ? skin : top, manga = braco;
  if (o.arms === 'up') [cx - hw - aw, cx + hw].forEach(ax => { R(c, ax, torsoTop - 9, aw, 11, manga); R(c, ax, torsoTop - 11, aw, 2, skin); });
  else if (o.arms === 'hold' || o.arms === 'face') [cx - hw - aw, cx + hw].forEach(ax => R(c, ax, torsoTop + 1, aw, 5, manga));
  else { R(c, cx - hw - aw, torsoTop + 1, aw, d.torso - 3, manga); R(c, cx - hw - aw, torsoTop + d.torso - 3, aw, 2, skin); }
  if (o.arms) { /* braços da animação já desenhados */ } else if (f) { R(c, cx + hw, torsoTop - 3, aw, 7, braco); R(c, cx + hw, torsoTop - 5, aw, 2, skin); }
  else { R(c, cx + hw, torsoTop + 1, aw, d.torso - 3, braco); R(c, cx + hw, torsoTop + d.torso - 3, aw, 2, skin); }
  if (o.belly) disc(c, cx, torsoTop + d.torso - 3, 5, 4, o.top || '#1a1a24');
  if (o.coat) { R(c, cx - hw, torsoTop, hw * 2, d.torso + (o.skirt ? 0 : 3), '#ffffff'); R(c, cx - 1, torsoTop, 2, d.torso, top); R(c, cx - hw, torsoTop + 5, 3, 3, '#e8e8f0'); R(c, cx + 2, torsoTop + 1, 1, 7, '#383848'); }
  if (o.wide) { R(c, cx - hw + 2, torsoTop + d.torso - 2, hw * 2 - 4, 2, bottom); }
  if (o.prop === 'book') { R(c, cx - 5, torsoTop + 6, 10, 7, '#4a86d0'); R(c, cx - 4, torsoTop + 7, 8, 5, '#fff8e8'); R(c, cx, torsoTop + 7, 1, 5, '#c8bca0'); }
  if (o.prop === 'acai') { big(c, 'acai', cx - 8, torsoTop + 3, 2); }
  if (o.prop === 'cake') { R(c, cx - 6, torsoTop + 6, 12, 4, '#f6a6c4'); R(c, cx - 6, torsoTop + 10, 12, 3, '#e0a060'); R(c, cx - 1, torsoTop + 3, 2, 3, '#e84a5a'); }
  if (o.prop === 'whisk') { R(c, cx + hw + 2, torsoTop + 2, 1, 8, '#c8c8d0'); R(c, cx + hw + 1, torsoTop, 3, 3, '#9a9aa8'); }
  // pescoço e cabeça
  R(c, cx - 2, torsoTop - 2, 4, 3, skin);
  const hy = headTop;
  const hl = L;
  R(c, hl, hy + 3, d.hw, d.hh - 3, skin); R(c, hl + 1, hy + d.hh - 1, d.hw - 2, 1, skin);
  const hs = o.style || 'short';
  if (hs === 'long') { R(c, hl - 2, hy + 2, 3, 18, hair); R(c, hl + d.hw - 1, hy + 2, 3, 18, hair); R(c, hl - 1, hy, d.hw + 2, 5, hair); }
  else if (hs === 'bun') { R(c, hl - 1, hy + 1, d.hw + 2, 5, hair); R(c, cx - 3, hy - 4, 6, 5, hair); R(c, hl, hy + 3, 2, 5, hair); R(c, hl + d.hw - 2, hy + 3, 2, 5, hair); }
  else if (hs === 'curly') { disc(c, cx, hy + 3, 10, 6, hair); R(c, hl - 2, hy + 3, 3, 10, hair); R(c, hl + d.hw - 1, hy + 3, 3, 10, hair); }
  else if (hs === 'pigtailsL') { R(c, hl - 1, hy + 1, d.hw + 2, 5, hair); R(c, hl - 3, hy + 4, 4, 8, hair); R(c, hl + d.hw - 1, hy + 4, 4, 8, hair); R(c, hl - 3, hy + 2, 4, 2, o.bow || '#f6a6c4'); R(c, hl + d.hw - 1, hy + 2, 4, 2, o.bow || '#f6a6c4'); }
  else if (hs === 'gray') { R(c, hl - 1, hy + 1, d.hw + 2, 5, hair); R(c, cx - 4, hy - 3, 8, 5, hair); R(c, hl - 1, hy + 4, 3, 6, hair); R(c, hl + d.hw - 2, hy + 4, 3, 6, hair); }
  else if (hs === 'bob') { R(c, hl - 1, hy + 1, d.hw + 2, 5, hair); R(c, hl - 2, hy + 3, 4, 12, hair); R(c, hl + d.hw - 2, hy + 3, 4, 12, hair); R(c, hl + 3, hy + 1, 4, 1, 'rgba(255,255,255,.18)'); }
  else if (hs === 'bald') { if (o.clown) { R(c, hl - 3, hy + 3, 4, 7, hair); R(c, hl + d.hw - 1, hy + 3, 4, 7, hair); R(c, hl - 4, hy + 2, 3, 3, hair); R(c, hl + d.hw + 1, hy + 2, 3, 3, hair); } R(c, hl + 2, hy + 3, d.hw - 4, 1, 'rgba(255,255,255,.35)'); }
  else { R(c, hl - 1, hy + 1, d.hw + 2, 5, hair); R(c, hl, hy + 5, 2, 3, hair); R(c, hl + d.hw - 2, hy + 5, 2, 3, hair); }
  if (hs !== 'bald') R(c, hl + 2, hy + 5, d.hw - 4, 1, hair);
  if (o.nose) R(c, cx - 1, hy + 9, 3, 3, o.nose);
  // rosto
  const ey = hy + 7;
  R(c, cx - 4, ey, 2, 2, P.eye); R(c, cx + 2, ey, 2, 2, P.eye); R(c, cx - 4, ey, 1, 1, '#fff'); R(c, cx + 2, ey, 1, 1, '#fff');
  R(c, cx - 5, ey + 3, 2, 1, P.blush); R(c, cx + 3, ey + 3, 2, 1, P.blush);
  R(c, cx - 1, ey + 4, 3, 1, P.mouth); R(c, cx - 2, ey + 3, 1, 1, P.mouth); R(c, cx + 2, ey + 3, 1, 1, P.mouth);
  if (o.glasses) { R(c, cx - 6, ey - 1, 5, 1, '#383848'); R(c, cx + 1, ey - 1, 5, 1, '#383848'); R(c, cx - 6, ey + 2, 5, 1, '#383848'); R(c, cx + 1, ey + 2, 5, 1, '#383848'); R(c, cx - 6, ey, 1, 2, '#383848'); R(c, cx - 2, ey, 1, 2, '#383848'); R(c, cx + 1, ey, 1, 2, '#383848'); R(c, cx + 5, ey, 1, 2, '#383848'); R(c, cx - 1, ey, 2, 1, '#383848'); }
  if (o.chefhat) { R(c, hl - 1, hy - 1, d.hw + 2, 3, '#f0eefa'); R(c, hl, hy - 8, d.hw, 8, '#ffffff'); R(c, hl + 3, hy - 10, d.hw - 6, 3, '#ffffff'); R(c, hl + 2, hy - 6, 1, 4, '#e2e0f0'); R(c, hl + d.hw - 3, hy - 6, 1, 4, '#e2e0f0'); }
  if (o.shades) { R(c, hl + 1, hy, 5, 2, '#303040'); R(c, hl + 8, hy, 5, 2, '#303040'); R(c, hl + 6, hy, 2, 1, '#303040'); }
  if (o.hat) { R(c, hl - 1, hy - 1, d.hw + 2, 3, o.hat); R(c, hl + 1, hy - 4, d.hw - 2, 4, o.hat); }
  if (o.beard) { R(c, hl + 1, ey + 5, d.hw - 2, 3, hair); }
  if (o.spfc) { // camisa do São Paulo: branca com faixas vermelha e preta no peito e escudo
    R(c, cx - hw, torsoTop + 4, hw * 2, 3, '#e0202c'); R(c, cx - hw, torsoTop + 7, hw * 2, 1, '#ffffff'); R(c, cx - hw, torsoTop + 8, hw * 2, 3, '#101010');
    R(c, cx + 2, torsoTop + 5, 4, 3, '#ffffff'); R(c, cx + 3, torsoTop + 6, 2, 1, '#e0202c');
  }
  if (o.hp) { // bruxa(o) da Grifinória: capa preta, cachecol vermelho e dourado, gorro e óculos redondos
    R(c, cx - hw - 1, torsoTop, hw * 2 + 2, d.torso + 3, '#25253a'); R(c, cx - 1, torsoTop + 2, 2, d.torso, '#14141f'); R(c, cx - hw - 3, torsoTop + 1, 3, d.torso - 2, '#25253a'); R(c, cx + hw, torsoTop + 1, 3, d.torso - 2, '#25253a');
    R(c, cx - 6, torsoTop + 1, 12, 3, '#a01c2c'); [0, 4, 8].forEach(k => R(c, cx - 6 + k, torsoTop + 1, 2, 3, '#f2c230')); R(c, cx + 2, torsoTop + 3, 4, 9, '#a01c2c'); R(c, cx + 2, torsoTop + 6, 4, 2, '#f2c230'); R(c, cx + 2, torsoTop + 11, 4, 1, '#f2c230');
    for (let i = 0; i < 11; i++) R(c, cx + hw + 1 + (i >> 1), torsoTop + d.torso - 3 - i, 1, 2, i > 8 ? '#f6e8c0' : '#6a4a2a'); if ((t >> 3) & 1) { R(c, cx + hw + 6, torsoTop + d.torso - 15, 1, 1, '#fff6a0'); R(c, cx + hw + 5, torsoTop + d.torso - 14, 3, 1, '#fff6a0'); R(c, cx + hw + 6, torsoTop + d.torso - 13, 1, 1, '#fff6a0'); }
    R(c, hl - 1, hy - 3, d.hw + 2, 5, '#a01c2c'); R(c, hl - 1, hy, d.hw + 2, 2, '#f2c230'); R(c, hl + 2, hy - 4, d.hw - 4, 2, '#a01c2c'); disc(c, cx, hy - 5, 2, 2, '#f2c230');
  }
  // caretas e braços por cima, durante as brincadeiras
  if (o.face === 'careta') {
    R(c, cx - 5, ey - 1, 4, 4, '#fff'); R(c, cx + 1, ey - 1, 4, 4, '#fff'); R(c, cx - 3, ey, 2, 2, P.eye); R(c, cx + 1, ey, 2, 2, P.eye);
    R(c, cx - 3, ey + 4, 7, 2, P.mouth); R(c, cx - 1, ey + 5, 3, 4, '#e86a8a'); R(c, cx - 7, ey + 3, 3, 2, P.blush); R(c, cx + 5, ey + 3, 3, 2, P.blush);
  } else if (o.face === 'uau') { R(c, cx - 2, ey + 3, 5, 4, P.mouth); R(c, cx - 1, ey + 5, 3, 1, '#e86a8a'); }
  else if (o.face === 'feliz') { R(c, cx - 2, ey + 3, 5, 1, P.mouth); R(c, cx - 1, ey + 4, 3, 2, P.mouth); }
  if (o.arms === 'hold') { R(c, cx - hw, torsoTop + 5, hw * 2, 3, braco); R(c, cx - 3, torsoTop + 5, 6, 3, skin); }
  if (o.arms === 'face') [cx - 7, cx + 1].forEach(ax => { R(c, ax, ey - 2, 6, 6, skin); R(c, ax, ey - 2, 6, 1, P.skinSh); });
  if (o.scarf) { R(c, cx - 6, torsoTop + 1, 12, 3, o.scarf); R(c, cx + 2, torsoTop + 3, 4, 10, o.scarf); [-4, 0, 4].forEach(k => R(c, cx + k, torsoTop + 1, 1, 3, '#c8784a')); [6, 10].forEach(k => R(c, cx + 2, torsoTop + k, 4, 1, '#c8784a')); }
  if (o.cosplay) drawCosplay(c, cx, fy, headTop, torsoTop, legTop, o.cosplay);
  return { top: headTop - (o.cosplay ? 14 : 4) };
}

// ---------- cenário do quarto ----------
function drawRoom(c, o) {
  const stage = o.stage, night = o.night, t = o.t || 0;
  R(c, 0, 0, 240, 112, '#f7e8dc');
  R(c, 0, 40, 240, 22, '#d3e4cc'); R(c, 0, 40, 240, 2, '#ffffff'); R(c, 0, 61, 240, 1, '#a9c9a0');
  for (let x = 6; x < 240; x += 20) R(c, x, 44, 2, 16, '#c3d8bb');
  R(c, 0, 62, 240, 50, '#dba978');
  for (let y = 62; y < 112; y += 10) { R(c, 0, y, 240, 1, '#c68f5e'); for (let x = ((y / 10) % 2) * 25; x < 240; x += 50) R(c, x, y, 1, 10, '#c68f5e'); }
  R(c, 0, 61, 240, 1, '#b27a4c');
  // janela
  const sky = night ? '#1c2658' : (o.dusk ? '#f0a678' : '#9ad4f6');
  R(c, 194, 9, 38, 38, '#ffffff'); R(c, 197, 12, 32, 32, sky);
  if (night) { [[201, 16], [219, 20], [208, 30], [224, 36], [200, 38]].forEach(([x, y], i) => R(c, x, y, 1 + (i & 1), 1, '#fff8c0')); disc(c, 217, 19, 4, 4, '#f6e8a0'); disc(c, 219, 18, 3, 3, sky); }
  else { disc(c, 218, 20, 5, 5, '#fff2a0'); R(c, 200, 30, 12, 3, '#fff'); R(c, 203, 28, 8, 3, '#fff'); }
  R(c, 212, 12, 2, 32, '#ffffff'); R(c, 197, 27, 32, 2, '#ffffff');
  R(c, 190, 8, 8, 40, '#f6b9c8'); R(c, 230, 8, 8, 40, '#f6b9c8'); R(c, 191, 8, 2, 40, '#ec9fb4'); R(c, 231, 8, 2, 40, '#ec9fb4');
  R(c, 188, 6, 52, 3, '#b27a4c');
  // prateleira com livros
  R(c, 112, 30, 64, 3, '#b27a4c');
  ['#e86a6a', '#4a86d0', '#f2c230', '#5aa86a', '#c07ad8', '#f29a4a', '#4aa8b8'].forEach((cl, i) => R(c, 116 + i * 4, 20 + (i % 3), 3, 10 - (i % 3), cl));
  disc(c, 160, 24, 5, 5, '#c89060'); disc(c, 157, 18, 2, 2, '#c89060'); disc(c, 163, 18, 2, 2, '#c89060'); R(c, 158, 25, 4, 2, '#f0d8b8');
  // quadrinhos
  R(c, 90, 14, 16, 14, '#fff'); R(c, 92, 16, 12, 10, '#f6c8d4'); disc(c, 98, 22, 3, 3, '#f2c230');
  R(c, 70, 10, 12, 12, '#fff'); R(c, 72, 12, 8, 8, '#cfe8f6'); R(c, 74, 15, 4, 4, '#5aa86a');
  // berço / cama
  if (stage === 1) {
    R(c, 6, 54, 62, 6, '#c08a58');
    for (let x = 8; x < 66; x += 6) R(c, x, 56, 2, 38, '#e8c698');
    R(c, 6, 54, 62, 3, '#b27a4c'); R(c, 6, 92, 62, 5, '#b27a4c'); R(c, 8, 82, 58, 10, '#f2d8e0'); R(c, 8, 82, 58, 2, '#fbe9ee');
    R(c, 6, 97, 3, 6, '#9a6a44'); R(c, 65, 97, 3, 6, '#9a6a44');
  } else if (stage >= 2) {
    R(c, 6, 66, 60, 5, '#b27a4c'); R(c, 6, 66, 4, 34, '#b27a4c'); R(c, 8, 84, 58, 12, '#f6ecdc');
    R(c, 12, 74, 18, 10, '#fff'); R(c, 28, 80, 38, 16, '#cfe0c8'); R(c, 28, 80, 38, 2, '#e2eedc'); R(c, 28, 94, 38, 2, '#a9c9a0');
    R(c, 6, 96, 60, 4, '#9a6a44'); R(c, 8, 100, 3, 4, '#9a6a44'); R(c, 61, 100, 3, 4, '#9a6a44');
  }
  // tapete
  disc(c, 150, 99, 66, 11, '#e6a6b8'); disc(c, 150, 99, 60, 9, '#f6c6d2'); disc(c, 150, 99, 44, 6, '#fbe0e6');
  // brinquedos pelo chão por idade
  if (stage >= 1) { R(c, 82, 104, 6, 6, '#e86a6a'); R(c, 88, 104, 6, 6, '#4a86d0'); R(c, 85, 98, 6, 6, '#f2c230'); }
  if (stage >= 2) { c.drawImage(ICON.ball, 214, 98); }
  if (stage >= 3) { c.drawImage(ICON.book, 108, 106); c.drawImage(ICON.book, 110, 103); }
  if (stage >= 4) { R(c, 18, 46, 2, 14, '#b27a4c'); R(c, 16, 46, 6, 1, '#b27a4c'); }
  if (night) {
    R(c, 0, 0, 240, 112, 'rgba(14,20,70,0.30)');
    disc(c, 220, 60, 28, 20, 'rgba(255,220,140,0.10)');
  }
}

// ---------- interiores das visitas ----------
function drawInterior(c, kind, t) {
  if (kind === 'thamirez') kind = 'titias';
  const wave = (Math.sin(t / 20) * 1.5) | 0;
  if (kind === 'voinha') {
    R(c, 0, 0, 240, 112, '#f9e6a8'); R(c, 0, 52, 240, 60, '#efe4d0');
    for (let y = 52; y < 112; y += 10) for (let x = ((y / 10) & 1) * 10; x < 240; x += 20) R(c, x, y, 10, 10, '#d9c8a8');
    R(c, 0, 50, 240, 4, '#c8a878');
    R(c, 14, 10, 62, 40, '#fff4d8'); R(c, 18, 14, 54, 4, '#e6a6b8'); R(c, 18, 26, 54, 4, '#e6a6b8'); R(c, 18, 38, 54, 4, '#e6a6b8');
    [[22, 18], [40, 18], [58, 18], [30, 30], [50, 30], [24, 42], [44, 42], [62, 42]].forEach(([x, y], i) => { R(c, x, y - 4, 8, 4, i % 2 ? '#f6a6c4' : '#e0a060'); R(c, x + 3, y - 6, 2, 2, '#e84a5a'); });
    R(c, 92, 14, 50, 36, '#9a9aa8'); R(c, 94, 16, 46, 32, '#383848'); R(c, 100, 22, 34, 20, '#f2a050'); disc(c, 117, 32, 5, 4, '#f6d070');
    R(c, 150, 12, 70, 6, '#b27a4c'); [['#e86a6a', 0], ['#4a86d0', 12], ['#f2c230', 24], ['#5aa86a', 36]].forEach(([cl, x]) => { R(c, 156 + x, 2, 8, 10, cl); });
    R(c, 150, 20, 70, 24, '#fff4f4'); R(c, 148, 18, 74, 2, '#a8703c'); R(c, 148, 44, 74, 2, '#a8703c'); R(c, 148, 18, 2, 28, '#a8703c'); R(c, 220, 18, 2, 28, '#a8703c'); Font.draw(c, 'COZINHA', 168, 24, '#2a3a78'); Font.draw(c, 'DA EDNA', 168, 34, '#2a3a78'); R(c, 154, 22, 5, 4, '#f6a6c4'); R(c, 211, 22, 5, 4, '#f6a6c4');
    R(c, 204, 54, 18, 14, '#f4a6c0'); R(c, 200, 58, 8, 10, '#e888a8'); R(c, 208, 50, 10, 5, '#f4a6c0'); R(c, 210, 68, 14, 4, '#e0e0e8');
    R(c, 126, 78, 108, 8, '#c8a070'); R(c, 130, 86, 6, 26, '#a47c50'); R(c, 224, 86, 6, 26, '#a47c50');
    R(c, 150, 66, 40, 12, '#fff'); disc(c, 170, 70, 18, 6, '#f2eee4'); R(c, 156, 68, 28, 3, '#f6d070');
  } else if (kind === 'bisavo') {
    R(c, 0, 0, 240, 112, '#cfe3c8');
    for (let x = 0; x < 240; x += 12) R(c, x, 0, 1, 58, '#b9d2b0');
    R(c, 0, 58, 240, 54, '#c89a6a'); R(c, 0, 58, 240, 3, '#8a5a38');
    disc(c, 120, 96, 90, 12, '#f2ead8'); disc(c, 120, 96, 76, 9, '#e8d6b8'); disc(c, 120, 96, 56, 6, '#f2ead8');
    R(c, 22, 54, 52, 36, '#a85a5a'); R(c, 16, 62, 12, 30, '#8a4242'); R(c, 68, 62, 12, 30, '#8a4242'); R(c, 28, 72, 40, 18, '#c46a6a');
    R(c, 22, 90, 6, 6, '#6a3a22'); R(c, 68, 90, 6, 6, '#6a3a22');
    [[100, 12], [124, 8], [148, 12], [172, 8]].forEach(([x, y], i) => { R(c, x, y, 16, 20, '#7a4a2a'); R(c, x + 2, y + 2, 12, 16, '#f2e8d0'); disc(c, x + 8, y + 9, 3, 4, ['#c89060', '#e0a8a0', '#a0a8c8', '#d8c098'][i]); });
    R(c, 204, 22, 22, 36, '#e8d8a8'); R(c, 206, 24, 18, 32, '#fff4d0'); R(c, 214, 8, 2, 14, '#8a5a38');
    R(c, 200, 70, 10, 24, '#6a4a2a'); disc(c, 205, 66, 9, 8, '#4a9a50'); disc(c, 200, 58, 5, 5, '#5aa860');
    // quadro do Biso, com fitinha preta e velinha
    R(c, 84, 6, 30, 36, '#5a3a22'); R(c, 87, 9, 24, 30, '#e8dcc0'); disc(c, 99, 22, 7, 8, '#d8b090'); R(c, 94, 15, 10, 2, '#efd0b8'); R(c, 92, 20, 5, 1, '#222'); R(c, 101, 20, 5, 1, '#222'); R(c, 92, 21, 1, 3, '#222'); R(c, 96, 21, 1, 3, '#222'); R(c, 101, 21, 1, 3, '#222'); R(c, 105, 21, 1, 3, '#222'); R(c, 92, 24, 5, 1, '#222'); R(c, 101, 24, 5, 1, '#222'); R(c, 94, 22, 2, 2, '#222'); R(c, 103, 22, 2, 2, '#222'); R(c, 97, 28, 4, 1, '#8a3b3b'); R(c, 90, 31, 18, 8, '#22304a'); R(c, 96, 31, 6, 3, '#e8d8c0'); R(c, 84, 6, 8, 3, '#111'); R(c, 84, 9, 3, 6, '#111');
    R(c, 92, 44, 14, 3, '#8a5a38'); R(c, 98, 38, 3, 6, '#fff4d0'); R(c, 99, 35, 1, 3, (t >> 3) & 1 ? '#f6a030' : '#f8d060');
  } else if (kind === 'titias') {
    R(c, 0, 0, 240, 112, '#f4dcee'); R(c, 0, 56, 240, 56, '#e8c8a4'); R(c, 0, 56, 240, 3, '#c8a078');
    R(c, 10, 40, 80, 16, '#f6f0e8'); R(c, 10, 40, 80, 3, '#fff'); R(c, 16, 28, 14, 12, '#e8a050'); R(c, 40, 24, 12, 16, '#c8c8d0'); R(c, 64, 30, 16, 10, '#e86a7a');
    R(c, 100, 12, 36, 28, '#fff'); R(c, 102, 14, 32, 24, '#cfe8f6'); R(c, 117, 14, 2, 24, '#fff');
    R(c, 150, 44, 74, 28, '#c88aa8'); R(c, 146, 52, 12, 24, '#a86888'); R(c, 216, 52, 12, 24, '#a86888'); R(c, 156, 56, 62, 14, '#e8b0c8');
    [[160, 44], [176, 44], [192, 44]].forEach(([x, y], i) => { R(c, x, y - 8, 12, 10, ['#f8d95e', '#8fc6f2', '#f6a6c4'][i]); });
    disc(c, 120, 100, 60, 8, '#e8b0c8'); disc(c, 120, 100, 50, 6, '#f6d0e0');
  } else if (kind === 'tia_te') {
    R(c, 0, 0, 240, 112, '#f2e2c2'); R(c, 0, 62, 240, 50, '#c8a070'); R(c, 0, 62, 240, 3, '#8a5a38');
    for (let r = 0; r < 4; r++) { R(c, 8, 8 + r * 14, 224, 3, '#8a5a38'); for (let x = 0; x < 55; x++) { const k = (x * 7 + r * 13) % 8; R(c, 10 + x * 4, 8 + r * 14 - 10 + (k % 3), 3, 10 - (k % 3), ['#e86a6a', '#4a86d0', '#f2c230', '#5aa86a', '#c07ad8', '#f29a4a', '#4aa8b8', '#f6a6c4'][k]); } }
    disc(c, 110, 96, 70, 10, '#7aa8d8'); disc(c, 110, 96, 56, 7, '#a8c8ea');
    disc(c, 40, 88, 16, 12, '#e86a8a'); disc(c, 40, 84, 12, 8, '#f08aa4');
  } else if (kind === 'piscina') {
    R(c, 0, 0, 240, 112, '#dff3f8');
    for (let y = 0; y < 44; y += 8) for (let x = 0; x < 240; x += 16) R(c, x + ((y / 8) & 1) * 8, y, 15, 7, '#c4e8f0');
    R(c, 0, 44, 240, 68, '#3aa8d8');
    for (let y = 48; y < 112; y += 8) for (let x = 0; x < 240; x += 16) R(c, x + ((y / 8 + wave) & 1) * 8 + wave, y, 8, 2, '#7ad0f0');
    R(c, 0, 44, 240, 4, '#f2f2f2'); R(c, 0, 108, 240, 4, '#2a88b8');
    for (let x = 6; x < 240; x += 10) R(c, x, 66, 6, 3, x % 20 ? '#f2f2f2' : '#e84a4a');
    c.drawImage(ICON.float, 20, 78 + wave, 16, 16);
    R(c, 200, 4, 30, 8, '#e84a4a'); R(c, 202, 6, 26, 4, '#fff');
  } else if (kind === 'parque') {
    R(c, 0, 0, 240, 56, '#a8dcf6'); R(c, 0, 50, 240, 62, '#7ac85a');
    disc(c, 40, 16, 14, 5, '#fff'); disc(c, 170, 22, 18, 6, '#fff'); disc(c, 205, 12, 10, 4, '#fff');
    for (let x = 0; x < 240; x += 8) R(c, x, 50, 4, 8, '#6ab04a');
    R(c, 14, 20, 8, 40, '#8a5a38'); disc(c, 18, 22, 22, 18, '#4a9a50'); disc(c, 8, 28, 10, 8, '#5aa860'); disc(c, 30, 26, 10, 8, '#5aa860');
    R(c, 96, 28, 3, 40, '#c08a58'); R(c, 140, 28, 3, 40, '#c08a58'); R(c, 94, 26, 51, 3, '#c08a58');
    const sw = Math.sin(t / 25) * 6 | 0; R(c, 108 + sw, 30, 1, 28, '#8a8a98'); R(c, 124 + sw, 30, 1, 28, '#8a8a98'); R(c, 106 + sw, 58, 22, 3, '#e86a8a');
    R(c, 176, 40, 40, 4, '#e8c860'); for (let i = 0; i < 6; i++) R(c, 176 + i * 7, 44 + i * 3, 4, 20 - i * 3, '#e86a6a');
    R(c, 176, 40, 4, 24, '#c8a040'); disc(c, 60, 98, 32, 8, '#f2dca0'); disc(c, 60, 97, 28, 6, '#ecd28c');
    R(c, 0, 108, 240, 4, '#c8a040');
  } else if (typeof drawInterior2 === 'function') drawInterior2(c, kind, t);
}

function drawKidSmall(c, x, y, dir, step, o) {
  const bw = BOWS[o.bow || 'verde'], sw = step ? 1 : 0;
  const bows = (lx, rx, by) => { R(c, lx, by, 3, 2, bw[0]); R(c, rx, by, 3, 2, bw[0]); R(c, lx + 1, by + 1, 1, 1, bw[1]); R(c, rx + 1, by + 1, 1, 1, bw[1]); };
  if (dir === 'down' || dir === 'up') {
    R(c, x + 0, y + 3, 3, 5, P.hair); R(c, x + 13, y + 3, 3, 5, P.hair); bows(x, x + 13, y + 1);
    R(c, x + 3, y + 1, 10, 4, P.hair); R(c, x + 4, y, 8, 1, P.hair);
    if (dir === 'down') {
      R(c, x + 3, y + 4, 10, 6, P.skin); R(c, x + 3, y + 4, 10, 1, P.hair); R(c, x + 3, y + 5, 2, 2, P.hair); R(c, x + 11, y + 5, 2, 2, P.hair);
      R(c, x + 5, y + 7, 1, 2, P.eye); R(c, x + 10, y + 7, 1, 2, P.eye); R(c, x + 7, y + 9, 2, 1, P.mouth);
    } else { R(c, x + 3, y + 4, 10, 6, P.hair); R(c, x + 6, y + 6, 4, 1, P.hairHi); }
    R(c, x + 4, y + 10, 8, 3, P.dress); R(c, x + 3, y + 12, 10, 2, P.dress); R(c, x + 3, y + 13, 10, 1, P.dressD);
    R(c, x + 2, y + 10 + sw, 2, 3, P.skin); R(c, x + 12, y + 10 + (1 - sw), 2, 3, P.skin);
    R(c, x + 5, y + 14, 2, 1, P.skin); R(c, x + 9, y + 14, 2, 1, P.skin);
    R(c, x + 4, y + 15 - sw, 3, 1, P.shoe); R(c, x + 9, y + 14 + sw, 3, 1, P.shoe);
  } else {
    const f = dir === 'right' ? 1 : -1, cx = x + 8;
    R(c, cx - 4, y + 1, 9, 4, P.hair); R(c, cx - 3, y, 7, 1, P.hair);
    R(c, cx - 4 - (f > 0 ? 1 : -1) * 0, y + 3, 4, 7, P.hair);
    R(c, f > 0 ? cx : cx - 4, y + 4, 4, 6, P.skin); R(c, f > 0 ? cx : cx - 4, y + 4, 4, 1, P.hair);
    R(c, f > 0 ? cx + 2 : cx - 3, y + 7, 1, 2, P.eye);
    R(c, f > 0 ? cx - 6 : cx + 2, y + 3, 4, 5, P.hair); R(c, f > 0 ? cx - 6 : cx + 2, y + 1, 4, 2, bw[0]);
    R(c, cx - 3, y + 10, 7, 3, P.dress); R(c, cx - 4, y + 12, 9, 2, P.dress); R(c, cx - 4, y + 13, 9, 1, P.dressD);
    R(c, cx - 1 + sw, y + 10, 2, 3, P.skin);
    R(c, cx - 2 + sw * 2, y + 14, 2, 1, P.skin); R(c, cx + (1 - sw) * 1, y + 14, 2, 1, P.skin);
    R(c, cx - 3 + sw * 2, y + 15, 3, 1, P.shoe); R(c, cx + (1 - sw), y + 15, 3, 1, P.shoe);
  }
}

// fantasias originais das gêmeas: maga (Maíra) e raposa guerreira (Maiara)
function drawCosplay(c, cx, fy, ht, tt, lt, qual) {
  const maga = qual === 'maga', ouro = '#f8d048';
  [-5, 1].forEach(a => { R(c, cx + a, fy - 8, 4, 8, maga ? '#4a2a7a' : '#7a3a1a'); R(c, cx + a, fy - 8, 4, 1, ouro); });   // botas
  R(c, cx - 7, lt - 2, 14, 2, maga ? ouro : '#7a3a1a'); R(c, cx - 1, lt - 3, 3, 3, maga ? '#e84a6a' : ouro);             // cinto
  [-9, 7].forEach(a => R(c, cx + a, tt + 8, 2, 4, maga ? ouro : '#f4f0e8'));                                             // punhos
  R(c, cx - 2, tt + 4, 4, 4, maga ? ouro : '#f4f0e8'); R(c, cx - 1, tt + 5, 2, 2, maga ? '#48c8e8' : '#e84a4a');         // broche
  if (maga) {
    R(c, cx - 11, ht + 1, 22, 3, '#4a2a8a'); for (let i = 0; i < 11; i++) { const w = 12 - i; R(c, cx - (w >> 1) + (i >> 2), ht - i, w, 1, '#5a34a0'); }
    R(c, cx - 6, ht - 1, 12, 2, ouro); R(c, cx, ht - 6, 1, 3, ouro); R(c, cx - 1, ht - 5, 3, 1, ouro);
    R(c, cx + 11, tt - 2, 2, 16, '#8a5a38'); disc(c, cx + 12, tt - 4, 3, 3, ouro);                                       // varinha
  } else {
    [-9, 4].forEach(a => { for (let i = 0; i < 6; i++) R(c, cx + a + (5 - i) / 2, ht + 2 - i, i < 1 ? 5 : 6 - i, 1, '#e8782a'); R(c, cx + a + 2, ht - 1, 1, 3, '#fbe8d8'); });   // orelhas
    R(c, cx - 8, ht + 3, 16, 2, '#e84a4a');                                                                              // faixa
    disc(c, cx + 13, lt + 3, 5, 6, '#e8782a'); disc(c, cx + 14, lt + 8, 3, 3, '#fbf4e8');                                // rabo
  }
}
