'use strict';
// ===== Lugar da saudade: os cemitérios de Alfenas e de Franca, com o retrato de quem a família ama =====
// a = aparência no retrato; n = nome na pedra; diz = o que o Papaleco conta
const SAUDADES = {
  maria: { nome: 'Maria Aparecida', n: ['MARIA', 'APARECIDA'], a: { skin: '#e2b490', hair: '#6e6462', style: 'rabo', top: '#2f8a62', gola: 'v', estampa: 'colorida', glasses: '#8a7a80', brinco: '#fffaf0', bottom: '#3a3a4a' },
    diz: ['Esta é a minha avó Maria Aparecida. A sua bisavó, filha.', 'Olha o sorriso dela, Lilívia. De óculos e brinco de pérola.'] },
  wilson: { nome: 'Wilson', n: ['WILSON'], a: { skin: '#dcae8c', hair: '#9a9698', style: 'short', bigode: '#5a565c', glasses: '#4a4248', top: '#7a94b8', gola: 'camisa', bottom: '#4a4a54' },
    diz: ['Este é o meu avô Wilson. O seu bisavô, filha.', 'Meu avô Wilson, de óculos e bigode. Dá um beijinho no retrato?'] },
  ademir: { nome: 'Ademir', n: ['ADEMIR'], a: { skin: '#e0a07c', hair: '#dccfae', style: 'cacho', top: '#26262e', gola: 'camisa', golaCor: '#e6e6f0', corrente: '#e0b040', broad: true, bottom: '#2a2a34' },
    diz: ['Este é o meu pai Ademir. O seu vovô, filha.', 'Pai, olha quem eu trouxe: a sua neta!'] },
  adenilson: { nome: 'Adenilson', n: ['ADENILSON'], a: { skin: '#d49a78', hair: '#c4c0be', style: 'short', top: '#5a9ac8', gola: 'polo', corrente: '#d8c890', broad: true, bottom: '#3a4a6a' },
    diz: ['Este é o meu pai Adenilson. O seu vovô, filha.', 'Eu tive dois pais, Lilívia. Dois! Que sorte a minha.'] },
  biso: { nome: 'Biso', n: ['BISO'], a: null, diz: ['Este é o Biso. Ele está no quadro da sala da Bisa, lembra?', 'O Biso! Quando o céu escurece, a gente lembra dele: "A chuva!"'] },
  marcao: { nome: 'Vovô Marcão', n: ['VOVÔ', 'MARCÃO'], a: { skin: '#dca888', hair: '#a8a29e', style: 'bald', clown: true, beard: 'rala', top: '#c8202c', ml: true, gola: 'sueter', golaCor: '#2a6ab0', bottom: '#3a3a4a' },
    diz: ['Este é o seu vovô Marcão, filha. Olha ele ali, de blusa vermelha.', 'Vovô Marcão, olha quem veio te dar um oi: a sua neta!'] },
  bionda: { nome: 'Bisavó Bionda', n: ['BISAVÓ', 'BIONDA'], a: { skin: '#eac4a6', hair: '#f6f4f2', style: 'curto', top: '#9a86c0', gola: 'v', brinco: '#fffaf0', bottom: '#5a4a6a' },
    diz: ['Esta é a sua bisavó Bionda, filha, de cabelinho branco.', 'Bisavó Bionda, a sua bisneta veio te visitar!'] }
};
// as histórias contadas pelo Papaleco, com o que ele mesmo contou de cada um
const HISTORIAS_SAUDADE = {
  maria: ['Filha, essa é a minha avó Maria, a sua bisavó. Ela me criou junto com a minha mãe.', 'Para mim ela foi como uma mãe. Cuidou de mim de pertinho.', 'Ela era divertida, Lilívia. E muito amorosa. Casa com ela nunca era sem graça.', 'Se ela te pegasse no colo, ia ser risada e carinho o dia inteiro.'],
  wilson: ['Esse é o meu avô Wilson, o seu bisavô. Um homem muito trabalhador.', 'Ele se dedicava à família. Trabalhava para não faltar nada em casa.', 'Era bravo, viu? Mas comigo... comigo ele deixava fazer de tudo!', 'Me mimou que só. Aposto que você ia mandar nele direitinho.'],
  ademir: ['Esse é o Ademir, o seu avô. O meu pai biológico, filha.', 'Ele era vendedor e cantor. Foi dele que eu puxei o dom de cantar.', 'Era engraçado demais e adorava contar piada.', 'Toda vez que eu canto para você dormir, tem um pouquinho dele na minha voz.'],
  adenilson: ['Esse é o Adenilson, o seu avô. Meu querido e amado pai.', 'Ele me adotou, me criou como filho e me deu o sobrenome dele.', 'Era caminhoneiro, filha. Conhecia estrada como ninguém.', 'Engraçado e de alto astral! Perto dele não tinha tristeza que durasse.']
};
// um gesto que é a cara de cada um
const GESTOS_SAUDADE = {
  maria: ['Dar um abraço', 'heart', ['A Lilívia abraçou a pedra bem apertado, como quem abraça uma bisa.', 'Um abraço para quem foi como mãe do Papaleco. Ele ficou com os olhos cheios d\'água e sorriu.']],
  wilson: ['Fazer uma manha', 'star', ['A Lilívia fez aquela carinha de manha. O bisavô Wilson ia deixar fazer tudo!', 'Ela fez charme e o Papaleco riu: "Com essa carinha, o vô não ia aguentar."']],
  ademir: ['Cantar para ele', 'note', ['O Papaleco cantou baixinho e a Lilívia acompanhou: "aaa, ooo!"', 'O Papaleco soltou a voz, a voz que puxou do pai. A Lilívia bateu as mãozinhas.']],
  adenilson: ['Buzinar de caminhão', 'note', ['"Fom, fooom!" O Papaleco buzinou como caminhão e a Lilívia caiu na risada.', 'Ela puxou a cordinha de faz de conta: "fooom!" O vô caminhoneiro ia adorar.']]
};
async function historiaDaSaudade(id) { for (const f of HISTORIAS_SAUDADE[id]) await pap(f); add({ carinho: 12 }); burst('heart', 4, 120, 34); }
async function gestoDaSaudade(id) {
  const [, icone, falas] = GESTOS_SAUDADE[id];
  if (icone === 'note') [392, 440, 523, 440, 523].forEach((f, k) => tone(f, .4, 'triangle', .04, k * .28)); else sfx('heart');
  burst(icone, 6, 120, 40); add({ carinho: 14, diversao: 6 }); await say(sortear('gesto:' + id, falas));
}
const CEMITERIOS = { cemiterio: ['maria', 'wilson', 'ademir', 'adenilson', 'biso'], cemiterio_fr: ['marcao', 'bionda'] };
const FLORES = [['Brancas', '#ffffff', 'brancas'], ['Amarelas', '#f8d040', 'amarelas'], ['Cor-de-rosa', '#f48ab8', 'cor-de-rosa'], ['Vermelhas', '#e0404a', 'vermelhas']];
const cuidado = id => { const g = S.saudade || (S.saudade = {}); return g[id] || (g[id] = {}); };   // flor e vela de cada um
const velaAcesa = id => cuidado(id).vela === S.dia;

