'use strict';
// ===== Os pontos turísticos e famosos de Alfenas: no mapa e para visitar =====

const todosPontos = ['praca', 'furnas', 'zoo', 'museu', 'cultura', 'unifenas', 'feira', 'campo'];
async function carimbar(id) {
  S.pontos = S.pontos || []; if (S.pontos.includes(id)) return;
  S.pontos.push(id); sfx('good'); burst('star', 4, 196, 60);
  await carimboDeViagem(id);
  if (todosPontos.every(p => S.pontos.includes(p))) grant('turista');
}

// ---------- desenhos usados no mapa e nas cenas ----------
function arara(c, x, y) { R(c, x + 1, y, 5, 4, '#2a6ad8'); R(c, x, y + 4, 7, 7, '#2a6ad8'); R(c, x + 2, y + 5, 4, 5, '#f8c820'); R(c, x + 5, y + 1, 3, 2, '#20202a'); R(c, x + 2, y + 1, 2, 2, '#fff'); R(c, x + 1, y + 11, 3, 8, '#1a4aa8'); }
function capivara(c, x, y) { R(c, x, y, 22, 11, '#9a6a3a'); R(c, x + 17, y - 5, 11, 10, '#9a6a3a'); R(c, x + 18, y - 7, 3, 3, '#6a4424'); R(c, x + 24, y - 2, 2, 2, '#20202a'); R(c, x + 26, y + 2, 3, 3, '#6a4424'); [2, 8, 14, 19].forEach(a => R(c, x + a, y + 11, 3, 3, '#6a4424')); }
function macaco(c, x, y) { R(c, x, y, 9, 8, '#6a4428'); R(c, x + 2, y + 2, 5, 5, '#e8c098'); R(c, x + 3, y + 3, 1, 1, '#20202a'); R(c, x + 5, y + 3, 1, 1, '#20202a'); R(c, x + 1, y + 8, 7, 8, '#6a4428'); R(c, x + 8, y + 12, 5, 2, '#6a4428'); R(c, x + 12, y + 6, 2, 8, '#6a4428'); }
// a Ponte das Amoras: tabuleiro comprido sobre os pilares
function ponteAmoras(c, x, y, w) { for (let a = 6; a < w - 4; a += 14) { R(c, x + a, y + 4, 3, 10, '#8a8a94'); R(c, x + a - 1, y + 13, 5, 1, '#d8f4ff'); } R(c, x, y, w, 4, '#e8e4dc'); R(c, x, y + 3, w, 1, '#8a8a94'); for (let a = 0; a < w; a += 6) R(c, x + a, y - 3, 1, 3, '#b8b4ac'); R(c, x, y - 4, w, 1, '#d8d4cc'); }
function barco(c, x, y) { R(c, x, y, 22, 4, '#d8302c'); R(c, x + 3, y + 4, 16, 2, '#8a1a1a'); R(c, x + 10, y - 13, 1, 13, '#6a4428'); for (let i = 0; i < 9; i++) R(c, x + 11, y - 12 + i, i + 1, 1, '#fff'); }
function piramide(c, x, y, h) { for (let i = 0; i < h; i++) { R(c, x - i, y - h + i, i + 1, 1, '#bcd8ee'); R(c, x + 1, y - h + i, i, 1, '#7aa8c8'); if (i % 7 === 6) R(c, x - i, y - h + i, i * 2 + 1, 1, '#4a6a8a'); } R(c, x, y - h, 1, h, '#4a6a8a'); }
function barraca(c, x, y, a, b) { R(c, x + 2, y + 6, 2, 22, '#6a4428'); R(c, x + 20, y + 6, 2, 22, '#6a4428'); for (let i = 0; i < 6; i++) { R(c, x + i * 4, y, 4, 8, i % 2 ? a : b); R(c, x + i * 4, y + 8, 4, 2, i % 2 ? a : b); } R(c, x, y + 17, 24, 3, '#a87a4a'); R(c, x + 1, y + 20, 22, 8, '#c89a62'); ['#e0402c', '#f8c820', '#5aa838', '#f89020'].forEach((k, i) => { disc(c, x + 4 + i * 5, y + 15, 2, 2, k); disc(c, x + 6 + i * 5, y + 16, 2, 2, k); }); }

