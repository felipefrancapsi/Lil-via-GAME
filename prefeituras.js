'use strict';
// ===== As prefeituras: uma em cada cidade, desenhada como a de verdade. Só de enfeite (não dá para entrar) =====
// (x, y) = canto esquerdo e a base do prédio, em pixels do mapa
const bandeiras = (c, x, y) => [['#2a9a48', '#f8d030'], ['#f4f4f4', '#c8303a'], ['#2a4a9a', '#f4f4f4']].forEach(([a, b], i) => { R(c, x + i * 8, y, 1, 14, '#4a4a58'); R(c, x + i * 8 + 1, y, 6, 4, a); R(c, x + i * 8 + 3, y + 1, 2, 2, b); });
const arbusto = (c, x, y) => { disc(c, x, y - 3, 6, 4, '#2f7a44'); disc(c, x - 1, y - 4, 4, 2, '#55a858'); };
const palma = (c, x, y, h) => { R(c, x, y - h, 2, h, '#8a6a48'); for (let k = -3; k <= 3; k++) { R(c, x + k * 3 - 1, y - h - 4 + Math.abs(k), 4, 2, '#3f8a48'); R(c, x + k * 2, y - h - 2 + Math.abs(k) * 2, 3, 1, '#55a858'); } };
const canteiro = (c, x, y, w) => { R(c, x, y, w, 3, '#3f8a48'); for (let i = 1; i < w - 1; i += 4) R(c, x + i, y - 1, 2, 2, ['#e8303a', '#f68ab4', '#ffffff', '#f8a030'][(i >> 2) % 4]); };
const vidro = (c, x, y, w, h) => { R(c, x - 1, y - 1, w + 2, h + 2, '#24243a'); R(c, x, y, w, h, '#8ab8d8'); R(c, x, y, w, 1, '#d8f0ff'); R(c, x + (w >> 1), y, 1, h, '#4a5a78'); };