// ---------- o desenho ----------
function retratoSaudade(c, id, x, y, w, h, k) {   // moldura oval dourada; (x, y) = centro
  const a = SAUDADES[id].a || PEOPLE.biso, rx = w >> 1, ry = h >> 1;
  disc(c, x, y, rx + 2, ry + 2, '#8a6a30'); disc(c, x, y, rx + 1, ry + 1, '#e8c468'); disc(c, x, y, rx, ry, '#f4ecd8');
  c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 6.3); c.clip();
  c.translate(x, y - ry + Math.round(k * (a.style === 'bald' ? 43 : 44) + ry * .22)); c.scale(k, k); drawPerson(c, 0, 0, Object.assign({}, a, { t: 0, ph: 0, wave: false, prop: null })); c.restore();
}
function florDaSaudade(c, x, y, cor, k = 1) {   // buquê no vasinho; (x, y) = pé do vaso
  [[-4, -13], [0, -16], [4, -13], [-2, -11], [3, -10]].forEach(([a, b]) => { R(c, x + a * k, y + b * k + 2, 1, -b * k - 6 * k + 2, '#4a9a50'); });
  [[-4, -13], [4, -13], [0, -16], [-2, -10], [3, -10]].forEach(([a, b]) => { disc(c, x + a * k, y + b * k, 2 * k, 2 * k, tom(cor, .82)); disc(c, x + a * k, y + b * k - 1, 2 * k - 1, 2 * k - 1, cor); R(c, x + a * k, y + b * k - 1, k, k, cor === '#f8d040' ? '#e89020' : '#ffe880'); });
  R(c, x - 3 * k, y - 6 * k, 6 * k, 6 * k, '#b8704a'); R(c, x - 4 * k, y - 7 * k, 8 * k, 2 * k, '#d08a5c');
}
function velinha(c, x, y, k, t) {
  if (isNight()) disc(c, x, y - 9 * k, 9 * k, 8 * k, 'rgba(255,220,120,.22)');
  R(c, x - k, y - 7 * k, 2 * k, 7 * k, '#fff8e8'); R(c, x - 2 * k, y - k, 4 * k, k, '#c8c0b0'); const f = (t >> 3) & 1; R(c, x - (k >> 1), y - (10 + f) * k, k, (3 + f) * k, '#f8a830'); R(c, x - (k >> 1), y - 8 * k, k, k, '#fff0a0');
}
function jardimDaSaudade(c, t, d = 0, ipes) {   // d = quanto o muro e o gramado sobem
  const n = isNight();
  R(c, 0, 0, 240, 74, n ? '#2a2c5a' : '#bfe2f6'); arcoNoCeu(c, 120, 70);
  if (n) [[22, 12], [64, 6], [98, 20], [150, 9], [186, 22], [222, 10]].forEach(([x, y], i) => R(c, x, y, (t >> 5) % 6 === i ? 2 : 1, 1, '#fff8c0'));
  else [[40, 12], [176, 9]].forEach(([x, y]) => { const q = x + Math.sin(t / 110 + x) * 6; disc(c, q, y, 13, 5, '#ffffff'); disc(c, q + 11, y + 2, 10, 4, '#ffffff'); });
  disc(c, 40, 84, 90, 34, n ? '#2c4a50' : '#9ccf9c'); disc(c, 200, 86, 92, 32, n ? '#294650' : '#8cc492');
  // ipês e o murinho branco
  (ipes || [[8, '#f2c838', '#ffe27a'], [232, '#e07ab0', '#f6a8cc']]).forEach(([x, a, b]) => { R(c, x - 2, 30, 5, 40, '#7a5236'); disc(c, x, 22, 21, 15, tom(a, .82)); disc(c, x, 20, 20, 14, n ? tom(a, .7) : a); disc(c, x - 5, 15, 9, 6, n ? tom(b, .7) : b); });
  R(c, 0, 56 - d, 240, 16, n ? '#8a8aa8' : '#fbf6ea'); R(c, 0, 55 - d, 240, 2, n ? '#6a6a8a' : '#d8ccb4'); for (let x = 12; x < 240; x += 24) R(c, x, 58 - d, 1, 14, n ? '#7a7a98' : '#e8dfca');
  R(c, 0, 70 - d, 240, 42 + d, n ? '#3a6a4a' : '#86cc7a'); for (let i = 0; i < 44; i++) R(c, (i * 47) % 238, 73 - d + (i * 13) % (37 + d), 1, 2, n ? '#2f5a40' : '#66b060');
  R(c, 0, 96, 240, 16, n ? '#8a8078' : '#ecdcb4'); for (let x = 4; x < 240; x += 14) R(c, x, 100 + (x % 3) * 4, 5, 1, n ? '#7a7068' : '#dcc898');
}
function borboletas(c, t, y0) { if (isNight()) return; [[0, '#f8a030'], [90, '#ffffff']].forEach(([f, cor], i) => { const x = Math.round(120 + Math.sin((t + f * 9) / 70) * (70 + i * 26)), y = Math.round(y0 + Math.sin((t + f) / 23) * 9 + i * 8), a = (t >> 3) & 1 ? 2 : 1; R(c, x - a, y, a, 2, cor); R(c, x + 1, y, a, 2, cor); R(c, x, y, 1, 3, '#3a3040'); }); }
function lapide(c, x, base, w, h, escolhida) {
  const n = isNight(), p = n ? '#8c90a6' : '#d2d4de', s = escolhida ? '#e89a20' : n ? '#6c7088' : '#a8acbc', r = w >> 1, a = Math.min(r - 2, h * .4 | 0), y = base - h + a;
  R(c, x - r - 1, base - 3, w + 2, 5, n ? '#6c7088' : '#a8acbc'); R(c, x - r - 1, base - 4, w + 2, 2, p);
  disc(c, x, y, r, a, s); R(c, x - r, y, w, h - a + (escolhida ? 1 : -3), s);
  disc(c, x, y + 1, r - (escolhida ? 2 : 1), a - 1, p); R(c, x - r + (escolhida ? 2 : 1), y + 1, w - (escolhida ? 4 : 2), h - a - 4, p);
}
function nomeNaPedra(c, x, y, q) {   // (x, y) = meio da plaquinha
  const w = Math.max(...q.n.map(l => Font.width(l))) + 4, h = q.n.length * 10; R(c, x - (w >> 1), y - (h >> 1), w, h, isNight() ? '#e0dcd0' : '#fffaf0');
  q.n.forEach((l, i) => Font.draw(c, l, x - (Font.width(l) >> 1), y - (h >> 1) + 1 + i * 10, '#3a3448'));
}
// como no clube: a entrada é o jardim com o caminho, e cada pessoa tem o seu próprio cantinho
const _IPE = { amarelo: ['#f2c838', '#ffe27a'], rosa: ['#e07ab0', '#f6a8cc'], branco: ['#e8e4ee', '#ffffff'], roxo: ['#9a78c8', '#c0a4e8'], verde: ['#4a9a50', '#74c470'] };
const CANTINHOS = { maria: ['rosa', 'rosa', 'roseiras'], wilson: ['verde', 'amarelo', 'banco'], ademir: ['amarelo', 'amarelo', 'fonte'], adenilson: ['verde', 'roxo', 'canteiro'], biso: ['verde', 'verde', 'banco'], marcao: ['amarelo', 'verde', 'canteiro'], bionda: ['branco', 'roxo', 'roseiras'] };
const _COR_DO_CANTO = { maria: '#f48ab8', wilson: '#f8d040', ademir: '#ffffff', adenilson: '#6a90e0', biso: '#ffffff', marcao: '#e0404a', bionda: '#c0a4e8' };
function enfeiteDoCantinho(c, id, t) {
  const que = CANTINHOS[id][2], cor = _COR_DO_CANTO[id], flor = (x, y) => { R(c, x, y, 1, 4, '#3f7c40'); disc(c, x, y, 2, 2, cor); R(c, x, y, 1, 1, '#ffe880'); };
  const moita = (x, y) => { disc(c, x, y, 13, 8, '#3f7c40'); disc(c, x - 3, y - 3, 8, 5, '#5aa052'); [[-8, -2], [-1, -6], [6, -3], [2, 2], [-5, 3], [9, 2]].forEach(([a, b]) => { disc(c, x + a, y + b, 2, 2, cor); R(c, x + a, y + b, 1, 1, '#ffffff'); }); };
  moita(42, 72);
  if (que === 'roseiras') { moita(198, 72); moita(22, 78); moita(218, 78); }
  if (que === 'banco') { R(c, 172, 60, 46, 3, '#b0764a'); R(c, 172, 65, 46, 3, '#b0764a'); R(c, 170, 72, 50, 5, '#c88a58'); [174, 213].forEach(x => { R(c, x, 60, 3, 24, '#6a4428'); }); moita(228, 78); }
  if (que === 'fonte') { disc(c, 196, 80, 24, 7, '#a8acbc'); disc(c, 196, 78, 21, 5, '#6ab8e8'); R(c, 193, 60, 6, 18, '#d2d4de'); disc(c, 196, 60, 9, 3, '#d2d4de'); for (let i = 0; i < 8; i++) { const u = ((t >> 2) + i * 3) % 14; [-1, 1].forEach(s => R(c, 196 + s * (2 + u * .7), 58 - 6 + Math.round((u - 5) * (u - 5) * .25), 1, 2, '#c8ecff')); } }
  if (que === 'canteiro') { R(c, 166, 74, 62, 10, '#8a6038'); R(c, 166, 74, 62, 2, '#b0764a'); for (let i = 0; i < 9; i++) flor(170 + i * 7, 68 + (i % 2) * 3); }
}
function jardimDaEntrada(c, t) {
  const n = isNight();
  jardimDaSaudade(c, t, 0);
  // a capelinha, o portão aberto e o caminho de pedras
  R(c, 98, 30, 44, 42, n ? '#b8b4c8' : '#fffaf0'); for (let i = 0; i < 24; i++) R(c, 120 - i, 13 + i * .75, i * 2 + 1, 2, n ? '#5a5a7a' : '#b86a48'); R(c, 119, 4, 3, 11, '#6a5a4a'); R(c, 115, 7, 11, 3, '#6a5a4a');
  disc(c, 120, 37, 5, 5, '#e8c468'); disc(c, 120, 37, 3, 3, '#8ac4f0'); disc(c, 120, 52, 10, 9, '#6a4428'); R(c, 110, 52, 21, 20, '#6a4428'); R(c, 119, 46, 2, 26, '#4a2c1c');
  for (let i = 0; i < 12; i++) { const y = 72 + i * 2, w = 22 + i * 3; R(c, 120 - (w >> 1), y, w, 2, n ? '#8a8078' : '#ecdcb4'); }
  [54, 70, 170, 186].forEach((x, i) => { lapide(c, x, 68, 11, 18); florDaSaudade(c, x, 74, FLORES[i][1], 1); });
}
function naEntrada() { place.actors = [actor('papaleco', 34), actor('mamaleca', 76)]; place.lx = 178; }
function drawCemiterio(c, bg, t) {
  if (bg !== 'tumulo') { jardimDaEntrada(c, t); borboletas(c, t, 84); return; }
  const id = place.saudade, q = SAUDADES[id], g = cuidado(id), [a, b] = CANTINHOS[id];
  jardimDaSaudade(c, t, 0, [[8, ..._IPE[a]], [232, ..._IPE[b]]]);
  enfeiteDoCantinho(c, id, t);
  lapide(c, 120, 96, 74, 94); retratoSaudade(c, id, 120, 32, 42, 46, 1.55);
  nomeNaPedra(c, 120, 71, q);
  if (g.flor) florDaSaudade(c, 74, 102, g.flor, 2);
  if (velaAcesa(id)) velinha(c, 164, 102, 2, t);
  borboletas(c, t, 34);
}