PREDIOS.furnas = function (c, x, y) {
  // a margem de cima fica abaixo do asfalto: o carro passa ao lado do lago, nunca por dentro
  disc(c, x + 56, y - 28, 84, 31, '#c8b888'); disc(c, x + 56, y - 28, 80, 28, '#4aa8d8'); disc(c, x + 66, y - 33, 48, 15, '#6ac0e8');
  [[6, -44], [30, -8], [88, -48], [98, -12], [2, -22]].forEach(([a, b]) => R(c, x + a, y + b, 8, 1, '#d8f4ff'));
  barco(c, x + 74 + Math.round(Math.sin(T / 60) * 10), y - 30 + Math.round(Math.sin(T / 22)));   // a barquinha passeando no lago
  R(c, x + 6, y + 6, 36, 27, '#24243a'); R(c, x + 7, y + 14, 34, 18, '#f8ecd4'); toldo(c, x, y + 8, '#2a6ab8', '#fff'); R(c, x + 18, y + 19, 12, 13, '#8a5a30');
  placa(c, x, y - 2, 'LAGO DE\nFURNAS');
};
PREDIOS.zoo = function (c, x, y) {
  R(c, x - 2, y + 8, 52, 25, '#7ac860'); for (let a = -2; a < 50; a += 6) R(c, x + a, y + 18, 2, 15, '#8a5a30'); R(c, x - 2, y + 22, 52, 2, '#8a5a30');
  disc(c, x + 2, y + 8, 8, 8, '#3f8a48'); disc(c, x + 46, y + 8, 8, 8, '#3f8a48'); arara(c, x + 3, y + 2); capivara(c, x + 10, y + 19); macaco(c, x + 40, y + 4);
  placa(c, x, y + 1, 'PARQUE\nZOOLÓGICO');
};
PREDIOS.museu = function (c, x, y) {
  R(c, x, y + 8, 48, 25, '#24243a'); R(c, x + 1, y + 9, 46, 23, '#f0d890'); for (let i = 0; i < 12; i++) R(c, x + 24 - i * 2, y - 3 + i, i * 4 + 1, 1, '#b8603c');
  [4, 13, 31, 40].forEach(a => { R(c, x + a, y + 16, 5, 16, '#fff8e8'); R(c, x + a - 1, y + 15, 7, 2, '#c8a860'); }); R(c, x + 20, y + 20, 9, 12, '#6a3a22'); R(c, x + 19, y + 19, 11, 2, '#c8a860');
  placa(c, x, y + 7, 'MUSEU DA\nMEMÓRIA');
};
PREDIOS.cultura = function (c, x, y) {
  R(c, x + 2, y + 9, 44, 22, '#24243a'); R(c, x + 3, y + 10, 42, 20, '#d8804a'); R(c, x - 2, y + 4, 52, 7, '#8a3a24'); [6, 17, 28, 39].forEach(a => { R(c, x + a, y + 17, 6, 10, '#6a3a22'); R(c, x + a + 1, y + 16, 4, 1, '#f8e0b0'); });
  R(c, x - 4, y + 31, 56, 1, '#4a4a52'); R(c, x - 4, y + 34, 56, 1, '#4a4a52'); for (let a = -2; a < 52; a += 5) R(c, x + a, y + 30, 2, 6, '#8a6a4a');
  placa(c, x, y + 4, 'CASA DE\nCULTURA');
};
PREDIOS.feira = function (c, x, y) { barraca(c, x - 1, y + 5, '#d8302c', '#fff'); barraca(c, x + 25, y + 5, '#2a9a4a', '#fff'); placa(c, x, y - 2, 'FEIRA\nLIVRE'); };
TOWN.livres.push([120, 30, 135, 40]);

