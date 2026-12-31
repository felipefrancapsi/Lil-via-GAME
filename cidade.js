'use strict';
// ===== A cidade: quarteirões com avenidas (de lado) e ruas (de cima para baixo). Cada fileira tem 9 quadros de altura =====
// fileira r: quadros 9r e 9r+1 = jardim, 9r+2 e 9r+3 = casas, 9r+4 = calçada, 9r+5 e 9r+6 = avenida, 9r+7 e 9r+8 = verde
const FILA = 9;
const TOWN = {
  w: 122, h: 46, fim: 52,   // até a coluna 'fim' é Alfenas; depois são as estradas: só de carro
  ruas: [[16, 0, 3], [33, 0, 3], [50, 0, 3], [84, 3, 4]],   // [coluna, da avenida, até a avenida]
  avenidas: [[0, 122], [0, 52], [0, 52], [0, 86], [84, 122]],   // começo e fim de cada avenida, em quadros
  blds: [
    { id: 'clube', x: 3, y: 2, label: 'Alfenas Tênis Clube' }, { id: 'piscina', x: 10, y: 2, label: 'Aula de natação' },
    { id: 'musica', x: 20, y: 2, label: 'Aula de música' }, { id: 'ingles', x: 27, y: 2, label: 'Aula de inglês' },
    { id: 'kadu', x: 36, y: 2, label: 'Casa da Dudinha' }, { id: 'lago', x: 41, y: 2, label: 'Pesqueiro' },
    { id: 'voinha', x: 1, y: 11, label: 'Casa da Voinha' }, { id: 'bisavo', x: 5, y: 11, label: 'Casa da Bisa' }, { id: 'bar', x: 9, y: 11, label: 'Bar do Zé Soldado' }, { id: 'thamirez', x: 13, y: 11, label: 'Doce Sonho' },
    { id: 'hospital', x: 37, y: 11, label: 'Hospital' }, { id: 'consultorio', x: 45, y: 11, label: 'Consultório do Papaleco' },
    { id: 'edilene', x: 3, y: 20, label: 'Coxinha da Rafa e Miguel' }, { id: 'distrib', x: 11, y: 20, label: 'Distribuidora do Edson' },
    { id: 'casa', x: 21, y: 20, label: 'Nossa Casa' }, { id: 'rayssa', x: 26, y: 20, label: 'Casa do Benício e da Tia Rayssa' },
    { id: 'jhow', x: 6, y: 29, label: 'Casa dos Padrinhos' }, { id: 'casaedson', x: 12, y: 29, label: 'Casa do Tio Edson e da Tia Iraídes' }, { id: 'decor', x: 18, y: 29, label: 'Iraídes Decor' }, { id: 'tia_te', x: 24, y: 29, label: 'Casa da Tia Tê' }, { id: 'casapetrous', x: 36, y: 29, label: 'Casa do Tio Petrous e da Tia Estela' }, { id: 'nany', x: 41, y: 29, label: 'Açaí Doce Sonho' }, { id: 'academia', x: 46, y: 29, label: 'Academia do Tio Petrous' },
    { id: 'nana', x: 64, y: 29, label: 'Casa Naná e Silas (Poços de Caldas)' }, { id: 'simone', x: 74, y: 29, label: 'Casa da Tia Simone' },
    { id: 'binho', x: 102, y: 38, label: 'Casa do Tio Binho e da Tia Carla' }, { id: 'vovosil', x: 114, y: 2, label: 'Casa da Vovó Sil e do Vovô Ivo' }
  ],
  vizinhas: [[46, 2, '#e8f0e4', '#6a8a9a'], [30, 29, '#fbeee0', '#5a7a9a']],   // casas de enfeite, sem placa
  doors: [], arvores: [],
  park: { x: 37, y: 20, w: 9, h: 2, door: { x: 41, y: 21 } },
  praca: { x: 19, y: 10, w: 13, h: 3 },
  blocked(x, y) {
    if (x < 0 || y < 0 || x >= this.fim || y >= FILA * 4) return true;
    if (this.doors.some(d => d.x === x && d.y === y)) return false;
    for (const b of this.blds) { const e = b.id === 'lago' ? 1 : 0; if (x >= b.x - e && x < b.x + 3 + e && y >= b.y - 1 && y < b.y + 2) return true; }
    if (this.vizinhas.some(v => x >= v[0] && x < v[0] + 3 && y >= v[1] - 1 && y < v[1] + 2)) return true;
    const p = this.park; if (x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.h) return true;
    if (y >= 10 && y < 12 && x >= 20 && x < 23) return true; if (y === 11 && x >= 25 && x < 28) return true;   // igreja e fonte da praça
    return this.arv.has(x + ',' + y);
  }
};
TOWN.blds.forEach(b => TOWN.doors.push({ id: b.id, x: b.x + 1, y: b.y + 1, label: b.label }));
TOWN.doors.push({ id: 'parque', x: TOWN.park.door.x, y: TOWN.park.door.y, label: 'Parquinho (Henry e Lívia)' });
const filaDe = d => Math.floor(d.y / FILA), meioAv = r => (FILA * r + 6) * 16;   // centro do asfalto da avenida r
// árvores: sorteadas sempre do mesmo jeito, longe de casas, ruas e calçadas
(function plantar() {
  const ruaEm = (x, y) => TOWN.ruas.some(([c, a, b]) => x >= c - 1 && x <= c + 2 && y >= a * FILA + 4 && y <= b * FILA + 7), P0 = TOWN.praca, K = TOWN.park;
  for (let y = 0; y < TOWN.h; y++) for (let x = 0; x < TOWN.w; x++) {
    const r = Math.floor(y / FILA), q = y - r * FILA, av = TOWN.avenidas[r], n = Math.abs((x * 73 + y * 151 + x * y * 29) % 97), roca = x > TOWN.fim || y >= FILA * 4;
    if (av && x >= av[0] - 1 && x <= av[1] && q >= 4 && q <= 7) continue;
    if (ruaEm(x, y)) continue;
    if (TOWN.blds.some(b => { const g = b.id === 'lago' || b.x > TOWN.fim ? 3 : 1; return x >= b.x - g && x < b.x + 3 + g + (b.x > TOWN.fim ? 3 : 0) && y >= b.y - (b.id === 'lago' ? 1 : 2) && y <= b.y + 3; })) continue;
    if (TOWN.vizinhas.some(v => x >= v[0] - 1 && x < v[0] + 4 && y >= v[1] - 1 && y <= v[1] + 2)) continue;
    if (y >= P0.y - 1 && y <= P0.y + 3 && x >= P0.x - 1 && x <= P0.x + P0.w) continue;
    if (y >= K.y - 1 && y <= K.y + 3 && x >= K.x - 1 && x <= K.x + K.w) continue;
    if (y >= FILA * 4 + 2 && x > 6 && x < 48) continue;   // cafezal
    if (y >= 23 && y <= 29 && x >= 57 && x <= 83) continue;       // serra de Poços
    if (y >= 35 && y <= 40 && x >= 87 && x <= 118) continue;     // prédios de São Paulo
    if (y <= 4 && x >= 52) { if (x < 66 || x > 104) continue; }  // placa e prédios de Uberlândia
    if (y >= 27 && y <= 31 && x >= 51 && x <= 61) continue;
    if (n % (roca ? 6 : 5) === 0 && !TOWN.arvores.some(a => Math.abs(a[0] - x) < 2 && Math.abs(a[1] - y) < 2)) TOWN.arvores.push([x, y, n]);
  }
  TOWN.arv = new Set(TOWN.arvores.map(a => a[0] + ',' + a[1]));
})();

