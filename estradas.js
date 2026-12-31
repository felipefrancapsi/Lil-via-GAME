'use strict';
// ===== As estradas: o mapa da região, a telinha de cada cidade e a viagem de carro vista de lado =====
const compacto = () => EX < 70;   // celular deitado: não cabe o mapa alto
const nomeDaCidade = i => i < 0 ? 'ALFENAS' : TOWN.areas[i][0];

// onde cada cidade fica no mapa (0 a 1), parecido com o mapa de verdade: [no mapa alto, no mapa baixo]. -1 é Alfenas
const REGIAO = {
  '-1': [[.73, .37], [.68, .28]], 0: [[.60, .58], [.85, .52]], 1: [[.21, .63], [.34, .60]], 2: [[.83, .76], [.77, .76]],
  3: [[.47, .24], [.39, .22]], 4: [[.47, .90], [.42, .82]], 5: [[.14, .40], [.13, .46]], 6: [[.20, .14], [.14, .12]]
};
const ROTAS = { 0: [-1, 0], 1: [-1, 0, 1], 2: [-1, 2], 3: [-1, 3], 4: [-1, 2, 4], 5: [-1, 5], 6: [-1, 6] };   // por onde passa a estrada de cada uma
const CURVAS = { '-1,0': .16, '0,1': .14, '-1,2': -.22, '2,4': -.16, '-1,3': .16, '-1,5': -.2, '-1,6': .24 };
const pontoRegiao = i => { const [x, y] = REGIAO[i][compacto() ? 1 : 0]; return [Math.round(x * W), Math.round(-EX + y * (EX + 112))]; };
function trechoRegiao(a, b) {
  const p = pontoRegiao(a), q = pontoRegiao(b), k = CURVAS[a + ',' + b] || 0, mx = (p[0] + q[0]) / 2 - (q[1] - p[1]) * k, my = (p[1] + q[1]) / 2 + (q[0] - p[0]) * k;
  return Array.from({ length: 49 }, (_, n) => { const t = n / 48, u = 1 - t; return [u * u * p[0] + 2 * u * t * mx + t * t * q[0], u * u * p[1] + 2 * u * t * my + t * t * q[1]]; });
}
const rotaAte = i => i < 0 ? [pontoRegiao(-1)] : ROTAS[i].slice(1).flatMap((b, n) => trechoRegiao(ROTAS[i][n], b));

// o desenho de cada cidade (x = meio, y = chão), com uns 30 x 22
const casinha = (c, x, y, parede, telhado) => { R(c, x - 6, y - 9, 13, 10, '#24243a'); R(c, x - 5, y - 8, 11, 8, parede); for (let i = 0; i < 6; i++) R(c, x - 6 + i, y - 10 - i, 13 - i * 2, 1, telhado); R(c, x - 1, y - 5, 3, 5, '#6a3a22'); };
const torre = (c, x, y, h, parede, cupula) => { R(c, x - 4, y - h - 1, 9, h + 2, '#24243a'); R(c, x - 3, y - h, 7, h, parede); disc(c, x, y - h - 1, 4, 3, cupula); R(c, x, y - h - 8, 1, 4, '#24243a'); R(c, x - 1, y - h - 7, 3, 1, '#24243a'); R(c, x - 1, y - h + 3, 3, 4, '#7a4a3a'); };
const predinho = (c, x, y, h, cor) => { R(c, x, y - h, 8, h + 1, '#24243a'); R(c, x + 1, y - h + 1, 6, h - 1, cor); for (let j = y - h + 3; j < y - 3; j += 4) { R(c, x + 2, j, 1, 2, '#fff6b0'); R(c, x + 5, j, 1, 2, '#fff6b0'); } };
const ICONE_CIDADE = {
  '-1': (c, x, y) => { R(c, x - 14, y - 11, 14, 12, '#24243a'); R(c, x - 13, y - 10, 12, 10, '#f2d488'); torre(c, x - 14, y, 14, '#f6dc94', '#b8503a'); torre(c, x, y, 14, '#f6dc94', '#b8503a'); R(c, x - 9, y - 6, 4, 6, '#b8503a'); casinha(c, x + 12, y, '#fbe4e4', '#c8483a'); },
  0: (c, x, y) => { casinha(c, x - 9, y, '#e4ecf6', '#5a7a9a'); R(c, x - 2, y - 13, 15, 14, '#24243a'); R(c, x - 1, y - 12, 13, 12, '#f8f6ee'); torre(c, x + 5, y, 17, '#ffffff', '#3a6ab8'); },
  1: (c, x, y) => { for (const [dx, w, h, k] of [[-10, 14, 13, '#5a9a7a'], [4, 17, 20, '#3f7a62'], [14, 10, 9, '#6aaa86']]) for (let i = 0; i < h; i++) R(c, x + dx - Math.round(w * (i + 2) / (h + 2)), y - h + i, Math.round(w * (i + 2) / (h + 2)) * 2, 1, k); R(c, x + 3, y - 29, 2, 9, '#ffffff'); R(c, x, y - 27, 8, 2, '#ffffff'); for (let i = 0; i < 26; i++) R(c, x - 17 + i, y - 4 - i * .5, 1, 1, '#24243a'); R(c, x - 8, y - 8, 5, 5, '#24243a'); R(c, x - 7, y - 7, 3, 3, '#e8404a'); },
  2: (c, x, y) => { R(c, x - 9, y - 13, 19, 14, '#24243a'); R(c, x - 8, y - 12, 17, 12, '#e8c8a0'); for (let i = 0; i < 6; i++) R(c, x - 6 + i, y - 14 - i, 13 - i * 2, 1, '#8a5a4a'); torre(c, x - 11, y, 17, '#f0dcb8', '#8a5a4a'); torre(c, x + 11, y, 17, '#f0dcb8', '#8a5a4a'); R(c, x - 2, y - 7, 5, 7, '#6a3a22'); disc(c, x, y - 11, 2, 2, '#4a8ab8'); },
  3: (c, x, y) => { disc(c, x - 6, y - 11, 11, 11, '#24243a'); disc(c, x - 6, y - 11, 10, 10, '#e8782a'); R(c, x - 16, y - 11, 21, 1, '#24243a'); R(c, x - 6, y - 21, 1, 21, '#24243a'); for (let i = -7; i <= 7; i++) { R(c, x - 13 + (i * i >> 4), y - 11 + i, 1, 1, '#24243a'); R(c, x + 1 - (i * i >> 4), y - 11 + i, 1, 1, '#24243a'); } R(c, x + 6, y - 7, 13, 8, '#24243a'); R(c, x + 7, y - 6, 6, 6, '#8a4a2a'); R(c, x + 7, y - 3, 11, 3, '#a8603a'); R(c, x + 7, y - 1, 11, 1, '#f0e0c0'); },
  4: (c, x, y) => { predinho(c, x - 18, y, 17, '#8a96b0'); predinho(c, x - 9, y, 27, '#77849e'); predinho(c, x, y, 21, '#a0aac0'); predinho(c, x + 9, y, 31, '#6a7690'); },
  5: (c, x, y) => { disc(c, x, y - 2, 19, 5, '#24243a'); disc(c, x, y - 2, 18, 4, '#58c8f0'); R(c, x + 8, y - 24, 3, 22, '#8a94a4'); R(c, x + 6, y - 26, 9, 3, '#c8483a'); for (let i = 0; i < 26; i++) { const px = x + 8 - i, py = y - 22 + Math.round(i * .7 + Math.sin(i / 4) * 2); R(c, px, py, 2, 4, '#f8c830'); R(c, px, py, 2, 1, '#c89820'); } disc(c, x - 10, y - 12, 7, 4, '#e8404a'); R(c, x - 10, y - 11, 1, 9, '#8a6a4a'); R(c, x - 12, y - 16, 4, 1, '#ffffff'); },
  6: (c, x, y) => { predinho(c, x - 16, y, 22, '#c8a890'); predinho(c, x - 7, y, 29, '#8aa8a0'); predinho(c, x + 2, y, 18, '#a0aac0'); R(c, x + 14, y - 8, 3, 9, '#7a4a30'); disc(c, x + 15, y - 14, 8, 8, '#2f8a50'); disc(c, x + 13, y - 16, 5, 5, '#6cc46a'); }
};

