'use strict';
// ===== A vida das cidades: casas com o jeito de cada lugar, sobrados, prédios, supermercados, gente, placas e semáforos =====

// por cidade: cores das paredes e dos telhados, tipo de telhado e a mistura (c casa, s sobrado, p prédio)
const ESTILO = {
  'PARAGUAÇU': { p: ['#fce8a0', '#f8d8a8', '#ffffff', '#d8ecc0', '#f4c8b0'], t: ['#c86a3a', '#a8543c', '#b8743a'], teto: 'colonial', mix: 'ccccscc' },
  'POÇOS DE CALDAS': { p: ['#f4d8c0', '#e8c8e0', '#c8e0f0', '#fff0d0', '#d8e8d8'], t: ['#6a4a5a', '#5a5a7a', '#8a4a4a'], teto: 'chale', mix: 'cscsc' },
  'POUSO ALEGRE': { p: ['#d8ecd0', '#e0ecf8', '#f8f0d0', '#f0d8d0', '#ffffff'], t: ['#4a7a5a', '#3a6a8a', '#8a6a4a'], teto: 'platibanda', mix: 'ccspc' },
  'FRANCA': { p: ['#e8c8a0', '#f0b890', '#f4e4c8', '#d8a888', '#f8d8d0'], t: ['#7a4428', '#8a5a3a', '#6a3a2a'], teto: 'colonial', mix: 'cscsp' },
  'SÃO PAULO': { p: ['#c8ccd8', '#f0d0a8', '#d8a8a8', '#a8c0d8', '#e8e0c8', '#b8d0b0', '#f4f4f4', '#d0b8e0'], t: ['#4a4a5a', '#6a5a52', '#8a4a3a', '#3a5a6a'], teto: 'moderno', mix: 'spscspp' },
  'OLÍMPIA': { p: ['#b8e4e8', '#fcd8a0', '#f8c0c8', '#d0f0a8', '#fff4b0'], t: ['#e8703a', '#d84a5a', '#e89830'], teto: 'platibanda', mix: 'ccccs' },
  'UBERLÂNDIA': { p: ['#e8b888', '#e4e0d8', '#c8d8e8', '#f0d8b0', '#d8c0a8'], t: ['#8a3a24', '#5a5a66', '#7a5a3a'], teto: 'moderno', mix: 'cpspc' }
};
const SUPERS = { 'ALFENAS': ['SUPERMERCADO\nCENTRAL', '#2a8a4a'], 'PARAGUAÇU': ['MERCADINHO\nDA ESQUINA', '#c8502a'], 'POÇOS DE CALDAS': ['SUPERMERCADO\nDAS ÁGUAS', '#2a7ab0'], 'POUSO ALEGRE': ['SUPERMERCADO\nMORANGÃO', '#c8303a'], 'FRANCA': ['SUPERMERCADO\nSOLADO', '#8a4a20'], 'SÃO PAULO': ['HIPER\nPAULICEIA', '#5a3a9a'], 'OLÍMPIA': ['SUPERMERCADO\nLARANJAL', '#e8801a'], 'UBERLÂNDIA': ['HIPER\nCERRADO', '#3a6a2a'] };