// ---------- a visita ----------
const PERGUNTA_SAUDADE = 'Quem vamos visitar?';
const pap = t => say(t, { who: 'PAPALECO' });
async function visitarSaudade(id) {
  const q = SAUDADES[id], de = { bg: place.bg };
  await fadeTo(1); place.saudade = id; place.bg = 'tumulo'; place.anim = null; place.actors = [actor('papaleco', 32)]; place.lx = 206; await fadeTo(0);
  try {
    const g = cuidado(id);   // na primeira visita do dia o Papaleco conta a história inteira
    if (HISTORIAS_SAUDADE[id] && g.contou !== S.dia) { g.contou = S.dia; await historiaDaSaudade(id); }
    else await pap(HISTORIAS_SAUDADE[id] ? sortear('saumais:' + id, HISTORIAS_SAUDADE[id]) : sortear('sau:' + id, q.diz));
    for (let sel = 0; ;) {
      const ops = [['Levar flores', levarFlores], [velaAcesa(id) ? 'Ver a velinha' : 'Acender velinha', acenderVelinha], ['Fazer uma oração', oracaoDaSaudade], ['Contar novidade', contarNovidade], ['Mandar beijo', beijoDaSaudade]]
        .concat(HISTORIAS_SAUDADE[id] ? [['Ouvir a história', historiaDaSaudade]] : [], GESTOS_SAUDADE[id] ? [[GESTOS_SAUDADE[id][0], gestoDaSaudade]] : []);
      const i = await choose(ops.map(x => x[0]).concat('Voltar ao jardim'), { cols: 2, start: sel, prompt: q.nome });
      if (i < 0 || i >= ops.length) break;
      sel = i; await ops[i][1](id);
      grant('saudade'); await flushAch(); save();
    }
  } finally { await fadeTo(1); place.bg = de.bg; place.anim = null; naEntrada(); await fadeTo(0); }
}
async function levarFlores(id) {
  const i = await choose(FLORES.map(f => f[0]), { cols: 2, prompt: 'Qual cor de flor?' }); if (i < 0) return;
  cuidado(id).flor = FLORES[i][1]; sfx('good'); burst('star', 4, 76, 74); add({ carinho: 14 });
  await say(sortear('sauflor', ['A Lilívia colocou as flores ' + FLORES[i][2] + ' no vasinho, bem devagar.', 'O Papaleco segurou o vasinho e ela arrumou as flores ' + FLORES[i][2] + '. Ficou lindo!']));
}
async function acenderVelinha(id) {
  const ja = velaAcesa(id); cuidado(id).vela = S.dia; if (!ja) { tone(784, .5, 'triangle', .04); add({ carinho: 10 }); }
  await say(ja ? 'A luzinha continua acesa, dançando com o vento.' : 'O Papaleco acendeu a velinha. A Lilívia ficou olhando a luz, quietinha.');
}
async function oracaoDaSaudade() {
  [392, 494, 587, 494, 392].forEach((f, k) => tone(f, .7, 'triangle', .035, k * .5)); await wait(1200);
  await pap(sortear('saureza', ['Papai do Céu, cuida de quem a gente ama. Amém.', 'Obrigado por tudo o que eles deixaram na gente. Amém.', 'Que a paz more aqui, e o amor more na nossa casa. Amém.']));
  add({ carinho: 14, sono: 3 }); burst('heart', 3, place.lx, 60); await say('A Lilívia juntou as mãozinhas até o fim.');
}
async function contarNovidade() {
  await pap(sortear('saunova', ['A Lilívia já tem ' + ageLong() + ', acredita? Está linda!', 'Lá em casa está tudo bem. Barulhento, bagunçado e feliz.', 'Hoje eu trouxe a Lilívia para contar um segredo. Fala, filha!', 'Eu conto para a Lilívia quem vocês são. Ela presta atenção em tudo.']));
  add({ carinho: 12 }); await say('A Lilívia respondeu do jeitinho dela. O vento balançou o ipê.');
}
async function beijoDaSaudade() {
  sfx('heart'); burst('heart', 6, 120, 34); add({ carinho: 14 });
  await say(sortear('saubeijo', ['Smack! O beijo voou e pousou bem no retrato.', 'Ela mandou um beijo e uma borboleta passou voando.', 'Ela encostou a mãozinha na pedra e deu um beijo.']));
}
for (const bg in CEMITERIOS) PLACES[bg] = async function () {
  const L = CEMITERIOS[bg]; naEntrada();
  await pap(sortear('sauoi', ['Aqui a gente vem matar a saudade, filha. Com calma e com carinho.', 'Vamos entrar devagarinho e dar um oi para quem a gente ama?', 'Saudade é o amor que ficou. Me dá a mão, Lilívia.']));
  for (let sel = 0; ;) {
    const i = await choose(L.map(id => SAUDADES[id].nome).concat('Ir embora'), { cols: 2, start: sel, prompt: PERGUNTA_SAUDADE });
    if (i < 0 || i >= L.length) break;
    sel = i; await visitarSaudade(L[i]);
  }
  await pap(sortear('sautchau', ['Tchau, meus amores. A gente volta logo.', 'Quem a gente ama vai junto no coração. Vamos, filha?'])); place.lx = 190;
};

