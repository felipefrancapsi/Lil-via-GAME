'use strict';
// ===== Alfenas Tênis Clube: a entrada e os onze espaços =====
const emTreino = () => !!S && S.min >= 420 && S.min < 510;   // a Voinha e a Edilene treinam todo dia, das 7h às 8h30

// ---------- a frente, como na foto: a marquise com as plantas caindo, a torre bege e o muro pintado ----------
const coqueiroATC = (c, x, y, h, k = 1) => {   // (x, y) = pé do tronco
  R(c, x - k, y - h, 2 * k + 1, h, '#8a7a68'); R(c, x - k, y - h, 1, h, '#b0a08c'); for (let j = 6; j < h; j += 6) R(c, x - k, y - j, 2 * k + 1, 1, '#6e6050'); R(c, x - k, y - h, 2 * k + 1, Math.round(h * .22), '#6a9a4a');
  for (let f = 0; f < 9; f++) { const a = Math.PI + f / 8 * Math.PI, L = 9 * k + 4; for (let i = 0; i < L; i++) { const q = i / L; R(c, x + Math.cos(a) * i * 1.15, y - h + Math.sin(a) * i * .6 + q * q * 9 * k, 2, 2 + (i % 2 ? k : 0), f % 2 ? '#2f7a40' : '#469a50'); } }
};
const cerca_viva = (c, x0, x1, y, h) => { for (let x = x0; x <= x1; x += 7) { const q = (x * 13) % 5; disc(c, x, y + h / 2 + q - 2, 8, h / 2 + 1, '#1f5230'); disc(c, x - 2, y + h / 2 + q - 4, 5, h / 2 - 3, '#2f7040'); } for (let i = 0; i < (x1 - x0); i += 3) R(c, x0 + i, y + 2 + (i * 7) % (h - 4), 2, 1, '#4a9054'); };
function torreATC(c, x, y, h) {
  R(c, x - 1, y - 1, 54, h + 1, '#24243a'); R(c, x, y, 24, h, '#e8d4bc'); R(c, x + 24, y, 28, h, '#d4bea4'); R(c, x, y, 52, 1, '#f8eadb'); R(c, x + 27, y + 9, 23, 14, '#4a4440'); for (let j = 10; j < 23; j += 2) R(c, x + 27, y + j, 23, 1, '#7a706a');
  ['A', 'T', 'C'].forEach((l, i) => { const w = Font.width(l); Font.draw(c, l, x + 12 - (w >> 1), y + 4 + i * 9, '#1c1c24'); });
}
const muralDoMuro = (c, x, y, w) => { R(c, x, y + 1, w, 19, '#d8ac3a'); R(c, x + 4, y - 1, w - 8, 3, '#d8ac3a'); R(c, x + 2, y + 2, w - 4, 16, '#2456a0'); for (let i = 0; i < w - 6; i += 5) { R(c, x + 3 + i, y + 3 + (i * 3) % 7, 4, 2, '#3a7ac8'); R(c, x + 3 + i, y + 8 + (i * 5) % 4, 3, 2, '#1a3a7a'); } for (let i = 0; i < w - 4; i++) { const m = 3 + Math.round(Math.abs(Math.sin((i + x) / 5)) * 4); R(c, x + 2 + i, y + 18 - m, 1, m, i % 6 < 3 ? '#2a9a7a' : '#3aaa6a'); } [[5, 5], [w - 12, 7]].forEach(([a, b]) => R(c, x + a, y + b, 6, 2, '#f4f8ff')); };
function frenteClube(c) {
  _ceu(c, '#7a7a80'); coqueiroATC(c, 30, 60, 26); coqueiroATC(c, 52, 58, 32); coqueiroATC(c, 104, 50, 22);
  R(c, 92, 38, 62, 20, '#24243a'); R(c, 93, 39, 60, 3, '#d8c0a4'); R(c, 93, 42, 60, 16, '#4a4648'); torreATC(c, 150, 4, 56); coqueiroATC(c, 218, 62, 48, 2);
  R(c, 12, 56, 128, 28, '#24243a'); R(c, 12, 52, 128, 9, '#b8a890'); R(c, 12, 60, 128, 1, '#6a5e50'); R(c, 12, 61, 128, 23, '#33313a'); for (let x = 18; x < 138; x += 17) { R(c, x, 61, 6, 23, '#a8a098'); R(c, x, 61, 2, 23, '#c8c0b6'); } R(c, 70, 66, 11, 18, '#bfe0f0'); R(c, 75, 66, 1, 18, '#24243a');
  for (let x = 8; x < 142; x += 4) { const h = 10 + (x * 7) % 7; R(c, x, 46, 4, h, '#2f7040'); R(c, x, 46 + h - 2, 2, 3, '#3f8a4c'); disc(c, x + 2, 46, 4, 3, '#3f8a4c'); R(c, x + 1, 44 + (x % 3), 2, 1, '#6ab868'); }
  _arvore(c, 2, 74, 18); R(c, 139, 50, 12, 34, '#24243a'); R(c, 140, 51, 10, 33, '#c8b494'); for (let i = 0; i < 12; i++) R(c, 141 + (i * 5) % 8, 53 + (i * 7) % 29, 2, 1, '#a89474');
  cerca_viva(c, 158, 240, 40, 26); R(c, 151, 62, 89, 22, '#a8a8aa'); R(c, 151, 62, 89, 1, '#d0d0d0'); R(c, 151, 63, 13, 21, '#24243a'); R(c, 152, 64, 11, 20, '#f0f0f0'); muralDoMuro(c, 168, 64, 30); muralDoMuro(c, 203, 64, 35);
  R(c, 144, 20, 2, 66, '#5a4a3e'); for (let i = 0; i < 20; i++) R(c, 143 - i, 30 - Math.round(i * .5), 2, 1, '#6a7078'); R(c, 120, 19, 6, 2, '#c8ccd4'); for (let x = 0; x < 240; x += 3) { R(c, x, 24 + Math.round(Math.sin(x / 76) * 5), 2, 1, '#4a5060'); }
  for (let x = 84; x < 138; x += 9) R(c, x, 92, 5, 3, '#f0f0ec'); R(c, 60, 92, 20, 3, '#3a8ad0');
}
function miniClube(c, x, y) {
  coqueiroATC(c, x + 5, y + 18, 15); coqueiroATC(c, x + 44, y + 20, 18); R(c, x + 24, y - 8, 16, 34, '#24243a'); R(c, x + 25, y - 7, 9, 32, '#e8d4bc'); R(c, x + 34, y - 7, 5, 32, '#d4bea4'); [-6, 1, 8].forEach((j, i) => Font.draw(c, 'ATC'[i], x + 27, y + j, '#1c1c24'));
  R(c, x - 2, y + 18, 32, 15, '#24243a'); R(c, x - 1, y + 21, 30, 11, '#33313a'); for (let i = 1; i < 28; i += 6) R(c, x + i, y + 21, 2, 11, '#b8b0a6'); for (let i = -2; i < 30; i += 3) R(c, x + i, y + 15, 3, 5 + (i + 2) % 4, '#3f8a4c'); for (let i = -2; i < 30; i += 6) R(c, x + i, y + 15, 2, 1, '#6ab868');
  for (let i = 31; i < 50; i += 4) disc(c, x + i, y + 19, 4, 4, '#2f7040'); R(c, x + 30, y + 21, 21, 12, '#24243a'); R(c, x + 31, y + 22, 19, 10, '#a8a8aa'); [33, 42].forEach(i => { R(c, x + i, y + 23, 7, 8, '#d8ac3a'); R(c, x + i + 1, y + 24, 5, 4, '#2456a0'); R(c, x + i + 1, y + 28, 5, 2, '#3aaa6a'); });
}
PREDIOS.clube = (c, x, y) => { miniClube(c, x, y); placa(c, x, y - 10, 'ALFENAS\nTÊNIS CLUBE'); };

