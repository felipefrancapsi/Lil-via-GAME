'use strict';
// ===== A Igreja São Pedro, o Padre Rhilton e os presentes dos tios =====

PEOPLE.padre = { skin: '#e0ab86', hair: '#33241c', style: 'short', beard: 'rala', glasses: '#8a8a94', top: '#f6f4ec', bottom: '#f6f4ec', skirt: true, longo: true, ml: true, shoe: '#22222a', casula: '#f2e8cc', estola: '#b8a44c', gordo: true, wave: true, nm: 'PADRE RHILTON', sz: 0.86 };
ID_DE['PADRE RHILTON'] = 'padre';
QUEM['PADRE RHILTON'] = ['o', 'Padre Rhilton', 'carinho']; FIGURAS.push('PADRE RHILTON');
SEGREDOS['PADRE RHILTON'] = 'Um segredo: quando você bate palma no canto, o coral canta até mais bonito.';
FALAS['PADRE RHILTON'] = `Que alegria ver você por aqui! A igreja fica mais iluminada.
Deus te abençoe, minha pequena amiga.
Você veio de laço novo? Está muito bonita!
A casa de Deus é casa de família. Pode entrar sempre.
Quando eu canto, quero ouvir você cantando comigo.
Bateu palma? Então o coral está aprovado!
Vamos fazer juntos o sinal da cruz, bem devagarinho?
Rezar é conversar com o Papai do Céu. Pode conversar do seu jeito.
Um abraço de paz para você e para a sua família.
Cuide bem do Papaleco e da Mamaleca, está bem?
Hoje o sino tocou mais alegre. Acho que ele viu você chegar.
Uma risada de criança é uma oração bonita.
Quer me ajudar a guardar os folhetos? Um de cada vez, sem pressa.
Obrigado pela visita! Volte no domingo.
A velinha acesa lembra que a gente pode levar luz para os outros.
Ser gentil é o jeito mais bonito de rezar.
24+|Sabe dizer "amém"? Muito bem! Falou melhor que muito adulto.
n|Antes de dormir, agradeça uma coisa boa do dia. Eu agradeço a sua visita.`.split('\n');
MAIS_ACOES['PADRE RHILTON'] = [];
FALAS['TIO MATHEUS'].push('Tio bom é tio que chega com presente. E eu sou um tio muito bom!');
FALAS['TIA AMÁLIA'].push('Vi uma coisinha na loja e era a sua cara. Claro que comprei!');
FALAS['MARY'].push('Eu escolhi o seu presente. A minha mãe só pagou.');

