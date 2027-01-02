'use strict';
// ===== Festas nas cidades e em família: luzes, símbolos e os programas de época, cada um no jeito da idade dela =====

// ---------- o pisca-pisca das ruas (de dia e de noite) ----------
const LUZES = [], CORES_LUZ = ['#ff4a5a', '#ffe04a', '#4ad8ff', '#6aff8a'];
const temLuz = ef => ef === 'natal' || ef === 'anonovo';
function luzinha(x, y) { LUZES.push([x, y]); }
function drawLuzes(c, left, top) {
  if (!temLuz(enfeiteAgora())) return; const noite = isNight(), passo = T >> 4;
  LUZES.forEach(([x, y], i) => {
    if (x < left - 4 || x > left + W + 4 || y < top - 4 || y > top + EX + 116) return;
    const q = (i + passo) % 4, k = CORES_LUZ[q];
    if ((i + passo) % 3 === 0) { R(c, x, y, 2, 2, '#5a5a6a'); return; }   // apagada
    if (noite) disc(c, x + 1, y + 1, 3, 3, ['rgba(255,74,90,.35)', 'rgba(255,224,74,.35)', 'rgba(74,216,255,.35)', 'rgba(106,255,138,.35)'][q]);
    R(c, x, y, 2, 2, k);
  });
}

// ---------- símbolos ----------
function drawCruz(c, x, y) { R(c, x - 1, y - 22, 3, 22, '#7a4a28'); R(c, x - 7, y - 17, 15, 3, '#7a4a28'); R(c, x - 6, y - 16, 3, 7, '#ffffff'); R(c, x + 4, y - 16, 3, 7, '#ffffff'); R(c, x - 4, y - 15, 9, 2, '#ffffff'); }
function drawCristo(c, x, y) {   // Jesus ressuscitado: túnica branca, braços abertos e a luz atrás
  disc(c, x, y - 16, 11, 13, 'rgba(255,228,120,.55)'); disc(c, x, y - 22, 6, 6, '#ffe890');
  R(c, x - 4, y - 2, 9, 2, '#8a8a94');
  for (let i = 0; i < 13; i++) R(c, x - 2 - (i >> 2), y - 15 + i, 5 + (i >> 2) * 2, 1, '#fffaf0');
  R(c, x - 8, y - 14, 17, 2, '#fffaf0'); R(c, x - 9, y - 14, 2, 2, '#e0ab86'); R(c, x + 8, y - 14, 2, 2, '#e0ab86'); R(c, x - 1, y - 15, 2, 10, '#c83a3a');
  disc(c, x, y - 19, 3, 3, '#e0ab86'); R(c, x - 3, y - 22, 7, 2, '#5a3420'); R(c, x - 3, y - 20, 1, 4, '#5a3420'); R(c, x + 3, y - 20, 1, 4, '#5a3420'); R(c, x - 2, y - 17, 5, 2, '#5a3420');
}
function drawPresepio(c, x, y) {
  R(c, x - 13, y - 14, 2, 14, '#8a5a38'); R(c, x + 12, y - 14, 2, 14, '#8a5a38'); for (let i = 0; i < 7; i++) R(c, x - 2 - i * 2.4, y - 21 + i, 5 + i * 4.8, 1, '#c89050');
  R(c, x - 1, y - 27, 3, 5, '#ffe04a'); R(c, x - 2, y - 26, 5, 3, '#ffe04a');
  [[-8, '#8a3a3a'], [8, '#3a6ab0']].forEach(([a, k]) => { R(c, x + a - 3, y - 9, 6, 9, k); disc(c, x + a, y - 11, 2, 2, '#e0ab86'); R(c, x + a - 2, y - 14, 5, 2, '#5a3420'); });
  R(c, x - 4, y - 3, 9, 3, '#d8b060'); R(c, x - 2, y - 5, 5, 3, '#ffffff'); disc(c, x, y - 6, 1, 1, '#f0c0a0'); disc(c, x, y - 7, 3, 3, 'rgba(255,228,120,.45)');
}
function carrinhoDeAlgodao(c, x, y) {
  R(c, x - 8, y - 9, 16, 7, '#e84a7a'); R(c, x - 8, y - 9, 16, 2, '#ffffff'); disc(c, x - 5, y - 1, 2, 2, '#24243a'); disc(c, x + 5, y - 1, 2, 2, '#24243a');
  [[-6, -14, '#f8a8d0'], [1, -17, '#a8d8f8'], [7, -13, '#f8a8d0']].forEach(([a, b, k]) => { R(c, x + a, y + b, 1, -b - 8, '#e8e0d0'); disc(c, x + a, y + b - 2, 4, 4, k); disc(c, x + a - 1, y + b - 3, 2, 2, '#ffffff'); });
}
function vendedorDeBaloes(c, x, y) {
  R(c, x - 3, y - 11, 7, 7, '#3a8ae0'); R(c, x - 3, y - 4, 3, 4, '#3a3a5a'); R(c, x + 1, y - 4, 3, 4, '#3a3a5a'); disc(c, x, y - 14, 3, 3, '#c8916a'); R(c, x - 3, y - 18, 7, 2, '#e8404a'); R(c, x + 4, y - 11, 2, 4, '#c8916a');
  [[3, -28, '#f0606a'], [10, -32, '#5aa8e8'], [15, -25, '#f8c830'], [8, -22, '#6ac86a']].forEach(([a, b, k]) => { R(c, x + 5 + (a - 5) / 2, y + b + 5, 1, -b - 14, '#8a8294'); disc(c, x + a, y + b, 3, 4, k); R(c, x + a - 1, y + b - 2, 1, 2, '#ffffff'); });
}