// ---------- desenhos ----------
LA_FORA.push('clube_piscina');   // a piscina é desenhada em art2.js
const ceuDoClube = (c, chao) => { const n = isNight(); R(c, 0, 0, 240, 60, n ? '#2a2c5a' : '#bfe6fa'); if (n) for (let i = 0; i < 16; i++) R(c, (i * 53) % 240, (i * 17) % 34, 1, 1, '#ffffff'); else [[40, 20], [176, 14]].forEach(([x, y]) => { const q = x + Math.sin(T / 90 + x) * 5; disc(c, q, y, 11, 5, '#ffffff'); disc(c, q + 9, y + 2, 8, 4, '#ffffff'); }); for (let i = 0; i < 13; i++) { disc(c, i * 20 + 4, 42, 13, 9, '#3f8a48'); disc(c, i * 20 + 1, 39, 8, 5, '#5aa860'); } R(c, 0, 46, 240, 66, chao); };
const grade = (c, y, h) => { for (let x = 0; x < 240; x += 6) R(c, x, y, 1, h, '#8aa0a8'); for (let j = y; j < y + h; j += 6) R(c, 0, j, 240, 1, '#8aa0a8'); R(c, 0, y - 1, 240, 2, '#4a6a78'); };
const redeDeJogo = (c, y, h, cor = '#ffffff') => { R(c, 18, y - 2, 3, h + 6, '#4a5060'); R(c, 219, y - 2, 3, h + 6, '#4a5060'); for (let x = 21; x < 219; x += 4) R(c, x, y, 1, h, 'rgba(255,255,255,.75)'); for (let j = 0; j < h; j += 4) R(c, 21, y + j, 198, 1, 'rgba(255,255,255,.75)'); R(c, 20, y - 1, 200, 2, cor); };
const taboas = (c, y, cor) => { R(c, 0, y, 240, 112 - y, cor); for (let j = y; j < 112; j += 8) { R(c, 0, j, 240, 1, tom(cor, .88)); for (let x = (j * 7) % 40; x < 240; x += 40) R(c, x, j, 1, 8, tom(cor, .88)); } };
Object.assign(CENAS, {
  clube(c, t) {   // a entrada: a alameda, a sede, e cada espaço lá no fundo
    ceuDoClube(c, '#86cf62');
    coqueiroATC(c, 30, 60, 34); coqueiroATC(c, 214, 58, 40); R(c, 52, 24, 136, 34, '#24243a'); R(c, 53, 25, 134, 32, '#e8d4bc'); R(c, 50, 20, 140, 7, '#b8a890'); for (let x = 49; x < 191; x += 4) { const h = 6 + (x * 7) % 6; R(c, x, 19, 4, h, '#2f7040'); R(c, x, 18 + h, 2, 2, '#3f8a4c'); R(c, x + 1, 18, 2, 1, '#6ab868'); }
    { const n = 'ALFENAS TÊNIS CLUBE', w = Font.width(n); placaNoAlto(c, 15, () => { R(c, 119 - (w >> 1) - 5, 1, w + 12, 14, '#24243a'); R(c, 120 - (w >> 1) - 5, 2, w + 10, 12, '#1f5a8a'); Font.draw(c, n, 120 - (w >> 1), 5, '#ffffff'); }); }
    [60, 84, 148, 172].forEach(x => { sinal(c, x, 40, 12, 12, isNight() ? '#f8e08a' : '#8ac8e8'); R(c, x + 1, 41, 3, 4, '#ffffff'); }); sinal(c, 108, 38, 24, 20, '#8a5a38'); R(c, 119, 38, 2, 20, '#24243a');
    sinal(c, 4, 46, 40, 16, '#c8683a'); R(c, 6, 48, 36, 1, '#ffffff'); R(c, 6, 59, 36, 1, '#ffffff'); R(c, 23, 46, 1, 16, '#ffffff');
    sinal(c, 197, 48, 40, 14, '#40b0e0'); for (let i = 0; i < 4; i++) R(c, 200 + i * 9 + Math.round(Math.sin(t / 20 + i)), 52 + (i % 2) * 4, 5, 1, '#d8f4ff'); for (let i = 0; i < 16; i++) R(c, 234 - i, 30 + i, 3, 4, '#f8d030');
    for (let y = 58; y < 112; y++) { const w = 14 + (y - 58) * 1.5; R(c, 120 - w, y, w * 2, 1, y % 9 ? '#eadfc4' : '#d4c6a4'); }
    [[20, 84], [222, 82], [58, 72], [184, 72]].forEach(([x, y]) => { disc(c, x, y, 11, 7, '#3f8a48'); disc(c, x - 2, y - 2, 7, 4, '#5ab05a'); [[-5, 1], [2, -2], [5, 3]].forEach(([a, b], i) => disc(c, x + a, y + b, 1, 1, ['#f06a8a', '#ffe060', '#ffffff'][i])); });
  },
  clube_academia(c, t) {
    R(c, 0, 0, 240, 64, '#dce6f0'); R(c, 0, 62, 240, 50, '#4a5266'); for (let i = 0; i < 80; i++) R(c, (i * 67) % 240, 66 + (i * 29) % 46, 1, 1, '#6a7288');
    if (place.actors.some(a => a.espelho)) espelhoGrande(c, 4, 20, 94, 62, 73); else { sinal(c, 4, 20, 94, 62, '#9aa4b4'); R(c, 6, 22, 90, 58, '#cfe6f2'); }
    sinal(c, 190, 18, 42, 30, '#bfe4f8'); R(c, 210, 18, 2, 30, '#24243a'); disc(c, 199, 46, 8, 5, '#5ab05a');
    [[106, 0], [148, 1]].forEach(([x, k]) => { sinal(c, x + 24, 34, 6, 32, '#3a4050'); sinal(c, x, 66, 32, 6, '#2e3240'); for (let i = 0; i < 6; i++) R(c, x + (i * 6 + Math.floor(t / 4)) % 32, 67, 2, 4, '#5a6070'); sinal(c, x + 20, 30, 12, 7, ['#5ac07a', '#f8a040'][k]); });
    [['#e84a50', 192], ['#f8c030', 206], ['#4a86d0', 220]].forEach(([k, x]) => { R(c, x - 1, 57, 11, 7, '#24243a'); R(c, x, 58, 3, 5, k); R(c, x + 6, 58, 3, 5, k); R(c, x + 3, 60, 3, 1, '#c8ccd8'); }); R(c, 188, 64, 46, 3, '#24243a');
    placaDaSala(c, 'ACADEMIA DO CLUBE', '#1f5a8a');
  },
  clube_sauna(c, t) {
    taboas(c, 0, '#c8905a'); R(c, 0, 78, 240, 34, '#a8b4bc'); for (let x = 0; x < 240; x += 20) R(c, x, 78, 1, 34, '#8a98a2'); R(c, 0, 94, 240, 1, '#8a98a2');
    sinal(c, 84, 22, 58, 62, '#7a4a2a'); sinal(c, 90, 28, 46, 50, '#e8eef0'); for (let i = 0; i < 9; i++) disc(c, 94 + (i * 17) % 38, 74 - ((t / 5 + i * 11) % 44), 5, 3, 'rgba(255,255,255,.8)'); R(c, 130, 52, 3, 9, '#f8d040');
    if (place.naSauna) { c.save(); c.globalAlpha = .55; c.beginPath(); c.rect(90, 28, 46, 50); c.clip(); retrato(c, 'papaleco', 113, 84, 1.25, { swim: 'regata', wave: false }); c.restore(); }
    sinal(c, 144, 30, 94, 24, '#f8f0d8'); Font.draw(c, 'SÓ ADULTOS', 191 - (Font.width('SÓ ADULTOS') >> 1), 34, '#c8303a'); Font.draw(c, 'crianças na porta', 191 - (Font.width('crianças na porta') >> 1), 44, '#5a4a3a');
    R(c, 12, 30, 60, 2, '#5a3a20'); [['#ffffff', 16], ['#8ad0f0', 36], ['#f8b0c8', 56]].forEach(([k, x]) => { R(c, x - 1, 32, 14, 24, '#24243a'); R(c, x, 32, 12, 23, k); R(c, x, 50, 12, 2, tom(k, .85)); });
    placaDaSala(c, 'SAUNA', '#a8562a');
  },
  clube_tenis(c, t) {
    ceuDoClube(c, '#3a7a4a'); grade(c, 30, 24); R(c, 0, 54, 240, 58, '#c8683a'); for (let i = 0; i < 40; i++) R(c, (i * 47) % 240, 56 + (i * 19) % 54, 2, 1, '#b85a30'); R(c, 20, 60, 200, 1, '#ffffff'); R(c, 8, 106, 224, 1, '#ffffff'); for (let i = 0; i < 47; i++) { R(c, 20 - i * .26, 60 + i, 2, 1, '#ffffff'); R(c, 218 + i * .26, 60 + i, 2, 1, '#ffffff'); }
    redeDeJogo(c, 66, 14); placaDaSala(c, 'QUADRA DE TÊNIS', '#c8502a');
  },
  clube_basquete(c, t) {
    R(c, 0, 0, 240, 60, '#3a5a8a'); for (let j = 0; j < 3; j++) { R(c, 0, 30 + j * 10, 240, 2, '#c8d0e0'); for (let x = 6 + j * 5; x < 240; x += 15) disc(c, x, 27 + j * 10 + ((x + (t >> 4)) % 4 === 0 ? -1 : 0), 3, 3, ['#f0c0a0', '#8a5a3a', '#e0a878', '#c8303a'][(x + j) % 4]); }
    taboas(c, 58, '#d89a58'); R(c, 0, 58, 240, 2, '#ffffff'); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; R(c, 120 + Math.cos(a) * 42, 88 + Math.sin(a) * 15, 2, 1, '#ffffff'); }
    R(c, 221, 24, 4, 60, '#4a5060'); sinal(c, 200, 16, 26, 18, '#ffffff'); R(c, 207, 22, 11, 8, '#e8404a'); R(c, 208, 23, 9, 6, '#ffffff'); R(c, 200, 33, 14, 2, '#e8602a'); for (let i = 0; i < 4; i++) R(c, 201 + i * 3, 35, 1, 8, '#ffffff');
    placaDaSala(c, 'QUADRA DE BASQUETE', '#e8702a');
  },
  clube_quadra(c, t) {
    R(c, 0, 0, 240, 56, '#d0dce8'); for (let x = 0; x < 240; x += 24) R(c, x, 0, 2, 56, '#a8b8c8'); R(c, 0, 20, 240, 3, '#a8b8c8'); R(c, 0, 56, 240, 56, '#2a7ab8'); R(c, 0, 56, 240, 2, '#ffffff'); R(c, 119, 56, 2, 56, '#f8e060'); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; R(c, 120 + Math.cos(a) * 32, 84 + Math.sin(a) * 14, 2, 1, '#f8e060'); }
    R(c, 78, 28, 84, 3, '#ffffff'); R(c, 78, 28, 3, 32, '#ffffff'); R(c, 159, 28, 3, 32, '#ffffff'); for (let x = 84; x < 158; x += 6) R(c, x, 31, 1, 27, 'rgba(255,255,255,.7)'); for (let y = 35; y < 58; y += 6) R(c, 81, y, 78, 1, 'rgba(255,255,255,.7)');
    placaDaSala(c, 'QUADRA DE FUTEBOL', '#2a5aa0');
  },
  clube_campo(c, t) {
    ceuDoClube(c, '#5ab05a'); for (let x = 0; x < 240; x += 40) R(c, x, 50, 20, 62, '#52a652'); R(c, 0, 50, 240, 2, '#ffffff'); R(c, 119, 50, 2, 62, '#ffffff'); for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283; R(c, 120 + Math.cos(a) * 36, 82 + Math.sin(a) * 15, 2, 1, '#ffffff'); }
    [[4, 1], [214, 0]].forEach(([x]) => { R(c, x, 34, 22, 2, '#ffffff'); R(c, x, 34, 2, 26, '#ffffff'); R(c, x + 20, 34, 2, 26, '#ffffff'); for (let i = 3; i < 20; i += 4) R(c, x + i, 36, 1, 24, 'rgba(255,255,255,.6)'); }); [34, 202].forEach(x => { R(c, x, 12, 2, 40, '#8a92a4'); R(c, x - 6, 8, 14, 5, '#f8f4c8'); });
    placaDaSala(c, 'CAMPO DE FUTEBOL', '#2a7a4a');
  },
  clube_danca(c, t) {
    R(c, 0, 0, 240, 66, '#4a2a6a'); for (let x = 10; x < 230; x += 58) { sinal(c, x, 22, 46, 42, '#c8d8f0'); for (let i = 0; i < 20; i++) R(c, x + 36 - (i >> 1), 24 + i, 2, 1, '#ffffff'); } R(c, 0, 48, 240, 2, '#d8a860'); taboas(c, 66, '#c88a50');
    R(c, 119, 0, 2, 20, '#8a92a4'); disc(c, 120, 26, 8, 8, '#c8d0e0'); for (let i = 0; i < 9; i++) R(c, 114 + (i % 3) * 5, 21 + (i / 3 | 0) * 4, 3, 3, ((i + (t >> 3)) % 3) ? '#ffffff' : '#8a98b8');
    for (let i = 0; i < 14; i++) { const a = t / 60 + i * .9; disc(c, 120 + Math.cos(a) * 104, 72 + Math.sin(a * 1.3) * 32, 3, 2, ['rgba(248,216,96,.7)', 'rgba(240,112,160,.7)', 'rgba(110,190,250,.7)'][i % 3]); }
    placaDaSala(c, 'SALÃO DE DANÇA', '#8a3a9a');
  },
  clube_festas(c, t) {
    R(c, 0, 0, 240, 74, '#fbe6ee'); for (let x = 0; x < 240; x += 16) R(c, x, 0, 8, 74, '#f8dae6'); R(c, 0, 74, 240, 38, '#d8c0a0'); for (let x = 0; x < 240; x += 24) for (let y = 74; y < 112; y += 12) R(c, x + ((y / 12) % 2 | 0) * 12, y, 12, 12, '#e4cfb2');
    bandeirolas(c, 0, 20, 120); bandeirolas(c, 120, 20, 120); [[16, '#e8505a'], [30, '#4a9ad8'], [210, '#f8c030'], [226, '#5ac07a']].forEach(([x, k], i) => { const y = 42 + Math.round(Math.sin(t / 30 + i) * 2); disc(c, x, y, 7, 8, k); disc(c, x - 2, y - 3, 2, 2, '#ffffff'); R(c, x, y + 8, 1, 22, '#8a7a8a'); });
    R(c, 78, 64, 84, 5, '#24243a'); R(c, 79, 64, 82, 4, '#ffffff'); R(c, 80, 68, 80, 16, '#f48ab4'); for (let x = 80; x < 160; x += 10) disc(c, x + 5, 69, 5, 3, '#ffffff'); sinal(c, 106, 52, 28, 12, '#fff6e0'); sinal(c, 111, 42, 18, 10, '#f8b0c8'); R(c, 119, 35, 2, 7, '#4a86d0'); R(c, 119, 32 + ((t >> 3) & 1), 2, 3, '#f8b030'); [88, 148].forEach(x => { disc(c, x, 62, 6, 2, '#ffffff'); [-3, 0, 3].forEach(a => disc(c, x + a, 60, 1, 1, '#7a4a2a')); });
    placaDaSala(c, 'SALÃO DE FESTAS', '#d8407a');
  },
  clube_bar(c, t) {
    R(c, 0, 0, 240, 70, '#f4e0b8'); R(c, 0, 70, 240, 42, '#b8d4c8'); for (let x = 0; x < 240; x += 20) R(c, x, 70, 1, 42, '#a0c0b2'); [30, 44].forEach((y, j) => { R(c, 20, y, 92, 2, '#8a5a38'); for (let i = 0; i < 9; i++) { const k = ['#e8804a', '#f8d050', '#8ac85a', '#e85a7a', '#8a6ad0'][(i + j * 2) % 5]; sinal(c, 24 + i * 10, y - 9, 4, 8, k); R(c, 25 + i * 10, y - 12, 2, 3, '#f4f4f4'); } });
    sinal(c, 16, 58, 104, 20, '#9a6238'); R(c, 14, 55, 108, 5, '#24243a'); R(c, 15, 56, 106, 3, '#d8a068'); for (let x = 24; x < 118; x += 16) R(c, x, 62, 1, 15, '#7a4a28');
    sinal(c, 138, 20, 90, 36, '#40b0e0'); R(c, 138, 20, 90, 14, '#bfe6fa'); R(c, 182, 20, 2, 36, '#24243a'); for (let i = 0; i < 6; i++) R(c, 144 + i * 14 + Math.round(Math.sin(t / 20 + i) * 2), 40 + (i % 2) * 7, 7, 1, '#e0f6ff');
    placaDaSala(c, 'BAR DO CLUBE', '#2a8a6a');
  },
  clube_beach(c, t) {
    ceuDoClube(c, '#f0dcae'); grade(c, 34, 14); R(c, 0, 48, 240, 64, '#f0dcae'); for (let i = 0; i < 60; i++) R(c, (i * 61) % 240, 50 + (i * 23) % 60, 2, 1, i % 2 ? '#dcc48c' : '#fbeecb'); R(c, 20, 56, 200, 2, '#2a6ad8'); R(c, 8, 106, 224, 2, '#2a6ad8');
    redeDeJogo(c, 60, 12, '#f8d030'); [[10, '#e8504a'], [228, '#2a9a8a']].forEach(([x, k]) => { R(c, x, 30, 2, 30, '#8a5a34'); for (let i = 0; i < 8; i++) R(c, x - 2 - i * 2, 22 + i, 5 + i * 4, 1, i % 2 ? '#ffffff' : k); });
    placaDaSala(c, 'BEACH TENNIS', '#2a8ad0');
  }
});
COBERTOS.push('clube_academia', 'clube_sauna', 'clube_basquete', 'clube_quadra', 'clube_danca', 'clube_festas', 'clube_bar');