function casaDaRua(c, x, y, parede, telhado, teto) {
  if (teto === 'colonial' || !teto) { casaBase(c, x, y, parede, telhado); return; }
  R(c, x, y + 9, 48, 24, '#24243a'); R(c, x + 1, y + 10, 46, 22, parede); R(c, x + 1, y + 30, 46, 2, 'rgba(0,0,0,.12)');
  if (teto === 'chale') { for (let i = 0; i < 18; i++) R(c, x + 24 - i * 1.5, y - 8 + i, i * 3 + 1, 1, i % 4 === 3 ? '#f4f0e8' : telhado); disc(c, x + 24, y + 3, 3, 3, '#bfe4f8'); }
  else if (teto === 'platibanda') { R(c, x - 1, y + 3, 50, 7, '#24243a'); R(c, x, y + 4, 48, 5, telhado); R(c, x + 14, y, 20, 4, telhado); }
  else { R(c, x + 2, y + 1, 46, 9, '#24243a'); R(c, x + 3, y + 2, 44, 7, telhado); R(c, x + 3, y + 2, 44, 2, 'rgba(255,255,255,.25)'); }
  porta(c, x, y); janela(c, x + 5, y + 18); janela(c, x + 34, y + 18);
}
function sobrado(c, x, y, parede, telhado, teto) {
  R(c, x + 2, y - 13, 44, 46, '#24243a'); R(c, x + 3, y - 12, 42, 44, parede); R(c, x + 3, y + 9, 42, 2, 'rgba(0,0,0,.2)');
  if (teto === 'colonial' || teto === 'chale') for (let i = 0; i < (teto === 'chale' ? 14 : 8); i++) { const w = teto === 'chale' ? i * 3.6 + 2 : 34 + i * 2; R(c, x + 24 - w / 2, y - 12 - (teto === 'chale' ? 14 : 8) + i, w, 1, i % 3 === 2 ? 'rgba(0,0,0,.25)' : telhado); }
  else { R(c, x, y - 18, 48, 6, '#24243a'); R(c, x + 1, y - 17, 46, 4, telhado); }
  [7, 20, 33].forEach(a => janela(c, x + a, y - 4)); R(c, x + 5, y + 6, 38, 2, telhado); porta(c, x, y); janela(c, x + 5, y + 18); janela(c, x + 34, y + 18);
}
function predio(c, x, y, parede, telhado, n) {
  const alto = 58 + (n % 3) * 9, topo = y + 32 - alto;
  R(c, x + 3, topo, 42, alto + 1, '#24243a'); R(c, x + 4, topo + 1, 40, alto - 1, parede); R(c, x + 33, topo + 1, 11, alto - 1, 'rgba(0,0,0,.1)'); R(c, x + 3, topo, 42, 3, telhado);
  for (let j = topo + 7, f = 0; j < y + 14; j += 9, f++) [8, 18, 28, 37].forEach((a, i) => R(c, x + a, j, 5, 5, (f * 3 + i + n) % 7 === 0 ? '#ffe890' : '#5a86b0'));
  R(c, x + 17, y + 19, 14, 13, '#24243a'); R(c, x + 18, y + 20, 12, 12, '#8ab8d8'); R(c, x + 24, y + 20, 1, 12, '#24243a'); R(c, x + 15, y + 17, 18, 3, telhado);
  if (n % 2) { R(c, x + 12, topo - 5, 9, 5, '#8a8a94'); R(c, x + 30, topo - 9, 1, 9, '#24243a'); }
}
function supermercado(c, x, y, nome, cor) {
  R(c, x, y - 2, 80, 35, '#24243a'); R(c, x + 1, y - 1, 78, 33, '#f4f0e8'); R(c, x - 2, y - 6, 84, 9, '#24243a'); R(c, x - 1, y - 5, 82, 7, cor);
  for (let i = 0; i < 16; i++) R(c, x + i * 5, y + 7, 5, 5, i % 2 ? '#ffffff' : cor);
  R(c, x + 4, y + 15, 72, 17, '#24243a'); R(c, x + 5, y + 16, 70, 16, '#bfe4f8'); for (let a = 16; a < 72; a += 14) R(c, x + a, y + 16, 1, 16, '#5a86b0');
  for (let i = 0; i < 6; i++) disc(c, x + 10 + i * 5, y + 28, 2, 2, ['#e8404a', '#f8a020', '#48a848'][i % 3]);
  [66, 72].forEach(a => { R(c, x + a, y + 29, 6, 4, '#8a8a94'); R(c, x + a + 1, y + 33, 1, 1, '#24243a'); R(c, x + a + 4, y + 33, 1, 1, '#24243a'); });
  placa(c, x + 16, y + 2, nome);
}
function desenharVizinha(c, [x, y, parede, telhado, tipo = 'c', teto]) {
  const px = x * 16, py = y * 16;
  if (tipo === 's') sobrado(c, px, py, parede, telhado, teto);
  else if (tipo === 'p') predio(c, px, py, parede, telhado, x + y);
  else { casaDaRua(c, px, py, parede, telhado, teto); florzinhas(c, px + 34, py + 28); }
}

