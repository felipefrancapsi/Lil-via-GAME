'use strict';
// ===== Lilívia: um jogo de cuidar em pixel art (16 bits), só pra família =====
const W = 240, H = 160;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
let EX = 0;   // faixa extra no topo (celular em pé): a cena fica igual, só ganha mais céu/parede
function fitCanvas() {
  const tall = matchMedia('(orientation:portrait) and (pointer:coarse)').matches;
  const ex = tall ? 140 : 0;
  if (ex === EX && cv.height === H + ex) return;
  EX = ex; cv.height = H + ex; cv.style.aspectRatio = W + '/' + (H + ex);
  ctx.imageSmoothingEnabled = false;
}
fitCanvas(); addEventListener('resize', fitCanvas);
const QS = new URLSearchParams(location.search);
const MONTH_MS = 86400000 / (parseFloat(QS.get('ritmo')) || 1);   // 1 dia de verdade = 1 mês de vida
const KEY = 'lilivia.v1';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const nextFrame = () => new Promise(r => requestAnimationFrame(r));
let T = 0;

// ---------- estado e save ----------
let S = null;
const defaults = () => ({
  v: 1, born: Date.now(), last: Date.now(),
  needs: { fome: 78, sono: 90, higiene: 85, diversao: 70, carinho: 75 },
  stars: 0, bow: 'verde', bows: ['verde'], nails: null, sweets: [], ach: {}, seenStage: 0, seenYear: 0,
  music: true, sfx: true, cool: {}, age0: 0, t0: Date.now(), rate: 1, hair: 'pig', dress: 'verde', job: null, coins: 0, lessons: {}, read: {}, fast: 0, contrast: 0, visited: {}, poop: false, fish: {}
});
function load() { try { const j = localStorage.getItem(KEY); if (j) { const o = Object.assign(defaults(), JSON.parse(j)); if (!JSON.parse(j).t0) { o.t0 = o.born; o.age0 = 0; } return o; } } catch (e) { } return null; }
function save() { if (!S) return; try { S.last = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
const ageM = () => (S.age0 || 0) + (Date.now() - (S.t0 || S.born)) / MONTH_MS * (S.rate || 1);
function setAgeM(m) { S.age0 = m; S.t0 = Date.now(); }
const stageOf = m => m < 6 ? 0 : m < 12 ? 1 : m < 24 ? 2 : m < 48 ? 3 : m < 84 ? 4 : m < 156 ? 5 : m < 216 ? 6 : 7;
const curStage = () => stageOf(ageM());
const STAGES = ['Bebê', 'Engatinhando', 'Primeiros passinhos', 'Lilívia de hoje', 'Menina grande', 'Mocinha', 'Adolescente', 'Adulta'];
const STAGE_AT = [0, 6, 12, 24, 48, 84, 156, 216];
function ageLong() {
  const m = Math.floor(ageM()), y = Math.floor(m / 12), mo = m % 12;
  if (!y) return mo === 1 ? '1 mês' : mo + ' meses';
  return y + (y === 1 ? ' ano' : ' anos') + (mo ? ' e ' + mo + (mo === 1 ? ' mês' : ' meses') : '');
}
function ageShort() { const m = Math.floor(ageM()), y = Math.floor(m / 12), mo = m % 12; return y ? y + 'a ' + mo + 'm' : mo + 'm'; }
const isNight = () => { const h = new Date().getHours(); return h >= 19 || h < 6; };
const isDusk = () => { const h = new Date().getHours(); return (h >= 17 && h < 19) || (h >= 6 && h < 7); };

// ---------- necessidades ----------
const RATE = { fome: 0.18, sono: 0.10, higiene: 0.09, diversao: 0.14, carinho: 0.12 };  // por minuto
function decay(min, floor) {
  for (const k in RATE) {
    let r = RATE[k]; if (k === 'sono' && isNight()) r *= 1.6; if (k === 'higiene' && S.poop) r *= 2.5;
    S.needs[k] = Math.max(floor, S.needs[k] - r * min);
  }
}
function maybePoop(min) {
  if (!S || S.poop || sleeping || ageM() >= 36) return;
  if (Math.random() < Math.min(0.9, min / 45)) { S.poop = true; sfx('miss'); if (menuUI && menuUI.prompt !== undefined && mode === 'home') menuUI.prompt = promptText(); }
}
const add = d => { for (const k in d) S.needs[k] = clamp(S.needs[k] + d[k], 0, 100); };
let sleeping = false;
function mood() {
  if (sleeping) return 'sleepy';
  if (S.poop && ageM() < 36) return 'cry';
  const v = Object.values(S.needs), min = Math.min(...v), avg = v.reduce((a, b) => a + b, 0) / 5;
  if (min < 12) return 'cry';
  if (min < 28) return 'sad';
  if (S.needs.sono < 20) return 'sleepy';
  return avg >= 68 ? 'happy' : 'ok';
}
function worst() {
  let k = null, m = 35;
  for (const n in S.needs) if (S.needs[n] < m) { m = S.needs[n]; k = n; }
  return k;
}

// ---------- álbum de marcos ----------
const ACH = [
  ['banho', 'Primeiro banho de espuma'], ['mamadeira', 'Mamadeira gostosa'], ['fruta', 'Primeira frutinha'],
  ['doce', 'Primeiro docinho'], ['acai', 'Açaí da Tia Nany'], ['livro', 'Hora da leitura'],
  ['danca', 'Dancinha com música'], ['teletubbies', 'Brincou de Teletubbies'], ['mickey', 'Minnie e Mickey'],
  ['lacinho', 'Lacinho novo'], ['unhas', 'Unhas pintadinhas'], ['bolo', 'Ajudou a Voinha no bolo'],
  ['bisa', 'Colinho da Bisa'], ['titia', 'Docinhos da Titia Thamirez'], ['madrinha', 'Presente da Madrinha Naná'],
  ['tia_te', 'Livrinho com a Tia Tê'], ['natacao', 'Primeira braçada'], ['amigos', 'Brincou com Benício e Pérola'],
  ['passeio', 'Primeiro passeio na cidade'], ['aniv1', 'Primeiro aninho'], ['aniv2', 'Dois aninhos!'],
  ['aniv3', 'Três aninhos'], ['aniv4', 'Quatro aninhos'], ['aniv5', 'Cinco aninhos'], ['aniv6', 'Seis aninhos'], ['aniv7', 'Sete aninhos']
];
[['zesoldado', 'Bar do Zé Soldado'], ['magal', 'Amiga do Magal'], ['miguel', 'Coxinha do Miguel'], ['lele', 'Médica com a Lelê'], ['primas', 'Brincou com Aninha e Malu'], ['wandinho', 'Cavalinho do Wandinho'], ['bruno', 'Voo do Tio Bruno'], ['maciel', 'Corrida de colher'], ['fabio', 'Vozes do Tio Fábio'], ['edson', 'Risadas do Tio Edson'], ['primos', 'Força do Guilherme'], ['distrib', 'Torre de caixas'], ['panelas', 'Batuqueira'], ['pulo', 'Pulou na sala da Bisa'], ['reza', 'Aprendeu a rezar'], ['terco', 'Rezou o terço'], ['biso', 'Beijinho no Biso'], ['cozinha', 'Cozinheirinha'], ['musica', 'Aula de música'], ['ingles', 'Aula de inglês'], ['leitora10', '10 histórias lidas'], ['leitora50', '50 histórias lidas'], ['leitora100', 'As 100 histórias!'], ['carro', 'Passeio de carro'], ['fralda', 'Trocou a fralda'], ['violao', 'Violão do Papaleco'], ['tucunare', 'Pescou um tucunaré'], ['antonela', 'Primeiro beijinho na Antonela'], ['pesca', 'Pescaria com o Wandinho'], ['papaleco', 'Papaleco'], ['mamaleca', 'Mamaleca'], ['profissao', 'Escolheu uma profissão'], ['trabalho', 'Primeiro dia de trabalho'], ['salario', 'Primeiro salário']].forEach(a => ACH.push(a));
for (let y = 8; y <= 18; y++) ACH.push(['aniv' + y, y + ' anos']);
const pendingAch = [];
function grant(id) { if (S.ach[id]) return; S.ach[id] = Date.now(); pendingAch.push(id); }
async function flushAch() {
  while (pendingAch.length) {
    const id = pendingAch.shift(), a = ACH.find(x => x[0] === id);
    if (!a) continue;
    sfx('good');
    await say('Novo marco no Álbum:\n★ ' + a[1] + ' ★');
  }
}

// ---------- som ----------
let AC = null, melodyOn = false;
function initAudio() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); startMusic(); } catch (e) { }
}
function tone(f, d, type = 'square', vol = 0.05, when = 0) {
  if (!AC || !S || !S.sfx) return;
  try {
    const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + when;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + 0.02);
  } catch (e) { }
}
function sfx(n) {
  const seq = {
    ok: [[880, .05]], back: [[440, .06]], good: [[784, .08], [988, .08], [1319, .14]], miss: [[200, .16, 'sawtooth']],
    heart: [[1175, .05, 'triangle'], [1568, .08, 'triangle']], eat: [[330, .05], [392, .05], [330, .05]],
    splash: [[500, .05, 'sawtooth'], [420, .05, 'sawtooth'], [560, .05, 'sawtooth']],
    grow: [[523, .12], [659, .12], [784, .12], [1047, .3]], step: [[150, .03, 'triangle']]
  }[n];
  if (!seq) return;
  let w = 0; seq.forEach(([f, d, ty]) => { tone(f, d, ty || 'square', 0.05, w); w += d; });
}
const MEL = [329.6, 392, 440, 392, 329.6, 293.7, 261.6, 293.7, 329.6, 392, 440, 523.3, 440, 392, 329.6, 0];
let melI = 0;
function startMusic() {
  if (melodyOn) return; melodyOn = true;
  setInterval(() => {
    if (!AC || !S || !S.music || document.hidden) return;
    const f = MEL[melI++ % MEL.length];
    if (f) { const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.035, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34); o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + 0.36); }
  }, sleeping ? 520 : 380);
}

// ---------- entrada (teclado, toque, canvas) ----------
const held = { up: 0, down: 0, left: 0, right: 0 };
const waiters = [];
let tapHandler = null;
function press(k) { initAudio(); waiters.splice(0).forEach(f => f(k)); }
const nextPress = () => new Promise(r => waiters.push(r));
// true se apertou dentro do prazo; false se o tempo acabou (sem deixar espera pendente)
const pressWithin = ms => new Promise(res => { const w = () => { clearTimeout(t); res(true); }; const t = setTimeout(() => { const i = waiters.indexOf(w); if (i >= 0) waiters.splice(i, 1); res(false); }, ms); waiters.push(w); });
const KMAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', KeyZ: 'a', Enter: 'a', Space: 'a', KeyX: 'b', Escape: 'b', Backspace: 'b' };
addEventListener('keydown', e => { const k = KMAP[e.code]; if (!k) return; e.preventDefault(); if (held[k] !== undefined) held[k] = 1; if (!e.repeat || held[k] !== undefined) press(k); });
addEventListener('keyup', e => { const k = KMAP[e.code]; if (k && held[k] !== undefined) held[k] = 0; });
document.querySelectorAll('[data-k]').forEach(b => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('on'); if (held[k] !== undefined) held[k] = 1; press(k); });
  const up = () => { b.classList.remove('on'); if (held[k] !== undefined) held[k] = 0; };
  b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
});
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); initAudio();
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * (H + EX) / r.height - EX;
  if (tapHandler) tapHandler(x, y); else press('a');
});
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
setInterval(() => save(), 8000);

// ---------- diálogo e menus ----------
let dlg = null, menuUI = null, overlay = null, mode = 'title', fadeA = 0;
async function say(text, o = {}) {
  const lines = Font.wrap(text, 216), pages = [];
  for (let i = 0; i < lines.length; i += 3) pages.push(lines.slice(i, i + 3));
  for (const pg of pages) {
    dlg = { lines: pg, n: 0, total: pg.join('\n').length, who: o.who };
    for (; ;) { await nextPress(); if (!dlg) return; if (dlg.n < dlg.total) { dlg.n = dlg.total; continue; } break; }
  }
  dlg = null;
}
async function choose(items, o = {}) {
  const cols = o.cols || 2, boxW = o.boxW || 240;
  const m = { items: items.map(i => typeof i === 'string' ? { t: i } : i), cols, boxW, sel: Math.min(o.start || 0, items.length - 1), prompt: o.prompt, live: o.live, scroll: 0 };
  m.scroll = Math.max(0, ((m.sel / cols) | 0) - 2);
  menuUI = m;
  const cw = (boxW - 22) / cols, bx = W - boxW;
  const hit = (x, y) => {
    for (let i = 0; i < m.items.length; i++) {
      const col = i % cols, row = ((i / cols) | 0) - m.scroll, ix = bx + 8 + col * cw, iy = 120 + row * 12;
      if (row < 0 || row > 2) continue;
      if (x >= ix && x < ix + cw && y >= iy && y < iy + 12) return i;
    }
    return -1;
  };
  tapHandler = (x, y) => { const i = hit(x, y); if (i >= 0) { m.sel = i; press('a'); } else if (o.tap && o.tap(x, y)) { } };
  let res = -1;
  for (; ;) {
    const k = await nextPress(), n = m.items.length;
    if (k === 'a') { if (m.items[m.sel].off) { sfx('miss'); continue; } sfx('ok'); res = m.sel; break; }
    if (k === 'b' && o.cancel !== false) { sfx('back'); res = -1; break; }
    let s = m.sel;
    if (k === 'up') s = s - cols >= 0 ? s - cols : s;
    if (k === 'down') s = s + cols < n ? s + cols : s;
    if (k === 'left' && s % cols > 0) s--;
    if (k === 'right' && s % cols < cols - 1 && s + 1 < n) s++;
    if (s !== m.sel) { m.sel = s; sfx('ok'); const rr = (s / cols) | 0; if (rr < m.scroll) m.scroll = rr; if (rr > m.scroll + 2) m.scroll = rr - 2; }
  }
  menuUI = null; tapHandler = null;
  return res;
}
async function fadeTo(v) { while (Math.abs(fadeA - v) > 0.001) { fadeA += Math.sign(v - fadeA) * Math.min(0.09, Math.abs(v - fadeA)); await nextFrame(); } fadeA = v; }

// ---------- animações e partículas ----------
let A = {};
const fx = [];
function burst(ic, n, x, y) { for (let i = 0; i < n; i++) fx.push({ x: x + (Math.random() * 24 - 12), y: y + (Math.random() * 8), vy: -0.5 - Math.random() * 0.5, vx: (Math.random() - .5) * .4, life: 50 + Math.random() * 20, ic }); }
async function anim(a, ms) { A = a; await wait(ms); A = {}; }