// ---------- jogos ----------
// raquete: corra para onde a bola vai cair (toque no lugar, ou setas)
async function jogoRaquete({ areia, rival, titulo }) {
  const bebe = bebeDeColo(), META = 8, bg = place.bg, jogador = bebe ? 'mamaleca' : null, cor = areia ? '#f88a3a' : '#e0f040'; let x = 120, alvo = 120, rx = 120, n = 0, erros = 0, ult = T, msg = bebe ? 'Mamaleca joga, e a Lilívia torce!' : 'Toque onde a bola vai cair!', ate = T + 90;
  const b = { de: 120, para: 120, p: 0, volta: false, v: .011 }; const saque = () => { b.de = rx; b.para = 34 + Math.random() * 172; b.p = 0; b.volta = false; }; saque();
  await partida(45, (c, q) => {
    const dt = Math.min(4, T - ult); ult = T; if (held.left) alvo -= 3.2 * dt; if (held.right) alvo += 3.2 * dt; alvo = clamp(alvo, 24, 216); const d = alvo - x, passoMax = 3.4 * dt; x += clamp(d, -passoMax, passoMax); rx += clamp((b.volta ? b.para : rx) - rx, -2.6 * dt, 2.6 * dt);
    b.p += b.v * dt * (S.desafio ? 1.35 : 1);
    if (b.p >= 1) {
      if (b.volta) { saque(); tone(300, .08, 'triangle', .06); }
      else if (Math.abs(x - b.para) < 24) { n++; sfx('ok'); tone(420 + n * 30, .1, 'triangle', .07); msg = pick(['Pá! Boa!', 'Que raquetada!', 'Voltou!', 'Isso!']); ate = T + 36; b.de = b.para; b.para = 50 + Math.random() * 140; b.p = 0; b.volta = true; b.v = Math.min(.02, b.v + .0007); burst('star', 2, x, 84); }
      else { erros++; sfx('miss'); msg = pick(['Passou!', 'Quase!', 'Ui! Foi para lá!']); ate = T + 40; saque(); }
    }
    CENAS[bg](c, T); retrato(c, rival, rx, 64, 1, { prop: null, wave: false }); const k = b.volta ? 1 - b.p : b.p, bx = b.de + (b.para - b.de) * b.p, chao = 62 + k * 40, by = chao - 10 - Math.sin(b.p * Math.PI) * 30;
    if (!b.volta) { R(c, b.para - 11, 104, 22, 2, 'rgba(255,255,255,.9)'); R(c, b.para - 11, 108, 22, 1, 'rgba(255,255,255,.6)'); }
    if (jogador) { retrato(c, jogador, x, 110, 1.5, { prop: null, wave: false }); torcedorLili(c, 222, 110, 1.3, T < ate && n ? 'maos' : null); } else torcedorLili(c, x, 110, 1.5, null);
    { const X = Math.round(x) + 15, Y = 78; if (areia) { disc(c, X, Y, 6, 7, '#24243a'); disc(c, X, Y, 5, 6, '#3a8ae0'); [[-2, -2], [2, -2], [0, 1], [-2, 3], [2, 3]].forEach(([a, e]) => R(c, X + a, Y + e, 1, 1, '#ffffff')); } else { disc(c, X, Y, 6, 7, '#24243a'); disc(c, X, Y, 5, 6, '#e8404a'); disc(c, X, Y, 4, 5, '#f4f8e8'); R(c, X, Y - 4, 1, 9, '#a8b0a0'); R(c, X - 3, Y, 7, 1, '#a8b0a0'); } R(c, X - 1, Y + 6, 3, 9, '#4a3a2a'); }
    disc(c, bx, chao + 4, 3, 1, 'rgba(0,0,0,.25)'); disc(c, bx, by, 3 + k, 3 + k, '#24243a'); disc(c, bx, by, 2 + k, 2 + k, cor);
    faixa(c, titulo + ': ' + n + ' de ' + META); if (T < ate) Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 133, '#c8502a'); barraTempo(c, q);
  }, e => { if (e.x !== undefined) alvo = e.x; if (e.k === 'left') alvo -= 14; if (e.k === 'right') alvo += 14; return n >= META; });
  add({ sono: -4 }); await fimDaFesta(areia ? 'beach' : 'tenis', n, META, bebe ? 'Oito bolas seguidas da Mamaleca! A Lilívia balançou as perninhas na arquibancada.' : 'Que jogo! Oito raquetadas. Já pode pedir patrocínio de suco!', n ? n + (n > 1 ? ' bolas devolvidas' : ' bola devolvida') + '! As outras foram visitar a grade.' : 'A bola hoje quis passear sozinha. Amanhã a gente treina mais!');
}
// vidro embaçado: desenhe com o dedo
async function desenharNoVidro() {
  const P = []; let total = 0; const META = 900, CORACAO = Array.from({ length: 60 }, (_, i) => { const a = i / 59 * 6.283; return [120 + 34 * Math.pow(Math.sin(a), 3), 52 - (26 * Math.cos(a) - 10 * Math.cos(2 * a) - 4 * Math.cos(3 * a) - 2 * Math.cos(4 * a))]; }); let j = 0;
  overlay = Object.assign(c => {
    R(c, 0, -EX, W, EX + 112, '#7a4a2a'); R(c, 8, 4 - EX, W - 16, EX + 102, '#24243a'); R(c, 10, 6 - EX, W - 20, EX + 98, '#dfe8ea'); for (let i = 0; i < 16; i++) disc(c, 24 + (i * 37) % 196, 100 - ((T / 4 + i * 23) % (EX + 80)), 9, 5, 'rgba(255,255,255,.5)');
    P.forEach(([x, y, liga], i) => { const a = liga ? P[i - 1] : [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / 2)); for (let k = 0; k <= n; k++) disc(c, a[0] + (x - a[0]) * k / n, a[1] + (y - a[1]) * k / n, 4, 4, '#6a98a8'); });
    box(c, 0, 112, W, 48); drawMao(c);
  }, { cheia: true });
  try {
    await comAMao({ dica: bebeDeColo() ? 'Guie o dedinho dela no vidro!' : 'Desenhe no vidro embaçado!', cor: '#8ac8d8', som: 'step',
      gesto: (x, y, d, novo) => { const p = [clamp(x, 14, 226), clamp(y, 10 - EX, 100), !novo && P.length > 0], a = P[P.length - 1]; if (p[2]) total += Math.hypot(p[0] - a[0], p[1] - a[1]); P.push(p); return total / META; },
      botao: () => { for (let k = 0; k < 10 && j < CORACAO.length; k++, j++) P.push([CORACAO[j][0], CORACAO[j][1], j > 0]); return j >= CORACAO.length ? 1 : j / CORACAO.length; } });
  } finally { overlay = null; }
  if (P.length < 3) return;
  passar(10); add({ diversao: 18, carinho: 6 }); marcar('brinquedo'); burst('star', 5, place.lx, 60);
  await say(sortear('vidro', ['É um sol? É um gato? "É o papai!" Ah, claro. Idêntico!', 'Que obra de arte! Pena que o vapor apaga. Corre, tira foto!', 'O Papaleco, lá de dentro, respondeu com uma carinha feliz no vidro.', 'Uma nuvem com perninhas? Linda! Vai para o museu do clube.']), { who: 'MAMALECA' }); await rewardStars('vidro', 2);
}
// estoure os balões que sobem
async function estourarBaloes() {
  const META = 12, K = ['#e8505a', '#4a9ad8', '#f8c030', '#5ac07a', '#a86ad8'], B = []; let n = 0, ult = T, nasce = 0, sel = 120;
  await partida(40, (c, q) => {
    const dt = Math.min(4, T - ult); ult = T; nasce -= dt; if (nasce <= 0 && B.length < 7) { nasce = 24; B.push({ x: 20 + Math.random() * 200, y: 116, k: pick(K), v: .45 + Math.random() * .45 + n * .02, f: Math.random() * 6 }); }
    if (held.left) sel = clamp(sel - 3 * dt, 14, 226); if (held.right) sel = clamp(sel + 3 * dt, 14, 226);
    CENAS.clube_festas(c, T); for (let i = B.length - 1; i >= 0; i--) { const b = B[i]; b.y -= b.v * dt; b.x = clamp(b.x + Math.sin(T / 22 + b.f) * .5, 12, 228); if (b.y < -EX - 14) { B.splice(i, 1); continue; } disc(c, b.x, b.y, 11, 13, '#24243a'); disc(c, b.x, b.y, 10, 12, b.k); disc(c, b.x - 3, b.y - 5, 2, 3, '#ffffff'); R(c, b.x, b.y + 13, 1, 12, '#6a5a6a'); }
    R(c, sel - 4, 106, 9, 2, '#24243a'); faixa(c, 'Estoure os balões! ' + n + ' de ' + META); barraTempo(c, q);
  }, e => {
    let k = -1, d = 99; B.forEach((b, i) => { const q = e.x !== undefined ? Math.hypot(e.x - b.x, e.y - b.y) : e.k === 'a' ? Math.abs(sel - b.x) : 99; if (q < (e.x !== undefined ? 19 : 16) && q < d) { d = q; k = i; } });
    if (k >= 0) { const b = B[k]; B.splice(k, 1); n++; sfx('ok'); tone(700, .05, 'square', .06); burst('star', 3, b.x, b.y); return n >= META; }
  });
  await fimDaFesta('balao', n, META, 'Poc, poc, poc! Doze balões. O salão ficou coberto de confete!', n ? n + ' balões no chão. Os outros ficaram para enfeitar!' : 'Os balões escaparam para o teto. Festa no andar de cima!');
}
const passeDeDanca = async () => { await jogo({ theme: 'danca', rounds: 5, title: 'BAILE DO CLUBE' }, { diversao: 24, carinho: 8, sono: -5 }, 'O salão inteiro abriu roda para a Lilívia! Aplausos!', 'Um passo para cá, um tropeço para lá. O baile amou!', 'MADRINHA MARINA', 'baile'); };
const pedidoNoBar = async () => { const r = await lembrarPedido('TIO EDSON', ['Suco de laranja', 'Pastel', 'Água de coco', 'Pipoca', 'Milho verde', 'Queijinho'], 'O que a mesa pediu?'); marcar('brinquedo'); add({ diversao: 20, carinho: 8 }); await say(r.certos === r.n ? 'Pedido certinho! Contratada. O salário é em abraço.' : 'Veio um pouquinho trocado, mas a mesa adorou a surpresa!', { who: 'TIO EDSON' }); await rewardStars('barclube', r.certos); };