// ---------- os presentes: toda vez que encontrar os tios e a Mary ----------
const PRESENTES_TIOS = [['bola', 'uma bola colorida'], ['livrinho', 'um livrinho de histórias'], ['urso', 'um ursinho de pelúcia'], ['boneca', 'uma bonequinha'], ['tiara', 'uma tiara'], ['pulseira', 'uma pulseirinha'], ['giz', 'uma caixa de giz de cera'], ['vestido', 'um vestidinho'], ['caixinha', 'uma caixinha de música'], ['paninho', 'um paninho bem macio'], ['quebra', 'um quebra-cabeça'], ['totó', 'um cachorrinho de pelúcia igual à Luna']];
const PRESENTE_EXTRA = {
  bola(c, x, y) { disc(c, x, y - 6, 6, 6, '#e8404a'); R(c, x - 6, y - 7, 13, 2, '#fff'); R(c, x - 1, y - 12, 2, 13, '#3a8ae0'); },
  livrinho(c, x, y) { R(c, x - 7, y - 11, 14, 11, '#3a8ae0'); R(c, x - 1, y - 11, 2, 11, '#1a4a8a'); R(c, x + 2, y - 8, 3, 3, '#f8d040'); },
  urso(c, x, y) { disc(c, x, y - 5, 5, 5, '#b07848'); disc(c, x, y - 12, 4, 4, '#b07848'); disc(c, x - 3, y - 16, 2, 2, '#b07848'); disc(c, x + 3, y - 16, 2, 2, '#b07848'); R(c, x - 2, y - 13, 1, 1, '#201008'); R(c, x + 2, y - 13, 1, 1, '#201008'); disc(c, x, y - 10, 2, 1, '#e8c8a0'); },
  boneca(c, x, y) { R(c, x - 3, y - 8, 7, 8, '#e8609a'); disc(c, x, y - 11, 3, 3, '#f0c0a0'); R(c, x - 4, y - 15, 9, 3, '#8a4a2a'); R(c, x - 2, y - 12, 1, 1, '#201008'); R(c, x + 2, y - 12, 1, 1, '#201008'); },
  tiara(c, x, y) { R(c, x - 7, y - 4, 14, 2, '#f2c230'); [-5, 0, 5].forEach((a, i) => R(c, x + a - 1, y - 8 - (i === 1 ? 2 : 0), 3, 4 + (i === 1 ? 2 : 0), '#f2c230')); R(c, x, y - 9, 1, 2, '#e8404a'); },
  pulseira(c, x, y) { for (let i = 0; i < 10; i++) disc(c, x + Math.round(Math.cos(i / 10 * 6.283) * 6), y - 5 + Math.round(Math.sin(i / 10 * 6.283) * 4), 1, 1, ['#e8404a', '#f8d040', '#3a8ae0'][i % 3]); },
  giz(c, x, y) { R(c, x - 7, y - 8, 14, 8, '#f8a030'); ['#e8404a', '#3a8ae0', '#3ab070', '#a05ad8'].forEach((k, i) => R(c, x - 6 + i * 3, y - 13, 2, 6, k)); },
  vestido(c, x, y) { R(c, x - 3, y - 13, 6, 5, '#f48ab4'); for (let i = 0; i < 8; i++) R(c, x - 3 - (i >> 1), y - 8 + i, 6 + (i >> 1) * 2, 1, '#f48ab4'); R(c, x - 3, y - 9, 6, 1, '#fff'); },
  caixinha(c, x, y) { R(c, x - 6, y - 7, 12, 7, '#8a5a38'); R(c, x - 6, y - 10, 12, 3, '#a87a50'); disc(c, x, y - 14, 2, 3, '#f8c8e0'); R(c, x + 6, y - 16, 2, 2, '#24243a'); R(c, x + 7, y - 19, 1, 4, '#24243a'); },
  paninho(c, x, y) { R(c, x - 7, y - 7, 14, 7, '#bfe4f8'); R(c, x - 7, y - 7, 14, 2, '#fff'); R(c, x - 4, y - 4, 2, 2, '#f8c8e0'); R(c, x + 3, y - 3, 2, 2, '#f8c8e0'); },
  quebra(c, x, y) { [['#e8404a', -7, -12], ['#3a8ae0', 0, -12], ['#f8d040', -7, -6], ['#3ab070', 0, -6]].forEach(([k, a, b]) => R(c, x + a, y + b, 7, 6, k)); R(c, x - 1, y - 9, 3, 3, '#e8404a'); },
  'totó'(c, x, y) { drawLuna(c, x, y, 0); }
};
Object.assign(PRESENTE_NOME, Object.fromEntries(PRESENTES_TIOS.map(([id, nome]) => [id, nome.replace(/^uma? /, m => m === 'um ' ? 'o ' : 'a ')])));
const ENTREGAS = [['TIO MATHEUS', 'Acha que o tio ia chegar de mão vazia? Nunca! Toma, é seu.'], ['TIA AMÁLIA', 'Trouxe um presentinho para o meu amor. Abre, abre!'], ['MARY', 'Prima, fecha os olhos... pode abrir! Fui eu que escolhi.']];
async function presenteDosTios() {
  if (place.ganhouTios) return; place.ganhouTios = true;   // um por visita
  const [id, nome] = sortear('presente_tios', PRESENTES_TIOS), [who, fala] = sortear('entrega_tios', ENTREGAS);
  await say(fala, { who });
  let t0 = T;
  overlay = c => {
    const aberto = T - t0 > 14, x = 120, y = 74;
    disc(c, x, y - 16, 34, 30, '#fff8d8'); if (aberto) { c.save(); c.translate(x, y); c.scale(2, 2); drawPresente(c, id, 0, 0); c.restore(); }
    else { const b = (T & 2) ? 2 : -2; R(c, x - 18 + b, y - 28, 36, 28, '#e8404a'); R(c, x - 4 + b, y - 28, 8, 28, '#f8d040'); R(c, x - 21 + b, y - 34, 42, 7, '#c8303a'); disc(c, x - 6 + b, y - 37, 5, 3, '#f8d040'); disc(c, x + 6 + b, y - 37, 5, 3, '#f8d040'); }
  };
  try { sfx('ok'); await wait(1600); sfx('good'); await wait(900); } finally { overlay = null; }
  if (!(S.presentes || []).includes(id)) { S.presentes = (S.presentes || []).concat(id); (place.novos = place.novos || []).push(id); }
  S.presTios = (S.presTios || 0) + 1; add({ diversao: 14, carinho: 10 }); burst('heart', 6, place.lx, 70); grant('presentes'); save();
  await say('A Lilívia ganhou ' + nome + '!');
}