// o fundo do mapa: campos, o lago de Furnas, cafezais, árvores e as estradas (guardado pronto)
let _regiaoCv = null, _regiaoDe = '';
REPINTAR.push(() => { _regiaoCv = null; });
function fundoRegiao() {
  const nt = isNight(), de = EX + (nt ? 'n' : 'd');
  if (_regiaoCv && _regiaoDe === de) return _regiaoCv;
  const cv2 = document.createElement('canvas'), HH = EX + 112; cv2.width = W; cv2.height = HH; const c = cv2.getContext('2d');
  R(c, 0, 0, W, HH, nt ? '#3f6e62' : '#8ad89a');
  const rnd = (i, m) => Math.abs((i * 7919 + (i * i % 251) * 104729) % m);
  for (let i = 0; i < 46; i++) disc(c, rnd(i, W), rnd(i + 91, HH), 10 + rnd(i, 22), 4 + rnd(i + 3, 9), i % 2 ? (nt ? '#467868' : '#9ce2a6') : (nt ? '#386458' : '#7acc8c'));
  const estradas = Object.keys(ROTAS).map(i => trechoRegiao(ROTAS[i][ROTAS[i].length - 2], +i)), cidades = Object.keys(REGIAO).map(i => pontoRegiao(+i));
  const livre = (x, y, r) => !cidades.some(([a, b]) => Math.abs(x - a) < 28 + r && y > b - 30 - r && y < b + 16 + r) && !estradas.some(e => e.some(([a, b]) => Math.abs(x - a) < 6 + r && Math.abs(y + EX - b - EX) < 6 + r));
  const lx = W - 22, ly = Math.round(HH * .12);   // o lago de Furnas
  [[0, 0, 26, 12], [-18, 8, 14, 7], [12, 12, 18, 10], [-4, -10, 12, 7]].forEach(([dx, dy, rx, ry]) => disc(c, lx + dx, ly + dy, rx + 2, ry + 2, '#d8c890'));
  [[0, 0, 26, 12], [-18, 8, 14, 7], [12, 12, 18, 10], [-4, -10, 12, 7]].forEach(([dx, dy, rx, ry]) => disc(c, lx + dx, ly + dy, rx, ry, nt ? '#2a5a8a' : '#58b8e8'));
  [[-8, -2], [8, 8], [-16, 9]].forEach(([dx, dy]) => R(c, lx + dx, ly + dy, 5, 1, '#c8ecff'));
  R(c, lx - 2, ly + 3, 10, 3, '#8a4a2a'); R(c, lx + 2, ly - 5, 1, 8, '#4a3020'); for (let i = 0; i < 6; i++) R(c, lx + 3, ly - 5 + i, 6 - i, 1, '#ffffff');
  for (let i = 0; i < 9; i++) { const x = 10 + rnd(i + 5, W - 50), y = 12 + rnd(i + 40, HH - 30); if (!livre(x + 14, y + 4, 12)) continue; for (let j = 0; j < 3; j++) { R(c, x, y + j * 5 + 2, 30, 2, '#b88a5a'); for (let k = 0; k < 30; k += 5) disc(c, x + k + 2, y + j * 5, 2, 2, nt ? '#245040' : '#2f8a50'); } }
  for (let i = 0; i < 260; i++) { const x = 4 + rnd(i * 3 + 1, W - 8), y = 8 + rnd(i * 5 + 2, HH - 12); if (!livre(x, y - EX, 2) || Math.hypot(x - lx, y - ly) < 34) continue; R(c, x - 1, y - 2, 2, 4, '#7a4a30'); disc(c, x, y - 5, 4, 4, nt ? '#1c4a3a' : '#2f8a50'); disc(c, x - 1, y - 6, 2, 2, nt ? '#347058' : '#6cc46a'); }
  c.save(); c.translate(0, EX);
  const pintar = (r, cor) => estradas.forEach(e => e.forEach(([x, y]) => disc(c, Math.round(x), Math.round(y), r, r, cor)));
  pintar(5, '#f0e6c8'); pintar(3, nt ? '#4a4e60' : '#6a6e7a');
  estradas.forEach(e => e.forEach(([x, y], n) => { if (n % 4 < 2) R(c, Math.round(x), Math.round(y), 1, 1, '#f8d95e'); }));
  c.restore();
  _regiaoCv = cv2; _regiaoDe = de; return cv2;
}
function placaNome(c, texto, cx, y, fundo, cor) {
  const w = Font.width(texto) + 8, x = Math.round(clamp(cx - w / 2, 2, W - w - 2));
  R(c, x, y, w, 13, '#24243a'); R(c, x + 1, y + 1, w - 2, 11, fundo); Font.draw(c, texto, x + 4, y + 3, cor);
}
const estrelinha = (c, x, y) => { disc(c, x, y, 6, 6, '#24243a'); disc(c, x, y, 5, 5, '#f8c830'); R(c, x - 3, y - 1, 7, 2, '#fff6c0'); R(c, x - 1, y - 3, 2, 7, '#fff6c0'); };
const aviso = (c, x, y) => { R(c, x - 8, y - 6, 17, 12, '#24243a'); R(c, x - 7, y - 5, 15, 10, '#ffffff'); for (let i = 0; i < 6; i++) { R(c, x - 7 + i, y - 5 + i, 2, 1, '#e8407a'); R(c, x + 6 - i, y - 5 + i, 2, 1, '#e8407a'); } disc(c, x + 8, y - 6, 4, 4, '#e8303a'); R(c, x + 8, y - 8, 1, 3, '#ffffff'); R(c, x + 8, y - 4, 1, 1, '#ffffff'); };
function nuvens(c, y0, passo, alfa) { c.globalAlpha = alfa; for (let i = 0; i < 4; i++) { const x = ((i * 83 + T * passo) % (W + 70)) - 35, y = y0 + (i * 47) % Math.max(20, EX); disc(c, x, y, 14, 5, '#ffffff'); disc(c, x + 9, y - 3, 10, 6, '#ffffff'); disc(c, x - 9, y + 1, 9, 4, '#ffffff'); } c.globalAlpha = 1; }

