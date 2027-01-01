'use strict';
// ===== O estádio principal de cada cidade (e os dois ginásios/clubes que a família citou) =====
const refletor = (c, x, y, h) => { R(c, x, y - h, 2, h, '#8a8a94'); R(c, x - 3, y - h - 4, 8, 5, '#d8d8e0'); R(c, x - 2, y - h - 3, 6, 2, '#fff8a8'); };
// miniatura: anel de arquibancada, gramado no meio e refletores
const miniEstadio = (arq, faixa, tampa) => (c, x, y) => {
  refletor(c, x + 3, y + 32, 27); refletor(c, x + 43, y + 32, 27);
  disc(c, x + 24, y + 22, 21, 12, '#5a5a66'); disc(c, x + 24, y + 21, 20, 11, arq); disc(c, x + 24, y + 22, 15, 8, faixa); disc(c, x + 24, y + 22, 12, 6, '#48a858'); R(c, x + 23, y + 16, 2, 12, '#e8f8e8');
  if (tampa) { R(c, x + 6, y + 7, 36, 4, tampa); [9, 23, 37].forEach(a => R(c, x + a, y + 10, 2, 5, tampa)); }
};
// cena: o estádio por dentro, visto da arquibancada de baixo
const cenaEstadio = (arq, faixa, { tampa, aneis = 2, placa } = {}) => (c, t) => {
  fundo(c, '#48a858'); R(c, 0, 0, 240, 22, '#a8d8f8');
  refletor(c, 14, 44, 34); refletor(c, 224, 44, 34);
  const alto = aneis * 12;
  for (let a = 0; a < aneis; a++) {
    const y = 46 - alto + a * 12; R(c, 0, y, 240, 12, arq); R(c, 0, y + 10, 240, 2, faixa);
    for (let x = (a % 2) * 3 + 2; x < 238; x += 7) R(c, x, y + 3 + ((x * 7 + a + (t / 20 | 0)) % 5 === 0 ? -1 : 0), 4, 5, ['#eabf9c', '#f8f8f4', faixa, '#8a5a3a', '#f8c820'][(x * 3 + a) % 5]);
  }
  if (tampa) { R(c, 30, 40 - alto, 180, 6, tampa); for (let x = 36; x < 210; x += 34) R(c, x, 46 - alto, 2, alto, tampa); }
  R(c, 0, 46, 240, 3, '#e4e0d8'); R(c, 0, 49, 240, 63, '#48a858');
  for (let x = 0; x < 240; x += 30) R(c, x, 49, 15, 63, '#52b464');
  R(c, 119, 49, 2, 63, '#e8f8e8'); disc(c, 120, 74, 22, 10, '#e8f8e8'); disc(c, 120, 74, 20, 8, '#52b464'); R(c, 119, 64, 2, 20, '#e8f8e8');
  [6, 218].forEach(x => { R(c, x, 60, 16, 2, '#fff'); R(c, x, 60, 2, 22, '#fff'); R(c, x + 14, 60, 2, 22, '#fff'); });
  if (placa) { const w = Font.width(placa) + 10; sinal(c, 120 - (w >> 1), 50, w, 12, '#fffaf0'); Font.draw(c, placa, 125 - (w >> 1), 52, '#303040'); }
};
// ginásio: quadra de madeira, cesta e rede
const miniGinasio = (cor, teto) => (c, x, y) => { sinal(c, x + 4, y + 16, 40, 17, cor); disc(c, x + 24, y + 16, 20, 9, teto); R(c, x + 4, y + 16, 40, 3, '#e4e0d8'); arcada(c, x + 9, y + 25, 4, 9, 5, 8, '#3a3a52'); };
const cenaGinasio = (parede, detalhe) => (c, t) => {
  salao(c, parede, '#d8a060', '#b87a40');
  R(c, 0, 14, 240, 3, detalhe);
  for (let x = 12; x < 232; x += 8) R(c, x, 20 + ((x * 3 + (t / 20 | 0)) % 4 === 0 ? -1 : 0), 4, 5, ['#eabf9c', '#f8f8f4', '#e8404a', '#f8c820'][x % 4]);
  R(c, 20, 30, 2, 52, '#8a8a94'); sinal(c, 12, 26, 20, 14, '#fff'); R(c, 24, 40, 12, 2, '#e85a2a'); R(c, 120, 58, 2, 30, '#8a8a94'); for (let y = 58; y < 72; y += 3) R(c, 90, y, 62, 1, '#f8f8f4'); disc(c, 180, 82, 7, 7, '#e8802a'); R(c, 173, 81, 14, 1, '#6a3a1a');
};
const DE_ESTADIOS = [
  ['es_aep', 'tur_paraguacu', 'Campo da AEP', 'AEP', 'CAMPO\nDA AEP', '#2a6a3a', ['PAPALECO', 'O campo da Associação Esportiva de Paraguaçu. É aqui que decidem a Copa Marolo!'],
    [['Bater um pênalti', () => jogoPasse()], ['Torcer na grade', passo('Agarrou a grade e torceu para os dois times. Empate perfeito.', 'note')], ['Provar marolo', 'Cheirou o marolo, pensou muito e deu uma lambida corajosa.', 'S']],
    miniEstadio('#c8bca8', '#3a8a4a'), cenaEstadio('#c8bca8', '#3a8a4a', { aneis: 1, placa: 'AEP' })],
  ['es_ronaldao', 'tur_pocos', 'Estádio Ronaldão', 'Ronaldão', 'ESTÁDIO\nRONALDÃO', '#1a7a4a', ['PAPALECO', 'O Ronaldão, na Avenida João Pinheiro: a casa da Caldense, a Veterana!'],
    [['Gritar Caldense', passo('Gritou "DENSE!" porque o começo era comprido demais.', 'note')], ['Chutar pro gol', () => jogoPasse()], ['Contar refletores', 'Um, dois, um, dois. Os refletores não acabam nunca.', 'S']],
    miniEstadio('#f4f4ec', '#1a8a4a'), cenaEstadio('#f4f4ec', '#1a8a4a', { placa: 'RONALDÃO' })],
  ['es_melao', 'tur_varginha', 'Estádio Melão', 'Melão', 'ESTÁDIO\nMELÃO', '#a8761a', ['MAMALECA', 'O Melão! O nome dele é Dilzon Melo, mas todo mundo chama assim.'],
    [['Procurar o melão', () => procurar('CADÊ O MELÃO?', 'heart', 'Não era de comer. Era o estádio inteiro!')], ['Fazer a ola', () => jogoOla()], ['Correr no gramado', passo('Correu até o meio do campo e sentou. Intervalo.', 'star')]],
    miniEstadio('#f0d878', '#c89a2a'), cenaEstadio('#f0d878', '#c89a2a', { placa: 'MELÃO' })],
  ['es_vtc', 'tur_varginha', 'Centro Esportivo, o antigo VTC', 'VTC', 'ANTIGO\nVTC', '#2a6a9a', ['PAPALECO', 'O antigo VTC, Varginha Tênis Clube. Tem quadras, ginásios e piscinas!'],
    [['Bater na peteca', passo('A peteca caiu na cabeça dela. Ponto da peteca.', 'star')], ['Jogar uma bola', () => jogoPasse()], ['Olhar a piscina', 'Pôs o dedinho na água e disse "gelada!" com o corpo todo.', 'S']],
    miniGinasio('#e8e0d0', '#2a6a9a'), cenaGinasio('#d8ecf8', '#2a6a9a')],
  ['es_lanchao', 'tur_franca', 'Estádio Lanchão', 'Lanchão', 'ESTÁDIO\nLANCHÃO', '#1a7a3a', ['PAPALECO', 'O Lanchão, o estádio da Francana, verde e branco.'],
    [['Pedir um lanche', 'Ouviu "Lanchão" e ficou esperando o lanche grande.', 'S'], ['Torcer pela Francana', passo('Bateu palma fora de hora e o estádio inteiro foi atrás.', 'note')], ['Bater bola', () => jogoPasse()]],
    miniEstadio('#e4e8e0', '#1a7a3a'), cenaEstadio('#e4e8e0', '#1a7a3a', { aneis: 2, placa: 'LANCHÃO' })],
  ['es_morumbi', 'tur_sp', 'Estádio do Morumbi', 'Morumbi', 'ESTÁDIO DO\nMORUMBI', '#b82a2a', ['PAPALECO', 'O Morumbi, do São Paulo! Redondo, enorme, com a arquibancada vermelha.'],
    [['Olhar o tamanho', 'Girou para ver tudo e o estádio girou junto.', 'S'], ['Fazer a ola gigante', () => jogoOla()], ['Gritar tricolor', passo('Gritou "colôr!" e o eco respondeu "lor, lor".', 'note')]],
    miniEstadio('#d8d0c8', '#c8303a', null), cenaEstadio('#c8303a', '#f8f8f4', { aneis: 3, placa: 'MORUMBI' })],
  ['es_terezabreda', 'laranjais', 'Estádio Tereza Breda', 'Tereza Breda', 'ESTÁDIO\nTEREZA BREDA', '#2a5a9a', ['MAMALECA', 'O Estádio Maria Tereza Breda, o TB, casa do Olímpia desde 1949.'],
    [['Chamar o Galo', passo('Fez "có-có-ri-có" para chamar o time. Ninguém resistiu.', 'note')], ['Chutar de longe', () => jogoPasse()], ['Sentar na arquibancada', 'Sentou num degrau, depois no outro, testando o melhor.', 'S']],
    miniEstadio('#c8d4e8', '#2a5a9a', '#8a8a94'), cenaEstadio('#c8d4e8', '#2a5a9a', { tampa: '#8a8a94', placa: 'T.B.' })],
  ['es_sabia', 'tur_uber', 'Estádio Parque do Sabiá', 'Estádio Sabiá', 'ESTÁDIO\nDO SABIÁ', '#2a5a7a', ['PAPALECO', 'O estádio do Parque do Sabiá cabe mais de cinquenta mil pessoas!'],
    [['Contar as cadeiras', 'Contou até três e declarou: todas.', 'S'], ['Imitar o sabiá', passo('Assobiou sem assobio. O sabiá entendeu.', 'note')], ['Fazer a ola enorme', () => jogoOla()]],
    miniEstadio('#d0d8e0', '#3a6aa8'), cenaEstadio('#d0d8e0', '#3a6aa8', { aneis: 3, placa: 'PARQUE DO SABIÁ' })],
  ['es_sabiazinho', 'tur_uber', 'Ginásio Sabiazinho', 'Sabiazinho', 'GINÁSIO\nSABIAZINHO', '#a85a1a', ['MAMALECA', 'O Sabiazinho, o ginásio ao lado do estádio. Vôlei, futsal e muito barulho!'],
    [['Sacar no vôlei', passo('Sacou o balão, e o balão voltou na testa.', 'star')], ['Bater palma', 'Bateu palma tão forte que assustou a própria mão.', 'S'], ['Quicar a bola', () => jogoPasse()]],
    miniGinasio('#f0e0c8', '#c8702a'), cenaGinasio('#f8e8d0', '#a85a1a')],
];
registrarPontos(DE_ESTADIOS);