// ---------- quem está em cada espaço ----------
const roupaDeTreino = { voinha: { coat: false, chefhat: false, prop: null, top: '#8a5ac8', semManga: true, bottom: '#2e2e3e', shoe: '#f4f4f4' }, edilene: { estampa: null, top: '#e8508a', skirt: false, bottom: '#2e2e3e', shoe: '#f4f4f4' } };
const noClube = (id, x, o) => Object.assign(actor(id, x), o || {});
const ESPACOS = {
  clube_piscina: { n: 'Piscina', faz: () => piscinaDoClube() },
  clube_academia: { n: 'Academia', gente: () => [noEspelho(22)].concat(emTreino() ? [noClube('voinha', 117, roupaDeTreino.voinha), noClube('edilene', 156, roupaDeTreino.edilene)] : []),
    oi: async () => {
      await say(sortear('espelho2', ESPELHO), { who: 'GUILHERME' });
      if (!emTreino()) { await say(S.min < 420 ? 'A Voinha e a Edilene chegam às sete em ponto. Por enquanto, sou só eu. E eu já basto!' : 'A sua Voinha e a Edilene treinam aqui todo dia, das sete às oito e meia. Elas já foram. Ficou a atração principal!', { who: 'GUILHERME' }); return; }
      if (joelhoDoi()) await say('Ai, minha neta! Fui agachar e o joelho estalou. Está doendo... mas vem cá, que o meu abraço não machucou!', { who: 'VOINHA EDNA' });
      else await say(sortear('treino', ['Minha neta veio treinar com a Voinha! Um, dois... para tudo, que eu quero um beijo!', 'Sete da manhã e eu já suei! Vem dar energia para a Voinha.', 'Olha quem acordou cedo! Agora o treino ficou bom.']), { who: 'VOINHA EDNA' });
      await say(sortear('treino2', ['Cadê a bonitinha da titia? Veio malhar também!', 'A Edna conta até dez pulando o sete. Eu finjo que não vejo.', 'Aqui é meia hora de esteira e uma hora de conversa.']), { who: 'TIA EDILENE' });
    },
    menu: () => (emTreino() ? [
      { t: 'Voinha Edna', who: 'VOINHA EDNA', semExtras: true, a: [...acaoDoJoelho(), ['Contar com ela', 'Um, dois, três... A Lilívia bateu palma em cada subida do halter. A Voinha fez dez e pediu colo!', 'S'], ['Abraço suado', 'Abraço da Voinha no meio do treino: quentinho, apertado e um pouquinho molhado.', 'C'], ['Alongar juntas', 'Estica para cá, estica para lá. A Voinha foi até o pé. Quer dizer, até o joelho.', 'R'], ['Água gelada', 'Glub, glub! Uma garrafinha para cada uma. Brinde de campeãs.', 'B']] },
      { t: 'Tia Edilene', who: 'TIA EDILENE', semExtras: true, a: [['Esteira', 'A Edilene andou, andou e não saiu do lugar. A Lilívia achou muito engraçado.', 'B'], ['Dança na esteira', 'Tocou uma música boa, e a Edilene dançou em cima da esteira. Não façam isso em casa!', 'A', 'm'], ['Peso de bebê', '"Este halter pesa menos que a bonitinha da titia!" E levantou a Lilívia cinco vezes.', 'A', 'h'], ['Fofoca do treino', 'A Edilene contou a novidade baixinho. A Lilívia prometeu guardar segredo.', 'S']] }] : []).concat([guilhermeNoEspelho()]) },
  clube_sauna: { n: 'Sauna', gente: () => [noClube('papaleco', 30, { swim: 'regata', top: '#ffffff', bottom: '#2a8a8a', shoe: '#e8a040' }), actor('mamaleca', 76)],
    oi: () => say(sortear('sauna', ['Sauna é só para gente grande, filha. Eu entro e você cuida da porta!', 'Lá dentro é quente igual barriga de forno. Você fica aqui no fresquinho com a mamãe.', 'Vou ficar cinco minutos. Se eu derreter, a culpa é do vapor.']), { who: 'PAPALECO' }),
    menu: () => [{ t: 'Papaleco', who: 'PAPALECO', semExtras: true, a: [
      ['Papaleco na sauna', async () => { const eu = place.actors.find(a => a.id === 'papaleco'); place.actors = place.actors.filter(a => a.id !== 'papaleco'); place.naSauna = true; sfx('splash'); try { await wait(900); await say('Tchau, filha! Está ótimo aqui. Está quente. Está muito quente. Socorro!', { who: 'PAPALECO' }); } finally { place.naSauna = false; } place.actors = [Object.assign(eu, { skin: '#f08070' })].concat(place.actors); burst('bubble', 6, 50, 40); add({ diversao: 20, carinho: 6 }); passar(10); await say(sortear('tomate', ['Saiu de lá vermelho igual tomate! A Lilívia deu risada e encostou o dedinho: tsss!', 'Saiu soltando fumacinha. "Filha, o papai está ao ponto!"', 'Saiu tão mole que precisou da mão da Lilívia para andar.'])); eu.skin = PEOPLE.papaleco.skin; }],
      ['Abanar o papai', 'A Lilívia abanou com a toalhinha. O Papaleco agradeceu: "Melhor ventilador do mundo!"', 'B'], ['Ducha fria', 'O Papaleco entrou na ducha gelada e gritou fino. A Lilívia quis ver de novo.', 'B']] },
    { t: 'Mamaleca', who: 'MAMALECA', semExtras: true, a: [['Desenhar no vidro', desenharNoVidro], ['Toalha quentinha', 'Enroladas na toalha fofinha, as duas viraram um pãozinho só.', 'C'], ['Chá gelado', 'Mamaleca tomou um chá gelado, e a Lilívia ganhou um golinho de água fresca.', 'B']] }] },
  clube_tenis: { n: 'Quadra de tênis', gente: () => [actor('papaleco', 34), actor('mamaleca', 96)], oi: () => say(sortear('tenis', ['Quadra de saibro! Eu jogo muito bem. Só a bola que não colabora.', 'Raquete na mão, olho na bolinha! O papai saca.', 'Aqui o nome do clube faz sentido. Bora jogar tênis!']), { who: 'PAPALECO' }),
    menu: () => [{ t: 'Papaleco', who: 'PAPALECO', semExtras: true, a: [['Jogar tênis', () => jogoRaquete({ rival: 'papaleco', titulo: 'TÊNIS' })], ['Catar bolinhas', 'Uma bolinha, duas, dez! A cesta encheu, e ela virou tudo para começar de novo.', 'A'], ['Raquete grande', 'A raquete era quase do tamanho dela. Virou violão!', 'B', 'm']] },
      { t: 'Mamaleca', who: 'MAMALECA', semExtras: true, a: [['Ser juíza', 'A Lilívia apontou para um lado, depois para o outro. Ponto para todo mundo!', 'S'], ['Água na sombra', 'Uma pausa na sombra, com água fresca e cafuné.', 'R'], ['Torcer', '"Vai, papai!" A torcida era pequena, mas fazia barulho.', 'A']] }] },
  clube_basquete: { n: 'Quadra de basquete', gente: () => [actor('papaleco', 30), actor('mamaleca', 74), actor('kadu', 128)], oi: () => say(sortear('basq', ['Chegou reforço! O meu time precisava de alguém da sua altura.', 'Basquete é simples: a bola sobe, eu torço, ela não entra.', 'Lilívia no time! Já avisei o placar para caprichar.']), { who: 'TIO KADU' }),
    menu: () => [{ t: 'Arremessar', who: 'PAPALECO', semExtras: true, ja: () => quadraDeBasquete(false) }, { t: 'Tio KaDu', who: 'TIO KADU', semExtras: true, a: [['Enterrada', 'O Tio KaDu levantou a Lilívia até o aro. Enterrada histórica!', 'A', 'h'], ['Quicar a bola', 'Poc, poc, poc! A bola quicou, e a Lilívia quicou junto.', 'B'], ['Girar no dedo', 'O Tio KaDu girou a bola no dedo por dois segundos. Ela bateu palma por dez.', 'B']] }, { t: 'Mamaleca', who: 'MAMALECA', semExtras: true, a: [['Grito de torcida', '"Um, dois, três, Lilívia!" O eco da quadra respondeu.', 'A'], ['Descansar', 'No banco de reservas, a cabecinha encontrou o ombro da mamãe.', 'R']] }] },
  clube_quadra: { n: 'Quadra de futebol', gente: () => [actor('papaleco', 28), actor('mamaleca', 68), actor('jhow', 114), actor('miguel', 154)], oi: async () => { await say('Bençabençoe, Migles! Hoje tem clássico na quadra!', { who: 'PADRINHO JHOW' }); await arteDoMiguel(); },
    menu: () => [{ t: 'Chutar pro gol', who: 'PAPALECO', ja: () => jogarBola('gol', 'GOL NA QUADRA', 'GOOOL! A bola estufou a rede da quadra!', 'Na trave! A trave pediu desculpa.') }, { t: 'Padrinho Jhow', who: 'PADRINHO JHOW', semExtras: true, a: [['Driblar', 'O Padrinho driblou uma cadeira. A cadeira caiu sozinha, ele jura.', 'A'], ['Abraço de gol', 'Não teve gol nenhum, mas teve abraço de gol. O melhor do jogo!', 'C']] },
      { t: 'Miguel', who: 'MIGUEL', semExtras: true, a: [...acaoDoMiguel(), ['Chute do Miguel', 'O Miguel chutou com toda a força. O tênis foi no gol. A bola ficou.', 'B'], ['Goleiro atrapalhado', 'O Miguel pulou para um lado, a bola foi para o outro e a grade segurou os dois.', 'B']] }] },
  clube_campo: { n: 'Campo de futebol', gente: () => [actor('papaleco', 30), actor('mamaleca', 82), actor('fabio', 140)], oi: () => say(sortear('campoc', ['Campo grande, grama verdinha... vamos, São Paulo! Quer dizer, vamos, Lilívia!', 'Aqui cabe gol de todo tamanho. O seu é o mais bonito.', 'Aqueci dez minutos. Já posso descansar?']), { who: 'TIO FÁBIO' }),
    menu: () => [{ t: 'Chutar pro gol', who: 'PAPALECO', ja: () => jogarBola('gol', 'GOL NO CAMPO', 'GOLAÇO! O Tio Fábio correu o campo inteiro comemorando!', 'Passou pertinho! A grama fez cócegas na bola.') }, { t: 'Ir para o gol', who: 'PAPALECO', ja: () => jogarBola('defesa', 'GOLEIRA DO CLUBE', 'Defesa espetacular! A torcida do clube levantou!', 'Essa entrou, mas o abraço do papai também.') }, { t: 'Tio Fábio', who: 'TIO FÁBIO', semExtras: true, a: [['Comemorar', '"GOOOL!" O Tio Fábio correu com a Lilívia no alto até a bandeirinha.', 'A', 'h'], ['Rolar na grama', 'Rolaram na grama até ficar verde. A Mamaleca fingiu que não viu.', 'B']] }, { t: 'Mamaleca', who: 'MAMALECA', semExtras: true, a: [['Piquenique', 'Toalha na beira do campo, frutinha e sombra boa.', 'F', 'f'], ['Ver as nuvens', 'Deitadas na grama, acharam uma nuvem com cara de coelho.', 'R']] }] },
  clube_danca: { n: 'Salão de dança', gente: () => [actor('marina', 40), actor('magal', 108)], oi: () => say(sortear('danca', ['Afilhada, o baile estava só esperando a estrela!', 'Música boa, luz girando e a minha afilhada no colo. Está perfeito!', 'Tira o sapatinho, que aqui se dança descalça!']), { who: 'MADRINHA MARINA' }),
    menu: () => [{ t: 'Madrinha Marina', who: 'MADRINHA MARINA', semExtras: true, a: [['Baile do clube', passeDeDanca], ['Valsa no colo', 'Um, dois, três, um, dois, três... A Dinda rodou devagarinho, e a luz rodou junto.', 'C', 'm'], ['Seguir o ritmo', () => jogoRitmo()]] }, { t: 'Magal', who: 'MAGAL', semExtras: true, a: [['Passinho do Magal', 'O Magal inventou o passo da chuva: mãozinha para o céu e gira!', 'A', 'm'], ['Trenzinho', 'Piuí! O trenzinho deu três voltas no salão e pegou mais passageiros.', 'A'], ['Estátua!', 'A música parou! Todo mundo virou estátua. Menos o Magal, que espirrou.', 'B']] }] },
  clube_festas: { n: 'Salão de festas', gente: () => [actor('thamirez', 40), actor('bruno', 166)], oi: () => say(sortear('festac', ['Vim arrumar a mesa do bolo! Hoje tem festa no salão. Me ajuda?', 'Chegou a minha ajudante! Os balões estão impossíveis hoje.', 'Salão enfeitado, docinho na mesa. Só faltava você!']), { who: 'TITIA THAMIREZ' }),
    menu: () => [{ t: 'Estourar balões', who: 'TIO BRUNO', ja: estourarBaloes }, { t: 'Titia Thamirez', who: 'TITIA THAMIREZ', semExtras: true, a: [['Enfeitar o bolo', () => enfeitarBolo('TITIA THAMIREZ')], ['Arrumar a mesa', 'Um docinho para a bandeja, outro também. A Titia contou e faltou um. Mistério!', 'S'], ['Chuva de confete', 'A Titia jogou confete para cima. Choveu cor no salão inteiro!', 'B']] }, { t: 'Tio Bruno', who: 'TIO BRUNO', semExtras: true, a: [['Encher balão', 'O Tio Bruno encheu um balão e soltou. Prrrrr! Ele deu a volta no salão.', 'B'], ['Provador de festa', 'O Tio Bruno foi conferir se o brigadeiro estava bom. Conferiu quatro vezes.', 'B']] }] },
  clube_bar: { n: 'Bar', gente: () => [actor('edson', 36), actor('wandinho', 156)], oi: async () => { await say(sortear('barc', ['Ho-ho-hô! Senta, que a mesa com vista para a piscina é da Lilívia!', 'Hoje eu vim só tomar um suco. E contar umas piadas. Umas trinta!', 'Chegou a minha freguesa! O que vai ser hoje, princesa?']), { who: 'TIO EDSON' }); await say('Bora, pescar? ... Ah, aqui é piscina. Mas que eu joguei a linha, joguei.', { who: 'VOINHO WANDINHO' }); },
    menu: () => [{ t: 'Tio Edson', who: 'TIO EDSON', semExtras: true, a: [['Servir a mesa', pedidoNoBar], ['Piada do dia', '"Por que o peixe não usa o computador? Por causa da rede!" Só ele riu. Muito.', 'B'], ['Suquinho', 'Suco natural com canudinho colorido. Ela fez bolhinha em vez de beber.', 'F', 'f']] }, { t: 'Voinho Wandinho', who: 'VOINHO WANDINHO', semExtras: true, a: [['Pescar o gelo', 'Com um canudo, o Voinho pescou o gelo do copo. "Olha o tamanho desse!"', 'B'], ['Consertar a cadeira', 'A cadeira estava bamba. O Voinho tirou um parafuso do bolso e pronto: firme!', 'S'], ['Colo com vista', 'No colo do Voinho, vendo a água brilhar. Quase deu para ver um tucunaré.', 'C']] }] },
  clube_beach: { n: 'Beach tennis', gente: () => [noClube('nany', 36, { shoe: '#e9b894' }), noClube('maciel', 90, { shoe: '#e9b894' })], oi: () => say(sortear('beach', ['Pé na areia, Lilívia! É praia sem mar, mas com muito jogo.', 'Estudei a regra inteira do beach tennis. O Maciel vai precisar de advogada!', 'Chapéu, água e raquete. Bora!']), { who: 'TIA NANY' }),
    menu: () => [{ t: 'Tia Nany', who: 'TIA NANY', semExtras: true, a: [['Jogar beach tennis', () => jogoRaquete({ areia: true, rival: 'maciel', titulo: 'BEACH TENNIS' })], ['Castelo de areia', 'Um castelo com torre, porta e um tatuí de mentirinha de porteiro.', 'S'], ['Pé na areia', 'Os dedinhos afundaram na areia morna. Que cosquinha boa!', 'B']] }, { t: 'Tio Maciel', who: 'TIO MACIEL', semExtras: true, a: [['Enterrar os pés', 'O Tio Maciel enterrou os pés e fingiu que tinha virado planta.', 'B'], ['Saque forte', 'O Tio Maciel sacou tão forte que o boné dele foi junto com a bola.', 'A']] }] }
};
for (const id in ESPACOS) PLACE_NAMES[id] = 'Alfenas Tênis Clube: ' + ESPACOS[id].n.toLowerCase();