function drawRegiao(c) {
  const v = viagem; R(c, 0, -EX, W, EX + 112, '#8ad89a'); c.drawImage(fundoRegiao(), 0, -EX);
  const i = v.cidade, rota = rotaAte(i);
  rota.forEach(([x, y], n) => { if ((n + (T >> 3)) % 4 < 2) disc(c, Math.round(x), Math.round(y), 2, 2, '#ff4a80'); });   // a estrada escolhida vai andando
  [6, 5, 3, 1, -1, 0, 2, 4].forEach(k => {
    const [x, y] = pontoRegiao(k), sel = k === i, lugares = v.lugares.filter(l => areaDe(l) === k);
    if (sel) { c.globalAlpha = .55 + .25 * Math.sin(T / 10); disc(c, x, y - (compacto() ? 0 : 6), compacto() ? 16 : 30, compacto() ? 10 : 18, '#fff6a0'); c.globalAlpha = 1; }
    if (compacto()) { disc(c, x, y, 5, 5, '#24243a'); disc(c, x, y, 4, 4, '#ffffff'); disc(c, x, y, 2, 2, '#e8407a'); }   // deitado: só o ponto e o nome
    else { disc(c, x, y + 1, 21, 5, 'rgba(20,70,50,.3)'); ICONE_CIDADE[k](c, x, y); }
    placaNome(c, nomeDaCidade(k), x, y + 4, sel ? '#e8407a' : '#2a7a4a', '#ffffff');
    if (S && S.visited && k >= 0 && lugares.some(l => S.visited[l.id])) estrelinha(c, x - 20, y - 18);
    if (v.convite && lugares.some(l => l.id === v.convite)) aviso(c, x + 22, y - 20 - Math.round(Math.abs(Math.sin(T / 14)) * 4));
  });
  const k = Math.min(1, (T - v.t0) / 34), p = rota[Math.round(k * (rota.length - 1))], q = rota[Math.min(rota.length - 1, Math.round(k * (rota.length - 1)) + 2)];
  if (i >= 0) drawCarrinho(c, p[0], p[1] + (compacto() ? -4 : 4), k >= 1 ? 'lado' : q[0] < p[0] ? 'volta' : 'lado');
  else { const [x, y] = pontoRegiao(-1); drawCarrinho(c, x + 32, y + (compacto() ? 4 : 22), 'volta'); }
  nuvens(c, -EX + 8, .12, .5);
}
function textoRegiao() {
  const v = viagem, i = v.cidade, q = TOWN.areas[i];
  return [nomeDaCidade(i), i < 0 ? 'Nossa cidade: casa, família e aulas.' : q[7] + ' km de Alfenas, ' + horasDe(q[8]) + ' de estrada.'];
}
// a cidade mais próxima naquela direção
function cidadeNaDirecao(de, tecla) {
  const [dx, dy] = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[tecla], [x, y] = pontoRegiao(de); let melhor = null, custo = 1e9;
  Object.keys(REGIAO).map(Number).forEach(k => { const [a, b] = pontoRegiao(k), ax = (a - x) * dx + (b - y) * dy, lado = Math.abs((a - x) * dy) + Math.abs((b - y) * dx); if (ax > 4 && ax + lado * 1.6 < custo) { custo = ax + lado * 1.6; melhor = k; } });
  return melhor;
}
const toqueNaRegiao = (x, y) => Object.keys(REGIAO).map(Number).map(k => { const [a, b] = pontoRegiao(k); return [k, Math.hypot((x - a) * .7, y - (b - 4))]; }).filter(([, d]) => d < 24).sort((a, b) => a[1] - b[1]).map(([k]) => k)[0];