// ---------- desenho do quarto e da Lilívia ----------
let liliRect = { x: 120, y: 50, w: 60, h: 56 };
function drawMouse(c, x, y, minnie, t) {
  const b = (Math.sin(t / 8) > 0) ? -1 : 0; y += b;
  disc(c, x - 5, y - 11, 3, 3, '#202028'); disc(c, x + 5, y - 11, 3, 3, '#202028');
  disc(c, x, y - 6, 6, 6, '#202028'); disc(c, x, y - 4, 5, 4, '#f4d4b0');
  R(c, x - 3, y - 6, 2, 2, '#202028'); R(c, x + 1, y - 6, 2, 2, '#202028'); R(c, x - 1, y - 3, 3, 2, '#202028');
  if (minnie) { R(c, x - 3, y - 14, 3, 3, '#e6484e'); R(c, x + 1, y - 14, 3, 3, '#e6484e'); R(c, x, y - 13, 1, 1, '#b02a32'); R(c, x - 6, y + 1, 12, 8, '#e6484e'); [-4, 0, 3].forEach(d => R(c, x + d, y + 3, 1, 1, '#fff')); }
  else { R(c, x - 5, y + 1, 10, 8, '#e6484e'); R(c, x - 5, y + 9, 4, 2, '#f2c230'); R(c, x + 1, y + 9, 4, 2, '#f2c230'); }
  R(c, x - 5, y + 9, 4, 2, minnie ? '#f2c230' : '#f2c230');
}
function drawTele(c, x, y, i, t) {
  const col = ['#8a52d8', '#3aa860', '#f2c230', '#e6484e'][i], b = (Math.sin(t / 7 + i) > 0.3) ? -2 : 0; y += b;
  R(c, x - 5, y - 4, 10, 12, col); R(c, x - 6, y, 12, 6, col);
  disc(c, x, y - 9, 5, 5, col); R(c, x - 3, y - 11, 6, 6, '#f2c4a0'); R(c, x - 2, y - 9, 1, 2, '#202028'); R(c, x + 1, y - 9, 1, 2, '#202028');
  R(c, x - 3, y + 1, 6, 4, '#fff8e8');
  if (i === 0) { R(c, x, y - 17, 1, 6, '#202028'); R(c, x - 1, y - 19, 3, 3, '#202028'); }
  if (i === 1) { R(c, x, y - 18, 1, 8, '#202028'); }
  if (i === 2) { R(c, x - 1, y - 17, 3, 2, '#202028'); R(c, x + 1, y - 19, 2, 2, '#202028'); }
  if (i === 3) { disc(c, x, y - 17, 2, 2, '#202028'); R(c, x, y - 15, 1, 4, '#202028'); }
  R(c, x - 5, y + 8, 4, 2, col); R(c, x + 1, y + 8, 4, 2, col);
}
function drawHome(c) {
  const stage = curStage();
  drawRoom(c, { stage, night: isNight(), dusk: isDusk(), t: T });
  if (sleeping) {
    c.save(); c.translate(150, 108); c.scale(2, 2); drawSleeper(c, 0, 0, { stage, bow: S.bow }); c.restore(); liliRect = { x: 90, y: 50, w: 120, h: 56 };
    R(c, 0, 0, 240, 112, 'rgba(10,12,50,0.38)');
  } else {
    const m = mood(), SC = 2;
    const o = { stage, mood: m, t: T, bow: S.bow, nails: S.nails, hair: S.hair, pose: A.pose, eating: A.eating, hop: 0, crawl: false };
    if (m === 'happy' && T % 300 < 26) o.hop = -Math.round(Math.abs(Math.sin(T / 4)) * 3);
    if (A.hop) o.hop = -Math.round(Math.abs(Math.sin(T / 5)) * 4);
    let cx = 150, fy = 106, r;
    if (stage === 0) cx = 166;
    if (stage === 1) { cx = 150 + Math.round(Math.sin(T / 110) * 30); o.crawl = !A.pose; }
    if (stage >= 2) o.step = (A.pose === 'dance' && ((T >> 3) & 1)) ? 1 : 0;
    if (stage === 0) cribPart(c, cx, fy, false); else disc(c, cx, fy + 1, stage === 1 ? 34 : 24, 4, 'rgba(0,0,0,.14)');
    c.save(); c.translate(cx, fy); c.scale(SC, SC);
    if (stage === 0) r = drawBaby(c, 0, 0, o); else if (stage === 1) r = drawCrawler(c, 0, 0, o); else r = drawGirl(c, 0, 0, o);
    c.restore();
    if (stage === 0) cribPart(c, cx, fy, true);
    const hh = r.h * SC;
    liliRect = { x: cx - 40, y: fy - hh, w: 80, h: hh };
    const mxp = cx + r.mx * SC, myp = fy + r.my * SC;
    // adereços
    if (A.prop && ICON[A.prop] && A.eating) big(c, A.prop, mxp + 12, myp - 12 - (((T >> 4) & 1) ? 2 : 0), 3);
    const chest = fy - SC * (stage <= 1 ? 8 : DIMS[stage].leg + 2 + Math.floor(DIMS[stage].torso * 0.5));
    if (A.prop === 'book') { R(c, cx - 22, chest - 12, 44, 26, '#4a86d0'); R(c, cx - 20, chest - 10, 20, 22, '#fff8e8'); R(c, cx + 1, chest - 10, 20, 22, '#fff8e8'); R(c, cx - 1, chest - 10, 2, 22, '#c8bca0'); for (let i = 0; i < 5; i++) { R(c, cx - 17, chest - 6 + i * 4, 13, 1, '#c8c0b0'); R(c, cx + 5, chest - 6 + i * 4, 13, 1, '#c8c0b0'); } }
    if (A.prop === 'tele') [0, 1, 2, 3].forEach(i => drawTele(c, 40 + i * 22, 104, i, T));
    if (A.prop === 'mm') { drawMouse(c, 96, 100, false, T); drawMouse(c, 120, 100, true, T); }
    if (A.prop === 'bolhas') for (let i = 0; i < 8; i++) { const yy = 100 - ((T * 0.7 + i * 17) % 80), xx = 80 + i * 11 + Math.sin(T / 12 + i) * 4; disc(c, xx, yy, 3 + (i % 3), 3 + (i % 3), 'rgba(160,220,250,.7)'); R(c, xx - 1, yy - 2, 1, 1, '#fff'); }
    if (A.tub) {
      const tubTop = chest + 4;
      R(c, cx - 46, tubTop, 92, fy + 6 - tubTop, '#f4f6fa'); R(c, cx - 49, tubTop, 98, 4, '#ffffff');
      R(c, cx - 46, tubTop + 4, 92, 2, '#bcd8f0'); R(c, cx - 46, fy + 2, 92, 4, '#cfdbe8');
      R(c, cx - 42, fy + 6, 6, 3, '#c0c8d4'); R(c, cx + 36, fy + 6, 6, 3, '#c0c8d4');
      for (let i = 0; i < 11; i++) { const xx = cx - 42 + i * 8 + Math.sin(T / 9 + i) * 2; disc(c, xx, tubTop - 1 - (i % 3), 3 + (i % 2), 2 + (i % 2), '#fff'); }
      disc(c, cx, liliRect.y + 4, 8, 4, '#fff'); disc(c, cx - 6, liliRect.y + 1, 4, 3, '#fff'); disc(c, cx + 7, liliRect.y + 2, 3, 3, '#fff');
      for (let i = 0; i < 7; i++) { const yy = tubTop - 6 - ((T * 0.6 + i * 13) % 50), xx = cx - 44 + i * 14; if (yy > 20) c.drawImage(ICON.bubble, Math.round(xx), Math.round(yy)); }
    }
    if (S.poop && ageM() < 36) {
      const px = stage === 0 ? cx - 98 : cx - 70;
      big(c, 'poop', px, fy - 36, 4);
      for (let i = 0; i < 3; i++) { const yy = fy - 44 - ((T * 0.5 + i * 9) % 26), xx = px + 4 + i * 10 + Math.sin(T / 7 + i) * 2; R(c, xx, yy, 1, 6, 'rgba(120,180,70,.85)'); }
    }
    if (A.prop === 'violao') drawPapaleco(c);
    if (A.prop === 'radio') { R(c, 40, 78, 36, 24, '#6a6a88'); R(c, 42, 80, 32, 20, '#8a8aa8'); disc(c, 52, 91, 6, 6, '#383848'); disc(c, 52, 91, 3, 3, '#6a6a88'); R(c, 62, 84, 10, 3, '#f2c230'); R(c, 62, 90, 10, 2, '#e8e8f0'); R(c, 74, 60, 1, 18, '#a8a8b8'); }
    if (A.prop === 'bola') big(c, 'ball', 70 + Math.sin(T / 12) * 28, 92 - Math.abs(Math.sin(T / 7)) * 38, 3);
    if (A.prop === 'blocos') { const n = 1 + ((T >> 5) % 5); ['#e86a6a', '#4a86d0', '#f2c230', '#5aa86a', '#c07ad8'].slice(0, n).forEach((cl, i) => { R(c, 60 + (i % 2) * 2, 102 - i * 9, 18, 9, cl); R(c, 62 + (i % 2) * 2, 104 - i * 9, 4, 3, 'rgba(255,255,255,.4)'); }); }
    if (A.prop === 'boneca') { const bx = 86, by = 98; R(c, bx - 1, by - 14, 12, 5, '#4a2a1a'); disc(c, bx + 5, by - 9, 6, 6, '#f0cdb0'); R(c, bx + 2, by - 9, 2, 2, '#222'); R(c, bx + 7, by - 9, 2, 2, '#222'); R(c, bx + 4, by - 5, 3, 1, '#c8505a'); R(c, bx, by - 3, 11, 12, '#f6a6c4'); R(c, bx - 3, by - 2, 4, 3, '#f0cdb0'); R(c, bx + 10, by - 2, 4, 3, '#f0cdb0'); R(c, bx + 1, by + 9, 3, 3, '#f0cdb0'); R(c, bx + 7, by + 9, 3, 3, '#f0cdb0'); }
    // balão de necessidade
    const w = (S.poop && ageM() < 36) ? 'poop' : worst();
    if (w && !A.pose && !A.tub && (T % 90) < 64) {
      const ic = w === 'poop' ? 'poop' : NEEDS.find(n => n.k === w).ic, bx = liliRect.x + 62, by = Math.max(4, liliRect.y - 8);
      box(c, bx, by, 16, 15, { inner: '#c8d4f0' }); c.drawImage(ICON[ic], bx + 4, by + 3); R(c, bx + 3, by + 15, 3, 2, '#383848'); R(c, bx + 4, by + 14, 1, 1, '#f8f8f4');
    }
  }
  // painel de status
  if (!A.nopanel && EX < 70) drawPanel(c);
  box(c, 0, 112, W, 48);
  if (menuUI && menuUI.prompt) Font.wrap(menuUI.live ? promptText() : menuUI.prompt, 240 - menuUI.boxW - 24).forEach((l, i) => Font.draw(c, l, 10, 124 + i * 12, '#303040'));
}
function drawPanel(c) {
  box(c, 3, 3, 116, 58);
  Font.draw(c, 'LILÍVIA', 10, 10, '#303040');
  const at = ageShort(); Font.draw(c, at, 114 - Font.width(at), 10, '#6a6a88');
  NEEDS.forEach((n, i) => {
    const y = 19 + i * 8, v = S.needs[n.k];
    c.drawImage(ICON[n.ic], 9, y - 1);
    R(c, 21, y, 44, 6, '#383848'); R(c, 22, y + 1, 42, 4, '#dcdce6');
    const low = v < 25 && ((T >> 3) & 1);
    R(c, 22, y + 1, Math.round(v * 0.42), 4, low ? '#e84a4a' : n.col);
    R(c, 22, y + 1, Math.round(v * 0.42), 1, 'rgba(255,255,255,.35)');
    Font.draw(c, ['FOME', 'SONO', 'BANHO', 'DIVERTIR', 'CARINHO'][i], 68, y - 1, '#4a4a68');
  });
}
function cribPart(c, cx, fy, front) {
  const L = cx - 56, Rr = cx + 56;
  if (!front) {
    disc(c, cx, fy + 3, 62, 5, 'rgba(0,0,0,.16)');
    R(c, L, fy - 92, 112, 4, '#c08a58');
    for (let x = L + 5; x < Rr - 4; x += 8) R(c, x, fy - 88, 2, 82, '#e8c698');
    R(c, L, fy - 92, 5, 98, '#b27a4c'); R(c, Rr - 5, fy - 92, 5, 98, '#b27a4c');
    R(c, L + 5, fy - 10, 102, 12, '#f2d8e0'); R(c, L + 5, fy - 10, 102, 2, '#fbe9ee');
  } else {
    R(c, L, fy - 18, 112, 22, '#b27a4c'); R(c, L, fy - 18, 112, 3, '#c89060'); R(c, L + 6, fy - 12, 100, 12, '#e8c698');
    for (let x = L + 12; x < Rr - 8; x += 12) R(c, x, fy - 11, 2, 10, '#c89060');
    R(c, cx - 34, fy - 30, 68, 14, '#cfe0c8'); R(c, cx - 34, fy - 30, 68, 2, '#e2eedc');
    for (let x = -30; x < 30; x += 12) { R(c, cx + x, fy - 26, 3, 3, '#f6fff0'); R(c, cx + x + 6, fy - 21, 3, 3, '#f6fff0'); }
    R(c, L + 2, fy + 4, 6, 6, '#9a6a44'); R(c, Rr - 8, fy + 4, 6, 6, '#9a6a44');
  }
}
function drawPapaleco(c) {
  c.save(); c.translate(56, 108); c.scale(2, 2);
  drawPerson(c, 0, 0, Object.assign({ t: T, ph: 1 }, PEOPLE.papaleco, { wave: false }));
  c.restore();
  const sw = (T >> 3) & 1;
  disc(c, 66, 88, 11, 9, '#b8743a'); disc(c, 66, 88, 11, 9, '#b8743a'); disc(c, 66, 88, 4, 4, '#3a2210'); R(c, 60, 94, 12, 2, '#7a4a22');
  for (let i = 0; i < 16; i++) R(c, 74 + i * 2, 84 - ((i * 1.4) | 0), 3, 3, '#7a4a22');
  R(c, 104, 62, 5, 8, '#5a3a1a');
  R(c, 66, 86 + sw, 8, 1, '#f4f0e0'); R(c, 66, 89 - sw, 8, 1, '#f4f0e0');
}

// ---------- cidade ----------
const DX = { left: -1, right: 1, up: 0, down: 0 }, DY = { left: 0, right: 0, up: -1, down: 1 };
const town = { px: 208, py: 112, tx: 13, ty: 7, dir: 'up', moving: 0, step: 0, busy: false, res: null, miguel: { x: 150, dir: 1, cool: 0 } };
function updateTown() {
  const p = town, mg = p.miguel;
  if (!p.busy && !dlg && !menuUI) {
    mg.x += mg.dir * 0.6; if (mg.x > 440) mg.dir = -1; if (mg.x < 30) mg.dir = 1;
    if (Date.now() > mg.cool && Math.abs(p.px + 8 - (mg.x + 10)) < 20 && Math.abs(p.py + 8 - 56) < 22) { miguelMeet(); return; }
  }
  if (p.busy || dlg || menuUI) return;
  if (p.moving > 0) {
    p.px += DX[p.dir] * 2; p.py += DY[p.dir] * 2; p.moving--;
    if (T % 4 === 0) p.step ^= 1;
    if (p.moving === 0) { p.px = p.tx * 16; p.py = p.ty * 16; const d = TOWN.doors.find(d => d.x === p.tx && d.y === p.ty); if (d) enterPlace(d); }
    return;
  }
  let d = null; for (const k of ['up', 'down', 'left', 'right']) if (held[k]) { d = k; break; }
  if (d) { p.dir = d; const nx = p.tx + DX[d], ny = p.ty + DY[d]; if (!TOWN.blocked(nx, ny)) { p.tx = nx; p.ty = ny; p.moving = 8; } }
}
async function miguelMeet() {
  town.busy = true; town.miguel.cool = Date.now() + 120000;
  await say('Brrrum! O Miguel parou a moto: "Oi, Lilívia! Olha só, uma coxinha quentinha pra você!"', { who: 'MIGUEL' });
  sfx('eat'); add({ fome: 22, carinho: 8, diversao: 6, higiene: -3 }); grant('miguel'); burst('heart', 3, 120, 70);
  await say('Nham! A coxinha do Miguel e da Rafa é a melhor da cidade.');
  await flushAch();
  town.busy = false;
}
function camX() { return clamp(Math.round(town.px + 8 - 120), 0, TOWN.w * 16 - 240); }
function drawTownScene(c) {
  const p = town, cam = camX();
  c.save(); c.translate(-cam, 0);
  c.drawImage(townBackground(), 0, 0);
  drawMotoboy(c, Math.round(p.miguel.x), 49, p.miguel.dir > 0 ? 'right' : 'left', T);
  drawKidSmall(c, Math.round(p.px), Math.round(p.py) - 4, p.dir, p.moving ? p.step : 0, { bow: S.bow });
  c.restore();
  let near = null;
  TOWN.doors.forEach(d => { if (Math.abs(d.x - p.tx) + Math.abs(d.y - p.ty) <= 1) near = d; });
  if (near && !dlg && !menuUI && !town.busy) { const w = Font.width(near.label) + 14; box(c, (W - w) >> 1, 2, w, 15); Font.draw(c, near.label, ((W - w) >> 1) + 7, 7, '#303040'); }
  if (!dlg && !menuUI && !town.busy) { const t = 'Setas: andar - B: voltar'; Font.draw(c, t, (W - Font.width(t)) >> 1, 150, '#ffffff', '#383848'); }
}
function walkTown() {
  return new Promise(res => {
    town.res = res; town.busy = false;
    mode = 'town'; town.tx = 13; town.ty = 7; town.px = 208; town.py = 112; town.dir = 'up'; town.moving = 0;
    fadeTo(0);
  });
}
addEventListener('keydown', e => { if (mode === 'town' && !town.busy && !dlg && !menuUI && (e.code === 'KeyX' || e.code === 'Escape')) askHome(); });
async function askHome() {
  if (town.busy) return; town.busy = true;
  const i = await choose(['SIM', 'NÃO'], { cols: 2, boxW: 120, prompt: 'Voltar para casa?' });
  if (i === 0) { await fadeTo(1); town.res && town.res(); town.res = null; }
  town.busy = false;
}

// ---------- visitas ----------
const place = { bg: 'voinha', actors: [], hideLili: false, pose: 'idle', lx: 182, hop: false, pans: false, reading: false, working: false };
const PEOPLE = {
  papaleco: { skin: '#e0b090', hair: '#1a1210', style: 'short', top: '#a8c49a', bottom: '#5a5a70', glasses: true, beard: true, nm: 'PAPALECO', wave: true },
  mamaleca: { skin: '#f0cdb0', hair: '#1a1214', style: 'long', top: '#a8c49a', skirt: true, bottom: '#a8c49a', nm: 'MAMALECA', wave: true },
  voinha: { skin: '#f0c4a4', hair: '#5a3a2a', style: 'bob', top: '#fafafa', coat: true, chefhat: true, wide: true, bottom: '#7a6aa0', prop: 'whisk', wave: true, nm: 'VOINHA EDNA' },
  wandinho: { skin: '#e8b494', hair: '#8a8a94', style: 'short', hat: '#2a3060', shades: true, beard: true, top: '#d8e6f6', stripe: '#3a6ad0', bottom: '#2a4a9a', nm: 'VOINHO WANDINHO', wave: true },
  bisavo: { skin: '#ecc8a8', hair: '#f4f4f4', style: 'short', top: '#8a2a3a', bottom: '#5a5a70', glasses: true, wave: true, nm: 'BISA' },
  thamirez: { skin: '#f0cdb0', hair: '#1a1418', style: 'long', top: '#f0a0b8', apron: '#fff8e8', shades: true, prop: 'cake', nm: 'TITIA THAMIREZ' },
  bruno: { skin: '#ebbf9c', hair: '#2a1a14', style: 'short', top: '#4a86d0', bottom: '#4a5a8a', beard: true, nm: 'TIO BRUNO', wave: true },
  nany: { skin: '#eac4a4', hair: '#2a1a14', style: 'long', top: '#8a52d8', apron: '#f2e2dc', prop: 'acai', nm: 'TIA NANY' },
  maciel: { skin: '#dfae88', hair: '#1c1412', style: 'short', top: '#d8884a', bottom: '#4a4a78', nm: 'TIO MACIEL', wave: true },
  jhow: { skin: '#d8a07a', hair: '#1c1412', style: 'short', top: '#8c9aa0', bottom: '#3a4a68', glasses: true, beard: true, wave: true, nm: 'PADRINHO JHOW', sz: 1.1 },
  marina: { skin: '#f0cdb0', hair: '#2a1a16', style: 'bob', top: '#7a4a38', bottom: '#4a4a68', glasses: true, wave: true, nm: 'MADRINHA MARINA', sz: 0.92 },
  nana: { skin: '#e8c0a0', hair: '#1c1418', style: 'long', top: '#fafafa', bottom: '#4a4a78', wave: true, nm: 'MADRINHA NANÁ' , sz: 0.92 },
  silas: { skin: '#d9a47e', hair: '#1c1418', style: 'short', top: '#25252c', bottom: '#7a5a3a', beard: true, nm: 'TIO SILAS', wave: true, sz: 1.2 },
  aninha: { skin: '#e8c0a0', hair: '#7a4a2a', style: 'long', top: '#fbf3ee', skirt: true, bottom: '#f6a6c4', bow: '#f6a6c4', kid: true, nm: 'ANINHA' },
  malu: { skin: '#e2b896', hair: '#2a1a14', style: 'long', top: '#d4d4dc', skirt: true, bottom: '#c4c4ce', bow: '#ffffff', kid: true, nm: 'MALU' },
  tia_te: { skin: '#dcaa84', hair: '#1c1418', style: 'short', top: '#25253a', hp: true, wave: false, bottom: '#2a2a30', prop: 'book', nm: 'TIA TÊ' },
  fabio: { skin: '#f0cdb0', hair: '#7a7a82', style: 'short', top: '#fafafa', spfc: true, bottom: '#4a4a78', nm: 'TIO FÁBIO', wave: true },
  debora: { skin: '#e0b090', hair: '#2a1a14', style: 'bun', top: '#e84a4a', bottom: '#e84a4a', wave: true, nm: 'PROFESSORA DÉBORA' },
  grazy: { skin: '#dba988', hair: '#2e1c14', style: 'long', top: '#c0306a', bottom: '#2a2a3a', wave: true, nm: 'PROFESSORA GRAZY' },
  luh: { skin: '#d49a74', hair: '#7a4a28', style: 'bob', top: '#2f7a5a', bottom: '#4a4a78', wave: true, nm: 'TEACHER LUH' },
  henry: { skin: '#f2d2b8', hair: '#4a3022', style: 'short', top: '#f6f2ea', bottom: '#d8d4cc', kid: true, wave: true, nm: 'HENRY' },
  benicio: { skin: '#f0cfb4', hair: '#6a4a30', style: 'short', top: '#f08a3c', bottom: '#d8d8dc', kid: true, wave: true, nm: 'BENÍCIO' },
  perola: { skin: '#f0cdb0', hair: '#3a2418', style: 'bun', top: '#b8a8e8', skirt: true, bottom: '#8ec6e8', bow: '#f6a6c4', kid: true, nm: 'PÉROLA' },
  pedro: { skin: '#f0cdb0', hair: '#3a2418', style: 'short', top: '#8ed0a8', bottom: '#d8d8dc', kid: true, wave: true, nm: 'PEDRO' },
  livia: { skin: '#c98e68', hair: '#1c1418', style: 'pigtailsL', top: '#fbf3f0', skirt: true, bottom: '#e8484e', bow: '#ffffff', kid: true, nm: 'LÍVIA' },
  edilene: { skin: '#e8b894', hair: '#4a2a1a', style: 'bob', top: '#8ab4e8', skirt: true, bottom: '#c08a60', apron: '#fff8e8', wave: true, nm: 'TIA EDILENE' },
  magal: { custom: 'magal', nm: 'MAGAL' },
  miguel: { skin: '#f0cdb0', hair: '#4a3224', style: 'short', beard: true, top: '#4a4a30', bottom: '#b8aa98', nm: 'MIGUEL', wave: true },
  rafa: { skin: '#e8bc98', hair: '#3a2418', style: 'long', top: '#1f5a46', skirt: true, bottom: '#1f5a46', nm: 'RAFA', wave: true },
  edson: { skin: '#d89a6c', hair: '#4a4650', style: 'bald', clown: true, top: '#7a1a3a', bottom: '#2a2a48', glasses: true, wide: true, nm: 'TIO EDSON', wave: true },
  edicao: { skin: '#e4b08c', hair: '#1a1210', style: 'short', top: '#1a1a24', bottom: '#2a2a40', beard: true, nm: 'EDINHO', wave: true },
  nathalia: { skin: '#efc8a6', hair: '#120e12', style: 'long', top: '#1a1a24', skirt: true, bottom: '#8aa0c0', nm: 'NATHALIA', wave: true },
  guilherme: { skin: '#e4b08c', hair: '#1a1210', style: 'short', top: '#1f2a44', bottom: '#9aa8c0', muscle: true, shades: true, beard: true, nm: 'GUILHERME' },
  lele: { skin: '#f2d0b6', hair: '#3a2418', style: 'long', top: '#7aa8d8', coat: true, nm: 'LELÊ', wave: true },
  leone: { skin: '#e6b890', hair: '#1c1412', style: 'short', top: '#7aa8d8', coat: true, beard: true, nm: 'LEONE', wave: true }
};

