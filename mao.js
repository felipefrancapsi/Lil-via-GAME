'use strict';
// ===== A mão na tela: banho, dentinhos, fralda, colo e comidinha são feitos com o dedo; tocar na Lilívia faz graça =====
let mao = null, bocaLili = { x: 150, y: 80 };
const pontoDoToque = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * (H + EX) / r.height - EX]; };
cv.addEventListener('pointermove', e => { if (mao && !dlg && (e.buttons || e.pointerType !== 'mouse')) { e.preventDefault(); mao.mover(...pontoDoToque(e), false); } });
const areaDela = () => ({ x: liliRect.x - 4, y: liliRect.y - 6, w: liliRect.w + 8, h: liliRect.h + 12 });
const naCaixa = (r, x, y) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
// espera a pessoa fazer o gesto. Arrastar, tocar ou apertar A: tudo conta. B pula, e nada se perde
async function comAMao(o) {
  const m = mao = { p: 0, x: 120, y: 60, ult: null, meta: 420, area: areaDela, ...o };
  const ir = (q, x, y) => {   // q: progresso novo, de 0 a 1
    if (m.p >= 1) return; const antes = Math.floor(m.p * 8);
    m.p = q > .995 ? 1 : Math.max(m.p, q); if (m.passo) m.passo(x, y, m.p); if (Math.floor(m.p * 8) > antes) sfx(m.som || 'splash');
    if (m.p >= 1) { sfx('good'); setTimeout(() => { if (mao === m) waiters.splice(0).forEach(f => f('pronto')); }, 400); }
  };
  m.mover = (x, y, novo) => {
    const de = m.ult, d = de && !novo ? Math.hypot(x - de[0], y - de[1]) : 0; m.ult = [x, y]; m.x = x; m.y = y;
    if (m.gesto) {   // dedo rápido: passa por todos os pontos do caminho, sem pular nenhum
      const n = novo ? 1 : Math.max(1, Math.ceil(d / 6)), x0 = x - (d ? x - de[0] : 0), y0 = y - (d ? y - de[1] : 0);
      for (let k = 1; k <= n; k++) ir(m.gesto(x0 + (x - x0) * k / n, y0 + (y - y0) * k / n, novo ? 9 : d / n, novo), x, y);
    } else if (naCaixa(m.area(), x, y)) ir(m.p + (novo ? 0.045 : Math.min(0.06, d / m.meta)), x, y);
  };
  tapHandler = (x, y) => m.mover(x, y, true);
  try {
    while (m.p < 1) {
      const k = await nextPress(); if (k === 'b' || k === 'pronto') break;
      const a = m.area(); m.ult = null;
      if (m.botao) ir(m.botao(m), m.x, m.y); else { m.x = a.x + 10 + Math.random() * (a.w - 20); m.y = a.y + 10 + Math.random() * (a.h - 20); ir(m.p + 1 / 7, m.x, m.y); }
      if (m.p >= 1) { await wait(450); break; }
    }
  } finally { if (mao === m) mao = null; tapHandler = null; }
}
function drawMao(c) {
  const m = mao; if (!m || dlg) return;
  if (m.desenho) m.desenho(c, m);
  Font.draw(c, m.dica, (W - Font.width(m.dica)) >> 1, 120, '#303040');
  R(c, 40, 133, 160, 9, '#383848'); R(c, 41, 134, 158, 7, '#dcdce6'); R(c, 41, 134, Math.round(158 * m.p), 7, m.p >= 1 ? '#48b848' : m.cor || '#5ab0e8'); R(c, 41, 134, Math.round(158 * m.p), 2, 'rgba(255,255,255,.4)');
  const t = 'B: pular'; Font.draw(c, t, 230 - Font.width(t), 148, '#8a8aa0');
}
// ---------- banho: ensaboar e enxaguar ----------
async function banhoComAMao() {
  const espuma = [];
  const bolinhas = c => espuma.forEach((b, i) => { disc(c, b.x + Math.round(Math.sin(T / 14 + i)), b.y, b.r, b.r - 1, '#ffffff'); R(c, b.x - 1, b.y - 2, 2, 1, '#cfeaf8'); });
  await comAMao({ dica: 'Esfregue a Lilívia para fazer espuma!', meta: 480, cor: '#f48ab4',
    passo: (x, y) => { if (espuma.length < 46 && y > liliRect.y - 8 && y < 104) espuma.push({ x: Math.round(x + (Math.random() * 14 - 7)), y: Math.round(y + (Math.random() * 10 - 5)), r: 3 + (Math.random() * 3 | 0) }); if (Math.random() < .2) burst('bubble', 1, x, y); },
    desenho: (c, m) => { bolinhas(c); R(c, m.x - 8, m.y - 5, 16, 10, '#c85a86'); R(c, m.x - 7, m.y - 4, 14, 8, '#f8a0c4'); R(c, m.x - 4, m.y - 3, 8, 2, '#ffd8e8'); } });
  if (!espuma.length) for (let i = 0; i < 14; i++) espuma.push({ x: liliRect.x + 14 + i * 4, y: liliRect.y + 6 + (i * 13) % 34, r: 4 });
  const total = espuma.length;
  await comAMao({ dica: 'Agora o enxágue: passe o chuveirinho!', meta: 480,
    passo: (x, y, p) => { espuma.sort((a, b) => Math.hypot(b.x - x, b.y - y) - Math.hypot(a.x - x, a.y - y)); while (espuma.length > Math.ceil(total * (1 - p))) espuma.pop(); },
    desenho: (c, m) => { bolinhas(c); const sx = m.x, sy = m.y - 26; R(c, sx - 1, sy - 16, 3, 12, '#8a94a8'); R(c, sx - 8, sy - 5, 17, 5, '#aab4c8'); R(c, sx - 8, sy - 1, 17, 2, '#6a7488'); for (let i = 0; i < 12; i++) R(c, sx - 7 + (i % 6) * 3, sy + 3 + ((T * 1.7 + i * 7) % 28), 1, 4, '#5ab0e8'); } });
}
// ---------- dentinhos: cada um precisa brilhar ----------
function dentesDaBoca() {
  const m = ageM(), n = m < 9 ? [0, 2] : m < 13 ? [2, 4] : m < 20 ? [4, 6] : m < 30 ? [6, 8] : [8, 8], L = [];
  n.forEach((q, linha) => { for (let i = 0; i < q; i++) L.push({ x: 120 + (i - (q - 1) / 2) * 15, y: linha ? 80 : 47, baixo: !!linha, sujo: 1 }); });
  return L;
}
const bocaAberta = c => {
  R(c, 0, -EX, W, 112 + EX, '#e9b894'); disc(c, 40, 62, 26, 16, '#f0a08f'); disc(c, 200, 62, 26, 16, '#f0a08f');
  disc(c, 120, 63, 80, 38, '#c84a5a'); disc(c, 120, 63, 75, 33, '#7a2434'); disc(c, 120, 84, 36, 11, '#e87a88'); R(c, 64, 33, 112, 8, '#f09aa4'); R(c, 64, 87, 112, 7, '#f09aa4');
};
const denteDaBoca = (c, d, i) => { const y = d.y; R(c, d.x - 7, y - 9, 14, 18, '#c8ccd8'); R(c, d.x - 6, y - 8, 12, 16, '#ffffff'); if (d.sujo > 0) { c.globalAlpha = Math.min(1, d.sujo); R(c, d.x - 5, y - 5, 5, 4, '#e8c860'); R(c, d.x, y + 1, 5, 4, '#d8b040'); c.globalAlpha = 1; } else if (((T >> 4) + i) % 5 === 0) { R(c, d.x + 2, y - 6, 1, 5, '#a8e0ff'); R(c, d.x, y - 4, 5, 1, '#a8e0ff'); } };
async function escovarComAMao() {
  const L = dentesDaBoca(), cena = c => {
    bocaAberta(c); L.forEach((d, i) => denteDaBoca(c, d, i));
    const x = mao ? mao.x : 200, y = mao ? mao.y : 90; R(c, x + 4, y - 2, 60, 6, '#3a86d8'); R(c, x + 4, y - 2, 60, 2, '#7ab8f4'); R(c, x - 9, y - 2, 15, 5, '#3a86d8'); for (let i = 0; i < 5; i++) R(c, x - 8 + i * 3, y - 7, 2, 5, i % 2 ? '#ffffff' : '#a8e8d0');
    box(c, 0, 112, W, 48); drawMao(c);
  };
  cena.cheia = true;
  const esfregar = (d, q) => { if (d && d.sujo > 0) { d.sujo -= q; if (d.sujo <= 0) { d.sujo = 0; burst('star', 1, d.x, d.y); } } };
  const limpo = () => L.reduce((s, d) => s + 1 - d.sujo, 0) / L.length;
  overlay = cena;
  try {
    await comAMao({ dica: 'Escove cada dentinho até brilhar!', cor: '#48c8a8', som: 'ok',
      gesto: (x, y, d) => { L.forEach(t => { if (Math.abs(t.x - x) < 10 && Math.abs(t.y - y) < 14) esfregar(t, d / 34); }); return limpo(); },
      botao: m => { const d = L.find(t => t.sujo > 0); if (d) { m.x = d.x; m.y = d.y; esfregar(d, 1); } return limpo(); } });
  } finally { overlay = null; }
}
// ---------- fralda: lencinho até ficar limpinha ----------
async function fraldaComAMao(coco) {
  await comAMao({ dica: coco ? 'Passe o lencinho até limpar tudo!' : 'Passe o lencinho, com carinho!', meta: coco ? 420 : 260, cor: '#b8a068', som: 'ok',
    desenho: (c, m) => { const j = Math.round(Math.sin(T / 5)); R(c, m.x - 9, m.y - 6 + j, 18, 12, '#c8d8e8'); R(c, m.x - 8, m.y - 5 + j, 16, 10, '#ffffff'); R(c, m.x - 4, m.y - 2 + j, 8, 1, '#c8d8e8'); R(c, m.x - 4, m.y + 1 + j, 8, 1, '#c8d8e8'); } });
}
// ---------- colo e carinho ----------
function desenhaMao(c, x, y) { R(c, x - 5, y - 2, 11, 9, '#24243a'); R(c, x - 4, y - 1, 9, 7, '#f2c4a0'); for (let i = 0; i < 3; i++) { R(c, x - 5 + i * 3, y - 8, 4, 8, '#24243a'); R(c, x - 4 + i * 3, y - 7, 2, 8, '#f2c4a0'); } R(c, x + 5, y - 3, 3, 5, '#f2c4a0'); }
async function carinhoComAMao() {
  await comAMao({ dica: 'Faça carinho na Lilívia!', meta: 420, cor: '#f48ab4', som: 'heart', passo: (x, y) => { if (Math.random() < .16) burst('heart', 1, x, y - 6); }, desenho: (c, m) => desenhaMao(c, m.x, m.y) });
}
// ---------- comidinha: o aviãozinho leva a colher até a boca ----------
async function aviaozinho(ic, vezes = 3) {
  const casa = [34, 84], pos = { x: casa[0], y: casa[1] }; let n = 0, livre = true;
  const comeu = () => { n++; livre = false; pos.x = casa[0]; pos.y = casa[1]; sfx('eat'); burst('heart', 1, bocaLili.x, bocaLili.y - 14); A = { pose: 'front', eating: true }; setTimeout(() => { if (mao) A = { pose: 'front' }; }, 420); };
  A = { pose: 'front' };
  await comAMao({ dica: 'Aviãozinho! Leve a colher até a boca.', cor: '#f0a040', som: 'eat',
    gesto: (x, y, d, novo) => { if (novo) livre = true; if (livre) { pos.x = x; pos.y = y; if (Math.hypot(x - bocaLili.x, y - bocaLili.y) < 15) comeu(); } return n / vezes; },
    botao: () => { comeu(); livre = true; return n / vezes; },
    desenho: c => { const x = Math.round(pos.x), y = Math.round(pos.y + (livre && pos.x === casa[0] ? Math.sin(T / 9) * 2 : 0)); R(c, x - 34, y + 1, 26, 3, '#aab4c8'); disc(c, x - 3, y + 2, 8, 4, '#8a94a8'); disc(c, x - 3, y + 1, 7, 3, '#dfe6f0'); c.drawImage(ICON[ic], x - 7, y - 8); R(c, x - 24, y - 4, 10, 4, '#f04a5a'); R(c, x - 28, y - 2, 4, 2, '#f04a5a');
      if (((T >> 4) & 1) && n === 0) for (let i = 1; i < 5; i++) { const q = i / 5; R(c, casa[0] + (bocaLili.x - casa[0]) * q, casa[1] + (bocaLili.y - casa[1]) * q - Math.sin(q * 3.1) * 14, 2, 2, '#ffffff'); } } });
  A = { pose: 'idle', hop: true };
}
// ---------- beijo de boa noite: ela já deitada ----------
async function beijoDeBoaNoite() {
  await comAMao({ dica: 'Faça carinho até ela pegar no sono...', meta: 300, cor: '#8a7ad8', som: 'heart', passo: (x, y) => { if (Math.random() < .14) burst('heart', 1, x, y - 6); }, desenho: (c, m) => desenhaMao(c, m.x, m.y) });
}
// ---------- tocar na Lilívia: cabeça, barriguinha e pezinho, cada um com a sua graça ----------
let falinha = null, toques = { n: 0, t: -999, onde: '' };
const GRACINHAS = {
  cabeca: [['Hummm...', 'Agu!', '*suspirinho*'], ['Cafuné!', 'Mais um cafuné!', 'Meu cabelo!', 'Hummm, que gostoso...']],
  barriga: [['Hihi!', 'Guiii!', 'Ááá!'], ['Hihihi!', 'Faz cosquinha!', 'Na barriga não! Hihi!', 'De novo! De novo!']],
  pe: [['Bu-bu!', '*mexe o pezinho*', 'Hihi!'], ['Meu pezinho!', 'Olha como eu pulo!', 'Este foi ao mercado...', 'Cadê a meia?']]
};
function tocarLili(x, y) {
  const r = liliRect, q = (y - r.y) / r.h, st = curStage(), onde = q < .42 ? 'cabeca' : q < .8 || st === 0 ? 'barriga' : 'pe';
  toques = { n: toques.onde === onde && T - toques.t < 75 ? toques.n + 1 : 1, t: T, onde };
  const farra = onde === 'barriga' && toques.n >= 5;
  falinha = { t0: T, x: r.x + r.w / 2, y: Math.max(-6, r.y - 14), txt: farra ? (ageM() < 24 ? 'HIHIHIHI!' : 'KKKKKK! Paraaa!') : pick(GRACINHAS[onde][ageM() < 24 ? 0 : 1]) };
  add(farra ? { carinho: 3, diversao: 4 } : { carinho: 2 }); burst(farra ? 'star' : 'heart', farra ? 5 : 1, x, y - 8);
  if (onde === 'cabeca') sfx('heart'); else { const base = 620 + st * -20; for (let i = 0; i < (farra ? 7 : 3); i++) tone(base + (i % 2) * 140 + i * 22, .06, 'triangle', .05, i * .08); }
  const a = A = { pose: onde === 'cabeca' ? 'hug' : 'up', hop: onde !== 'cabeca' }; setTimeout(() => { if (A === a) A = {}; }, farra ? 1100 : 600);
  if (farra) toques.n = 0;
}
// nos passeios também: cada toque nela tem resposta
function gracaNoLugar(x, y) {
  const st = curStage(), onde = y < 62 ? 'cabeca' : y < 88 ? 'barriga' : 'pe';
  toques = { n: T - toques.t < 75 ? toques.n + 1 : 1, t: T, onde }; const farra = toques.n >= 5; if (farra) toques.n = 0;
  falinha = { t0: T, x: place.lx, y: Math.max(2, 40), txt: farra ? (ageM() < 24 ? 'HIHIHIHI!' : 'KKKKKK! Paraaa!') : pick(GRACINHAS[onde][ageM() < 24 ? 0 : 1]) };
  add(farra ? { carinho: 3, diversao: 4 } : { carinho: 2 }); burst(farra ? 'star' : 'heart', farra ? 5 : 2, x, Math.max(10, y - 8)); sfx('heart');
  for (let i = 0; i < (farra ? 7 : 2); i++) tone(660 + (i % 2) * 140 + i * 20, .06, 'triangle', .05, i * .08);
  if (!place.hop) { place.hop = true; setTimeout(() => { place.hop = false; }, farra ? 1100 : 500); }
}
function drawFalinha(c) {
  if (!falinha || (mode !== 'home' && mode !== 'place') || dlg || T - falinha.t0 > 80) return;
  const w = Font.width(falinha.txt) + 12, x = Math.max(2, Math.min(W - w - 2, Math.round(falinha.x - w / 2))), y = Math.round(falinha.y);
  box(c, x, y, w, 15, { inner: '#f0b0c8' }); Font.draw(c, falinha.txt, x + 6, y + 5, '#a03060'); R(c, x + w / 2 - 2, y + 15, 4, 2, '#ffffff');
}
// ---------- visitinhas: um bichinho passa pela casa; quem tocar ganha uma estrela ----------
let visita = null, proximaVisita = 0;
function visitaPos() { const t = (T - visita.t0) / 560, x = visita.lado > 0 ? -12 + t * 264 : 252 - t * 264; return [x, 34 + Math.sin(t * 16) * 13 + visita.alto]; }
function cuidarVisita() {
  if (!S || mode !== 'home' || !naCasa || dlg || sleeping || S.crianca) { visita = null; proximaVisita = Math.max(proximaVisita, T + 500); return; }
  if (visita) { if (T - visita.t0 > 560) { visita = null; proximaVisita = T + 1700 + Math.random() * 1800; } return; }
  if (!S.visitas || S.visitas.dia !== S.dia) S.visitas = { dia: S.dia, n: 0 };
  if (T < proximaVisita || S.visitas.n >= 4) return;
  visita = { t0: T, lado: Math.random() < .5 ? 1 : -1, alto: Math.random() * 20, tipo: isNight() ? 'vagalume' : pick(['borboleta', 'borboleta', 'joaninha', 'balao']), cor: pick(['#f08ab8', '#5ab0e8', '#f8b020', '#9a6ad8']) };
}
function drawVisita(c) {
  if (!visita || !naCasa) return; const [x0, y0] = visitaPos(), x = Math.round(x0), y = Math.round(y0), a = (T >> 3) & 1;
  if (visita.tipo === 'borboleta') { const k = a ? 5 : 3; R(c, x - k - 1, y - 5, k, 5, visita.cor); R(c, x + 2, y - 5, k, 5, visita.cor); R(c, x - k, y, k - 1, 4, '#ffffff'); R(c, x + 2, y, k - 1, 4, '#ffffff'); R(c, x, y - 5, 1, 10, '#383848'); }
  else if (visita.tipo === 'joaninha') { disc(c, x, y, 5, 4, '#e83a4a'); R(c, x, y - 4, 1, 8, '#24243a'); R(c, x - 3, y - 1, 2, 2, '#24243a'); R(c, x + 2, y - 1, 2, 2, '#24243a'); disc(c, x + visita.lado * 5, y, 2, 2, '#24243a'); if (a) { R(c, x - 5, y - 7, 4, 3, '#dff0fa'); R(c, x + 2, y - 7, 4, 3, '#dff0fa'); } }
  else if (visita.tipo === 'balao') { disc(c, x, y - 4, 7, 8, visita.cor); R(c, x - 3, y - 9, 2, 4, '#ffffff'); R(c, x, y + 5, 1, 10, '#6a6a88'); }
  else { disc(c, x, y, a ? 7 : 5, a ? 7 : 5, 'rgba(250,240,120,.35)'); disc(c, x, y, 2, 2, '#fff8a0'); R(c, x - 3, y - 2, 2, 2, '#383848'); }
}
function tocarVisita(x, y) {
  if (!visita) return false; const [a, b] = visitaPos(); if (Math.hypot(a - x, b - y) > 17) return false;
  visita = null; proximaVisita = T + 2400; S.visitas.n++; S.stars++; burst('star', 6, a, b); sfx('good'); falinha = { t0: T, x: a, y: Math.max(-4, b - 18), txt: '+1 estrela!' }; save(); return true;
}
// ---------- bola: toque nela antes que caia; se cair, ela quica e a brincadeira continua ----------
async function bolaComAMao(meta = 10) {
  let x = 90, y = 30, vx = .8, vy = 0, n = 0, ant = T, parou = 0;
  const toque = a => { n++; vy = -3.1; vx = clamp((x - a) * .09, -1.6, 1.6) || (Math.random() < .5 ? -.8 : .8); sfx('step'); tone(330 + n * 40, .09, 'triangle', .06); A = { pose: 'up', hop: true }; };
  A = { pose: 'up' };
  try {
    await comAMao({ dica: 'Toque na bola! Não deixe ela parar.', cor: '#f0a040', som: 'ok',
      gesto: (a, b, d, novo) => { if (novo && Math.hypot(a - x, b - y) < 24) toque(a); return n / meta; },
      botao: () => { toque(x + (Math.random() * 16 - 8)); return n / meta; },
      desenho: c => {
        const dt = Math.min(4, T - ant); ant = T; vy += .075 * dt; x += vx * dt; y += vy * dt;
        if (x < 16 || x > 224) { x = clamp(x, 16, 224); vx = -vx; } if (y < 12) { y = 12; vy = Math.abs(vy) * .4; }
        if (y > 94) { y = 94; if (vy > 1.2) { vy = -vy * .62; sfx('step'); } else { vy = 0; vx *= .9; parou++; } } else parou = 0;
        disc(c, Math.round(x), 105, 9 - Math.round((94 - y) / 18), 2, 'rgba(0,0,0,.16)'); big(c, 'ball', Math.round(x) - 12, Math.round(y) - 12, 3);
        if (parou > 30 && (T >> 4) & 1) Font.draw(c, 'Aqui!', Math.round(x) - 10, Math.round(y) - 24, '#d8407a', '#ffffff');
      } });
  } finally { A = {}; }
  return n;
}
// ---------- estrelinhas da rua: quatro por bairro, todo dia em lugares novos; é só passar com o carro ----------
function estrelasDaRua(p = viagem.pedaco) {
  const v = viagem, k = v.cidade + ':' + p; if (!S.rua || S.rua.dia !== S.dia) S.rua = { dia: S.dia, p: {}, n: 0 };
  if (!v._er || v._er.dia !== S.dia) v._er = { dia: S.dia }; if (v._er[k]) return v._er[k];
  const [x0, y0, x1, y1] = limitesDoBairro(p), L = []; let s = (S.dia * 7919 + (v.cidade + 2) * 104729 + (p + 1) * 1299709) % 2147483647;
  const sorte = () => (s = s * 16807 % 2147483647) / 2147483647, filas = []; for (let r = 0; r < TOWN.avenidas.length; r++) { const y = meioAv(r); if (y > y0 + 10 && y < y1 - 4) filas.push(y); }
  for (let i = 0; i < 4 && filas.length; i++) for (let t = 0; t < 30; t++) { const x = Math.round(x0 + 70 + sorte() * (x1 - x0 - 140)), y = filas[(i + (t ? Math.floor(sorte() * filas.length) : 0)) % filas.length]; if (!L.some(q => Math.hypot(q[0] - x, q[1] - y) < 90)) { L.push([x, y]); break; } }
  return v._er[k] = L;
}
const pegasNaRua = (p = viagem.pedaco) => { const k = viagem.cidade + ':' + p; return S.rua.p[k] || (S.rua.p[k] = []); };
function drawEstrelasDaRua(c) {
  const v = viagem;
  for (let p = 0; p <= bairrosDe(v.cidade).length; p++) { const L = estrelasDaRua(p), P = pegasNaRua(p); L.forEach(([x, y], i) => {
    if (P.includes(i)) return; const b = Math.round(Math.sin(T / 11 + i) * 2);
    disc(c, x, y + 7, 7, 2, 'rgba(0,0,0,.25)'); disc(c, x, y - 4 + b, 9, 9, 'rgba(255,244,150,.45)'); c.drawImage(ICON.star, x - 8, y - 12 + b, 16, 16);
    if (Math.hypot(v.car.x - x, v.car.y - y) < 22 && !v.parado && !dlg) {
      P.push(i); S.stars++; const todas = P.length === L.length; if (todas) S.stars += 3; sfx(todas ? 'grow' : 'good'); add({ diversao: todas ? 6 : 2 });
      v.ganhou = { t0: T, x, y: y - 20, txt: todas ? 'Todas! +4 estrelas' : '+1 estrela' }; save();
    }
  }); }
  if (v.ganhou && T - v.ganhou.t0 < 80) { const g = v.ganhou, w = Font.width(g.txt) + 10, y = Math.round(g.y - (T - g.t0) / 5); R(c, g.x - (w >> 1) - 1, y - 1, w + 2, 14, '#24243a'); R(c, g.x - (w >> 1), y, w, 12, '#ffe060'); Font.draw(c, g.txt, g.x - (w >> 1) + 5, y + 3, '#5a3a10'); }
}
function drawContaDaRua(c) { const t = pegasNaRua().length + '/' + estrelasDaRua().length; R(c, 2, 95, 38, 14, '#24243a'); R(c, 3, 96, 36, 12, '#fff6c0'); c.drawImage(ICON.star, 5, 98, 8, 8); Font.draw(c, t, 16, 99, '#5a3a10'); }

