'use strict';
// ===== Poços da família: a Pizza na Roça (perto do Rioshy), o Urban 300 da Vital (onde o Silas trabalha)
// e o Argentina Mall, na rua Argentina (o escritório da Madrinha Naná). Frentes desenhadas a partir de fotos.
const pedra = (c, x, y, w, h, base, junta) => { sinal(c, x, y, w, h, base); for (let j = 0; j < h; j += 7) { R(c, x, y + j, w, 1, junta); for (let i = (j % 14 ? 5 : 0); i < w; i += 11) R(c, x + i, y + j, 1, Math.min(7, h - j), junta); } };
const portaFerro = (c, x) => { sinal(c, x, 46, 30, 46, '#17201c'); R(c, x + 4, 51, 9, 38, '#2e5a46'); R(c, x + 17, 51, 9, 38, '#2e5a46'); for (let j = 0; j < 4; j++) { disc(c, x + 8, 56 + j * 10, 4, 3, '#0c100e'); disc(c, x + 8, 56 + j * 10, 2, 1, '#3f7a5c'); disc(c, x + 21, 56 + j * 10, 4, 3, '#0c100e'); disc(c, x + 21, 56 + j * 10, 2, 1, '#3f7a5c'); } R(c, x + 14, 46, 2, 46, '#000'); };
function frenteRoca(c) {
  R(c, 0, 0, 240, 112, ceuDaCena()); arcoNoCeu(c);
  sinal(c, 196, 6, 44, 86, '#d8c4b0'); for (let y = 10; y < 80; y += 10) for (let x = 201; x < 234; x += 11) R(c, x, y, 7, 6, '#6a7890');
  R(c, 0, 92, 240, 20, '#a89c90'); R(c, 0, 92, 240, 2, '#7a7068');
  pedra(c, 40, 18, 162, 74, '#cdb49c', '#a88c74');
  sinal(c, 40, 14, 162, 5, '#8a5a3a');
  sinal(c, 82, 23, 92, 16, '#3a2418'); letreiro(c, 'PIZZA NA ROÇA', 127, 26, '#fff4e0');
  portaFerro(c, 108); portaFerro(c, 152);
  sinal(c, 56, 50, 34, 42, '#8a5a30'); for (let x = 60; x < 88; x += 7) R(c, x, 52, 1, 38, '#5a3418');
  for (let i = 0; i < 74; i++) R(c, 20 + i, 46 - (i >> 3), 1, 5, i % 12 ? '#bcd8e0' : '#24243a'); R(c, 22, 50, 2, 42, '#24243a'); R(c, 20, 50, 76, 1, '#24243a');
  [[100, 88], [188, 86], [30, 88]].forEach(([x, y]) => { sinal(c, x, y, 8, 6, '#a8542c'); disc(c, x + 4, y - 4, 6, 6, '#3f8a48'); });
}
function frenteUrban(c) {
  R(c, 0, 0, 240, 112, ceuDaCena()); arcoNoCeu(c);
  // as torres: tijolo e cinza
  [[14, 2, 46, '#9a4a38'], [62, 12, 40, '#8a8c96'], [142, 0, 44, '#9a4a38'], [188, 8, 42, '#8a8c96']].forEach(([x, y, w, cor]) => { sinal(c, x, y, w, 72 - y, cor); for (let j = y + 4; j < 66; j += 7) for (let i = x + 4; i < x + w - 5; i += 9) { R(c, i, j, 6, 4, '#2e3850'); R(c, i, j + 4, 6, 1, '#d8dce4'); } });
  sinal(c, 146, 4, 36, 13, '#1c2438'); letreiro(c, 'VITAL', 164, 7, '#fff8f0');
  R(c, 0, 92, 240, 20, '#b8b4ac'); R(c, 0, 92, 240, 2, '#84807a');
  pedra(c, 4, 54, 82, 38, '#a4503a', '#c87a60'); letreiro(c, 'URBAN 300', 45, 62, '#f4f2ee'); letreiro(c, 'VITAL', 45, 74, '#f4f2ee');
  pedra(c, 166, 54, 70, 38, '#a4503a', '#c87a60');
  sinal(c, 84, 44, 84, 8, '#eceae4'); [90, 112, 140, 158].forEach(x => sinal(c, x, 52, 7, 34, '#f4f2ee'));
  for (let i = 0; i < 8; i++) { R(c, 100 - i * 3, 70 + i * 3, 52 + i * 6, 3, i % 2 ? '#c8c4bc' : '#dedad2'); }
  R(c, 98, 68, 2, 24, '#24243a'); R(c, 153, 68, 2, 24, '#24243a');
  [[188, 90], [214, 90], [66, 90]].forEach(([x, y]) => { disc(c, x, y, 8, 5, '#3f8a48'); disc(c, x - 3, y - 3, 4, 3, '#55a858'); });
}
function frenteMall(c) {
  R(c, 0, 0, 240, 112, ceuDaCena()); arcoNoCeu(c);
  sinal(c, 6, 4, 30, 80, '#e4e2dc'); sinal(c, 38, 18, 22, 66, '#d4d2cc'); for (let y = 10; y < 70; y += 9) { [11, 22].forEach(x => R(c, x, y, 7, 4, '#5a6474')); R(c, 45, y + 12, 8, 4, '#5a6474'); }
  R(c, 0, 92, 240, 20, '#aaa8a2'); R(c, 0, 92, 240, 2, '#78766e');
  // o prédio preto de dois andares, com a treliça de aço
  sinal(c, 62, 22, 132, 70, '#2a2a30');
  sinal(c, 68, 30, 122, 22, '#c8d4d8'); sinal(c, 68, 64, 58, 28, '#3a342c'); sinal(c, 100, 64, 20, 28, '#a8784a'); sinal(c, 70, 64, 10, 28, '#2e5a46'); sinal(c, 128, 64, 28, 28, '#1a1a20'); for (let x = 131; x < 156; x += 4) R(c, x, 66, 1, 26, '#8a8a90');
  // treliça: losangos na vidraça da direita e no pilar de baixo
  const linha = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) R(c, Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 2, 2, '#3c3c46'); };
  for (let x = 130; x < 182; x += 18) { linha(x, 30, x + 20, 51); linha(x + 20, 30, x, 51); }
  linha(126, 29, 188, 29); linha(158, 64, 188, 90); linha(188, 64, 158, 90); linha(158, 64, 158, 90);
  for (let i = 0; i < 30; i++) R(c, 62 + i * 2, 22 - (i > 12 ? 6 : i >> 1), 2, 8, '#17171c'); R(c, 88, 16, 106, 8, '#17171c');
  sinal(c, 62, 52, 132, 12, '#17171c'); letreiro(c, 'Argentina Mall', 112, 54, '#fff8f0');
  pedra(c, 194, 14, 36, 78, '#8a7260', '#a89282'); R(c, 214, 20, 8, 6, '#2a6ab8'); R(c, 208, 27, 8, 6, '#3a8ad0'); sinal(c, 196, 38, 32, 13, '#17171c'); letreiro(c, 'VITAL', 212, 41, '#fff8f0');
  sinal(c, 10, 66, 40, 26, '#e8e6e0'); sinal(c, 18, 70, 18, 22, '#9a9ca4'); for (let x = 20; x < 36; x += 4) R(c, x, 70, 1, 22, '#5a5c66'); sinal(c, 16, 56, 22, 11, '#fff8f0'); letreiro(c, '455', 27, 58, '#24243a');
  R(c, 56, 50, 3, 42, '#8a6a44'); [[-9, 0], [0, -7], [8, 1]].forEach(([a, b]) => disc(c, 57 + a, 48 + b, 8, 4, '#3f8a48'));
}
const miniRoca = (c, x, y) => { sinal(c, x + 4, y + 9, 40, 24, '#cdb49c'); sinal(c, x + 4, y + 7, 40, 3, '#8a5a3a'); R(c, x + 9, y + 13, 30, 2, '#fff4e0'); [20, 32].forEach(i => sinal(c, x + i, y + 19, 9, 14, '#1c3a2c')); sinal(c, x + 8, y + 22, 8, 11, '#8a5a30'); };
const miniUrban = (c, x, y) => { sinal(c, x + 6, y + 2, 11, 24, '#9a4a38'); sinal(c, x + 19, y + 6, 10, 20, '#8a8c96'); sinal(c, x + 31, y, 11, 26, '#9a4a38'); for (let j = y + 5; j < y + 24; j += 5) [9, 22, 34].forEach(i => R(c, x + i, j, 5, 2, '#2e3850')); sinal(c, x + 3, y + 24, 42, 9, '#a4503a'); [17, 22, 27].forEach(i => R(c, x + i, y + 24, 2, 9, '#f4f2ee')); };
const miniMall = (c, x, y) => { sinal(c, x + 2, y + 9, 34, 24, '#2a2a30'); sinal(c, x + 5, y + 13, 28, 7, '#c8d4d8'); for (let i = 0; i < 8; i++) { R(c, x + 20 + i, y + 12 + i, 2, 1, '#54545c'); R(c, x + 32 - i, y + 12 + i, 2, 1, '#54545c'); } R(c, x + 6, y + 22, 20, 1, '#fff8f0'); sinal(c, x + 7, y + 25, 22, 8, '#a8784a'); sinal(c, x + 36, y + 6, 10, 27, '#8a7260'); R(c, x + 39, y + 10, 4, 4, '#2a6ab8'); };
const FALA_ROCA = 'A Pizza na Roça! Olha a porta de ferro trabalhado. Cheirinho de forno!';
const FALA_URBAN = 'O Urban 300, da Vital. É aqui que o Tio Silas trabalha, filha!';
const FALA_MALL = 'O Argentina Mall, na rua Argentina. Aqui a Madrinha Naná trabalha!';
const ACOES_URBAN = [['Campanha da Vital', brinca('A Lilívia virou garota-propaganda por um minuto. Sorriso aprovado!', 'star')], ['Subir a escadaria', 'Subiu degrau por degrau, contando: um, dois, quatro, dez.', 'A', 'h'], ['No ombro do Silas', 'No ombro do Tio Silas, olhou o último andar da torre.', 'A', 'h']];
const ACOES_MALL = [['Colo da Dinda', 'A Madrinha parou o trabalho para um abraço bem demorado.', 'R'], ['Ver a planta', 'A Dinda mostrou a planta de um apartamento e ela escolheu o quarto.', 'S'], ['Sorvete na galeria', 'Tomou sorvete no térreo e ficou com bigode branco.', 'F', 'f']];
registrarPontos([
  ['roca_pc', 'tur_pocos', 'Pizza na Roça', 'Pizza', 'PIZZA\nNA ROÇA', '#8a5a3a', ['MAMALECA', FALA_ROCA],
    [['Fatia de queijo', 'Puxou o queijo até a outra ponta da mesa e não soltou.', 'F', 'f'], ['Abrir a massa', brinca('Saiu de farinha até na sobrancelha. Pizzaiola formada!', 'star')], ['Borda quentinha', 'Comeu a borda toda e devolveu o recheio. Gosto é gosto.', 'F', 'f']],
    miniRoca, frenteRoca, null, true],
  ['vital_urban', 'tur_pocos', 'Vital, no Urban 300', 'Vital', 'VITAL\nURBAN 300', '#9a4a38', ['PAPALECO', FALA_URBAN],
    ACOES_URBAN,
    miniUrban, frenteUrban, null, false],
  ['vital_mall', 'tur_pocos', 'Vital, na rua Argentina', 'Naná', 'VITAL\nR. ARGENTINA', '#2a2a30', ['MAMALECA', FALA_MALL],
    ACOES_MALL,
    miniMall, frenteMall, null, false],
]);
// em cada escritório, quem trabalha lá
[['vital_urban', 'silas', FALA_URBAN, 'PAPALECO'], ['vital_mall', 'nana', FALA_MALL, 'MAMALECA']].forEach(([id, quem, fala, who]) => {
  const d = [id === 'vital_urban' ? 'Vital' : 'Naná', PLACE_NAMES[id]], acoes = id === 'vital_urban' ? ACOES_URBAN : ACOES_MALL;
  PLACES[id] = async function () {
    place.lx = 196; place.actors = [actor('papaleco', 22), actor('mamaleca', 58), actor(quem, 112)]; marcar('v_tur_pocos');
    await say(fala, { who }); await noPonto({ curto: d[0], nome: d[1], acoes }); place.lx = 190;
  };
});