// ---------- a telinha da cidade: cada lugar é uma casa grande na rua ----------
const NOMES_CARTAO = { nana: 'NANÁ E SILAS', simone: 'TIA SIMONE', pouso: 'ANA ALICE', casaro: 'TIA RÔ E TIO JU', binho: 'TIO BINHO', vovosil: 'VOVÓ SIL E VOVÔ IVO', laranjais: 'THERMAS DOS LARANJAIS', agnaldo: 'LOJA DO TIO AGNALDO' };
const nomeCartao = id => id.startsWith('tur_') ? 'PASSEAR NA CIDADE' : NOMES_CARTAO[id] || nomeCurto(id);
const lugaresDaCidade = () => viagem.lugares.filter(l => areaDe(l) === viagem.cidade).sort((a, b) => (b.id.startsWith('tur_') ? 1 : 0) - (a.id.startsWith('tur_') ? 1 : 0));
const botaoMapa = () => [3, -EX + 3, 46, 18];
const botaoZoom = k => [218 - k * 23, -EX + 2, 20, 20];   // 0: aproximar, 1: afastar
function drawBotaoMapa(c) {
  const [x, y, w, h] = botaoMapa(); R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, '#fffaf0');
  for (let i = 0; i < 5; i++) R(c, x + 5 + i, y + 9 - i, 1, 1 + i * 2, '#e8407a'); Font.draw(c, 'MAPA', x + 14, y + 5, '#303040');
}
// Alfenas em ruas, de cima para baixo: o centro da família fica no meio
const RUAS_ALFENAS = [
  ['AULAS E SAÚDE', ['piscina', 'musica', 'ingles', 'clube', 'academia', 'consultorio', 'hospital']],
  ['CASAS DA FAMÍLIA', ['tia_te', 'jhow', 'edilene', 'kadu', 'nany', 'napoliana', 'casaamalia', 'casaedson', 'casapetrous', 'dede', 'decor', 'distrib']],
  ['PERTINHO DE CASA', ['voinha', 'bisavo', 'bar', 'thamirez', 'rayssa']],
  ['CENTRO', ['praca', 'saopedro', 'pizzaria', 'parque', 'feira', 'museu', 'cultura', 'unifenas']],
  ['PASSEIOS', []]   // e tudo o que não está acima
];
function cartoes() {
  const v = viagem, L = lugaresDaCidade(), n = Math.max(1, L.length);
  if (v.cidade >= 0) {   // cidades pequenas: cabe tudo na tela
    const topo = -EX + (compacto() ? 24 : Math.min(96, Math.round((EX + 112) * .38))), alt = 110 - topo;
    const cols = compacto() ? n : n === 1 ? 1 : 2, lin = Math.ceil(n / cols), h = Math.floor(alt / lin), w = Math.floor(236 / cols);
    return { topo, max: 0, placas: [], L: L.map((l, k) => { const sozinho = k === n - 1 && cols === 2 && n % 2 === 1; return { l, r: [2 + (sozinho ? (236 - w) >> 1 : (k % cols) * w), topo + Math.floor(k / cols) * h, w, h] }; }) };
  }
  const topo = -EX + 24, cols = v.perto ? 2 : 3, w = Math.floor(236 / cols), h = v.perto ? 108 : 68, placas = [], lista = [], ja = RUAS_ALFENAS.flatMap(q => q[1]);
  let y = 0;
  RUAS_ALFENAS.forEach(([nome, ids]) => {
    const rua = ids.length ? ids.map(id => L.find(l => l.id === id)).filter(Boolean) : L.filter(l => !ja.includes(l.id)); if (!rua.length) return;
    placas.push([nome, y]); y += 17;
    rua.forEach((l, k) => { const naLinha = Math.min(cols, rua.length - Math.floor(k / cols) * cols), sobra = (236 - naLinha * w) >> 1; lista.push({ l, y: y + Math.floor(k / cols) * h, x: 2 + sobra + (k % cols) * w }); });
    y += Math.ceil(rua.length / cols) * h;
  });
  const max = Math.max(0, y - (111 - topo)), rola = clamp(v.rola || 0, 0, max);
  return { topo, max, placas: placas.map(([nome, p]) => [nome, topo + p - rola]), L: lista.map(q => ({ l: q.l, r: [q.x, topo + q.y - rola, w, h] })) };
}
// rola a rua até o lugar marcado aparecer
function mostrarNaTela(l) {
  const v = viagem; if (!v || v.tela !== 'cidade' || v.cidade >= 0) return;
  const { L, topo, max } = cartoes(), q = L.find(q => q.l === l); if (!q) return;
  const [, y, , h] = q.r; if (y < topo + 4) v.rola = clamp(v.rola - (topo - y) - 17, 0, max); else if (y + h > 111) v.rola = clamp(v.rola + (y + h - 111) + 8, 0, max);
}
function drawCartao(c, l, r) {
  const v = viagem, [x, y, w, h] = r, sel = l === v.sel, nt = isNight(), s = h >= 92 && w >= 100 ? 2 : 1, meio = x + (w >> 1), chao = y + h - 22;
  R(c, x, chao, w, 5, '#d6cdb8'); R(c, x, chao + 5, w, 12, nt ? '#4a4e60' : '#6a6e7a'); for (let a = x + 4; a < x + w - 6; a += 16) R(c, a, chao + 10, 8, 2, '#f8d95e');
  if (sel) { c.globalAlpha = .45 + .2 * Math.sin(T / 9); disc(c, meio, chao - 16 * s, 30 * s, 22 * s, '#fff6a0'); c.globalAlpha = 1; }
  disc(c, meio, chao, 24 * s, 4 * s, 'rgba(20,70,50,.3)');
  if (w >= 100) { arvoreGBA(c, x + 16, chao + 1); arvoreGBA(c, x + w - 18, chao + 1); }
  c.save(); c.translate(meio - 24 * s, chao - 33 * s); c.scale(s, s); c.beginPath(); c.rect(-10, -22, 68, 55); c.clip();   // o corte esconde a plaquinha pequena
  if (PREDIOS[l.id]) PREDIOS[l.id](c, 0, 0); else if (l.id === 'praca') { arvoreGBA(c, 4, 26); arvoreGBA(c, 44, 26); disc(c, 24, 28, 18, 6, '#8a94a4'); disc(c, 24, 27, 15, 4, '#5ab4e8'); R(c, 22, 14, 5, 13, '#e8e4c8'); disc(c, 24, 14, 8, 3, '#c8d0da'); for (let i = -1; i <= 1; i++) R(c, 24 + i * 6, 6 + Math.abs(i) * 4 + ((T >> 3) & 1), 2, 5, '#c8ecff'); } else { arvoreGBA(c, 8, 30); arvoreGBA(c, 40, 30); R(c, 16, 6, 18, 2, '#8a5a3a'); [17, 32].forEach(a => R(c, a, 8, 1, 24, '#8a5a3a')); [21, 28].forEach(a => R(c, a, 8, 1, 17, '#6a6a7a')); R(c, 20, 25, 10, 3, '#e8404a'); }
  c.restore();
  const linhas = Font.wrap(nomeCartao(l.id), w - 10).slice(0, 2), pw = Math.max(...linhas.map(t => Font.width(t))) + 8, ph = linhas.length * 9 + 5, px = Math.round(clamp(meio - pw / 2, 2, W - pw - 2)), py = chao + 4;
  R(c, px, py, pw, ph, '#24243a'); R(c, px + 1, py + 1, pw - 2, ph - 2, sel ? '#ffd4e6' : '#fffaf0'); linhas.forEach((t, n) => Font.draw(c, t, Math.round(px + (pw - Font.width(t)) / 2), py + 3 + n * 9, sel ? '#8a1a48' : '#303040'));
  if (S && S.visited && S.visited[l.id]) estrelinha(c, meio + 24 * s - 2, chao - 30 * s);
  if (v.convite === l.id) aviso(c, meio - 24 * s, chao - 30 * s - Math.round(Math.abs(Math.sin(T / 14)) * 4));
  if (sel) setaDestino(c, meio, chao - 30 * s - Math.round(Math.abs(Math.sin(T / 12)) * 5) + 6);
}
function drawCidadeTela(c) {
  const v = viagem, i = v.cidade, nt = isNight(), { topo, L, placas, max } = cartoes(), grama = nt ? '#3f6e62' : '#8ad89a';
  if (i < 0) {
    R(c, 0, -EX, W, EX + 112, grama);
    c.save(); c.beginPath(); c.rect(0, topo, W, 112 - topo); c.clip();
    for (let k = 0; k < 40; k++) { const y = topo + (((k * 97 - (v.rola || 0)) % 420) + 420) % 420 - 20; disc(c, (k * 61) % W, y, 16, 5, nt ? '#386458' : '#7acc8c'); }
    placas.forEach(([nome, y]) => { const w = Font.width(nome) + 12, x = (W - w) >> 1; R(c, 0, y + 8, W, 1, nt ? '#2c5048' : '#68b87c'); R(c, x - 1, y + 2, w + 2, 14, '#24243a'); R(c, x, y + 3, w, 12, '#2a7a4a'); Font.draw(c, nome, x + 6, y + 5, '#ffffff'); });
    L.forEach(({ l, r }) => { if (r[1] < 112 && r[1] + r[3] > topo) drawCartao(c, l, r); });
    c.restore();
    R(c, 0, -EX, W, 24, '#2a7a4a'); R(c, 0, -EX + 24, W, 1, '#24243a'); Font.draw(c, 'ALFENAS', 58, -EX + 9, '#ffffff');
    [0, 1].forEach(k => { const [x, y, w, h] = botaoZoom(k), fim = !k && v.perto; R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, '#fffaf0'); const cor = fim ? '#b8b8c8' : '#303040'; R(c, x + 5, y + 9, 10, 2, cor); if (!k) R(c, x + 9, y + 5, 2, 10, cor); });
    if (max) { const alt = 111 - topo, t = Math.max(14, Math.round(alt * alt / (alt + max))), y = topo + Math.round((alt - t) * (v.rola || 0) / max); R(c, 236, y, 3, t, '#24243a'); R(c, 237, y + 1, 1, t - 2, '#fffaf0'); }
  } else {
    for (let y = -EX; y < 112; y += 4) { const k = (y + EX) / (EX + 112); R(c, 0, y, W, 4, nt ? (k < .2 ? '#141c46' : '#222c5c') : (k < .2 ? '#8cd0f4' : '#bfe8fa')); }
    if (nt) for (let s = 0; s < 24; s++) R(c, (s * 67) % W, -EX + (s * 29) % Math.max(30, topo + EX - 10), 1, 1, (s + (T >> 5)) % 5 ? '#fff8c8' : '#8a90b8');
    nuvens(c, -EX + 18, .1, nt ? .15 : .85);
    R(c, 0, topo - 6, W, 112 - topo + 6, grama); disc(c, 30, topo - 4, 60, 9, nt ? '#346056' : '#74c886'); disc(c, 200, topo - 4, 80, 12, nt ? '#346056' : '#74c886');
    if (!compacto()) { c.save(); c.translate(W / 2, topo - 2); const s = topo + EX > 84 ? 2 : 1; c.scale(s, s); ICONE_CIDADE[i](c, 0, 0); c.restore(); }
    const titulo = nomeDaCidade(i), tw = Font.width(titulo) + 10, tx = compacto() ? W - tw - 4 : Math.round((W - tw) / 2), ty = -EX + (compacto() ? 5 : 24);
    R(c, tx - 1, ty - 1, tw + 2, 15, '#24243a'); R(c, tx, ty, tw, 13, '#2a7a4a'); Font.draw(c, titulo, tx + 5, ty + 3, '#ffffff');
    L.forEach(({ l, r }) => drawCartao(c, l, r));
  }
  drawBotaoMapa(c);
}