// São Paulo: prédios colados atrás das casas, pouco verde e dois parques
const PARQUES_SP = [[272, 36, 283, 39], [311, 54, 323, 57]];
const emParqueSP = (a, b, fila) => PARQUES_SP.some(([u, v, p]) => Math.floor(v / 9) === fila && b > u * 16 && a < (p + 1) * 16);
// São Paulo é de concreto: verde só nos parques
function chaoDeSaoPaulo(c) {
  const q = TOWN.areas.find(a => a[0] === 'SÃO PAULO'); if (!q) return;
  const [, x0, x1, r0, r1] = q;
  R(c, x0 * 16, r0 * 144, (x1 - x0) * 16, (r1 - r0 + 1) * 144, '#b4b0ac');
  for (let y = r0 * 144; y < (r1 + 1) * 144; y += 12) for (let x = x0 * 16 + ((y / 12) % 2) * 8; x < x1 * 16; x += 16) R(c, x, y, 1, 12, '#a6a29e');
  for (let y = r0 * 144; y < (r1 + 1) * 144; y += 12) R(c, x0 * 16, y, (x1 - x0) * 16, 1, '#a6a29e');
}
function fundoDeSaoPaulo(c) {
  const q = TOWN.areas.find(a => a[0] === 'SÃO PAULO'); if (!q) return;
  const [, x0, x1, r0, r1, s1, s2] = q;
  for (let r = r0; r <= r1; r++) [[x0, s1 - 1], [s1 + 3, s2 - 1], [s2 + 3, x1]].forEach(([a, b]) => {
    for (let px = a * 16 + 2, i = 0; px + 20 < b * 16; i++) {
      const w = 22 + (px * 7 + r) % 19, alto = 34 + (px * 13 + r * 5) % 38, base = (r * 9 + 2) * 16 + 20;
      if (!emParqueSP(px, px + w, r)) {
        const cor = ['#6a7498', '#8a90a8', '#a89aa8', '#788a9a', '#b8a890'][(i + r) % 5], W2 = Math.min(w, b * 16 - px);
        R(c, px, base - alto, W2, alto, '#24243a'); R(c, px + 1, base - alto + 1, W2 - 2, alto - 1, cor);
        for (let j = base - alto + 4; j < base - 6; j += 7) for (let k = px + 4; k < px + W2 - 5; k += 7) R(c, k, j, 3, 4, (k * 3 + j) % 11 < 3 ? '#ffe890' : '#c8e0f0');
      }
      px += w + 1;
    }
  });
  PARQUES_SP.forEach(([u, v, p, z]) => {
    R(c, u * 16, v * 16, (p - u + 1) * 16, (z - v + 1) * 16, '#5ab878'); R(c, u * 16, v * 16 + 30, (p - u + 1) * 16, 5, '#d8c8a0');
    for (let i = 0; i < 7; i++) arvoreGBA(c, u * 16 + 10 + i * (p - u) * 16 / 6, v * 16 + 18 + (i % 2) * 34, i * 5 + 1);
  });
}

