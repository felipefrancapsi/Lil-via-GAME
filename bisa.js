// ---------- a casa da Bisa: sala (com o quadro do Biso), cozinha e sala de costura ----------
async function irComodo(bg) {
  if (place.bg === bg) return;
  await fadeTo(1); place.bg = bg; place.anim = null; place.pans = false; place.hop = false; await fadeTo(0);
}
const falaDaBisa = t => say(t, { who: 'BISA' });
async function panelinhas() {
  place.pans = true; if (!(S.presentes || []).includes('panela')) S.presentes = (S.presentes || []).concat('panela'); await falaDaBisa('A Bisa abriu o armário e deu duas panelas e uma colher de pau. Bum, tchaca, bum!');
  place.pans = false; place.hideLili = true;
  const ritmo = setInterval(() => { if (mini && mini.theme === 'panelas') tone(Math.random() < .5 ? 180 : 320, .08, 'square', .04); }, 320);
  let hits; try { hits = await timing({ theme: 'panelas', rounds: 5, title: 'BATUCANDO NAS PANELAS' }); } finally { clearInterval(ritmo); place.hideLili = false; }
  add({ diversao: 14 + hits * 5, carinho: 8, sono: -3 }); grant('panelas'); burst('star', 4, place.lx, 70);
  await falaDaBisa(hits >= 4 ? 'Que batuqueira! A Bisa quase dançou junto.' : 'Barulho, risada e uma panela rolando pela cozinha!');
}
async function boloDeFuba() {
  await falaDaBisa('Avental posto! Farinha, ovo, leite e um tiquinho de açúcar. Vamos?');
  const h = await timing({ theme: 'bolo', title: 'BOLO DE FUBÁ DA BISA', ings: ['flour', 'egg', 'milk', 'sweet'] }); marcar('cozinha');
  if (h) await provar({ n: 'Bolo de fubá', i: [], ic: 'sweet' }, 'BISA');
  await falaDaBisa(h >= 3 ? 'Cresceu dourado e fofinho! O cheiro tomou a casa toda.' : 'Ficou meio torto, mas o gosto... ah, o gosto é de casa de Bisa!');
  await depoisDeBrincar({ diversao: 14, carinho: 12, fome: 10 }); await rewardStars('fuba', 3);
}
const COMODOS_BISA = {
  bisavo: { nome: 'Sala da Bisa', ir: 'Ir para a sala', fazer: [
    ['★ Quadro do Biso', async () => {
      await say(sortear('quadro', ['No quadro, o Biso sorri de óculos e suéter azul. A Lilívia deu um beijinho no vidro.', 'A Bisa acendeu a velinha e ajeitou o quadro com carinho.', 'A Lilívia mandou um beijo para o quadro. Parecia que o Biso ia piscar.']));
      await lembrarBiso('BISA');
      add({ carinho: 24 }); grant('biso'); burst('heart', 5, place.lx, 60); }],
    ['★ Rezar', () => rezar()],
    ['★ Cantar na igreja', () => cantarNaIgreja()],
    ['Colo da Bisa', async () => { add({ carinho: 42, sono: 4 }); burst('heart', 6, place.lx, 70); grant('bisa'); comecarAnim('colo', 'BISA'); await falaDaBisa('A Bisa abraçou a Lilívia e cantou uma musiquinha bem baixinho.'); place.anim = null; }],
    ['Pular na sala', async () => {
      place.hop = true; for (let k = 0; k < 6; k++) { tone(300 + k * 40, 0.12, 'triangle', 0.05); await wait(260); } place.hop = false;
      add({ diversao: 22, sono: -6, carinho: 6 }); grant('pulo');
      await falaDaBisa('Pula, pula, pula! A Lilívia pulou na sala toda, e a Bisa só pediu: "Cuidado com a cabecinha!"'); }]
  ] },
  bisa_cozinha: { nome: 'Cozinha da Bisa', ir: 'Ir para a cozinha', fazer: [
    ['Bolo de fubá', boloDeFuba],
    ['Panelinhas', panelinhas],
    ['Lanchinho', async () => { add({ fome: 26, diversao: 6 }); sfx('eat'); await falaDaBisa('A Bisa trouxe pãozinho quentinho, um suquinho e uma frutinha picada.'); }]
  ] },
  bisa_costura: { nome: 'Sala de costura', ir: 'Ir para a costura', fazer: [
    ['Fazer crochê', () => fazerCroche()],
    ['Minha coleção', () => verPecas()],
    ['Enrolar o novelo', async () => { add({ diversao: 16, carinho: 10 }); burst('heart', 3, place.lx, 70); await falaDaBisa(sortear('novelo', ['O novelo rolou pela sala inteira, e a Lilívia foi atrás rindo.', 'A Lilívia enrolou o novelo. E a própria mão. E o cabelo da Bisa.'])); }],
    ['Caixa de botões', async () => { add({ diversao: 14, carinho: 10 }); burst('star', 3, place.lx, 60); await falaDaBisa(sortear('botoes', ['A Bisa abriu a lata de botões. A Lilívia separou os vermelhos... e depois misturou tudo de novo.', 'Um botão grande, um pequeno e um amarelo: a Lilívia escolheu o mais brilhante e não devolveu.'])); }]
  ] }
};
async function casaDaBisa() {
  for (; ;) {
    const aqui = COMODOS_BISA[place.bg] || COMODOS_BISA.bisavo, outros = Object.keys(COMODOS_BISA).filter(id => id !== place.bg);
    // os caminhos para os outros cômodos ficam sempre à vista (o menu mostra três linhas)
    const feitos = aqui.fazer.slice(0, 4).concat(outros.map(id => [COMODOS_BISA[id].ir, id]), aqui.fazer.slice(4)), op = feitos.map(a => a[0]).concat('Ir embora');
    const k = await choose(op, { cols: 2, prompt: aqui.nome });
    if (k < 0) { if (place.bg === 'bisavo') return; await irComodo('bisavo'); continue; }
    if (k >= feitos.length) return;
    const faz = feitos[k][1];
    if (typeof faz === 'string') await irComodo(faz); else { selo('bisavo'); await faz(); }
  }
}
PLACE_NAMES.bisa_cozinha = PLACE_NAMES.bisa_costura = 'Casa da Bisa';
VIDROS.bisa_cozinha = [99, 11, 34, 24]; VIDROS.bisa_costura = [13, 11, 36, 26];

