'use strict';
// ===== A praça de cada cidade e de cada bairro: uma diferente da outra, e dá para parar e brincar =====
// [pedaço, nome, curto, placa, cores do piso, cor, fala, o que fazer, desenho do meio (48 por 33)]
const AS_PRACAS = [
  ['PARAGUAÇU', 'Praça do Coreto', 'Coreto', 'PRAÇA DO\nCORETO', ['#e8dcc0', '#dccdac'], '#b8503a', ['MAMALECA', 'Coreto bom é coreto com criança correndo em volta.'],
    [['Subir no coreto', brinca('Subiu os degraus contando: um, dois, seis! Chegou lá em cima rainha.', 'star')], ['Ouvir a bandinha', brinca('A bandinha ensaiava e ela regeu com um graveto.', 'note')], ['Pipoca doce', 'Uma pipoca para ela, três para os pombos.', 'F', 'f']],
    (c, x, y) => { R(c, x + 5, y + 26, 38, 7, '#24243a'); R(c, x + 6, y + 27, 36, 5, '#e8e0d0'); [8, 19, 28, 38].forEach(a => R(c, x + a, y + 9, 2, 18, '#ffffff')); R(c, x + 7, y + 21, 34, 1, '#ffffff'); for (let i = 0; i < 11; i++) R(c, x + 24 - i * 2, y - 2 + i, i * 4 + 1, 1, i % 3 === 2 ? '#8a3424' : '#c8503a'); R(c, x + 23, y - 6, 2, 5, '#f8d040'); R(c, x + 20, y + 32, 8, 2, '#c8c0b0'); }],
  ['POÇOS DE CALDAS', 'Praça das Hortênsias', 'Hortênsias', 'PRAÇA DAS\nHORTÊNSIAS', ['#e4dce8', '#d4c8dc'], '#6a5ab8', ['MAMALECA', 'Olha quanta hortênsia, filha! Azul, lilás e cor-de-rosa.'],
    [['Cheirar as flores', 'Cheirou uma por uma e espirrou na última. Flor aprovada.', 'S'], ['Molhar a mão na fonte', brinca('Água de Poços! Molhou a mão, o nariz e o papai.')], ['Procurar joaninha', () => procurar('CADÊ A JOANINHA?', 'heart', 'A joaninha estava ali!')]],
    (c, x, y) => { disc(c, x + 24, y + 28, 23, 6, '#5a9a58'); for (let i = 0; i < 9; i++) { const a = x + 4 + i * 5, b = y + 26 + (i % 2) * 4; disc(c, a, b, 4, 3, ['#7a8af0', '#b07ae0', '#f090c0'][i % 3]); R(c, a - 1, b - 1, 1, 1, '#ffffff'); } R(c, x + 22, y + 8, 5, 16, '#d8d4cc'); disc(c, x + 24, y + 17, 11, 3, '#a8a8b0'); disc(c, x + 24, y + 16, 9, 2, '#58c8e8'); disc(c, x + 24, y + 8, 6, 2, '#a8a8b0'); R(c, x + 24, y + 1, 1, 6, '#c8f0ff'); [-4, 4].forEach(a => R(c, x + 24 + a, y + 4, 1, 9, '#c8f0ff')); }],
  ['POUSO ALEGRE', 'Praça dos Brinquedos', 'Brinquedos', 'PRAÇA DOS\nBRINQUEDOS', ['#f4e4b8', '#ecd8a0'], '#e8702a', ['PAPALECO', 'Balanço, escorregador e areia. Ninguém sai limpo daqui.'],
    [['Balanço', brinca('Foi tão alto que os pés encostaram na nuvem. Ela garantiu.', 'star')], ['Castelo de areia', 'O castelo tinha três torres e um papai sentado em cima.', 'B'], ['Escorregar', brinca('Desceu, deu a volta correndo e desceu de novo. Dez vezes.')]],
    (c, x, y) => { disc(c, x + 24, y + 30, 23, 4, '#e8c880'); [[2, 20], [22, 20]].forEach(([a]) => { R(c, x + a, y + 6, 2, 25, '#4a86d0'); }); R(c, x + 2, y + 5, 22, 2, '#4a86d0'); [7, 15].forEach((a, i) => { R(c, x + a, y + 7, 1, 14 - i * 2, '#8a8a94'); R(c, x + a + 4, y + 7, 1, 14 - i * 2, '#8a8a94'); R(c, x + a - 1, y + 21 - i * 2, 7, 2, '#e8404a'); }); R(c, x + 29, y + 6, 2, 25, '#f8c030'); R(c, x + 34, y + 6, 2, 12, '#f8c030'); for (let j = 9; j < 30; j += 5) R(c, x + 29, y + j, 7, 1, '#f8c030'); for (let i = 0; i < 20; i++) R(c, x + 35 + (i >> 1), y + 10 + i, 4, 2, '#e8404a'); }],
  ['FRANCA', 'Praça da Cesta', 'Cesta', 'PRAÇA\nDA CESTA', ['#d8a070', '#cc9462'], '#c85a20', ['PAPALECO', 'Em Franca, até a praça tem cesta de basquete!'],
    [['Arremessar', () => quadraDeBasquete()], ['Driblar o papai', brinca('Passou por baixo das pernas do papai com a bola no colo. Golaço de basquete!', 'star')], ['Torcer', 'Gritou "defesa!" para um pombo. O pombo defendeu.', 'B']],
    (c, x, y) => { R(c, x + 1, y + 24, 46, 9, '#c8703a'); R(c, x + 1, y + 24, 46, 1, '#ffffff'); disc(c, x + 24, y + 29, 9, 3, '#ffffff'); disc(c, x + 24, y + 29, 8, 2, '#c8703a'); [[5, 1], [41, -1]].forEach(([a, d]) => { R(c, x + a, y + 4, 2, 24, '#4a5060'); R(c, x + a - 4, y, 10, 9, '#24243a'); R(c, x + a - 3, y + 1, 8, 7, '#f4f4f8'); R(c, x + a + (d > 0 ? 3 : -6), y + 8, 6, 1, '#e8502a'); R(c, x + a + (d > 0 ? 4 : -5), y + 9, 4, 4, '#e8e8f0'); }); disc(c, x + 24, y + 16, 4, 4, '#24243a'); disc(c, x + 24, y + 16, 3, 3, '#e8702a'); R(c, x + 21, y + 16, 7, 1, '#8a3a10'); }],
  ['SÃO PAULO', 'Praça da Escultura', 'Escultura', 'PRAÇA DA\nESCULTURA', ['#d0ccc8', '#c0bcb8'], '#d8302c', ['MAMALECA', 'Arte no meio da rua, filha. O que será que é?'],
    [['Adivinhar a arte', 'O papai viu um peixe. A mamãe viu um abraço. Ela viu um escorregador.', 'S'], ['Passar por dentro', brinca('Passou pelo buraco da escultura e saiu obra de arte.', 'star')], ['Desenhar no chão', 'Giz na mão, fez uma avenida inteira só para ela passar.', 'B']],
    (c, x, y) => { R(c, x + 6, y + 27, 36, 6, '#8a8a94'); R(c, x + 6, y + 27, 36, 1, '#c8c8d0'); disc(c, x + 24, y + 14, 15, 14, '#24243a'); disc(c, x + 24, y + 14, 14, 13, '#e8302c'); disc(c, x + 27, y + 15, 8, 8, '#24243a'); disc(c, x + 27, y + 15, 7, 7, '#b4b0ac'); R(c, x + 34, y + 2, 4, 25, '#f8c030'); R(c, x + 8, y + 6, 3, 21, '#2a6ab8'); }],
  ['OLÍMPIA', 'Praça do Carrossel', 'Carrossel', 'PRAÇA DO\nCARROSSEL', ['#fce4c0', '#f4d4a8'], '#e8407a', ['MAMALECA', 'Um carrossel! Escolhe o cavalinho, filha.'],
    [['Andar no carrossel', brinca('Deu oi para a mamãe a cada volta, como se fosse a primeira.', 'note')], ['Escolher o cavalinho', 'Escolheu o cor-de-rosa e deu a ele o nome de Cavalo.', 'B'], ['Algodão-doce', 'O algodão-doce sumiu. O bigode ficou.', 'F', 'f']],
    (c, x, y) => { disc(c, x + 24, y + 30, 21, 4, '#24243a'); disc(c, x + 24, y + 29, 20, 3, '#f8d8a0'); R(c, x + 22, y + 6, 4, 23, '#f8c030'); [8, 16, 31, 39].forEach((a, i) => { R(c, x + a, y + 8, 1, 21, '#c8921c'); const b = y + 17 + (i % 2) * 4; R(c, x + a - 4, b, 8, 4, ['#f8a0c0', '#ffffff', '#a8d0f8', '#f8e0a0'][i]); R(c, x + a + 2, b - 4, 3, 5, ['#f8a0c0', '#ffffff', '#a8d0f8', '#f8e0a0'][i]); R(c, x + a - 3, b + 4, 1, 3, '#8a5a34'); R(c, x + a + 2, b + 4, 1, 3, '#8a5a34'); }); for (let i = 0; i < 10; i++) { const w = 6 + i * 4; for (let j = 0; j < w; j += 6) R(c, x + 24 - (w >> 1) + j, y - 3 + i, Math.min(6, w - j), 1, (j / 6 | 0) % 2 ? '#ffffff' : '#e8407a'); } R(c, x + 23, y - 7, 2, 4, '#f8d040'); }],
  ['UBERLÂNDIA', 'Praça do Ipê Gigante', 'Ipê', 'PRAÇA DO\nIPÊ GIGANTE', ['#e8d4b0', '#dcc49c'], '#c8921c', ['PAPALECO', 'Olha o tamanho desse ipê! Parece que choveu amarelo.'],
    [['Chuva de flores', brinca('Ventou, e choveu flor amarela na cabeça dela.', 'star')], ['Juntar flores', 'Juntou um montinho, jogou para o alto e juntou tudo de novo.', 'B'], ['Abraçar a árvore', 'Precisou dos três para dar a volta no tronco.', 'C']],
    (c, x, y) => { disc(c, x + 24, y + 30, 22, 4, '#f0c838'); R(c, x + 20, y + 12, 8, 19, '#7a4a30'); R(c, x + 20, y + 12, 3, 19, '#9a6a44'); [[9, 6, 11], [39, 6, 11], [24, -3, 14], [16, 9, 9], [33, 9, 9]].forEach(([a, b, r]) => { disc(c, x + a, y + b, r + 1, r - 2, '#8a6a18'); disc(c, x + a, y + b, r, r - 3, '#f0c030'); disc(c, x + a - 2, y + b - 2, r - 4, r - 6, '#ffe068'); }); for (let i = 0; i < 8; i++) R(c, x + 4 + i * 5, y + 28 + (i * 3) % 5, 2, 1, '#fff0a0'); }],
  ['VARGINHA', 'Praça das Estrelas', 'Estrelas', 'PRAÇA DAS\nESTRELAS', ['#8a90b8', '#7c82aa'], '#24386a', ['PAPALECO', 'Uma luneta apontada para o céu. Em Varginha, faz sentido.'],
    [['Olhar na luneta', brinca('Ela olhou pelo lado errado e viu o papai lá longe, pequenininho.', 'star')], ['Pular nas estrelas', 'Pulou de estrela em estrela sem pisar no espaço.', 'B'], ['Chamar o ET', 'Chamou bem alto. Um cachorro latiu. Quase!', 'S']],
    (c, x, y) => { disc(c, x + 24, y + 29, 22, 5, '#24386a'); [[8, 28], [17, 31], [33, 31], [41, 28]].forEach(([a, b]) => { R(c, x + a - 2, y + b, 5, 1, '#f8e040'); R(c, x + a, y + b - 2, 1, 5, '#f8e040'); }); [[-7, 0], [0, 0], [7, 0]].forEach(([a]) => { for (let i = 0; i < 14; i++) R(c, x + 22 + Math.round(a * i / 14), y + 15 + i, 2, 1, '#8a5a34'); }); for (let i = 0; i < 22; i++) R(c, x + 12 + i, y + 16 - (i * .7 | 0), 3, i > 14 ? 9 : 6, i > 19 ? '#8ad8f8' : i > 14 ? '#f8c030' : '#e8404a'); }],
  ['LIBERDADE', 'Praça das Carpas', 'Carpas', 'PRAÇA DAS\nCARPAS', ['#d8d0c0', '#c8c0b0'], '#b8302c', ['MAMALECA', 'Carpa é peixe de estimação da praça, filha.'],
    [['Dar comida às carpas', brinca('As carpas abriram a boca e ela abriu também. Conversa de peixe.')], ['Atravessar a ponte', 'Atravessou de mão dada, parando no meio para dar tchau.', 'S'], ['Dobrar origami', 'O papai dobrou um pássaro. O dela virou uma bolinha muito elegante.', 'B']],
    (c, x, y) => { disc(c, x + 24, y + 25, 23, 9, '#8a8a80'); disc(c, x + 24, y + 25, 21, 7, '#4aa8c8'); [[10, 24, '#f86a3a'], [36, 27, '#ffffff'], [18, 29, '#f8a020'], [40, 22, '#f86a3a']].forEach(([a, b, k]) => { R(c, x + a, y + b, 5, 2, k); R(c, x + a - 2, y + b - 1, 2, 4, k); }); for (let i = -14; i <= 14; i++) { const h = Math.round(9 - i * i / 22); R(c, x + 24 + i, y + 22 - h, 1, 4, '#c8302c'); if (i % 5 === 0) R(c, x + 24 + i, y + 15 - h, 1, 7, '#a82420'); R(c, x + 24 + i, y + 14 - h, 1, 1, '#a82420'); } }],
  ['LUZ', 'Praça do Trenzinho', 'Trenzinho', 'PRAÇA DO\nTRENZINHO', ['#d8c8a8', '#ccb890'], '#2a7a4a', ['PAPALECO', 'Piuí! Trenzinho de verdade, tamanho Lilívia.'],
    [['Andar de trenzinho', brinca('Piuí! Ela foi a maquinista e o papai, a última parada.', 'note')], ['Dar tchau', 'Deu tchau para quem ficou. Quem ficou era a mamãe, a dois passos.', 'S'], ['Tocar o sino', brinca('Blém, blém! O trem saiu no horário dela.', 'note')]],
    (c, x, y) => { R(c, x - 2, y + 31, 52, 1, '#4a4a52'); for (let a = -2; a < 50; a += 5) R(c, x + a, y + 30, 2, 3, '#8a6a4a'); R(c, x + 1, y + 14, 15, 14, '#24243a'); R(c, x + 2, y + 15, 13, 12, '#2a8a5a'); R(c, x + 5, y + 17, 7, 5, '#bfe4f8'); R(c, x + 16, y + 19, 15, 9, '#24243a'); R(c, x + 16, y + 20, 14, 7, '#e8404a'); R(c, x + 25, y + 11, 4, 9, '#24243a'); disc(c, x + 28, y + 6, 4, 3, '#f4f4f8'); disc(c, x + 33, y + 1, 5, 3, '#f4f4f8'); R(c, x + 34, y + 18, 13, 10, '#24243a'); R(c, x + 35, y + 19, 11, 8, '#f8c030'); [5, 12, 20, 28, 38, 44].forEach(a => { disc(c, x + a, y + 28, 3, 3, '#24243a'); R(c, x + a, y + 28, 1, 1, '#c8c8d0'); }); }],
  ['FUNDINHO', 'Praça do Pipoqueiro', 'Pipoca', 'PRAÇA DO\nPIPOQUEIRO', ['#f0dcc0', '#e4cca8'], '#d8302c', ['MAMALECA', 'Sente o cheiro! Pipoca, filha.'],
    [['Pipoca quentinha', 'Comeu uma por uma, examinando o formato de cada uma.', 'F', 'f'], ['Ouvir o poc', brinca('Poc! Ela pulou. Poc, poc! Pulou duas vezes. Virou dança.', 'note')], ['Alimentar os pombos', 'Chegou um pombo, depois a família inteira do pombo.', 'B']],
    (c, x, y) => { [[13, 31], [35, 31]].forEach(([a, b]) => { disc(c, x + a, y + b - 3, 5, 5, '#24243a'); disc(c, x + a, y + b - 3, 3, 3, '#c8ccd8'); }); R(c, x + 7, y + 17, 34, 11, '#24243a'); R(c, x + 8, y + 18, 32, 9, '#e8302c'); R(c, x + 8, y + 21, 32, 2, '#f8d040'); R(c, x + 9, y + 5, 30, 13, '#24243a'); R(c, x + 10, y + 6, 28, 11, '#d8f0f8'); for (let i = 0; i < 18; i++) disc(c, x + 12 + (i * 7) % 25, y + 14 - (i % 4), 2, 2, i % 3 ? '#fff8d8' : '#f8e090'); for (let i = 0; i < 10; i++) { R(c, x + 4 + i * 4, y - 2, 4, 5, i % 2 ? '#ffffff' : '#e8302c'); R(c, x + 4 + i * 4, y + 3, 3, 2, i % 2 ? '#ffffff' : '#e8302c'); } }],
  ['SANTA MÔNICA', 'Praça dos Livros', 'Livros', 'PRAÇA DOS\nLIVROS', ['#d8e0d0', '#c8d4c0'], '#2a6a8a', ['PAPALECO', 'Uma geladeira cheia de livros! Pega um, deixa outro.'],
    [['Ouvir uma história', 'O papai leu uma história com todas as vozes. O lobo ficou fofo.', 'S'], ['Escolher um livro', 'Escolheu o maior, sentou em cima e achou ótimo.', 'B'], ['Jogar xadrez', 'O cavalo dela andou a cavalo de verdade: pocotó no tabuleiro inteiro.', 'B']],
    (c, x, y) => { R(c, x + 4, y + 2, 19, 31, '#24243a'); R(c, x + 5, y + 3, 17, 29, '#3a9ad0'); [6, 14, 22].forEach((b, j) => { R(c, x + 7, y + b, 13, 7, '#f4f0e8'); for (let i = 0; i < 6; i++) R(c, x + 7 + i * 2, y + b + (i + j) % 2, 2, 7 - (i + j) % 2, ['#e8404a', '#f8c030', '#48a868', '#a870e0', '#f8f8f4', '#e8702a'][(i + j * 2) % 6]); }); R(c, x + 35, y + 22, 3, 10, '#8a8a94'); R(c, x + 28, y + 18, 18, 4, '#24243a'); for (let i = 0; i < 8; i++) R(c, x + 29 + i * 2, y + 19, 2, 2, i % 2 ? '#24243a' : '#f4f4f8'); R(c, x + 31, y + 13, 3, 5, '#f4f4f8'); R(c, x + 39, y + 12, 3, 6, '#5a3a22'); R(c, x + 26, y + 27, 5, 5, '#a87a50'); R(c, x + 43, y + 27, 5, 5, '#a87a50'); }],
  ['BORTOLAN', 'Praça das Borboletas', 'Borboletas', 'PRAÇA DAS\nBORBOLETAS', ['#d8ecc8', '#c8e0b4'], '#3a8a5a', ['MAMALECA', 'Shh... devagarinho, que as borboletas pousam na gente.'],
    [['Ficar paradinha', brinca('Uma borboleta pousou no nariz dela. Ninguém respirou.')], ['Voar igual', brinca('Bateu as asas, digo, os braços, pela praça inteira.', 'star')], ['Achar a lagartinha', () => procurar('CADÊ A LAGARTINHA?', 'heart', 'Estava na folha, comendo!')]],
    (c, x, y) => { for (let i = 0; i <= 40; i++) { const h = Math.round(Math.sin(i / 40 * Math.PI) * 24); R(c, x + 4 + i, y + 30 - h, 1, 2, '#3a8a5a'); if (i % 8 === 0) R(c, x + 4 + i, y + 30 - h, 1, h, '#5aaa78'); } R(c, x + 4, y + 20, 41, 1, '#5aaa78'); florzinhas(c, x + 8, y + 26); florzinhas(c, x + 28, y + 27); [[14, 15, '#f8a020'], [27, 11, '#4a86d0'], [35, 19, '#f078b0'], [21, 22, '#f8e040'], [42, 4, '#a870e0']].forEach(([a, b, k]) => { R(c, x + a - 3, y + b - 2, 3, 3, k); R(c, x + a + 1, y + b - 2, 3, 3, k); R(c, x + a - 2, y + b + 1, 2, 2, k); R(c, x + a + 1, y + b + 1, 2, 2, k); R(c, x + a, y + b - 2, 1, 5, '#24243a'); }); }],
  ['JARDIM OLÍMPICO', 'Praça das Rodinhas', 'Rodinhas', 'PRAÇA DAS\nRODINHAS', ['#d0d8e4', '#c0c8d8'], '#2a6ab8', ['PAPALECO', 'Pista de bicicleta, patinete e tombo sem choro.'],
    [['Andar de triciclo', () => passeioDeRodas('triciclo')], ['Descer a rampa', brinca('Desceu a rampinha no colo do papai. Os dois gritaram. Ele gritou mais.', 'star')], ['Capacete', 'Colocou o capacete e não quis tirar nem para o lanche.', 'C']],
    (c, x, y) => { disc(c, x + 24, y + 29, 23, 5, '#8a90a0'); disc(c, x + 24, y + 29, 14, 2, '#7ac870'); for (let i = 0; i < 18; i++) { R(c, x + 2 + i, y + 11 + i, 2, 18 - i, '#e8a040'); R(c, x + 2 + i, y + 11 + i, 2, 2, '#f8c878'); } [[31, 24], [42, 24]].forEach(([a, b]) => { disc(c, x + a, y + b, 4, 4, '#24243a'); disc(c, x + a, y + b, 2, 2, '#c8ccd8'); }); for (let i = 0; i < 6; i++) { R(c, x + 31 + i, y + 23 - i, 2, 1, '#e8404a'); R(c, x + 41 - i, y + 23 - i, 2, 1, '#e8404a'); } R(c, x + 34, y + 17, 7, 1, '#e8404a'); R(c, x + 33, y + 15, 4, 2, '#24243a'); R(c, x + 40, y + 13, 1, 10, '#e8404a'); R(c, x + 39, y + 12, 4, 1, '#24243a'); }]
];
const idDaPraca = nome => 'pc_' + AS_PRACAS.findIndex(q => q[0] === nome);
const CIDADE_DO_PONTO = { 'PARAGUAÇU': 'Paraguaçu', 'POÇOS DE CALDAS': 'Poços de Caldas', 'POUSO ALEGRE': 'Pouso Alegre', 'FRANCA': 'Franca', 'SÃO PAULO': 'São Paulo', 'OLÍMPIA': 'Olímpia', 'UBERLÂNDIA': 'Uberlândia', 'VARGINHA': 'Varginha' };

