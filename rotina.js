'use strict';
// ===== Rotina: relógio, horários de fome e sono, acordar doente, injeção, mesversário e aniversário =====
const horaAgora = () => (S ? S.min : 480) / 60;   // o relógio é o dela
const diaDe = () => 'd' + (S ? S.dia : 1);
const noiteDe = diaDe;

// horários de comer
const REFEICOES = [['cafe', 7.5], ['almoco', 12], ['lanche', 15.5], ['jantar', 19]];
const refeicaoDaHora = (h = horaAgora()) => REFEICOES.find(([, t]) => h >= t - 1.5 && h < t + 2);
function marcarRefeicao(d) {
  if (!S || !d || !(d.fome >= 10)) return;
  const r = refeicaoDaHora(); if (!r) return;
  if (!S.comeu || S.comeu.dia !== diaDe()) S.comeu = { dia: diaDe() };
  S.comeu[r[0]] = 1;
}
// quanto mais perto da hora, menor o máximo que a barrinha alcança
function tetoFome(h) {
  const r = refeicaoDaHora(h);
  if (!r || (S.comeu && S.comeu.dia === diaDe() && S.comeu[r[0]])) return 100;
  return Math.max(22, 100 - 52 * (h - (r[1] - 1.5)));
}
function tetoSono(h) {
  if (S.dormiu === noiteDe()) return 100;
  if (h >= 20 || h < 6) return 15;
  if (h <= 16) return 100;
  return 100 - (h - 16) * 21.25;
}
function relogio() {
  if (!S || sleeping) return;
  const h = horaAgora();
  S.needs.fome = Math.min(S.needs.fome, tetoFome(h));
  S.needs.sono = Math.min(S.needs.sono, tetoSono(h));
}
function deitou() { const h = horaAgora(); if (h >= 18 || h < 6) S.dormiu = noiteDe(); }

// relógio no alto da tela: toque nele para abrir a agenda
const relogioCaixa = { x: 176, y: 3, w: 61, h: 27 };   // com espaço no topo da tela, cresce para caber a data
function drawRelogio(c, y) {
  const h = horaAgora(), x = 176, t = hhmm(S.min);
  const alto = EX >= 70, H2 = relogioCaixa.h = alto ? 38 : 27; relogioCaixa.y = y;
  box(c, x, y, 61, H2);
  const tp = tempoAgora();
  if (tp === 'chuva' || tp === 'nublado') {
    const k = tp === 'chuva' ? '#7c8ca4' : '#a8b8c8'; disc(c, x + 9, y + 9, 4, 3, k); disc(c, x + 14, y + 7, 5, 4, k); R(c, x + 6, y + 9, 13, 3, k);
    if (tp === 'chuva') [8, 12, 16].forEach((a, i) => R(c, x + a, y + 12 + (((T >> 3) + i) & 1), 1, 3, '#3a8ae0'));
  } else if (h >= 18 || h < 6) { disc(c, x + 12, y + 9, 5, 5, '#8878d8'); disc(c, x + 15, y + 7, 4, 4, '#f8f8f4'); }
  else { disc(c, x + 12, y + 9, 3, 3, '#f2b020'); [[0, -6], [0, 6], [-6, 0], [6, 0]].forEach(([a, b]) => R(c, x + 12 + a, y + 9 + b, 1, 1, '#f2b020')); }
  Font.draw(c, t, x + 23, y + 6, '#303040');
  const alerta = vacinasPendentes().length || consultaPendente();
  const dia = hojeCurto(), vezDaData = !alto && (T >> 8) & 1; if (alto) Font.draw(c, dia, x + ((61 - Font.width(dia)) >> 1), y + 17, '#8a5a9a');
  const m = vezDaData ? dia : 'AGENDA ' + resumoAgenda(); Font.draw(c, m, x + ((61 - Font.width(m)) >> 1), y + (alto ? 28 : 17), vezDaData ? '#8a5a9a' : alerta ? '#c83a3a' : '#6a6a88');
}