// ---------- a visita ----------
PLACES.clube = async function () {
  const entrada = () => { place.actors = [actor('papaleco', 40), actor('mamaleca', 92)]; place.lx = 190; place.voltar = null; }, ids = Object.keys(ESPACOS); let sel = 0;
  entrada(); await say(sortear('clube', ['O Alfenas Tênis Clube! Tem de tudo aqui, filha. Por onde a gente começa?', 'Chegamos no ATC! Piscina, quadra, dança... Hoje ninguém fica parado.', 'O clube inteiro só para a gente passear. Você escolhe o caminho!']), { who: 'MAMALECA' }); add({ diversao: 8 });
  if (emTreino()) await say('São ' + String(S.min / 60 | 0) + ' e pouco: a sua Voinha e a Edilene estão treinando na academia. Vamos dar um oi?', { who: 'PAPALECO' });
  for (; ;) {
    const ajuda = socorro(), nomes = ids.map(id => ESPACOS[id].n + (id === 'clube_academia' && emTreino() ? ' (Voinha!)' : '')), n = ajuda.length;
    const i = await choose(ajuda.map(a => a[0]).concat(nomes, 'Tirar foto', 'Ir embora'), { cols: 2, start: n ? 0 : sel, prompt: avisoSocorro(ajuda) || 'Para onde vamos no clube?' });
    if (i >= 0 && i < n) { await ajuda[i][1](); continue; }
    if (i === n + ids.length) { await tirarFoto(); await flushAch(); await conferirDesejo(); continue; }
    if (i < 0 || i > n + ids.length) return;
    sel = i - n; const id = ids[sel], e = ESPACOS[id]; await irComodo(id); marcar('v_' + id); S.visited[id] = 1; place.cena = null;
    place.voltar = 'Voltar ao clube'; place.lx = id === 'clube_academia' ? 207 : 200;
    try { if (e.faz) await e.faz(); else { place.actors = e.gente(); await e.oi(); await comQuem(e.menu().map(p => p.a && p.who !== 'GUILHERME' ? Object.assign({}, p, { a: daIdade(p.a) }) : p)); } } finally { place.voltar = null; place.naSauna = false; }
    if (ids.every(k => S.visited[k])) grant('socia');
    passar(5); await fadeTo(1); place.bg = 'clube'; place.anim = place.cena = null; place.hop = false; entrada(); await fadeTo(0);
  }
};
ACH.push(['socia', 'Conheceu o clube inteiro']);