// ---------- modelos dos amiguinhos (bebê, engatinhando e crescendo junto com a Lilívia) ----------
// dage = diferença de idade para a Lilívia (meses); from = idade da Lilívia em que o amiguinho aparece.
const PEER_MODEL = {
  perola: { dage: 12, from: 0, bow: 'lilas', suit: '#e6dcf8', pal: { skin: '#f0cdb0', skinSh: '#d8b090', hair: '#3a2418', hairHi: '#5a3a2a', hairD: '#24140c', dress: '#b8a8e8', dressL: '#cabef0', dressD: '#9484c8' } },
  livia: { dage: 0, from: 4, bow: 'rosa', suit: '#fbe6ec', pal: { skin: '#c98e68', skinSh: '#b07650', hair: '#1c1418', hairHi: '#3a2c34', hairD: '#100a0e', dress: '#e8707a', dressL: '#f08a92', dressD: '#c4545e' } },
  benicio: { dage: 0, from: 6, bow: 'none', suit: '#fadcb8', pal: { skin: '#f0cfb4', skinSh: '#d8b296', hair: '#6a4a30', hairHi: '#8a6848', hairD: '#44301e', dress: '#f08a3c', dressL: '#f4a45e', dressD: '#c86a24' } },
  pedro: { dage: -18, from: 18, bow: 'none', suit: '#d8f0e0', pal: { skin: '#f0cdb0', skinSh: '#d8b090', hair: '#3a2418', hairHi: '#5a3a2a', hairD: '#24140c', dress: '#8ed0a8', dressL: '#a8e0bc', dressD: '#6cb088' } },
  henry: { dage: 0, from: 12, bow: 'none', suit: '#dce8f8', pal: { skin: '#f2d2b8', skinSh: '#dab89c', hair: '#4a3022', hairHi: '#6e4a34', hairD: '#2e1c12', dress: '#8fb4e0', dressL: '#a8c6ec', dressD: '#6e94c4' } }
};
function withLook(pal, fn) {
  const keep = {}; Object.keys(pal).forEach(k => { keep[k] = P[k]; P[k] = pal[k]; });
  try { fn(); } finally { Object.keys(keep).forEach(k => { P[k] = keep[k]; }); }
}
const actor = (id, x) => Object.assign({ x, id }, PEOPLE[id]);
function drawPlace(c) {
  drawInterior(c, place.bg, T);
  place.actors.forEach(a => {
    const pm = a.peer ? PEER_MODEL[a.id] : null, pst = pm ? stageOf(ageM() + pm.dage) : 0, SCP = pm ? PSC[pst] : 2 * (a.sz || 1);
    const ay = 108 + (Math.sin(T / 14 + a.x) > 0.75 ? -1 : 0);
    drawSized(c, a.x, ay, SCP, (cc) => {
      if (a.custom === 'magal') drawMagal(cc, 0, 0, T);
      else if (pm && pst === 0) withLook(pm.pal, () => drawBaby(cc, 0, 0, { stage: 0, mood: 'happy', bow: pm.bow, suit: pm.suit, t: T + a.x }));
      else if (pm && pst === 1) withLook(pm.pal, () => drawCrawler(cc, 0, 0, { stage: 1, mood: 'happy', bow: pm.bow, suit: pm.suit, t: T + a.x, crawl: true }));
      else if (pm) drawPerson(cc, 0, 0, Object.assign({ t: T, ph: a.x }, a, pst >= 6 ? { kid: false, teen: false } : pst >= 4 ? { kid: false, teen: true } : { kid: true }));
      else drawPerson(cc, 0, 0, Object.assign({ t: T, ph: a.x }, a));
    });
  });

  if (place.reading && place.actors[0]) { const x = place.actors[0].x - 14; box(c, x, 4, 28, 17, { inner: '#fff8e0' }); c.drawImage(ICON.book, x + 4, 8); Font.draw(c, ((T >> 4) % 3 === 0 ? '.' : (T >> 4) % 3 === 1 ? '..' : '...'), x + 14, 12, '#6a6a88'); }
  if (!place.hideLili) {
    const st = curStage(), hop = place.hop ? -Math.round(Math.abs(Math.sin(T / 3)) * 10) : 0;
    const po = { stage: st, mood: mood(), bow: S.bow, nails: S.nails, hair: S.hair, job: place.working ? S.job : null, t: T, pose: place.hop ? 'up' : (place.pose === 'idle' ? undefined : place.pose) };
    drawSized(c, place.lx, 108 + hop, PSC[st], (cc) => { if (st === 0) drawBaby(cc, 0, 0, po); else if (st === 1) drawCrawler(cc, 0, 0, po); else drawGirl(cc, 0, 0, po); });
    if (place.pans) { c.drawImage(ICON.pan, place.lx - 30, 94 + ((T >> 3) & 1) * 2, 16, 16); c.drawImage(ICON.pan, place.lx + 16, 94 + ((T >> 3) & 1 ? 0 : 2), 16, 16); }
    if (place.bg === 'piscina') { big(c, 'float', place.lx - 16, 108 - 2 * (DIMS[st].leg + 2 + Math.floor(DIMS[st].torso * 0.4)) - 12, 4); }
  }
  if (place.bg === 'piscina') R(c, 0, 76, 240, 36, 'rgba(58,168,216,.5)');
  box(c, 0, 112, W, 48);
}
async function casaDoce(d) {
  town.busy = true;
  const i = await choose(['Entrar em casa', 'Ficar na rua'], { cols: 1, prompt: 'Minha casa' });
  if (i === 0) {
    await fadeTo(1); place.bg = 'casa'; place.actors = [actor('papaleco', 40), actor('mamaleca', 100)]; place.hideLili = false; place.working = false; place.lx = 190; mode = 'place'; await fadeTo(0);
    try { await PLACES.casa(); } catch (e) { console.error(e); }
    await flushAch(); save();
    await fadeTo(1); mode = 'town'; await fadeTo(0); town.busy = false;
    await askHome(); return;
  }
  town.busy = false; town.ty = d.y + 2; town.py = town.ty * 16;
}
async function visitInside(id) {
  const keep = { bg: place.bg, actors: place.actors, lx: place.lx };
  S.visited = S.visited || {}; S.visited[id] = 1;
  await fadeTo(1);
  place.bg = id; place.hideLili = false; place.pose = 'idle'; place.lx = 190; place.hop = false; place.pans = false; place.reading = false; place.working = false; mode = 'place';
  await fadeTo(0);
  try { await PLACES[id](); } catch (e) { console.error(e); }
  await flushAch(); save();
  await fadeTo(1);
  place.bg = keep.bg; place.actors = keep.actors; place.lx = keep.lx; place.hop = false; mode = 'place';
  await fadeTo(0);
}
// desenha um sprite (feito em escala 2) com outra escala, sem borrar: vai para uma tela auxiliar e volta sem suavização
const _off = document.createElement('canvas'); _off.width = 140; _off.height = 130;
function drawSized(c, x, y, k, fn) {
  if (k === 2) { c.save(); c.translate(x, y); c.scale(2, 2); fn(c); c.restore(); return; }
  const o = _off.getContext('2d'); o.clearRect(0, 0, 140, 130); o.save(); o.translate(70, 120); o.scale(2, 2); fn(o); o.restore();
  const r = k / 2, sm = c.imageSmoothingEnabled; c.imageSmoothingEnabled = false;
  c.drawImage(_off, 0, 0, 140, 130, Math.round(x - 70 * r), Math.round(y - 120 * r), Math.round(140 * r), Math.round(130 * r));
  c.imageSmoothingEnabled = sm;
}
// escala da Lilívia (e dos amigos da idade dela) nos lugares: cresce até o tamanho dos adultos
const PSC = [1.0, 1.1, 1.5, 1.6, 1.8, 1.9, 2, 2];
async function enterPlace(d) {
  town.busy = true;
  if (d.id === 'casa') { town.busy = false; await casaDoce(d); return; }
  grant('passeio'); if (S) { S.visited = S.visited || {}; S.visited[d.id] = 1; }
  await fadeTo(1);
  place.bg = d.id; place.hideLili = false; place.pose = 'idle'; place.lx = 190; place.hop = false; place.pans = false; place.reading = false; place.working = false;
  mode = 'place';
  await fadeTo(0);
  try { await PLACES[d.id](); } catch (e) { console.error(e); }
  await flushAch();
  save();
  await fadeTo(1);
  mode = 'town'; town.tx = d.x; town.ty = d.y + 1; town.px = town.tx * 16; town.py = town.ty * 16; town.dir = 'down'; town.moving = 0;
  await fadeTo(0);
  town.busy = false;
}
function starsFor(id, n) {
  const now = Date.now(); if ((S.cool[id] || 0) > now) return 0;
  S.cool[id] = now + 20 * 60000; S.stars += n; return n;
}
async function rewardStars(id, n) { const g = starsFor(id, n); if (g) { sfx('good'); await say('Lilívia ganhou ' + g + (g === 1 ? ' estrelinha' : ' estrelinhas') + '! ★'); } }
const BOOKS = [
  { t: 'A Estrelinha Sonolenta', p: ['Era uma vez uma estrelinha que não queria dormir. Ela pulava de nuvem em nuvem.', 'A Lua cantou bem baixinho, e a estrelinha fechou os olhinhos. Fim!'] },
  { t: 'O Coelhinho da Maçã', p: ['O coelhinho Tito achou uma maçã vermelhinha. Crec, crec!', 'Ele dividiu com todos os amigos. Barriguinha cheia, coração feliz. Fim!'] },
  { t: 'A Bailarina de Laço Verde', p: ['A pequena bailarina amava dançar com seu lacinho verde.', 'Ela girou, girou, e todas as flores giraram junto. Todo mundo aplaudiu. Fim!'] }
];
// ----- cozinhar -----
const RECIPES_V = [
  { n: 'Bolo de chocolate', i: ['flour', 'egg', 'milk', 'choc'], ic: 'sweet' }, { n: 'Pão de queijo', i: ['flour', 'egg', 'milk', 'egg'], ic: 'cookie' },
  { n: 'Macarronada', i: ['flour', 'drop', 'apple'], ic: 'apple' }, { n: 'Panqueca', i: ['flour', 'egg', 'milk'], ic: 'cookie' },
  { n: 'Sopinha', i: ['apple', 'drop', 'fish'], ic: 'drop' }, { n: 'Salada de frutas', i: ['apple', 'grapes', 'drop'], ic: 'grapes' },
  { n: 'Peixinho assado', i: ['fish', 'apple', 'drop'], ic: 'fish' }, { n: 'Pudim', i: ['egg', 'milk', 'sweet', 'choc'], ic: 'sweet' }
];
const RECIPES_T = [
  { n: 'Brigadeiro', i: ['choc', 'milk', 'sweet'], ic: 'choc' }, { n: 'Beijinho', i: ['milk', 'sweet', 'cookie'], ic: 'sweet' },
  { n: 'Cupcake', i: ['flour', 'egg', 'milk', 'cupcake'], ic: 'cupcake' }, { n: 'Biscoitinho', i: ['flour', 'egg', 'choc', 'cookie'], ic: 'cookie' },
  { n: 'Torta de limão', i: ['cookie', 'milk', 'drop'], ic: 'sweet' }, { n: 'Mousse de chocolate', i: ['choc', 'egg', 'milk', 'choc'], ic: 'choc' }
];
const RECIPES_N = [
  { n: 'Açaí com frutas', i: ['acai', 'apple', 'grapes'], ic: 'acai' }, { n: 'Açaí com leite ninho', i: ['acai', 'milk', 'cookie'], ic: 'acai' },
  { n: 'Açaí na tigela', i: ['acai', 'choc', 'sweet', 'grapes'], ic: 'acai' }, { n: 'Sorvete de frutas', i: ['milk', 'apple', 'grapes'], ic: 'grapes' }
];
async function cookMenu(list, who, verb, ach, starId, fx) {
  const i = await choose(list.map(r => r.n).concat(['Voltar']), { cols: 2, prompt: 'O que vamos ' + verb + '?' });
  if (i < 0 || i >= list.length) return;
  const r = list[i];
  await say('Vamos lá! Primeiro os ingredientes: ' + r.i.length + ' passos. Aperte A quando a barrinha estiver no verde!', { who });
  const hits = await timing({ theme: 'bolo', title: r.n.toUpperCase(), ings: r.i });
  add(Object.assign({ fome: 10 + hits * 4, diversao: 12 + hits * 3, carinho: 8 }, fx || {})); grant(ach); grant('cozinha'); burst('heart', 4, place.lx, 70);
  await say(hits >= r.i.length - 1 ? r.n + ' ficou uma delícia! Todo mundo quis repetir.' : hits >= 1 ? r.n + ' ficou gostoso, só um pouquinho bagunçado!' : 'Ops, caiu tudo no chão! Mas foi muito divertido, e a gente limpa juntos.', { who });
  await rewardStars(starId, 1 + hits);
}
// ----- melodia, oração e terço -----
const PAI_NOSSO = 'Pai nosso, que estais no céu, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.';
const AVE_MARIA = 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.';
const GLORIA = 'Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.';
const MELODIA = [392, 392, 440, 494, 494, 440, 392, 330, 294, 330, 392, 392, 330, 294, 262, 0, 330, 330, 392, 440, 440, 392, 330, 294, 262, 294, 330, 294, 262, 196, 262, 0];
async function playMelody(notes, step = 0.3) { notes.forEach((f, i) => { if (f) tone(f, step * 0.95, 'square', 0.045, i * step); }); await wait(notes.length * step * 1000); }
function drawRosary(c, n) {
  box(c, 76, 4, 88, 86, { fill: '#fffaf0' });
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 10, x = 120 + Math.cos(a) * 28, y = 34 + Math.sin(a) * 24; disc(c, x, y, 3, 3, i < n ? '#e8c050' : '#a8a8c0'); R(c, x - 1, y - 1, 1, 1, '#fff'); }
  R(c, 119, 66, 2, 16, '#8a5a38'); R(c, 114, 70, 12, 2, '#8a5a38'); R(c, 119, 58, 2, 8, '#c8a050');
}
async function terco() {
  await say('A Bisa pegou o terço com carinho: "Vem, Lilívia! Vamos rezar juntinhas, bem devagarzinho."', { who: 'BISA' });
  await say('Primeiro, o sinal da cruz: Em nome do Pai, e do Filho, e do Espírito Santo. Amém.', { who: 'BISA' });
  await say(PAI_NOSSO, { who: 'BISA' });
  let n = 0; overlay = c => drawRosary(c, n);
  for (n = 1; n <= 10; n++) { sfx('ok'); await say(n === 1 ? AVE_MARIA : 'Ave Maria, cheia de graça... (conta ' + n + ' de 10)', { who: 'BISA' }); }
  await say(GLORIA, { who: 'BISA' });
  overlay = null; add({ carinho: 30, sono: 5, diversao: 4 }); grant('terco'); burst('heart', 5, place.lx, 70);
  await say('A Bisa deu um beijinho na testa da Lilívia. "Que Nossa Senhora te abençoe, meu amor."', { who: 'BISA' });
}
async function rezar() {
  for (; ;) {
    const i = await choose(['Pai-Nosso', 'Ave-Maria', 'Rezar o terço', 'Mãezinha do Céu', 'Voltar'], { cols: 2, prompt: 'A Bisa ensina:' });
    if (i < 0 || i === 4) return;
    if (i === 0) { await say('"Juntinha as mãozinhas, filha." A Bisa ensinou o Pai-Nosso:', { who: 'BISA' }); await say(PAI_NOSSO, { who: 'BISA' }); add({ carinho: 18 }); grant('reza'); }
    else if (i === 1) { await say('Agora a Ave-Maria, devagarinho:', { who: 'BISA' }); await say(AVE_MARIA, { who: 'BISA' }); add({ carinho: 18 }); grant('reza'); }
    else if (i === 2) await terco();
    else { await say('A Bisa cantarolou "Mãezinha do Céu" bem baixinho, e a Lilívia ouviu atenta...', { who: 'BISA' }); await playMelody(MELODIA, 0.32); add({ carinho: 22, sono: 6 }); grant('reza'); burst('heart', 4, place.lx, 70); await say('Que paz! A música ficou tocando no coração.'); }
  }
}
// ----- histórias da Tia Tê -----
async function contarHistoria(story) {
  place.reading = true;
  await say('"' + story[0] + '"', { who: 'TIA TÊ LENDO' });
  await say(story[1], { who: 'TIA TÊ LENDO' });
  place.reading = false;
  S.read = S.read || {}; S.read[story[0]] = 1;
  add({ diversao: 18, carinho: 12, sono: -2 }); grant('tia_te'); burst('heart', 3, place.lx, 70);
  const n = Object.keys(S.read).length; if (n >= 10) grant('leitora10'); if (n >= 50) grant('leitora50'); if (n >= 100) grant('leitora100');
  await say('Lilívia bateu palminhas! "De novo, de novo!"  (' + n + ' de ' + STORY_TOTAL + ' histórias)');
}
async function escolherHistoria() {
  for (; ;) {
    const i = await choose(STORY_SETS.map(s => s.name + ' (' + s.list.length + ')').concat(['Voltar']), { cols: 1, prompt: 'Qual coleção?' });
    if (i < 0 || i >= STORY_SETS.length) return;
    const list = STORY_SETS[i].list; let pg = 0;
    for (; ;) {
      const per = 5, items = list.slice(pg * per, pg * per + per).map(x => (S.read && S.read[x[0]] ? '* ' : '') + x[0]);
      if ((pg + 1) * per < list.length) items.push('Próxima página >'); if (pg > 0) items.push('< Página anterior'); items.push('Voltar');
      const k = await choose(items, { cols: 1, prompt: 'Página ' + (pg + 1) + ' de ' + Math.ceil(list.length / per) });
      if (k < 0 || items[k] === 'Voltar') break;
      if (items[k] === 'Próxima página >') { pg++; continue; }
      if (items[k] === '< Página anterior') { pg--; continue; }
      await contarHistoria(list[pg * per + k]);
    }
  }
}
// ----- aulas -----
function nivel(n, names) { return names[Math.min(names.length - 1, Math.floor(n / 2))]; }
async function lessonDone(key, names, aulaTxt) {
  S.lessons[key] = (S.lessons[key] || 0) + 1; const n = S.lessons[key];
  await say(aulaTxt + ' Nível: ' + nivel(n, names) + '. (aula ' + n + ')');
}
const WORDS = [['apple', 'APPLE'], ['ball', 'BALL'], ['book', 'BOOK'], ['star', 'STAR'], ['heart', 'HEART'], ['moon', 'MOON'], ['egg', 'EGG'], ['milk', 'MILK'], ['fish', 'FISH'], ['grapes', 'GRAPES'], ['sun', 'SUN'], ['cat', 'CAT'], ['dog', 'DOG'], ['flower', 'FLOWER'], ['cookie', 'COOKIE'], ['drop', 'WATER']];
async function quizIngles() {
  let hits = 0; const pool = WORDS.slice().sort(() => Math.random() - 0.5);
  for (let q = 0; q < 5; q++) {
    const w = pool[q], opts = [w[1]]; while (opts.length < 3) { const o = pick(WORDS)[1]; if (!opts.includes(o)) opts.push(o); }
    opts.sort(() => Math.random() - 0.5);
    overlay = c => { box(c, 70, 4, 100, 98, { fill: '#2a5a48', inner: '#2a5a48' }); Font.draw(c, 'What is this?', 120 - (Font.width('What is this?') >> 1), 12, '#ffffff'); big(c, w[0], 100, 34, 5); };
    const a = await choose(opts, { cols: 3, cancel: false, prompt: 'Teacher Luh pergunta' });
    overlay = null;
    if (opts[a] === w[1]) { hits++; sfx('good'); burst('star', 3, 120, 60); await say('Very good! ' + w[1] + ' = ' + (w[0] === 'drop' ? 'água' : w[0] === 'apple' ? 'maçã' : 'isso mesmo!') , { who: 'TEACHER LUH' }); }
    else { sfx('miss'); await say('Almost! It is ' + w[1] + '. Let us try again later!', { who: 'TEACHER LUH' }); }
  }
  return hits;
}
const PLACES = {
  async casa() {
    await say('Lilívia chegou em casa! O Papaleco e a Mamaleca abriram os braços.', { who: 'PAPALECO' });
    for (; ;) {
      const i = await choose(['Colo do Papaleco', 'Colo da Mamaleca', 'Conversa de sentimentos', 'Brincar de tribunal', 'Ler com os pais', 'Voltar'], { cols: 2 });
      if (i === 0) { add({ carinho: 40, sono: 3 }); burst('heart', 6, place.lx, 70); grant('papaleco'); await say('O Papaleco levantou a Lilívia nos ombros e fez aviãozinho.', { who: 'PAPALECO' }); }
      else if (i === 1) { add({ carinho: 40, sono: 4 }); burst('heart', 6, place.lx, 70); grant('mamaleca'); await say('A Mamaleca fez cafuné e cantou baixinho até a Lilívia suspirar.', { who: 'MAMALECA' }); }
      else if (i === 2) { add({ carinho: 22, diversao: 6 }); grant('papaleco'); await say('O Papaleco, que é psicólogo, perguntou: "Como você está se sentindo hoje?" A Lilívia apontou o coração e sorriu.', { who: 'PAPALECO' }); await say('"Todo sentimento é bem-vindo: alegria, raiva, sono, saudade. A gente conversa sobre todos."', { who: 'PAPALECO' }); }
      else if (i === 3) { add({ diversao: 22, carinho: 10 }); grant('mamaleca'); await say('A Mamaleca, que é advogada, virou juíza de brinquedo com a colher de pau: "Em nome da brincadeira, a Lilívia ganhou beijinho!"', { who: 'MAMALECA' }); }
      else if (i === 4) { await contarHistoria(pick(pick(STORY_SETS).list)); }
      else break;
    }
  },
  async voinha() {
    place.actors = [actor('voinha', 50), actor('wandinho', 112)];
    await say('Lilívia! Que bom que você veio! Vem cozinhar com a vovó? Hoje a Cozinha da Edna está de portas abertas!', { who: 'VOINHA EDNA' });
    for (; ;) {
      const i = await choose(['Cozinhar!', 'Colo da Voinha', 'Cavalinho', 'Ir pescar', 'Ir embora'], { cols: 2 });
      if (i === 0) await cookMenu(RECIPES_V, 'VOINHA EDNA', 'cozinhar', 'bolo', 'voinha');
      else if (i === 1) { add({ carinho: 38 }); burst('heart', 6, place.lx, 70); await say(pick(['A Voinha deu um abraço bem apertado e um beijo estalado!', 'No colo da Voinha tem cheirinho de bolo e muito cafuné.', 'A Voinha cantou uma musiquinha e fez cosquinhas na barriguinha.', 'Voinha: "Minha netinha linda! Quer um beijo de açúcar?"']), { who: 'VOINHA EDNA' }); }
      else if (i === 2) { place.hop = true; sfx('good'); await say(pick(['O Voinho Wandinho fez cavalinho nas costas e a Lilívia riu até a barriga doer!', 'Upa, upa, cavalinho! O Wandinho trotou pela cozinha com a Lilívia nas costas.']), { who: 'VOINHO WANDINHO' }); place.hop = false; add({ diversao: 24, carinho: 14 }); grant('wandinho'); }
      else if (i === 3) { await say('O Voinho Wandinho pegou a vara de pescar e o chapéu: "Bora pro pesqueiro, Lilívia? Hoje o tucunaré não me escapa!"', { who: 'VOINHO WANDINHO' }); await visitInside('lago'); await say('De volta à cozinha! A Voinha já está com a frigideira pronta pra o que der.', { who: 'VOINHA EDNA' }); }
      else break;
    }
  },
  async bisavo() {
    place.actors = [actor('bisavo', 50)];
    await say('Ai, que alegria! A minha bisneta mais linda chegou! Olha o Biso ali no quadro, sorrindo pra você.', { who: 'BISA' });
    for (; ;) {
      const i = await choose(['Panelinhas', 'Pular na sala', 'Rezar com a Bisa', 'Quadro do Biso', 'Colo da Bisa', 'Lanchinho', 'Ir embora'], { cols: 2 });
      if (i === 0) {
        place.pans = true; await say('A Bisa abriu o armário e deu duas panelas e uma colher de pau. Bum, tchaca, bum!', { who: 'BISA' });
        const hits = await timing({ theme: 'danca', rounds: 5, title: 'BATUCANDO NAS PANELAS' }); place.pans = false;
        add({ diversao: 14 + hits * 5, carinho: 8, sono: -3 }); grant('panelas'); burst('star', 4, place.lx, 70);
        await say(hits >= 4 ? 'Que batuqueira! A Bisa quase dançou junto.' : 'Barulho, risada e uma panela rolando pela sala!', { who: 'BISA' });
      } else if (i === 1) {
        place.hop = true; for (let k = 0; k < 6; k++) { tone(300 + k * 40, 0.12, 'triangle', 0.05); await wait(260); } place.hop = false;
        add({ diversao: 22, sono: -6, carinho: 6 }); grant('pulo');
        await say('Pula, pula, pula! A Lilívia pulou na sala toda, e a Bisa só pediu: "Cuidado com a cabecinha!"', { who: 'BISA' });
      } else if (i === 2) await rezar();
      else if (i === 3) {
        await say('No quadro, o Biso sorri de óculos e suéter azul. A Lilívia deu um beijinho no vidro.');
        await say('A Bisa suspirou: "O seu Biso era trabalhador e adorava ver a família reunida. O coração dele está sempre aqui."', { who: 'BISA' });
        await say('O Biso trabalhou muitos anos no Bar do Zé Soldado, aqui do lado. Que tal visitar?', { who: 'BISA' });
        add({ carinho: 24 }); grant('biso'); burst('heart', 5, place.lx, 60);
      } else if (i === 4) { add({ carinho: 42, sono: 4 }); burst('heart', 6, place.lx, 70); grant('bisa'); await say('A Bisa abraçou a Lilívia e cantou uma musiquinha bem baixinho.', { who: 'BISA' }); }
      else if (i === 5) { add({ fome: 26, diversao: 6 }); sfx('eat'); await say('A Bisa trouxe pãozinho quentinho, um suquinho e uma frutinha picada.', { who: 'BISA' }); }
      else break;
    }
  },
  async bar() {
    place.actors = [actor('edilene', 30), actor('magal', 138)]; place.lx = 82;
    await say('Seja bem-vinda ao Bar do Zé Soldado, Lilívia! Aqui o seu Biso trabalhava, sabia? Hoje a Tia Edilene toca o balcão.', { who: 'TIA EDILENE' });
    for (; ;) {
      const i = await choose(['Suquinho', 'Magal', 'Ajudar a servir', 'História do Zé', 'Comer coxinha', 'Ir embora'], { cols: 2 });
      if (i === 0) { sfx('eat'); add({ fome: 8, diversao: 8, higiene: -3 }); await say('A Tia Edilene serviu um suquinho gelado, com canudinho colorido.', { who: 'TIA EDILENE' }); }
      else if (i === 1) { add({ diversao: 24, carinho: 12 }); burst('heart', 4, place.lx, 70); grant('magal'); await say('Magal ergueu a cervejinha com canudinho, deu uma gargalhada e olhou pro céu: "A chuva!" Era a frase que o Biso sempre dizia.', { who: 'MAGAL' }); }
      else if (i === 2) {
        const hits = await timing({ theme: 'danca', rounds: 4, title: 'SERVINDO NO BALCÃO' });
        add({ diversao: 10 + hits * 4, carinho: 8, sono: -4 }); await say(hits >= 3 ? 'Nenhum copo caiu! A Tia Edilene ficou orgulhosa da ajudante.' : 'Alguns copos balançaram, mas ninguém se molhou.', { who: 'TIA EDILENE' }); await rewardStars('bar', 1 + hits);
      } else if (i === 3) { add({ carinho: 18, diversao: 6 }); await say('O Zé Soldado era um homem de bom coração que ajudava todo mundo do bairro. O Biso trabalhava aqui e fazia todos rirem.', { who: 'TIA EDILENE' }); await say('A Tia Edilene mostrou o quadro na parede. "Esse lugar guarda muitas lembranças da nossa família."', { who: 'TIA EDILENE' }); grant('zesoldado'); }
      else if (i === 4) { sfx('eat'); add({ fome: 24, diversao: 6, higiene: -3 }); await say('Uma coxinha quentinha, bem crocante! A Lilívia comeu devagarzinho, soprando antes.', { who: 'TIA EDILENE' }); }
      else break;
    }
  },
  async edilene() {
    place.actors = [actor('miguel', 50), actor('rafa', 112)];
    await say('Brrum! O Miguel e a Rafa estão fazendo as coxinhas do dia, as melhores da cidade!', { who: 'MIGUEL' });
    for (; ;) {
      const i = await choose(['Ganhar coxinha', 'Ajudar a enrolar', 'Passeio de moto', 'Ir embora'], { cols: 2 });
      if (i === 0) { sfx('eat'); add({ fome: 26, diversao: 6, higiene: -3 }); grant('miguel'); await say('O Miguel entregou a primeira coxinha. "Pra você, Lilívia, sempre!"', { who: 'MIGUEL' }); }
      else if (i === 1) {
        const hits = await timing({ theme: 'bolo', title: 'ENROLANDO COXINHAS', ings: ['flour', 'milk', 'egg', 'cookie'] });
        add({ diversao: 12 + hits * 4, carinho: 8, fome: 6 }); grant('cozinha'); await say(hits >= 3 ? 'Coxinhas perfeitinhas! A Rafa tirou foto da bandeja.' : 'Umas ficaram meio tortinhas, mas essas viram a merenda da casa.', { who: 'RAFA' }); await rewardStars('edilene', 1 + hits);
      } else if (i === 2) { place.hop = true; sfx('good'); await say('Capacete bem apertado! A Lilívia deu uma voltinha de moto pela rua, bem devagar, com o Miguel no guidão.', { who: 'MIGUEL' }); place.hop = false; add({ diversao: 22, carinho: 8 }); }
      else break;
    }
  },
  async jhow() {
    const pedro = ageM() >= PEER_MODEL.pedro.from;
    place.actors = [actor('jhow', 28), actor('marina', 66), Object.assign(actor('perola', 102), { peer: true })].concat(pedro ? [Object.assign(actor('pedro', 140), { peer: true })] : []); place.lx = 205;
    await say('Bençabençoe, Migles!', { who: 'PADRINHO JHOW' });
    await say(pedro ? 'Chegou a nossa afilhada! O Pedrinho, o bebê da casa, está no tapete com a Pérola.' : pick(['Chegou a nossa afilhada! Padrinho Jhow e Madrinha Marina estavam com saudade.', 'Que alegria! Entra, Lilívia. A Pérola já separou os brinquedos pra você.']), { who: 'MADRINHA MARINA' });
    for (; ;) {
      const menu = ['Colo da Madrinha', 'Padrinho Jhow', 'Brincar com Pérola'].concat(pedro ? ['Ver o Pedrinho'] : []).concat(['Ir embora']);
      const k0 = await choose(menu, { cols: 2 }), k = k0 === menu.length - 1 ? 9 : k0;
      if (k === 0) { add({ carinho: 34, diversao: 6 }); burst('heart', 6, place.lx, 70); grant('madrinha'); await say(pick(['A Madrinha Marina deu um abraço apertado: "Você é o presente mais lindo que a gente ganhou."', 'A Madrinha fez cafuné e cantou baixinho até a Lilívia sorrir.']), { who: 'MADRINHA MARINA' }); }
      else if (k === 1) { place.hop = true; sfx('good'); await say(pick(['O Padrinho Jhow fez careta e a Lilívia gargalhou! "Bençabençoe, Migles!", disse ele.', 'O Padrinho Jhow levantou a Lilívia bem alto: "Voa, afilhada!" A Madrinha riu de longe.']), { who: 'PADRINHO JHOW' }); place.hop = false; add({ diversao: 22, carinho: 14 }); }
      else if (k === 2) { add({ diversao: 26, carinho: 10, sono: -4 }); burst('star', 4, place.lx, 70); grant('amigos'); await say(pick(['A Pérola trouxe o ursinho e a bolinha. Os dois ficaram trocando brinquedos no tapete!', 'A Pérola mostrou o brinquedo favorito dela e a Lilívia bateu palminhas. Divertido!']), { who: 'PÉROLA' }); }
      else if (k === 3) { add({ carinho: 24, diversao: 10 }); burst('heart', 5, place.lx, 70); grant('amigos'); await say(pick(['A Lilívia olhou o Pedrinho com olhões curiosos e deu a mãozinha pra ele agarrar.', 'O Pedrinho sorriu pra Lilívia, e a Pérola contou: "É o meu irmãozinho!"']), { who: 'MADRINHA MARINA' }); }
      else break;
    }
  },
  async thamirez() {
    place.actors = [actor('thamirez', 50), actor('bruno', 112)];
    await say(pick(['Lilívia, vem fazer doces com a titia! O Tio Bruno é o provador oficial.', 'Chegou a minha confeiteirinha! O forno já está quentinho, vem!']), { who: 'TITIA THAMIREZ' });
    for (; ;) {
      const k = await choose(['Fazer doces', 'Tio Bruno', 'Colo da Titia', 'Ir embora'], { cols: 2 });
      if (k === 0) {
        const recent = S.sweets.filter(t => Date.now() - t < 3 * 3600000).length;
        if (recent >= 3) { add({ fome: 14, carinho: 12 }); await say('Hoje já teve bastante docinho! Vamos guardar esses pra depois e comer uma fruta.', { who: 'TITIA THAMIREZ' }); }
        else { S.sweets.push(Date.now()); await cookMenu(RECIPES_T, 'TITIA THAMIREZ', 'fazer', 'titia', 'titia', { diversao: 10 }); }
      } else if (k === 1) { place.hop = true; sfx('good'); await say(pick(['O Tio Bruno levantou a Lilívia no ar: "Voa, Lilívia, voa!"', 'O Tio Bruno fez aviãozinho pela sala toda. Nhééém!']), { who: 'TIO BRUNO' }); place.hop = false; add({ diversao: 22, carinho: 14 }); grant('bruno'); }
      else if (k === 2) { add({ carinho: 34 }); burst('heart', 5, place.lx, 70); await say('A Titia Thamirez fez cafuné e sussurrou: "Você é a minha docinha favorita."', { who: 'TITIA THAMIREZ' }); }
      else break;
    }
  },
  async nany() {
    place.actors = [actor('nany', 50), actor('maciel', 112)];
    await say(pick(['Chegou a minha açaizeira favorita! Vamos montar o açaí? O Tio Maciel cuida das frutas.', 'Lilívia! O açaí está geladinho esperando você!']), { who: 'TIA NANY' });
    for (; ;) {
      const k = await choose(['Fazer açaí', 'Tio Maciel', 'Colo da Tia Nany', 'Ir embora'], { cols: 2 });
      if (k === 0) await cookMenu(RECIPES_N, 'TIA NANY', 'montar', 'acai', 'nany', { higiene: -8, fome: 14 });
      else if (k === 1) { add({ diversao: 22, carinho: 10 }); await say(pick(['O Tio Maciel inventou uma corrida de colher com uma uva em cima. Ninguém derrubou... quase!', 'O Tio Maciel fez careta de fruta: banana-orelha, uva-olho. A Lilívia gargalhou!']), { who: 'TIO MACIEL' }); grant('maciel'); }
      else if (k === 2) { add({ carinho: 34 }); burst('heart', 5, place.lx, 70); await say('A Tia Nany deu um abraço de açaí: bem gostoso e meio grudento.', { who: 'TIA NANY' }); }
      else break;
    }
  },
  async nana() {
    place.actors = [actor('nana', 28), actor('silas', 70), actor('aninha', 112), actor('malu', 148)]; place.lx = 205;
    place.lx = 205;
    await say('Dindinha Naná chegou! A Aninha e a Malu estavam esperando a Lilívia pra brincar!', { who: 'MADRINHA NANÁ' });
    for (; ;) {
      const k = await choose(['Pega-pega', 'Casinha de boneca', 'Desenhar', 'Festa do chá', 'Colo da Dinda', 'Ir embora'], { cols: 2 });
      if (k === 0) { place.hop = true; sfx('good'); await say('A Aninha, a Malu e a Lilívia correram pela sala! O Tio Silas fingiu que não conseguia pegar ninguém.', { who: 'TIO SILAS' }); place.hop = false; add({ diversao: 28, sono: -6, carinho: 8 }); grant('primas'); }
      else if (k === 1) { add({ diversao: 24, carinho: 12 }); grant('primas'); await say('A Malu era a mamãe, a Aninha era a vovó e a Lilívia era a médica da boneca. Que família!', { who: 'MALU' }); }
      else if (k === 2) { add({ diversao: 22, carinho: 10 }); grant('primas'); await say('Desenharam um sol, uma casa, três meninas e a Dinda de coroa. Pregaram na geladeira!', { who: 'ANINHA' }); }
      else if (k === 3) { add({ diversao: 20, fome: 8, carinho: 10 }); grant('primas'); await say('Chazinho de mentirinha, biscoitinhos de verdade e muitos "obrigada, minha querida!"', { who: 'MADRINHA NANÁ' }); }
      else if (k === 4) { add({ carinho: 34, diversao: 10 }); burst('heart', 6, place.lx, 70); grant('madrinha'); await say('A madrinha deu um abraço e fez cafuné nos cachinhos da Lilívia.', { who: 'MADRINHA NANÁ' }); await rewardStars('nana', 3); }
      else break;
    }
    place.lx = 190;
  },
  async lago() {
    place.actors = [actor('wandinho', 100)]; place.lx = 190;
    await say(pick(['Esse é o meu pesqueiro favorito, Lilívia! Água calminha, passarinho cantando e peixe pra dar e vender.', 'Shhh, fala baixinho... Os peixes têm ouvidos de elefante!']), { who: 'VOINHO WANDINHO' });
    for (; ;) {
      const i = await choose(['Pescar!', 'Alimentar patinhos', 'Lanchinho', 'Ir embora'], { cols: 2 });
      if (i === 0) {
        await say('O Wandinho amarrou a isca, jogou a linha e entregou a varinha: "Quando a boia afundar, puxa!"', { who: 'VOINHO WANDINHO' });
        const got = await pescaria(), real = got.filter(f => !f.boot);
        add({ diversao: 14 + real.length * 4, carinho: 12, sono: -3, fome: -2 }); grant('pesca'); burst('star', 4, place.lx, 70);
        if (real.length) { const cnt = {}; real.forEach(f => { cnt[f.n] = (cnt[f.n] || 0) + 1; }); await say('Pescaria do dia: ' + Object.keys(cnt).map(n => cnt[n] + 'x ' + n.replace(/^(um|uma) /, '').replace('!', '')).join(', ') + '.'); }
        await say(real.some(f => f.id === 'tucunare') ? 'Um tucunaré de verdade! O Wandinho tirou foto e mostrou pra família toda, orgulhoso demais.' : real.length >= 3 ? 'Que pescaria boa! O Wandinho disse que a Lilívia puxou a ele.' : real.length ? 'Pegou algum peixinho! Soltaram de volta pra crescer mais.' : 'Nenhum peixe hoje, mas a paisagem e o lanchinho valeram a pena.', { who: 'VOINHO WANDINHO' });
        await rewardStars('pesca', 1 + real.length);
      } else if (i === 1) { add({ diversao: 18, carinho: 8 }); burst('heart', 3, place.lx, 70); await say('Quá, quá! A mamãe pata e os patinhos vieram comer o pãozinho da mão da Lilívia.', { who: 'VOINHO WANDINHO' }); }
      else if (i === 2) { sfx('eat'); add({ fome: 22, diversao: 6 }); await say('Pão com queijo, suquinho e uma fruta, comidos na beira do lago.', { who: 'VOINHO WANDINHO' }); }
      else break;
    }
  },
  async tia_te() {
    place.actors = [actor('tia_te', 50), actor('fabio', 112)];
    await say('Oi, Lilívia! A Tia Tê está de uniforme da Grifinória hoje! Quer ouvir uma história? Tenho 100 pra escolher!', { who: 'TIA TÊ' });
    for (; ;) {
      const i = await choose(['Escolher história', 'Surpresa!', 'Tio Fábio', 'Ir embora'], { cols: 2 });
      if (i === 0) await escolherHistoria();
      else if (i === 1) { const set = pick(STORY_SETS); await contarHistoria(pick(set.list)); }
      else if (i === 2) { add({ diversao: 16, carinho: 12 }); burst('heart', 3, place.lx, 70); await say(pick(['O Tio Fábio fez voz de personagem e a Lilívia riu de bater palminhas.', 'O Tio Fábio levantou os braços com a camisa do tricolor: "Vai São Paulo!" A Lilívia repetiu: "Vai Paulo!"']), { who: 'TIO FÁBIO' }); grant('fabio'); }
      else break;
    }
  },
  async piscina() {
    place.actors = [actor('debora', 60)];
    await say('Bem-vinda à aula de natação, Lilívia! Aqui é a professora Débora. Vamos bater as perninhas?', { who: 'PROFESSORA DÉBORA' });
    for (; ;) {
      const i = await choose(['Nadar!', 'Ir embora'], { cols: 2 });
      if (i === 0) {
        place.hideLili = true;
        const hits = await timing({ theme: 'natacao', rounds: 5, title: 'AULA DE NATAÇÃO' });
        place.hideLili = false;
        add({ diversao: 14 + hits * 4, higiene: 20, sono: -8, carinho: 6 }); grant('natacao'); sfx('splash');
        await lessonDone('natacao', ['Bolhinhas', 'Com boia', 'Pernadas', 'Crawl', 'Mergulho', 'Nadadora'], hits >= 4 ? 'Que braçadas lindas! A professora Débora aplaudiu.' : 'Splash, splash! Muita água espirrando e muita risada!');
        await rewardStars('natacao', 1 + hits);
      } else break;
    }
  },
  async musica() {
    place.actors = [actor('grazy', 60)];
    await say('Que bom te ver! Eu sou a professora Grazy. Hoje vamos fazer música juntas!', { who: 'PROFESSORA GRAZY' });
    for (; ;) {
      const i = await choose(['Piano', 'Violão', 'Tambor', 'Flauta', 'Cantar', 'Ir embora'], { cols: 2, prompt: 'Qual instrumento?' });
      if (i >= 0 && i <= 3) {
        const nm = ['PIANO', 'VIOLÃO', 'TAMBOR', 'FLAUTA'][i];
        const hits = await timing({ theme: 'danca', rounds: 5, title: 'AULA DE ' + nm });
        add({ diversao: 14 + hits * 4, carinho: 8, sono: -4 }); grant('musica');
        await lessonDone('musica', ['Primeiros sons', 'Ritmo', 'Melodia', 'Pequena artista', 'Musicista'], hits >= 4 ? 'Que ritmo! A professora Grazy bateu palmas.' : 'Uns sons desafinados, mas muito carinho!');
        await rewardStars('musica', 1 + hits);
      } else if (i === 4) { await say('A professora Grazy tocou e a Lilívia cantou "lálálá" bem alto!', { who: 'PROFESSORA GRAZY' }); await playMelody(MELODIA.slice(0, 16), 0.26); add({ diversao: 18, carinho: 12 }); grant('musica'); burst('star', 5, place.lx, 70); }
      else break;
    }
  },
  async ingles() {
    place.actors = [actor('luh', 60)];
    await say('Hello, Lilívia! I am Teacher Luh. Hoje vamos aprender palavrinhas em inglês. Ready?', { who: 'TEACHER LUH' });
    for (; ;) {
      const i = await choose(['Começar aula', 'Cantar "Hello"', 'Ir embora'], { cols: 2 });
      if (i === 0) {
        const hits = await quizIngles(); add({ diversao: 10 + hits * 4, carinho: 6, sono: -4 }); grant('ingles');
        await lessonDone('ingles', ['Hello!', 'Primeiras palavras', 'Vocabulário', 'Conversinha', 'Bilíngue'], hits >= 4 ? 'Excellent! Teacher Luh deu um adesivo de estrela.' : 'Good try! Tem sempre a próxima aula.');
        await rewardStars('ingles', 1 + hits);
      } else if (i === 1) { await say('Hello, hello, hello! How are you? I am fine, thank you!', { who: 'TEACHER LUH' }); add({ diversao: 14, carinho: 8 }); grant('ingles'); burst('note', 4, place.lx, 70); }
      else break;
    }
  },
  async parque() {
    const st = curStage(), tier = st < 2 ? 0 : st < 4 ? 1 : 2, am = ageM();
    const ids = ['perola', 'livia', 'benicio', 'henry', 'pedro'].filter(id => am >= PEER_MODEL[id].from);
    const XS = { 1: [90], 2: [60, 120], 3: [34, 84, 134], 4: [26, 64, 102, 140], 5: [20, 50, 80, 110, 138] }[ids.length];
    place.actors = ids.map((id, k) => Object.assign(actor(id, XS[k]), { peer: true }));
    const NM = { perola: 'Pérola', livia: 'Lívia', benicio: 'Benício', henry: 'Henry', pedro: 'Pedro' };
    const nomes = ids.map(i => NM[i]), lista = nomes.length > 1 ? nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1] : nomes[0];
    const quem = () => pick(ids.map(i => NM[i].toUpperCase()));
    const solo = ids.length === 1;
    await say(solo ? 'No parque só está a Pérola, que já tem um aninho e anda sozinha. Os outros bebês da turma ainda vão chegar.' : tier === 0 ? (st === 0 ? 'Os bebês da turma estão no tapetinho: ' + lista + '. A Pérola é a mais velha e já anda!' : 'A turma toda está engatinhando e andando no tapetinho: ' + lista + '. Todo mundo cresce junto!') : tier === 1 ? 'Lilívia chegou! ' + lista + ' chamaram: "Vamos brincar!"' : lista + ' estavam no banco, esperando a Lilívia. Os amigos cresceram juntos!', { who: quem() });
    for (; ;) {
      const menu = [['Tapetinho', 'Bolinha', 'Cantiga', 'Ir embora'], ['Balanço', 'Escorregador', 'Casinha', 'Pega-pega', 'Ir embora'], ['Bola', 'Patins', 'Conversar no banco', 'Pega-pega', 'Ir embora']][tier];
      const i = await choose(menu, { cols: 2 });
      if (i < 0 || i === menu.length - 1) break;
      const T0 = [
        [st === 0 ? 'Os bebês deitaram no tapete macio. Chocalho de mão em mão, pezinhos no ar e muita gargalhada!' : 'Os pequenos engatinharam no tapete macio. Quem chega primeiro no ursinho? Todo mundo, ao mesmo tempo!', 'A bolinha rolou de mãozinha em mãozinha. "Bá!", disse a Lilívia. A Pérola, que já anda, buscou a bola de volta.', 'A mamãe da Pérola cantou uma cantiga e os bebês balançaram a cabecinha no ritmo.'],
        ['Empurraram o balanço bem devagarinho. Wiiii!', 'Lilívia desceu no escorregador de bumbum, rindo muito! De novo, de novo!', 'Todo mundo arrumou a casinha e tomou chazinho de mentirinha.', 'Correram até ficar sem fôlego! Quem pegou quem? Ninguém sabe, todo mundo ganhou.'],
        ['O Benício chutou a bola lá longe e todo mundo correu atrás, gritando "gol!".', 'Todos de patins, de mãos dadas, deslizaram pela pista. A Lívia só caiu duas vezes!', 'Sentaram no banco e conversaram sobre desenhos, escola e o que vão ser quando crescerem.', 'Pega-pega sem fim, até o sol ficar laranja. Quem foi o último pego? O Henry, como sempre.']
      ][tier];
      await say(T0[i], { who: quem() });
      if ((tier === 1 && i === 3) || (tier === 2 && i === 3)) { place.hop = true; await wait(900); place.hop = false; }
      add({ diversao: 26, carinho: 10, sono: -6, higiene: -6 }); burst('heart', 5, place.lx, 70); grant('amigos');
    }
  },
  async distrib() {
    place.actors = [actor('edson', 27), actor('edicao', 67), actor('guilherme', 107), actor('nathalia', 147)];
    place.lx = 207;
    await say('Ho-ho-hô! Quem chegou na distribuidora? A sobrinha-neta mais linda do mundo! Bem-vinda, Lilívia!', { who: 'TIO EDSON' });
    for (; ;) {
      const i = await choose(['Empilhar caixas', 'Piadas do Edson', 'Força do Guilherme', 'Água de coco', 'Nathalia e Edinho', 'Ir embora'], { cols: 2 });
      if (i === 0) {
        const hits = await timing({ theme: 'danca', rounds: 5, title: 'EMPILHANDO CAIXAS' });
        add({ diversao: 12 + hits * 4, carinho: 8, sono: -5 }); grant('distrib'); await say(hits >= 4 ? 'Torre de caixas perfeita! O Edição fez continência.' : 'A torre balançou, mas o Guilherme segurou tudo com um dedo.', { who: 'EDIÇÃO' }); await rewardStars('distrib', 1 + hits);
      } else if (i === 1) { add({ diversao: 24, carinho: 8 }); grant('edson'); burst('star', 4, place.lx, 70); await say('O Tio Edson tirou um nariz vermelho do bolso e fez a Lilívia gargalhar até a barriguinha doer.', { who: 'TIO EDSON' }); }
      else if (i === 2) { place.hop = true; sfx('good'); await say('O Guilherme levantou três caixas de uma vez... e a Lilívia, de brinde! "Eu sou forte, olha!"', { who: 'GUILHERME' }); place.hop = false; add({ diversao: 24, carinho: 10 }); grant('primos'); }
      else if (i === 3) { sfx('eat'); add({ fome: 8, higiene: 0, diversao: 6 }); await say('Um coquinho geladinho com canudo, só pra Lilívia. Glub glub!', { who: 'TIO EDSON' }); }
      else if (i === 4) {
        await say('O Edinho e a Nathalia estão esperando a Antonela! A barriga da Nathalia já está bem redondinha.', { who: 'EDINHO' });
        add({ carinho: 26, diversao: 10 }); burst('heart', 6, place.lx, 70); grant('antonela'); sfx('heart');
        await say('A Lilívia encostou a mãozinha na barriga e deu um beijinho. A Nathalia riu: "Ela chutou! A Antonela já ama a prima!"', { who: 'NATHALIA' });
      }
      else break;
    }
    place.lx = 190;
  },
  async hospital() {
    place.actors = [actor('lele', 50), actor('leone', 112)];
    await say('Lilívia! A Lelê estava com saudade! Quer brincar de médica comigo? O Leone também veio ajudar.', { who: 'LELÊ' });
    for (; ;) {
      const i = await choose(['Brincar de médica', 'Cuidar do ursinho', 'Ganhar adesivo', 'Falar com Leone', 'Ir embora'], { cols: 2 });
      if (i === 0) {
        const hits = await timing({ theme: 'danca', rounds: 4, title: 'CONSULTA DO URSINHO' });
        add({ diversao: 14 + hits * 4, carinho: 12 }); grant('lele'); burst('heart', 4, place.lx, 70);
        await say(hits >= 3 ? 'Estetoscópio, termômetro e curativo: o ursinho ficou ótimo! A Lelê chamou a Lilívia de doutora.' : 'O ursinho fez manha, mas no fim ficou curadinho.', { who: 'LELÊ' }); await rewardStars('hospital', 1 + hits);
      } else if (i === 1) { add({ carinho: 18, diversao: 12 }); grant('lele'); await say('A Lilívia fez cafuné no ursinho e cobriu com uma mantinha. "Pronto, dodói passou."', { who: 'LELÊ' }); }
      else if (i === 2) { add({ diversao: 14, carinho: 8 }); await say('A Lelê colou um adesivo de estrelinha na camiseta da Lilívia.', { who: 'LELÊ' }); }
      else if (i === 3) { add({ carinho: 10, diversao: 6 }); await say('O Leone ensinou: "Lavar as mãos é o superpoder mais importante!" E mostrou como esfregar com espuma.', { who: 'LEONE' }); }
      else break;
    }
  }
};
var c; // evita erro de variável solta