// ---------- a missa ----------
const HINO = [523, 587, 659, 0, 659, 698, 784, 0, 784, 698, 659, 587, 523, 0, 587, 523];
const GESTOS = [['O canto começou e todo mundo se levantou dos bancos.', 0], ['Hora das leituras: o povo se acomodou nos bancos para ouvir.', 1], ['Momento de silêncio: todos se ajoelharam, de mãozinhas juntas.', 2]];
async function missa() {
  const volta = { bg: place.bg, actors: place.actors, lx: place.lx };
  await fadeTo(1); place.bg = 'missa'; place.actors = [actor('padre', 58)]; place.lx = 184; place.anim = null; await fadeTo(0);
  try {
    await say('Blém, blém! O sino tocou e a Lilívia entrou na Igreja São Pedro.');
    await say('Que alegria! A minha amiguinha veio à missa. Vamos começar?', { who: 'PADRE RHILTON' });
    let certos = 0;
    for (const [conta, certo] of GESTOS.slice().sort(() => Math.random() - .5)) {
      await say(conta);
      const i = await choose(['Ficar de pé', 'Sentar', 'Ajoelhar'], { cols: 1, prompt: 'E a Lilívia?' });
      if (i === certo) { certos++; sfx('good'); burst('star', 3, place.lx, 60); } else sfx('miss');
    }
    await say('O Papaleco e a banda tocaram o canto. A Lilívia acompanhou: "aaaa... amém!"');
    semRelogio = true; cenaDaBanda({ onde: 'igreja', modo: 'som', toca: true, gesto: 'palmas' });
    try { await playMelody(emDezSegundos(HINO, .28), .28); } finally { overlay = null; semRelogio = false; }
    burst('note', 5, place.lx, 60);
    await say('A paz de Cristo! A Lilívia mandou beijo para o banco inteiro.');
    await say('Vem cá receber a bênção. Deus te guarde, pequena.', { who: 'PADRE RHILTON' });
    marcar('missa'); add({ diversao: 22, carinho: 16 }); burst('heart', 8, place.lx, 60); grant('missa');
    await rewardStars('missa', 2 + certos);
  } finally { await fadeTo(1); place.bg = volta.bg; place.actors = volta.actors; place.lx = volta.lx; await fadeTo(0); }
}
async function tocarSino() {
  for (let k = 0; k < 4; k++) { tone(523, .5, 'triangle', .05); tone(392, .6, 'triangle', .04, .2); await wait(450); }
  add({ diversao: 16 }); burst('note', 6, place.lx, 60);
  await say('Blém, blém, blém! Ela puxou a cordinha com o padre e a praça inteira ouviu.');
}

// o Tio Matheus e a família aparecem de surpresa na igreja e na praça, mas não toda hora: no máximo uma vez a cada 3 dias do jogo
// os tios aparecem de surpresa, não em toda visita: no mínimo 5 dias depois da última vez e, mesmo assim, nem sempre
function tiosPorAqui() { const d = S.dia || 1; if (S.tiosDia !== undefined && d >= S.tiosDia && d - S.tiosDia < 5) return false; if (Math.random() > .3) return false; S.tiosDia = d; save(); return true; }

