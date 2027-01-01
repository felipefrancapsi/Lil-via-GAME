'use strict';
// ===== Cada lugar da cidade desenhado como ele é =====
// (x, y) = canto do lote (48x32); a porta fica no meio, embaixo
// no mapa o nome fica no alto, acima do telhado; nas outras telas, embaixo da casa
const TOWN_LEGENDA = y => Math.round((y - 32) / 144) * 144 + 32 + 34;
const PLACAS_NO_MAPA = []; let fundoDoMapa = null;   // onde há nome escrito no mapa: ninguém passa por cima
const guardarPlaca = (c, x, y, w, h) => { if (c === fundoDoMapa) PLACAS_NO_MAPA.push([x, y, w, h]); };
// no passeio e na rua só passa gente e carro: para a placa não ficar ali, mede-se até onde o desenho sobe
let topoObra = Infinity;
const novaObra = () => { topoObra = Infinity; };
function medirAltura(c) { const pinta = c.fillRect.bind(c); c.fillRect = (x, y, w, h) => { const m = c.getTransform(); if (m.a === 1 && m.d === 1 && y + m.f < topoObra) topoObra = y + m.f; pinta(x, y, w, h); }; /* desenho em miniatura (escalado) não conta */ }
function alturaDaPlaca(c, y, h) {
  const base = TOWN_LEGENDA(y) - 34; if (c !== fundoDoMapa) return base + 34;
  const topo = Math.min(base, topoObra);
  return Math.round(Math.max(1, base - 56, topo - h - 2));   // nunca sobe até o passeio da rua de cima
}
function placa(c, x, y, texto) {   // '\n' faz a placa de duas linhas
  const ls = texto.split('\n'), w = Math.max(...ls.map(l => Font.width(l))) + 4, px = x + 24 - (w >> 1), h = ls.length * 10 - 1, y0 = alturaDaPlaca(c, y, h);
  guardarPlaca(c, px - 1, y0 - 1, w + 2, h + 2); R(c, px - 1, y0 - 1, w + 2, h + 2, '#24243a'); R(c, px, y0, w, h, '#fffaf0');
  ls.forEach((l, i) => Font.draw(c, l, x + 24 - (Font.width(l) >> 1), y0 + 1 + i * 10, '#303040'));
}
function porta(c, x, y, cor = '#8a5a38') { R(c, x + 17, y + 18, 14, 14, '#24243a'); R(c, x + 18, y + 19, 12, 13, cor); R(c, x + 20, y + 21, 8, 11, '#c89060'); R(c, x + 27, y + 26, 1, 2, '#f2c94c'); }
function janela(c, x, y, w = 9, h = 8) { R(c, x - 1, y - 1, w + 2, h + 2, '#24243a'); R(c, x, y, w, h, '#bfe4f8'); R(c, x, y + (h >> 1), w, 1, '#fff'); R(c, x + (w >> 1), y, 1, h, '#fff'); }
// casa comum: parede e telhado com contorno
function casaBase(c, x, y, parede, telhado, corPorta) {
  R(c, x, y + 11, 48, 22, '#24243a'); R(c, x + 1, y + 12, 46, 20, parede); R(c, x + 1, y + 30, 46, 2, 'rgba(0,0,0,.12)');
  for (let i = 0; i < 11; i++) { const w = 26 + i * 2.6; R(c, x + 24 - w / 2 - 1, y + i, w + 2, 1, '#24243a'); R(c, x + 24 - w / 2, y + i, w, 1, i % 3 === 2 ? 'rgba(0,0,0,.18)' : telhado); if (i % 3 === 2) R(c, x + 24 - w / 2, y + i, w, 1, telhado), R(c, x + 24 - w / 2, y + i, w, 1, 'rgba(0,0,0,.18)'); }
  R(c, x, y + 11, 48, 1, '#24243a');
  porta(c, x, y, corPorta); janela(c, x + 5, y + 18); janela(c, x + 34, y + 18);
}
const toldo = (c, x, y, a, b) => { for (let i = 0; i < 12; i++) { R(c, x + i * 4, y, 4, 5, i % 2 ? a : b); R(c, x + i * 4, y + 5, 4, 2, i % 2 ? a : b); R(c, x + i * 4, y + 7, 4, 1, 'rgba(0,0,0,.2)'); } };
const florzinhas = (c, x, y) => ['#f68ab4', '#f8d95e', '#ffffff', '#f68ab4'].forEach((cl, i) => { R(c, x + i * 3, y, 2, 2, cl); R(c, x + i * 3, y + 2, 2, 2, '#3f9c6c'); });

