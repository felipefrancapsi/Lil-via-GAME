'use strict';
// ===== Os restaurantes japoneses da família: Rioshy (Poços, Centro) e Tetsuya (Varginha, Vila Pinto, ao lado do Centro).
// Fachadas e salão desenhados a partir de fotos dos lugares.
const letreiro = (c, s, x, y, cor) => Font.draw(c, s, Math.round(x - Font.width(s) / 2), y, cor);
const pendente = (c, x, y) => { R(c, x, 0, 1, y, '#24243a'); sinal(c, x - 5, y, 11, 9, '#f8e0a8'); for (let i = -4; i < 5; i += 3) { R(c, x + i, y + 1, 1, 7, '#5a3a20'); } R(c, x - 5, y + 4, 11, 1, '#5a3a20'); };
const mesaSushi = (c, x, w) => { sinal(c, x, 88, w, 5, '#8a5a32'); R(c, x + 4, 93, 3, 14, '#5a3a20'); R(c, x + w - 7, 93, 3, 14, '#5a3a20'); };
const barcoSushi = (c, x, y, t) => { sinal(c, x, y, 40, 6, '#c8904a'); R(c, x - 4, y - 2, 5, 4, '#a87038'); R(c, x + 39, y - 2, 5, 4, '#a87038'); for (let i = 0; i < 6; i++) { sinal(c, x + 3 + i * 6, y - 5, 4, 4, '#fff8f0'); R(c, x + 3 + i * 6, y - 5, 4, 2, ['#f88a50', '#3a6a3a', '#e84858'][i % 3]); } vapor(c, x + 12, y - 8, t); };