// ---------- gente, placas e semáforos ----------
const cruzamentos = () => TOWN.ruas.flatMap(([t, a, b]) => { const l = []; for (let r = a; r <= b; r++) l.push([t * 16 + 16, meioAv(r), t + r]); return l; });
const SETAS = { 'ALFENAS': 'CENTRO >', 'PARAGUAÇU': 'MATRIZ >', 'POÇOS DE CALDAS': 'THERMAS >', 'POUSO ALEGRE': 'CATEDRAL >', 'FRANCA': '< CENTRO', 'SÃO PAULO': 'PAULISTA >', 'OLÍMPIA': 'PARQUES >', 'UBERLÂNDIA': '< SABIÁ' };
function drawPlacasDeRua(c) {
  cruzamentos().forEach(([x, y, n]) => {
    R(c, x + 17, y - 30, 2, 16, '#4a5060'); R(c, x + 14, y - 44, 8, 16, '#24243a'); R(c, x + 15, y - 43, 6, 14, '#3a3a48');   // o poste do semáforo
    if (n % 2) { R(c, x - 19, y - 26, 2, 12, '#8a8a94'); disc(c, x - 18, y - 30, 6, 6, '#ffffff'); disc(c, x - 18, y - 30, 5, 5, '#d8303a'); R(c, x - 21, y - 31, 7, 2, '#ffffff'); }
    else { R(c, x - 19, y + 14, 2, 12, '#8a8a94'); disc(c, x - 18, y + 12, 6, 6, '#d8303a'); disc(c, x - 18, y + 12, 4, 4, '#ffffff'); Font.draw(c, '4', x - 21, y + 9, '#24243a'); R(c, x - 16, y + 10, 2, 5, '#24243a'); }
  });
  [['ALFENAS', 20, 2], ...TOWN.areas.map(([n, , , r0, , s1]) => [n, s1, r0 + 1])].forEach(([nome, t, r]) => {
    const s = SETAS[nome], w = Font.width(s) + 8, x = t * 16 + 44, y = meioAv(r) + 18;
    R(c, x + (w >> 1), y + 12, 2, 12, '#4a5060'); R(c, x - 1, y - 1, w + 2, 15, '#f4f4f8'); R(c, x, y, w, 13, '#1a6a3a'); Font.draw(c, s, x + 4, y + 3, '#ffffff');
  });
}
function semaforo(c, x, y, n) {
  const fase = Math.floor(T / 150 + n) % 3;
  [['#ff4050', '#5a2a30'], ['#ffd840', '#5a5030'], ['#48e878', '#2a5038']].forEach(([aceso, apagado], i) => R(c, x + 16, y - 42 + i * 4, 4, 3, i === (fase === 0 ? 0 : fase === 1 ? 2 : 1) ? aceso : apagado));
}
// quem anda pelas calçadas: sorteado sempre do mesmo jeito; cada cidade veste do seu jeito
let _gente = null;
function genteDaRua() {
  if (_gente) return _gente;
  const camisas = ['#e8505a', '#4a86d0', '#48a868', '#f8c838', '#a870e0', '#f090b8', '#f4f4f8', '#e8803a'], peles = ['#f0c8a8', '#d8a078', '#a87048', '#8a5838'], cabelos = ['#24181a', '#5a3a2a', '#c89a50', '#c8c4c0', '#8a4028'];
  _gente = [];
  const bairros = [['ALFENAS', [[2, 18], [24, 44], [49, 70], [76, 96], [101, 118]], 0, 5, 3]].concat(TOWN.areas.map(([n, x0, x1, r0, r1, s1, s2]) => [n, [[x0, s1 - 1], [s1 + 3, s2 - 1], [s2 + 3, x1]], r0, r1, n === 'SÃO PAULO' ? 6 : 2]));
  bairros.forEach(([nome, trechos, r0, r1, quantos], b) => {
    let k = b * 100;
    for (let r = r0; r <= r1; r++) trechos.forEach(([a, z]) => { for (let i = 0; i < (nome === 'ALFENAS' ? 1 : quantos); i++, k++) {
      _gente.push({ cidade: nome, a: a * 16, larg: (z - a) * 16, y: meioAv(r) + (k % 2 ? -15 : 21), x0: (k * 97) % ((z - a) * 16), v: (k % 3 ? 1 : -1) * (.12 + (k % 5) * .035), cam: camisas[(k * 3) % camisas.length], pele: peles[(k * 5) % peles.length], cab: cabelos[(k * 7) % cabelos.length], crianca: k % 7 === 3 });
    } });
  });
  return _gente;
}
function pessoinha(c, g, x, y) {
  const h = g.crianca ? 0 : 3, passo = (Math.floor(T / 8 + g.x0) % 2);
  disc(c, x, y, 4, 2, 'rgba(0,0,0,.18)');
  R(c, x - 3 + passo, y - 4, 2, 4, '#3a3a52'); R(c, x + 1 - passo, y - 4, 2, 4, '#3a3a52');
  R(c, x - 4, y - 10 - h, 8, 7 + h, '#24243a'); R(c, x - 3, y - 9 - h, 6, 5 + h, g.cam);
  R(c, x - 3, y - 17 - h, 7, 8, '#24243a'); R(c, x - 2, y - 15 - h, 5, 5, g.pele); R(c, x - 2, y - 16 - h, 5, 2, g.cab); R(c, x - 2 + (g.v > 0 ? 0 : 3), y - 14 - h, 2, 3, g.cab);
  R(c, x + (g.v > 0 ? 1 : -1), y - 13 - h, 1, 1, '#24243a');
  if (g.cidade === 'POÇOS DE CALDAS') R(c, x - 3, y - 10 - h, 6, 2, '#c8486a');
  if (g.cidade === 'UBERLÂNDIA') { R(c, x - 5, y - 16 - h, 11, 2, '#8a5a30'); R(c, x - 2, y - 19 - h, 5, 3, '#8a5a30'); }
  if (g.cidade === 'OLÍMPIA') { R(c, x - 3, y - 17 - h, 7, 2, '#f8d830'); R(c, x + (g.v > 0 ? 3 : -5), y - 16 - h, 3, 1, '#f8d830'); }
  if (g.cidade === 'SÃO PAULO' && !g.crianca) R(c, x + (g.v > 0 ? -5 : 3), y - 8, 3, 4, '#24243a');
}
// por cima do mapa, a cada quadro: só o que aparece na tela
function drawRuaViva(c, left, top) {
  const vis = (x, y) => x > left - 30 && x < left + 270 && y > top - 50 && y < top + EX + 160;
  genteDaRua().forEach(g => { const x = Math.round(g.a + (((g.x0 + g.v * T) % g.larg) + g.larg) % g.larg); if (vis(x, g.y)) pessoinha(c, g, x, g.y); });
  cruzamentos().forEach(([x, y, n]) => { if (vis(x, y)) semaforo(c, x, y, n); });
}
