'use strict';
// ===== Tio Nilson e Tia Fran, com a Milena, a Lara e a Bia (tio do Papaleco) =====
Object.assign(PEOPLE, {
  nilson: { skin: '#d49a72', hair: '#8e8c90', style: 'short', top: '#c89a58', bottom: '#1c2438', shoe: '#eceae4', wave: true, broad: true, nm: 'TIO NILSON', sz: 1.18 },
  fran: { skin: '#d8a078', hair: '#241612', style: 'ondas', top: '#8a9a62', gola: 'camisa', estampa: 'botoes', skirt: true, longo: true, bottom: '#8a9a62', shoe: '#b8864e', cheinha: true, wave: true, nm: 'TIA FRAN', sz: 0.99 },
  milena: { skin: '#d6a07a', hair: '#2a1a14', style: 'long', top: '#5a6a44', estampa: 'listrada', jaqueta: '#f0eee6', ml: true, bottom: '#1c1a22', wide: true, shoe: '#f0f0f0', wave: true, nm: 'MILENA', sz: 0.98 },
  lara: { skin: '#dca880', hair: '#221410', style: 'long', top: '#1e1c24', ml: true, bottom: '#eceef2', grade: '#8a8e9a', shoe: '#24222c', wave: true, nm: 'LARA', sz: 0.88 },
  bia: { skin: '#c89068', hair: '#241612', style: 'curly', top: '#f2e0cc', estampa: 'florzinhas', ml: true, skirt: true, bottom: '#f2e0cc', shoe: '#b0809a', wave: true, nm: 'BIA', sz: 0.76 }
});
Object.assign(ID_DE, { 'TIO NILSON': 'nilson', 'TIA FRAN': 'fran', 'MILENA': 'milena', 'LARA': 'lara', 'BIA': 'bia' });

PREDIOS.nilson = (c, x, y) => { casaBase(c, x, y, '#f4ecd8', '#6a7a44'); florzinhas(c, x + 3, y + 28); placa(c, x - 2, y + 7, 'TIO NILSON\nE TIA FRAN'); };
PLACE_NAMES.nilson = 'Casa do Tio Nilson e da Tia Fran';
CAR_DEST.nilson = [['PAPALECO', 'Vamos na casa do meu tio, o Tio Nilson!'], ['MAMALECA', 'A Tia Fran e as meninas já estão esperando.']];
CAR_VOLTA.nilson = [['MAMALECA', 'Dá tchau para a Milena, a Lara e a Bia.'], ['PAPALECO', 'Visita de tio é assim: a gente nunca sai na primeira despedida.']];
CAR_CHEGADA.nilson = 'Chegamos na casa do Tio Nilson! A Bia veio correndo abrir o portão.';
CENAS.nilson = c => {   // a sala, com quadros na parede
  R(c, 0, 0, 240, 112, '#eee6f4'); R(c, 0, 76, 240, 36, '#c89a6a'); R(c, 0, 76, 240, 3, '#9a7048'); for (let x = 0; x < 240; x += 26) R(c, x, 79, 1, 33, '#b4865a');
  sinal(c, 92, 12, 56, 40, '#bfe4f8'); R(c, 119, 12, 2, 40, '#24243a'); disc(c, 136, 22, 6, 5, '#ffffff'); disc(c, 104, 46, 12, 6, '#7ac860');
  // quadros na parede, parados
  [[8, 12, 'flor'], [44, 24, 'monte'], [176, 22, 'casa'], [208, 10, 'coracao']].forEach(([x, y, tipo]) => {
    sinal(c, x, y, 24, 20, '#fff8e8'); R(c, x + 2, y + 2, 20, 16, tipo === 'flor' ? '#f8e0ea' : '#bfe4f8');
    if (tipo === 'flor') { R(c, x + 11, y + 9, 2, 8, '#4a9a58'); disc(c, x + 12, y + 8, 4, 4, '#e8607a'); disc(c, x + 12, y + 8, 1, 1, '#f8c820'); }
    else if (tipo === 'monte') { for (let i = 0; i < 8; i++) { R(c, x + 9 - i, y + 8 + i, i * 2 + 2, 1, '#4a9a58'); if (i < 6) R(c, x + 16 - i, y + 12 + i, i * 2, 1, '#6ab868'); } disc(c, x + 18, y + 6, 2, 2, '#f8c820'); }
    else if (tipo === 'casa') { R(c, x + 2, y + 15, 20, 3, '#6ab868'); R(c, x + 7, y + 9, 10, 7, '#f8e8b0'); for (let i = 0; i < 5; i++) R(c, x + 11 - i * 1.5, y + 4 + i, 3 + i * 3, 1, '#c8503a'); R(c, x + 11, y + 12, 3, 4, '#8a5a38'); }
    else { disc(c, x + 9, y + 8, 3, 3, '#e0202c'); disc(c, x + 15, y + 8, 3, 3, '#e0202c'); for (let i = 0; i < 7; i++) R(c, x + 6 + i, y + 9 + i, 13 - i * 2, 1, '#e0202c'); }
  });
  disc(c, 120, 101, 74, 9, '#b8a0d8'); disc(c, 120, 101, 58, 6, '#d8c8ee');
};
PLACES.nilson = async function () {
  place.lx = 214; place.actors = [actor('nilson', 22), actor('fran', 54), actor('milena', 100), actor('lara', 136), actor('bia', 170)];
  await say('A casa do Tio Nilson! Entrem, que a família está toda aqui.', { who: 'TIA FRAN' });
  await comQuem([
    { t: 'Tio Nilson', who: 'TIO NILSON', a: [['Pedir a bênção', 'Ela juntou as mãozinhas. "Deus te abençoe!", disse o Tio Nilson.', 'C'], ['Voar alto', 'O tio levantou a Lilívia lá no alto. Quase encostou no teto!', 'A', 'h']] },
    { t: 'Tia Fran', who: 'TIA FRAN', a: [['Colo da tia', 'A Tia Fran deu um colo demorado e um cheirinho no pescoço.', 'C'], ['Lanchinho', 'A Tia Fran amassou uma fruta docinha. Ela pediu mais com o dedinho.', 'B']] },
    { t: 'Milena', who: 'MILENA', a: [['Pentear o cabelo', 'A Milena fez um penteado. Ela ficou se olhando no espelho, toda séria.', 'C'], ['Dançar', 'A Milena rodou com ela no colo até as duas rirem.', 'A', 'h']] },
    { t: 'Lara', who: 'LARA', a: [['Desenhar', 'A Lara desenhou uma borboleta e ela pintou por cima. Ficou lindo.', 'S'], ['Esconde o rosto', '"Cadê? Achou!" A Lara fez vinte vezes e a risada não acabou.', 'A']] },
    { t: 'Bia', who: 'BIA', a: [['Brincar de boneca', 'A Bia emprestou a boneca preferida, com muito cuidado.', 'C'], ['Bolhas de sabão', 'A Bia soprou as bolhas e ela tentou pegar todas.', 'B']] }
  ]);
};