// no mapa: o piso, os bancos e as árvores de cada uma; o desenho do meio entra com os outros pontos
pracaDoCentro = function (c, lot) {
  const i = TOWN.pracinhas.indexOf(lot), q = AS_PRACAS.find(a => a[0] === TOWN.pedacos[i][0]), lote = TOWN.lotes[i], j = AS_PRACAS.indexOf(q);
  if (!lote) { const x0 = (lot.x - 3) * 16, y0 = lot.y * 16 - 8; pisoDePraca(c, x0, y0, 144, 52, ['#d8ccb4', '#c8bca4'], i); bancoDePraca(c, x0 + 4, y0 + 52); bancoDePraca(c, x0 + 118, y0 + 52); [24, 72, 120].forEach((a, n) => { arvoreGBA(c, x0 + a, y0 + 28, n + i); florzinhas(c, x0 + a - 8, y0 + 32); }); return; }
  const x = (lot.x - 3) * 16, y = lot.y * 16 - 8, w = lote.w * 16, X = (lote.x - (lote.w - 3 >> 1)) * 16, Y = lote.y * 16 - 8;
  if (lote.w < 9) {   // o largo do ponto principal, nas cores da cidade
    pisoDePraca(c, x, y, 144, 52, q[4], j); bancoDePraca(c, x + 4, y + 52); bancoDePraca(c, x + 118, y + 52); [15, 129].forEach((a, n) => { arvoreGBA(c, x + a, y + 28, n); florzinhas(c, x + a - 8, y + 32); });
  }
  pisoDePraca(c, X, Y, w, 52, q[4], j + 1);   // a praça de brincar
  if (lote.w > 5) [12, w - 12].forEach((a, n) => { if (j % 2) ipe(c, X + a, Y + 30, n ? 'rosa' : 'amarelo'); else arvoreGBA(c, X + a, Y + 30, j * 3 + n); });
  bancoDePraca(c, X + 2, Y + 52); bancoDePraca(c, X + w - 24, Y + 52);
  // o varal da época, na frente da praça, preso em dois postinhos, e o enfeite ao lado do banco
  if (X !== x) varalDaFrente(c, X, Y, w);
};
function varalDaFrente(c, x, y, w) {
  if (!enfeiteAgora()) return; [28, w - 30].forEach(a => R(c, x + a, y + 34, 2, 20, '#7a6a5a'));
  enfeiteDaPraca(c, x + 29, y + 34, w - 58, x + 40, y + 52);
}
// o varal das praças principais vai por último, para nenhum piso cobrir
{ const fundo = townBackground; let feito = null;
  townBackground = function () { const cv = fundo(); if (cv !== feito) { feito = cv; const c = cv.getContext('2d'); TOWN.pracinhas.forEach(p => varalDaFrente(c, (p.x - 3) * 16, p.y * 16 - 8, 144)); } return cv; }; }
