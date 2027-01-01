'use strict';
// ===== Pinheirinho, o bairro longe do centro: a igreja de São Francisco de Assis e a quadra de futebol de salão =====
[['saofrancisco', 'Igreja de São Francisco', 'SÃO FRANCISCO', 'SÃO\nFRANCISCO', '#6a4630', 'A igreja de São Francisco, no Pinheirinho. Faz silêncio, filha, e escuta o sino.',
  [['Acender uma velinha', 'A Mamaleca segurou a mãozinha e as duas fizeram um pedido baixinho.', 'R'], ['Escutar o sino', 'Blém, blém! Ela procurou o sino olhando para o teto.', 'S'], ['Olhar os passarinhos', 'São Francisco gostava deles. Ela deu tchau para um por um.', 'B']]],
 ['futsal', 'Quadra do Pinheirinho', 'QUADRA', 'QUADRA', '#2a6ab8', 'Futebol de salão no Pinheirinho! Vem torcer, filha!',
  [['Chutar a bola', 'A bola rolou um palmo. A arquibancada foi à loucura: gooool!', 'S'], ['Torcer', 'Bateu palminha na hora errada e na hora certa também.', 'R'], ['Correr na quadra', 'Deu uma voltinha no círculo do meio, de mão com o Papaleco.', 'B']]]
].forEach(([id, nome, curto, placaNome, cor, fala, acoes]) => {
  const igreja = id === 'saofrancisco';
  PREDIOS[id] = (c, x, y) => {
    if (igreja) {   // clara com detalhes marrons, uma torre ao lado, rosácea e cruz
      sinal(c, x + 4, y + 8, 30, 24, '#f2e2c0'); for (let i = 0; i < 9; i++) R(c, x + 6 + i * 1.5, y + 7 - i, 26 - i * 3, 1, '#8a5a38'); sinal(c, x + 34, y - 6, 11, 38, '#f2e2c0'); sinal(c, x + 33, y - 11, 13, 6, '#6a4630'); R(c, x + 39, y - 18, 2, 7, '#6a4630'); R(c, x + 37, y - 16, 6, 2, '#6a4630'); R(c, x + 37, y, 5, 7, '#6a4630');
      disc(c, x + 19, y + 13, 4, 4, '#6a4630'); disc(c, x + 19, y + 13, 2, 2, '#bfe4f8'); R(c, x + 14, y + 21, 11, 11, '#6a4630'); R(c, x + 19, y + 22, 1, 10, '#24243a'); R(c, x + 7, y + 20, 4, 7, '#a8784a'); R(c, x + 28, y + 20, 4, 7, '#a8784a');
    } else {   // a quadra: piso, linhas, os dois gols e o alambrado
      sinal(c, x - 2, y + 6, 52, 26, '#c8783c'); R(c, x + 1, y + 9, 46, 20, '#2a6ab8'); R(c, x + 23, y + 9, 1, 20, '#ffffff'); disc(c, x + 24, y + 19, 5, 5, '#ffffff'); disc(c, x + 24, y + 19, 4, 4, '#2a6ab8'); R(c, x + 23, y + 15, 1, 9, '#ffffff');
      [x + 1, x + 42].forEach(g => { R(c, g, y + 14, 5, 1, '#ffffff'); R(c, g, y + 24, 5, 1, '#ffffff'); R(c, g === x + 1 ? g + 4 : g, y + 14, 1, 11, '#ffffff'); }); for (let i = 0; i <= 48; i += 8) R(c, x - 1 + i, y, 1, 7, '#8a8a94'); R(c, x - 2, y, 52, 1, '#8a8a94'); disc(c, x + 30, y + 24, 2, 2, '#ffffff');
    }
    placa(c, x, y + (igreja ? 7 : 5), placaNome);
  };
  NOMES_CURTOS[id] = curto;
  PLACE_NAMES[id] = nome + ' (Pinheirinho)';
  CAR_DEST[id] = [['PAPALECO', 'O Pinheirinho é longe do centro. Vamos de carro!'], ['MAMALECA', 'Cinto na cadeirinha, filha.']];
  CAR_VOLTA[id] = [['PAPALECO', 'Voltando para casa. Alguém aqui vai cochilar.'], ['MAMALECA', 'Passeio bom, né, filha?']];
  CAR_CHEGADA[id] = 'Chegamos no Pinheirinho!';
  CENAS[id] = (c, t) => {
    R(c, 0, 0, 240, 112, ceuDaCena()); arcoNoCeu(c); R(c, 0, 92, 240, 20, '#b8b4ac');
    if (igreja) {
      sinal(c, 52, 34, 112, 58, '#f2e2c0'); for (let i = 0; i < 20; i++) R(c, 54 + i * 2.7, 33 - i, 108 - i * 5.4, 1, '#8a5a38'); sinal(c, 166, 14, 32, 78, '#f2e2c0'); sinal(c, 163, 6, 38, 10, '#6a4630'); R(c, 180, -2, 4, 10, '#6a4630'); R(c, 175, 1, 14, 3, '#6a4630'); sinal(c, 174, 24, 16, 20, '#6a4630'); disc(c, 182, 36, 5, 6, '#d8a030');
      disc(c, 108, 48, 11, 11, '#6a4630'); disc(c, 108, 48, 8, 8, '#bfe4f8'); R(c, 107, 40, 2, 16, '#6a4630'); R(c, 100, 47, 16, 2, '#6a4630'); sinal(c, 94, 66, 28, 26, '#6a4630'); R(c, 107, 68, 2, 24, '#24243a'); [64, 138].forEach(x => { sinal(c, x, 56, 14, 24, '#a8784a'); disc(c, x + 7, 56, 7, 5, '#a8784a'); });
    } else {
      sinal(c, 20, 22, 200, 52, '#5a6a80'); for (let x = 26; x < 216; x += 12) R(c, x, 24, 1, 48, '#8a9ab0'); R(c, 0, 74, 240, 38, '#c8783c'); R(c, 10, 78, 220, 30, '#2a6ab8'); R(c, 119, 78, 2, 30, '#ffffff'); disc(c, 120, 93, 16, 10, '#ffffff'); disc(c, 120, 93, 13, 8, '#2a6ab8'); R(c, 119, 83, 2, 20, '#ffffff');
      [12, 196].forEach(x => { sinal(c, x, 52, 32, 26, '#e8ecf4'); for (let i = 4; i < 30; i += 6) R(c, x + i, 54, 1, 22, '#9aa2b2'); for (let j = 58; j < 76; j += 6) R(c, x + 2, j, 28, 1, '#9aa2b2'); });
      disc(c, 150, 88 - Math.round(Math.abs(Math.sin(t / 12)) * 10), 5, 5, '#ffffff'); disc(c, 150, 88 - Math.round(Math.abs(Math.sin(t / 12)) * 10), 2, 2, '#24243a');
    }
    faixaNome(c, nome.toUpperCase(), cor);
  };
  PLACES[id] = async function () {
    place.lx = 196; place.actors = [actor('papaleco', 30), actor('mamaleca', 84)];
    await say(fala, { who: igreja ? 'MAMALECA' : 'PAPALECO' }); await noPonto({ curto: curto.charAt(0) + curto.slice(1).toLowerCase(), nome: PLACE_NAMES[id], acoes }); place.lx = 190;
  };
});