// ---------- as cenas ----------
function drawTurismo(c, kind, t) {
  const noite = isNight(), ceu = noite ? '#2a2c5a' : '#a8d8f8';
  const arvore = (x, y, r) => { R(c, x - 2, y, 5, 92 - y, '#8a6040'); disc(c, x, y, r, r * .8, '#3f8a48'); disc(c, x - 6, y - 6, r * .6, r * .5, '#55a858'); };
  const titulo = (s, cor) => { const w = Font.width(s) + 14; placaNoAlto(c, 21, () => { R(c, 119 - (w >> 1), 4, w + 2, 17, '#24243a'); R(c, 120 - (w >> 1), 5, w, 15, cor); Font.draw(c, s, 120 - (Font.width(s) >> 1), 9, '#fff8e8'); }); };
  if (kind === 'furnas') {
    R(c, 0, 0, 240, 112, ceu); arcoNoCeu(c); disc(c, 196, 34, 9, 9, noite ? '#e8e8f8' : '#f8d840'); disc(c, 60, 56, 90, 20, '#4a8a58'); disc(c, 190, 58, 100, 16, '#3f7a50');
    R(c, 0, 62, 240, 34, noite ? '#2a5a8a' : '#4aa8d8'); for (let i = 0; i < 14; i++) R(c, (i * 37 + (t >> 2)) % 250 - 10, 66 + (i * 7) % 26, 9, 1, '#d8f4ff');
    ponteAmoras(c, 0, 62, 240); barco(c, 130 + Math.round(Math.sin(t / 40) * 8), 82);
    R(c, 0, 94, 240, 18, '#c89a62'); for (let x = 0; x < 240; x += 14) R(c, x, 94, 1, 18, '#8a6a40'); titulo('PONTE DAS AMORAS', '#2a6ab8');
  } else if (kind === 'zoo') {
    R(c, 0, 0, 240, 112, ceu); arcoNoCeu(c); R(c, 0, 70, 240, 42, '#7ac860'); arvore(10, 46, 20); arvore(118, 38, 24); arvore(232, 50, 18);
    disc(c, 176, 90, 44, 9, '#4aa8d8'); capivara(c, 150, 74); macaco(c, 222, 44 + Math.round(Math.sin(t / 20) * 2)); R(c, 126, 46, 40, 3, '#8a6040'); arara(c, 134, 27); arara(c, 154, 30);
    for (let x = 0; x < 240; x += 18) R(c, x, 78, 3, 14, '#a87a4a'); R(c, 0, 82, 240, 2, '#a87a4a'); R(c, 0, 92, 240, 20, '#e0c890'); titulo('PARQUE E ZOOLÓGICO', '#2a7a3a');
  } else if (kind === 'museu') {
    R(c, 0, 0, 240, 112, '#e8dcc0'); R(c, 0, 76, 240, 36, '#8a5a3a'); for (let x = 0; x < 240; x += 24) R(c, x, 76, 1, 36, '#6a4428');
    [30, 54].forEach(y => { R(c, 100, y + 14, 86, 3, '#6a4428'); for (let i = 0; i < 6; i++) { const x = 104 + i * 14, k = ['#8ac0a0', '#c89a62', '#7aa8d8', '#d88a8a'][(i + y) % 4]; R(c, x + 2, y, 4, 4, '#4a3a2a'); R(c, x, y + 3, 9, 11, k); R(c, x + 1, y + 7, 7, 4, '#fff8e8'); } });
    [[10, 28], [44, 24]].forEach(([x, y]) => { R(c, x, y, 26, 24, '#6a4428'); R(c, x + 2, y + 2, 22, 20, '#d8c8a8'); disc(c, x + 13, y + 10, 4, 4, '#6a5a4a'); R(c, x + 7, y + 15, 12, 7, '#6a5a4a'); });
    R(c, 204, 66, 28, 4, '#6a4428'); R(c, 210, 46, 4, 20, '#2a2a34'); R(c, 210, 44, 14, 5, '#2a2a34'); R(c, 220, 49, 4, 8, '#8a8a94'); R(c, 206, 62, 20, 4, '#2a2a34'); titulo('MUSEU DA MEMÓRIA', '#8a3a24');
  } else if (kind === 'cultura') {
    R(c, 0, 0, 240, 112, ceu); arcoNoCeu(c); R(c, 6, 36, 228, 50, '#d8804a'); R(c, 0, 26, 240, 12, '#8a3a24'); for (let x = 0; x < 240; x += 8) R(c, x, 26, 1, 12, '#6a2a18');
    for (let x = 18; x < 220; x += 34) { R(c, x, 52, 18, 30, '#6a3a22'); disc(c, x + 9, 52, 9, 6, '#6a3a22'); R(c, x + 8, 52, 2, 30, '#4a2616'); }
    R(c, 0, 84, 240, 10, '#c8c0b0'); R(c, 0, 94, 240, 18, '#8a7a6a'); for (let x = 2; x < 240; x += 12) R(c, x, 96, 5, 16, '#6a4a34'); R(c, 0, 99, 240, 2, '#b8b8c4'); R(c, 0, 108, 240, 2, '#b8b8c4'); titulo('CASA DE CULTURA', '#8a3a24');
  } else if (kind === 'unifenas') {
    R(c, 0, 0, 240, 112, ceu); arcoNoCeu(c); disc(c, 30, 22, 13, 5, noite ? '#3a3c6a' : '#fff'); R(c, 0, 78, 240, 34, '#7ac860'); piramide(c, 140, 86, 62); R(c, 132, 68, 17, 18, '#2a3a5a');
    arvore(16, 56, 16); arvore(226, 54, 18); R(c, 0, 92, 240, 20, '#d8d0c0'); for (let x = 0; x < 240; x += 20) R(c, x, 92, 1, 20, '#b8b0a0'); titulo('PIRÂMIDE UNIFENAS', '#2a4a8a');
  } else {
    R(c, 0, 0, 240, 112, ceu); arcoNoCeu(c); [['#d8302c', 2], ['#2a9a4a', 62], ['#e88a20', 122], ['#2a6ab8', 182]].forEach(([k, x]) => { R(c, x + 4, 40, 3, 50, '#6a4428'); R(c, x + 49, 40, 3, 50, '#6a4428'); for (let i = 0; i < 14; i++) R(c, x + i * 4, 30, 4, 14, i % 2 ? k : '#fff'); R(c, x, 68, 56, 6, '#a87a4a'); R(c, x + 2, 74, 52, 16, '#c89a62'); for (let i = 0; i < 8; i++) disc(c, x + 7 + i * 6, 65, 3, 3, ['#e0402c', '#f8c820', '#5aa838', '#f89020'][(i + (x >> 3)) % 4]); });
    R(c, 0, 90, 240, 22, '#b8b0a0'); for (let x = 0; x < 240; x += 16) R(c, x, 90, 1, 22, '#98907f'); if (ehSabado()) bancaDeCroche(c); titulo('FEIRA LIVRE', '#2a7a3a');
  }
}

