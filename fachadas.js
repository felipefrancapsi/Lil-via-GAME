'use strict';
// ===== A frente de cada estádio, copiada das fotos: pequena no mapa, grande na hora da chegada =====
const _piso = (c, chao = '#6a6a74') => { R(c, 0, 84, 240, 28, chao); R(c, 0, 84, 240, 4, '#d4ccbc'); R(c, 0, 88, 240, 1, '#a89c88'); };
const _ceu = (c, chao) => { R(c, 0, 0, 240, 112, '#a8d8f8'); [[30, 30], [150, 26], [204, 38]].forEach(([x, y]) => { disc(c, x, y, 12, 4, '#f4faff'); disc(c, x + 9, y + 2, 9, 3, '#f4faff'); }); _piso(c, chao); };
const _vagas = c => { for (let x = 6; x < 240; x += 26) R(c, x, 100, 12, 2, '#f4f4f4'); };
const _letras = (c, t, x, y, cor, sombra) => Font.draw(c, t, x - (Font.width(t) >> 1), y, cor, sombra);
const _arvore = (c, x, y, r) => { R(c, x - 1, y - 6, 3, 8, '#6a4a30'); disc(c, x, y - 6 - r, r + 2, r, '#24583a'); disc(c, x - 1, y - 7 - r, r, r - 2, '#3a8a4a'); };
const _mastro = (c, x, y, h) => { for (let i = 0; i < h; i += 4) { R(c, x, y - i - 4, 1, 4, '#8a8a94'); R(c, x + 4, y - i - 4, 1, 4, '#8a8a94'); R(c, x + 1 + (i / 4 % 3), y - i - 3, 1, 2, '#a8a8b0'); } R(c, x - 3, y - h - 8, 11, 8, '#d8d8e0'); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) R(c, x - 2 + i * 4, y - h - 7 + j * 4, 2, 2, '#fff8a8'); };
const FRENTE = {
  clube: c => frenteClube(c), unifal: c => frenteUnifal(c), unifal_vga: c => frenteUnifalVga(c),
  // muro de tijolinho, colunas de concreto e o nome em letras azuis
  es_ronaldao(c) {
    _ceu(c); disc(c, 60, 84, 90, 44, '#4a8a5a'); disc(c, 190, 84, 80, 36, '#5a9a66'); _piso(c); _mastro(c, 20, 60, 30); _mastro(c, 214, 60, 30);
    R(c, 0, 44, 240, 6, '#2a4a6a'); R(c, 0, 50, 240, 8, '#5a4a40'); for (let x = 2; x < 240; x += 24) { R(c, x, 46, 5, 38, '#c8b498'); for (let i = 0; i < 6; i++) R(c, x + 5, 50 + i, 8 - i, 1, '#c8b498'); }
    for (let x = 0; x < 240; x += 24) { R(c, x + 7, 58, 19, 26, '#c8764a'); for (let y = 60; y < 84; y += 3) for (let i = (y % 2) * 3; i < 18; i += 6) R(c, x + 7 + i, y, 4, 1, '#a85a34'); }
    R(c, 46, 60, 148, 13, '#c8764a'); _letras(c, 'DR. RONALDO JUNQUEIRA', 120, 63, '#1a2e50', '#e0a888'); R(c, 106, 74, 28, 10, '#24243a'); R(c, 108, 75, 11, 9, '#3a5a8a'); R(c, 121, 75, 11, 9, '#3a5a8a');
  },
  // portal branco com duas torres, portão azul e muro azul
  es_terezabreda(c) {
    _ceu(c, '#8a8478'); R(c, 0, 46, 240, 38, '#4a8ac0'); R(c, 0, 46, 240, 3, '#2a5a90'); for (let x = 0; x < 240; x += 9) R(c, x, 51, 5, 2, '#2a5a90'); [[14, 66, 12], [210, 60, 9], [30, 74, 6]].forEach(([x, y, w]) => R(c, x, y, w, 3, '#8ab8d8'));
    [60, 156].forEach(x => { R(c, x - 3, 28, 30, 4, '#24243a'); R(c, x - 2, 29, 28, 3, '#f0ece0'); R(c, x, 32, 24, 52, '#f0ece0'); R(c, x + 20, 32, 4, 52, '#c8c4b8'); R(c, x + 3, 52, 2, 32, '#c8c4b8'); R(c, x + 11, 18, 1, 10, '#24243a'); disc(c, x + 9, 18, 4, 3, '#3a3a46'); });
    R(c, 84, 34, 72, 16, '#f0ece0'); R(c, 84, 34, 72, 2, '#3a78b8'); R(c, 84, 47, 72, 3, '#c8c4b8'); _letras(c, 'TERESA BREDA', 120, 38, '#2a5a9a');
    R(c, 84, 50, 72, 34, '#16306a'); [85, 103, 121, 139].forEach(x => { R(c, x, 51, 16, 15, '#1e429a'); R(c, x, 68, 16, 16, '#1e429a'); for (let i = 0; i < 7; i++) { R(c, x + 1 + i, 52 + i, 1, 1, '#4a78d0'); R(c, x + 14 - i, 52 + i, 1, 1, '#4a78d0'); } });
  },
  // o anel vermelho, preto e branco sobre os pilares
  jo_manduzao(c) {
    _ceu(c); disc(c, 120, 84, 130, 40, '#6aa05a'); _piso(c); _mastro(c, 180, 48, 22); _mastro(c, 120, 46, 22);
    R(c, 0, 42, 240, 20, '#26262e'); for (let x = 0; x < 240; x += 9) R(c, x, 46 + (x % 2) * 7, 5, 2, '#5a5a66'); R(c, 0, 40, 240, 4, '#c8202e'); _letras(c, 'POUSO ALEGRE FC', 138, 48, '#ffffff', '#101014');
    R(c, 0, 59, 240, 5, '#c8c4b8'); for (let x = 4; x < 240; x += 18) { R(c, x, 64, 5, 20, '#d8d4c8'); R(c, x + 4, 64, 1, 20, '#a8a498'); R(c, x + 5, 64, 13, 11, '#4a4a54'); } R(c, 0, 74, 240, 10, '#c8202e'); for (let x = 4; x < 240; x += 18) R(c, x, 74, 5, 10, '#d8d4c8');
    R(c, 0, 36, 66, 7, '#e4e8ec'); R(c, 0, 43, 66, 3, '#2a5aa0'); for (let x = 3; x < 66; x += 7) R(c, x, 36, 1, 7, '#b8c0c8'); [8, 32, 56].forEach(x => R(c, x, 46, 5, 38, '#d8d4c8')); R(c, 108, 70, 26, 14, '#24243a'); R(c, 110, 71, 22, 13, '#8a1420');
  },
  // concreto, janelas escuras e o nome no alto, em azul
  es_sabia(c) {
    _ceu(c, '#5a5a62'); disc(c, 226, 84, 30, 22, '#3a7a4a'); _piso(c, '#5a5a62');
    R(c, 66, 23, 108, 14, '#a8a49c'); R(c, 66, 23, 108, 2, '#c8c4bc'); _letras(c, 'ESTÁDIO MUNICIPAL', 120, 27, '#2a62b8');
    for (let x = 0; x < 240; x++) { const d = Math.round(Math.pow(Math.abs(x - 104) / 136, 2) * 9); R(c, x, 36 + d, 1, 12, '#b8b4ac'); R(c, x, 36 + d, 1, 2, '#d4d0c8'); R(c, x, 48 + d, 1, 36 - d, '#3a3a44'); R(c, x, 57 + d, 1, 4, '#a09c94'); R(c, x, 68 + (d >> 1), 1, 4, '#a09c94'); }
    for (let x = 2; x < 240; x += 21) { const d = Math.round(Math.pow(Math.abs(x - 104) / 136, 2) * 9); R(c, x, 44 + d, 8, 40 - d, '#c8c4bc'); R(c, x + 6, 44 + d, 2, 40 - d, '#98948c'); }
    _letras(c, 'PARQUE DO SABIÁ', 120, 38, '#2a62b8'); R(c, 84, 76, 72, 8, '#5a5a66'); R(c, 0, 79, 26, 2, '#2a62b8'); R(c, 170, 79, 44, 2, '#2a62b8'); _vagas(c);
  },
  // o ginásio redondo, de painéis claros, com a rampa
  es_sabiazinho(c) {
    _ceu(c, '#5a5a62'); disc(c, 120, 38, 92, 9, '#8a5a3a'); disc(c, 120, 37, 90, 8, '#c8c0b0');
    for (let x = 28; x < 212; x++) { const d = Math.round((1 - Math.sqrt(1 - Math.pow((x - 120) / 93, 2))) * 7); R(c, x, 44 - d, 1, 5, '#a8683a'); R(c, x, 49 - d, 1, 35 + d, '#ece6d8'); R(c, x, 62 - d, 1, 2, '#4a4a54'); R(c, x, 74 - d, 1, 2, '#4a4a54'); }
    [30, 46, 70, 102, 134, 166, 190, 206].forEach((x, i) => { const w = i === 0 || i === 7 ? 3 : i === 1 || i === 6 ? 4 : 6; R(c, x, 42, w, 42, isNight() ? '#7a5ac0' : '#c4bcb0'); R(c, x + w - 1, 42, 1, 42, isNight() ? '#4a3a8a' : '#948c80'); });
    R(c, 74, 51, 92, 10, '#ece6d8'); _letras(c, 'SABIAZINHO', 120, 53, '#a85a1a'); R(c, 110, 72, 20, 12, '#24243a'); R(c, 112, 73, 16, 11, '#8ab8d8'); R(c, 150, 74, 90, 4, '#b8b4ac'); for (let x = 152; x < 240; x += 8) R(c, x, 68, 1, 6, '#8a8a94'); R(c, 150, 67, 90, 1, '#8a8a94'); R(c, 196, 78, 6, 8, '#a09c94');
  },
  // a caixa azul de metal ondulado com o letreiro branco
  pedrocao(c) {
    _ceu(c, '#5a5a62'); R(c, 0, 30, 240, 26, '#4a6a90'); for (let x = 0; x < 240; x += 4) R(c, x, 30, 1, 26, '#3a5678'); R(c, 0, 29, 240, 2, '#8aa8c8'); _letras(c, 'GINÁSIO POLIESPORTIVO', 120, 34, '#ffffff', '#24384e'); _letras(c, 'PEDROCÃO', 120, 45, '#ffffff', '#24384e');
    R(c, 0, 56, 240, 28, '#6a645c'); for (let x = 4; x < 240; x += 26) { R(c, x, 56, 7, 28, '#a8a094'); R(c, x + 5, 56, 2, 28, '#7a746a'); } for (let y = 62; y < 78; y += 5) R(c, 0, y, 240, 1, '#8a8278'); R(c, 104, 64, 32, 20, '#24243a'); R(c, 106, 66, 13, 18, '#8ab8d8'); R(c, 121, 66, 13, 18, '#8ab8d8');
    R(c, 0, 82, 92, 6, '#4a9a4a'); R(c, 150, 82, 90, 6, '#4a9a4a'); [22, 48, 74, 172].forEach((x, i) => { for (let a = -4; a <= 4; a++) { const s = 14 - Math.abs(a); for (let k = 0; k < s; k++) R(c, Math.round(x + a * k / 5), Math.round(82 - k + k * k * Math.abs(a) / 90), 1, 1, i % 2 ? '#3a8a3a' : '#5aaa42'); } }); _arvore(c, 212, 84, 22);
  },
  // o anel de concreto com os pilares inclinados, as letras vermelhas e as bandeiras
  es_morumbi(c) {
    _ceu(c, '#5a5a62'); const arco = x => Math.round(Math.pow((x - 120) / 120, 2) * 20);
    for (let x = 0; x < 240; x++) { const d = arco(x); R(c, x, 32 + d, 1, 17, '#c8c4bc'); R(c, x, 32 + d, 1, 2, '#e8e4dc'); R(c, x, 47 + d, 1, 2, '#8a867e'); R(c, x, 49 + d, 1, Math.max(0, 84 - 49 - d), '#4a3c34'); }
    for (let i = -7; i <= 7; i++) for (let k = 0; k < 36; k++) { const x = 120 + i * (17 - k * .17), y = 49 + arco(Math.max(0, Math.min(239, x))) + k; if (y < 76) R(c, Math.round(x) - 2, y, 4, 1, k % 9 === 8 ? '#6a5a4e' : '#8a7668'); } R(c, 0, 76, 240, 8, '#b8b4ac'); R(c, 0, 76, 240, 1, '#d8d4cc');
    const nome = 'SÃO PAULO FUTEBOL CLUBE', w = Font.width(nome); let x = 120 - (w >> 1); for (const l of nome) { Font.draw(c, l, x, 36 + arco(x + 3), '#c8202e', '#5a1014'); x += Font.width(l) + 1; }
    [[88, '#1a1a22'], [118, '#1a8a4a'], [148, '#c8202e']].forEach(([a, k]) => { R(c, a, 50, 1, 34, '#e8e8f0'); R(c, a + 1, 51 + Math.round(Math.sin(T / 10 + a)), 11, 8, k); R(c, a + 1, 54 + Math.round(Math.sin(T / 10 + a)), 11, 2, '#f4f4f4'); });
  },
  // muro branco, faixa azul, bilheterias e porta amarela, no barranco arborizado
  es_lanchao(c) {
    _ceu(c, '#6a6a70'); [20, 52, 196, 226].forEach((x, i) => _arvore(c, x, 62, 15 + i % 2 * 4)); _mastro(c, 90, 56, 30); R(c, 112, 34, 64, 6, '#f4f4f4'); R(c, 112, 40, 64, 14, '#3a78c0'); for (let y = 43; y < 54; y += 3) R(c, 112, y, 64, 1, '#6aa0dc');
    R(c, 0, 54, 240, 30, '#f0eee6'); R(c, 0, 54, 240, 2, '#24243a'); R(c, 0, 56, 240, 5, '#24507a'); [24, 48, 72, 168, 192, 216].forEach(x => { R(c, x, 66, 9, 8, '#24507a'); R(c, x + 1, 67, 7, 6, '#1a2a3a'); R(c, x - 1, 74, 11, 1, '#a8a498'); });
    R(c, 92, 63, 56, 21, '#24243a'); R(c, 94, 65, 52, 19, '#e8b82a'); for (let x = 97; x < 146; x += 5) R(c, x, 65, 1, 19, '#b88a1a'); R(c, 119, 65, 2, 19, '#24243a'); for (let x = 156; x < 168; x += 5) R(c, x, 78, 2, 10, '#e8b82a'); R(c, 84, 51, 72, 12, '#24243a'); R(c, 85, 52, 70, 10, '#f4f4ec'); _letras(c, 'LANCHÃO', 120, 54, '#1a7a3a'); R(c, 0, 88, 78, 3, '#7aa04a');
  },
  // arquibancadas verde, vermelha, preta e azul, com as escadas amarelas e as torres
  es_melao(c) {
    _ceu(c, '#5aa84a'); disc(c, 70, 58, 110, 22, '#4a7a50'); disc(c, 200, 60, 90, 18, '#5a8a5a'); _mastro(c, 140, 46, 24); _mastro(c, 206, 46, 30);
    R(c, 0, 44, 240, 9, '#d8ccac'); for (let x = 0; x < 240; x += 12) R(c, x, 44, 1, 9, '#b8a888'); [[0, 110, '#2a7a48'], [110, 30, '#26262e'], [140, 24, '#c8283a'], [164, 30, '#26262e'], [194, 46, '#2a5ab0']].forEach(([x, w, k]) => { R(c, x, 53, w, 24, k); for (let y = 56; y < 77; y += 4) R(c, x, y, w, 1, 'rgba(255,255,255,.22)'); });
    [26, 66, 108, 138, 162, 192, 226].forEach(x => { for (let k = 0; k < 24; k++) R(c, x + (k >> 2), 53 + k, 3, 1, '#f0c83a'); }); R(c, 0, 77, 240, 7, '#f4f4f0'); for (let x = 4; x < 236; x += 30) R(c, x, 79, 22, 3, ['#2a5ab0', '#2a7a48', '#c8283a'][x % 3]); R(c, 0, 84, 240, 28, '#5ab84e'); for (let x = 0; x < 240; x += 40) R(c, x, 84, 20, 28, '#66c45a');
    R(c, 93, 42, 54, 13, '#24243a'); R(c, 94, 43, 52, 11, '#f8d84a'); _letras(c, 'MELÃO', 120, 45, '#3a5a1a');
  },
  // o muro verde da rua inteira, a placa grande e o portão
  es_alfenense(c) {
    _ceu(c, '#8a8880'); _mastro(c, 92, 30, 12); R(c, 0, 38, 240, 46, '#2e5a3a'); R(c, 46, 38, 148, 46, '#1e4a30'); R(c, 194, 38, 24, 46, '#26523a'); R(c, 0, 37, 240, 2, '#16321f'); R(c, 0, 78, 240, 6, '#20402a'); [[6, 58], [204, 62], [228, 50]].forEach(([x, y]) => R(c, x, y, 7, 2, '#3a6a48'));
    R(c, 45, 20, 150, 25, '#24243a'); R(c, 46, 21, 148, 23, '#0e7a50'); R(c, 46, 42, 148, 2, '#d8e8dc'); R(c, 46, 21, 148, 1, '#3aa078'); _letras(c, 'ESTÁDIO PROF. EDSON', 120, 23, '#ffffff'); _letras(c, 'ANTÔNIO VELANO', 120, 33, '#ffffff');
    _letras(c, 'ALFENENSE F. C.', 120, 48, '#e8f0e4');
    R(c, 84, 58, 72, 26, '#16321f'); [85, 121].forEach(x => { R(c, x, 59, 34, 25, '#1e7a2e'); R(c, x, 59, 34, 1, '#4aa858'); for (let i = 5; i < 34; i += 7) R(c, x + i, 60, 1, 24, '#186626'); }); R(c, 117, 70, 2, 4, '#d8d8e0'); R(c, 122, 70, 2, 4, '#d8d8e0');
    [64, 176].forEach(x => { for (let i = 0; i < 16; i++) { const m = i < 9 ? 8 : 8 - (i - 8); R(c, x - m, 50 + i, m * 2, 1, '#f4f4f0'); } for (let i = 5; i < 14; i++) { const m = i < 9 ? 7 : 7 - (i - 8); for (let a = -m; a < m; a += 3) R(c, x + a, 50 + i, 1, 1, '#1e4a30'); } R(c, x - 7, 51, 14, 3, '#1e4a30'); [-5, -1, 3].forEach(a => R(c, x + a, 52, 2, 1, '#f4f4f0')); _letras(c, 'ARENA', x, 69, '#f4f4f0'); });
    R(c, 234, 46, 2, 42, '#4a4038');
  },
  // a casinha azul da dentista, com a árvore de copas redondas
  dentista(c) {
    _ceu(c, '#8a8880'); R(c, 26, 26, 188, 58, '#24243a'); R(c, 27, 27, 186, 57, '#b4d4ea'); R(c, 22, 20, 196, 8, '#24243a'); R(c, 23, 21, 194, 6, '#f4f6fa'); R(c, 27, 78, 186, 6, '#8ab0cc');
    R(c, 50, 54, 6, 30, '#8a5a3a'); for (let i = 0; i < 9; i++) { R(c, 48 - i, 58 - i, 5, 3, '#8a5a3a'); R(c, 54 + i, 56 - i, 5, 3, '#8a5a3a'); } disc(c, 40, 46, 12, 10, '#4aa860'); disc(c, 68, 46, 13, 11, '#b8c83a');
    R(c, 104, 50, 32, 34, '#24243a'); R(c, 105, 51, 30, 33, '#f0b040'); R(c, 109, 55, 22, 14, '#d8f0ff'); R(c, 130, 72, 2, 4, '#24243a'); R(c, 152, 48, 46, 24, '#24243a'); R(c, 153, 49, 44, 22, '#d8f0ff'); R(c, 174, 49, 2, 22, '#f4f6fa'); ['#e8404a', '#f8b040', '#48b488', '#4a86d0', '#a86ad0'].forEach((k, i) => disc(c, 158 + i * 8, 67, 3, 3, k));
    const s = 'TIA JESSIKINHA', w = Font.width(s) + 30; R(c, 120 - (w >> 1), 30, w, 17, '#24243a'); R(c, 121 - (w >> 1), 31, w - 2, 15, '#f0602a'); _letras(c, s, 129, 35, '#ffffff', '#8a3010'); R(c, 124 - (w >> 1), 34, 9, 7, '#ffffff'); R(c, 125 - (w >> 1), 41, 2, 3, '#ffffff'); R(c, 130 - (w >> 1), 41, 2, 3, '#ffffff'); R(c, 126 - (w >> 1), 36, 1, 2, '#24243a'); R(c, 130 - (w >> 1), 36, 1, 2, '#24243a');
  },
  // as piscinas, o tobogã azul enrolado e o ginásio
  es_vtc(c, t = 0) {
    _ceu(c, '#d8c8a8'); [14, 228].forEach(x => _arvore(c, x, 60, 20)); R(c, 126, 34, 92, 32, '#e8e4d8'); disc(c, 172, 35, 47, 10, '#8a98a4'); R(c, 126, 35, 92, 3, '#c8c4b8'); R(c, 146, 42, 52, 12, '#2a6a9a'); _letras(c, 'VTC', 172, 44, '#ffffff'); for (let x = 132; x < 214; x += 12) if (x < 158 || x > 180) R(c, x, 56, 7, 10, '#3a5a7a'); R(c, 160, 56, 22, 10, '#24243a');
    R(c, 0, 66, 240, 46, '#d8c8a8'); R(c, 16, 70, 136, 16, '#f4f0e4'); R(c, 18, 72, 132, 13, '#2ab0b8'); for (let x = 22; x < 146; x += 16) R(c, x + Math.round(Math.sin(t / 14 + x) * 2), 76 + x % 3 * 2, 8, 1, '#a8f0ec'); R(c, 170, 70, 52, 13, '#f4f0e4'); R(c, 172, 72, 48, 10, '#3ac0c4');
    R(c, 46, 34, 14, 2, '#8a8a94'); R(c, 46, 36, 2, 34, '#8a8a94'); R(c, 58, 36, 2, 34, '#8a8a94'); for (let y = 40; y < 70; y += 5) R(c, 46, y, 14, 1, '#b8b8c0'); for (let a = 0; a < 200; a++) { const k = a / 200, x = 76 + Math.cos(a / 14) * 17, y = 37 + k * 36 + Math.sin(a / 14) * 5; disc(c, Math.round(x), Math.round(y), 2, 2, Math.sin(a / 14) > 0 ? '#6ac8e8' : '#3a98c8'); } R(c, 59, 33, 12, 4, '#6ac8e8');
  }
};
// as mesmas frentes em miniatura, para o mapa (48 de largura, chão em y + 33)
const _holofote = (c, x, y, h) => { R(c, x, y - h, 1, h, '#6a6a74'); R(c, x - 2, y - h - 3, 5, 4, '#24243a'); R(c, x - 1, y - h - 2, 3, 2, '#fff8a8'); };
const FRENTE_MAPA = {
  clube: (c, x, y) => miniClube(c, x, y), unifal: (c, x, y) => miniUnifal(c, x, y), unifal_vga: (c, x, y) => miniUnifalVga(c, x, y),
  es_ronaldao(c, x, y) { _holofote(c, x + 4, y + 12, 14); _holofote(c, x + 44, y + 12, 14); R(c, x - 2, y + 9, 52, 24, '#24243a'); R(c, x - 1, y + 10, 50, 3, '#2a4a6a'); R(c, x - 1, y + 13, 50, 19, '#c8764a'); for (let j = 0; j < 6; j++) for (let i = (j % 2) * 2; i < 49; i += 5) R(c, x - 1 + i, y + 15 + j * 3, 3, 1, '#a85a34'); [0, 9, 18, 29, 38, 47].forEach(i => R(c, x + i - 1, y + 11, 2, 21, '#d8c4a8')); R(c, x + 8, y + 15, 32, 4, '#c8764a'); for (let i = 0; i < 31; i += 3) if (i !== 9) R(c, x + 9 + i, y + 16, 2, 2, '#1a2e50'); R(c, x + 20, y + 23, 9, 9, '#24243a'); R(c, x + 21, y + 24, 3, 8, '#3a6aa0'); R(c, x + 25, y + 24, 3, 8, '#3a6aa0'); },
  es_terezabreda(c, x, y) { R(c, x - 3, y + 15, 54, 18, '#24243a'); R(c, x - 2, y + 16, 52, 16, '#4a8ac0'); R(c, x - 2, y + 16, 52, 2, '#2a5a90'); [8, 31].forEach(i => { R(c, x + i - 1, y + 6, 11, 27, '#24243a'); R(c, x + i, y + 9, 9, 23, '#f0ece0'); R(c, x + i - 1, y + 7, 11, 2, '#ffffff'); R(c, x + i + 7, y + 10, 2, 22, '#c8c4b8'); R(c, x + i + 4, y + 2, 1, 5, '#24243a'); R(c, x + i + 2, y + 1, 4, 2, '#3a3a46'); }); R(c, x + 17, y + 10, 14, 6, '#f0ece0'); for (let i = 0; i < 12; i += 3) R(c, x + 18 + i, y + 12, 2, 2, '#2a5a9a'); R(c, x + 17, y + 16, 14, 16, '#16306a'); [18, 25].forEach(i => { R(c, x + i, y + 17, 5, 7, '#2a54b8'); R(c, x + i, y + 25, 5, 7, '#2a54b8'); }); },
  jo_manduzao(c, x, y) { _holofote(c, x + 20, y + 10, 13); _holofote(c, x + 42, y + 10, 13); R(c, x - 2, y + 9, 52, 24, '#24243a'); R(c, x - 1, y + 10, 50, 2, '#d8283a'); R(c, x - 1, y + 12, 50, 8, '#2e2e38'); for (let i = 0; i < 27; i += 3) if (i !== 15) R(c, x + 19 + i, y + 14, 2, 3, '#ffffff'); R(c, x - 1, y + 20, 50, 2, '#d8d4c8'); R(c, x - 1, y + 22, 50, 5, '#4a4a54'); R(c, x - 1, y + 27, 50, 5, '#c8202e'); for (let i = 0; i < 50; i += 7) R(c, x + i - 1, y + 21, 2, 11, '#d8d4c8'); R(c, x - 3, y + 8, 18, 4, '#e4e8ec'); R(c, x - 3, y + 12, 18, 1, '#2a5aa0'); },
  es_sabia(c, x, y) { R(c, x + 12, y + 4, 24, 8, '#24243a'); R(c, x + 13, y + 5, 22, 7, '#b8b4ac'); for (let i = 0; i < 18; i += 3) R(c, x + 15 + i, y + 7, 2, 2, '#2a62b8'); R(c, x - 3, y + 11, 54, 22, '#24243a'); R(c, x - 2, y + 12, 52, 5, '#c0bcb4'); for (let i = 0; i < 33; i += 3) if (i % 12 !== 9) R(c, x + 8 + i, y + 13, 2, 2, '#2a62b8'); R(c, x - 2, y + 17, 52, 15, '#3a3a44'); R(c, x - 2, y + 21, 52, 1, '#a09c94'); R(c, x - 2, y + 26, 52, 1, '#a09c94'); for (let i = 0; i < 52; i += 7) { R(c, x - 2 + i, y + 16, 3, 16, '#d0ccc4'); R(c, x + i, y + 16, 1, 16, '#98948c'); } },
  es_sabiazinho(c, x, y) { disc(c, x + 24, y + 13, 24, 6, '#24243a'); disc(c, x + 24, y + 13, 23, 5, '#d0c8b8'); R(c, x, y + 13, 48, 20, '#24243a'); R(c, x + 1, y + 13, 46, 3, '#a8683a'); R(c, x + 1, y + 16, 46, 16, '#ece6d8'); R(c, x + 1, y + 21, 46, 1, '#6a6a74'); R(c, x + 1, y + 27, 46, 1, '#6a6a74'); [1, 6, 14, 31, 39, 44].forEach((i, k) => R(c, x + i, y + 14, k === 0 || k === 5 ? 2 : 3, 18, '#b8b0a4')); R(c, x + 20, y + 23, 8, 9, '#24243a'); R(c, x + 21, y + 24, 6, 8, '#8ab8d8'); },
  pedrocao(c, x, y) { R(c, x - 2, y + 6, 52, 27, '#24243a'); R(c, x - 1, y + 7, 50, 11, '#4a6a90'); for (let i = 0; i < 50; i += 3) R(c, x - 1 + i, y + 7, 1, 11, '#3a5678'); R(c, x - 1, y + 7, 50, 1, '#8aa8c8'); for (let i = 0; i < 36; i += 3) if (i !== 12) R(c, x + 6 + i, y + 11, 2, 3, '#ffffff'); R(c, x - 1, y + 18, 50, 14, '#6a645c'); for (let i = 0; i < 50; i += 8) R(c, x - 1 + i, y + 18, 3, 14, '#b0a89c'); R(c, x + 19, y + 22, 10, 10, '#24243a'); R(c, x + 20, y + 23, 8, 9, '#8ab8d8'); [6, 12, 37].forEach(i => { disc(c, x + i, y + 29, 4, 3, '#3a8a3a'); disc(c, x + i - 1, y + 28, 2, 2, '#5aaa42'); }); },
  es_morumbi(c, x, y) { const a = i => Math.round(Math.pow((i - 25) / 25, 2) * 7); for (let i = 0; i < 52; i++) { const d = a(i); R(c, x - 2 + i, y + 5 + d, 1, 28 - d, '#24243a'); if (i && i < 51) { R(c, x - 2 + i, y + 6 + d, 1, 7, '#d0ccc4'); R(c, x - 2 + i, y + 13 + d, 1, Math.max(0, 15 - d), '#4a3c34'); R(c, x - 2 + i, y + 28, 1, 4, '#b8b4ac'); } } for (let i = 4; i < 50; i += 6) R(c, x - 2 + i, y + 13 + a(i), 2, 15 - a(i), '#8a7668'); for (let i = 9; i < 43; i += 3) R(c, x - 2 + i, y + 8 + a(i), 2, 3, '#c8202e'); [[16, '#1a1a22'], [24, '#1a8a4a'], [32, '#c8202e']].forEach(([i, k]) => { R(c, x + i, y + 16, 1, 16, '#e8e8f0'); R(c, x + i + 1, y + 16, 4, 3, k); }); },
  es_lanchao(c, x, y) { [2, 10, 40, 47].forEach((i, k) => { disc(c, x + i, y + 12 - k % 2, 7, 6, '#24583a'); disc(c, x + i - 1, y + 11 - k % 2, 5, 4, '#3a8a4a'); }); R(c, x + 15, y + 8, 20, 2, '#f4f4f4'); R(c, x + 15, y + 10, 20, 6, '#3a78c0'); R(c, x + 15, y + 12, 20, 1, '#6aa0dc'); R(c, x - 3, y + 16, 54, 17, '#24243a'); R(c, x - 2, y + 17, 52, 15, '#f0eee6'); R(c, x - 2, y + 17, 52, 3, '#24507a'); [2, 9, 36, 43].forEach(i => R(c, x + i, y + 23, 3, 3, '#1a2a3a')); R(c, x + 16, y + 21, 16, 12, '#24243a'); R(c, x + 17, y + 22, 14, 10, '#e8b82a'); R(c, x + 23, y + 22, 1, 10, '#8a6a10'); },
  es_melao(c, x, y) { _holofote(c, x + 10, y + 11, 13); _holofote(c, x + 40, y + 11, 13); R(c, x - 3, y + 9, 54, 24, '#24243a'); R(c, x - 2, y + 10, 52, 4, '#d8ccac'); [[0, 20, '#2a7a48'], [20, 7, '#2e2e38'], [27, 7, '#c8283a'], [34, 7, '#2e2e38'], [41, 11, '#2a5ab0']].forEach(([i, w, k]) => R(c, x - 2 + i, y + 14, w, 9, k)); [6, 14, 20, 27, 34, 41].forEach(i => R(c, x - 2 + i, y + 14, 1, 9, '#f0c83a')); R(c, x - 2, y + 23, 52, 2, '#f4f4f0'); R(c, x - 2, y + 25, 52, 7, '#5ab84e'); R(c, x + 23, y + 25, 1, 7, '#e8f8e8'); },
  es_alfenense(c, x, y) { R(c, x - 3, y + 12, 54, 21, '#24243a'); R(c, x - 2, y + 13, 52, 19, '#2e5a3a'); R(c, x + 6, y + 13, 36, 19, '#1e4a30'); R(c, x + 5, y + 6, 38, 11, '#24243a'); R(c, x + 6, y + 7, 36, 9, '#0e7a50'); for (let i = 0; i < 30; i += 3) if (i % 12 !== 9) R(c, x + 9 + i, y + 10, 2, 3, '#ffffff'); R(c, x + 15, y + 20, 18, 13, '#16321f'); R(c, x + 16, y + 21, 8, 11, '#1e7a2e'); R(c, x + 25, y + 21, 7, 11, '#1e7a2e'); [10, 37].forEach(i => { R(c, x + i - 2, y + 20, 5, 4, '#f4f4f0'); R(c, x + i - 1, y + 24, 3, 2, '#f4f4f0'); R(c, x + i, y + 21, 1, 4, '#1e4a30'); }); },
  dentista(c, x, y) { R(c, x, y + 8, 48, 25, '#24243a'); R(c, x + 1, y + 9, 46, 23, '#b4d4ea'); R(c, x - 1, y + 7, 50, 4, '#24243a'); R(c, x, y + 8, 48, 2, '#f4f6fa'); R(c, x + 9, y + 22, 2, 10, '#8a5a3a'); disc(c, x + 7, y + 20, 5, 4, '#4aa860'); disc(c, x + 14, y + 20, 5, 4, '#b8c83a'); R(c, x + 20, y + 20, 10, 13, '#24243a'); R(c, x + 21, y + 21, 8, 11, '#f0b040'); R(c, x + 34, y + 20, 11, 8, '#24243a'); R(c, x + 35, y + 21, 9, 6, '#d8f0ff'); },
  es_vtc(c, x, y) { R(c, x + 18, y + 8, 30, 13, '#24243a'); R(c, x + 19, y + 9, 28, 12, '#e8e4d8'); disc(c, x + 33, y + 9, 15, 4, '#8a98a4'); R(c, x + 27, y + 12, 12, 4, '#2a6a9a'); R(c, x + 31, y + 17, 5, 4, '#24243a'); R(c, x - 2, y + 21, 52, 12, '#24243a'); R(c, x - 1, y + 21, 50, 11, '#e0d0b0'); R(c, x + 1, y + 23, 28, 8, '#2ab0b8'); R(c, x + 32, y + 24, 14, 6, '#3ac0c4'); R(c, x + 4, y + 26, 8, 1, '#a8f0ec'); R(c, x + 18, y + 28, 7, 1, '#a8f0ec'); R(c, x + 1, y + 6, 1, 18, '#8a8a94'); for (let a = 0; a < 60; a++) R(c, Math.round(x + 8 + Math.cos(a / 5) * 5), Math.round(y + 7 + a / 4 + Math.sin(a / 5) * 2), 2, 2, Math.sin(a / 5) > 0 ? '#6ac8e8' : '#3a98c8'); }
};
// na chegada a família fica na porta; ao abrir a lista do que fazer, já está lá dentro
Object.keys(FRENTE).forEach(id => {
  MINIATURA[id] = FRENTE_MAPA[id]; const dentroDele = CENAS[id]; if (!dentroDele) return;
  CENAS[id] = (c, t) => { if (place.naPorta === id && !menuUI) { FRENTE[id](c, t); return; } if (place.naPorta) place.naPorta = null; dentroDele(c, t); };
});