// árvore redondinha em camadas, com a cor da estação; (x, y) é o pé do tronco. ipe: 0 comum, 1 florida
const COPAS = { verde: ['#1f5a44', '#4cae5c', '#84d468', '#2f8a50', '#c4f090'], outono1: ['#7a4420', '#d8843a', '#f0b05a', '#b8622a', '#ffd890'], outono2: ['#6a5a20', '#c8a83a', '#e8d060', '#a08428', '#fff0a0'], rosa: ['#8a3a6a', '#e878b0', '#f8a8cc', '#c85a94', '#ffd8ea'], amarelo: ['#8a6a18', '#f0c030', '#ffe068', '#d09a20', '#fff4b0'], inverno: ['#2a5a48', '#5a9a68', '#88b880', '#3f7a54', '#b8d8a8'] };
function copaDe(n) { const e = typeof estacao === 'function' ? estacao() : 'verao'; if (e === 'outono') return COPAS[n % 5 === 0 ? 'outono1' : n % 5 === 2 ? 'outono2' : 'verde']; if (e === 'inverno') return COPAS[n % 4 === 0 ? 'amarelo' : n % 7 === 1 ? 'rosa' : 'inverno']; if (e === 'primavera') return COPAS[n % 6 === 0 ? 'rosa' : 'verde']; return COPAS.verde; }
function arvoreGBA(c, x, y, n = Math.abs((x * 7 + y * 3) | 0)) {
  const [o, m, cl, som, luz] = copaDe(n);
  disc(c, x, y - 2, 9, 3, 'rgba(20,70,50,.28)'); R(c, x - 3, y - 7, 6, 6, '#7a4a30');
  [[-9, 11, 6], [-15, 9, 6], [-21, 6, 5]].forEach(([dy, rx, ry]) => { disc(c, x, y + dy, rx + 1, ry + 1, o); disc(c, x, y + dy, rx, ry, m); disc(c, x - 2, y + dy - 2, rx - 3, ry - 3, cl); for (let i = -rx + 3; i < rx - 2; i += 5) R(c, x + i, y + dy + ry - 3, 2, 2, som); });
  R(c, x - 3, y - 25, 3, 2, luz);
}
let _townCv = null, _townDe = '';
const esquecerCidade = () => { _townCv = null; };
function placaEstrada(c, x, y, t) {
  const w = Font.width(t) + 8;
  R(c, x + 8, y + 10, 3, 18, '#8a8a98'); R(c, x + w - 11, y + 10, 3, 18, '#8a8a98'); R(c, x - 1, y - 1, w + 2, 15, '#24243a'); R(c, x, y, w, 13, '#2a7a4a'); Font.draw(c, t, x + 4, y + 3, '#ffffff');
}
function drawPraca(c) {
  const x = TOWN.praca.x * 16, y = TOWN.praca.y * 16 - 14, w = TOWN.praca.w * 16, h = 62;
  R(c, x - 2, y - 2, w + 4, h + 4, '#b8ac90'); R(c, x, y, w, h, '#e8dcc0'); for (let j = 0; j < h; j += 8) for (let i = (j / 8 & 1) * 8; i < w; i += 16) R(c, x + i, y + j, 8, 8, '#dccdac');
  // igreja matriz, com torre, relógio e sino
  const ix = x + 16, iy = y + 48; R(c, ix, iy - 28, 46, 29, '#24243a'); R(c, ix + 1, iy - 27, 44, 27, '#fff6e4'); R(c, ix + 15, iy - 48, 16, 48, '#24243a'); R(c, ix + 16, iy - 47, 14, 47, '#fffaf0'); for (let i = 0; i < 10; i++) R(c, ix + 23 - i * .9, iy - 58 + i, i * 1.8 + 1, 1, '#c86a4a'); R(c, ix + 22, iy - 66, 2, 9, '#c8a030'); R(c, ix + 20, iy - 64, 6, 2, '#c8a030'); disc(c, ix + 23, iy - 34, 4, 4, '#24243a'); disc(c, ix + 23, iy - 34, 3, 3, '#ffffff'); R(c, ix + 23, iy - 36, 1, 3, '#24243a'); R(c, ix + 20, iy - 45, 6, 6, '#6a4a3a'); disc(c, ix + 23, iy - 42, 2, 2, '#f2c230'); R(c, ix + 19, iy - 13, 8, 13, '#8a5a38'); [5, 37].forEach(a => { R(c, ix + a, iy - 20, 5, 9, '#24243a'); R(c, ix + a + 1, iy - 19, 3, 7, '#7ab8e0'); });
  // fonte, bancos e canteiros
  const fx_ = x + 120, fy = y + 38; disc(c, fx_, fy, 24, 10, '#8a94a4'); disc(c, fx_, fy - 1, 22, 8, '#c8d0da'); disc(c, fx_, fy - 1, 19, 6, '#5ab4e8'); R(c, fx_ - 2, fy - 16, 5, 15, '#c8d0da'); disc(c, fx_, fy - 16, 8, 3, '#8a94a4'); disc(c, fx_, fy - 17, 7, 2, '#7ac8f0'); [[-7, -12], [7, -12], [-9, -6], [9, -6]].forEach(([a, b]) => R(c, fx_ + a, fy + b, 1, 5, '#e8f8ff'));
  [[74, 52], [146, 52], [176, 22]].forEach(([a, b]) => { R(c, x + a, y + b - 5, 22, 2, '#c8955a'); R(c, x + a, y + b, 22, 3, '#a87a50'); [2, 18].forEach(k => R(c, x + a + k, y + b + 3, 2, 4, '#5a3a2a')); }); [[72, 6], [176, 44], [152, 8]].forEach(([a, b]) => { disc(c, x + a + 6, y + b + 3, 10, 5, '#4a9a5a'); florzinhas(c, x + a, y + b); });
  const ef = typeof enfeiteDaEpoca === 'function' && S ? enfeiteDaEpoca() : null;
  if (ef === 'natal' || ef === 'anonovo') drawPinheiro(c, x + 190, y + 58, 1.2);
  if (ef === 'junina' || ef === 'carnaval') for (let i = 0; i < 16; i++) { const px = x + 70 + i * 8, py = y + 4 + Math.round(Math.sin(i / 15 * Math.PI) * 6), k = ['#e84a5a', '#f8c830', '#3a8ae0', '#3ab070'][i % 4]; R(c, px, py, 8, 1, '#8a7a6a'); R(c, px + 1, py + 1, 5, 4, k); }
  const t = 'PRAÇA DA MATRIZ', tw = Font.width(t) + 4; R(c, x + 104 - (tw >> 1) - 1, y + h + 1, tw + 2, 11, '#24243a'); R(c, x + 104 - (tw >> 1), y + h + 2, tw, 9, '#fffaf0'); Font.draw(c, t, x + 106 - (tw >> 1), y + h + 3, '#303040');
}
function drawPaisagem(c) {
  // cafezal ao sul de Alfenas, terra do café
  for (let j = 0; j < 6; j++) { const y = (FILA * 4 + 3) * 16 + j * 19; R(c, 7 * 16, y + 8, 40 * 16, 7, '#b88a5a'); for (let x = 7 * 16; x < 47 * 16; x += 13) { disc(c, x + 6, y + 6, 7, 6, '#1f5a44'); disc(c, x + 6, y + 5, 6, 5, '#3a8a4a'); disc(c, x + 4, y + 3, 3, 2, '#6ab85a'); R(c, x + 3 + (x + j) % 6, y + 7, 2, 2, '#e8404a'); } }
  // serra de Poços de Caldas, com o bondinho
  const b = 29 * 16 + 14; for (const [mx, w, h, cor] of [[60, 130, 62, '#5a9a7a'], [70, 150, 88, '#4a8a6a'], [79, 120, 58, '#5a9a7a']]) for (let i = 0; i < h; i++) { const l = Math.round(w * (i + 3) / (h + 3)); R(c, mx * 16 - (l >> 1), b - h + i, l, 1, i < 5 ? '#a8d0b0' : i % 9 === 0 ? tom(cor, .92) : cor); }
  for (let i = 0; i < 160; i++) R(c, 62 * 16 + i, b - 52 - i * .2, 1, 1, '#383848'); [[30, 0], [110, 1]].forEach(([a]) => { const y = b - 52 - a * .2; R(c, 62 * 16 + a + 5, y, 1, 5, '#383848'); R(c, 62 * 16 + a, y + 5, 11, 9, '#e84a4a'); R(c, 62 * 16 + a + 2, y + 7, 7, 3, '#bfe4f8'); });
  // prédios: São Paulo (muitos) e Uberlândia
  const predio = (x, y, h, cor, w = 22) => { R(c, x, y - h, w, h, '#24243a'); R(c, x + 1, y - h + 1, w - 2, h - 1, cor); for (let j = y - h + 5; j < y - 6; j += 7) for (let i = 4; i < w - 5; i += 6) R(c, x + i, j, 3, 4, (i + j) % 5 ? '#ffe890' : '#5a86b0'); };
  const sp = 38 * 16 + 30; [[93, 48, '#8a96b0'], [94.7, 72, '#77849e'], [96.4, 56, '#a0aac0'], [98.2, 84, '#6a7690'], [99.9, 62, '#8a96b0'], [106.4, 70, '#77849e'], [108.1, 50, '#a0aac0'], [109.8, 78, '#6a7690'], [111.6, 58, '#8a96b0'], [113.3, 42, '#77849e']].forEach(([x, h, k]) => predio(x * 16, sp, h, k));
  [[107, 42, '#c8d4e0'], [108.8, 34, '#e8c8a8'], [110.6, 48, '#b8d8d0']].forEach(([x, h, k]) => predio(x * 16, 62, h, k));
  // vaquinhas e porteira na estrada
  [[60, 13], [63, 14], [78, 12], [92, 21], [97, 14], [58, 41], [70, 40], [106, 22]].forEach(([tx, ty]) => { if (TOWN.arvores.some(a => a[0] >= tx - 1 && a[0] <= tx + 2 && a[1] >= ty - 1 && a[1] <= ty + 2)) return; const x = tx * 16, y = ty * 16; R(c, x, y, 18, 8, '#fff'); R(c, x + 4, y + 2, 5, 4, '#24242c'); R(c, x + 15, y - 4, 8, 7, '#fff'); R(c, x + 21, y - 2, 3, 3, '#f8b0b8'); [1, 6, 11, 15].forEach(a => R(c, x + a, y + 8, 2, 3, '#24242c')); });
}
function townBackground() {
  const de = (typeof estacao === 'function' ? estacao() : '') + (S && typeof enfeiteDaEpoca === 'function' ? enfeiteDaEpoca() : '');
  if (_townCv && _townDe === de) return _townCv;
  const WW = TOWN.w * 16, HH = TOWN.h * 16, cv = document.createElement('canvas'); cv.width = WW; cv.height = HH;
  const c = cv.getContext('2d', { willReadFrequently: true }), inv = de.startsWith('inverno'), out = de.startsWith('outono');
  R(c, 0, 0, WW, HH, inv ? '#a8c890' : out ? '#a4cc8c' : '#7ecf9c');
  for (let y = 0; y < HH; y += 8) for (let x = 0; x < WW; x += 8) { const h = (x * 7 + y * 13 + (x * y >> 5)) % 23; if (h < 3) R(c, x + h, y + 3, 2, 1, inv ? '#bcd6a0' : out ? '#c8d890' : '#96dcae'); }
  const tufo = (x, y) => { [[0, 2, 4], [3, 0, 6], [6, 2, 4]].forEach(([dx, dy, h]) => { R(c, x + dx, y + dy, 2, h, '#3f9c6c'); R(c, x + dx, y + dy, 1, 2, '#66bc88'); }); };
  for (let ty = 0; ty < TOWN.h; ty++) for (let tx = 0; tx < TOWN.w; tx++) { const n = Math.abs((tx * 37 + ty * 91 + tx * ty * 13) % 89), x = tx * 16 + n % 8, y = ty * 16 + n % 7; if (n % 13 === 1) tufo(x, y); else if (n % 29 === 3) { const k = ['#f68ab4', '#ffffff', '#f8d95e'][n % 3]; R(c, x + 1, y, 2, 4, k); R(c, x, y + 1, 4, 2, k); R(c, x + 1, y + 1, 2, 2, '#e8a020'); } else if (out && n % 11 === 2) { R(c, x, y, 3, 2, '#d8843a'); R(c, x + 6, y + 5, 2, 2, '#e8b04a'); } }
  drawPaisagem(c);
  // ruas: calçada, asfalto, faixa amarela e faixa de pedestre
  const asf = '#6a6e7a', guia = '#d8d8d0', calc = '#d6cdb8';
  TOWN.avenidas.forEach(([a, b], r) => { const y = meioAv(r), f = Math.min(b, TOWN.fim); if (r < 4) { R(c, a * 16, y - 24, (f - a) * 16, 10, calc); R(c, a * 16, y + 14, (f - a) * 16, 8, calc); for (let x = a * 16; x < f * 16; x += 12) { R(c, x, y - 24, 1, 10, '#c4b99f'); R(c, x, y + 14, 1, 8, '#c4b99f'); } } });
  TOWN.ruas.slice(0, 3).forEach(([t, a, b]) => { const x = t * 16 + 16, y0 = meioAv(a), h = meioAv(b) - y0; R(c, x - 22, y0, 44, h, calc); for (let y = y0; y < y0 + h; y += 12) R(c, x - 22, y, 44, 1, '#c4b99f'); });
  TOWN.avenidas.forEach(([a, b], r) => R(c, a * 16, meioAv(r) - 14, (b - a) * 16, 28, guia)); TOWN.ruas.forEach(([t, a, b]) => R(c, t * 16 + 2, meioAv(a) - 14, 28, meioAv(b) - meioAv(a) + 28, guia));
  TOWN.avenidas.forEach(([a, b], r) => R(c, a * 16, meioAv(r) - 12, (b - a) * 16, 24, asf)); TOWN.ruas.forEach(([t, a, b]) => R(c, t * 16 + 4, meioAv(a) - 12, 24, meioAv(b) - meioAv(a) + 24, asf));
  const cruza = x => TOWN.ruas.some(([t]) => x > t * 16 - 22 && x < t * 16 + 42);
  TOWN.avenidas.forEach(([a, b], r) => { for (let x = a * 16 + 6; x < b * 16; x += 22) if (!cruza(x) || (r === 0 && x > TOWN.fim * 16)) R(c, x, meioAv(r) - 1, 11, 2, '#f8d95e'); });
  TOWN.ruas.forEach(([t, a, b]) => { for (let y = meioAv(a) + 30; y < meioAv(b) - 34; y += 22) R(c, t * 16 + 15, y, 2, 11, '#f8d95e'); for (let r = a; r <= b && a === 0; r++) [-26, 34].forEach(d => { for (let i = 0; i < 6; i++) R(c, t * 16 + d, meioAv(r) - 11 + i * 4, 8, 2, '#f4f4f0'); }); });
  // caminho da porta até a calçada, postes e lixeirinhas
  TOWN.blds.concat(TOWN.vizinhas.map(v => ({ x: v[0], y: v[1] }))).forEach(b => { if (b.id !== 'lago' && b.id !== 'clube') R(c, b.x * 16 + 17, b.y * 16 + 32, 14, b.x > TOWN.fim ? 20 : 10, '#ecdc9c'); });
  for (let r = 0; r < 4; r++) for (let x = 40; x < TOWN.fim * 16; x += 118) { if (cruza(x)) continue; const y = meioAv(r) + 20; R(c, x, y - 26, 2, 26, '#4a5060'); R(c, x - 5, y - 27, 9, 2, '#4a5060'); R(c, x - 6, y - 25, 4, 3, '#ffe890'); }
  drawPraca(c);
  TOWN.vizinhas.forEach(([x, y, p, t]) => { casaBase(c, x * 16, y * 16, p, t); florzinhas(c, x * 16 + 34, y * 16 + 28); });
  TOWN.arvores.forEach(([x, y, n]) => arvoreGBA(c, x * 16 + 8, y * 16 + 14, n));
  TOWN.blds.forEach(b => PREDIOS[b.id](c, b.x * 16, b.y * 16));
  drawParque(c);
  placaEstrada(c, 53 * 16, 40, 'ALFENAS'); placaEstrada(c, 53 * 16 + 60, 40, 'UBERLÂNDIA'); placaEstrada(c, 52 * 16 + 4, 29 * 16 + 4, 'POÇOS DE CALDAS'); placaEstrada(c, 88 * 16, 38 * 16 + 4, 'SÃO PAULO');
  _townCv = cv; _townDe = de; return cv;
}

