'use strict';
// ===== Um tema por ano (25 anos sem repetir a decoração) e um Papai Noel em cada cidade =====

// [nome, três cores]; o desenho pendurado é o i % 10 da lista de formas: o par cor + forma não se repete em 25 anos
const TEMAS_ANO = [
  ['Estrelas', ['#f8d048', '#ffffff', '#6a8ae0']], ['Corações', ['#f0506a', '#f8a8c0', '#ffffff']], ['Flores', ['#f27aa8', '#b48ae4', '#f8e05a']], ['Sinos', ['#f2b020', '#c8303a', '#fff0b0']], ['Lanternas', ['#f07830', '#e8404a', '#f8d040']],
  ['Gotinhas', ['#4ab8e8', '#a8e0f8', '#2a78c0']], ['Diamantes', ['#6ad8c8', '#ffffff', '#3a9a90']], ['Folhinhas', ['#5ab85a', '#a8d858', '#2f8a4a']], ['Bandeirinhas', ['#e84a5a', '#3a8ae0', '#f8c830']], ['Bolinhas', ['#c07ad8', '#f6a6c4', '#7ac0f0']],
  ['Céu da noite', ['#3a4a8a', '#f8e8a0', '#8878d8']], ['Algodão', ['#ffb8d8', '#b8e0ff', '#ffffff']], ['Jardim', ['#e8607a', '#f8a030', '#5ab85a']], ['Sorvete', ['#f8c8a0', '#f890b0', '#a8e8c8']], ['Vaga-lumes', ['#e8f860', '#8ac850', '#f8d020']],
  ['Fundo do mar', ['#2a90c0', '#f29a4a', '#3ac8b8']], ['Doces', ['#d84a8a', '#f8b040', '#7a4aa0']], ['Neve', ['#ffffff', '#c8e8ff', '#90b8e0']], ['Arco-íris', ['#f0606a', '#f8c030', '#5aa8e8']], ['Fazendinha', ['#c85a3a', '#e8c070', '#5aa86a']],
  ['Borboletas', ['#a860d0', '#f8a040', '#4ab8a0']], ['Frutinhas', ['#d8283a', '#f88820', '#8a3a9a']], ['Ouro e prata', ['#f2c230', '#c8d0da', '#fff4c0']], ['Pôr do sol', ['#f86050', '#f8a860', '#a85a90']], ['Bosque', ['#2f6a3a', '#a87a50', '#d8c060']]
];
const anoDaFesta = () => { const d = hojeDela(); return d.getFullYear() - (d.getMonth() === 0 && d.getDate() <= 6 ? 1 : 0); };
const yi = () => ((anoDaFesta() - 2025) % 25 + 25) % 25;
const temaDoAno = () => TEMAS_ANO[yi()];
const doAno = (L, desloca = 0) => L[(yi() + desloca) % L.length];
function forma(c, x, y, k, f = yi() % 10) {   // um enfeite de 5 x 6, pendurado em (x, y)
  const P = [['..#..', '.###.', '#####', '.###.', '.#.#.'], ['.#.#.', '#####', '#####', '.###.', '..#..'], ['.#.#.', '##.##', '..#..', '##.##', '.#.#.'], ['..#..', '.###.', '.###.', '#####', '..#..'], ['.###.', '#.#.#', '#.#.#', '#.#.#', '.###.'],
    ['..#..', '..#..', '.###.', '#####', '.###.'], ['..#..', '.###.', '#####', '.###.', '..#..'], ['...##', '.####', '####.', '###..', '#....'], ['#####', '#####', '.###.', '..#..', '.....'], ['.###.', '#####', '#####', '#####', '.###.']][f];
  P.forEach((l, j) => { for (let i = 0; i < 5; i++) if (l[i] === '#') R(c, x - 2 + i, y + j, 1, 1, k); });
}
// varal com o enfeite do ano
function varalDoAno(c, x, y, n, passo, curva) {
  const cores = temaDoAno()[1];
  for (let i = 0; i < n; i++) { const px = x + i * passo, py = y + Math.round(Math.sin(i / Math.max(1, n - 1) * Math.PI) * curva); R(c, px, py, passo, 1, '#8a7a6a'); forma(c, px + (passo >> 1), py + 1, cores[i % cores.length]); }
}