// ---------- acordar ----------
async function acordar(depoisDaSoneca) {
  if (!S) return;
  if (!depoisDaSoneca) { if (S.wakeDay === diaDe()) return; S.wakeDay = diaDe(); }
  if (S.sick) { if (!depoisDaSoneca) await oferecerMedico('Lilívia continua dodói. Vamos levar na Dra. Lelê?'); return; }
  if (S.dia > 1 && Math.random() < (depoisDaSoneca ? 0.05 : 0.12)) {
    S.sick = true; add({ diversao: -30, carinho: -20 }); sfx('miss');
    await say('Lilívia acordou dodói... Está quentinha, com febre e sem vontade de brincar.', { who: 'MAMALECA' });
    await oferecerMedico('Vamos levar a Lilívia na Dra. Lelê?');
  } else if (depoisDaSoneca) await say('Lilívia acordou toda sorridente depois da sonequinha!');
  save();
}
async function oferecerMedico(pergunta) {
  await say(pergunta);
  const i = await choose(['Ir à Dra. Lelê', 'Agora não'], { cols: 1 });
  if (i !== 0) return false;
  await carPasseio('hospital');
  return true;
}

// ---------- injeção na Dra. Lelê ----------
async function injecao() {
  const pend = vacinasPendentes();
  if (!S.sick) {
    if (!pend.length) { await say('As vacinas dela estão em dia! Nada de injeção hoje.', { who: 'LELÊ' }); return; }
    if (!postoAberto()) { await say('A sala de vacina funciona das 8h às 17h. Voltem amanhã cedinho!', { who: 'LELÊ' }); return; }
    await say('Hora da vacina: ' + pend.map(v => v[2]).join(', ') + '. Você me ajuda a aplicar?', { who: 'LELÊ' });
  } else await say('Vamos aplicar o remedinho. Aperte A quando a barrinha estiver no verde, bem devagar.', { who: 'LELÊ' });
  let tentativas = 0;
  while (!(await timing({ theme: 'injecao', rounds: 1, title: 'APLICANDO A INJEÇÃO' })) && ++tentativas < 3) await say('Ops! Calma, mãozinha firme. Vamos de novo.', { who: 'LELÊ' });
  place.mood = 'cry'; sfx('miss');
  await say('Ai! Buááá... Foi só uma picadinha!', { who: 'LILÍVIA' });
  place.mood = 'happy'; place.curativo = true; burst('heart', 7, place.lx, 70); sfx('good');
  const estava = S.sick; S.sick = false; if (!estava) pend.forEach(v => S.vac[v[1]] = 1); passar(20);
  add({ carinho: 24, diversao: estava ? 30 : 8 }); grant('injecao');
  await say(estava ? 'Curativo, adesivo de coragem e um beijo da Lelê. A febre passou: a Lilívia sarou!' : 'Curativo e adesivo de coragem! Vacina em dia.', { who: 'LELÊ' });
  place.mood = null; save();
}