// ---------- os lugares ----------
const animal = (icone, fala) => Object.assign(async () => { burst(icone, 5, place.lx, 60); sfx('good'); add({ diversao: 16, carinho: 6 }); marcar('brinquedo'); await say(fala); }, { fala });
const PONTOS = {
  furnas: {
    nome: 'Lago de Furnas', min: 20, desejo: 'ver o lago de Furnas',
    falas: [['PAPALECO', 'Este é o Lago de Furnas. De tão grande, chamam de Mar de Minas!'], ['MAMALECA', 'Olha a Ponte das Amoras, filha: quase um quilômetro até Campos Gerais.']],
    ida: ['Hoje é dia de Mar de Minas: vamos para Furnas!', 'Chapéu, protetor e colete. Ninguém entra no barco sem colete.'], chegada: 'Chegamos no lago! Olha quanta água, filha.',
    volta: ['Ela deu tchau para o barco até ele sumir.', 'Estou com cheiro de protetor e de traíra frita. Valeu a pena.'],
    acoes: [
      ['Passeio de barco', animal('note', 'De colete laranja, ela sentiu o vento no rosto e gritou "mais!" para o barqueiro.')],
      ['Pescar tucunaré', async () => { await jogo({ theme: 'danca', title: 'PESCA NO LAGO', rounds: 4 }, { diversao: 20, carinho: 8 }, 'Um tucunaré! Ela deu tchau e o peixe voltou para a água.', 'Veio um chinelo. O maior chinelo já pescado em Furnas.', 'PAPALECO', 'pesca'); }],
      ['Ver o pôr do sol', 'O céu ficou laranja em cima da ponte. Os três ficaram quietinhos.', 'R'],
      ['Traíra frita', 'O papai catou as espinhas uma por uma e ela provou um tiquinho.', 'F', 'f'],
      ['Jogar pedrinha', 'Tibum! Ela jogou a pedrinha e ficou olhando as rodinhas na água.', 'B'],
      ['Molhar o pé', 'Água geladinha no pé. Ela encolheu, riu e botou de novo.', 'B']]
  },
  zoo: {
    nome: 'Parque e Zoológico', min: 15, desejo: 'ver os bichos no zoológico',
    falas: [['MAMALECA', 'Parque e Zoológico de Alfenas: mata, trilhas e bicho brasileiro.'], ['PAPALECO', 'Regra do passeio: quem vir a capivara primeiro ganha um beijo.']],
    ida: ['Vamos ver bicho no zoológico!', 'Levei água, lanche e repelente. Desta vez não esqueci nada.'], chegada: 'Chegamos no zoológico! Escuta as araras, filha.',
    volta: ['Ela está imitando o macaco desde o portão.', 'Agora quer uma capivara em casa. Eu disse que ia pensar.'],
    acoes: [
      ['Ver as araras', animal('heart', 'Duas araras azuis e amarelas gritaram, e ela gritou de volta. Ganhou a disputa.')],
      ['Capivara', animal('heart', 'A capivara bocejou. Ela bocejou também. Amizade feita.')],
      ['Macaquinho', animal('note', 'O macaco fez careta e ela caiu na gargalhada.')],
      ['Fazer a trilha', 'Na trilha, ela juntou três folhas, um graveto e uma pedra muito especial.', 'S'],
      ['Piscina natural', 'Água fresquinha de nascente. Saiu com o beicinho roxo e não queria sair.', 'B'],
      ['Teatro de arena', 'No teatro de arena, ela foi até o meio e fez o seu show. Aplausos!', 'B']]
  },
  museu: {
    nome: 'Museu da Memória', min: 10, desejo: 'ir ao museu',
    falas: [['PAPALECO', 'Aqui se guarda a história da escola de farmácia de 1914, que virou a UNIFAL.'], ['MAMALECA', 'Museu é para ver com os olhos, viu, mãozinha nervosa?']],
    ida: ['Hoje tem passeio cultural: o museu da universidade!', 'Cultura em dia. Essa menina vai longe.'], chegada: 'Chegamos no museu. Agora é voz baixinha.',
    volta: ['Ela falou "ó!" para todos os vidrinhos, um por um.', 'O passado é interessante. O presente dormiu na cadeirinha.'],
    acoes: [
      ['Vidrinhos antigos', 'Prateleiras cheias de vidros coloridos de farmácia. Ela contou: um, dois, muitos!', 'S'],
      ['Balança antiga', 'O papai explicou os pesinhos. Ela quis se pesar, do jeito que os antigos faziam.', 'S'],
      ['Microscópio', 'No microscópio antigo, ela olhou com o olho fechado. Disse que viu um bichinho.', 'S'],
      ['Fotos antigas', 'Gente de bigode e chapéu nas fotos. Ela deu tchau para todos.', 'S'],
      ['Desenhar', 'Ela desenhou o museu inteiro numa folha. Parece um bolo, mas é o museu.', 'B']]
  },
  cultura: {
    nome: 'Casa de Cultura', min: 10, desejo: 'ir à Casa de Cultura',
    falas: [['MAMALECA', 'Este barracão era da estação de trem. Hoje é casa de cultura.'], ['PAPALECO', 'Piuííí! Desculpa, não resisti.']],
    ida: ['Vamos à Casa de Cultura, na antiga estação!', 'Se tiver roda de música, eu danço. Já vou avisando.'], chegada: 'Chegamos na estação antiga. Cadê o trem?',
    volta: ['O trem não passou, mas o "piuí" dela passou o caminho todo.', 'Saiu pintada de azul até o cotovelo. Arte é isso.'],
    acoes: [
      ['Brincar de trem', animal('note', 'Piuííí! Mamaleca foi a locomotiva, Papaleco o vagão e ela, a maquinista.')],
      ['Roda de viola', async () => { await cantar('A viola tocou na plataforma e ela rodou até ficar tonta.'); }],
      ['Oficina de pintura', 'Tinta no papel, no nariz e um pouquinho no chão da estação.', 'B'],
      ['Teatro de bonecos', 'O fantoche perguntou o nome dela, e ela se escondeu atrás do papai, rindo.', 'B'],
      ['Ver os trilhos', 'Os três imaginaram para onde o trem ia. Ela apontou para a casa da Voinha.', 'S']]
  },
  unifenas: {
    nome: 'Unifenas', min: 10, desejo: 'conhecer a Unifenas',
    falas: [['PAPALECO', 'Chegamos na Unifenas, filha! Foi aqui que o papai e a mamãe se formaram.'], ['MAMALECA', 'Olha a nossa universidade! Quanta aula, quanto café... e olha quem veio conhecer.'], ['PAPALECO', 'Medicina, Psicologia, Odontologia, Direito... aqui se aprende de tudo. E olha a pirâmide!']],
    ida: ['Vamos conhecer a Unifenas, onde a gente se formou!', 'É na saída da cidade. E a universidade é grande!'], chegada: 'Chegamos na Unifenas! Olha o tamanho da pirâmide, filha.',
    volta: ['Ela juntou as mãozinhas em forma de pirâmide o caminho todo.', 'Um dia ela estuda aqui. Ou ali. Ou onde quiser.'],
    acoes: [
      ['Olhar a pirâmide', 'Ela olhou para cima, para cima, para cima... e sentou no chão.', 'S'],
      ['Correr no gramado', animal('star', 'Ela correu no gramado, caiu de bumbum e levantou rindo.')],
      ['Piquenique', 'Toalha na grama, pão de queijo e suco. Um estudante deu tchau.', 'F', 'f'],
      ['Ver os estudantes', 'Um grupo de jaleco acenou. Ela quis um jaleco também.', 'S'],
      ['Dar aula', 'Ela "deu aula" para o papai, que anotou tudo com muita atenção.', 'B']]
  },
  campo: {
    nome: 'Campo do América', curto: 'Campo', min: 10, desejo: 'jogar bola no Campo do América',
    falas: [['PAPALECO', 'Campo do América! Quem dá o primeiro chute?'], ['MAMALECA', 'Bola, gramado e tarde boa. Só não vale chutar a canela do papai.']],
    ida: ['Hoje tem futebol no Campo do América!', 'Levei água e uma roupa limpa. A grama que me aguarde.'], chegada: 'Chegamos no Campo do América! Olha o gol, filha.',
    volta: ['Ela veio o caminho todo gritando "gooo!".', 'Tem grama até dentro da fralda. Foi um jogão.'],
    acoes: [
      ['Chute a gol', () => chuteAGol()],
      ['Ser a goleira', () => serGoleira()],
      ['Jogar com o Benício', () => comOBenicio()],
      ['Torcer pelo América', 'Ela levantou os bracinhos e gritou "Amééé!". O América ganhou mais uma torcedora.', 'B'],
      ['Correr no gramado', animal('star', 'Ela correu atrás da bola e a bola fugiu. Ela achou a maior graça.')]]
  },
  feira: {
    nome: 'Feira Livre', min: 10, desejo: 'comer pastel na feira',
    falas: [['MAMALECA', 'Feira de Alfenas: fruta, queijo, café e gente conhecida.'], ['PAPALECO', 'Eu vim pela fruta. O pastel foi coincidência.']],
    ida: ['Dia de feira! Sacola na mão.', 'Vamos comprar só três coisas. Só três.'], chegada: 'Chegamos na feira. Sente o cheiro de pastel!',
    volta: ['Eram três coisas. Voltamos com onze.', 'Ela mordeu a banana com casca e tudo antes de sair da barraca.'],
    acoes: [
      ['Lista da feira', async () => { const r = await lembrarPedido('MAMALECA', ['banana', 'queijo', 'café', 'tomate', 'mel', 'laranja'], 'Na sacola:'); add({ diversao: 16, carinho: 8 }); await say(r.certos === r.n ? 'Lista completa! Ajudante de feira nota dez.' : 'Faltou coisa e sobrou pastel. Feira é assim.', { who: 'MAMALECA' }); await rewardStars('feira', 1 + r.certos); }],
      ['Pastel', 'Ela soprou o pastel com tanta força que o guardanapo voou.', 'F', 'f'],
      ['Caldo de cana', 'Um golinho de caldo de cana e um bigode verde de presente.', 'F', 'f'],
      ['Cheirar as frutas', 'Cheirou a manga, o abacaxi e o bigode do feirante.', 'S'],
      ['Flor para a mamãe', 'Ela escolheu a flor mais amarela e entregou para a Mamaleca.', 'C']]
  }
};
Object.entries(PONTOS).forEach(([id, p]) => {
  PLACE_NAMES[id] = p.nome; CAR_CHEGADA[id] = p.chegada; VIAGEM[id] = p.min;
  CAR_DEST[id] = [['PAPALECO', p.ida[0]], ['MAMALECA', p.ida[1]]]; CAR_VOLTA[id] = [['PAPALECO', p.volta[0]], ['MAMALECA', p.volta[1]]];
  DESEJOS.push(['v_' + id, p.desejo]);
  PLACES[id] = async function () {
    place.lx = 196; place.actors = [actor('papaleco', 30), actor('mamaleca', 84)];
    const [who, fala] = sortear('ponto_' + id, p.falas); await say(fala, { who }); await carimbar(id);
    await comQuem([{ t: p.curto || p.nome, who: '', semExtras: true, a: p.acoes }]);
    place.lx = 190;
  };
});
const pracaDeAlfenas = PLACES.praca;
PLACES.praca = async function () { depoisDasPessoas(() => carimbar('praca')); await pracaDeAlfenas(); };
ACH.push(['turista', 'Turista de Alfenas']);