// ---------- o que muda a cada ano nas festas ----------
const MOMENTOS_ANO = [
  'Neste ano a Lilívia descobriu que festa boa é festa com abraço.', 'Este foi o ano em que ela quis ajudar em tudo.', 'Neste ano ela guardou um papelzinho da festa numa caixinha.', 'Este ano teve foto de família com todo mundo rindo ao mesmo tempo.', 'Neste ano o Papaleco inventou um versinho só para ela.',
  'Este ano a Mamaleca fez uma trança especial para a ocasião.', 'Neste ano ela quis usar a mesma roupa dois dias seguidos.', 'Este ano a Voinha contou como era a festa quando ela era pequena.', 'Neste ano choveu um pouquinho e ninguém se importou.', 'Este ano ela dividiu o que ganhou sem ninguém pedir.',
  'Neste ano o Voinho chorou de alegria e disse que era cisco.', 'Este ano ela fez um amigo novo no meio da festa.', 'Neste ano todo mundo cantou desafinado, e ficou lindo.', 'Este ano ela perguntou "por quê?" umas cem vezes.', 'Neste ano ela dormiu no carro, ainda segurando um enfeite.',
  'Este ano ela escolheu a decoração de casa.', 'Neste ano ela quis agradecer antes de dormir.', 'Este ano a família inteira combinou de vestir a mesma cor.', 'Neste ano ela desenhou a festa para nunca esquecer.', 'Este ano ela ensinou uma brincadeira para os adultos.',
  'Neste ano ela lembrou, sozinha, da festa do ano anterior.', 'Este ano ela escreveu um bilhete para cada pessoa.', 'Neste ano ela cozinhou junto e sujou até o nariz.', 'Este ano ela cuidou dos menores como gente grande.', 'Neste ano ela disse que o melhor presente é estar junto.'
];
const idadeAnos = () => ageM() / 12;
const EXTRAS = {   // o que ela já faz quando é maior: de 6 a 11, de 12 a 17 e adulta
  bloco: ['Agora ela monta a própria fantasia, com muita cola e brilho.', 'Ela combinou a fantasia com as amigas e ensaiou a coreografia.', 'Agora é ela quem toca no bloco, e o Papaleco acompanha no violão.'],
  ramos: ['Ela ajudou a distribuir os ramos na porta da igreja.', 'Ela fez a leitura na procissão, com a voz firme.', 'Ela foi de braço dado com a Voinha, no passo dela.'],
  ressurreicao: ['Ela participou do coral das crianças.', 'Ela ajudou a acender as velas e cantou o "Aleluia".', 'Ela levou a família inteira para a missa e preparou o almoço.'],
  anonovo: ['Ela escreveu três sonhos num papel e guardou.', 'Ela fez a oração de agradecimento pela família.', 'Ela agradeceu pelo ano e pediu paz para todo mundo.'],
  presepio: ['Ela montou o presépio quase sozinha.', 'Ela fez uma estrela nova para o presépio, de papel dourado.', 'Ela contou a história do Natal para as crianças da família.'],
  amigooculto: ['Ela fez mistério e deu pistas erradas de propósito.', 'Ela organizou o sorteio e escreveu as regras.', 'Ela escolheu o presente com o próprio dinheirinho.'],
  natalmissa: ['Ela fez o papel de anjo na apresentação da igreja.', 'Ela cantou no coral de Natal.', 'Ela levou uma cesta para quem precisava, antes da missa.'],
  quermesse: ['Ela ajudou na barraca da pescaria.', 'Ela foi a noiva da quadrilha, com véu e tudo.', 'Ela cuidou de uma barraca e a renda foi para a igreja.'],
  desfile: ['Ela desfilou com o uniforme da escola.', 'Ela tocou na fanfarra, bem na frente.', 'Ela assistiu da calçada, lembrando de quando desfilava.'],
  doce: ['Ela apostou corrida de saco e quase ganhou.', 'Ela ajudou a organizar as brincadeiras das crianças menores.', 'Ela distribuiu balões para as crianças da praça.']
};
const extraDaIdade = id => { const a = idadeAnos(), L = EXTRAS[id]; return !L || a < 6 ? null : L[a < 12 ? 0 : a < 18 ? 1 : 2]; };