// ---------- festas ----------
async function cena(bg, actors, lx, roteiro) {
  const antes = mode, volta = antes === 'place' && { bg: place.bg, actors: place.actors, lx: place.lx, mood: place.mood };
  await fadeTo(1); Object.assign(place, { bg, actors, lx, hideLili: false, pose: 'idle', hop: false, pans: false, reading: false, working: false, mood: 'happy', curativo: false }); mode = 'place'; A = {}; await fadeTo(0);
  await roteiro();
  passar(60); await fadeTo(1); place.festa = null; place.mood = null; place.hop = false; if (volta) Object.assign(place, volta); mode = antes; await fadeTo(0);   // numa visita, continua na casa de quem se visita
}
const par = (id, x) => Object.assign(actor(id, x), { peer: true });
// um microtema por mês, revezando: os temas grandes ficam para o aniversário. Cada um: nome, duas cores e o desenho (centro em x, y)
const TEMAS_MES = [
  ['Abelhinha', ['#f2c230', '#3a2a20'], (c, x, y) => { disc(c, x - 2, y - 4, 2, 2, '#ffffff'); disc(c, x + 2, y - 4, 2, 2, '#ffffff'); disc(c, x, y, 5, 3, '#f8d048'); R(c, x - 2, y - 3, 2, 7, '#3a2a20'); R(c, x + 2, y - 3, 2, 7, '#3a2a20'); R(c, x - 5, y - 1, 1, 1, '#3a2a20'); }],
  ['Morceguinho', ['#4a3a7a', '#f2c230'], (c, x, y) => { const k = '#241c3a'; R(c, x - 2, y - 2, 5, 5, k); R(c, x - 2, y - 4, 1, 2, k); R(c, x + 2, y - 4, 1, 2, k); [-1, 1].forEach(d => { R(c, x + d * 4 - 1, y - 2, 3, 3, k); R(c, x + d * 6, y - 1, 1, 4, k); R(c, x + d * 3, y + 1, 1, 2, k); }); R(c, x - 1, y - 1, 1, 1, '#f8e060'); R(c, x + 1, y - 1, 1, 1, '#f8e060'); }],
  ['Frutinhas', ['#e84a5a', '#5aa86a'], (c, x, y, i) => { const k = (i || 0) % 3; if (k === 0) { disc(c, x, y, 5, 4, '#3a8a4a'); disc(c, x, y - 1, 4, 3, '#e84a5a'); R(c, x - 2, y - 1, 1, 1, '#241c1c'); R(c, x + 1, y, 1, 1, '#241c1c'); } else if (k === 1) { disc(c, x, y, 4, 4, '#f29a30'); R(c, x, y - 5, 2, 2, '#3a8a4a'); } else { [[-2, -2], [2, -2], [0, 0], [-1, 2], [2, 1]].forEach(([a, b]) => disc(c, x + a, y + b, 2, 2, '#8a4ac0')); R(c, x, y - 5, 1, 2, '#3a8a4a'); } }],
  ['Joaninha', ['#e8303a', '#241c24'], (c, x, y) => { disc(c, x, y, 5, 4, '#e8303a'); R(c, x - 2, y - 5, 5, 2, '#241c24'); R(c, x, y - 3, 1, 8, '#241c24'); [[-3, -1], [2, -1], [-2, 2], [3, 1]].forEach(([a, b]) => R(c, x + a, y + b, 2, 2, '#241c24')); }],
  ['Fundo do mar', ['#3a9ad0', '#f29a4a'], (c, x, y, i) => { const k = (i || 0) % 2 ? '#f29a4a' : '#3ab8c8'; disc(c, x - 1, y, 4, 3, k); R(c, x + 3, y - 1, 2, 2, k); R(c, x + 5, y - 3, 1, 6, k); R(c, x - 3, y - 1, 1, 1, '#241c24'); }],
  ['Céu estrelado', ['#3a4a8a', '#f8d048'], (c, x, y, i) => { if ((i || 0) % 2) { disc(c, x, y, 4, 4, '#f8e8a0'); disc(c, x + 2, y - 1, 3, 3, '#3a4a8a'); } else { R(c, x - 1, y - 5, 2, 10, '#f8d048'); R(c, x - 5, y - 2, 10, 2, '#f8d048'); R(c, x - 3, y, 6, 2, '#f8d048'); R(c, x - 4, y + 3, 2, 2, '#f8d048'); R(c, x + 2, y + 3, 2, 2, '#f8d048'); } }],
  ['Borboletas', ['#c07ad8', '#f6a6c4'], (c, x, y, i) => { const k = (i || 0) % 2 ? '#c07ad8' : '#f27aa8'; [-1, 1].forEach(d => { disc(c, x + d * 3, y - 2, 3, 2, k); disc(c, x + d * 2, y + 2, 2, 2, k); }); R(c, x, y - 3, 1, 7, '#3a2a30'); }],
  ['Fazendinha', ['#5aa86a', '#c85a3a'], (c, x, y) => { R(c, x - 5, y - 3, 2, 2, '#241c24'); R(c, x + 4, y - 3, 2, 2, '#241c24'); R(c, x - 4, y - 4, 9, 8, '#ffffff'); R(c, x - 4, y - 4, 3, 3, '#241c24'); R(c, x - 2, y - 1, 1, 1, '#241c24'); R(c, x + 2, y - 1, 1, 1, '#241c24'); R(c, x - 3, y + 2, 7, 3, '#f6a6b4'); }],
  ['Arco-íris', ['#4a86d0', '#e86a8a'], (c, x, y) => { ['#e8505a', '#f8c830', '#4ab870', '#4a86d0'].forEach((k, j) => { const r = 6 - j; R(c, x - r + 1, y + 3 - r, r * 2 - 1, 1, k); R(c, x - r, y + 4 - r, 1, r, k); R(c, x + r, y + 4 - r, 1, r, k); }); }],
  ['Circo', ['#e83a4a', '#f8f0e0'], (c, x, y) => { for (let j = 0; j < 4; j++) R(c, x - j - 1, y - 4 + j, j * 2 + 3, 1, j % 2 ? '#f8f0e0' : '#e83a4a'); for (let a = -4; a < 5; a++) R(c, x + a, y, 1, 5, a & 1 ? '#f8f0e0' : '#e83a4a'); R(c, x, y - 7, 1, 3, '#8a5a38'); R(c, x + 1, y - 7, 3, 2, '#f8c830'); }],
  ['Dinossauros', ['#4aa860', '#f2c230'], (c, x, y) => { const k = '#4aa860'; R(c, x - 3, y - 1, 7, 5, k); R(c, x + 2, y - 5, 4, 5, k); R(c, x - 6, y + 1, 3, 2, k); R(c, x - 2, y + 4, 2, 2, k); R(c, x + 2, y + 4, 2, 2, k); R(c, x - 2, y - 3, 1, 2, '#f2c230'); R(c, x, y - 3, 1, 2, '#f2c230'); R(c, x + 4, y - 4, 1, 1, '#241c24'); }],
  ['Florzinhas', ['#f27aa8', '#f8c830'], (c, x, y, i) => { const k = ['#f27aa8', '#ffffff', '#c07ad8'][(i || 0) % 3]; [[0, -3], [-3, -1], [3, -1], [-2, 3], [2, 3]].forEach(([a, b]) => disc(c, x + a, y + b, 2, 2, k)); disc(c, x, y, 2, 2, '#f8c830'); }]
];
const temaDoMes = meses => TEMAS_MES[(Math.max(1, meses) - 1) % TEMAS_MES.length];
function drawTemaNoAlto(c, f) {   // o nome do tema e o varalzinho, acima das cabeças quando a tela é alta
  const [nome, cores, des] = TEMAS_MES[f.tema], txt = nome + ' - ' + f.idade, w = Font.width(txt) + 12;
  const pintar = () => {
    R(c, 119 - (w >> 1), 2, w + 2, 13, '#24243a'); R(c, 120 - (w >> 1), 3, w, 11, '#fffaf0'); Font.draw(c, txt, 120 - (Font.width(txt) >> 1), 5, '#5a3a6a');
    for (let i = 0; i < 12; i++) { const x = i * 20 + 10, y = 21 + Math.round(Math.sin(i / 11 * Math.PI * 3) ** 2 * 5); R(c, x - 10, y - 5, 20, 1, cores[i % 2]); des(c, x, y, i); }
  };
  if (EX >= 34) _placas.push([30, pintar]); else pintar();
}
// todo mundo fantasiado no tema do mês: enfeite de cabeça e detalhes na roupa. cx = meio; hy = alto da cabeça; tt = começo do tronco; hw = meia largura
function drawFantasia(c, cx, hy, tt, hw, tema, alt) {
  const [, cores, des] = TEMAS_MES[tema], k = '#241c24';
  const antenas = ponta => [-1, 1].forEach(d => { R(c, cx + d * 4, hy - 6, 1, 7, k); disc(c, cx + d * 5, hy - 7, 2, 2, ponta); });
  const faixa = (y, cor) => R(c, cx - hw, y, hw * 2, 2, cor);
  const pintas = (cor, n) => [[-4, 3], [3, 4], [-2, 8], [4, 9], [0, 5]].slice(0, n).forEach(([a, b]) => { if (b < alt) R(c, cx + a, tt + b, 2, 2, cor); });
  if (tema === 0) { antenas('#f8d048'); faixa(tt + 3, k); if (alt > 8) faixa(tt + 7, k); }
  else if (tema === 1) { [-1, 1].forEach(d => { for (let j = 0; j < 5; j++) R(c, cx + d * 5 - (j >> 1), hy - 4 + j, j + 1, 1, k); for (let j = 0; j < alt + 3; j++) R(c, d < 0 ? cx - hw - 4 - (j >> 2) : cx + hw + 1, tt + 1 + j, 3 + (j >> 2), 1, k); }); des(c, cx, tt + 5, 0); }
  else if (tema === 2) { des(c, cx, hy - 3, ((cx / 30) | 0) % 3); pintas('#ffffff', 3); }
  else if (tema === 3) { antenas(k); R(c, cx, tt + 1, 1, alt - 1, k); pintas(k, 4); }
  else if (tema === 4) { des(c, cx, hy - 3, ((cx / 30) | 0) % 2); for (let i = 0; i < 3; i++) disc(c, cx - 5 + i * 5, tt + 4 + (i % 2) * 3, 1, 1, '#d8f4fc'); }
  else if (tema === 5) { R(c, cx - 6, hy, 12, 1, '#f8d048'); des(c, cx, hy - 5, 0); pintas('#f8d048', 5); }
  else if (tema === 6) { antenas('#c07ad8'); [-1, 1].forEach(d => { disc(c, cx + d * (hw + 6), tt + 3, 4, 4, '#f27aa8'); disc(c, cx + d * (hw + 5), tt + 10, 3, 3, '#c07ad8'); R(c, cx + d * (hw + 6), tt + 2, 2, 2, '#fffaf0'); }); }
  else if (tema === 7) { R(c, cx - 11, hy + 1, 22, 2, '#d8a848'); R(c, cx - 6, hy - 4, 12, 5, '#f0c868'); R(c, cx - 6, hy - 1, 12, 2, '#c8402c'); for (let j = 0; j < 3; j++) R(c, cx - 3 + j, tt + j, 6 - j * 2, 1, '#c8402c'); }
  else if (tema === 8) { ['#e8505a', '#f8c830', '#4ab870', '#4a86d0'].forEach((cor, j) => { R(c, cx - 7 + j, hy - 4 + j, 14 - j * 2, 1, cor); R(c, cx - 7 + j, hy - 3 + j, 1, 3, cor); R(c, cx + 6 - j, hy - 3 + j, 1, 3, cor); if (3 + j * 2 < alt) faixa(tt + 3 + j * 2, cor); }); }
  else if (tema === 9) { for (let j = 0; j < 9; j++) R(c, cx - (j >> 1), hy - 8 + j, (j >> 1) * 2 + 1, 1, j % 4 < 2 ? '#e83a4a' : '#f8f0e0'); disc(c, cx, hy - 9, 2, 2, '#f8c830'); for (let x = -6; x < 6; x += 3) R(c, cx + x, tt + 2, 2, 2, '#f8f0e0'); }
  else if (tema === 10) { R(c, cx - 8, hy - 1, 16, 3, '#4aa860'); [-6, -2, 2, 6].forEach(a => { R(c, cx + a - 1, hy - 3, 3, 2, '#f2c230'); R(c, cx + a, hy - 4, 1, 1, '#f2c230'); }); des(c, cx, tt + 6, 0); }
  else [-6, -3, 0, 3, 6].forEach((a, i) => { const cor = ['#f27aa8', '#ffffff', '#c07ad8'][i % 3]; disc(c, cx + a, hy + (Math.abs(a) > 4 ? 2 : 0), 2, 2, cor); R(c, cx + a, hy + (Math.abs(a) > 4 ? 2 : 0), 1, 1, '#f8c830'); });
}
function drawFesta(c) {
  const f = place.festa; if (!f) return;
  const tema = f.tema !== undefined ? TEMAS_MES[f.tema] : null;
  const cores = tema ? [0, 1, 0, 1, 0].map(k => tema[1][k]) : ['#e86a8a', '#f2c230', '#4a86d0', '#5aa86a', '#c07ad8'];
  if (tema) drawTemaNoAlto(c, f); else for (let i = 0; i < 24; i++) { const x = i * 10 + 2, y = 4 + Math.round(Math.sin(i / 23 * Math.PI * 3) ** 2 * 6); R(c, x, y, 7, 2, cores[i % 5]); R(c, x + 2, y + 2, 3, 2, cores[i % 5]); }
  if (f.baloes) [[14, 24], [40, 18], [200, 20], [224, 28]].forEach(([x, y], i) => { const yy = y + Math.round(Math.sin(T / 18 + i * 2) * 2); R(c, x, yy + 7, 1, 14, '#8a8aa8'); disc(c, x, yy, 6, 8, cores[i]); R(c, x - 3, yy - 4, 2, 3, 'rgba(255,255,255,.6)'); });
  // mesa
  const mx = 100; R(c, mx - 26, 100, 52, 3, '#f6c8d8'); R(c, mx - 24, 103, 48, 6, '#fbe3ee'); R(c, mx - 22, 109, 3, 3, '#8a5a38'); R(c, mx + 19, 109, 3, 3, '#8a5a38');
  if (f.frutas) { R(c, mx - 12, 95, 24, 5, '#e8e0d0');['#e84a4a', '#f2c230', '#8a4ac0', '#5aa86a', '#e88a30', '#e84a4a'].forEach((cl, i) => R(c, mx - 11 + i * 4, 91 + (i % 2) * 2, 3, 3, cl)); }
  else {
    const alto = f.baloes ? 2 : 1;
    for (let a = 0; a < alto; a++) { const w = 32 - a * 10, y = 92 - a * 8; R(c, mx - w / 2, y, w, 8, a ? '#f6a6c4' : '#c89060'); R(c, mx - w / 2, y, w, 2, '#fff8e8'); }
    const topo = 92 - (alto - 1) * 8, n = Math.max(1, Math.min(5, f.velas));
    for (let i = 0; i < n; i++) { const x = mx - (n - 1) * 2 + i * 4; R(c, x, topo - 5, 1, 5, '#4a86d0'); R(c, x, topo - 7 - ((T >> 3) & 1), 1, 2, '#f2a020'); }
    if (!f.baloes) [-22, -18, 19, 23].forEach(d => disc(c, mx + d, 98, 2, 2, '#6a3a1a'));
  }
  if (tema) { R(c, mx + 20, 88, 1, 12, '#8a5a38'); tema[2](c, mx + 20, 86, 0); [[14, 26], [224, 30]].forEach(([x, y], i) => { const yy = y + Math.round(Math.sin(T / 18 + i * 2) * 2); R(c, x, yy + 7, 1, 16, '#8a8aa8'); disc(c, x, yy, 7, 8, tema[1][i]); tema[2](c, x, yy, i); }); }   // enfeite da mesa e dois balões do tema
}
const PARABENS = [392, 392, 440, 392, 523, 494, 0, 392, 392, 440, 392, 587, 523, 0, 392, 392, 784, 659, 523, 494, 440, 0, 698, 698, 659, 523, 587, 523];
async function festaAniversario(anos) {
  const gente = [actor('voinha', 16), actor('wandinho', 46), actor('mamaleca', 74), actor('papaleco', 130), actor('thamirez', 160), par('perola', 188)];
  await cena('voinha', gente, 218, async () => {
    place.festa = { baloes: true, velas: anos }; sfx('grow');
    await say('FESTA! A Voinha preparou um festão de ' + anos + (anos === 1 ? ' aninho' : ' aninhos') + ': balões, bandeirinhas e um bolo de dois andares!', { who: 'VOINHA EDNA' });
    await say('A família inteira veio. Todo mundo junto, no três...', { who: 'VOINHO WANDINHO' });
    place.hop = true; await playMelody(PARABENS, 0.28); burst('star', 8, 100, 60); burst('heart', 8, place.lx, 60); place.hop = false;
    await say('Parabéns pra você, Lilívia! Assopra a velinha... fuuu!', { who: 'TODO MUNDO' });
    add({ diversao: 60, carinho: 60, fome: ageM() >= 6 ? 30 : 0 });
    await say('Que festa! A Lilívia ganhou 3 estrelinhas de presente.', { who: 'MAMALECA' });
  });
}
async function festaMesversario(meses) {
  const doce = meses >= 24, idade = meses < 24 ? meses + (meses === 1 ? ' mês' : ' meses') : ageLong();
  await cena('thamirez', [actor('thamirez', 26), actor('bruno', 52), actor('mamaleca', 132), actor('papaleco', 192)], 220, async () => {
    const tema = TEMAS_MES.indexOf(temaDoMes(meses));
    place.festa = { frutas: !doce, velas: 1, tema, idade }; const cor = TEMAS_MES[tema][1];
    place.actors.forEach(a => Object.assign(a, { fant: tema, top: cor[0], coat: false, vet: false, spfc: false, hp: false, chefhat: false, hat: null, gola: undefined })); sfx('good'); burst('heart', 6, 100, 60);
    await say('Feliz mesversário, Lilívia! ' + idade + ' hoje! O temazinho é ' + TEMAS_MES[tema][0] + ', e todo mundo veio fantasiado! ' + (doce ? 'A titia fez bolo e docinhos pra você.' : 'A titia preparou frutinhas picadas, uma mais colorida que a outra.'), { who: 'TITIA THAMIREZ' });
    await playMelody(PARABENS.slice(0, 13), 0.26);
    if (curStage() === 0) { add({ carinho: 30, diversao: 24, fome: 12 }); await say('A Lilívia ainda é bebezinha: olhou as frutinhas, achou lindo e ganhou a mamadeira.', { who: 'MAMALECA' }); }
    else { sfx('eat'); add({ carinho: 30, diversao: 30, fome: doce ? 16 : 30, higiene: -6 }); await say(doce ? 'Bolo, brigadeiro e muita risada. O Tio Bruno provou tudo primeiro!' : 'Banana, mamão e melão em pedacinhos. A Lilívia comeu com as duas mãos!', { who: 'TIO BRUNO' }); }
  });
}