function pisoDePraca(c, x, y, w, h, [p1, p2], j) {
  R(c, x - 2, y - 2, w + 4, h + 4, '#b8ac90'); R(c, x, y, w, h, p1);
  if (j % 3 === 0) for (let b = 0; b < h; b += 8) for (let a = (b / 8 & 1) * 8; a < w; a += 16) R(c, x + a, y + b, 8, Math.min(8, h - b), p2);
  else if (j % 3 === 1) for (let b = 2; b < h; b += 6) R(c, x, y + b, w, 2, p2);
  else for (let a = 0; a < w; a += 12) for (let b = 0; b + 9 < h; b += 12) R(c, x + a + 3, y + b + 3, Math.min(6, w - a - 3), 6, p2);
}
const bancoDePraca = (c, x, y) => { R(c, x, y - 12, 22, 2, '#c8955a'); R(c, x, y - 8, 22, 3, '#a87a50'); [2, 18].forEach(k => R(c, x + k, y - 5, 2, 4, '#5a3a2a')); };
AS_PRACAS.forEach(([pedaco, nome, curto, placaMapa, piso, cor, fala, acoes, mini], i) => {
  const id = 'pc_' + i, lot = TOWN.lotes[TOWN.pedacos.findIndex(q => q[0] === pedaco)], cidade = CIDADE_DO_PONTO[cidadeDoPedaco(pedaco)], area = TOWN.areas.find(a => a[0] === cidadeDoPedaco(pedaco));
  TOWN.marcos.push([id, lot.x, lot.y]); TOWN.pontos.push({ id, x: lot.x + 1, y: lot.y + 1 });
  MINIATURA[id] = mini; NOMES_MAPA[id] = placaMapa; NOMES_CURTOS[id] = curto.toUpperCase(); PLACE_NAMES[id] = nome + ' (' + cidade + ')'; VIAGEM[id] = area[8];
  CAR_CHEGADA[id] = 'Chegamos na praça! Cinto solto, pode correr.';
  CAR_DEST[id] = [['PAPALECO', 'Praça boa é praça com criança. Vamos lá!'], ['MAMALECA', 'Levei água e uma troca de roupa. Duas.']]; CAR_VOLTA[id] = [['PAPALECO', 'Ela deu tchau para a praça inteira, banco por banco.'], ['MAMALECA', 'Tem metade da praça dentro do sapato dela.']];
  CENAS[id] = (c, t) => {
    R(c, 0, 0, 240, 112, ceuDaCena()); arcoNoCeu(c); if (DE_SAMPA.includes(pedaco)) for (let x = 0; x < 240; x += 26) { const h = 26 + (x * 7) % 24; R(c, x, 74 - h, 24, h, ['#8a90a8', '#a89aa8', '#788a9a'][(x / 26) % 3]); for (let j = 4; j < h - 4; j += 7) for (let k = 3; k < 20; k += 6) R(c, x + k, 74 - h + j, 3, 4, '#ffe890'); } else { disc(c, 40, 74, 90, 22, '#5a9a7a'); disc(c, 200, 76, 90, 24, '#4a8a6a'); } R(c, 0, 72, 240, 40, piso[0]);
    for (let y = 72, r = 0; y < 112; y += 8, r++) for (let x = (r & 1) * 12; x < 240; x += 24) R(c, x, y, 12, 8, piso[1]);
    copa(c, 14, 50, 18); copa(c, 228, 48, 20); c.save(); c.translate(86, 30); c.scale(1.9, 1.9); mini(c, 0, 0); c.restore();
    if (T % 200 < 60) R(c, (t * 2) % 260 - 10, 22 + Math.round(Math.sin(t / 9) * 3), 4, 1, '#ffffff'); faixaNome(c, nome.toUpperCase(), cor);
  };
  PLACES[id] = async function () { place.lx = 196; place.actors = [actor('papaleco', 26), actor('mamaleca', 62)]; marcar('parque'); await say(fala[1], { who: fala[0] }); await noPonto({ curto, nome: PLACE_NAMES[id], acoes }); place.lx = 190; };
});