const PREDIOS = {
  binho(c, x, y) { // prédio em São Paulo, com antena e estrela
    R(c, x + 3, y - 14, 42, 46, '#24243a'); R(c, x + 4, y - 13, 40, 45, '#eef2f8'); R(c, x + 4, y - 13, 40, 4, '#4a5a78');
    for (let j = y - 5; j < y + 18; j += 8) [8, 18, 26, 36].forEach(a => R(c, x + a, j, 5, 5, (a + j) % 3 ? '#7ab8e0' : '#ffe890'));
    R(c, x + 19, y + 19, 10, 13, '#24243a'); R(c, x + 20, y + 20, 8, 12, '#5a86b0');
    R(c, x + 12, y - 22, 1, 9, '#24243a'); R(c, x + 9, y - 20, 7, 1, '#24243a'); R(c, x + 34, y - 21, 1, 7, '#f8d048'); R(c, x + 31, y - 18, 7, 1, '#f8d048');
    placa(c, x, y + 7, 'BINHO E\nCARLA');
  },
  simone(c, x, y) { // casa das primas veterinárias, com patinha e botão de costura
    casaBase(c, x, y, '#fdf0f6', '#8a5ac8');
    disc(c, x + 24, y - 1, 4, 3, '#24243a'); [-6, -2, 3, 7].forEach((a, i) => disc(c, x + 24 + a, y - (i % 3 ? 7 : 5), 2, 2, '#24243a'));
    drawLaika(c, x + 58, y + 32, 0);
    placa(c, x, y + 7, 'TIA\nSIMONE');
  },
  vovosil(c, x, y) { // casa cheia de plantas, com a casinha da Lessi
    casaBase(c, x, y, '#fff6e0', '#3f8a6a');
    R(c, x + 36, y - 2, 6, 8, '#24243a'); R(c, x + 37, y - 1, 4, 7, '#b86a4a');
    const vaso = (vx, vy) => { R(c, vx, vy, 6, 4, '#b86a4a'); disc(c, vx + 3, vy - 3, 4, 3, '#3f9c5c'); R(c, vx + 2, vy - 6, 2, 2, '#f68ab4'); };
    [3, 11, 31, 40].forEach(a => vaso(x + a, y + 28));
    [6, 16].forEach(a => { disc(c, x + a, y - 1, 4, 3, '#3f9c5c'); R(c, x + a - 1, y + 2, 2, 5, '#3f9c5c'); });
    R(c, x + 52, y + 20, 14, 12, '#24243a'); R(c, x + 53, y + 21, 12, 11, '#d8904a'); R(c, x + 51, y + 17, 16, 4, '#c8404a'); R(c, x + 56, y + 25, 6, 7, '#4a2a1a'); drawLessi(c, x + 72, y + 32, 0);
    placa(c, x, y + 7, 'VOVÓ SIL');
  },
  voinha(c, x, y) { // casa com cozinha: chaminé fumegando e um bolo no telhado
    R(c, x + 36, y - 4, 8, 10, '#24243a'); R(c, x + 37, y - 3, 6, 9, '#b86a4a'); disc(c, x + 42, y - 8, 3, 2, '#f4f4f8'); disc(c, x + 45, y - 12, 4, 3, '#f4f4f8');
    casaBase(c, x, y, '#fff0d8', '#e87fa0');
    R(c, x + 6, y - 1, 14, 6, '#24243a'); R(c, x + 7, y, 12, 4, '#a86a40'); R(c, x + 7, y, 12, 2, '#fff8e8'); R(c, x + 12, y - 4, 2, 4, '#4a86d0'); R(c, x + 12, y - 6, 2, 2, '#f2a020');
    placa(c, x, y + 7, 'VOINHA'); florzinhas(c, x + 4, y + 28);
  },
  bisavo(c, x, y) { // casinha de bisa: varanda, cadeira de balanço e vasos
    casaBase(c, x, y, '#f4f0e0', '#6a8fd8');
    R(c, x + 1, y + 16, 46, 2, '#c8a070'); R(c, x + 2, y + 18, 2, 14, '#c8a070'); R(c, x + 44, y + 18, 2, 14, '#c8a070');
    R(c, x + 35, y + 26, 8, 2, '#8a5a38'); R(c, x + 41, y + 20, 2, 8, '#8a5a38'); R(c, x + 34, y + 30, 11, 1, '#8a5a38');
    florzinhas(c, x + 4, y + 28); placa(c, x, y + 7, 'BISA');
  },
  bar(c, x, y) { // bar: toldo listrado, caneca no alto e mesinha na calçada
    R(c, x, y + 2, 48, 31, '#24243a'); R(c, x + 1, y + 3, 46, 29, '#c8854a'); for (let i = 5; i < 30; i += 5) R(c, x + 1, y + 3 + i, 46, 1, '#a86a38');
    toldo(c, x, y + 9, '#c8302a', '#fff4e0'); porta(c, x, y, '#6a3a20'); janela(c, x + 4, y + 21, 10, 7);
    disc(c, x + 40, y + 25, 6, 2, '#fff8e8'); R(c, x + 39, y + 26, 2, 6, '#8a5a38'); R(c, x + 37, y + 20, 4, 5, '#f2b020'); R(c, x + 37, y + 19, 4, 2, '#fff');
    R(c, x + 18, y - 6, 10, 10, '#24243a'); R(c, x + 19, y - 4, 8, 7, '#f2b020'); R(c, x + 19, y - 5, 8, 2, '#fff'); R(c, x + 28, y - 3, 3, 5, '#24243a'); R(c, x + 28, y - 2, 2, 3, '#f8e2b8');
    placa(c, x, y - 0 + 7, 'BAR DO\nZÉ SOLDADO');
  },
  edilene(c, x, y) { // casa das coxinhas, com a moto na frente
    casaBase(c, x, y, '#fbe8f2', '#c07ad8');
    for (let i = 0; i < 9; i++) { const w = 2 + i; R(c, x + 9 - w / 2 - 1, y - 6 + i, w + 2, 1, '#24243a'); R(c, x + 9 - w / 2, y - 6 + i, w, 1, i < 2 ? '#c87820' : '#e8a040'); } R(c, x + 4, y + 3, 11, 1, '#24243a');
    placa(c, x, y + 7, 'COXINHA DA\nRAFA/MIGUEL');
    disc(c, x + 36, y + 30, 3, 3, '#24243a'); disc(c, x + 45, y + 30, 3, 3, '#24243a'); R(c, x + 36, y + 25, 10, 4, '#e84a50'); R(c, x + 43, y + 21, 2, 5, '#24243a'); R(c, x + 37, y + 23, 5, 2, '#24243a');
  },
  thamirez(c, x, y) { // confeitaria: cupcake gigante
    casaBase(c, x, y, '#fff0f6', '#e8b83c');
    disc(c, x + 24, y - 2, 9, 6, '#24243a'); disc(c, x + 24, y - 2, 8, 5, '#f68ab4'); disc(c, x + 24, y - 5, 4, 3, '#f9a8c8'); R(c, x + 23, y - 10, 3, 3, '#e8303a');
    R(c, x + 17, y + 1, 14, 7, '#24243a'); R(c, x + 18, y + 1, 12, 6, '#c89050'); for (let i = 0; i < 4; i++) R(c, x + 19 + i * 3, y + 1, 1, 6, '#a86a38');
    placa(c, x, y + 8, 'DOCE SONHO');
  },
  tia_te(c, x, y) { // casa dos livros: livro aberto no telhado e estrelas
    casaBase(c, x, y, '#f6ecd0', '#5a3a6a', '#6a2a3a');
    R(c, x + 13, y - 5, 23, 12, '#24243a'); R(c, x + 14, y - 4, 10, 10, '#fff8e8'); R(c, x + 25, y - 4, 10, 10, '#fff8e8'); R(c, x + 24, y - 4, 1, 10, '#a01c2c'); for (let i = 0; i < 4; i++) { R(c, x + 16, y - 2 + i * 2, 6, 1, '#8a8aa8'); R(c, x + 27, y - 2 + i * 2, 6, 1, '#8a8aa8'); }
    [[6, 0], [42, 2], [3, 8]].forEach(([a, b]) => { R(c, x + a, y + b, 1, 3, '#f8d95e'); R(c, x + a - 1, y + b + 1, 3, 1, '#f8d95e'); });
    placa(c, x, y + 8, 'CASA DA\nTIA TÊ');
  },
  distrib(c, x, y) { // galpão: porta de enrolar, caixas e garrafas
    R(c, x, y + 2, 48, 31, '#24243a'); R(c, x + 1, y + 3, 46, 29, '#c0ccd8'); R(c, x + 1, y + 3, 46, 5, '#4a6a8a');
    R(c, x + 13, y + 16, 22, 16, '#24243a'); R(c, x + 14, y + 17, 20, 15, '#8a96a8'); for (let i = 19; i < 31; i += 3) R(c, x + 14, y + i, 20, 1, '#6a7688');
    [[2, 24], [2, 16], [37, 24]].forEach(([a, b]) => { R(c, x + a, y + b, 9, 8, '#24243a'); R(c, x + a + 1, y + b + 1, 7, 6, '#d89a50'); R(c, x + a + 4, y + b + 1, 1, 6, '#a86a38'); });
    [39, 43].forEach(a => { R(c, x + a, y + 17, 3, 7, '#3a9a5a'); R(c, x + a + 1, y + 14, 1, 3, '#3a9a5a'); });
    placa(c, x, y + 8, 'DISTRIBUIDORA\nDO EDSON');
  },
  nany(c, x, y) { // açaí: balcão aberto, toldo roxo e copo gigante
    R(c, x, y + 4, 48, 29, '#24243a'); R(c, x + 1, y + 5, 46, 27, '#f2e6fa'); R(c, x + 4, y + 16, 40, 8, '#3a2450');
    toldo(c, x, y + 9, '#6a2a8a', '#f8d95e'); R(c, x + 2, y + 24, 44, 8, '#8a4ab0'); R(c, x + 2, y + 24, 44, 2, '#c89ae0'); [8, 20, 32].forEach(a => { disc(c, x + a + 2, y + 21, 3, 2, '#6a2a8a'); R(c, x + a, y + 21, 5, 3, '#fff'); });
    for (let i = 0; i < 10; i++) { const w = 16 - i * 0.6; R(c, x + 24 - w / 2 - 1, y - 6 + i, w + 2, 1, '#24243a'); R(c, x + 24 - w / 2, y - 6 + i, w, 1, i < 3 ? '#6a2a8a' : '#f4f4f8'); } R(c, x + 20, y - 8, 3, 3, '#e8303a'); R(c, x + 25, y - 8, 3, 3, '#f8d95e');
    placa(c, x, y + 4, 'AÇAÍ DOCE\nSONHO');
  },
  nana(c, x, y) { // casa das primas: escorregador e bola no quintal
    casaBase(c, x, y, '#e6f8f2', '#40b8a0');
    R(c, x + 37, y + 18, 2, 14, '#8a96a8'); for (let i = 0; i < 4; i++) R(c, x + 37, y + 20 + i * 3, 5, 1, '#8a96a8'); for (let i = 0; i < 12; i++) R(c, x + 39 + i * 0.7, y + 18 + i, 4, 2, '#e8504a');
    disc(c, x + 8, y + 28, 4, 4, '#24243a'); disc(c, x + 8, y + 28, 3, 3, '#4a86d0'); R(c, x + 7, y + 25, 2, 6, '#fff');
    placa(c, x, y + 7, 'CASA NANÁ\nE SILAS');
  },
  rayssa(c, x, y) { // casa do Benício: gol, bola e balões
    casaBase(c, x, y, '#fdf4e8', '#e8803a');
    R(c, x + 34, y + 21, 13, 1, '#ffffff'); R(c, x + 34, y + 21, 1, 11, '#ffffff'); R(c, x + 46, y + 21, 1, 11, '#ffffff'); for (let i = 1; i < 4; i++) { R(c, x + 34 + i * 3, y + 22, 1, 10, 'rgba(255,255,255,.55)'); R(c, x + 35, y + 21 + i * 3, 11, 1, 'rgba(255,255,255,.55)'); }
    disc(c, x + 40, y + 29, 3, 3, '#24243a'); disc(c, x + 40, y + 29, 2, 2, '#ffffff');
    [[4, -3, '#8ec4f0'], [9, -6, '#f6a04a'], [13, -2, '#f8d95e']].forEach(([a, b, k]) => { R(c, x + a, y + b + 3, 1, 8, '#ffffff'); disc(c, x + a, y + b, 4, 4, '#24243a'); disc(c, x + a, y + b, 3, 3, k); });
    placa(c, x, y + 7, 'CASA DO\nBENÍCIO');
  },
  kadu(c, x, y) { // casa da Dudinha: laço branco no telhado e bloquinhos no quintal
    casaBase(c, x, y, '#f6f0e2', '#2f8a5c', '#a8683c');
    R(c, x + 12, y - 5, 10, 9, '#24243a'); R(c, x + 26, y - 5, 10, 9, '#24243a'); R(c, x + 13, y - 4, 8, 7, '#ffffff'); R(c, x + 27, y - 4, 8, 7, '#ffffff'); R(c, x + 20, y - 3, 8, 5, '#24243a'); R(c, x + 21, y - 2, 6, 3, '#e4e4ee'); R(c, x + 15, y - 2, 3, 3, '#dcdce8'); R(c, x + 30, y - 2, 3, 3, '#dcdce8');
    [['#e84a50', 34, 27], ['#f8c030', 40, 27], ['#4a86d0', 37, 22]].forEach(([k, a, b]) => { R(c, x + a, y + b, 6, 6, '#24243a'); R(c, x + a + 1, y + b + 1, 4, 4, k); }); florzinhas(c, x + 3, y + 28);
    placa(c, x, y + 7, 'CASA DA\nDUDINHA');
  },
  casaedson(c, x, y) { // casa da família: caixa do vovô palhaço na porta, vaso e casinha de bicho
    casaBase(c, x, y, '#fbeed4', '#8a2f4a', '#a8683c');
    R(c, x + 9, y + 1, 7, 8, '#24243a'); R(c, x + 10, y + 2, 5, 7, '#c8a078'); [0, 1].forEach(i => disc(c, x + 12 + i * 2, y - 4 - i * 4 + Math.round(Math.sin(T / 30 + i)), 2, 2, 'rgba(255,255,255,.8)'));
    R(c, x + 33, y + 25, 13, 8, '#24243a'); R(c, x + 34, y + 26, 11, 7, '#d89a50'); R(c, x + 38, y + 28, 4, 5, '#4a2a18'); for (let i = 0; i < 4; i++) R(c, x + 38 - i * 2, y + 22 + i, 3 + i * 4, 1, '#e8505a'); florzinhas(c, x + 3, y + 28);
    placa(c, x, y + 7, 'CASA DO\nTIO EDSON');
  },
  decor(c, x, y) { // loja: vitrine larga com sofá e abajur, toldo verde
    R(c, x, y + 2, 48, 31, '#24243a'); R(c, x + 1, y + 3, 46, 29, '#f8f0e4'); R(c, x + 1, y + 3, 46, 5, '#b8863a'); toldo(c, x, y + 8, '#3f9a5c', '#ffffff');
    R(c, x + 3, y + 17, 27, 14, '#24243a'); R(c, x + 4, y + 18, 25, 12, '#fff4d0'); R(c, x + 8, y + 23, 13, 5, '#ec7ca4'); R(c, x + 6, y + 25, 3, 4, '#ec7ca4'); R(c, x + 20, y + 25, 3, 4, '#ec7ca4'); R(c, x + 25, y + 22, 1, 8, '#8a6038'); R(c, x + 24, y + 20, 3, 3, '#f8c030');
    R(c, x + 33, y + 17, 12, 16, '#24243a'); R(c, x + 34, y + 18, 10, 15, '#3f9a5c'); R(c, x + 36, y + 20, 6, 8, '#bfe4f8'); R(c, x + 42, y + 26, 1, 2, '#f2c94c');
    placa(c, x, y + 7, 'IRAÍDES\nDECOR');
  },
  casapetrous(c, x, y) { // casa do casal: coração no alto, tênis na porta e pesinho no jardim
    casaBase(c, x, y, '#eaf0f8', '#3a5a9a', '#c8703a');
    c.drawImage(ICON.heart, x + 20, y - 2); R(c, x + 3, y + 29, 9, 2, '#8a92a4'); [2, 11].forEach(a => { R(c, x + a, y + 26, 3, 7, '#24243a'); }); [33, 38].forEach((a, i) => { R(c, x + a, y + 29, 4, 3, i ? '#e86a9a' : '#4a86d0'); R(c, x + a, y + 31, 5, 1, '#ffffff'); });
    placa(c, x, y + 7, 'PETROUS\nE ESTELA');
  },
  academia(c, x, y) { // galpão da academia: halter gigante no alto e vitrine
    R(c, x, y + 6, 48, 27, '#24243a'); R(c, x + 1, y + 7, 46, 25, '#3a4a78'); R(c, x + 1, y + 7, 46, 4, '#2a3658'); R(c, x + 1, y + 11, 46, 2, '#f8c030'); R(c, x + 1, y + 30, 46, 2, 'rgba(0,0,0,.2)');
    R(c, x + 10, y - 2, 28, 4, '#24243a'); R(c, x + 11, y - 1, 26, 2, '#d8dce8'); [[6, 5, 14], [10, 4, 10], [34, 4, 10], [37, 5, 14]].forEach(([a, w, h]) => { R(c, x + a, y - (h >> 1), w, h, '#24243a'); R(c, x + a + 1, y - (h >> 1) + 1, w - 2, h - 2, h > 10 ? '#e84a50' : '#f8c030'); }); R(c, x + 15, y + 2, 1, 4, '#24243a'); R(c, x + 32, y + 2, 1, 4, '#24243a');
    [[3, 0], [33, 1]].forEach(([a, k]) => { R(c, x + a, y + 16, 13, 13, '#24243a'); R(c, x + a + 1, y + 17, 11, 11, '#bfe4f8'); R(c, x + a + 2, y + 18, 2, 6, '#ffffff'); if (k) { R(c, x + a + 3, y + 24, 7, 1, '#5a5a6c'); R(c, x + a + 2, y + 22, 2, 5, '#24243a'); R(c, x + a + 9, y + 22, 2, 5, '#24243a'); } else { R(c, x + a + 6, y + 17, 1, 2, '#24243a'); R(c, x + a + 4, y + 19, 5, 8, '#c8303a'); } });
    porta(c, x, y, '#f8c030'); placa(c, x, y + 7, 'ACADEMIA DO\nTIO PETROUS');
  },
  jhow(c, x, y) { // casa da família: coração, cerca e jardim
    casaBase(c, x, y, '#fdeee0', '#d86a4a');
    c.drawImage(ICON.heart, x + 20, y - 2);
    for (let a = 1; a < 17; a += 4) { R(c, x + a, y + 26, 2, 6, '#fff'); R(c, x + 31 + a, y + 26, 2, 6, '#fff'); } R(c, x + 1, y + 28, 15, 1, '#fff'); R(c, x + 32, y + 28, 15, 1, '#fff');
    placa(c, x, y + 7, 'CASA DOS\nPADRINHOS');
  },
  clube(c, x, y) { // portaria do clube com piscina, toboágua e guarda-sol
    R(c, x - 2, y + 2, 52, 31, '#24243a'); R(c, x - 1, y + 3, 50, 29, '#f4f0e4'); R(c, x + 2, y + 17, 30, 13, '#2a9ad8'); R(c, x + 3, y + 18, 28, 11, '#52c4ee');
    R(c, x + 41, y - 6, 3, 34, '#8a96a8'); for (let i = 0; i < 18; i++) { R(c, x + 40 - i, y - 4 + i * 1.4, 3, 4, '#f8d030'); R(c, x + 40 - i, y - 4 + i * 1.4, 3, 1, '#e8504a'); }
    R(c, x + 9, y, 1, 14, '#8a5a34'); for (let i = 0; i < 5; i++) R(c, x + 8 - i * 2, y - 4 + i, 3 + i * 4, 1, i % 2 ? '#fff' : '#e8504a');
    placa(c, x, y + 7, 'ALFENAS\nTÊNIS CLUBE');
  },
  piscina(c, x, y) { // piscina de verdade, com raias e escada
    R(c, x - 2, y, 52, 33, '#24243a'); R(c, x - 1, y + 1, 50, 31, '#e8e0d0'); for (let i = 0; i < 50; i += 6) R(c, x - 1 + i, y + 1, 1, 31, '#d0c8b8');
    R(c, x + 2, y + 9, 44, 20, '#24243a'); R(c, x + 3, y + 10, 42, 18, '#40b8e0');
    [16, 22].forEach(b => { for (let i = 0; i < 42; i += 4) R(c, x + 3 + i, y + b, 2, 1, (i >> 2) % 2 ? '#e84a4a' : '#fff'); });
    for (let i = 0; i < 8; i++) R(c, x + 6 + i * 5, y + 12 + (i % 3) * 6, 3, 1, '#a8e4f8');
    R(c, x + 40, y + 6, 1, 10, '#e8eef4'); R(c, x + 44, y + 6, 1, 10, '#e8eef4'); [8, 11, 14].forEach(b => R(c, x + 40, y + b, 5, 1, '#e8eef4'));
    disc(c, x + 12, y + 19, 4, 3, '#f8d95e'); disc(c, x + 12, y + 19, 2, 1, '#40b8e0');
    placa(c, x, y - 2, 'AULA DE\nNATAÇÃO');
  },
  musica(c, x, y) { // escola de música: nota gigante e teclas de piano
    casaBase(c, x, y, '#f2eafc', '#8a52d8');
    disc(c, x + 18, y + 4, 4, 3, '#24243a'); disc(c, x + 30, y + 2, 4, 3, '#24243a'); R(c, x + 20, y - 8, 2, 12, '#24243a'); R(c, x + 32, y - 10, 2, 12, '#24243a'); for (let i = 0; i < 14; i++) R(c, x + 20 + i, y - 8 - (i >> 2), 1, 3, '#24243a');
    R(c, x + 2, y + 27, 14, 5, '#fff'); R(c, x + 32, y + 27, 14, 5, '#fff'); for (let a = 2; a < 16; a += 3) { R(c, x + a + 2, y + 27, 1, 3, '#24243a'); R(c, x + a + 32, y + 27, 1, 3, '#24243a'); }
    placa(c, x, y + 8, 'AULA DE\nMÚSICA');
  },
  ingles(c, x, y) { // escola de inglês: bandeira e letras ABC
    casaBase(c, x, y, '#eef0fa', '#d03a4a', '#2a3a6a');
    R(c, x + 3, y - 8, 1, 18, '#24243a'); R(c, x + 4, y - 8, 16, 11, '#24243a'); R(c, x + 4, y - 7, 15, 9, '#2a4a9a'); R(c, x + 4, y - 4, 15, 3, '#fff'); R(c, x + 10, y - 7, 3, 9, '#fff'); R(c, x + 4, y - 3, 15, 1, '#e8303a'); R(c, x + 11, y - 7, 1, 9, '#e8303a');
    Font.draw(c, 'ABC', x + 27, y - 3, '#fff', '#24243a');
    placa(c, x, y + 8, 'AULA DE\nINGLÊS');
  },
  casa(c, x, y) { // a casa da Lilívia
    casaBase(c, x, y, '#fff0d8', '#d05a4a');
    R(c, x + 36, y - 2, 6, 8, '#24243a'); R(c, x + 37, y - 1, 4, 7, '#b86a4a'); c.drawImage(ICON.heart, x + 20, y - 1);
    florzinhas(c, x + 3, y + 28); florzinhas(c, x + 34, y + 28); placa(c, x, y + 7, 'NOSSA CASA');
  },
  hospital(c, x, y) { // hospital: prédio branco alto, cruz vermelha e muitas janelas
    R(c, x - 1, y - 6, 50, 39, '#24243a'); R(c, x, y - 5, 48, 37, '#f6fafc'); R(c, x, y - 5, 48, 3, '#c8d4e0');
    R(c, x + 18, y - 9, 12, 12, '#24243a'); R(c, x + 19, y - 8, 10, 10, '#fff'); R(c, x + 23, y - 7, 2, 8, '#e8303a'); R(c, x + 20, y - 4, 8, 2, '#e8303a');
    [3, 11, 33, 41].forEach(a => [0, 18].forEach(b => janela(c, x + a, y + b, 4, 6)));
    porta(c, x, y, '#8aa0c0'); R(c, x + 19, y + 20, 10, 12, '#bfe4f8'); R(c, x + 23, y + 20, 2, 12, '#8aa0c0');
    placa(c, x, y + 7, 'HOSPITAL');
  },
  consultorio(c, x, y) { // consultório: letra psi e janela cheia de livros
    casaBase(c, x, y, '#f0ead8', '#4a7a6a', '#5a3a2a');
    disc(c, x + 24, y - 1, 8, 8, '#24243a'); disc(c, x + 24, y - 1, 7, 7, '#fffaf0');
    R(c, x + 23, y - 6, 2, 11, '#4a3a8a'); R(c, x + 20, y - 5, 2, 5, '#4a3a8a'); R(c, x + 26, y - 5, 2, 5, '#4a3a8a'); R(c, x + 21, y, 6, 2, '#4a3a8a');
    [5, 34].forEach(a => ['#a83a3a', '#3a5a8a', '#4a7a4a', '#c89030'].forEach((cl, i) => R(c, x + a + i * 2 + 1, y + 20 + (i % 2), 1, 5, cl)));
    placa(c, x, y + 8, 'CONSULTÓRIO\nDO PAPALECO');
  },
  lago(c, x, y) { // não é casa: é o lago, com beira de areia, deque, patos e peixe
    const cx = x + 22, cy = y + 14;
    disc(c, cx, cy + 1, 40, 19, '#cdbb72'); disc(c, cx, cy, 38, 17, '#e8d898'); disc(c, cx, cy - 1, 34, 14, '#2a7ab0'); disc(c, cx, cy - 2, 32, 12, '#48a8dc');
    [[-20, -6], [8, -9], [16, 2], [-8, 4]].forEach(([a, b]) => R(c, cx + a, cy + b, 7, 1, '#a8e0f8'));
    R(c, cx - 5, cy + 4, 12, 15, '#8a5a38'); for (let i = 0; i < 15; i += 3) R(c, cx - 4, cy + 4 + i, 10, 2, '#c89060');   // deque
    disc(c, cx - 14, cy - 3, 4, 3, '#fff'); disc(c, cx - 11, cy - 6, 2, 2, '#fff'); R(c, cx - 9, cy - 6, 2, 1, '#f2a020');   // pato
    R(c, cx + 14, cy - 4, 6, 3, '#f2a040'); R(c, cx + 20, cy - 5, 2, 5, '#f2a040'); R(c, cx + 15, cy - 3, 1, 1, '#24243a');   // peixe
    [[-31, 4], [-27, 8], [29, -6], [33, 0]].forEach(([a, b]) => { R(c, cx + a, cy + b - 8, 1, 9, '#3f8f48'); R(c, cx + a - 1, cy + b - 9, 3, 4, '#8a5a38'); });   // juncos
    placa(c, x - 2, y - 7, 'LAGO');
  }
};
// parque: gramado cercado, balanço, escorregador, gira-gira, areia, banco e árvores
function drawParque(c) {
  const px = TOWN.park.x * 16, w = TOWN.park.w * 16, py = TOWN.park.y * 16;
  R(c, px - 1, py - 1, w + 2, 34, '#24243a'); R(c, px, py, w, 32, '#8ed878');
  for (let a = 2; a < w - 4; a += 8) { R(c, px + a, py - 2, 2, 6, '#c89060'); if (Math.abs(a - 72) > 14) R(c, px + a, py + 27, 2, 6, '#c89060'); }
  R(c, px, py, w, 1, '#a86a38'); R(c, px, py + 29, 58, 1, '#a86a38'); R(c, px + 88, py + 29, w - 88, 1, '#a86a38');
  R(c, px + 58, py + 4, 30, 30, '#ecdc9c');   // caminho da entrada
  // balanço
  R(c, px + 4, py + 6, 2, 20, '#c8504a'); R(c, px + 36, py + 6, 2, 20, '#c8504a'); R(c, px + 3, py + 5, 37, 2, '#c8504a');
  [11, 25].forEach(a => { R(c, px + a, py + 7, 1, 13, '#8a8a98'); R(c, px + a + 6, py + 7, 1, 13, '#8a8a98'); R(c, px + a - 1, py + 20, 9, 2, '#4a86d0'); });
  // escorregador
  R(c, px + 92, py + 7, 2, 19, '#8a96a8'); for (let i = 0; i < 5; i++) R(c, px + 92, py + 10 + i * 3, 6, 1, '#8a96a8'); R(c, px + 92, py + 6, 8, 3, '#f2c230'); for (let i = 0; i < 16; i++) R(c, px + 99 + i, py + 8 + i, 5, 3, '#e8504a');
  // gira-gira
  disc(c, px + 125, py + 20, 9, 6, '#24243a'); disc(c, px + 125, py + 19, 8, 5, '#f68ab4'); R(c, px + 117, py + 19, 16, 1, '#fff'); R(c, px + 124, py + 9, 2, 10, '#8a96a8');
  placa(c, px + 49, py, 'PARQUE');
  arvoreGBA(c, px + 49, py + 23); arvoreGBA(c, px + w + 1, py + 26);
}