// ---------- minijogo de timing ----------
let mini = null;
function markerPos(now) { const x = ((now - mini.t0) * mini.speed) % 2; return x < 1 ? x : 2 - x; }
async function timing({ theme, rounds = 4, title, ings }) {
  if (ings) rounds = ings.length;
  const st = curStage();
  const zw = [0.24, 0.22, 0.2, 0.17, 0.14, 0.12][st];
  mini = { theme, title, ings, rounds, round: 0, hits: 0, zone: 0.5, zw, speed: 0.0008 + st * 0.00012, t0: performance.now(), res: null, done: false, color: theme === 'unhas' ? NAILS[S._nailPick] : null };
  overlay = drawMini;
  for (let r = 0; r < rounds; r++) {
    mini.round = r; mini.res = null; mini.zone = 0.22 + Math.random() * 0.56; mini.t0 = performance.now();
    await nextPress();
    const hit = Math.abs(markerPos(performance.now()) - mini.zone) <= zw;
    mini.res = hit ? 'ok' : 'miss'; if (hit) mini.hits++;
    sfx(hit ? 'good' : 'miss'); if (hit) burst('star', 3, 120, 60);
    await wait(650);
  }
  mini.done = true; const h = mini.hits; await wait(200); overlay = null; mini = null;
  return h;
}
function drawMini(c) {
  const m = mini; if (!m) return;
  const prog = m.hits, done = m.done;
  if (m.theme === 'bolo') {
    const ing = (m.ings || ['egg', 'flour', 'milk', 'choc'])[m.round % (m.ings ? m.ings.length : 4)];
    disc(c, 120, 92, 24, 9, '#e8e0d0'); R(c, 96, 78, 48, 14, '#e8e0d0'); disc(c, 120, 78, 24, 5, '#c8c0b0');
    disc(c, 120, 78, 21, 4, ['#f6e8c0', '#f6e0a0', '#f0d080', '#c89050'][Math.min(3, prog)]);
    if (!done && m.res === null) big(c, ing, 112, 24 + (Math.sin(T / 8) * 3), 2);
    if (m.res === 'ok') big(c, ing, 112, 52 + ((T % 20)), 2);
    if (done && prog >= 3) { R(c, 104, 56, 32, 10, '#e0a060'); R(c, 106, 48, 28, 10, '#f6a6c4'); R(c, 119, 42, 3, 6, '#e84a4a'); }
  }
  if (m.theme === 'natacao') {
    const x = 34 + (prog + (m.res === 'ok' ? 0.5 : 0)) * 34, y = 78 + Math.round(Math.sin(T / 9) * 1.5);
    c.save(); c.translate(x, y + 6); c.scale(2, 2);
    const sw = (T >> 3) & 1; R(c, -14, -5 + sw * 3, 4, 8, P.skin); R(c, 11, -5 + (1 - sw) * 3, 4, 8, P.skin);
    drawHead(c, 0, -17, { w: 16, h: 17, style: 'pig', pw: 4, ph: 6, mood: 'happy', bow: S.bow, t: T });
    c.restore();
    R(c, 0, y + 8, 240, 30, 'rgba(58,168,216,.65)');
    R(c, 214, 70, 3, 40, '#fff'); R(c, 214, 70, 12, 6, '#e84a4a');
  }
  if (m.theme === 'danca') {
    for (let i = 0; i < 5; i++) { const yy = 14 + ((T * 0.8 + i * 22) % 70), xx = 40 + i * 36; c.drawImage(ICON.note, xx, Math.round(yy), 12, 12); }
  }
  if (m.theme === 'unhas') {
    R(c, 0, 0, 240, 112, '#fbe3ee');
    R(c, 70, 52, 100, 62, P.skin); R(c, 70, 52, 100, 4, P.skinSh);
    const lens = [26, 34, 38, 34, 26], xs = [76, 98, 120, 142, 164];
    for (let i = 0; i < 5; i++) {
      const hgt = lens[i]; R(c, xs[i] - 2, 52 - hgt, 16, hgt + 2, P.skin); R(c, xs[i] - 2, 52 - hgt, 16, 2, P.skinSh);
      const painted = i < prog || done; R(c, xs[i], 52 - hgt + 2, 12, 9, painted ? m.color : '#f8d8c8'); if (painted) R(c, xs[i] + 2, 52 - hgt + 3, 3, 2, 'rgba(255,255,255,.6)');
    }
    if (!done && m.round < 5) { const i = m.round; big(c, 'polish', xs[i] - 2, 52 - lens[i] - 20 + Math.round(Math.sin(T / 6) * 2), 2); }
  }
  // barra de timing
  box(c, 0, 112, W, 48, { fill: '#f0f0f8' });
  Font.draw(c, m.title, (W - Font.width(m.title)) >> 1, 118, '#303040');
  R(c, 20, 134, 200, 12, '#383848'); R(c, 21, 135, 198, 10, '#dcdce6');
  const zx = 21 + (m.zone - m.zw) * 198, zwid = Math.round(m.zw * 2 * 198);
  R(c, Math.round(zx), 135, zwid, 10, m.res === 'miss' ? '#e8a0a0' : '#7ad06a');
  const mp = m.res !== null || m.done ? (m._last || 0) : markerPos(performance.now());
  if (m.res === null && !m.done) m._last = mp;
  const mx = Math.round(21 + (m.res === null ? mp : m._last) * 198);
  R(c, mx - 1, 131, 3, 18, '#e84a4a'); R(c, mx - 2, 131, 5, 2, '#e84a4a');
  for (let i = 0; i < m.rounds; i++) { c.drawImage(ICON.star, 20 + i * 11, 148, 8, 8); if (i >= m.hits + (m.round - m.hits) && i > m.round) { R(c, 20 + i * 11, 148, 8, 8, 'rgba(240,240,248,.75)'); } }
  const hint = m.res === 'ok' ? 'Muito bem!' : m.res === 'miss' ? 'Quase! Tente de novo!' : 'Aperte A no verde!';
  Font.draw(c, hint, 220 - Font.width(hint), 150, m.res === 'ok' ? '#2a8a3a' : '#6a6a88');
}