// ---------- no mapa ----------
PREDIOS.cemiterio = PREDIOS.cemiterio_fr = function (c, x, y) {   // muro branco, portão e capelinha
  R(c, x, y + 14, 48, 19, '#24243a'); R(c, x + 1, y + 15, 46, 17, '#fbf6ea'); R(c, x + 1, y + 15, 46, 2, '#d8ccb4');
  R(c, x + 15, y + 3, 18, 30, '#24243a'); R(c, x + 16, y + 5, 16, 28, '#fffaf0'); for (let i = 0; i < 9; i++) R(c, x + 24 - i, y - 4 + i, i * 2 + 1, 1, '#8a94b0'); R(c, x + 23, y - 11, 2, 8, '#6a5a4a'); R(c, x + 21, y - 9, 6, 2, '#6a5a4a');
  R(c, x + 18, y + 19, 12, 14, '#4a5060'); [20, 23, 26].forEach(a => R(c, x + a, y + 20, 1, 13, '#aeb6c8'));
  [[5, '#f48ab8'], [10, '#f8d040'], [38, '#ffffff'], [43, '#e0404a']].forEach(([a, k]) => { R(c, x + a, y + 27, 1, 5, '#4a9a50'); disc(c, x + a, y + 26, 2, 2, k); });
  placa(c, x, y + 7, 'CEMITÉRIO');
};
const _interiorAntesDaSaudade = drawInterior2;
drawInterior2 = function (c, kind, t) { return kind === 'tumulo' || CEMITERIOS[kind] ? drawCemiterio(c, kind, t) : _interiorAntesDaSaudade(c, kind, t); };
LA_FORA.push('cemiterio', 'cemiterio_fr', 'tumulo');
Object.assign(NOMES_CURTOS, { cemiterio: 'CEMITÉRIO', cemiterio_fr: 'CEMITÉRIO' });
Object.assign(PLACE_NAMES, { cemiterio: 'Cemitério de Alfenas', cemiterio_fr: 'Cemitério de Franca' });
Object.assign(CAR_CHEGADA, { cemiterio: 'Chegamos. Vamos entrar devagarinho, de mãos dadas.', cemiterio_fr: 'Chegamos ao cemitério de Franca. Vamos entrar devagarinho.' });
Object.assign(CAR_DEST, { cemiterio: [['PAPALECO', 'Hoje vamos levar flores para quem a gente ama e tem saudade.'], ['MAMALECA', 'Separei umas flores bem bonitas para a gente levar.']], cemiterio_fr: [['PAPALECO', 'Lá em Franca também tem gente que a gente ama e quer visitar.'], ['MAMALECA', 'As flores vão no colo, para não amassar na viagem.']] });
Object.assign(CAR_VOLTA, { cemiterio: [['PAPALECO', 'Me fez bem trazer você, filha. Obrigado pela companhia.'], ['MAMALECA', 'Quem a gente ama continua nas histórias que a gente conta.']], cemiterio_fr: [['MAMALECA', 'Foi bom vir. Saudade também é carinho.'], ['PAPALECO', 'No caminho eu conto mais histórias deles, quer?']] });
ACH.push(['saudade', 'Carinho para quem deixou saudade']);