// ---------- a praça da Igreja São Pedro ----------
PREDIOS.saopedro = function (c, x, y) {
  R(c, x, y + 11, 36, 22, '#24243a'); R(c, x + 1, y + 12, 34, 21, '#f6f1ea'); R(c, x + 8, y + 7, 16, 5, '#f6f1ea');
  R(c, x + 33, y + 1, 15, 32, '#24243a'); R(c, x + 34, y + 2, 13, 31, '#8a6450'); for (let i = 0; i < 8; i++) R(c, x + 40 - i, y - 7 + i, i * 2 + 1, 1, '#e8e4dc'); R(c, x + 40, y - 13, 2, 7, '#4a4a52'); R(c, x + 38, y - 11, 6, 2, '#4a4a52');
  disc(c, x + 40, y + 9, 3, 3, '#ffffff'); R(c, x + 40, y + 7, 1, 3, '#24243a'); R(c, x + 39, y + 15, 2, 15, '#e8d0b0'); R(c, x + 36, y + 19, 8, 2, '#e8d0b0');
  R(c, x + 13, y + 18, 20, 3, '#d8cfc2'); R(c, x + 17, y + 21, 11, 12, '#6a3a22'); R(c, x + 22, y + 21, 1, 12, '#4a2616'); [3, 9].forEach(a => { R(c, x + a, y + 20, 4, 8, '#6a5a52'); R(c, x + a + 1, y + 21, 2, 6, '#bcd8ee'); });
  placa(c, x, y + 7, 'IGREJA\nSÃO PEDRO');
};
PLACES.saopedro = async function () {
  const tios = tiosPorAqui(), soDosTios = ['Tio Matheus', 'Tia Amália', 'Mary'];
  place.ganhouTios = false; place.lx = 208; place.actors = [actor('padre', tios ? 26 : 90)].concat(tios ? [actor('matheus', 76), actor('amalia', 124), actor('mary', 166)] : []);
  await say(sortear('padre1', ['Olha quem veio à casa de Deus! Que alegria, Lilívia!', 'A minha amiguinha chegou! A missa fica mais bonita com você.', 'Deus te abençoe! Entra, que a igreja é sua também.']), { who: 'PADRE RHILTON' });
  if (tios) await presenteDosTios();
  await comQuem([
    { t: 'Ver o Papaleco tocar', who: '', ja: missaComBanda },
    { t: 'Padre Rhilton', who: 'PADRE RHILTON', ach: 'missa', semExtras: true, a: [
      ['Ir à missa', missa],
      ['Tocar o sino', tocarSino],
      ['Pedir a bênção', 'O Padre Rhilton fez uma cruz na testa dela. Ela fechou os olhinhos, bem comportada.', 'C'],
      ['Acender velinha', 'Com a mão do padre por cima, ela viu a velinha brilhar. "Ooh!"', 'C'],
      ['Abraçar o padre', 'Um abraço bem apertado no Padre Rhilton. Ele riu até os óculos entortarem.', 'C'],
      ['Ajudar o padre', 'Ela levou o folheto até o altar, com a maior seriedade do mundo.', 'S']] },
    { t: 'Tio Matheus', who: 'TIO MATHEUS', ach: 'matheus', semExtras: true, a: [
      ['Voar alto', 'Upa! Na praça o tio levantou tão alto que ela viu o relógio da torre de pertinho.', 'A', 'h'],
      ['Abraço de urso', 'Abraço de urso no meio da praça. Quem passou sorriu.', 'C']] },
    { t: 'Tia Amália', who: 'TIA AMÁLIA', ach: 'matheus', semExtras: true, a: [
      ['Colo fofinho', 'No colo da Tia Amália, ela ficou olhando os passarinhos da praça.', 'C'],
      ['Pipoca', 'A tia comprou uma pipoquinha e soprou bem antes de dar.', 'F', 'f']] },
    { t: 'Mary', who: 'MARY', ach: 'matheus', semExtras: true, a: [
      ['Selfie', 'Xis na frente da igreja! A torre saiu inteirinha na foto.', 'B'],
      ['Correr na praça', 'As duas deram a volta na praça. A Mary deixou a prima ganhar.', 'A', 'h']] }
  ].filter(p => tios || !soDosTios.includes(p.t)));
  place.lx = 190;
};