// a cachorrinha Lessi, shih tzu preta e branca (x, y = pé)
function drawLessi(c, x, y, t) {
  x = Math.round(x); y = Math.round(y); const rabo = (t >> 2) & 1, K = '#1c1a22', W1 = '#fbf8f2', W2 = '#dcd6cc';
  R(c, x - 8, y - 12 + rabo, 3, 5, W1); R(c, x - 7, y - 13 + rabo, 2, 2, K);                              // rabo peludo
  R(c, x - 6, y - 8, 10, 6, W1); R(c, x - 5, y - 8, 4, 3, K); R(c, x - 6, y - 2, 3, 2, W2); R(c, x, y - 2, 3, 2, W2); R(c, x + 4, y - 2, 3, 2, W1);
  R(c, x, y - 8, 7, 6, W1);                                                                               // peito
  R(c, x - 1, y - 17, 11, 9, K); R(c, x - 2, y - 14, 3, 8, K); R(c, x + 8, y - 14, 3, 8, K);              // cabeça e orelhas caídas
  R(c, x + 3, y - 17, 3, 6, W1); R(c, x + 2, y - 11, 5, 4, W1); R(c, x + 1, y - 10, 7, 2, W1);            // lista branca e focinho
  R(c, x + 2, y - 13, 1, 1, W1); R(c, x + 6, y - 13, 1, 1, W1);                                           // olhinhos
  R(c, x + 4, y - 11, 2, 1, K); R(c, x + 4, y - 8, 2, 1, '#f68a9a');
}
// a cachorrinha Laika: caramelo, peito e patas brancos, orelhas pretas, focinho grisalho (x, y = pé)
function drawLaika(c, x, y, t) {
  x = Math.round(x); y = Math.round(y); const rabo = (t >> 2) & 1, C = '#b8622c', CL = '#d0854a', W1 = '#fbf4e8', G = '#d8d0c8', K = '#24202a';
  R(c, x - 10, y - 8 - rabo, 4, 2, W1); R(c, x - 9, y - 10 - rabo, 2, 3, C);                      // rabo
  R(c, x - 8, y - 12, 13, 7, C); R(c, x - 7, y - 12, 8, 1, CL); R(c, x + 2, y - 9, 4, 4, W1);       // corpo e peito
  [-8, -4, 2, 6].forEach(a => { R(c, x + a, y - 6, 2, 6, W1); R(c, x + a, y - 1, 3, 1, '#e8dccc'); });   // patas brancas
  R(c, x + 2, y - 19, 9, 8, C); R(c, x, y - 18, 3, 7, K); R(c, x + 10, y - 18, 3, 7, K);            // cabeça e orelhas
  R(c, x + 6, y - 19, 1, 4, G); R(c, x + 4, y - 14, 6, 4, G); R(c, x + 5, y - 13, 4, 3, W1);        // focinho grisalho
  R(c, x + 4, y - 16, 2, 2, K); R(c, x + 8, y - 16, 2, 2, K); R(c, x + 6, y - 13, 2, 2, K);
  R(c, x + 3, y - 11, 8, 1, '#8ab8c8');                                                             // coleira
}