// ---------- a viagem: a estrada sobe ou desce, conforme o lado em que o destino fica no mapa ----------
const PASSA_POR = { 1: [['PARAGUAÇU', .3]], 4: [['POUSO ALEGRE', .35]] };   // cidades do caminho
const ACHAVEIS = {   // o que dá para achar na beira da estrada
  vaca: 'Uma vaquinha! Muuu!', cavalo: 'Um cavalo! Pocotó, pocotó.', ipe: 'Ipê florido! Que lindo.', tucano: 'Um tucano de bico laranja!', balao: 'Um balão lá no céu!',
  cachorro: 'Um cachorrinho abanando o rabo!', capivara: 'Uma capivara tomando sol!', caminhao: 'Caminhão! Buzina pra gente, moço.'
};
const acaso = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const xDaRua = w => Math.round(120 + 24 * Math.sin(w / 120) + 9 * Math.sin(w / 47));
// onde o carro fica na tela, e a altura de um ponto da estrada (w) na tela
const yDoCarro = v => v.sobe ? 112 - (compacto() ? 14 : Math.round((EX + 112) * .24)) : -EX + Math.max(52, Math.round((EX + 112) * .34));
const yNaTela = (v, w) => yDoCarro(v) + (v.sobe ? v.d - w : w - v.d);
function desenharAchado(c, tipo, x, y) {
  disc(c, x, y + 1, 11, 3, 'rgba(20,60,40,.25)');
  if (tipo === 'vaca') { R(c, x - 9, y - 11, 17, 9, '#24243a'); R(c, x - 8, y - 10, 15, 7, '#ffffff'); R(c, x - 5, y - 9, 5, 4, '#24243a'); R(c, x + 6, y - 15, 8, 8, '#24243a'); R(c, x + 7, y - 14, 6, 6, '#ffffff'); R(c, x + 10, y - 11, 4, 3, '#f8b0b0'); [-7, -3, 3, 6].forEach(a => R(c, x + a, y - 3, 2, 4, '#24243a')); }
  else if (tipo === 'cavalo') { R(c, x - 9, y - 11, 16, 8, '#8a5028'); R(c, x + 4, y - 18, 5, 10, '#8a5028'); R(c, x + 6, y - 19, 8, 5, '#8a5028'); R(c, x + 3, y - 18, 2, 9, '#3a2010'); R(c, x - 12, y - 11, 3, 8, '#3a2010'); [-8, -4, 2, 5].forEach(a => R(c, x + a, y - 3, 2, 4, '#5a3418')); }
  else if (tipo === 'cachorro') { const r = (T >> 3) & 1; R(c, x - 6, y - 8, 11, 6, '#c8955a'); R(c, x + 3, y - 13, 7, 7, '#c8955a'); R(c, x + 3, y - 13, 2, 4, '#8a5a30'); R(c, x + 8, y - 11, 1, 1, '#24243a'); R(c, x - 8, y - 11 + r, 2, 4, '#c8955a'); [-5, 2].forEach(a => R(c, x + a, y - 2, 2, 3, '#8a5a30')); }
  else if (tipo === 'capivara') { disc(c, x - 2, y - 6, 9, 6, '#a87a4a'); disc(c, x + 7, y - 10, 5, 5, '#a87a4a'); R(c, x + 6, y - 16, 2, 2, '#7a5430'); R(c, x + 10, y - 9, 3, 3, '#7a5430'); R(c, x + 8, y - 11, 1, 1, '#24243a'); [-7, 2].forEach(a => R(c, x + a, y - 1, 3, 2, '#7a5430')); }
  else if (tipo === 'ipe') { R(c, x - 2, y - 9, 4, 9, '#7a4a30'); [[0, -19, 10], [-7, -14, 7], [7, -14, 7]].forEach(([a, b, r]) => disc(c, x + a, y + b, r, r - 2, '#f8c830')); [[-4, -21], [3, -17], [-8, -13], [7, -15]].forEach(([a, b]) => R(c, x + a, y + b, 2, 2, '#fff2a0')); for (let i = 0; i < 4; i++) R(c, x - 9 + i * 6, y + 1 + (i & 1) * 2, 2, 1, '#f8c830'); }
  else if (tipo === 'tucano') { const a = (T >> 4) & 1; disc(c, x, y - 14, 7, 6, '#24243a'); R(c, x + 2, y - 17, 5, 5, '#ffffff'); R(c, x + 6, y - 17, 9, 4, '#f8902a'); R(c, x + 12, y - 16, 3, 3, '#e8402a'); R(c, x - 8, y - 16 - a * 4, 8, 3 + a * 2, '#3a3a50'); R(c, x + 3, y - 16, 2, 2, '#24243a'); }
  else if (tipo === 'balao') { const a = Math.round(Math.sin(T / 20) * 3); disc(c, x, y - 24 + a, 10, 11, '#24243a'); disc(c, x, y - 24 + a, 9, 10, '#e8407a'); R(c, x - 2, y - 33 + a, 4, 19, '#f8c830'); R(c, x - 3, y - 9 + a, 7, 5, '#8a5a30'); R(c, x - 3, y - 14 + a, 1, 5, '#24243a'); R(c, x + 3, y - 14 + a, 1, 5, '#24243a'); }
  else { R(c, x - 8, y - 27, 17, 28, '#24243a'); R(c, x - 7, y - 26, 15, 19, '#e8b030'); R(c, x - 7, y - 26, 15, 2, '#f8d870'); R(c, x - 6, y - 5, 13, 5, '#d8302c'); R(c, x - 4, y - 4, 9, 2, '#9ac8e8'); [-9, 8].forEach(a => { R(c, x + a, y - 22, 2, 6, '#101018'); R(c, x + a, y - 8, 2, 6, '#101018'); }); }
}
function enfeite(c, tipo, x, y, n) {
  if (tipo === 0 || tipo === 1) arvoreGBA(c, x, y, n);
  else if (tipo === 2) { R(c, x - 14, y - 12, 30, 14, '#b88a5a'); for (let i = -12; i <= 12; i += 8) { disc(c, x + i + 2, y - 10, 4, 3, '#2f8a50'); disc(c, x + i + 2, y - 3, 4, 3, '#2f8a50'); R(c, x + i + 1, y - 11, 1, 1, '#d8302c'); R(c, x + i + 4, y - 3, 1, 1, '#d8302c'); } }
  else if (tipo === 3) { casinha(c, x, y, ['#fbe4e4', '#e4ecf6', '#f8ecd4', '#e8f0e4'][n % 4], ['#c8483a', '#5a7a9a', '#a8683c', '#7a8a5a'][(n >> 2) % 4]); }
  else if (tipo === 4) { disc(c, x, y - 3, 8, 4, '#8a94a4'); disc(c, x - 2, y - 4, 4, 2, '#b8c0cc'); }
  else florzinhas(c, x - 8, y - 2);
}
function drawEstrada(c) {
  const v = viagem, nt = isNight(), base = yDoCarro(v), cidade = v.area >= 0;
  const wDe = y => v.sobe ? v.d + base - y : v.d + y - base, agua = w => v.ponte && w > v.ponte && w < v.ponte + 130;
  for (let y = -EX; y < 112; y += 2) {
    const w = wDe(y), a = agua(w), x = xDaRua(w), m = Math.floor(w / 2);
    R(c, 0, y, W, 2, a ? (nt ? '#2a5a8a' : '#58b8e8') : nt ? (Math.floor(w / 46) & 1 ? '#3a665a' : '#3f6e62') : (Math.floor(w / 46) & 1 ? '#84d294' : '#8ad89a'));
    if (a && (Math.floor(w) % 22 < 2)) { R(c, (m * 37) % 70, y, 9, 1, '#c8ecff'); R(c, 170 + (m * 53) % 60, y, 9, 1, '#c8ecff'); }
    R(c, x - 36, y, 72, 2, a ? '#c8b090' : '#e8dcb8'); R(c, x - 32, y, 64, 2, nt ? '#4a4e60' : '#6a6e7a');
    R(c, x - 29, y, 2, 2, '#e8e8f0'); R(c, x + 27, y, 2, 2, '#e8e8f0');
    if (((Math.floor(w) % 26) + 26) % 26 < 13) R(c, x - 1, y, 3, 2, '#f8d95e');
    if (a) { R(c, x - 37, y, 3, 2, '#8a5a3a'); R(c, x + 34, y, 3, 2, '#8a5a3a'); if (((Math.floor(w) % 18) + 18) % 18 < 3) { R(c, x - 39, y, 7, 2, '#5a3a22'); R(c, x + 32, y, 7, 2, '#5a3a22'); } }
  }
  // árvores, cafezais e casas dos dois lados, desenhados de cima para baixo
  const w1 = Math.min(wDe(-EX - 30), wDe(150)), w2 = Math.max(wDe(-EX - 30), wDe(150)), k1 = Math.floor(w1 / 24), k2 = Math.ceil(w2 / 24);
  for (let i = 0; i <= k2 - k1; i++) {
    const k = v.sobe ? k2 - i : k1 + i, w = k * 24, y = Math.round(yNaTela(v, w)); if (agua(w) || agua(w - 24) || agua(w + 24)) continue;
    const urbano = !cidade || w < 150 || w > v.total - 190 || v.via.some(([, f]) => Math.abs(w - v.total * f) < 90);
    [-1, 1].forEach(lado => [0, 1].forEach(col => {
      const n = k * 4 + (lado > 0 ? 2 : 0) + col, h = acaso(n); if (h > (col ? .85 : .7)) return;
      const tipo = urbano ? (h < .42 ? 3 : h < .6 ? 0 : 5) : h < .34 ? 0 : h < .5 ? 2 : h < .56 ? 3 : h < .62 ? 4 : h < .68 ? 5 : 1;
      const x = xDaRua(w) + lado * (52 + col * 38 + Math.round(acaso(n + 7) * 14)); if (x < 6 || x > W - 6) return;
      enfeite(c, tipo, x, y + Math.round(acaso(n + 3) * 10), Math.abs(n));
    }));
  }
  // coisas para achar
  v.coisas.forEach(q => {
    const y = Math.round(yNaTela(v, q.w)); if (y < -EX - 40 || y > 150) { q.tela = null; return; }
    const x = q.tipo === 'caminhao' ? xDaRua(q.w) + (v.sobe ? -15 : 15) : xDaRua(q.w) + q.lado * (q.tipo === 'balao' || q.tipo === 'tucano' ? 68 : 48);
    q.tela = [x, y - 10];
    if (!q.achado) { c.globalAlpha = .5 + .35 * Math.sin(T / 8); disc(c, x, y - 10, 15, 13, '#fff6a0'); c.globalAlpha = 1; }
    desenharAchado(c, q.tipo, x, y);
    if (q.achado) c.drawImage(ICON.heart, x - 4, y - 36 - Math.min(8, (T - q.achado) / 3));
  });
  // placas na beira da estrada
  v.placas.forEach(([w, texto, lado]) => { const y = Math.round(yNaTela(v, w)); if (y < -EX - 20 || y > 130) return; const tw = Font.width(texto) + 8, x = Math.round(clamp(xDaRua(w) + lado * 40 - (lado < 0 ? tw : 0), 2, W - tw - 2)); R(c, x + 3, y, 2, 10, '#6a6a78'); R(c, x + tw - 5, y, 2, 10, '#6a6a78'); R(c, x - 1, y - 14, tw + 2, 15, '#24243a'); R(c, x, y - 13, tw, 13, '#2a7a4a'); Font.draw(c, texto, x + 4, y - 10, '#ffffff'); });
  // a chegada: o desenho da cidade (ou a casa visitada) e o portal
  const yf = Math.round(yNaTela(v, v.total + (v.sobe ? (compacto() ? 44 : 62) : 74))), alto = compacto() && v.sobe ? 22 : 36;   // o portal fica um pouco à frente do carro
  if (yf > -EX - 60 && yf < 175) {
    const x = xDaRua(v.total + 40), lado = x > 120 ? -1 : 1;
    if (v.casaFim) { const px = Math.round(clamp(x + lado * 62, 30, W - 30)); if (PREDIOS[v.casaFim]) { c.save(); c.translate(px - 24, yf - 30); c.beginPath(); c.rect(-10, -22, 68, 55); c.clip(); PREDIOS[v.casaFim](c, 0, 0); c.restore(); } setaDestino(c, px, yf - 30 - Math.round(Math.abs(Math.sin(T / 12)) * 5)); }
    else {
      const px = Math.round(clamp(x + lado * 72, 34, W - 34)); c.save(); c.translate(px, yf + 4); c.scale(2, 2); ICONE_CIDADE[v.volta ? -1 : v.area](c, 0, 0); c.restore();
      const t = v.volta ? 'DE VOLTA A ALFENAS' : 'BEM-VINDO A ' + nomeDaCidade(v.area), tw = Font.width(t) + 12, bx = Math.round(clamp(x - tw / 2, 3, W - tw - 3));
      R(c, x - 39, yf - 24, 5, 28, '#24243a'); R(c, x + 34, yf - 24, 5, 28, '#24243a'); R(c, bx - 1, yf - alto - 1, tw + 2, 17, '#24243a'); R(c, bx, yf - alto, tw, 15, '#e8407a'); Font.draw(c, t, bx + 6, yf - alto + 4, '#ffffff');
    }
  }
  // o nosso carro, visto de cima, na mão direita
  const cx = xDaRua(v.d) + (v.sobe ? 15 : -15), balanco = (T >> 3) & 1;
  c.save(); c.translate(cx, base + balanco); c.scale(2, 2); drawCarrinho(c, 0, 0, v.sobe ? 'cima' : 'baixo'); c.restore();
  if (v.rapido) for (let i = 0; i < 4; i++) R(c, cx - 14 + i * 9, base + (v.sobe ? 14 : -48) + ((T * 3 + i * 7) % 12), 2, 10, '#ffffff');
  if (nt) R(c, 0, -EX, W, EX + 112, 'rgba(10,14,50,.22)');
  drawTempoRua(c, 0, -EX, W, EX + 112);
  drawFaixaDaViagem(c);
  box(c, 0, 112, W, 48);
  const fala = T < v.ditoAte ? v.dito : v.titulo;
  if (S.letra) { legendaGrande(c, fala, 'B: chegar'); return; }
  Font.wrap(fala, 222).slice(0, 2).forEach((t, i) => Font.draw(c, t, 10, 121 + i * 10, T < v.ditoAte ? '#8a1a48' : '#303040'));
  Font.draw(c, 'Toque no que aparecer na estrada!', 10, 141, '#6a6a88');
  Font.draw(c, v.rapido ? 'Toque aqui: devagar.  B: chegar' : 'Toque aqui: correr.  B: chegar', 10, 150, '#b0306a');
}
// em cima: de onde para onde, o quanto falta e os achados
function drawFaixaDaViagem(c) {
  const v = viagem, y = -EX + 3, f = Math.min(1, v.d / v.total);
  R(c, 3, y, 234, 24, '#24243a'); R(c, 4, y + 1, 232, 22, '#fffaf0');
  const nome = v.volta ? 'Voltando para casa' : v.area >= 0 ? 'Alfenas para ' + nomeDaCidade(v.area) : 'Passeio em Alfenas';
  Font.draw(c, nome, 9, y + 4, '#303040');
  if (v.area >= 0) { const falta = Math.ceil(v.km * (1 - f)) + ' km'; Font.draw(c, falta, 231 - Font.width(falta), y + 4, '#b05a10'); }
  R(c, 10, y + 16, 220, 3, '#c8c8d8'); R(c, 10, y + 16, Math.round(220 * f), 3, '#e8407a');
  [[0], ...v.via.map(([, p]) => [v.volta ? 1 - p : p]), [1]].forEach(([p]) => { disc(c, 10 + Math.round(220 * p), y + 17, 3, 3, '#24243a'); disc(c, 10 + Math.round(220 * p), y + 17, 2, 2, '#ffffff'); });
  const px = 10 + Math.round(220 * f); R(c, px - 5, y + 13, 11, 6, '#24243a'); R(c, px - 4, y + 14, 9, 4, '#c6ccd6'); R(c, px - 4, y + 19, 2, 2, '#24243a'); R(c, px + 3, y + 19, 2, 2, '#24243a');
  if (v.achados) { const t = 'Achados: ' + v.achados, w = Font.width(t) + 8; R(c, 236 - w, y + 27, w + 1, 13, '#24243a'); R(c, 237 - w, y + 28, w - 1, 11, '#fff6c0'); Font.draw(c, t, 240 - w, y + 30, '#6a4a10'); }
}
function montarViagem(id, volta) {
  const area = cidadeDe(id), i = area ? TOWN.areas.indexOf(area) : -1, casa = TOWN.doors.find(d => d.id === 'casa'), alvo = TOWN.doors.find(d => d.id === id);
  const paraBaixo = i >= 0 ? REGIAO[i][0][1] > REGIAO[-1][0][1] : !!alvo && alvo.y > casa.y;
  const km = area ? area[7] : 0, dura = area ? 6000 + km * 32 : 3600, total = Math.round(dura * .07);
  const via = (PASSA_POR[i] || []).map(([n, f]) => [n, volta ? 1 - f : f]);
  const v = { estrada: true, escolhe: false, area: i, id, volta, km, total, d: 0, sobe: volta ? paraBaixo : !paraBaixo, via: PASSA_POR[i] || [], achados: 0, dito: '', ditoAte: 0, rapido: false, coisas: [], placas: [], titulo: volta ? 'Voltando para casa' : PLACE_NAMES[id] || '', casaFim: !area && !volta ? id : volta && !area ? 'casa' : null };
  const passa = via.map(([n, f]) => [n, f]);
  if (area) {
    const destino = volta ? 'ALFENAS' : nomeDaCidade(i);
    v.ponte = total > 640 && (i === 3 || i === 5 || i === 6) ? Math.round(total * .46) : 0;   // para o lado de Franca, a ponte sobre a represa
    v.placas.push([60, volta ? nomeDaCidade(i) : 'ALFENAS', -1], [Math.round(total * .18), destino + ' ' + Math.round(km * .82) + ' KM', 1]);
    if (total > 500) v.placas.push([Math.round(total * .66), destino + ' ' + Math.round(km * .34) + ' KM', -1]);
    passa.forEach(([n, f]) => v.placas.push([Math.round(total * f), n, 1]));
  }
  const tipos = Object.keys(ACHAVEIS);
  for (let w = 170, n = 0; w < total - 90; w += 105, n++) {
    if (v.ponte && w > v.ponte - 30 && w < v.ponte + 160) continue;
    v.coisas.push({ w: w + Math.round(acaso(n + Math.floor(Math.random() * 999)) * 30), tipo: tipos[Math.floor(Math.random() * tipos.length)], lado: n % 2 ? 1 : -1, achado: 0 });
  }
  return v;
}
function acharNaEstrada(x, y) {
  const v = viagem, q = v.coisas.find(q => !q.achado && q.tela && Math.hypot(x - q.tela[0], y - q.tela[1]) < 22); if (!q) return false;
  q.achado = T; v.achados++; v.dito = ACHAVEIS[q.tipo]; v.ditoAte = T + 110; sfx('heart'); burst('heart', 3, q.tela[0], q.tela[1]);
  return true;
}
async function viagemNaEstrada(id, volta) {
  viagem = montarViagem(id, volta);
  await fadeTo(1); mode = 'mapa'; await fadeTo(0);
  const v = viagem; let chegar = false;
  const tecla = k => { if (k === 'b') chegar = true; else { v.rapido = !v.rapido; sfx('ok'); } waiters.push(tecla); }; waiters.push(tecla);
  tapHandler = (x, y) => { if (y >= 112) press('a'); else acharNaEstrada(x, y); };
  let t0 = performance.now(), tick = 0;
  while (v.d < v.total && !chegar) {
    const t1 = performance.now(), dt = Math.min(120, t1 - t0); t0 = t1;
    v.d = Math.min(v.total, v.d + dt * .07 * (v.rapido ? 3 : 1));
    if (++tick % 9 === 0) tone(150 + (tick % 18), 0.12, 'triangle', 0.02);
    await wait(30);
  }
  v.d = v.total; v.rapido = false;
  { const i = waiters.indexOf(tecla); if (i >= 0) waiters.splice(i, 1); }
  tapHandler = null; sfx('good'); await wait(900);
  if (v.achados >= 3) { add({ diversao: Math.min(24, v.achados * 4), carinho: 6 }); await say('Que olho bom! A família achou ' + v.achados + ' coisas na estrada.'); await rewardStars('estrada', 1); }
}