// ---------- os carros na porta: a caminhonete da Voinha e a Saveiro da Thamirez ----------
function picape(c, x, y, cor, baixa) {   // de lado, virada para a direita; (x, y) = meio, no chão. baixa: a Saveiro
  const O = '#24243a', S1 = tom(cor, .78), L1 = tom(cor, 1.2), J = '#6a96c0', b = y - (baixa ? 10 : 13), a = b - (baixa ? 6 : 8);
  disc(c, x, y, 18, 3, 'rgba(0,0,0,.22)');
  R(c, x - 17, b, 35, y - b - 2, O); R(c, x - 16, b + 1, 33, y - b - 4, cor); R(c, x - 16, y - 5, 33, 2, S1); R(c, x + 10, b + 1, 7, 1, L1);
  R(c, x - 2, a, 13, 8, O); R(c, x - 1, a + 1, 11, 8, cor); R(c, x - 1, a + 1, 11, 1, L1); R(c, x + 1, a + 2, 5, b - a - 2, J); R(c, x + 7, a + 2, 2, b - a - 2, J); R(c, x + 1, a + 2, 2, 1, '#ffffff'); R(c, x + 10, a + 3, 2, b - a - 2, O);
  R(c, x - 15, b + 1, 12, 2, tom(cor, .5)); if (baixa) R(c, x - 14, b + 4, 11, 1, '#9aa2b2'); else R(c, x - 14, b + 5, 11, 1, S1);   // caçamba
  R(c, x + 15, b + 2, 2, 3, '#fff2a0'); R(c, x - 16, b + 2, 2, 3, '#e04038'); R(c, x + 4, b + 2, 2, 1, O);
  [-10, 9].forEach(w => { disc(c, x + w, y - 2, 3, 3, O); disc(c, x + w, y - 2, 1, 1, '#c8ccd6'); });
}
function drawEstacionados(c) {   // no sábado, os dois estão na feira; nunca por cima das placas
  const sab = ehSabado();
  [['voinha', '#2f8a4c', false, -46, -41, 44], ['thamirez', '#f4f6fa', true, 46, -77, 44]].forEach(([id, cor, baixa, dx, feira, dy]) => { const b = TOWN.blds.find(q => q.id === (sab ? 'feira' : id)); picape(c, b.x * 16 + 24 + (sab ? feira : 40), b.y * 16 + (sab ? dy : 56), cor, baixa); });
}