function fachadaRioshy(c) {
  R(c, 0, 0, 240, 112, ceuDaCena()); arcoNoCeu(c);
  [[0, 12, 34, '#d8c8a0'], [196, 6, 44, '#c8b8b0'], [170, 22, 24, '#a85a50']].forEach(([x, y, w, cor]) => { sinal(c, x, y, w, 90 - y, cor); for (let j = y + 5; j < 80; j += 9) for (let i = x + 4; i < x + w - 5; i += 9) R(c, i, j, 5, 5, '#5a6a80'); });
  R(c, 0, 90, 240, 22, '#a8a8a4'); R(c, 0, 90, 240, 2, '#787874');
  sinal(c, 30, 52, 178, 40, '#8a8580');
  for (let i = 0; i < 40; i++) R(c, 92 + i, 52 - i, 2, i + 1, '#8a8580');   // o oitão alto
  for (let i = 0; i < 74; i++) R(c, 132 + i, 12 + Math.round(i * .62), 2, 58 - Math.round(i * .62), '#807b76');
  for (let i = 0; i < 82; i++) { R(c, 130 + i, 8 + Math.round(i * .64), 2, 6, '#f4f2ee'); R(c, 130 + i, 14 + Math.round(i * .64), 2, 2, '#6a4028'); }
  for (let i = 0; i < 106; i++) R(c, 26 + i, 62 - Math.round(i * .46), 2, 5, '#f4f2ee');
  sinal(c, 102, 42, 30, 50, '#8a4a28'); for (let j = 45; j < 90; j += 4) R(c, 102, j, 30, 1, '#6a3418'); R(c, 117, 58, 1, 34, '#4a2410'); R(c, 113, 66, 2, 14, '#d8dce0'); R(c, 120, 66, 2, 14, '#d8dce0');
  [96, 138].forEach(x => { disc(c, x, 58, 3, 6, 'rgba(255,224,160,.55)'); R(c, x - 1, 56, 3, 4, '#24243a'); });
  [110, 124].forEach(x => disc(c, x, 45, 2, 2, '#ffe0a0'));
  [146, 166, 186].forEach(x => { sinal(c, x, 62, 16, 16, '#f8d898'); R(c, x + 7, 62, 1, 16, '#6a4428'); R(c, x + 4, 70, 8, 5, '#a8682c'); });
  R(c, 44, 60, 4, 32, '#5a3418'); R(c, 66, 22, 4, 70, '#5a3418');
  sinal(c, 16, 22, 52, 34, '#17171f'); disc(c, 42, 30, 8, 6, '#f0902c'); letreiro(c, 'RIOSHY', 42, 35, '#fff8f0'); letreiro(c, 'Sushi Bar', 42, 45, '#c8ccd8');
  for (let x = 72; x < 100; x += 7) { R(c, x, 78, 1, 14, '#d8dce0'); } R(c, 72, 78, 29, 1, '#d8dce0'); R(c, 136, 78, 30, 1, '#d8dce0'); for (let x = 136; x < 167; x += 7) R(c, x, 78, 1, 14, '#d8dce0');
}
function salaoRioshy(c, t) {
  salao(c, '#5c6478', '#cbb49a', '#a8907a');
  R(c, 0, 0, 240, 8, '#e8e4dc');
  [[8, 62], [76, 62]].forEach(([x, w]) => { sinal(c, x, 20, w, 38, '#cfe4f0'); R(c, x, 44, w, 14, '#8aa880'); R(c, x + 8, 46, 22, 8, '#a8aeb8'); R(c, x + w / 2, 20, 2, 38, '#6a4428'); });
  sinal(c, 6, 60, 134, 20, '#33252a'); for (let x = 20; x < 140; x += 22) R(c, x, 62, 1, 16, '#4a363c');
  [40, 108].forEach(x => pendente(c, x, 14));
  sinal(c, 150, 16, 62, 30, '#a86a34'); [26, 38].forEach(y => { R(c, 152, y, 58, 2, '#6a4020'); for (let i = 0; i < 9; i++) R(c, 155 + i * 6, y - 8, 3, 8, ['#4a8a6a', '#e8c060', '#c8d8e8', '#a83a30'][i % 4]); });
  sinal(c, 146, 60, 72, 20, '#e8e4dc'); R(c, 143, 56, 78, 6, '#d82a2a');
  copa(c, 228, 34, 12); sinal(c, 222, 80, 13, 10, '#4a3a34');
  mesaSushi(c, 104, 44); barcoSushi(c, 106, 83, t);
}
function fachadaTetsuya(c) {
  R(c, 0, 0, 240, 112, ceuDaCena()); arcoNoCeu(c);
  sinal(c, 0, 24, 22, 60, '#e4e0d8'); for (let y = 30; y < 74; y += 9) R(c, 3, y, 16, 4, '#8a7a6a');
  R(c, 0, 92, 240, 20, '#9a9a9c'); for (let x = 30; x < 220; x += 30) for (let i = 0; i < 14; i++) R(c, x - i, 94 + i, 2, 1, '#f4c830');
  sinal(c, 22, 24, 176, 68, '#b8ac90'); sinal(c, 8, 16, 198, 10, '#33343c'); sinal(c, 196, 34, 34, 7, '#33343c'); sinal(c, 198, 42, 24, 50, '#a89c80');
  sinal(c, 102, 34, 88, 30, '#dce8ea'); for (let x = 113; x < 190; x += 11) R(c, x, 34, 1, 30, '#3a3a44'); R(c, 146, 34, 2, 30, '#3a3a44');
  disc(c, 62, 38, 13, 6, '#b8232c'); for (let i = 0; i < 16; i++) R(c, 60 + i, 40 - (i >> 1), 2, 1, '#e8e8ea'); letreiro(c, 'TETSUYA', 62, 42, '#17171f'); letreiro(c, 'Sushi Bar', 62, 53, '#8a1820');
  R(c, 22, 70, 176, 1, '#8a8068'); sinal(c, 27, 72, 11, 20, '#1c1c24');
  for (let x = 48; x < 192; x += 20) { disc(c, x, 84, 3, 7, '#3f8a48'); R(c, x - 1, 78, 2, 4, '#55a858'); } for (let x = 44; x < 196; x += 6) disc(c, x, 91, 3, 2, '#3f8a48');
  sinal(c, 202, 52, 13, 30, '#8a5a30'); for (let i = 0; i < 5; i++) R(c, 196 - i * 2, 82 + i * 2, 26 + i * 4, 2, '#5a5a62');
  R(c, 232, 56, 3, 36, '#8a6a44'); [[-8, 0], [0, -6], [4, 2]].forEach(([a, b]) => disc(c, 232 + a, 54 + b, 8, 4, '#3f8a48'));
}
function salaoTetsuya(c, t) {
  salao(c, '#4a2c30', '#8a5c3c', '#6a4028');
  for (let i = 0; i < 90; i++) { const x = (i * 97 + i * i * 13) % 236, y = (i * i * 7 + i * 11) % 24; disc(c, x + 2, y + 3, 2, 2, ['#f8c0d0', '#f090b0', '#fff0f4'][i % 3]); }
  for (let x = 20; x < 240; x += 60) R(c, x, 8, 30, 2, '#5a3a24');
  [70, 170].forEach(x => pendente(c, x, 34));
  for (let x = 8; x < 60; x += 16) { sinal(c, x, 46, 12, 24, '#f4ecd8'); R(c, x + 5, 46, 1, 24, '#a8906a'); R(c, x, 57, 12, 1, '#a8906a'); }
  // o doce em andares, com morango em cima
  [[34, 70], [26, 64], [18, 58]].forEach(([w, y]) => { sinal(c, 210 - w / 2, y, w, 4, '#c8804a'); for (let i = 3; i < w - 3; i += 7) disc(c, 210 - w / 2 + i + 1, y - 2, 2, 2, ['#e8303a', '#6a3a20', '#a8d860'][i % 3]); }); disc(c, 210, 52, 4, 4, '#e8303a'); R(c, 208, 74, 4, 8, '#5a3a20');
  mesaSushi(c, 96, 60); barcoSushi(c, 106, 83, t);
}
// a frente é a vista principal (chegada e escolha); o salão aparece enquanto ela faz o que escolheu
const frenteESalao = (fora, dentro, fala) => (c, t) => { (menuUI || (dlg && (dlg.full || dlg.text) === fala) ? fora : dentro)(c, t); };
const FALA_RIOSHY = 'O Rioshy! Olha a porta grande de madeira. Chegou a noite do japonês!';
const FALA_TETSUYA = 'O Tetsuya, na Vila Pinto! Hoje tem comida japonesa em família.';
const miniRioshy = (c, x, y) => {
  sinal(c, x + 6, y + 19, 38, 14, '#8a8580'); for (let i = 0; i < 12; i++) R(c, x + 20 + i, y + 19 - i, 2, i + 1, '#8a8580');
  for (let i = 0; i < 20; i++) R(c, x + 30 + i, y + 6 + Math.round(i * .7), 2, 3, '#f4f2ee'); for (let i = 0; i < 26; i++) R(c, x + 4 + i, y + 21 - Math.round(i * .5), 2, 2, '#f4f2ee');
  sinal(c, x + 22, y + 17, 9, 16, '#8a4a28'); sinal(c, x + 34, y + 22, 7, 6, '#f8d898'); R(c, x + 8, y + 9, 2, 24, '#5a3418'); sinal(c, x + 1, y + 5, 15, 11, '#17171f'); disc(c, x + 8, y + 9, 3, 2, '#f0902c'); R(c, x + 4, y + 12, 9, 1, '#fff8f0');
};
const miniTetsuya = (c, x, y) => {
  sinal(c, x + 3, y + 11, 40, 22, '#b8ac90'); sinal(c, x + 1, y + 7, 44, 4, '#33343c'); sinal(c, x + 22, y + 15, 18, 8, '#dce8ea'); for (let i = 26; i < 40; i += 5) R(c, x + i, y + 15, 1, 8, '#3a3a44');
  disc(c, x + 12, y + 17, 5, 2, '#b8232c'); R(c, x + 7, y + 20, 11, 1, '#17171f'); for (let i = 9; i < 40; i += 6) disc(c, x + i, y + 30, 1, 3, '#3f8a48'); sinal(c, x + 44, y + 22, 3, 11, '#8a5a30');
};
registrarPontos([
  ['rio_pc', 'tur_pocos', 'Rioshy Sushi', 'Rioshy', 'RIOSHY\nSUSHI', '#c8601c', ['MAMALECA', FALA_RIOSHY],
    [['Hot roll quentinho', 'Soprou o hot roll três vezes e comeu só a casquinha crocante.', 'F', 'f'], ['Brincar de hashi', brinca('Os dois palitinhos viraram baqueta. O rodízio ganhou um show.', 'star')], ['Yakisoba', 'Puxou o macarrão comprido, comprido... e ele não acabava.', 'F', 'f']],
    miniRioshy, frenteESalao(fachadaRioshy, salaoRioshy, FALA_RIOSHY), null, true],
  ['tet_vg', 'tur_varginha', 'Tetsuya Sushi', 'Tetsuya', 'TETSUYA\nSUSHI', '#b8232c', ['PAPALECO', FALA_TETSUYA],
    [['Camarão empanado', 'Molhou o camarão no molho, no dedo e no nariz.', 'F', 'f'], ['Barco de sushi', brinca('O barco chegou soltando fumaça, e ela deu tchau para o capitão.', 'star')], ['Sushi doce', 'Achou o morango escondido no sushi doce e comemorou.', 'F', 'f']],
    miniTetsuya, frenteESalao(fachadaTetsuya, salaoTetsuya, FALA_TETSUYA), null, true],
]);