// ---------- ações de cuidado ----------
const TXT = {
  bottle: ['Glu glu glu... Lilívia mamou toda a mamadeira!', 'Que mamada gostosa! Barriguinha quentinha.'],
  apple: ['Crec, crec! Lilívia comeu a maçã.', 'Maçãzinha fresquinha! Lilívia fez uma carinha de feliz.'],
  grapes: ['Uvinhas doces! Lilívia comeu uma por uma.', 'Nham! As uvinhas sumiram do pratinho.'],
  acai: ['Açaí geladinho! Lilívia fez uma carinha de espanto de tão gostoso.', 'Hummm, açaí! A Tia Nany ia adorar ver isso.'],
  sweet: ['Nham, nham! Docinho é a coisa favorita dela.', 'Que docinho! Lilívia está com as bochechas sujinhas.']
};
async function comer(k) {
  const st = curStage(), n = S.needs;
  if (st === 0 && k !== 'bottle') { await say('Lilívia ainda é bebezinha: por enquanto, só mamadeira!'); return; }
  if (k === 'grapes' && st < 2) { await say('As uvinhas precisam ser cortadinhas e ela ainda é pequena. Vamos esperar crescer!'); return; }
  if (k === 'sweet' && st < 2) { await say('Docinho só quando ela estiver maiorzinha, tá?'); return; }
  if (n.fome >= 97) { await say('Lilívia está de barriguinha cheia, não quer comer agora.'); return; }
  if (k === 'sweet') {
    S.sweets = S.sweets.filter(t => Date.now() - t < 3 * 3600000);
    if (S.sweets.length >= 3) { await say('Chega de docinho por enquanto! Que tal uma fruta?'); return; }
    S.sweets.push(Date.now());
  }
  const eff = { bottle: { fome: 32, carinho: 8 }, apple: { fome: 22, higiene: -2 }, grapes: { fome: 18, diversao: 4, higiene: -3 }, acai: { fome: 28, diversao: 12, higiene: -9 }, sweet: { fome: 6, diversao: 24, carinho: 4, higiene: -5 } }[k];
  A = { pose: 'front', prop: k, eating: true }; sfx('eat');
  await wait(450); sfx('eat'); await wait(450); sfx('eat'); await wait(500);
  add(eff); A = { pose: 'idle', hop: true }; burst('heart', 3, liliRect.x + 22, liliRect.y + 8); sfx('heart');
  await wait(600); A = {};
  if (k === 'bottle') grant('mamadeira'); if (k === 'apple' || k === 'grapes') grant('fruta'); if (k === 'sweet') grant('doce'); if (k === 'acai') grant('acai');
  await say(pick(TXT[k]) + (k === 'bottle' && st >= 3 ? '\n(Ela já é grandinha, mas adora!)' : ''));
}
async function comerMenu() {
  const it = [['Mamadeira', 'bottle'], ['Maçã', 'apple'], ['Uvinhas', 'grapes'], ['Açaí', 'acai'], ['Docinho', 'sweet']];
  const i = await choose(it.map(x => x[0]), { cols: 2 });
  if (i >= 0) await comer(it[i][1]);
}
async function brincar(k) {
  const st = curStage();
  if (k === 'livro') {
    const b = pick(BOOKS); A = { pose: 'front', prop: 'book' };
    await say('Lilívia folheia o livro: "' + b.t + '"');
    for (const p of b.p) await say(p);
    A = {}; add({ diversao: 18, carinho: 8, sono: -2 }); grant('livro'); burst('heart', 4, 150, 70);
  } else if (k === 'danca') {
    if (st === 0) { await say('A bebê mexe os bracinhos no ritmo da musiquinha!'); }
    A = { pose: 'dance', hop: false };
    await say('Música! Lilívia começou a dançar!');
    const hits = await timing({ theme: 'danca', rounds: 5, title: 'DANCINHA' });
    A = { pose: 'dance', hop: true }; await wait(500); A = {};
    add({ diversao: 12 + hits * 5, carinho: 5, sono: -4 }); grant('danca'); burst('heart', 5, 150, 70);
    await say(hits >= 4 ? 'Que dancinha linda! Todo mundo bateu palmas!' : 'Lilívia rebolou, girou e riu muito!');
  } else if (k === 'tele') {
    A = { prop: 'tele', pose: 'up' }; sfx('good');
    await say('Lilívia brinca de Teletubbies! Oh-oh! Abraço em todo mundo!');
    A = {}; add({ diversao: 24, carinho: 8 }); grant('teletubbies'); burst('heart', 4, 150, 70);
  } else if (k === 'mm') {
    A = { prop: 'mm', pose: 'wave' }; sfx('good');
    await say('Lilívia faz a Minnie e o Mickey darem tchauzinho!');
    A = {}; add({ diversao: 24, carinho: 8 }); grant('mickey'); burst('heart', 4, 150, 70);
  } else if (k === 'violao') { await violao();
  } else if (k === 'radio') {
    A = { prop: 'radio', pose: 'dance' }; await say(pick(['O Papaleco ligou o radinho e uma musiquinha alegre encheu a sala.', 'Hora da música! A Lilívia balançou a cabecinha no ritmo.']));
    burst('note', 4, 150, 70); await playMelody(MELODIA.slice(0, 16), 0.24); A = {};
    add({ diversao: 20, carinho: 6 }); grant('danca'); burst('heart', 3, 150, 70);
    await say(st === 0 ? 'A bebê abriu um sorrisão e mexeu os pezinhos!' : 'Lilívia pediu bis: "De novo, de novo!"');
  } else if (k === 'bola') {
    A = { prop: 'bola', pose: 'up' }; sfx('good');
    await say(pick(['A bolinha pula, pula, pula! A Lilívia corre atrás, rindo.', 'Pof, pof, pof! Lilívia chutou a bola e ela quicou pela sala toda.']));
    A = {}; add({ diversao: 22, sono: -4, carinho: 4 }); burst('star', 4, 150, 70);
  } else if (k === 'blocos') {
    A = { prop: 'blocos', pose: 'front' };
    await say('Lilívia empilhou os blocos coloridos... um, dois, três, quatro... Uuuui, a torre caiu! Vamos de novo?');
    A = {}; add({ diversao: 20, carinho: 4 }); burst('star', 4, 150, 70);
  } else if (k === 'boneca') {
    A = { prop: 'boneca', pose: 'hug' }; sfx('heart');
    await say(pick(['Lilívia fez cafuné na boneca e deu mamadeira de mentirinha. Shhh, a neném está dormindo.', 'A bonequinha ganhou um laçarote igual ao da Lilívia! "Mamãe", disse ela, bem baixinho.']));
    A = {}; add({ diversao: 22, carinho: 14 }); burst('heart', 4, 150, 70);
  } else if (k === 'bolhas') {
    A = { prop: 'bolhas', pose: 'up' }; sfx('splash');
    await say('Bolinhas de sabão! Lilívia tenta pegar uma por uma.');
    A = {}; add({ diversao: 20, carinho: 4 }); burst('star', 4, 150, 70);
  }
}
async function brincarMenu() {
  const st = curStage();
  const it = [['Ler livro', 'livro'], ['Dançar', 'danca'], ['Papaleco violão', 'violao'], ['Ouvir música', 'radio'], st >= 1 ? ['Bola', 'bola'] : ['Bola', 'x'], st >= 1 ? ['Blocos', 'blocos'] : ['Blocos', 'x'], st >= 2 ? ['Boneca', 'boneca'] : ['Boneca', 'x'], st >= 1 ? ['Teletubbies', 'tele'] : ['Teletubbies', 'x'], st >= 1 ? ['Minnie e Mickey', 'mm'] : ['Minnie e Mickey', 'x'], ['Bolhas de sabão', 'bolhas']];
  const i = await choose(it.map(x => ({ t: x[0], off: x[1] === 'x' })), { cols: 2 });
  if (i >= 0) await brincar(it[i][1]);
}
// ----- violão do Papaleco -----
function lyric(txt, who = 'PAPALECO') { dlg = { lines: Font.wrap(txt, 216).slice(0, 3), n: 999, total: 0, who }; dlg.total = dlg.lines.join('\n').length; dlg.n = dlg.total; }
const SONGS = {
  estrelinha: { n: 'Estrelinha', parts: [
    ['Brilha, brilha, estrelinha...', [262, 262, 392, 392, 440, 440, 392, 0]], ['Quero ver você brilhar!', [349, 349, 330, 330, 294, 294, 262, 0]],
    ['Lá no alto, no céu azul...', [392, 392, 349, 349, 330, 330, 294, 0]], ['Brilha, brilha, estrelinha...', [262, 262, 392, 392, 440, 440, 392, 0]]] },
  lilivia: { n: 'Canção da Lilívia', parts: [
    ['Lilívia, Lilívia, minha pequena flor...', [262, 330, 392, 330, 262, 294, 330, 0]], ['Cresce devagarinho, cheia de amor...', [349, 330, 294, 330, 392, 349, 330, 0]],
    ['Papai e mamãe estão aqui...', [392, 440, 392, 349, 330, 294, 262, 0]], ['Dorme bem, meu bem, sonha com o céu.', [330, 294, 262, 294, 330, 392, 262, 0]]] }
};
async function violao() {
  const st = curStage();
  const j = await choose(['Estrelinha', 'Canção da Lilívia', 'Voltar'], { cols: 1, prompt: 'Qual música?' });
  if (j < 0 || j > 1) return;
  const song = SONGS[j === 0 ? 'estrelinha' : 'lilivia'];
  A = { prop: 'violao', nopanel: true, pose: st === 0 ? undefined : 'dance' };
  await say(pick(['O Papaleco pegou o violão, afinou as cordas e sorriu: "Essa é pra você, Lilívia."', 'Plim, plom, plim... O Papaleco sentou com o violão e começou a cantar bem baixinho.']), { who: 'PAPALECO' });
  for (const [txt, notes] of song.parts) { lyric(txt); burst('note', 2, 80, 60); await playMelody(notes, 0.3); }
  dlg = null; burst('heart', 6, 150, 70); sfx('heart');
  A = {}; add({ carinho: 34, diversao: 12, sono: 5 }); grant('violao'); grant('papaleco');
  await say(pick(['A Lilívia bateu palminhas e pediu mais: "Mais, mais!"', 'Lilívia ficou olhando o papai cantar, de olhinhos brilhando.', 'No final, o Papaleco ganhou um beijinho e um abraço apertado.']));
}