function cozinhaDaBisa(c, t) {
  R(c, 0, 0, 240, 112, '#f6e2a8');
  for (let y = 40; y < 58; y += 6) for (let x = (y / 6 & 1) * 6; x < 240; x += 12) R(c, x, y, 6, 6, '#e8cc88');
  R(c, 0, 58, 240, 54, '#c87a52'); for (let y = 58; y < 112; y += 9) for (let x = (y / 9 & 1) * 12; x < 240; x += 24) R(c, x, y, 12, 9, '#b86a46');
  R(c, 0, 57, 240, 3, '#8a4a30');
  // fogão a lenha, com a panela no fogo
  R(c, 14, 0, 9, 46, '#5a5a66'); R(c, 14, 0, 2, 46, '#7a7a88');
  R(c, 4, 48, 44, 46, '#b0503a'); for (let y = 54; y < 94; y += 8) R(c, 4, y, 44, 1, '#8a3a2a'); R(c, 2, 44, 48, 6, '#38323c'); R(c, 2, 44, 48, 2, '#585260');
  R(c, 14, 62, 24, 18, '#24140c'); const f = (t >> 3) & 1; R(c, 18, 70 - f * 3, 5, 10 + f * 3, '#e8602a'); R(c, 24, 66 + f * 2, 6, 14 - f * 2, '#f6a030'); R(c, 31, 71 - f, 4, 9 + f, '#e8602a'); R(c, 25, 72, 3, 8, '#f8d860');
  R(c, 26, 32, 18, 12, '#8a92a4'); R(c, 24, 31, 22, 3, '#b8c0d0'); R(c, 33, 28, 4, 3, '#38323c'); for (let i = 0; i < 2; i++) { const p = (t / 2 + i * 9) % 18; disc(c, 31 + i * 9 + Math.round(Math.sin(p / 3) * 2), 27 - p, 2, 2, 'rgba(255,255,255,.6)'); }
  // janela com cortina
  R(c, 96, 8, 40, 30, '#8a5a38'); R(c, 99, 11, 34, 24, '#bfe4f8'); R(c, 115, 11, 2, 24, '#8a5a38'); R(c, 99, 22, 34, 2, '#8a5a38'); R(c, 94, 6, 44, 6, '#e8707a'); [96, 129].forEach(x => R(c, x, 12, 7, 16, '#e8707a'));
  // prateleira com potes e panelas penduradas
  R(c, 146, 20, 56, 3, '#8a5a38'); [['#f8f0d0', 149], ['#e8b860', 161], ['#c87850', 173], ['#f8f0d0', 187]].forEach(([cor, x]) => { R(c, x, 9, 9, 11, cor); R(c, x, 7, 9, 3, '#7a4a2a'); });
  R(c, 150, 30, 48, 2, '#5a3a22'); [158, 174, 190].forEach((x, i) => { R(c, x, 32, 1, 5, '#5a3a22'); disc(c, x, 42, 6 - i, 5 - (i >> 1), '#8a92a4'); disc(c, x, 41, 4 - i, 3, '#b8c0d0'); });
  // geladeira
  R(c, 212, 26, 26, 68, '#f4f6fa'); R(c, 212, 26, 26, 2, '#ffffff'); R(c, 212, 48, 26, 2, '#b8c0d0'); R(c, 215, 36, 2, 9, '#8a92a4'); R(c, 215, 54, 2, 14, '#8a92a4'); R(c, 226, 56, 5, 5, '#e84a5a'); R(c, 221, 64, 5, 5, '#f2c230');
  // mesa com toalha quadriculada
  R(c, 86, 100, 4, 12, '#6a4428'); R(c, 150, 100, 4, 12, '#6a4428'); R(c, 80, 92, 80, 10, '#fff4f4'); for (let x = 80; x < 160; x += 10) R(c, x, 92, 5, 5, '#e8707a'); for (let x = 85; x < 160; x += 10) R(c, x, 97, 5, 5, '#e8707a');
  if (!mini) { R(c, 104, 90, 32, 3, '#ffffff'); R(c, 108, 82, 24, 9, '#f0c050'); R(c, 108, 82, 24, 2, '#f8da80'); R(c, 118, 84, 4, 7, '#c8902a'); }
}
function costuraDaBisa(c, t) {
  R(c, 0, 0, 240, 112, '#e6d4ee'); for (let x = 6; x < 240; x += 16) R(c, x, 0, 1, 58, '#d8c0e4');
  R(c, 0, 58, 240, 54, '#c89a6a'); R(c, 0, 58, 240, 3, '#8a5a38'); for (let y = 68; y < 112; y += 11) R(c, 0, y, 240, 1, '#b48858');
  // janela
  R(c, 10, 8, 42, 32, '#8a5a38'); R(c, 13, 11, 36, 26, '#bfe4f8'); R(c, 30, 11, 2, 26, '#8a5a38'); R(c, 8, 40, 46, 3, '#8a5a38');
  // quadro com as peças de crochê já feitas
  R(c, 66, 4, 80, 46, '#8a5a38'); R(c, 69, 7, 74, 40, '#fff4e4'); const tem = pecasFeitas();
  PECAS_CROCHE.forEach((p, i) => { const x = 82 + (i % 3) * 24, y = 17 + (i / 3 | 0) * 20; R(c, x, y - 9, 1, 4, '#8a6a4a'); pecinha(c, p.id, x, y, tem.includes(p.id) ? p.cor : '#e4d4c0'); });
  // prateleira de panos
  [20, 44].forEach(y => R(c, 158, y, 76, 3, '#8a5a38'));
  ['#e86a8a', '#4a86d0', '#f2c230', '#5aa86a', '#c07ad8', '#f09050'].forEach((cor, i) => { const x = 162 + (i % 3) * 24, y = i < 3 ? 10 : 34; R(c, x, y, 18, 10, cor); R(c, x, y, 18, 2, '#ffffff'); disc(c, x + 3, y + 5, 3, 4, '#fff8e8'); });
  // cesto de novelos
  [['#e86a8a', 10, 84], ['#4a86d0', 20, 82], ['#f2c230', 28, 86]].forEach(([cor, x, y]) => { disc(c, x, y, 6, 6, cor); R(c, x - 4, y - 1, 9, 1, '#ffffff'); });
  R(c, 3, 87, 34, 16, '#b8804a'); for (let x = 6; x < 36; x += 6) R(c, x, 89, 2, 12, '#8a5a30'); R(c, 3, 87, 34, 2, '#d8a060');
  // máquina de costura na mesinha
  R(c, 92, 92, 62, 5, '#8a5a38'); R(c, 96, 97, 4, 15, '#6a4428'); R(c, 146, 97, 4, 15, '#6a4428'); R(c, 116, 104, 16, 3, '#38323c');
  R(c, 104, 87, 40, 5, '#24243a'); R(c, 132, 70, 10, 17, '#24243a'); R(c, 108, 68, 34, 7, '#24243a'); R(c, 108, 75, 7, 8, '#24243a'); R(c, 111, 83, 1, 4, '#c8c8d0'); R(c, 118, 70, 10, 2, '#f2c230'); disc(c, 145, 74, 4, 4, '#b8c0d0'); R(c, 118, 63, 5, 5, '#e86a8a');
  R(c, 96, 90, 22, 2, '#f8b0cc');
  // manequim com vestidinho
  R(c, 221, 84, 3, 22, '#6a4428'); R(c, 213, 105, 19, 3, '#6a4428'); disc(c, 222, 56, 5, 5, '#d8b890'); R(c, 215, 60, 15, 12, '#f8d060'); for (let i = 0; i < 12; i++) R(c, 215 - (i >> 1), 72 + i, 15 + i, 1, '#f8d060'); R(c, 215, 70, 15, 2, '#e8707a');
}
const _interiorAntesDaBisa = drawInterior2;
drawInterior2 = function (c, kind, t) { return kind === 'bisa_cozinha' ? cozinhaDaBisa(c, t) : kind === 'bisa_costura' ? costuraDaBisa(c, t) : _interiorAntesDaBisa(c, kind, t); };