// ---------- o Papai Noel de cada cidade (k: -1 é Alfenas, 0 a 7 na ordem das cidades) ----------
const CIDADE_NOEL = k => k < 0 ? 'Alfenas' : NOME_CIDADE[k];
const NOEIS = [   // pele, barba, casaco, altura, barriga, óculos, jeito de rir e os lugares que ele conhece
  ['#eab592', '#f4f4f8', '#c8202c', 1, 0, false, 'Ho, ho, ho, uai!', ['pela praça da Matriz', 'perto da Unifal', 'pela feira de sábado', 'perto da represa de Furnas', 'pelo Campo do América']],
  ['#c8916a', '#ece8e0', '#b81c40', .94, 1, true, 'Ho, ho, trem bão!', ['perto do coreto', 'pela Matriz de Paraguaçu', 'entre os cafezais', 'pela padaria da praça', 'na estrada do café']],
  ['#f0c0a0', '#ffffff', '#a81830', 1.08, 0, true, 'Hoo, hoo, que friozinho bom!', ['lá no alto do Cristo', 'dentro do bondinho', 'perto das Thermas', 'pela praça das hortênsias', 'perto do Relógio das Flores']],
  ['#a87250', '#e0e0e8', '#d82828', 1.02, 1, false, 'Rá, rá, rá, ô alegria!', ['perto da Catedral de Pouso Alegre', 'pelo mercado', 'na beira do rio', 'pelo teatro', 'na praça do centro']],
  ['#e0ab86', '#d8d8e0', '#b02020', .98, 0, true, 'Ho, ho, vixe, que beleza!', ['perto da Catedral de Franca', 'pelas fábricas de sapato', 'pelo relógio do sol', 'na praça Barão', 'no zoológico']],
  ['#8a5a40', '#f0f0f0', '#c01830', 1.1, 1, false, 'Ho, ho, meu, que correria!', ['pela avenida Paulista', 'no Parque Ibirapuera', 'perto do MASP', 'pela Liberdade', 'no Museu do Ipiranga']],
  ['#eab592', '#fff8e8', '#e03028', .92, 1, false, 'Ho, ho, que calorão!', ['perto dos parques aquáticos', 'pelo museu do folclore', 'debaixo dos laranjais', 'pela praça da Matriz de Olímpia', 'na avenida das águas']],
  ['#c8916a', '#e8e8f0', '#c82838', 1.05, 0, true, 'Ho, ho, uai, sô!', ['pelo Parque do Sabiá', 'pela praça Tubal Vilela', 'perto do mercado municipal', 'pela avenida Rondon', 'no teatro grande']],
  ['#f0c0a0', '#dfe4ec', '#901828', .96, 0, false, 'Ho, ho, de outro mundo!', ['perto da nave do ET', 'pelo centro de Varginha', 'no memorial do ET', 'pela praça do disco voador', 'perto do shopping']]
];
const NOEL_VI = ['uma criança dividindo o lanche', 'um cachorrinho de gorro vermelho', 'uma janela cheia de luzinhas', 'um vovô ensinando a soltar pipa', 'uma menina ajudando a mãe a carregar sacolas', 'um presépio feito de caixa de sapato', 'uma família inteira cantando no carro', 'um menino devolvendo um brinquedo perdido', 'uma rua toda enfeitada pelos vizinhos', 'um abraço que durou um tempão', 'uma cartinha escrita com letra torta', 'um bolo que desandou e virou festa', 'um pai lendo história até dormir', 'uma criança regando uma plantinha', 'um passarinho fazendo ninho no enfeite', 'uma avó costurando uma fantasia', 'duas crianças fazendo as pazes', 'um coral ensaiando com a porta aberta', 'uma menina rezando pelo amigo doente', 'um senhor distribuindo pão quentinho', 'uma bicicleta ganhando laço novo', 'um gato dormindo dentro do presépio', 'uma professora recebendo um desenho', 'um irmão ensinando o outro a amarrar o sapato', 'uma porta aberta para quem não tinha ceia'];
const NOEL_CONSELHO = ['O maior presente não cabe em caixa: é o tempo junto.', 'Quem agradece pelo que tem nunca fica de mãos vazias.', 'Um pedido de desculpa é um presente que demora a estragar.', 'Guarde um abraço para quem está longe.', 'Brinquedo quebra, lembrança boa não.', 'Quando ajudar alguém, não precisa contar para ninguém.', 'Escute as histórias dos mais velhos: elas são um tesouro.', 'Coragem é tentar de novo depois de cair.', 'Natal é o aniversário de Jesus: não esqueça de dar os parabéns.', 'Quem divide a alegria fica com ela em dobro.', 'Amigo de verdade a gente cuida como planta.', 'Peça com o coração e espere com paciência.', 'Errar faz parte: até eu já desci na chaminé errada.', 'Um "bom dia" sorrindo abre qualquer porta.', 'Cuide dos bichos: as minhas renas mandam recado.', 'Ler um livro é viajar sem trenó.', 'Seja gentil mesmo quando ninguém estiver olhando.', 'Família é quem fica quando a festa acaba.', 'Sonho grande se faz com um passinho por dia.', 'Rezar e cantar espantam a tristeza.', 'Doe um brinquedo: ele quer voltar a brincar.', 'Não tenha pressa de crescer, aproveite o dia de hoje.', 'Quando sentir saudade, conte uma história sobre a pessoa.', 'Orgulho pequeno, coração grande.', 'Você já é o presente de muita gente.'];
const NOEL_TCHAU = ['Até o ano que vem! Vou deixar as renas descansarem.', 'Feliz Natal! Cuidado que o meu trenó está estacionado em fila dupla.', 'Vai com Deus, e dê um beijo no Papaleco por mim.', 'Tchau! Se ouvir sinininhos à noite, feche os olhinhos.', 'Feliz Natal! Não esqueça o biscoito perto da janela.', 'Até logo! Vou ali ajeitar o meu gorro.', 'Volte sempre, a casinha é sua.', 'Feliz Natal! Leve esse aceno para casa.', 'Até mais! A rena Mimosa piscou para você.', 'Tchau, pequena luz desta cidade!', 'Feliz Natal! Durma cedo na noite do dia 24.', 'Adeusinho! Vou conferir a lista duas vezes.', 'Que o Menino Jesus abençoe a sua casa.', 'Até o próximo dezembro, minha amiga!', 'Feliz Natal! Abrace quem estiver do seu lado.', 'Tchau! Se crescer mais, vou precisar de um banco maior.', 'Vá em paz, e espalhe alegria.', 'Feliz Natal! Prometo guardar o seu segredo.', 'Até breve! O meu saco está pesado hoje.', 'Feliz Natal! Cante uma música para mim.', 'Tchau! Foi o melhor abraço do dia.', 'Feliz Natal, mocinha de bom coração!', 'Até! Mande lembranças para os avós.', 'Feliz Natal! Seja sempre você.', 'Obrigado por vir me ver, ano após ano.'];
const PRESENTES_NOEL = [   // por idade: de colo, 1-2, 3-5, 6-11, 12-17 e adulta
  ['um mordedor de estrela', 'um chocalho vermelho', 'uma mantinha macia', 'um ursinho de gorro', 'um paninho com guizo', 'um móbile de renas'],
  ['uma bola que apita', 'um jogo de encaixar', 'um livro de bichos', 'um carrinho de puxar', 'um tambor pequeno', 'uma boneca de pano'],
  ['uma caixa de giz de cera', 'um quebra-cabeça do presépio', 'uma fantasia de anjo', 'um regador de jardim', 'uma lanterna colorida', 'um violãozinho'],
  ['uma bicicleta com cestinha', 'um livro de aventuras', 'uma luneta', 'um estojo de pintura', 'um jogo de tabuleiro', 'um par de patins', 'uma máquina de foto de brinquedo', 'um kit de cientista'],
  ['um diário com chave', 'um violão de verdade', 'um livro que ela queria', 'uma mochila de viagem', 'um álbum com fotos da família', 'um fone de ouvido', 'um caderno de desenho grosso', 'uma câmera'],
  ['uma carta dos pais', 'um álbum da infância inteira', 'um livro com dedicatória do Papaleco', 'uma joia de família', 'uma agenda nova', 'uma viagem em família', 'uma caixa de lembranças', 'uma foto de todos juntos', 'uma receita escrita à mão', 'um terço', 'uma muda de árvore', 'um cobertor costurado', 'uma caneta bonita', 'um quadro da cidade']
];
const faixaNoel = () => { const a = idadeAnos(); return a < 1 ? 0 : a < 3 ? 1 : a < 6 ? 2 : a < 12 ? 3 : a < 18 ? 4 : 5; };
function drawNoel(c, x, y, a) {
  const [pele, barba, casaco, , barriga, oculos] = NOEIS[a.noel], w = 12 + barriga * 2, branco = '#ffffff', preto = '#24243a';
  R(c, x - 6, y - 4, 5, 4, preto); R(c, x + 2, y - 4, 5, 4, preto); R(c, x - 5, y - 10, 4, 6, casaco); R(c, x + 2, y - 10, 4, 6, casaco); R(c, x - 5, y - 5, 4, 1, branco); R(c, x + 2, y - 5, 4, 1, branco);
  R(c, x - (w >> 1), y - 24, w + 1, 15, casaco); R(c, x - (w >> 1), y - 11, w + 1, 2, branco); R(c, x - 1, y - 24, 3, 14, branco); R(c, x - (w >> 1), y - 15, w + 1, 3, preto); R(c, x - 2, y - 16, 5, 4, '#f2c230'); R(c, x - 1, y - 15, 3, 2, preto);
  const aceno = (T >> 4) & 1; [-1, 1].forEach(d => { const bx = x + d * ((w >> 1) + 2), cima = d > 0 ? aceno * 4 + 4 : 0; R(c, bx - 1, y - 23 - cima, 3, 10, casaco); R(c, bx - 1, y - 13 - cima * (d > 0 ? 2.4 : 0), 3, 2, branco); R(c, bx - 1, y - 11 - cima * (d > 0 ? 2.6 : 0), 3, 3, '#3a7a4a'); });
  disc(c, x, y - 30, 7, 6, pele); R(c, x - 4, y - 31, 2, 2, preto); R(c, x + 3, y - 31, 2, 2, preto); R(c, x - 5, y - 29, 2, 1, '#f08080'); R(c, x + 4, y - 29, 2, 1, '#f08080');
  if (oculos) { [-5, 2].forEach(d => { R(c, x + d, y - 32, 4, 1, '#c8a030'); R(c, x + d, y - 29, 4, 1, '#c8a030'); R(c, x + d, y - 32, 1, 4, '#c8a030'); R(c, x + d + 3, y - 32, 1, 4, '#c8a030'); }); R(c, x - 1, y - 31, 3, 1, '#c8a030'); }
  disc(c, x, y - 23, 7, 5 + (a.noel % 3), barba); R(c, x - 5, y - 28, 11, 3, barba); R(c, x - 2, y - 26, 5, 1, '#c85a5a'); disc(c, x, y - 29, 1, 1, '#e0907a');
  R(c, x - 7, y - 37, 15, 3, branco); for (let i = 0; i < 6; i++) R(c, x - 5 + i, y - 38 - i, 11 - i * 1.5, 1, casaco); disc(c, x + 7, y - 40, 2, 2, branco); R(c, x - 7, y - 34, 2, 7, barba); R(c, x + 6, y - 34, 2, 7, barba);
}
// a casinha dele: telhado, parede e enfeites mudam com o ano
function drawCasinhaNoel(c, x, y, k = 1, cidade = -1) {
  const t = temaDoAno()[1], i = yi() + cidade + 1, parede = ['#fff4e0', '#e8f4ff', '#f8e0e0', '#e8f8e0', '#f4e8ff', '#ffe8c8'][i % 6], telhado = ['#c8202c', '#2f7a44', '#3a5ab8', '#8a4a2a', '#7a3a8a'][i % 5];
  c.save(); c.translate(x, y); c.scale(k, k);
  R(c, -17, -24, 34, 24, '#24243a'); R(c, -16, -23, 32, 23, parede);
  if (i % 2) for (let b = -18; b < -2; b += 5) R(c, -16, b, 32, 1, 'rgba(120,80,50,.25)');
  for (let n = 0; n < 12; n++) R(c, -20 + n * 1.7, -24 - n, 40 - n * 3.4, 1, telhado); R(c, -20, -25, 40, 2, '#ffffff'); R(c, -1, -38, 2, 3, '#ffffff');
  R(c, -5, -14, 10, 14, '#7a4628'); R(c, 2, -7, 2, 2, '#f2c230'); [-13, 7].forEach(a => { R(c, a, -17, 7, 7, '#24243a'); R(c, a + 1, -16, 5, 5, (T >> 5) & 1 ? '#ffe890' : '#f8d860'); R(c, a + 3, -16, 1, 5, '#24243a'); });
  disc(c, 0, -19, 3, 3, i % 3 ? '#2f7a44' : telhado); disc(c, 0, -19, 1, 1, parede); R(c, -1, -17, 3, 1, '#c8202c');
  for (let n = 0; n < 7; n++) forma(c, -15 + n * 5, -23, t[n % t.length]);
  if (i % 3 === 0) { disc(c, 21, -5, 5, 5, '#ffffff'); disc(c, 21, -13, 3, 3, '#ffffff'); R(c, 18, -18, 7, 2, '#24243a'); R(c, 20, -14, 1, 1, '#24243a'); R(c, 22, -14, 1, 1, '#24243a'); }
  else if (i % 3 === 1) { R(c, 19, -6, 4, 6, '#7a5030'); for (let n = 0; n < 12; n++) R(c, 21 - n * .6, -18 + n, 1 + n * 1.2, 1, '#2f7a44'); forma(c, 21, -22, '#f8d048', 0); }
  else [[18, t[0]], [23, t[1]]].forEach(([a, q]) => { R(c, a - 2, -8, 6, 8, q); R(c, a, -8, 2, 8, '#ffffff'); });
  c.restore();
}
const noelFeito = k => !!(S.progr && S.progr['noel' + k] === anoDaFesta());
async function visitarNoel(k) {
  const n = k + 1, N = NOEIS[n], cidade = CIDADE_NOEL(k), lugar = doAno(N[7]);
  const noel = { x: 98, id: 'noel', custom: 'noel', noel: n, nm: 'PAPAI NOEL', sz: N[3] };
  await cena('praca', [noel, actor('mamaleca', 140), actor('papaleco', 176)], 216, async () => {
    place.progr = 'noel'; place.noel = k;
    try {
      const quem = { who: 'PAPAI NOEL' }, antes = S.progr && Object.keys(S.progr).includes('noel' + k);
      await say(N[6] + ' Olha quem chegou na casinha do Noel de ' + cidade + (antes ? '! Como você cresceu!' : '!'), quem);
      await say('Vindo para cá, passei ' + lugar + ' e vi ' + doAno(NOEL_VI, n * 3 - 3 + 25) + '.', quem);
      const f = faixaNoel(), pedidos = [['Puxar a barba', 'Segurar o dedo dele', 'Dar um sorriso'], ['Dar um abraço', 'Mostrar o dodói', 'Dar tchau'], ['Contar o que quer', 'Cantar uma música', 'Perguntar das renas'], ['Entregar a cartinha', 'Perguntar do Polo Norte', 'Contar que ajudou em casa'], ['Agradecer por tudo', 'Pedir pela família', 'Tirar uma foto'], ['Lembrar de quando era pequena', 'Levar brinquedos para doar', 'Tirar uma foto']][f];
      const i = await choose(pedidos, { cols: 1, cancel: false, prompt: 'O que a Lilívia faz?' }); sfx('good'); burst('heart', 6, 130, 60);
      await say([N[6] + ' Ai, a minha barba! Essa tem força.', 'Que coisa mais linda! Guardei esse momento no meu coração.', 'Vou anotar no meu caderninho, com letra caprichada.', 'Assim o velhinho se emociona... Obrigado!'][(i + yi() + n) % 4], quem);
      await say(doAno(NOEL_CONSELHO, n * 4), quem);
      const presente = doAno(PRESENTES_NOEL[f], n);
      place.presente = T; sfx('grow'); burst('star', 10, 110, 60); await say('E este presente é seu: ' + presente + '!', quem);
      await say(doAno(NOEL_TCHAU, n * 2), quem);
    } finally { place.progr = null; place.presente = null; }
  });
  add({ diversao: 30, carinho: 20 });
  if (!noelFeito(k)) { (S.progr = S.progr || {})['noel' + k] = anoDaFesta(); S.stars += 5; sfx('grow'); await say('Visita ao Papai Noel de ' + cidade + ': 5 estrelinhas! ★'); }
  save();
}
const natalNaPraca = () => { const d = hojeDela(); return d.getMonth() === 11 && d.getDate() <= 26; };
const noelDaqui = k => async () => {
  if (!natalNaPraca() || noelFeito(k)) return;
  await say('Olha, a casinha do Papai Noel de ' + CIDADE_NOEL(k) + '!', { who: 'MAMALECA' });
  if (await choose(['Visitar o Papai Noel', 'Depois'], { cols: 1, prompt: 'Vamos?' }) === 0) await visitarNoel(k);
};
{ const alvo = [['praca', -1]].concat(AS_PRACAS.map((p, i) => ['pc_' + i, NOME_CIDADE.indexOf(CIDADE_DO_PONTO[cidadeDoPedaco(p[0])])]));
  alvo.forEach(([id, k]) => { const antes = PLACES[id]; if (antes) PLACES[id] = async function () { depoisDasPessoas(noelDaqui(k)); await antes(); }; });
}
PROGRAMAS.unshift({ id: 'noel-1', nome: 'Visitar o Papai Noel', quando: () => natalNaPraca(), oi: 'A casinha do Papai Noel chegou na praça. Vamos visitar?', proprio: true, f: () => visitarNoel(-1) });

// ---------- o tema do ano nas festas ----------
{ const antes = fazerPrograma;
  fazerPrograma = async function (p) {
    if (p.proprio) return p.f();
    await antes(p); const extra = extraDaIdade(p.id);
    if (extra) await say(extra);
    await say(doAno(MOMENTOS_ANO, PROGRAMAS.indexOf(p)) + ' O tema da festa foi "' + temaDoAno()[0] + '".');
  };
  const festa = fazerFesta;
  fazerFesta = async function (x, valendo) { await festa(x, valendo); await say(doAno(MOMENTOS_ANO, 13 + x.id.length) + ' O tema da festa foi "' + temaDoAno()[0] + '".'); };
  const enfeitar = drawDecor;   // em casa, o enfeite do ano pendurado nos cantos
  drawDecor = function (c, id) { enfeitar(c, id); const cores = temaDoAno()[1]; [18, 44, 70, 170, 196, 222].forEach((x, i) => { const y = 14 + (i % 2) * 4; R(c, x, 0, 1, y, '#b8a898'); forma(c, x, y, cores[i % cores.length]); }); };
}