// ---------- passeio de rodas: pula as poças e pega as flores ----------
async function passeioDeRodas(veic) {
  const coisas = []; let y = 0, vy = 0, n = 0, ult = T, prox = T + 50, d = 0, susto = -99; const META = 10;
  for (let i = 0; i < 3; i++) coisas.push({ x: 130 + i * 50, flor: 1, h: i % 2 ? 34 : 8 });
  const desenhar = c => {
    const g = 98 - y; disc(c, 54, 99, 17, 3, 'rgba(0,0,0,.18)');
    if (veic === 'charrete') { R(c, 30, g - 22, 34, 16, '#24243a'); R(c, 31, g - 21, 32, 14, '#f8e0b0'); for (let i = 0; i < 6; i++) disc(c, 33 + i * 6, g - 8, 3, 3, ['#e8407a', '#f8c030', '#a870e0'][i % 3]); R(c, 28, g - 44, 40, 5, '#e8407a'); R(c, 31, g - 40, 2, 18, '#8a5a34'); R(c, 62, g - 40, 2, 18, '#8a5a34'); R(c, 66, g - 14, 10, 6, '#4a86d0'); R(c, 74, g - 12, 3, 3, '#fff6a0'); lili(c, 47, g - 9, .7, {}); }
    else { lili(c, 52, g - 8, .9, { pose: y > 4 ? 'up' : undefined }); R(c, 38, g - 9, 30, 3, veic === 'triciclo' ? '#e8404a' : '#3a9ad0'); R(c, 65, g - 26, 2, 18, '#4a5060'); R(c, 61, g - 27, 9, 2, '#24243a'); }
    (veic === 'patinete' ? [42, 65] : [38, 50, 67]).forEach(a => { disc(c, a, g - 3, 5, 5, '#24243a'); disc(c, a, g - 3, 2, 2, '#c8ccd8'); R(c, a + Math.round(Math.cos(d / 5) * 3), g - 3 + Math.round(Math.sin(d / 5) * 3), 1, 1, '#ffffff'); });
  };
  await partida(28, (c, q) => {
    const dt = Math.min(4, T - ult); ult = T; d += dt * 1.5; if (y > 0 || vy > 0) { y = Math.max(0, y + vy * dt); vy -= .19 * dt; if (!y) vy = 0; }
    if (T > prox) { const poca = Math.random() < .4; coisas.push(poca ? { x: 250 } : { x: 250, flor: 1, h: Math.random() < .5 ? 36 : 9 }); prox = T + 38 + Math.random() * 26; }
    coisas.forEach(o => { o.x -= dt * 1.5; if (o.foi) return; if (o.flor && Math.abs(o.x - 54) < 17 && Math.abs(y + 14 - o.h) < 20) { o.foi = 1; n++; sfx('heart'); burst('star', 2, 54, 60); } if (!o.flor && Math.abs(o.x - 52) < 12 && y < 5) { o.foi = 1; susto = T; sfx('miss'); } });
    R(c, 0, 0, W, 112, ceuDaCena()); for (let i = 0; i < 6; i++) { const x = ((i * 52 - d * .3) % 312 + 312) % 312 - 36; if (veic === 'patinete') { R(c, x, 34 + (i * 13) % 20, 34, 60, ['#8a90a8', '#a89aa8', '#788a9a'][i % 3]); for (let j = 0; j < 9; j++) R(c, x + 4 + (j % 3) * 10, 40 + (i * 13) % 20 + (j / 3 | 0) * 10, 5, 5, '#ffe890'); } else disc(c, x + 20, 84, 40, 26 + (i * 7) % 12, i % 2 ? '#5a9a7a' : '#4a8a6a'); }
    R(c, 0, 84, W, 28, veic === 'patinete' ? '#b8b4b0' : '#8ad890'); R(c, 0, 92, W, 14, '#e0c890'); for (let i = 0; i < 9; i++) R(c, ((i * 30 - d) % 270 + 270) % 270 - 15, 98, 12, 2, '#f8e8c0');
    coisas.forEach(o => { if (o.x < -20 || o.foi && o.flor) return; if (o.flor) { disc(c, o.x, 97 - o.h, 5, 5, '#f078b0'); disc(c, o.x, 97 - o.h, 2, 2, '#f8e040'); } else { disc(c, o.x, 100, 12, 3, '#4aa8d8'); R(c, o.x - 5, 99, 6, 1, '#d8f4ff'); } });
    desenhar(c); if (T - susto < 30) Font.draw(c, 'Splash!', 40, 34, '#2a6ab8', '#ffffff'); faixa(c, 'Flores: ' + n + ' de ' + META + '. Toque para pular!'); barraTempo(c, q);
  }, () => { if (n >= META) return true; if (y < 3) { vy = 3.1; y = Math.max(y, .1); tone(420, .08, 'triangle', .05); } });
  passar(15); add({ diversao: 14 + Math.min(n, 10), carinho: 6 }); sfx('good');
  await say(n >= META ? 'Cestinha cheia de flores! Ela distribuiu uma para cada pessoa que passou.' : n > 3 ? n + ' flores colhidas no caminho, e só um pouquinho de lama.' : 'Ela gostou mesmo foi das poças.');
  await rewardStars('rodas', Math.min(3, Math.floor(n / 3)));
}