// ----- pescaria de verdade -----
let pesca = null;
const rodTip = { x: 86, y: 38 }, bobber = { x: 62, y: 80 };
function drawPesca(c) {
  const p = pesca; if (!p) return;
  const by = bobber.y + (p.state === 'bite' ? 3 + ((T >> 1) & 1) * 2 : Math.round(Math.sin(T / 10)));
  c.strokeStyle = 'rgba(250,250,250,.9)'; c.lineWidth = 1; c.beginPath(); c.moveTo(rodTip.x, rodTip.y); c.lineTo(bobber.x + 2, by); c.stroke();
  for (let i = 0; i < 12; i++) R(c, 100 - i * 1.4 + 0, 82 - i * 3.7, 3, 3, '#7a4a22');
  R(c, bobber.x, by, 5, 3, '#e84a4a'); R(c, bobber.x + 1, by - 2, 3, 2, '#ffffff');
  const rip = (T >> 3) % 4; disc(c, bobber.x + 2, by + 3, 6 + rip * 2, 2 + (rip >> 1), 'rgba(255,255,255,.35)');
  if (p.state === 'bite') { const fx0 = bobber.x + 2 + Math.sin(T / 5) * 4; disc(c, fx0, by + 14, p.fish.len * 0.7, p.fish.h * 0.7, 'rgba(30,60,100,.45)'); R(c, bobber.x + 3, by - 18, 3, 9, '#e84a4a'); R(c, bobber.x + 3, by - 7, 3, 3, '#e84a4a'); }
  if (p.state === 'caught') { const k = Math.min(1, (performance.now() - p.t0) / 500), yy = 80 - Math.sin(k * Math.PI) * 38; c.save(); c.translate(p.x0 + (150 - p.x0) * k, yy); c.scale(2, 2); drawFishBig(c, 0, 0, p.fish, -1, T); c.restore(); }
  box(c, 0, 112, W, 48, { fill: '#f0f0f8' });
  Font.draw(c, 'PESCARIA', (W - Font.width('PESCARIA')) >> 1, 117, '#303040');
  Font.wrap(p.msg, 216).slice(0, 2).forEach((l, i) => Font.draw(c, l, (W - Font.width(l)) >> 1, 130 + i * 11, p.state === 'caught' ? '#2a8a3a' : p.state === 'bite' ? '#c82a2a' : '#6a6a88'));
  for (let i = 0; i < p.rounds; i++) { const got = p.log[i]; c.drawImage(ICON.fish, 20 + i * 12, 148, 8, 8); if (got !== 1) R(c, 20 + i * 12, 148, 8, 8, got === 0 ? 'rgba(232,160,160,.8)' : 'rgba(240,240,248,.75)'); }
}
function sortFish() {
  const r = Math.random();
  return FISH_TYPES[r < 0.28 ? 0 : r < 0.52 ? 1 : r < 0.66 ? 3 : r < 0.78 ? 4 : r < 0.88 ? 5 : 2];
}
async function pescaria() {
  const rounds = 5, caught = [];
  pesca = { rounds, state: 'wait', msg: 'Segure firme... e espere o peixe beliscar!', fish: null, log: [], x0: bobber.x, t0: 0 };
  overlay = drawPesca;
  await wait(900);
  for (let r = 0; r < rounds; r++) {
    pesca.state = 'wait'; pesca.msg = 'Esperando o peixinho... Quando a boia afundar, aperte A!'; pesca.fish = sortFish();
    const early = await pressWithin(1500 + Math.random() * 2400);
    if (early) { pesca.state = 'early'; pesca.log[r] = 0; pesca.msg = 'Puxou cedo demais! O peixe se assustou.'; sfx('miss'); await wait(1400); continue; }
    pesca.state = 'bite'; pesca.msg = 'BELISCOU! Aperte A agora!'; sfx('splash');
    const got = await pressWithin(1150);
    if (got) {
      pesca.state = 'caught'; pesca.t0 = performance.now(); pesca.log[r] = 1; caught.push(pesca.fish);
      S.fish = S.fish || {}; S.fish[pesca.fish.id] = (S.fish[pesca.fish.id] || 0) + 1;
      pesca.msg = pesca.fish.boot ? 'Puxou ' + pesca.fish.n : 'Pegou ' + pesca.fish.n + '!';
      sfx(pesca.fish.boot ? 'miss' : 'good'); if (!pesca.fish.boot) burst('star', 3, 150, 60);
      if (pesca.fish.id === 'tucunare') grant('tucunare');
      await wait(1900);
    } else { pesca.state = 'late'; pesca.log[r] = 0; pesca.msg = 'Ih, o peixe escapou! Fica pra próxima.'; sfx('miss'); await wait(1300); }
  }
  overlay = null; pesca = null;
  return caught;
}
async function cuidar(k) {
  const st = curStage(), n = S.needs;
  if (k === 'banho') {
    if (n.higiene > 92) { await say('Lilívia já está cheirosinha, não precisa de banho agora!'); return; }
    await say(st < 2 ? 'Hora do banho! A água está morninha.' : 'Hora do banho de espuma!');
    A = { tub: true, pose: 'up' }; sfx('splash'); burst('bubble', 6, liliRect.x + 22, 60);
    await wait(1200); sfx('splash'); await wait(1200); A = { tub: true }; await wait(600); A = {};
    add({ higiene: 65, carinho: 6, diversao: 6 }); grant('banho'); burst('heart', 4, 150, 70);
    await say('Que banho gostoso! Lilívia está cheirosinha e limpinha.');
  } else if (k === 'fralda') {
    if (ageM() >= 36) {
      A = { pose: 'front' }; sfx('ok'); await wait(1100); A = {};
      add({ higiene: 28, carinho: 4 }); await say('Roupinha trocada! Lilívia gira pra mostrar o vestido novo.');
    } else if (!S.poop) {
      add({ carinho: 3 }); await say(pick(['A fralda ainda está sequinha e limpinha! Só um cheirinho de bebê.', 'Papaleco conferiu: fralda seca. Nada de cocô por enquanto!', 'Fralda limpa! Quando a Lilívia fizer cocô, ela vai chorar e avisar.']));
    } else {
      await say('Eita! Que cheirinho... A Lilívia chorou e levantou as perninhas. Hora de trocar!');
      A = { pose: 'front' }; sfx('ok'); await wait(900); sfx('splash'); await wait(900); A = {};
      S.poop = false; add({ higiene: 55, carinho: 8, diversao: 4 }); burst('heart', 4, 150, 70); grant('fralda');
      await say(pick(['Fralda nova, lencinho e pomadinha: trocada! Agora é só sorriso.', 'Prontinho! Bumbum limpinho e cheiroso. A Lilívia parou de chorar na hora.', 'Missão cumprida! O Papaleco jogou a fralda fora e fez cócegas na barriguinha.']));
    }
  } else if (k === 'colo') {
    A = { pose: 'hug', hop: false }; burst('heart', 6, liliRect.x + 22, liliRect.y); sfx('heart'); await wait(900); burst('heart', 6, liliRect.x + 22, liliRect.y); await wait(900); A = {};
    add({ carinho: 38, sono: 3 }); await say('Um abraço bem apertado! Lilívia suspirou de felicidade.');
  } else if (k === 'dentes') {
    if (st < 1) { await say('Ainda não tem dentinhos pra escovar. Só gengivinha!'); return; }
    A = { pose: 'front' }; sfx('ok'); await wait(1200); A = {};
    add({ higiene: 12, carinho: 3 }); await say('Dentinhos limpos! Lilívia mostrou o sorrisão.');
  } else if (k === 'cabelo') {
    await visual();
  } else if (k === 'unhas') {
    if (st < 3) { await say('Esmalte só quando ela estiver maiorzinha! Ela vai amar quando chegar a hora.'); return; }
    const names = { rosa: 'Rosa', vermelho: 'Vermelho', azul: 'Azul', roxo: 'Roxo', verde: 'Verde', dourado: 'Dourado' };
    const keys = Object.keys(NAILS);
    const i = await choose(keys.map(k => names[k]), { cols: 2, prompt: 'Qual cor?' });
    if (i < 0) return;
    S._nailPick = keys[i];
    const hits = await timing({ theme: 'unhas', rounds: 5, title: 'PINTANDO AS UNHAS' });
    S.nails = keys[i]; add({ diversao: 16 + hits * 3, carinho: 10 }); grant('unhas'); burst('heart', 5, 150, 70);
    await say(hits >= 4 ? 'Unhas perfeitas! Lilívia ficou toda vaidosa mostrando as mãozinhas.' : 'Ficou fofo! Lilívia soprou os dedinhos pra secar.');
  }
}
const HAIRS = [['pig', 'Maria-chiquinha'], ['tail', 'Rabo de cavalo'], ['long', 'Solto'], ['bun', 'Coque']];
const DRESSES = { verde: 'Verde', rosa: 'Rosa', azul: 'Azul', roxo: 'Roxo', amarelo: 'Amarelo' };
async function visual() {
  const st = curStage();
  if (st < 5) { await say(st < 3 ? 'Ainda é cedo pra penteados. Um laçarote já ajuda!' : 'Hoje o penteado é de maria-chiquinha. Quando virar mocinha, ela escolhe o visual!'); return; }
  const i = await choose(HAIRS.map(h => h[1]).concat(['Cor do laço', 'Voltar']), { cols: 2, prompt: 'Visual da Lilívia' });
  if (i < 0 || i === HAIRS.length + 1) return;
  if (i < HAIRS.length) { S.hair = HAIRS[i][0]; add({ diversao: 8, carinho: 6 }); grant('cabelo'); burst('heart', 3, 150, 70); await say('Penteado novo! Lilívia se olhou no espelho toda orgulhosa.'); }
  else { const k = Object.keys(BOWS || {}); if (k.length) { const j = await choose(k.map(x => x[0].toUpperCase() + x.slice(1)), { cols: 2, prompt: 'Cor do laço' }); if (j >= 0) { S.bow = k[j]; add({ diversao: 6 }); } } }
}
async function cuidarMenu() {
  const st = curStage();
  const it = [['Banho', 'banho'], [ageM() < 36 ? 'Fralda' : 'Roupinha', 'fralda'], ['Colo', 'colo'], ['Visual', 'cabelo'], ['Unhas', 'unhas'], ['Dentes', 'dentes']];
  const i = await choose(it.map(x => ({ t: x[0], off: x[1] === 'unhas' && st < 3 })), { cols: 2 });
  if (i >= 0) await cuidar(it[i][1]);
}
async function dormir() {
  if (S.needs.sono > 88) { await say('Lilívia ainda não está com soninho. Que tal brincar mais um pouquinho?'); return; }
  await say(pick(['Hora da nanã! Boa noite, Lilívia...', 'Cantando uma musiquinha de ninar...']));
  await fadeTo(1); sleeping = true; A = {}; await fadeTo(0);
  for (let i = 0; i < 6; i++) {
    burst('z', 1, 128, 66); tone(392 - i * 20, .5, 'triangle', .04);
    S.needs.sono = clamp(S.needs.sono + 9, 0, 100); await wait(900);
  }
  await fadeTo(1); sleeping = false; S.needs.sono = clamp(S.needs.sono + 10, 0, 100); add({ carinho: 6 }); await fadeTo(0);
  sfx('good'); await say('Lilívia acordou toda sorridente depois da sonequinha!');
}
const JOB_TASKS = {
  chef: ['O pedido chegou: risoto para a mesa 5!', 'Você precisa decidir: o molho está salgado demais. O que faz?', 'O fornecedor atrasou. Como resolve o cardápio?'],
  confeiteira: ['A noiva quer o bolo mais alto do que a receita comporta.', 'A cliente é alérgica a nozes. O que você confere?', 'A encomenda de 100 brigadeiros está pronta quase na hora.'],
  advogada: ['O cliente pede que você esconda um documento.', 'Um acordo justo está na mesa, mas a outra parte está nervosa.', 'Você descobre um erro no seu próprio parecer.'],
  professora: ['Um aluno está com dificuldade e a turma está agitada.', 'Dois alunos brigaram no recreio.', 'A prova ficou longa demais para o tempo da aula.'],
  medica: ['O paciente chegou com dor, mas há uma fila longa.', 'Um exame veio com resultado duvidoso.', 'Um paciente tem medo de tomar a vacina.'],
  psicologa: ['Uma paciente conta algo muito difícil. O que priorizar?', 'Um amigo pede para você atender a esposa dele.', 'Você percebe que está cansada depois de muitas sessões.'],
  comerciante: ['O estoque do produto mais vendido está acabando.', 'Um cliente reclama do atendimento.', 'Chegou a hora de fechar o caixa, mas falta um troco.']
};
const JOB_CHOICES = {
  chef: [['Provo, corrijo e refaço', 1], ['Mando assim mesmo', 0], ['Culpo o ajudante', 0]],
  confeiteira: [['Explico e proponho um bolo possível', 1], ['Prometo e torço', 0], ['Escondo o problema', 0]],
  advogada: [['Recuso e oriento com ética', 1], ['Escondo mesmo assim', 0], ['Finjo que não vi', 0]],
  professora: [['Escuto, acolho e organizo a turma', 1], ['Ignoro e sigo a aula', 0], ['Grito pra todos calarem', 0]],
  medica: [['Triagem cuidadosa e explico com calma', 1], ['Apresso o atendimento', 0], ['Dispenso o paciente', 0]],
  psicologa: [['Sigo o sigilo e a ética, encaminho se preciso', 1], ['Aceito o pedido', 0], ['Conto para outros', 0]],
  comerciante: [['Planejo a reposição e dou atenção ao cliente', 1], ['Deixo pra depois', 0], ['Ignoro a reclamação', 0]]
};
async function escolherProfissao() {
  const JK = Object.keys(JOBS);
  const i = await choose(JK.map(k => JOBS[k].name).concat(['Voltar']), { cols: 2, prompt: 'Qual profissão?' });
  if (i < 0 || i >= JK.length) return false;
  S.job = JK[i]; save();
  await say('A Lilívia agora é ' + JOBS[JK[i]].name.toLowerCase() + '! Cada profissão tem sua responsabilidade.');
  return true;
}
async function trabalhar() {
  if (!S.job) { if (!(await escolherProfissao())) return; }
  if (S.needs.sono < 25 || S.needs.fome < 25) { await say('Ela está cansada ou com fome demais para trabalhar com atenção. Cuide dela primeiro!'); return; }
  const j = JOBS[S.job];
  await fadeTo(1); place.bg = 'casa'; place.actors = []; place.hideLili = false; place.working = true; place.lx = 120; mode = 'place'; await fadeTo(0);
  await say('Primeiro dia de trabalho como ' + j.name.toLowerCase() + '!');
  let ok = 0;
  const tasks = JOB_TASKS[S.job].slice().sort(() => Math.random() - 0.5);
  for (const t of tasks) {
    await say(t);
    const ch = JOB_CHOICES[S.job].map(x => x).sort(() => Math.random() - 0.5);
    const i = await choose(ch.map(x => x[0]), { cols: 1, cancel: false, prompt: 'O que a Lilívia faz?' });
    if (ch[i][1]) { ok++; sfx('good'); await say('Boa decisão, com responsabilidade!'); } else { sfx('miss'); await say('Hmm... isso causou um probleminha. Da próxima vez, pense nas pessoas envolvidas.'); }
  }
  const hits = await timing({ theme: 'bolo', title: 'TURNO DE TRABALHO', rounds: 4 });
  const pay = 5 + ok * 4 + hits * 2;
  S.coins = (S.coins || 0) + pay; S.stars += Math.floor(pay / 5);
  add({ sono: -14, fome: -14, diversao: -6, carinho: 4 }); grant('trabalho'); if (S.coins >= 20) grant('salario');
  place.working = false;
  await say('Fim do turno! Ganhou ' + pay + ' moedas (total ' + S.coins + ').');
  await fadeTo(1); mode = 'home'; await fadeTo(0);
}
const CAR_FALAS = [
  ['PAPALECO', 'Olha, Lilívia, uma vaquinha! Muuuu!'], ['MAMALECA', 'Veja só: uma nuvem em forma de coelhinho!'], ['PAPALECO', 'Sinal vermelho: o carro para. Sinal verde: o carro vai!'],
  ['MAMALECA', 'Quem quer cantar? "O sapo não lava o pé..."'], ['PAPALECO', 'Cinto afivelado, cadeirinha firme. Segurança em primeiro lugar!'], ['MAMALECA', 'Olha o cachorrinho passeando lá fora. Au au!'],
  ['PAPALECO', 'Aquele ônibus amarelo é enorme, não é? Fom, fom!'], ['MAMALECA', 'Respira o ventinho da janela. Que cheirinho de mato!'], ['PAPALECO', 'Já, já a gente chega. Falta só uma curvinha.'],
  ['MAMALECA', 'A Lilívia está olhando tudo com aqueles olhões curiosos.'], ['PAPALECO', 'Ih, passamos por uma lombada! Pulou, pulou!'], ['MAMALECA', 'Estou vendo um passarinho azul na árvore!'],
  ['PAPALECO', 'Quer ouvir uma música no rádio? Vou colocar uma bem alegre.'], ['MAMALECA', 'Ei, o sol está tão bonito hoje. Parece que ele veio passear também.'], ['PAPALECO', 'Vrum, vrum! O carrinho da família está voando baixinho.'],
  ['MAMALECA', 'Olha a padaria! Depois a gente compra pãozinho quentinho.'], ['PAPALECO', 'Uma, duas, três... quantas árvores você consegue contar?'], ['MAMALECA', 'Tem uma bicicleta ali ao lado. Será que ela vai mais rápido que a gente?'],
  ['PAPALECO', 'Atenção, tripulação: decolagem pela avenida!'], ['MAMALECA', 'Quem está com soninho? Pode fechar os olhinhos, que a mamãe cuida.'], ['PAPALECO', 'Lilívia, olha o caminhão de lixo! Ele também trabalha cedinho.'],
  ['MAMALECA', 'Vi uma casa cor-de-rosa. Igualzinha à sua casinha de boneca!'], ['PAPALECO', 'Chegou até a ficar quentinho aqui dentro. Vou ligar o arzinho.'], ['MAMALECA', 'Cadê o chocalho? Ah, está aqui, com a girafinha.'],
  ['PAPALECO', 'Estou dirigindo devagarzinho, para a nossa princesa passear com calma.'], ['MAMALECA', 'Olha o pipoqueiro ali! Mais tarde, quem sabe...'], ['PAPALECO', 'Aquele prédio é altíssimo, quase encosta nas nuvens.'],
  ['MAMALECA', 'Lilívia sorriu pra uma criança no carro do lado. Já fez amiga!'], ['PAPALECO', 'Ploc, ploc, ploc: caiu uma chuvinha de nada. Que cheirinho bom de terra molhada.'], ['MAMALECA', 'Olha, um arco-íris! Quantas cores você enxerga?'],
  ['PAPALECO', 'Hoje o trânsito está tranquilo, que beleza!'], ['MAMALECA', 'A Lilívia está batendo palminhas no ritmo da música do carro.'], ['PAPALECO', 'Mais um quilometrozinho e a gente chega no destino.'],
  ['MAMALECA', 'Vamos brincar de "cadê?": cadê a Lilívia? Achou!'], ['PAPALECO', 'Passamos pela ponte. Embaixo dela tem um riozinho de patinhos.'], ['MAMALECA', 'Vejo um cavalinho no pasto, olha só!'],
  ['PAPALECO', 'Hora do lanchinho: aqui tem uma frutinha, quer?'], ['MAMALECA', 'Quem foi que deixou o ursinho cair? Pronto, já peguei.'], ['PAPALECO', 'Olha a lua lá em cima, mesmo de dia! Ela também veio passear.'],
  ['MAMALECA', 'Ploft: a Lilívia soltou um bocejo enorme. Sonequinha chegando.'], ['PAPALECO', 'Cada semáforo é uma pausa pra gente dar tchau pro mundo!'], ['MAMALECA', 'Passamos pelo posto. Vamos abastecer o carrinho de novo depois.'],
  ['PAPALECO', 'Já ouviu aquele som? É o motor cantando: vrummmm.'], ['MAMALECA', 'Cheiro de bolo no ar... acho que a Voinha andou cozinhando!'], ['PAPALECO', 'Dobramos a esquina com cuidado, e ninguém derrubou o ursinho.'],
  ['MAMALECA', 'Olha o espelhinho: a Lilívia está se vendo e dando tchau pra ela mesma.'], ['PAPALECO', 'Parece que a Lilívia gosta mais de passear do que de dormir!'], ['MAMALECA', 'Vi um balão colorido no céu. Quem será que soltou?'],
  ['PAPALECO', 'Mais uma lombada, segura aí, passageira!'], ['MAMALECA', 'Quanto mais a gente passeia, mais a Lilívia aprende o mundo.']
];