// ---------- a praça de Alfenas: a fonte luminosa e a Matriz ----------
TOWN.doors.push({ id: 'praca', x: TOWN.praca.x + 6, y: TOWN.praca.y + 2, label: 'Praça de Alfenas' });
PLACES.praca = async function () {
  const tios = tiosPorAqui(), soDosTios = ['Tio Matheus', 'Tia Amália', 'Mary'];
  place.ganhouTios = false; place.lx = 202; place.actors = tios ? [actor('matheus', 36), actor('amalia', 92), actor('mary', 142)] : [actor('papaleco', 40), actor('mamaleca', 96)];
  if (tios) {
  await say(sortear('praca1', ['Olha a minha sobrinha na praça! Que coincidência boa!', 'Vimos vocês lá da fonte! Vem cá, princesa!', 'Praça sem a Lilívia não tem graça. Chegou na hora!']), { who: 'TIO MATHEUS' });
  await presenteDosTios();
  } else await say('A praça está cheia de sol e de pombo. Vamos ver a fonte, filha?', { who: 'MAMALECA' });
  await comQuem([
    { t: 'Fonte luminosa', who: '', semExtras: true, a: [
      ['Ver a fonte', async () => { burst('note', 4, place.lx, 60); add({ diversao: 16, carinho: 6 }); await say(isNight() ? 'As luzes acenderam: água amarela, rosa, verde... Ela nem piscou.' : 'A água subiu bem alto e uns respingos caíram no nariz dela. Que festa!'); }],
      ['Jogar moeda', 'Ela jogou a moedinha na água. Plim! Pediu um desejo que só ela sabe.', 'B'],
      ['Ver a Matriz', 'A Matriz de São José e Dores: duas torres e um relógio. Ela apontou e disse "ó!".', 'S'],
      ['Pombinhos', 'Ela correu atrás dos pombos, que fingiram muita pressa.', 'B'],
      ['Banco da praça', 'Sentadinha no banco, vendo a cidade passar.', 'R']] },
    { t: 'Tio Matheus', who: 'TIO MATHEUS', ach: 'matheus', semExtras: true, a: [
      ['No ombro', 'No ombro do tio dá para ver a fonte inteirinha, até o prato colorido lá em cima.', 'A', 'h'],
      ['Algodão-doce', 'O tio comprou um algodão-doce e dividiu. O dele era o maior.', 'F', 'f']] },
    { t: 'Tia Amália', who: 'TIA AMÁLIA', ach: 'matheus', semExtras: true, a: [
      ['Colo fofinho', 'No colo da Tia Amália, ela ouviu a água caindo e quase cochilou.', 'C'],
      ['Picolé', 'Um picolé de frutinha. Sujou o queixo, a blusa e a tia.', 'F', 'f']] },
    { t: 'Mary', who: 'MARY', ach: 'matheus', semExtras: true, a: [
      ['Selfie na fonte', 'Xis! A fonte saiu linda e as duas, fazendo biquinho.', 'B'],
      ['Balão', 'A Mary amarrou um balão vermelho no bracinho dela.', 'B']] }
  ].filter(p => tios || !soDosTios.includes(p.t)));
  place.lx = 190;
};
function drawPracaCena(c, t) {
  const noite = isNight(), palmeira = (x, y) => { R(c, x, y, 3, 92 - y, '#8a7058'); for (let k = -3; k <= 3; k++) { R(c, x + 1 + k * 4, y - 5 + Math.abs(k) * 2, 6, 3, '#3f8a48'); R(c, x + 1 + k * 3, y - 1 + Math.abs(k) * 3, 4, 2, '#55a858'); } };
  R(c, 0, 0, 240, 112, noite ? '#2a2c5a' : '#9fd0f4'); arcoNoCeu(c, 130, 76); disc(c, 40, 14, 14, 5, noite ? '#3a3c6a' : '#fff'); disc(c, 56, 12, 10, 6, noite ? '#3a3c6a' : '#fff');
  // a Matriz
  R(c, 180, 36, 42, 48, '#f2d488'); R(c, 188, 30, 26, 6, '#f2d488'); R(c, 194, 26, 14, 4, '#b8503a'); R(c, 200, 15, 2, 11, '#8a6a30'); R(c, 197, 18, 8, 2, '#8a6a30');
  [170, 214].forEach(x => { R(c, x, 24, 20, 60, '#f6dc94'); [24, 46].forEach(y => R(c, x, y, 20, 3, '#b8503a')); [30, 52].forEach(y => { R(c, x + 6, y + 2, 8, 11, '#b8503a'); R(c, x + 8, y + 4, 4, 9, '#6a3a22'); }); disc(c, x + 10, 20, 9, 6, '#7a9a8a'); R(c, x + 7, 11, 6, 5, '#f6dc94'); disc(c, x + 10, 11, 4, 3, '#7a9a8a'); R(c, x + 9, 3, 2, 6, '#4a4a52'); });
  disc(c, 201, 45, 6, 6, '#b8503a'); disc(c, 201, 45, 4, 4, '#fff'); R(c, 201, 42, 1, 4, '#24243a'); R(c, 193, 62, 16, 22, '#b8503a'); R(c, 196, 66, 10, 18, '#6a3a22');
  palmeira(8, 40); palmeira(156, 34); palmeira(236, 56);
  // canteiros e calçadão de tijolinhos
  R(c, 0, 80, 240, 12, '#5aa858'); R(c, 0, 90, 240, 22, '#c88850'); for (let y = 93; y < 112; y += 5) { R(c, 0, y, 240, 1, '#a86c3c'); for (let x = (y % 10) * 2; x < 240; x += 16) R(c, x, y - 4, 1, 4, '#a86c3c'); }
  // a fonte luminosa, alta: aparece por cima de quem está na frente
  const luz = noite ? ['#f8d840', '#f868a8', '#58e898', '#58b8f8'][(t >> 5) % 4] : '#eefaff', X = 92;
  disc(c, X, 82, 56, 9, '#8a5a3a'); disc(c, X, 80, 52, 8, '#4a9a6a'); disc(c, X, 79, 48, 6, noite ? tom(luz, .8) : '#58c8d8');
  R(c, X - 7, 46, 14, 34, '#e8e4c8'); disc(c, X, 46, 34, 6, '#4a9a6a'); disc(c, X, 44, 31, 4, noite ? tom(luz, .9) : '#8fdcea');
  R(c, X - 5, 26, 10, 19, '#e8e4c8'); disc(c, X, 26, 22, 7, '#4a9a6a'); [['#e8c030', -19], ['#d8403a', -12], ['#3a6ac0', -5], ['#d8403a', 2], ['#3a6ac0', 9], ['#e8c030', 15]].forEach(([k, a]) => R(c, X + a, 23, 5, 6, k)); disc(c, X, 21, 20, 2, '#e8e4c8');
  for (let k = -3; k <= 3; k++) for (let i = 0; i < 6; i++) { const p = ((t * .7 + i * 6 + k * 5) % 36) / 36, x = X + k * 3 + k * p * 10, y = 19 - Math.sin(p * 3.14) * (16 - Math.abs(k) * 2) + p * p * 14; R(c, Math.round(x), Math.round(y), 2, 2, noite ? luz : '#ffffff'); }
  [[-32, 48], [31, 48]].forEach(([a, y]) => { for (let j = 0; j < 30; j += 3) R(c, X + a, y + ((j + (t >> 1)) % 30), 1, 2, luz); });
}