// enquanto elas treinam, não estão em casa nem no bar
const voinhaSemTreino = PLACES.voinha;
PLACES.voinha = async function () {
  if (!emTreino()) return voinhaSemTreino();
  place.actors = [actor('wandinho', 90)];
  await say('Bora, pescar? A Voinha está na academia do clube com a Edilene. Vai das sete às oito e meia, todo santo dia!', { who: 'VOINHO WANDINHO' });
  if (await choose(['Ir ao clube', 'Ficar com o Voinho'], { cols: 1, rows: 2, prompt: 'E agora?' }) === 0) { place.irPara = 'clube'; return; }
  await comQuem(GENTE_DA_VOINHA().slice(1));
};
const barSemTreino = PLACES.bar;
PLACES.bar = async function () {
  if (!emTreino()) return barSemTreino();
  place.actors = [actor('magal', 110)]; place.lx = 190; place.fregueses = [];
  await say('A chuva! Ô, Lilívia, o balcão está vazio: a Edilene treina com a sua Voinha no clube, das sete às oito e meia. Eu fiquei de gerente!', { who: 'MAGAL' });
  if (await choose(['Ir ao clube', 'Ficar com o Magal'], { cols: 1, rows: 2, prompt: 'E agora?' }) === 0) { place.irPara = 'clube'; return; }
  await comQuem([{ t: 'Magal', who: 'MAGAL', ach: 'magal', a: [
    ['Ser a gerente', 'A Lilívia subiu no banquinho do balcão. O Magal pediu: "Uma água, chefe!"', 'B'],
    ['A chuva!', 'O Magal olhou para o céu: "A chuva!" Nem uma nuvem. Ele insistiu: "Está vindo!"', 'B'],
    ['Batucar', 'Tum, tum, tá! Com o bar vazio, o batuque ficou com eco.', 'B', 'm'],
    ['Passar o pano', 'Os dois limparam o balcão para a Edilene. Ela vai achar que foi mágica.', 'S']] }]);
};