const CAR_DEST = {
  voinha: [['PAPALECO', 'Vamos ver a Voinha! Ela vai querer apertar essas bochechas.'], ['MAMALECA', 'Será que ela fez bolo hoje? Acho que sim!']],
  bisavo: [['PAPALECO', 'Hoje a gente visita a Bisa. Ela fica tão feliz com a Lilívia!'], ['MAMALECA', 'Vamos levar um sorriso grande pra Bisa.']],
  bar: [['PAPALECO', 'Vamos ao Bar do Zé Soldado, onde o seu Biso trabalhava.'], ['MAMALECA', 'A Tia Edilene vai estar no balcão. Quem sabe tem coxinha!']],
  edilene: [['PAPALECO', 'Vamos na casa do Miguel e da Rafa. Eles vão adorar ver você.'], ['MAMALECA', 'Cheirinho de coxinha já, já!']],
  thamirez: [['PAPALECO', 'A Titia Thamirez mora pertinho da curva. Já estamos chegando!'], ['MAMALECA', 'Ela vai querer colo e muitos beijinhos.']],
  nany: [['PAPALECO', 'Vamos no açaí da Nany! Hoje tem Tia Nany e Tio Maciel.'], ['MAMALECA', 'Quem sabe a Lilívia prova um pouquinho de fruta.']],
  jhow: [['PAPALECO', 'Vamos na casa dos padrinhos: o Jhow e a Marina! A Pérola também mora lá.'], ['MAMALECA', 'Eles mal podem esperar pra apertar a afilhada.']],
  nana: [['PAPALECO', 'Hoje é dia na casa da Madrinha Naná, com a Aninha e a Malu!'], ['MAMALECA', 'As primas já estão esperando pra brincar.']],
  tia_te: [['PAPALECO', 'Vamos na Tia Tê, a bruxinha da Grifinória!'], ['MAMALECA', 'Ela guardou uma história só pra Lilívia.']],
  parque: [['PAPALECO', 'Vamos ao parque brincar com os amiguinhos!'], ['MAMALECA', 'Levei o paninho e a garrafinha. Tudo pronto pro parque.']],
  hospital: [['PAPALECO', 'Hoje é consulta com a Tia Lelê. Ela é médica e cuida da Lilívia.'], ['MAMALECA', 'Vai ser rapidinho, e a gente volta pra casa.']],
  distrib: [['PAPALECO', 'Vamos passar no distribuidor da família.'], ['MAMALECA', 'Lilívia, olha quantas caixas e paletes!']],
  piscina: [['PAPALECO', 'Hoje tem natação com a Tia Débora! Ploc, ploc na água.'], ['MAMALECA', 'Toalhinha e fraldinha de água na bolsa. Tudo certo!']],
  musica: [['PAPALECO', 'Vamos para a aula de música! Vai ter chocalho e tambor.'], ['MAMALECA', 'A Lilívia gosta tanto de bater palminhas no ritmo.']],
  ingles: [['PAPALECO', 'Hora do English class com a Teacher Luh! Hello, Lilívia!'], ['MAMALECA', 'Vamos aprender a dizer "car", "bye bye" e "thank you".']],
  lago: [['PAPALECO', 'Vamos pescar com o Voinho! Pega a vara, Lilívia.'], ['MAMALECA', 'Quem sabe a gente leva um peixinho pra casa.']]
};
const CAR_DAY_ONLY = /sol |nuvem|arco-íris|mesmo de dia|cedinho|pipoqueiro|passarinho|balão|padaria|cavalinho|vaquinha|ventinho/i;
const CAR_NIGHT = [
  ['PAPALECO', 'Olha a lua lá em cima! Ela veio acompanhar a gente.'], ['MAMALECA', 'Quantas estrelinhas no céu! Uma, duas, três...'], ['PAPALECO', 'Faróis ligados: o carro enxerga o escuro.'],
  ['MAMALECA', 'Os postes acendem, um por um, para a gente passar.'], ['PAPALECO', 'A rua está bem quietinha, só o nosso carro passeando.'], ['MAMALECA', 'Quem está com soninho? A noite chegou e a mamãe cuida.'],
  ['PAPALECO', 'Olha as luzinhas das janelas das casas. Cada uma é uma família jantando.'], ['MAMALECA', 'Shh, vamos de mansinho: a noite é de ninar.']
];
const CAR_CHEGADA = { jhow: 'Chegamos na casa dos padrinhos! A Marina já abriu a porta e o Jhow acenou da sala.', voinha: 'Chegamos na casa da Voinha! Já dá pra sentir o cheirinho de bolo.', bisavo: 'Chegamos na casa da Bisa. A porta já está aberta, ela nos viu da janela.', bar: 'Olha o Bar do Zé Soldado! A Tia Edilene já acenou da porta.', edilene: 'Chegamos na casa do Miguel e da Rafa, e o cheirinho de coxinha vem lá de dentro.', thamirez: 'Chegamos na casa da Thamirez e do Bruno! Que cheiro bom de brigadeiro.', nany: 'Chegamos na casa da Nany e do Maciel! O açaí está na geladeira, geladinho.', nana: 'Chegamos na casa da Naná! A Aninha e a Malu estão na janela, acenando.', tia_te: 'Chegamos no cantinho da Tia Tê. Tem muitos livros esperando a Lilívia.', parque: 'Chegamos ao parquinho! Os amiguinhos já estão lá.', hospital: 'Chegamos ao hospital, só para visitar a Lelê e o Leone.', distrib: 'Chegamos na distribuidora do Tio Edson! Ouço a risada dele daqui.', piscina: 'Chegamos na piscina! A professora Débora está esperando.', musica: 'Chegamos na aula de música! A professora Grazy já afinou o violão.', ingles: 'Chegamos na aula de inglês, a Teacher Luh já está na porta.', lago: 'Chegamos ao pesqueiro! O Voinho Wandinho já está com as varas prontas.' };
function carFalas(n, id) {
  const night = isNight();
  S.carBag = (S.carBag || []).filter(i => i < CAR_FALAS.length);
  const out = (CAR_DEST[id] || []).slice(0, 2);
  if (night) out.push(pick(CAR_NIGHT));
  let guard = 0;
  while (out.length < n && guard++ < 200) {
    if (!S.carBag.length) { S.carBag = CAR_FALAS.map((_, i) => i); for (let i = S.carBag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [S.carBag[i], S.carBag[j]] = [S.carBag[j], S.carBag[i]]; } }
    const f = CAR_FALAS[S.carBag.pop()];
    if (night && CAR_DAY_ONLY.test(f[1])) continue;
    out.push(f);
  }
  return out;
}
async function carPasseio() {
  const st = curStage();
  const dest = ['voinha', 'bisavo', 'bar', 'edilene', 'thamirez', 'jhow', 'nany', 'nana', 'tia_te', 'parque', 'hospital', 'distrib', 'piscina', 'musica', 'lago'];
  if (st >= 3) dest.push('ingles');
  const i = await choose(dest.map(d => PLACE_NAMES[d]).concat(['Voltar']), { cols: 2, prompt: 'Passeio de carro: para onde?' });
  if (i < 0 || i >= dest.length) return;
  const id = dest[i];
  const carro = async (n, intro) => {
    await fadeTo(1); place.bg = 'carro'; place.actors = []; place.hideLili = false; place.working = false; place.reading = false; place.lx = 120; place.hop = false; place.pans = false; mode = 'place'; await fadeTo(0);
    if (intro) await say(intro, { who: 'PAPALECO' });
    for (const [who, txt] of carFalas(n, id)) { for (let k = 0; k < 3; k++) { tone(180 + k * 6, .5, 'triangle', .02); await wait(300); } await say(txt, { who }); }
  };
  await carro(4, pick(['Cadeirinha afivelada, cinto conferido! Vamos passear de carro, Lilívia?', 'Todo mundo no carro! Hoje o destino é surpresa... brincadeira, é ' + PLACE_NAMES[id] + '!', 'Motor ligado, janela fechada, bebê feliz: pé na estrada!']));
  await say(CAR_CHEGADA[id] || 'Chegamos!', { who: 'MAMALECA' });
  add({ carinho: 10, diversao: 8, sono: 4 }); grant('carro'); S.visited = S.visited || {}; S.visited[id] = 1;
  await fadeTo(1);
  place.bg = id; place.hideLili = false; place.pose = 'idle'; place.lx = 190; place.hop = false; place.pans = false; place.reading = false; place.working = false; mode = 'place';
  await fadeTo(0);
  try { await PLACES[id](); } catch (e) { console.error(e); }
  await flushAch(); save();
  await carro(2, pick(['Todo mundo no carro de novo! Hora de voltar para casa.', 'Passeio feito, cinto de volta! Vamos pra casa?', 'Foi lindo! Agora é voltar pro lar doce lar.']));
  await fadeTo(1); mode = 'home'; await fadeTo(0);
  await say(pick(['De volta ao lar! A Lilívia adorou o passeio de carro.', 'Em casa de novo! A Lilívia veio dormindo, cansada de tanto passeio.', 'Casinha! A Lilívia já quer passear de novo.']));
}
async function passear() {
  if (curStage() < 2) { await carPasseio(); return; }
  if (curStage() >= 7) {
    const i = await choose(['Passear', 'Trabalhar', 'Mudar profissão', 'Voltar'], { cols: 2 });
    if (i === 1) { await trabalhar(); return; }
    if (i === 2) { await escolherProfissao(); return; }
    if (i !== 0) return;
  }
  const modo = await choose(['A pé, pela cidade', 'De carro', 'Voltar'], { cols: 1, prompt: 'Como vamos passear?' });
  if (modo === 1) { await carPasseio(); return; }
  if (modo !== 0) return;
  await fadeTo(1);
  await walkTown();
  mode = 'home'; await fadeTo(0);
  await say('De volta ao lar! Lilívia se divertiu muito no passeio.');
}