// ---------- os cenários: a fachada e o altar ----------
const liturgia = () => { const d = hojeDela(), m = d.getMonth(), p = pascoa(d.getFullYear()), antes = (p - d) / 864e5; return m === 11 ? 'advento' : m === 0 && d.getDate() <= 8 ? 'natal' : antes > 0 && antes <= 46 ? 'quaresma' : 'comum'; };
function drawFachada(c, x, y) {   // (x, y) = canto de baixo, à esquerda; 138 de largura e 72 de altura
  const parede = '#f6f1ea', torre = '#8a6450', sombra = '#c8bfb2';
  R(c, x, y - 40, 108, 40, parede); R(c, x, y - 43, 24, 3, parede); R(c, x + 24, y - 46, 24, 6, parede); R(c, x + 48, y - 43, 30, 3, parede); R(c, x, y - 2, 108, 2, sombra);
  R(c, x + 108, y - 52, 30, 52, torre); R(c, x + 108, y - 52, 3, 52, '#745242');
  for (let i = 0; i < 13; i++) R(c, x + 123 - i - 2 * (i >> 3), y - 65 + i, (i + 2 * (i >> 3)) * 2, 1, '#e8e4dc'); R(c, x + 122, y - 72, 2, 8, '#4a4a52'); R(c, x + 120, y - 70, 6, 2, '#4a4a52');
  disc(c, x + 123, y - 44, 4, 4, '#fff'); R(c, x + 123, y - 46, 1, 3, '#24243a'); R(c, x + 123, y - 44, 3, 1, '#24243a');
  R(c, x + 122, y - 36, 3, 24, '#e8d0b0'); R(c, x + 115, y - 30, 17, 3, '#e8d0b0');
  R(c, x + 44, y - 27, 66, 3, '#d8cfc2');
  R(c, x + 62, y - 22, 28, 22, '#6a3a22'); R(c, x + 66, y - 24, 20, 2, '#6a3a22'); R(c, x + 75, y - 22, 2, 22, '#4a2616'); [66, 70, 80, 84].forEach(a => R(c, x + a, y - 20, 2, 18, '#8a5230'));
  [[10, 14], [32, 12]].forEach(([a, h]) => { R(c, x + a, y - 22, 12, h, '#6a5a52'); R(c, x + a + 1, y - 21, 10, h - 2, '#bcd8ee'); R(c, x + a + 5, y - 21, 1, h - 2, '#6a5a52'); });
  [50, 56, 92, 98].forEach(a => R(c, x + a, y - 36, 5, 6, '#8fb0c8')); disc(c, x + 75, y - 33, 3, 3, '#8fb0c8');
}
function drawIgreja(c, kind, t) {
  if (kind === 'praca') return drawPracaCena(c, t);
  if (kind === 'saopedro') {
    R(c, 0, 0, 240, 112, '#bfe4f8'); arcoNoCeu(c, 70, 84); disc(c, 30, 16, 14, 5, '#fff'); disc(c, 44, 14, 10, 6, '#fff'); disc(c, 196, 24, 16, 5, '#fff');
    drawFachada(c, 96, 78); for (let i = 0; i < 4; i++) R(c, 156 - i * 6, 78 + i * 3, 36 + i * 12, 3, i & 1 ? '#c8bca8' : '#dcd2c0');
    R(c, 0, 90, 240, 22, '#d8c8a8'); for (let y = 96; y < 112; y += 8) for (let x = (y & 8) ? 0 : 12; x < 240; x += 24) R(c, x, y, 12, 8, '#cbb996');
    [[14, 46], [60, 52]].forEach(([x, y]) => { R(c, x, y, 3, 92 - y, '#8a6a48'); for (let k = -3; k <= 3; k++) { R(c, x + 1 + k * 4, y - 6 + Math.abs(k) * 2, 6, 3, '#3f8a48'); R(c, x + 1 + k * 3, y - 2 + Math.abs(k) * 3, 4, 2, '#55a858'); } });
    return;
  }
  if (kind === 'missa') { drawAltar(c, 66, false); [[0], [196]].forEach(([x]) => { R(c, x, 92, 44, 5, '#7a4628'); R(c, x + 4, 97, 4, 12, '#5a3420'); R(c, x + 36, 97, 4, 12, '#5a3420'); }); return; }
  const tempo = liturgia();
  R(c, 0, 0, 240, 112, '#a8643a'); for (let x = 0; x < 240; x += 10) { R(c, x, 8, 1, 68, '#8a4e2a'); R(c, x + 1, 8, 1, 68, '#bc7648'); } R(c, 0, 8, 240, 2, '#7a4224');
  R(c, 117, 12, 6, 34, '#5a3420'); R(c, 106, 20, 28, 6, '#5a3420'); R(c, 118, 18, 4, 22, '#e8c8a0'); R(c, 110, 21, 20, 3, '#e8c8a0');
  R(c, 0, 76, 240, 36, '#d8d4cc'); for (let x = 0; x < 240; x += 30) R(c, x, 76, 1, 36, '#c4beb4'); R(c, 0, 74, 240, 3, '#8a8680');
  R(c, 80, 56, 80, 26, '#9a9690'); R(c, 76, 54, 88, 6, '#fafaf6'); R(c, 92, 60, 56, 12, '#fafaf6'); for (let x = 92; x < 148; x += 4) R(c, x, 72, 2, 2, '#fafaf6');
  [86, 150].forEach(x => { R(c, x, 42, 3, 12, '#f8f4e8'); disc(c, x + 1, 39 + ((t >> 3) & 1), 2, 3, '#f8c830'); R(c, x - 2, 53, 7, 2, '#c8a030'); });
  if (tempo === 'natal' || tempo === 'advento') [172, 186].forEach((x, i) => { disc(c, x, 72 - i * 3, 9, 7, '#3f7a3a'); disc(c, x, 68 - i * 3, 6, 4, '#d8303a'); R(c, x - 3, 78 - i * 3, 7, 6, '#8a5a38'); });
  if (tempo === 'advento') { disc(c, 24, 36, 14, 14, '#2f6a32'); disc(c, 24, 36, 8, 8, '#a8643a'); [['#8a3ab0', 14, 20], ['#8a3ab0', 24, 16], ['#f080a0', 34, 20], ['#8a3ab0', 24, 44]].forEach(([k, x, y]) => { R(c, x - 2, y, 4, 10, k); disc(c, x, y - 3, 1, 2, '#f8c830'); }); }
  else if (tempo === 'natal') { R(c, 6, 36, 36, 4, '#6a4a2a'); R(c, 8, 40, 2, 20, '#6a4a2a'); R(c, 38, 40, 2, 20, '#6a4a2a'); R(c, 4, 58, 40, 6, '#d8b060'); R(c, 20, 52, 10, 6, '#8a5a38'); disc(c, 25, 51, 3, 2, '#f0c0a0'); [[10, '#3a6ab0'], [36, '#8a3a3a']].forEach(([x, k]) => { R(c, x, 48, 7, 11, k); disc(c, x + 3, 45, 3, 3, '#e8b890'); }); disc(c, 25, 30, 3, 3, '#f8d040'); }
  if (kind === 'missa') [[0, 1], [196, 0]].forEach(([x]) => { R(c, x, 92, 44, 5, '#7a4628'); R(c, x + 4, 97, 4, 12, '#5a3420'); R(c, x + 36, 97, 4, 12, '#5a3420'); });
}