const PREFEITURA = {
  alfenas(c, x, y) {   // dois andares cinza-claro, duas pilastras altas, sacada com bandeiras
    R(c, x, y - 45, 80, 45, '#24243a'); R(c, x + 1, y - 44, 78, 44, '#cfd4e0'); R(c, x + 1, y - 23, 78, 2, '#eef0f6');
    [22, 52].forEach(a => { R(c, x + a, y - 51, 8, 51, '#24243a'); R(c, x + a + 1, y - 50, 6, 50, '#eef0f6'); R(c, x + a + 3, y - 46, 2, 40, '#cfd4e0'); });
    [6, 62].forEach(a => [y - 37, y - 17].forEach(t => { vidro(c, x + a, t, 11, 10); R(c, x + a, t + 4, 11, 1, '#eef0f6'); }));
    R(c, x + 31, y - 42, 20, 4, '#eef0f6'); for (let i = 0; i < 8; i++) R(c, x + 33 + i * 2, y - 41, 1, 2, '#6a708a');
    [32, 42].forEach(a => vidro(c, x + a, y - 34, 8, 10)); R(c, x + 28, y - 23, 26, 3, '#a8aec0'); vidro(c, x + 36, y - 15, 10, 15); bandeiras(c, x + 30, y - 36);
    arbusto(c, x + 14, y + 1); arbusto(c, x + 62, y + 1); palma(c, x + 70, y, 18); disc(c, x + 3, y - 14, 4, 15, '#1f5a34'); disc(c, x + 2, y - 18, 2, 8, '#3f8a48');
    R(c, x + 78, y - 22, 1, 22, '#4a5060'); disc(c, x + 78, y - 24, 3, 3, '#ffffff');
  },
  paraguacu(c, x, y) {   // fachada amarela, painel azul com o brasão, grade, escada e canteiros
    R(c, x + 6, y - 38, 68, 38, '#24243a'); R(c, x + 7, y - 37, 66, 37, '#f8d430'); R(c, x + 33, y - 37, 16, 17, '#8ac8e8'); disc(c, x + 41, y - 29, 5, 6, '#ffffff'); disc(c, x + 41, y - 29, 3, 4, '#3a7ab0');
    R(c, x + 16, y - 20, 50, 3, '#8a8e9a'); R(c, x + 18, y - 17, 46, 14, '#c8ccd4'); for (let i = 0; i < 16; i++) R(c, x + 19 + i * 3, y - 17, 1, 14, '#5a5e6a');
    for (let i = 0; i < 3; i++) R(c, x + 33 - i * 3, y - 4 + i * 2, 16 + i * 6, 2, i & 1 ? '#c8c0b0' : '#e8e0d0');
    [[0, 26], [56, 24]].forEach(([a, w]) => { R(c, x + a, y - 4, w, 8, '#e8b820'); canteiro(c, x + a + 2, y - 6, w - 4); });
    R(c, x + 12, y - 54, 1, 50, '#d8d8e0'); palma(c, x + 70, y - 3, 22); palma(c, x + 77, y - 1, 16);
  },
  pocos(c, x, y) {   // o palacete amarelo, com colunas, sacada, escada e o frontão redondo
    R(c, x + 3, y - 42, 74, 38, '#24243a'); R(c, x + 4, y - 41, 72, 37, '#f8cc50'); R(c, x + 4, y - 9, 72, 6, '#c89880');
    R(c, x + 2, y - 45, 76, 3, '#b8503a'); R(c, x + 4, y - 43, 72, 2, '#fff8e8'); R(c, x + 4, y - 25, 72, 2, '#fff8e8');
    disc(c, x + 40, y - 45, 15, 11, '#24243a'); disc(c, x + 40, y - 44, 13, 9, '#f8cc50'); disc(c, x + 40, y - 46, 5, 5, '#fff8e8'); disc(c, x + 40, y - 46, 3, 3, '#8ab8d8'); R(c, x + 25, y - 43, 31, 2, '#fff8e8');
    [8, 66].forEach(a => { R(c, x + a, y - 49, 8, 6, '#f8cc50'); R(c, x + a - 1, y - 50, 10, 2, '#fff8e8'); });
    [9, 20, 55, 66].forEach(a => [y - 38, y - 21].forEach(t => { R(c, x + a - 1, t - 2, 8, 2, '#fff8e8'); vidro(c, x + a, t, 6, 9); }));
    [34, 42].forEach(a => vidro(c, x + a, y - 37, 5, 10)); R(c, x + 28, y - 27, 25, 2, '#fff8e8'); for (let i = 0; i < 9; i++) R(c, x + 29 + i * 3, y - 30, 1, 4, '#8a6a20'); R(c, x + 28, y - 31, 25, 1, '#8a6a20');
    vidro(c, x + 36, y - 20, 9, 14); [29, 50].forEach(a => R(c, x + a, y - 24, 3, 20, '#ffe088'));
    for (let i = 0; i < 4; i++) R(c, x + 34 - i * 3, y - 6 + i * 2, 13 + i * 6, 2, i & 1 ? '#a8948a' : '#d8c8b8'); R(c, x + 30, y - 6, 1, 8, '#c8a030'); R(c, x + 50, y - 6, 1, 8, '#c8a030');
    bandeiras(c, x + 29, y - 65); arbusto(c, x + 8, y + 2); arbusto(c, x + 72, y + 2);
  },
  pouso(c, x, y) {   // térreo creme com painéis cor de tijolo, marquise azul e grade vermelha
    R(c, x + 1, y - 29, 86, 29, '#24243a'); R(c, x + 2, y - 28, 84, 28, '#f0e8d8'); R(c, x, y - 32, 88, 3, '#c8c0b0');
    [5, 19, 58, 72].forEach(a => { R(c, x + a, y - 26, 11, 7, '#d8703a'); vidro(c, x + a + 1, y - 17, 9, 10); });
    R(c, x + 24, y - 36, 40, 9, '#24243a'); R(c, x + 25, y - 35, 38, 7, '#2a3a68'); for (let i = 0; i < 11; i++) R(c, x + 28 + i * 3, y - 33, 2, 3, '#ffffff'); R(c, x + 28, y - 27, 32, 2, '#a8a090');
    [34, 45].forEach(a => vidro(c, x + a, y - 21, 9, 19));
    R(c, x, y - 4, 88, 1, '#a8303a'); for (let i = 0; i <= 29; i++) if (i < 12 || i > 17) R(c, x + i * 3, y - 8, 1, 10, '#a8303a'); palma(c, x + 17, y, 12); palma(c, x + 70, y, 12);
  },
  franca(c, x, y) {   // prédio comprido e moderno de três andares, com a empena inclinada e as árvores na frente
    R(c, x, y - 40, 74, 40, '#24243a'); R(c, x + 1, y - 39, 73, 39, '#c8a878'); R(c, x, y - 43, 74, 4, '#5a4a3a');
    [y - 36, y - 25].forEach(t => { R(c, x + 3, t, 70, 6, '#4a5a70'); for (let i = 3; i < 73; i += 5) R(c, x + i, t, 1, 6, '#d8d0c0'); R(c, x + 3, t + 1, 70, 1, '#a8c8e0'); });
    R(c, x + 4, y - 13, 68, 13, '#3a3a48'); for (let i = 6; i < 72; i += 16) R(c, x + i, y - 13, 3, 13, '#b89868');
    for (let i = 0; i < 40; i++) { R(c, x + 74, y - 43 + i + 3, 14 + (i >> 2), 1, '#ece4d4'); R(c, x + 88 + (i >> 2), y - 40 + i, 1, 1, '#24243a'); } R(c, x + 74, y - 41, 14, 1, '#24243a');
    for (let i = 0; i < 6; i++) R(c, x + 77 + i * 2, y - 26, 1, 5, '#6a5a48');
    for (let i = 0; i <= 23; i++) R(c, x + i * 3, y - 5, 1, 7, '#d8d8e0'); R(c, x, y - 4, 70, 1, '#d8d8e0');
    [10, 38, 64].forEach(a => { R(c, x + a, y - 34, 2, 35, '#6a4a30'); disc(c, x + a + 1, y - 45, 12, 7, '#2f7a40'); disc(c, x + a - 3, y - 48, 7, 4, '#55a858'); });
  },
  sp(c, x, y) {   // o Edifício Matarazzo: torre clara no Viaduto do Chá, com o jardim no terraço
    R(c, x + 6, y - 84, 52, 84, '#24243a'); R(c, x + 7, y - 83, 50, 83, '#d8d0bc'); R(c, x + 44, y - 83, 13, 83, '#c4bca8');
    for (let t = y - 77; t < y - 20; t += 9) for (let a = 10; a < 55; a += 6) R(c, x + a, t, 3, 6, '#4a5468');
    R(c, x + 6, y - 20, 52, 2, '#f0eadc'); for (let a = 10; a < 55; a += 8) R(c, x + a, y - 16, 4, 9, '#4a5468'); R(c, x + 27, y - 12, 10, 12, '#3a3440'); R(c, x + 26, y - 14, 12, 2, '#f0eadc');
    R(c, x + 10, y - 91, 44, 7, '#24243a'); R(c, x + 11, y - 90, 42, 6, '#d8d0bc'); for (let a = 14; a < 52; a += 6) R(c, x + a, y - 89, 3, 4, '#4a5468');
    [14, 22, 29, 40, 48].forEach((a, i) => disc(c, x + a, y - 92 - (i & 1) * 2, 5, 4, i & 1 ? '#55a858' : '#2f7a40')); palma(c, x + 35, y - 91, 7);
    [4, 20, 46, 61].forEach(a => { R(c, x + a, y - 6, 1, 7, '#6a4a30'); disc(c, x + a, y - 9, 5, 4, '#3f8a48'); });
  },
  olimpia(c, x, y) {   // sobrado antigo cor de areia, janelas em arco embaixo e sacada com bandeiras
    R(c, x + 4, y - 46, 72, 46, '#24243a'); R(c, x + 5, y - 45, 70, 45, '#cbb49a'); R(c, x + 3, y - 49, 74, 3, '#f0e8da'); for (let i = 7; i < 74; i += 4) R(c, x + i, y - 53, 2, 4, '#f0e8da'); R(c, x + 5, y - 54, 70, 1, '#f0e8da');
    disc(c, x + 40, y - 54, 7, 5, '#cbb49a'); disc(c, x + 40, y - 55, 3, 2, '#f0e8da'); [6, 72].forEach(a => disc(c, x + a, y - 56, 2, 3, '#f0e8da'));
    R(c, x + 5, y - 25, 70, 3, '#f0e8da'); [30, 49].forEach(a => R(c, x + a, y - 45, 3, 20, '#f0e8da'));
    [10, 20, 56, 66].forEach(a => { vidro(c, x + a, y - 40, 5, 12); R(c, x + a, y - 40, 5, 12, '#f4f0e8'); R(c, x + a + 2, y - 40, 1, 12, '#a89880'); });
    disc(c, x + 40, y - 37, 6, 5, '#f4f0e8'); R(c, x + 34, y - 37, 13, 12, '#f4f0e8'); R(c, x + 37, y - 36, 7, 11, '#6a7a98'); bandeiras(c, x + 30, y - 38);
    [8, 18, 54, 64].forEach(a => { disc(c, x + a + 4, y - 15, 4, 4, '#f4f0e8'); R(c, x + a, y - 15, 9, 11, '#f4f0e8'); R(c, x + a + 2, y - 15, 5, 10, '#6a7a98'); R(c, x + a + 4, y - 16, 1, 11, '#f4f0e8'); });
    disc(c, x + 40, y - 14, 8, 7, '#f4f0e8'); R(c, x + 32, y - 14, 17, 14, '#f4f0e8'); R(c, x + 34, y - 13, 13, 13, '#4a4450'); for (let i = 0; i < 4; i++) R(c, x + 36 + i * 3, y - 16, 1, 16, '#f4f0e8');
    R(c, x + 5, y - 2, 70, 2, '#a89078');
  },
  uber(c, x, y) {   // o Centro Administrativo: bloco comprido de concreto, faixas de janelas e canteiro florido
    R(c, x + 4, y - 40, 98, 40, '#24243a'); R(c, x + 5, y - 39, 96, 39, '#b09a80'); R(c, x + 4, y - 47, 98, 8, '#24243a'); R(c, x + 5, y - 46, 96, 7, '#c8b498');
    for (let i = 0; i < 30; i++) R(c, x + 14 + i * 3, y - 44, 2, 3, '#f4f0e8');
    for (let i = 0; i < 12; i++) R(c, x, y - 36 + i * 3, 6 - (i >> 1), 3, '#8a7660');
    [y - 36, y - 26, y - 16].forEach(t => { R(c, x + 8, t, 92, 6, '#5a6a80'); R(c, x + 8, t + 1, 92, 1, '#b8d8f0'); for (let i = 8; i < 100; i += 6) R(c, x + i, t, 1, 6, '#e8e0d0'); });
    R(c, x + 8, y - 7, 92, 7, '#3a3a48'); for (let i = 10; i < 100; i += 15) R(c, x + i, y - 8, 3, 8, '#c8b498'); R(c, x + 48, y - 9, 14, 9, '#8ab8d8');
    canteiro(c, x + 2, y + 1, 42); canteiro(c, x + 66, y + 1, 38); palma(c, x + 101, y, 24);
  }
};
const drawCidadesSemPrefeitura = drawCidades;
drawCidades = function (c) {
  TOWN.prefeituras.forEach(([id, x, y, w]) => {
    const px = x * 16, base = y * 16 + 32;
    novaObra(); R(c, px - 2, base, w + 4, 4, '#d6cdb8'); PREFEITURA[id](c, px, base); placa(c, px + (w >> 1) - 24, y * 16, 'PREFEITURA');
  });
  drawCidadesSemPrefeitura(c);
};
