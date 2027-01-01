'use strict';
// ===== Entre uma avenida e outra: quintais, hortas, campinhos e ipês, com o jeito de cada cidade =====
function ipe(c, x, y, cor) {
  const [o, m, cl, som, luz] = COPAS[cor];
  disc(c, x, y - 1, 10, 3, 'rgba(20,70,50,.25)'); R(c, x - 2, y - 9, 4, 8, '#7a4a30'); R(c, x - 5, y - 12, 3, 2, '#7a4a30'); R(c, x + 2, y - 12, 3, 2, '#7a4a30');
  [[-6, -14, 6], [6, -14, 6], [0, -19, 7]].forEach(([a, b, r]) => { disc(c, x + a, y + b, r + 1, r - 1, o); disc(c, x + a, y + b, r, r - 2, m); disc(c, x + a - 1, y + b - 1, r - 3, r - 4, cl); });
  for (let i = 0; i < 7; i++) { R(c, x - 9 + i * 3, y - 2 + (i * 5) % 4, 2, 1, m); R(c, x - 7 + (i * 5) % 15, y - 21 + (i * 7) % 10, 1, 1, i % 2 ? luz : som); }
}
const cerquinha = (c, x, y, w, cor = '#f4f0e8') => { for (let a = 0; a < w; a += 5) R(c, x + a, y, 2, 6, cor); R(c, x, y + 2, w, 1, cor); };
const QUINTAIS = {
  horta(c, x, y, w, h) {
    R(c, x, y, w, h, '#a8784a'); for (let j = 0; j < 4; j++) { R(c, x + 3, y + 4 + j * 6, w - 6, 3, '#7a5230'); for (let i = 5 + j % 2 * 3; i < w - 6; i += 7) { disc(c, x + i, y + 4 + j * 6, 2, 2, ['#4aa850', '#6ac050', '#3a8a48', '#8ac850'][j]); if (j === 1) R(c, x + i, y + 4 + j * 6, 1, 1, '#e8404a'); if (j === 3) R(c, x + i, y + 4 + j * 6, 1, 1, '#f89020'); } }
    const e = x + w - 14; R(c, e, y - 4, 2, 18, '#7a4a30'); R(c, e - 5, y + 2, 12, 2, '#7a4a30'); R(c, e - 3, y + 1, 8, 7, '#4a86d0'); disc(c, e + 1, y - 4, 3, 3, '#f0d0a0'); R(c, e - 4, y - 8, 10, 2, '#c89030'); R(c, e - 1, y - 11, 5, 3, '#c89030');
  },
  campinho(c, x, y, w, h) {
    R(c, x, y, w, h, '#5cb25c'); for (let i = 0; i < w; i += 20) R(c, x + i, y, Math.min(10, w - i), h, '#6ac068'); const l = '#f4fff0';
    R(c, x + 2, y + 2, w - 4, 1, l); R(c, x + 2, y + h - 3, w - 4, 1, l); R(c, x + 2, y + 2, 1, h - 4, l); R(c, x + w - 3, y + 2, 1, h - 4, l); R(c, x + (w >> 1), y + 2, 1, h - 4, l);
    [x + 2, x + w - 6].forEach(g => { R(c, g, y + 8, 4, 12, '#ffffff'); R(c, g + 1, y + 9, 2, 10, '#c8d8d0'); }); disc(c, x + (w >> 1) + 9, y + 17, 2, 2, '#24243a'); R(c, x + (w >> 1) + 8, y + 16, 2, 2, '#ffffff');
  },
  varal(c, x, y, w, h) {
    R(c, x, y, w, h, '#8ad890'); cerquinha(c, x, y + h - 6, w); [4, w - 6].forEach(a => R(c, x + a, y, 2, 20, '#8a5a34')); R(c, x + 4, y + 2, w - 8, 1, '#e8e4dc');
    for (let i = 0, a = 9; a < w - 16; i++, a += 12) { const k = ['#f090b8', '#ffffff', '#4a86d0', '#f8c838', '#a870e0', '#e8505a'][i % 6]; if (i % 3 === 1) { R(c, x + a, y + 3, 4, 11, k); R(c, x + a + 5, y + 3, 4, 11, k); R(c, x + a, y + 3, 9, 4, k); } else { R(c, x + a + 1, y + 3, 7, 9, k); R(c, x + a - 1, y + 3, 11, 3, k); } }
  },
  piscina(c, x, y, w, h) {
    R(c, x, y, w, h, '#e8dcc0'); for (let i = 0; i < w; i += 8) R(c, x + i, y, 1, h, '#d8c8a8'); R(c, x + 7, y + 5, w - 34, h - 10, '#ffffff'); R(c, x + 9, y + 7, w - 38, h - 14, '#48b8e8'); R(c, x + 13, y + 11, 12, 1, '#c8f0ff'); R(c, x + 28, y + 16, 12, 1, '#c8f0ff');
    disc(c, x + 30, y + 13, 4, 3, '#f86a8a'); disc(c, x + 30, y + 13, 2, 1, '#48b8e8'); const g = x + w - 13; R(c, g, y + 3, 2, 18, '#8a8a94'); disc(c, g + 1, y + 5, 10, 4, '#e8404a'); [-6, 0, 6].forEach(a => R(c, g + a, y + 2, 3, 6, '#ffffff')); R(c, g - 7, y + 20, 15, 3, '#f8c838');
  },
  galinheiro(c, x, y, w, h) {
    R(c, x, y, w, h, '#d8b880'); cerquinha(c, x, y + h - 6, w, '#a8743a'); cerquinha(c, x, y - 2, w, '#a8743a'); R(c, x + 5, y + 3, 20, 15, '#24243a'); R(c, x + 6, y + 7, 18, 10, '#c8643a'); for (let i = 0; i < 6; i++) R(c, x + 15 - i * 2, y + 1 + i, i * 4 + 1, 1, '#7a3a24'); R(c, x + 12, y + 10, 6, 7, '#3a2418');
    for (let i = 0, a = 34; a < w - 6; i++, a += 13) { const g = y + 8 + (i * 7) % 11; disc(c, x + a, g, 4, 3, i % 2 ? '#ffffff' : '#c87a3a'); R(c, x + a + 3, g - 5, 3, 4, i % 2 ? '#ffffff' : '#c87a3a'); R(c, x + a + 3, g - 7, 3, 2, '#e8303a'); R(c, x + a + 6, g - 4, 2, 1, '#f8a020'); R(c, x + a, g + 3, 1, 2, '#f8a020'); }
  },
  ipes(c, x, y, w, h, n) { disc(c, x + (w >> 1), y + h - 4, (w >> 1) - 2, 7, '#8ad890'); ipe(c, x + 16, y + h - 3, n % 2 ? 'amarelo' : 'rosa'); ipe(c, x + w - 17, y + h - 2, n % 2 ? 'rosa' : 'amarelo'); const b = x + (w >> 1) - 9; R(c, b, y + h - 12, 18, 2, '#c8955a'); R(c, b, y + h - 8, 18, 3, '#a87a50'); R(c, b + 2, y + h - 5, 2, 4, '#5a3a2a'); R(c, b + 14, y + h - 5, 2, 4, '#5a3a2a'); },
  jardim(c, x, y, w, h) { R(c, x, y, w, h, '#7ac870'); R(c, x, y + 12, w, 5, '#e8d8b0'); for (let i = 4; i < w - 4; i += 7) [[4, 0], [22, 2]].forEach(([b, d]) => { const k = ['#e8404a', '#f8c820', '#f078b0', '#ffffff', '#a870e0'][((i / 7 | 0) + d) % 5]; R(c, x + i + 1, y + b + 2, 1, 4, '#3f8a48'); disc(c, x + i + 1, y + b, 2, 2, k); R(c, x + i + 1, y + b, 1, 1, '#fff6b0'); }); const m = x + (w >> 1); R(c, m - 1, y + 4, 3, 12, '#c8c8d0'); disc(c, m, y + 4, 7, 2, '#a8a8b0'); disc(c, m, y + 3, 5, 1, '#58c8d8'); },
  cafezal(c, x, y, w, h) { R(c, x, y, w, h, '#b88a5a'); for (let j = 0; j < 3; j++) for (let i = 6; i < w - 3; i += 11) { const b = y + 6 + j * 9; disc(c, x + i, b, 5, 4, '#1f5a44'); disc(c, x + i, b - 1, 4, 3, '#3a8a4a'); R(c, x + i - 2, b - 1, 1, 1, '#e8303a'); R(c, x + i + 2, b + 1, 1, 1, '#e8303a'); } },
  // só em São Paulo: a cidade de concreto
  quadra(c, x, y, w, h) { R(c, x, y, w, h, '#3a7a9a'); R(c, x + 3, y + 3, w - 6, h - 6, '#4a9a6a'); R(c, x + 3, y + 3, w - 6, 1, '#fff'); R(c, x + 3, y + h - 4, w - 6, 1, '#fff'); R(c, x + (w >> 1), y + 3, 1, h - 6, '#fff'); [x + 5, x + w - 8].forEach((a, i) => { R(c, a, y - 4, 2, 18, '#4a5060'); R(c, a - 3, y - 6, 8, 6, '#f4f4f8'); R(c, a + (i ? -4 : 3), y + 1, 5, 1, '#e8702a'); }); disc(c, x + (w >> 1) - 9, y + 15, 2, 2, '#e8702a'); },
  estacionamento(c, x, y, w, h) { R(c, x, y, w, h, '#7a7e8a'); for (let a = 2; a < w - 12; a += 15) { R(c, x + a, y + 2, 1, h - 4, '#f4f4f0'); const k = ['#d8403a', null, '#f4f4f8', '#3a6ad0', '#f2c230', null][((a / 15 | 0) + (x >> 5)) % 6]; if (k) { R(c, x + a + 3, y + 5, 10, 18, '#24243a'); R(c, x + a + 4, y + 6, 8, 16, k); R(c, x + a + 4, y + 9, 8, 3, '#8ab8d8'); R(c, x + a + 4, y + 17, 8, 2, '#8ab8d8'); } } },
  grafite(c, x, y, w, h) {
    R(c, x, y + 2, w, h - 4, '#24243a'); R(c, x + 1, y + 3, w - 2, h - 6, '#f8d0a0'); disc(c, x + 15, y + 15, 9, 9, '#f8a020'); disc(c, x + 15, y + 15, 6, 6, '#f8e040'); for (let i = 0; i < w - 34; i++) { const b = Math.round(Math.sin(i / 7) * 4); R(c, x + 28 + i, y + 9 + b, 1, 4, '#e8407a'); R(c, x + 28 + i, y + 13 + b, 1, 4, '#4a86d0'); R(c, x + 28 + i, y + 17 + b, 1, 4, '#48c888'); }
    const p = x + w - 17; disc(c, p, y + 11, 5, 4, '#ffffff'); disc(c, p + 1, y + 11, 2, 2, '#24243a'); R(c, x + 2, y + h - 3, w - 4, 2, '#8a8a94');
  },
  feirinha(c, x, y, w, h) { R(c, x, y, w, h, '#c8c0b4'); for (let a = 3, i = 0; a + 22 < w; a += 26, i++) { const k = ['#d8302c', '#2a9a4a', '#2a6ab8', '#f8a020'][(i + (x >> 4)) % 4]; R(c, x + a + 1, y + 6, 2, 19, '#6a4428'); R(c, x + a + 19, y + 6, 2, 19, '#6a4428'); for (let j = 0; j < 6; j++) R(c, x + a - 1 + j * 4, y, 4, 8, j % 2 ? '#ffffff' : k); R(c, x + a, y + 16, 22, 7, '#c89a62'); for (let j = 0; j < 4; j++) disc(c, x + a + 3 + j * 5, y + 15, 2, 2, ['#e0402c', '#f8c820', '#5aa838', '#f89020'][j]); } }
};
const DE_CADA_CIDADE = {
  'MORUMBI': ['ipes', 'jardim', 'campinho', 'ipes'],
  'ZONA RURAL': ['cafezal', 'galinheiro', 'cafezal', 'horta'], 'JARDIM PETRÓPOLIS': ['ipes', 'jardim', 'campinho', 'horta'], 'SERRA': ['ipes'], 'SÃO JOÃO': ['ipes', 'varal', 'horta', 'jardim'], 'PRIMAVERA': ['horta', 'ipes', 'campinho', 'jardim'], 'SANTA EDWIGES': ['ipes', 'jardim', 'ipes', 'horta'], 'ESTAÇÃO': ['campinho', 'varal', 'ipes', 'cafezal'], 'CITY PETRÓPOLIS': ['jardim', 'ipes', 'horta', 'ipes'], 'PATRIMÔNIO': ['jardim', 'ipes', 'varal', 'jardim'], 'AURORA': ['piscina', 'ipes', 'piscina', 'jardim'], 'IPIRANGA': ['quadra', 'estacionamento', 'grafite', 'feirinha'], 'JARAGUÁ': ['ipes', 'horta', 'campinho', 'galinheiro'], 'JARDIM AMÉRICA': ['ipes', 'jardim', 'ipes', 'campinho'],
  'ALFENAS': ['horta', 'ipes', 'varal', 'campinho', 'jardim', 'galinheiro', 'ipes', 'piscina'], 'PARAGUAÇU': ['cafezal', 'galinheiro', 'ipes', 'horta', 'campinho', 'varal'], 'POÇOS DE CALDAS': ['jardim', 'ipes', 'varal', 'jardim', 'horta', 'piscina'],
  'POUSO ALEGRE': ['horta', 'campinho', 'ipes', 'varal', 'jardim', 'galinheiro'], 'FRANCA': ['campinho', 'varal', 'ipes', 'cafezal', 'piscina', 'horta'], 'OLÍMPIA': ['piscina', 'ipes', 'piscina', 'campinho', 'jardim', 'varal'], 'UBERLÂNDIA': ['ipes', 'campinho', 'varal', 'ipes', 'piscina', 'horta'], 'VARGINHA': ['cafezal', 'ipes', 'campinho', 'horta', 'jardim', 'varal'],
  'BORTOLAN': ['ipes', 'galinheiro', 'horta', 'jardim'], 'JARDIM OLÍMPICO': ['campinho', 'ipes', 'piscina', 'varal'], 'FUNDINHO': ['jardim', 'ipes', 'varal', 'horta'], 'SANTA MÔNICA': ['campinho', 'ipes', 'jardim', 'varal'], 'SÃO PAULO': ['quadra', 'estacionamento', 'grafite', 'feirinha'], 'LIBERDADE': ['feirinha', 'grafite', 'estacionamento'], 'LUZ': ['grafite', 'feirinha', 'quadra', 'estacionamento']
};
function drawQuintais(c) { TOWN.quintais.forEach(q => { const L = DE_CADA_CIDADE[q.nome]; QUINTAIS[L[q.n % L.length]](c, q.x, q.y, q.w, q.h, q.n); }); }