// ---------- o carro, os desejos e as conquistas ----------
CAR_DEST.praca = [['PAPALECO', 'Vamos passear na praça, ver a fonte luminosa!'], ['MAMALECA', 'Se o seu tio estiver lá, já sei que vem presente.'], ['PAPALECO', 'E sorvete na volta. Eu não disse nada!']];
CAR_VOLTA.praca = [['PAPALECO', 'Ela ficou hipnotizada com a água da fonte.'], ['MAMALECA', 'Molhou a manga, o sapato e o meu vestido. Foi um sucesso.'], ['PAPALECO', 'A Matriz estava linda hoje, não estava?']];
CAR_CHEGADA.praca = 'Chegamos na praça! Olha a fonte, filha, e as duas torres da Matriz.';
PLACE_NAMES.praca = 'Praça de Alfenas';
DESEJOS.push(['v_praca', 'passear na praça']);
JEITOS.carinhosa.de.v_praca = 1;
CAR_DEST.saopedro = [['MAMALECA', 'Vamos à Igreja São Pedro, filha. O Padre Rhilton vai adorar te ver.'], ['PAPALECO', 'E na praça, o meu irmão já deve estar com um embrulho na mão.'], ['MAMALECA', 'Sapatinho calçado, laço arrumado: pronta para a missa!']];
CAR_VOLTA.saopedro = [['PAPALECO', 'Ela cantou o "amém" mais alto da igreja.'], ['MAMALECA', 'Mais um presente dos tios. Daqui a pouco precisamos de outro armário!'], ['PAPALECO', 'O Padre Rhilton disse para voltar no domingo. Combinado.']];
CAR_CHEGADA.saopedro = 'Chegamos! Olha a torre com o relógio e a cruz, Lilívia.';
PLACE_NAMES.saopedro = 'Igreja São Pedro';
DESEJOS.push(['v_saopedro', 'ir à missa']);
JEITOS.carinhosa.de.v_saopedro = 2; JEITOS.carinhosa.de.missa = 1;
ACH.push(['missa', 'Amiga do Padre Rhilton'], ['presentes', 'Xodó dos tios']);