// ---------- os programas de época ----------
const idadeFesta = () => ageM() < 12 ? 0 : ageM() < 36 ? 1 : 2;   // de colo, pequena, criança
const ateAPascoa = d => Math.round((pascoa(d.getFullYear()) - dt(d.getFullYear(), d.getMonth() + 1, d.getDate())) / 864e5);
const naIdadeDela = L => L[idadeFesta()];
const digo = (L, who) => say(naIdadeDela(L), who ? { who } : undefined);
async function escolha(prompt, ops) { const i = await choose(ops.map(o => o[0]), { cols: 1, cancel: false, prompt }); sfx('good'); burst('heart', 5, 140, 60); await say(ops[i][1]); }
const cenaDeEpoca = (bg, gente, lx, progr, f) => cena(bg, gente, lx, async () => { place.progr = progr; try { await f(); } finally { place.progr = null; } });
const FAMILIA = () => [actor('mamaleca', 40), actor('papaleco', 92)];
const PROGRAMAS = [
  { id: 'bloco', nome: 'Bloco na praça', quando: d => ehCarnaval(d), oi: 'É Carnaval! O bloco está passando na praça. Vamos ver?', f: () => cenaDeEpoca('praca', [actor('thamirez', 30), actor('bruno', 72), actor('mamaleca', 116), actor('papaleco', 152)], 200, 'bloco', async () => {
    await digo(['A Lilívia olhou o bloco do colo, de olhos bem abertos. Cada batuque, um susto e um sorriso.', 'A Lilívia bateu o pezinho no ritmo e jogou confete em quem passava.', 'A Lilívia puxou o bloco com fantasia e tudo, cantando a marchinha inteira!']);
    await escolha('O que a Lilívia faz?', naIdadeDela([[['Ouvir a marchinha', 'Os olhinhos seguiram o tambor até o fim da rua.'], ['Ganhar um confete', 'Um confete pousou no nariz. Espirro de Carnaval!']], [['Jogar confete', 'Confete para todo lado, inclusive na barba do Papaleco!'], ['Dançar no colo', 'Rodou, rodou, e pediu de novo.']], [['Puxar o bloco', 'Todo mundo seguiu a rainha do bloquinho!'], ['Tocar pandeiro', 'Tum, tchi, tum! A banda pediu para ela ficar.']]])); }) },
  { id: 'ramos', nome: 'Procissão de Ramos', quando: d => { const n = ateAPascoa(d); return n >= 7 && n <= 13; }, oi: 'É semana de Ramos. A procissão vai sair da Igreja São Pedro. Vamos?', f: () => cenaDeEpoca('saopedro', [actor('padre', 34), actor('voinha', 78), actor('mamaleca', 118), actor('papaleco', 154)], 204, 'ramos', async () => {
    await say('Domingo de Ramos: a gente lembra quando Jesus entrou em Jerusalém e o povo o recebeu com ramos.', { who: 'PADRE RHILTON' });
    await say('Hosana ao Filho de Davi! Levantem os ramos e vamos caminhar.', { who: 'PADRE RHILTON' });
    await digo(['No colo da Mamaleca, a Lilívia segurou a pontinha de um ramo e não queria soltar.', 'A Lilívia andou um pedacinho balançando o raminho: "sana, sana!"', 'A Lilívia levou o próprio ramo e cantou "Hosana" a procissão inteira.']);
    await escolha('Durante a procissão', [['Balançar o ramo', 'O ramo subiu bem alto. A Voinha se emocionou.'], ['Cantar junto', 'Uma vozinha se juntou ao coro. O padre sorriu.']]);
    await say('Levem o ramo bento para casa. Que ele lembre a paz.', { who: 'PADRE RHILTON' }); }) },
  { id: 'ressurreicao', nome: 'Missa de Páscoa', quando: d => { const n = ateAPascoa(d); return n >= 0 && n <= 6; }, oi: 'É Páscoa! Jesus ressuscitou. Vamos à missa?', f: async () => {
    await cenaDeEpoca('saopedro', [actor('padre', 66), actor('voinha', 108), actor('mamaleca', 150)], 204, 'ressurreicao', async () => {
      await say('Aleluia! Hoje é o dia mais alegre da nossa fé: Jesus ressuscitou!', { who: 'PADRE RHILTON' });
      await digo(['A Lilívia ouviu o sino repicar e abriu o maior sorriso.', 'A Lilívia apontou para a imagem de Jesus e mandou um beijinho.', 'A Lilívia perguntou por que o sino está tão feliz. "Porque a vida venceu", disse a Mamaleca.']);
      await missa(); await say('Feliz Páscoa, minha família!', { who: 'PADRE RHILTON' }); }); } },
  { id: 'anonovo', nome: 'Missa de Ano-Novo', quando: d => (d.getMonth() === 11 && d.getDate() >= 27) || (d.getMonth() === 0 && d.getDate() <= 3), oi: 'Ano novo começando. Vamos agradecer na missa?', f: async () => {
    await cenaDeEpoca('saopedro', [actor('padre', 34), actor('mamaleca', 90), actor('papaleco', 130)], 196, 'anonovo', async () => {
      await say('No primeiro dia do ano, a Igreja celebra Maria, Mãe de Deus, e reza pela paz.', { who: 'PADRE RHILTON' });
      await digo(['A Lilívia cochilou no ombro do Papaleco, em paz.', 'A Lilívia juntou as mãozinhas, do jeito dela.', 'A Lilívia fez um pedido baixinho para o ano que começa.']);
      await missa(); }); } },
  { id: 'presepio', nome: 'Montar o presépio', quando: d => d.getMonth() === 11 && d.getDate() <= 26, oi: 'Natal chegando. Vamos montar o presépio juntos?', f: () => cenaDeEpoca('casa', [actor('voinha', 20), actor('mamaleca', 60), actor('papaleco', 100)], 218, 'presepio', async () => {
    await say('O presépio conta a noite em que Jesus nasceu, simples, numa estrebaria.', { who: 'VOINHA EDNA' });
    for (const [peca, fala] of [['Maria e José', 'Maria e José, bem pertinho um do outro.'], ['A manjedoura', 'A caminha de palha ficou pronta para o Menino.'], ['A estrela', 'A estrela lá no alto, mostrando o caminho!']]) { await choose(['Colocar: ' + peca], { cols: 1, cancel: false, prompt: 'Próxima peça' }); sfx('good'); burst('star', 4, 180, 50); await say(fala); }
    await digo(['A Lilívia olhou a estrela brilhando até os olhinhos pesarem.', 'A Lilívia quis dar a chupeta para o Menino Jesus.', 'A Lilívia explicou para a boneca quem é cada um do presépio.']); }) },
  { id: 'amigooculto', nome: 'Amigo oculto', quando: d => d.getMonth() === 11 && d.getDate() <= 26, oi: 'Hoje tem amigo oculto com a família. Vamos brincar?', f: () => cenaDeEpoca('casa', [actor('voinha', 22), actor('wandinho', 60), actor('thamirez', 98), actor('bruno', 136)], 194, 'amigo', async () => {
    const quem = pick(['voinha', 'wandinho', 'thamirez', 'bruno']), nome = PEOPLE[quem].nm;
    await digo(['A Mamaleca ajudou: a Lilívia amassou o papelzinho e saiu um nome.', 'A Lilívia enfiou a mão no saquinho e puxou um papel.', 'A Lilívia tirou o papel, leu e fez cara de segredo.']);
    await say('Psiu! O amigo oculto da Lilívia é: ' + nome + '. Não conta!', { who: 'MAMALECA' });
    await escolha('Que presente ela dá?', [['Um desenho', nome + ' adorou o desenho e já pendurou na parede.'], ['Um abraço apertado', nome + ' disse que foi o melhor presente da noite.'], ['Um enfeite feito à mão', nome + ' colocou o enfeite na árvore, no lugar mais alto.']]);
    const presente = pick(['um livrinho de histórias', 'um ursinho de pelúcia', 'uma caixinha de música', 'uma bola colorida']);
    await say('Agora é a vez da Lilívia ganhar! Quem tirou o nome dela entregou ' + presente + '.'); }) },
  { id: 'natalmissa', nome: 'Missa de Natal', quando: d => d.getMonth() === 11 && d.getDate() >= 18 && d.getDate() <= 26, oi: 'É Natal! Vamos à missa ver o Menino Jesus?', f: async () => {
    await cenaDeEpoca('saopedro', [actor('padre', 66), actor('mamaleca', 108), actor('papaleco', 150)], 204, 'natalmissa', async () => {
      await say('Glória a Deus nas alturas! Hoje nasceu o Salvador.', { who: 'PADRE RHILTON' });
      await digo(['A Lilívia dormiu embalada pelo canto, como o Menino na manjedoura.', 'A Lilívia quis ver de perto o bebê do presépio.', 'A Lilívia cantou "Noite Feliz" do começo ao fim.']);
      await missa(); }); } },
  { id: 'quermesse', nome: 'Quermesse', quando: d => d.getMonth() === 5, oi: 'Tem quermesse na praça, com bandeirinha e sanfona. Vamos?', f: () => cenaDeEpoca('praca', [actor('bisavo', 52), actor('voinha', 90), actor('mamaleca', 128), actor('papaleco', 164)], 206, 'quermesse', async () => {
    await digo(['A Lilívia ficou no colo vendo a fogueira de longe e as bandeirinhas balançando.', 'A Lilívia dançou de chapéu de palha e bateu palma para o sanfoneiro.', 'A Lilívia entrou na quadrilha e comandou: "olha a chuva!"']);
    await escolha('O que fazer na quermesse?', naIdadeDela([[['Ver as bandeirinhas', 'Cada cor ganhou um "aaah".'], ['Ouvir a sanfona', 'Ela mexeu as perninhas no ritmo.']], [['Pescaria', 'Pescou um patinho amarelo!'], ['Dançar', 'Rodopiou até cair sentada, rindo.']], [['Pescaria', 'Fisgou o peixe dourado e ganhou prêmio!'], ['Correio elegante', 'Mandou um bilhete para o Papaleco: "te amo".']]])); }) },
  { id: 'desfile', nome: 'Desfile de 7 de Setembro', quando: d => d.getMonth() === 8 && d.getDate() <= 7, oi: 'É 7 de Setembro, tem desfile na praça. Vamos ver?', f: () => cenaDeEpoca('praca', [actor('wandinho', 40), actor('mamaleca', 96), actor('papaleco', 138)], 196, 'desfile', async () => {
    await say('Dia da Independência do Brasil. Lá vem a fanfarra!', { who: 'PAPALECO' });
    await digo(['A Lilívia arregalou os olhos com o bumbo e se aconchegou no colo.', 'A Lilívia balançou a bandeirinha verde e amarela.', 'A Lilívia marchou ao lado da fanfarra, toda séria.']);
    await escolha('Durante o desfile', [['Acenar', 'A fanfarra acenou de volta!'], ['Bater palmas', 'Clap, clap! Ela não perdeu uma fileira.']]); }) },
  { id: 'doce', nome: 'Dia das Crianças na praça', quando: d => d.getMonth() === 9 && d.getDate() >= 6 && d.getDate() <= 12, oi: 'A praça está cheia de balões e algodão doce. Vamos passear?', f: () => cenaDeEpoca('praca', [actor('mamaleca', 82), actor('papaleco', 126)], 178, 'doce', async () => {
    await digo(['A Lilívia só olhou o algodão doce: parecia uma nuvem. Açúcar, só depois dos 2 anos.', ageM() < 24 ? 'A Lilívia quis o algodão doce, mas ganhou um balão. Açúcar, só depois dos 2 anos.' : 'A Lilívia provou o algodão doce e ficou com bigode cor-de-rosa.', 'A Lilívia escolheu o algodão azul e dividiu com o Papaleco.']);
    await escolha('Qual balão?', [['O vermelho', 'O balão vermelho foi amarrado no carrinho, bem firme.'], ['O azul', 'Azul da cor do céu. Ela não tirou os olhos.'], ['O amarelo', 'O amarelo quase fugiu! O Papaleco pulou e pegou.']]); }) }
];
const anoDoPrograma = p => p.id === 'anonovo' ? anoDaArvore() : hojeDela().getFullYear();
const programasDeAgora = () => PROGRAMAS.filter(p => p.quando(hojeDela()));
const programaFeito = p => !!(S.progr && S.progr[p.proprio ? 'noel-1' : p.id] === anoDoPrograma(p));
async function fazerPrograma(p) {
  const ano = anoDoPrograma(p), novo = !programaFeito(p);
  await p.f(); add({ diversao: 24, carinho: 20 });
  if (novo) { (S.progr = S.progr || {})[p.id] = ano; S.stars += 5; sfx('grow'); burst('star', 10, 150, 60); await say(p.nome + ': a Lilívia ganhou 5 estrelinhas! ★'); }
  save();
}
// de manhã, um convite por dia enquanto a época durar
{ const antes = diaNovo;
  diaNovo = async function () {
    await antes(); if ((QS.has('meses') && !QS.has('data')) || S.sick || S.progVisto === S.dia) return;
    const p = programasDeAgora().find(x => !programaFeito(x)); if (!p) return;
    S.progVisto = S.dia; save(); sfx('good'); await say(p.oi, { who: 'MAMALECA' });
    const i = await choose(['Vamos!', 'Agora não'], { cols: 1, prompt: p.nome }); if (i === 0) await fazerPrograma(p); else await say('Tudo bem! Fica em MAIS > Datas especiais.');
  };
}