// ---------- caminhos do carro ----------
// da porta desce até a avenida, segue pelas ruas de menor distância e sobe até a porta do destino
function caminho(id) {
  const casa = TOWN.doors.find(d => d.id === 'casa'), alvo = TOWN.doors.find(d => d.id === id); if (!casa || !alvo) return null;
  const px = d => d.x * 16 + 8, a0 = filaDe(casa), a1 = filaDe(alvo), nos = [[px(casa), a0], [px(alvo), a1]];
  TOWN.ruas.forEach(([t, a, b]) => { for (let r = a; r <= b; r++) nos.push([t * 16 + 16, r]); });
  const dist = nos.map(() => 1e9), de = [], feitos = new Set(); dist[0] = 0;
  while (feitos.size < nos.length) {
    let u = -1; nos.forEach((_, i) => { if (!feitos.has(i) && (u < 0 || dist[i] < dist[u])) u = i; }); if (u === 1 || dist[u] >= 1e9) break; feitos.add(u);
    nos.forEach(([x, r], i) => { const [x0, r0] = nos[u]; let w = 1e9; if (r === r0) w = Math.abs(x - x0); else if (x === x0 && TOWN.ruas.some(([t, a, b]) => t * 16 + 16 === x && r >= a && r <= b && r0 >= a && r0 <= b)) w = Math.abs(r - r0) * FILA * 16; if (w < 1e9 && dist[u] + w < dist[i]) { dist[i] = dist[u] + w; de[i] = u; } });
  }
  const volta = []; for (let i = 1; i !== undefined; i = de[i]) volta.push(nos[i]);
  const porta = d => d.y * 16 + 16;
  return [[px(casa), porta(casa)]].concat(volta.reverse().map(([x, r]) => [x, meioAv(r)]), [[px(alvo), porta(alvo)]]);
}
const camDoMapa = x => Math.max(0, Math.min(TOWN.w * 16 - W, x - 120));
// altura da câmera: 'fundo' é onde acaba a parte visível (160 a pé, 112 com a caixa de texto do carro)
const camYDe = (y, fundo) => Math.round(clamp(y - (fundo - EX) / 2, EX, TOWN.h * 16 - fundo));