// ---------- a cena da troca: no trocador, sempre coberta pela toalhinha; a fralda usada vai embora e chega a limpa ----------
function cocozinho(c, x, y, tchau) {   // o cocô de desenho animado, de carinha
  const O = '#5a3418', M = '#9a6a38'; disc(c, x, y, 8, 5, O); disc(c, x, y - 1, 7, 4, M); disc(c, x, y - 6, 5, 3, O); disc(c, x, y - 6, 4, 2, M); disc(c, x + 1, y - 10, 2, 2, M);
  R(c, x - 3, y - 3, 2, 2, '#fff'); R(c, x + 2, y - 3, 2, 2, '#fff'); R(c, x - 2, y - 2, 1, 1, '#222'); R(c, x + 2, y - 2, 1, 1, '#222'); R(c, x - 2, y + 1, 5, 1, O);
  if (tchau) { const a = (T >> 3) & 1; R(c, x + 8, y - 6 - a * 3, 2, 5, O); disc(c, x + 9, y - 8 - a * 3, 2, 2, M); }
}
// onde a troca acontece: em casa, no trocador dela; na casa da família, num trocador em cima da cama; na rua, no fraldário
const lugarDaTroca = () => mode !== 'place' || place.bg === 'casa' ? 'casa' : ANFITRIOES[place.bg] || /^casa(_|petrous|edson)/.test(place.bg) ? 'cama' : 'fraldario';
function fundoDaTroca(c, onde) {
  const O = '#24243a';
  if (onde === 'fraldario') {   // azulejo, placa, pia e papel-toalha
    R(c, 0, -EX, W, EX + 112, '#e4f2f4'); for (let x = 0; x < W; x += 16) R(c, x, -EX, 1, EX + 92, '#c4dce4'); for (let y = 4; y < 92; y += 16) R(c, 0, y, W, 1, '#c4dce4');
    R(c, 0, 92, W, 20, '#a8bcc8'); for (let x = 0; x < W; x += 20) R(c, x, 92, 1, 20, '#90a4b4');
    const t = 'FRALDÁRIO', w = Font.width(t) + 14; R(c, 90 - (w >> 1) - 1, 5, w + 2, 18, O); R(c, 90 - (w >> 1), 6, w, 16, '#3a78b8'); Font.draw(c, t, 90 - (w >> 1) + 7, 10, '#ffffff');
    R(c, 188, 24, 34, 26, O); R(c, 189, 25, 32, 24, '#a8dcec'); R(c, 192, 28, 4, 14, '#ffffff'); R(c, 202, 52, 6, 6, '#90a4b4'); R(c, 186, 58, 38, 7, O); R(c, 187, 59, 36, 5, '#ffffff');
    R(c, 14, 30, 18, 22, O); R(c, 15, 31, 16, 20, '#f0f0f4'); R(c, 18, 46, 10, 10, '#ffffff'); return;
  }
  if (onde === 'cama') {   // quarto da casa de quem ela está visitando
    R(c, 0, -EX, W, EX + 112, '#e8e0f4'); for (let y = 14; y < 66; y += 18) for (let x = 12 + (y % 36 ? 12 : 0); x < W; x += 24) disc(c, x, y, 2, 2, '#d4c8ec');
    R(c, 10, 40, 14, 62, O); R(c, 11, 41, 12, 60, '#a8744a'); R(c, 88, 14, 40, 26, O); R(c, 89, 15, 38, 24, '#fff4e0'); disc(c, 101, 27, 6, 6, '#f2a8c0'); disc(c, 115, 27, 6, 6, '#92bce4');
    R(c, 0, 100, W, 12, '#c89868'); return;
  }
  R(c, 0, -EX, W, EX + 112, '#fdeee2'); for (let x = 8; x < W; x += 24) R(c, x, -EX, 8, EX + 92, '#fbe4d4'); R(c, 0, 92, W, 20, '#d8a878');
}
function desenhaTroca(c, k, coco, onde) {   // k vai de 0 a 1
  const O = '#24243a';
  fundoDaTroca(c, onde);
  if (onde === 'cama') { R(c, 20, 78, 164, 26, O); R(c, 21, 79, 162, 24, '#f2a8c0'); R(c, 21, 79, 162, 5, '#ffffff'); for (let x = 30; x < 178; x += 14) R(c, x, 90, 4, 4, '#f8c8d8'); R(c, 24, 104, 6, 8, '#8a6238'); R(c, 174, 104, 6, 8, '#8a6238'); }
  else { R(c, 22, 78, 156, 10, O); R(c, 23, 79, 154, 8, '#b88a58'); [30, 164].forEach(x => R(c, x, 88, 7, 24, '#8a6238')); }   // o trocador
  R(c, 26, 68, 148, 11, O); R(c, 27, 69, 146, 9, '#bfe4f8'); for (let x = 36; x < 170; x += 16) disc(c, x, 73, 2, 2, '#ffffff');
  // a Lilívia deitada, rindo e balançando os pezinhos
  const p = Math.round(Math.sin(T / 6) * 3);
  disc(c, 58, 55, 15, 14, O); disc(c, 58, 55, 14, 13, '#f2c4a0'); disc(c, 54, 46, 13, 7, '#4a281a'); disc(c, 45, 53, 5, 7, '#4a281a');
  R(c, 56, 53, 3, 3, O); R(c, 66, 53, 3, 3, O); R(c, 58, 61, 8, 2, '#b84a5a'); disc(c, 53, 60, 2, 2, '#f09aa4');
  R(c, 70, 54, 36, 16, O); R(c, 71, 55, 34, 14, '#c8e8c8'); R(c, 80, 51 + p, 6, 8, '#f2c4a0'); disc(c, 83, 50 + p, 3, 3, '#f2c4a0');
  R(c, 122, 58 - p, 18, 7, '#f2c4a0'); disc(c, 141, 61 - p, 5, 5, '#f2c4a0'); R(c, 122, 64 + p, 18, 6, '#f2c4a0'); disc(c, 141, 67 + p, 5, 4, '#f2c4a0');
  R(c, 100, 50, 30, 21, O); R(c, 101, 51, 28, 19, '#ffffff'); for (let x = 105; x < 128; x += 6) R(c, x, 51, 3, 19, '#f8b8c8');   // a toalhinha, o tempo todo
  // a lixeira de fraldas
  const aberta = k > .18 && k < .55; R(c, 196, 70, 28, 36, O); R(c, 197, 71, 26, 34, '#5ab89a'); R(c, 205, 82, 10, 10, '#ffffff'); R(c, 207, 86, 6, 2, '#5ab89a');
  if (aberta) { R(c, 220, 50, 6, 22, O); R(c, 221, 51, 4, 20, '#3a9a7a'); } else { R(c, 193, 65, 34, 7, O); R(c, 194, 66, 32, 5, '#3a9a7a'); }
  const fralda = (x, y) => { disc(c, x, y, 11, 8, O); disc(c, x, y, 10, 7, '#f4f4f0'); R(c, x - 10, y - 1, 20, 2, '#c8d8e8'); };
  if (k < .22 && coco) for (let i = 0; i < 3; i++) { const h = (T * .5 + i * 9) % 22; R(c, 106 + i * 9 + Math.round(Math.sin((T + i * 20) / 5) * 2), 46 - h, 2, 6, '#8ab858'); }
  if (k >= .15 && k < .5) {   // a usada voa para a lixeira
    const q = (k - .15) / .35, x = 116 + (210 - 116) * q, y = 64 - Math.sin(q * Math.PI) * 52 + q * 4;
    fralda(Math.round(x), Math.round(y)); if (coco) cocozinho(c, Math.round(x), Math.round(y) - 9, true);
  }
  if (k >= .5 && k < .66) { Font.draw(c, coco ? 'Tchau, cocô!' : 'Tchau, xixi!', 150, 44, '#5a3418'); }
  if (k >= .62 && k < .85) { const q = (k - .62) / .23; fralda(Math.round(190 - 74 * q), Math.round(20 + 42 * q)); }
  if (k >= .84) { for (let i = 0; i < 6; i++) { const a = i + T / 12, x = 114 + Math.cos(a) * 28, y = 48 + Math.sin(a) * 18; R(c, x - 3, y, 7, 1, '#f2b820'); R(c, x, y - 3, 1, 7, '#f2b820'); } Font.draw(c, 'Limpinha!', 92, 22, '#d8407a'); }
  box(c, 0, 112, W, 48); Font.draw(c, k < .5 ? 'Tirando a fralda...' : k < .84 ? 'Lencinho, pomadinha...' : 'Fralda nova! Cheirosinha.', 10, 128, '#303040');
}
async function cenaDaTroca(coco) {
  const onde = lugarDaTroca();
  if (onde === 'fraldario') await say('Fralda suja por aqui não! Vamos procurar um fraldário.', { who: 'MAMALECA' });
  if (onde === 'cama') await say('Vou abrir o trocador da bolsa em cima da cama. Um instantinho!', { who: 'MAMALECA' });
  if (onde !== 'casa') await fadeTo(1);
  let t0 = performance.now(); const cena = c => desenhaTroca(c, Math.max(0, Math.min(1, (performance.now() - t0) / 5200)), coco, onde);
  cena.cheia = true; overlay = cena;
  if (onde !== 'casa') { await fadeTo(0); t0 = performance.now(); }
  sfx('splash');
  try { await wait(1100); tone(520, .12, 'triangle', .06); tone(660, .12, 'triangle', .06, .14); await wait(3000); sfx('good'); await wait(1700); } finally { overlay = null; }
}