// ---------- o que aparece na cena de cada programa ----------
function ampliado(c, x, y, k, desenho) { c.save(); c.translate(x, y); c.scale(k, k); desenho(c, 0, 0); c.restore(); }
{ const antes = drawPlace;
  drawPlace = function (c) {
    antes(c); const p = place.progr; if (!p || place.bg === 'missa') return;
    const bandeiras = cores => { for (let i = 0; i < 27; i++) { const x = i * 9, y = 6 + Math.round(Math.sin(i / 26 * Math.PI) * 8), k = i % 2 ? temaDoAno()[1][(i >> 1) % 3] : cores[(i >> 1) % cores.length]; R(c, x, y, 9, 1, '#8a7a6a'); forma(c, x + 4, y + 1, k); } };
    if (p === 'bloco') { bandeiras(CORES_FESTA.carnaval); for (let i = 0; i < 40; i++) R(c, (i * 47) % 238, (i * 31 + T) % 108, 2, 2, CORES_FESTA.carnaval[i % 4]); }
    if (p === 'ramos') place.actors.map(a => a.x).concat(place.lx).forEach((x, i) => { const b = Math.round(Math.sin(T / 12 + i) * 2), px = x + 13, y = 78 + b; R(c, px, y - 18, 1, 24, '#6a8a3a'); for (let k = 0; k < 6; k++) { R(c, px - 6 + k, y - 18 + k * 3, 6 - k, 2, '#3f9a4a'); R(c, px + 1, y - 17 + k * 3, 6 - k, 2, '#55b85a'); } });
    if (p === 'ressurreicao') { ampliado(c, 24, 100, 2, drawCristo); [[4, '#ffffff'], [36, '#f8d048']].forEach(([x, k]) => { for (let i = 0; i < 4; i++) disc(c, x + i * 3, 102 - (i & 1) * 3, 2, 2, k); }); }
    if (p === 'natalmissa') ampliado(c, 24, 102, 1.6, drawPresepio);
    if (p === 'presepio') { R(c, 130, 84, 58, 4, '#a87a50'); R(c, 134, 88, 3, 18, '#7a4628'); R(c, 181, 88, 3, 18, '#7a4628'); ampliado(c, 159, 84, 1.6, drawPresepio); }
    if (p === 'amigo') [[170, '#e84a5a', '#ffe04a'], [214, '#4a8ae0', '#ffffff']].forEach(([x, a, b]) => presenteBox(c, x, 106, a, b));
    if (p === 'quermesse') { bandeiras(CORES_FESTA.junina); R(c, 6, 100, 30, 5, '#7a5030'); disc(c, 21, 90 + ((T >> 3) & 1), 9, 12, '#f07820'); disc(c, 21, 93, 5, 8, '#f8d040'); }
    if (p === 'noel') { drawCasinhaNoel(c, 34, 104, 1.8, place.noel); if (place.presente) { const s = Math.min(1, (T - place.presente) / 24); presenteBox(c, 108 + Math.round(s * 78), 104 - Math.round(Math.sin(s * Math.PI) * 30), temaDoAno()[1][0], '#ffffff', 16); } }
    if (p === 'desfile') { bandeiras(CORES_FESTA.patria); place.actors.forEach(a => { R(c, a.x + 11, 66, 1, 18, '#8a7a6a'); R(c, a.x + 12, 66, 12, 8, '#1f9a4a'); R(c, a.x + 15, 68, 6, 4, '#f8d020'); R(c, a.x + 17, 69, 2, 2, '#2a4ab0'); }); }
    if (p === 'doce') { ampliado(c, 14, 108, 2, vendedorDeBaloes); ampliado(c, 220, 106, 1.8, carrinhoDeAlgodao); }
  };
}