// ---------- telas: álbum, status, mais ----------
async function pageScreen(draw, pages = 1) {
  let pg = 0;
  overlay = c => draw(c, pg);
  for (; ;) {
    const k = await nextPress();
    if (k === 'b' || k === 'a') { if (k === 'a' && pg < pages - 1) { pg++; sfx('ok'); continue; } break; }
    if (k === 'right' || k === 'down') pg = Math.min(pages - 1, pg + 1);
    if (k === 'left' || k === 'up') pg = Math.max(0, pg - 1);
  }
  overlay = null; sfx('back');
}
async function albumScreen() {
  const per = 7, pages = Math.ceil(ACH.length / per);
  tapHandler = () => press('a');
  await pageScreen((c, pg) => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' });
    Font.draw(c, 'ÁLBUM DE MARCOS', 12, 12, '#303040');
    const got = ACH.filter(a => S.ach[a[0]]).length, tx = got + '/' + ACH.length; Font.draw(c, tx, 228 - Font.width(tx), 12, '#6a6a88');
    ACH.slice(pg * per, pg * per + per).forEach((a, i) => {
      const y = 28 + i * 16, ok = S.ach[a[0]];
      c.drawImage(ok ? ICON.star : ICON.heart, 12, y - 1); if (!ok) R(c, 12, y - 1, 8, 8, 'rgba(255,250,240,.85)');
      Font.draw(c, ok ? a[1] : '? ? ?', 26, y, ok ? '#303040' : '#a0a0b0');
      if (ok) { const d = new Date(S.ach[a[0]]), ds = d.getDate() + '/' + (d.getMonth() + 1); Font.draw(c, ds, 228 - Font.width(ds), y, '#8a8aa0'); }
    });
    Font.draw(c, '◄ ' + (pg + 1) + '/' + pages + ' ►  A: próxima  B: voltar'.replace('◄', '<').replace('►', '>'), 12, 146, '#6a6a88');
  }, pages);
  tapHandler = null;
}
async function statusScreen() {
  tapHandler = () => press('a');
  await pageScreen(c => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' });
    const m = ageM(), st = curStage(), next = STAGE_AT[st + 1];
    Font.draw(c, 'LILÍVIA', 12, 12, '#303040');
    [['Idade', ageLong()], ['Fase', STAGES[st]], ['Dias de vida no jogo', String(Math.floor((Date.now() - S.born) / 86400000))], ['Estrelinhas', S.stars + ' ★'], ['Marcos', Object.keys(S.ach).length + ' de ' + ACH.length]].forEach((r, i) => {
      Font.draw(c, r[0] + ':', 12, 28 + i * 13, '#6a6a88'); Font.draw(c, r[1], 12 + Font.width(r[0] + ': ') + 4, 28 + i * 13, '#303040');
    });
    if (next) Font.draw(c, 'Próxima fase em ' + Math.max(1, Math.ceil((next - m) * MONTH_MS / 86400000)) + ' dia(s)', 12, 96, '#6a6a88');
    Font.wrap('Ela gosta de: música, natação, livros, Teletubbies, Minnie, Mickey, docinhos, açaí, bolo da Voinha e de brincar com Benício e Pérola.', 214).forEach((l, i) => Font.draw(c, l, 12, 112 + i * 11, '#8a5a6a'));
    c.drawImage(ICON.heart, 218, 12);
  });
  tapHandler = null;
}
const PLACE_NAMES = { voinha: 'Casa da Voinha', bisavo: 'Casa da Bisa', bar: 'Bar do Zé Soldado', edilene: 'Casa da Edilene', thamirez: 'Casa da Thamirez', jhow: 'Casa dos Padrinhos', nany: 'Casa da Nany', nana: 'Casa da Naná', tia_te: 'Tia Tê (histórias)', piscina: 'Natação', musica: 'Música', ingles: 'Inglês', parque: 'Parque', distrib: 'Distribuidora', hospital: 'Hospital', lago: 'Pesqueiro' };
async function metasScreen() {
  tapHandler = () => press('a');
  await pageScreen(c => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' });
    Font.draw(c, 'METAS DA LILÍVIA', 12, 12, '#303040');
    const ids = Object.keys(PLACE_NAMES), seen = ids.filter(i => S.visited && S.visited[i]).length;
    const rows = [['Marcos', Object.keys(S.ach).length + '/' + ACH.length], ['Histórias lidas', Object.keys(S.read || {}).length + '/' + STORY_TOTAL], ['Lugares visitados', seen + '/' + ids.length], ['Aulas feitas', String(Object.values(S.lessons || {}).reduce((x, y) => x + y, 0))], ['Moedas', String(S.coins || 0)]];
    rows.forEach((r, i) => { Font.draw(c, r[0] + ':', 12, 28 + i * 12, '#6a6a88'); Font.draw(c, r[1], 150, 28 + i * 12, '#303040'); });
    const falta = ids.filter(i => !(S.visited && S.visited[i])).map(i => PLACE_NAMES[i]);
    Font.draw(c, falta.length ? 'Ainda não visitou:' : 'Visitou todos os lugares!', 12, 92, '#8a5a6a');
    Font.wrap(falta.join(', '), 214).slice(0, 4).forEach((l, i) => Font.draw(c, l, 12, 104 + i * 11, '#8a5a6a'));
  });
  tapHandler = null;
}
function applyContrast() { try { cv.style.filter = S && S.contrast ? 'contrast(1.2) saturate(1.2)' : ''; } catch (e) { } }
function exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
async function backupMenu() {
  for (; ;) {
    const i = await choose(['Copiar backup', 'Colar backup', 'Recomeçar', 'Voltar'], { cols: 2, prompt: 'Backup do progresso' });
    if (i === 0) {
      const code = exportCode();
      try { await navigator.clipboard.writeText(code); await say('Código copiado! Guarde numa conversa ou nota. Para recuperar, use COLAR BACKUP em outro aparelho.'); }
      catch (e) { try { prompt('Copie este código e guarde:', code); } catch (e2) { } }
    } else if (i === 1) {
      let code = null; try { code = prompt('Cole aqui o código do backup:'); } catch (e) { }
      if (!code) continue;
      try { const o = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (!o || !o.needs || !o.born) throw 0; S = Object.assign(defaults(), o); save(); applyContrast(); await say('Backup restaurado! A Lilívia voltou.'); return 'restore'; }
      catch (e) { await say('Esse código não parece certo. Copie de novo e tente outra vez.'); }
    } else if (i === 2) {
      const r = await choose(['NÃO', 'SIM'], { cols: 2, boxW: 120, prompt: 'Começar uma nova Lilívia do zero? O progresso atual será apagado.' });
      if (r === 1) { try { localStorage.removeItem(KEY); } catch (e) { } S = null; await newGame(); return 'restart'; }
    } else return;
  }
}
async function ajustesMenu() {
  for (; ;) {
    const it = ['Música: ' + (S.music ? 'sim' : 'não'), 'Sons: ' + (S.sfx ? 'sim' : 'não'), 'Ritmo: ' + ({ 0.5: 'devagar', 1: 'normal', 2: 'rápido' }[S.rate || 1]), 'Texto: ' + (S.fast ? 'rápido' : 'normal'), 'Contraste: ' + (S.contrast ? 'alto' : 'normal'), 'Voltar'];
    const i = await choose(it, { cols: 2, prompt: 'Ajustes' });
    if (i === 0) S.music = !S.music;
    else if (i === 1) S.sfx = !S.sfx;
    else if (i === 2) { const m = ageM(); S.rate = S.rate === 1 ? 2 : S.rate === 2 ? 0.5 : 1; setAgeM(m); }
    else if (i === 3) S.fast = S.fast ? 0 : 1;
    else if (i === 4) { S.contrast = S.contrast ? 0 : 1; applyContrast(); }
    else return;
    save();
  }
}
async function maisMenu() {
  for (; ;) {
    const i = await choose(['Álbum', 'Status', 'Metas', 'Ajustes', 'Como jogar', 'Backup'], { cols: 2 });
    if (i === 0) await albumScreen();
    else if (i === 1) await statusScreen();
    else if (i === 2) await metasScreen();
    else if (i === 3) await ajustesMenu();
    else if (i === 4) await tutorial();
    else if (i === 5) { const r = await backupMenu(); if (r === 'restart') return 'restart'; }
    else return;
  }
}

// ---------- crescimento ----------
async function checkGrowth() {
  const st = curStage();
  while (S.seenStage < st) {
    S.seenStage++; sfx('grow'); burst('star', 8, 150, 70); if (S.seenStage >= 6 && (!S.hair || S.hair === 'pig')) S.hair = S.seenStage === 6 ? 'tail' : 'long';
    const t = ['', 'Lilívia está engatinhando! Cuidado com os cantinhos da casa.', 'Primeiros passinhos! Agora ela passeia a pé pela cidade e visita a família.', 'Lilívia chegou na idade de hoje: 2 aninhos! Vaidosa, esperta e cheia de graça. Agora ela até pinta as unhas!', 'Menina grande! Ela corre, canta e quer fazer tudo sozinha.', 'Mocinha! Como o tempo passa rápido...', 'Adolescente! Agora ela escolhe penteado e tem opinião sobre tudo.', 'Adulta! Hora de escolher uma profissão: PASSEAR > Trabalhar.'][S.seenStage];
    await say('A Lilívia cresceu!\nFase: ' + STAGES[S.seenStage]); await say(t);
  }
  const y = Math.floor(ageM() / 12);
  while (S.seenYear < y) {
    S.seenYear++; sfx('grow'); burst('heart', 8, 150, 70); S.stars += 3; grant('aniv' + S.seenYear);
    await say('FELIZ ANIVERSÁRIO, LILÍVIA! ♥\nAgora ela tem ' + S.seenYear + (S.seenYear === 1 ? ' aninho' : ' aninhos') + '! Ganhou 3 estrelinhas de presente.');
  }
}

// ---------- laço principal da tela inicial ----------
function promptText() {
  if (sleeping) return 'Zzz...';
  if (S.poop && ageM() < 36) return 'Lilívia fez cocô! Hora de trocar a fralda.';
  const w = worst(), m = mood();
  if (w) return { fome: 'Lilívia está com fome!', sono: 'Lilívia está com soninho...', higiene: 'Lilívia precisa de um banho!', diversao: 'Lilívia quer brincar!', carinho: 'Lilívia quer colo!' }[w];
  return m === 'happy' ? 'Lilívia está radiante!' : 'O que a Lilívia vai fazer?';
}
async function homeLoop() {
  mode = 'home';
  for (; ;) {
    await checkGrowth(); await flushAch(); save();
    const st = curStage();
    const items = ['COMER', 'BRINCAR', 'CUIDAR', 'DORMIR', 'PASSEAR', 'MAIS'];
    const c = await choose(items, {
      cols: 2, boxW: 120, cancel: false, prompt: promptText(), live: true,
      tap: (x, y) => { if (x >= liliRect.x && x <= liliRect.x + liliRect.w && y >= liliRect.y && y <= liliRect.y + liliRect.h) { add({ carinho: 2 }); burst('heart', 1, x, y - 8); sfx('heart'); return true; } return false; }
    });
    mode = 'home';
    if (c === 0) await comerMenu();
    else if (c === 1) await brincarMenu();
    else if (c === 2) await cuidarMenu();
    else if (c === 3) await dormir();
    else if (c === 4) await passear();
    else if (c === 5) { if (await maisMenu() === 'restart') return; }
    await flushAch();
  }
}

// ---------- tela de título ----------
function drawTitle(c) {
  R(c, 0, 0, W, H, '#241c4e');
  for (let y = 0; y < 100; y += 4) R(c, 0, y, W, 4, ['#241c4e', '#2c2260', '#382a72', '#4a3584', '#614094', '#7a4aa0'][Math.min(5, y / 20 | 0)]);
  for (let i = 0; i < 40; i++) { const x = (i * 53) % 240, y = (i * 29) % 90; if (((T + i * 13) % 80) < 60) R(c, x, y, 1 + (i % 2), 1 + (i % 2), i % 3 ? '#fff8c0' : '#ffd0e8'); }
  disc(c, 214, 22, 12, 12, '#fff2b0'); disc(c, 218, 19, 10, 10, '#7a4aa0');
  R(c, 0, 128, W, 32, '#3f8f48'); R(c, 0, 128, W, 3, '#58a85c');
  disc(c, 30, 134, 40, 12, '#fff'); disc(c, 205, 138, 44, 12, '#fff');
  c.save(); c.scale(2, 2); const ow = Font.width('O mundo da'); Font.draw(c, 'O mundo da', ((W / 2 - ow) / 2) | 0, 1, '#ffd0e8', '#241c4e'); c.restore();
  c.save(); c.scale(3, 3); const lw = Font.width('LILÍVIA'); Font.draw(c, 'LILÍVIA', ((W / 3 - lw) / 2) | 0, 8, '#fff6c8', '#a04a7a'); c.restore();
  const st = S ? curStage() : 0;
  const o = { stage: st, mood: 'happy', t: T, bow: S ? S.bow : 'verde', nails: S ? S.nails : null, hair: S ? S.hair : null };
  const bob = Math.round(Math.sin(T / 20));
  c.save(); c.translate(120, 134 + bob); c.scale(2, 2);
  if (st === 0) drawBaby(c, 0, 0, o); else if (st === 1) drawCrawler(c, 0, 0, o); else drawGirl(c, 0, 0, o);
  c.restore();
  if ((T >> 5) & 1) { const t = 'Toque ou aperte A'; Font.draw(c, t, (W - Font.width(t)) >> 1, 148, '#ffffff', '#241c4e'); }
}
async function tutorial() {
  await say('COMO JOGAR: use as setas para escolher e A (ou toque na tela) para confirmar. B volta.');
  await say('As barrinhas mostram fome, sono, higiene, diversão e carinho. Quando uma estiver baixa, cuide dela em COMER, CUIDAR ou DORMIR.');
  await say('PASSEAR leva a família: de carro quando é bebê e, depois que anda, pela cidade, com visitas, aulas e histórias. Não existe perder: ela só fica com saudade!');
}
async function newGame() {
  S = defaults();
  if (QS.has('meses')) setAgeM(parseFloat(QS.get('meses')));
  S.seenStage = curStage(); S.seenYear = Math.floor(ageM() / 12);
  mode = 'title';
  await say('Uma estrelinha desceu do céu e virou uma bebê: a Lilívia!');
  await say('Ela vai crescer devagarinho, no tempo de verdade: cada dia que passa é um mês na vida dela.');
  await say('Cuide dela com muito amor: mamadeira, banho, colo e muita brincadeira. Toque nela para dar carinho!');
  await tutorial();
  save();
  await fadeTo(1); mode = 'home'; await fadeTo(0);
}
async function boot() {
  S = load(); applyContrast();
  mode = 'title';
  tapHandler = null;
  for (; ;) {
    await nextPress();
    if (S) {
      const i = await choose(['CONTINUAR', 'NOVO JOGO'], { cols: 1, boxW: 120, cancel: false, prompt: 'Bem-vinda de volta!' });
      if (i === 1) { const r = await choose(['NÃO', 'SIM'], { cols: 2, boxW: 120, prompt: 'Apagar tudo e começar do zero?' }); if (r !== 1) continue; S = null; await newGame(); }
      else {
        if (QS.has('meses')) { setAgeM(parseFloat(QS.get('meses'))); S.seenStage = curStage(); S.seenYear = Math.floor(ageM() / 12); }
        const mins = (Date.now() - S.last) / 60000;
        if (mins > 1) { decay(mins, 22); maybePoop(Math.min(mins, 40)); }
        await fadeTo(1); mode = 'home'; await fadeTo(0);
        if (mins > 240) await say('Lilívia sentiu saudade! Ela ficou esperando por você...');
      }
    } else await newGame();
    lastTick = Date.now();
    await homeLoop();
    mode = 'title'; fadeA = 0;
  }
}

// ---------- ciclo de quadros ----------
let lastTick = Date.now();
function update() {
  T++;
  const now = Date.now();
  if (S && mode !== 'title') {
    const dt = (now - lastTick) / 60000; lastTick = now;
    if (!sleeping && dt > 0 && dt < 5) { decay(dt, 0); if (mode === 'home') maybePoop(dt); }
  } else lastTick = now;
  if (dlg && dlg.n < dlg.total) dlg.n = Math.min(dlg.total, dlg.n + (S && S.fast ? 2.4 : 0.9));
  for (let i = fx.length - 1; i >= 0; i--) { const p = fx[i]; p.x += p.vx; p.y += p.vy; if (--p.life <= 0) fx.splice(i, 1); }
  if (mode === 'town') updateTown();
}
function drawFx(c) {
  fx.forEach(p => {
    if (p.ic === 'z') Font.draw(c, 'Z', Math.round(p.x), Math.round(p.y), '#ffffff', '#383848');
    else if (p.ic === 'bubble') c.drawImage(ICON.bubble, Math.round(p.x), Math.round(p.y));
    else c.drawImage(ICON[p.ic], Math.round(p.x), Math.round(p.y));
  });
}
function drawMenu(c) {
  const m = menuUI, bx = W - m.boxW;
  box(c, bx, 112, m.boxW, 48);
  if (m.boxW >= W && m.prompt) { /* prompt entra no topo do submenu */ }
  const cw = (m.boxW - 22) / m.cols;
  m.items.forEach((it, i) => {
    const col = i % m.cols, row = ((i / m.cols) | 0) - m.scroll, x = bx + 16 + col * cw, y = 124 + row * 12;
    if (row < 0 || row > 2) return;
    Font.draw(c, it.t, x, y, it.off ? '#b0b0c0' : '#303040');
    if (i === m.sel) { R(c, x - 8, y, 1, 7, '#303040'); R(c, x - 7, y + 1, 1, 5, '#303040'); R(c, x - 6, y + 2, 1, 3, '#303040'); R(c, x - 5, y + 3, 1, 1, '#303040'); }
  });
  const tot = Math.ceil(m.items.length / m.cols);
  if (m.scroll > 0) { R(c, bx + m.boxW - 12, 116, 5, 1, '#303040'); R(c, bx + m.boxW - 11, 115, 3, 1, '#303040'); R(c, bx + m.boxW - 10, 114, 1, 1, '#303040'); }
  if (m.scroll + 3 < tot) { R(c, bx + m.boxW - 12, 155, 5, 1, '#303040'); R(c, bx + m.boxW - 11, 156, 3, 1, '#303040'); R(c, bx + m.boxW - 10, 157, 1, 1, '#303040'); }
  if (m.boxW >= W && m.prompt) { const t = m.prompt; Font.draw(c, t, 200 - Font.width(t) < 8 ? 8 : 10, 106, '#ffffff', '#383848'); }
}
function drawDialog(c) {
  box(c, 0, 112, W, 48);
  if (dlg.who) { const w = Font.width(dlg.who) + 14; box(c, 6, 99, w, 15, { inner: '#f0b0c8' }); Font.draw(c, dlg.who, 13, 104, '#303040'); }
  let left = Math.floor(dlg.n);
  dlg.lines.forEach((l, i) => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; if (s) Font.draw(c, s, 10, 124 + i * 12, '#303040'); });
  if (dlg.n >= dlg.total && ((T >> 4) & 1)) { R(c, 226, 148, 7, 1, '#303040'); R(c, 227, 149, 5, 1, '#303040'); R(c, 228, 150, 3, 1, '#303040'); R(c, 229, 151, 1, 1, '#303040'); }
}
function render() {
  const c = ctx;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, W, H + EX);
  c.translate(0, EX);
  if (mode === 'title') drawTitle(c);
  else if (mode === 'home') drawHome(c);
  else if (mode === 'town') drawTownScene(c);
  else if (mode === 'place') drawPlace(c);
  if (overlay) overlay(c);
  drawFx(c);
  if (mode !== 'title') { const h = new Date().getHours(), a = (h >= 21 || h < 5) ? 0.28 : (h >= 18 || h < 7) ? 0.12 : 0; if (a) R(c, 0, 0, W, 112, 'rgba(24,20,70,' + a + ')'); }
  if (EX) { c.drawImage(cv, 0, EX, W, 1, 0, -EX, W, EX); if (isNight() && !(mode === 'place' && place.bg === 'carro')) for (let yy = 8; yy < EX; yy += 22) for (let xx = ((yy / 22) & 1) * 14 + 6; xx < W; xx += 28) { const on = ((T >> 5) + xx + yy) % 5 ? 0.28 : 0.6; R(c, xx, -yy, 1, 3, 'rgba(255,255,255,' + on + ')'); R(c, xx - 1, -yy + 1, 3, 1, 'rgba(255,255,255,' + on + ')'); } }
  if (mode === 'home' && !A.nopanel && EX >= 70) { c.save(); c.translate(0, -68); drawPanel(c); c.restore(); }
  if (menuUI) drawMenu(c);
  if (dlg) drawDialog(c);
  if (fadeA > 0) R(c, 0, -EX, W, H + EX, 'rgba(14,10,30,' + fadeA.toFixed(3) + ')');
  c.setTransform(1, 0, 0, 1, 0, 0);
}
function frame() { update(); render(); requestAnimationFrame(frame); }
requestAnimationFrame(frame);
boot();

// ajuda pra testes
window.__dbg = {
  S: () => S, setAge: m => { setAgeM(m); S.seenStage = curStage(); S.seenYear = Math.floor(ageM() / 12); }, setNeeds: n => Object.assign(S.needs, n),
  press, say, choose, mode: () => mode, state: () => ({ mode, dlg: !!dlg, txt: dlg ? dlg.lines.join(' ') : null, sel: menuUI ? menuUI.sel : -1, menu: menuUI ? menuUI.items.map(i => i.t).join('|') : null, bg: place.bg, pesca: pesca ? pesca.state : null }), PLACES, enterPlace, cuidar, brincar, timing, set: (k, v) => { A = v; }, setMode: m => { mode = m; }
};
