'use strict';
// ===== A Bacana Pizzaria: montar a pizza, girar a massa e jantar em família =====

PEOPLE.pizzaiolo = { skin: '#d8a078', hair: '#2a1a14', style: 'short', beard: 'rala', top: '#f4f4f4', gola: 'camisa', ml: true, bottom: '#2a2a38', shoe: '#22222a', hat: '#ffffff', wave: true, nm: 'PIZZAIOLO' };
ID_DE['PIZZAIOLO'] = 'pizzaiolo';

const SABORES = [['Mussarela', '#fbe9a0'], ['Calabresa', '#b83a2a'], ['Frango', '#f0d8a8'], ['Milho', '#f8c820'], ['Tomate', '#e0402c'], ['Chocolate', '#6a3a22']];
// a pizza com o sabor escolhido (x, y = centro)
function drawPizza(c, x, y, rx, sabores) {
  const ry = Math.round(rx * .62);
  disc(c, x, y + 2, rx + 2, ry + 2, '#8a5a30'); disc(c, x, y, rx, ry, '#e0a860'); disc(c, x, y, rx - 4, ry - 3, sabores.some(s => s === 'Chocolate') ? '#7a4a2a' : '#f8d870');
  sabores.forEach((s, k) => { const cor = SABORES.find(q => q[0] === s)[1]; for (let i = 0; i < 7; i++) { const a = i * .9 + k * 2.1, d = .25 + ((i * 3 + k) % 5) * .11; disc(c, x + Math.round(Math.cos(a) * rx * d), y + Math.round(Math.sin(a) * ry * d), 3, 2, cor); } });
  for (let i = 0; i < 4; i++) { const a = i * .785; for (let d = -rx + 5; d < rx - 4; d += 2) R(c, x + Math.round(Math.cos(a) * d), y + Math.round(Math.sin(a) * d * .62), 1, 1, '#c88a40'); }
}
const bebezinha = () => ageM() < 12;
async function montarPizza() {
  await say('Mãos lavadas? Então escolhe dois sabores para a nossa pizza!', { who: 'PIZZAIOLO' });
  const escolhidos = [];
  while (escolhidos.length < 2) {
    const L = SABORES.map(s => s[0]).filter(s => !escolhidos.includes(s));
    const i = await choose(L, { cols: 2, prompt: 'Sabor ' + (escolhidos.length + 1) + ' de 2' }); if (i < 0 || i >= L.length) break;
    escolhidos.push(L[i]); sfx('ok');
  }
  if (!escolhidos.length) escolhidos.push('Mussarela');
  const h = await timing({ theme: 'bolo', title: 'PIZZA DA LILÍVIA', ings: ['flour', 'milk', 'pan'] });
  overlay = c => { R(c, 24, 8, 192, 96, '#24243a'); R(c, 26, 10, 188, 92, '#fff4d8'); Font.draw(c, 'SAIU DO FORNO!', 120 - (Font.width('SAIU DO FORNO!') >> 1), 15, '#b83a2a'); drawPizza(c, 120, 62, 52, escolhidos); for (let i = 0; i < 3; i++) R(c, 92 + i * 28 + Math.round(Math.sin(T / 6 + i) * 3), 28 - ((T >> 2) + i * 3) % 8, 2, 6, '#c8c8d0'); };
  try { sfx('good'); await wait(2200); } finally { overlay = null; }
  marcar('cozinha'); add({ diversao: 18, carinho: 8 }); if (!bebezinha()) add({ fome: 40 }); burst('star', 6, place.lx, 60);
  await say(bebezinha() ? 'Que cheiro bom! A Lilívia ficou só olhando, e o papai "provou por ela". Três pedaços.' : (h >= 2 ? 'Bela pizza! Vou até colocar no cardápio: "Especial da Lilívia".' : 'Ficou torta, com o recheio todo de um lado. Deliciosa!'), bebezinha() ? {} : { who: 'PIZZAIOLO' });
  if (h && !bebezinha()) await provar({ n: 'Pizza', i: [], ic: 'sweet' }, 'PIZZAIOLO');
  grant('pizza'); await rewardStars('pizza', 1 + h);
}
async function girarMassa() {
  await say('Olha a massa voando! Toque na hora certa para pegar.', { who: 'PIZZAIOLO' });
  await jogo({ theme: 'danca', title: 'GIRA A MASSA', rounds: 4 }, { diversao: 22, carinho: 6 }, 'Nem um furinho na massa! Temos uma pizzaiola.', 'A massa virou chapéu do pizzaiolo. Ela riu até soluçar.', 'PIZZAIOLO', 'massa');
}
async function atenderMesa() {
  await say('A mesa três fez o pedido. Me ajuda a lembrar?', { who: 'PIZZAIOLO' });
  const r = await lembrarPedido('PIZZAIOLO', SABORES.map(s => s[0]), 'Qual pizza?'); add({ diversao: 16, carinho: 6 });
  await say(r.certos === r.n ? 'Pedido certinho! Garçonete nota dez.' : 'Veio pizza trocada, e a mesa três adorou a surpresa.', { who: 'PIZZAIOLO' });
  await rewardStars('mesa', 1 + r.certos);
}

PREDIOS.pizzaria = function (c, x, y) {
  R(c, x, y + 4, 48, 29, '#24243a'); R(c, x + 1, y + 5, 46, 27, '#f8ead0'); R(c, x + 1, y + 5, 46, 6, '#2a7a3a'); toldo(c, x, y + 11, '#d8302c', '#fff8f0');
  R(c, x + 4, y + 19, 26, 12, '#24243a'); R(c, x + 5, y + 20, 24, 10, '#ffe8a0'); drawPizza(c, x + 17, y + 25, 7, ['Calabresa']);
  R(c, x + 34, y + 18, 11, 15, '#24243a'); R(c, x + 35, y + 19, 9, 14, '#8a3a24'); R(c, x + 41, y + 26, 2, 2, '#f8d060');
  placa(c, x, y + 7, 'BACANA\nPIZZARIA');
};
function drawPizzaria(c, t) {
  R(c, 0, 0, 240, 112, '#f4dcae'); R(c, 0, 66, 240, 46, '#a86a44'); for (let y = 74; y < 112; y += 10) R(c, 0, y, 240, 1, '#8a5234'); R(c, 0, 64, 240, 3, '#6a3a20');
  placaNoAlto(c, 28, () => { R(c, 54, 6, 132, 22, '#24243a'); R(c, 56, 8, 128, 18, '#d8302c'); R(c, 56, 8, 128, 3, '#2a7a3a'); R(c, 56, 23, 128, 3, '#2a7a3a'); Font.draw(c, 'BACANA PIZZARIA', 120 - (Font.width('BACANA PIZZARIA') >> 1), 14, '#fff8e8'); });
  // forno a lenha
  disc(c, 208, 48, 30, 24, '#b8603c'); R(c, 178, 46, 60, 22, '#b8603c'); for (let y = 30; y < 66; y += 6) for (let x = 182 + (y % 12); x < 234; x += 12) R(c, x, y, 9, 1, '#8a4428');
  disc(c, 208, 56, 15, 11, '#2a1a14'); R(c, 193, 56, 31, 8, '#2a1a14'); for (let i = 0; i < 9; i++) { const h = 3 + ((t >> 2) + i * 3) % 7; R(c, 196 + i * 3, 63 - h, 2, h, i & 1 ? '#f89020' : '#f8d030'); } R(c, 190, 64, 36, 3, '#6a5a52'); R(c, 204, 8, 8, 18, '#8a4428');
  // mesa com toalha xadrez e quadrinhos
  [[10, 34], [34, 30]].forEach(([x, y]) => { R(c, x, y, 18, 18, '#6a3a20'); R(c, x + 2, y + 2, 14, 14, '#fff4d8'); drawPizza(c, x + 9, y + 9, 5, ['Tomate']); });
  R(c, 60, 72, 70, 8, '#fff'); for (let x = 60; x < 130; x += 10) { R(c, x, 72, 5, 4, '#d8302c'); R(c, x + 5, 76, 5, 4, '#d8302c'); } R(c, 92, 80, 6, 20, '#6a3a20'); drawPizza(c, 95, 68, 12, ['Calabresa', 'Milho']);
}

PLACES.pizzaria = async function () {
  place.lx = 196; place.actors = [actor('papaleco', 30), actor('mamaleca', 84), actor('pizzaiolo', 146)];
  await say(sortear('pizza1', ['Benvenuti! A mesa da Lilívia está esperando.', 'Chegou a família! O forno já está quentinho.', 'Bem-vindos à Bacana! Hoje a massa está especial.']), { who: 'PIZZAIOLO' });
  await comQuem([
    { t: 'Fazer pizza', who: 'PIZZAIOLO', semExtras: true, a: [
      ['Montar a pizza', montarPizza],
      ['Girar a massa', girarMassa],
      ['Atender a mesa', atenderMesa]] },
    { t: 'Jantar em família', who: 'PAPALECO', semExtras: true, a: [
      ['Comer junto', async () => { if (bebezinha()) { add({ fome: 40, carinho: 10 }); sfx('eat'); await say('Enquanto a pizza vinha, a Lilívia mamou no colo e dormiu de boca aberta.'); } else { add({ fome: 45, carinho: 14 }); sfx('eat'); burst('heart', 5, place.lx, 70); await say('Um pedacinho cortado bem pequeno, soprado três vezes. Hummm!'); } }],
      ['Brindar', 'Copos para o alto! O dela bateu mais forte que todos.', 'B'],
      ['Desenhar', 'O jogo americano virou obra de arte com giz de cera.', 'S']] },
    { t: 'Mamaleca', who: 'MAMALECA', semExtras: true, a: [
      ['Limpar a boca', 'A Mamaleca limpou molho do nariz, da testa e de trás da orelha. Como?', 'C'],
      ['Foto da mesa', 'Clique! Pizza, família e uma carinha toda lambuzada.', 'B']] }
  ]);
  place.lx = 190;
};

CAR_DEST.pizzaria = [['PAPALECO', 'Hoje ninguém cozinha: vamos à Bacana Pizzaria!'], ['MAMALECA', 'Levei babador. Dois. Três, para garantir.'], ['PAPALECO', 'O meu pedaço é meu. Aviso desde já.']];
CAR_VOLTA.pizzaria = [['PAPALECO', 'Comi tanto que vou dirigir bem devagar.'], ['MAMALECA', 'A menina está cheirando a orégano.'], ['PAPALECO', 'Sobrou um pedaço. É o café da manhã!']];
CAR_CHEGADA.pizzaria = 'Chegamos na Bacana! Sente o cheirinho do forno a lenha?';
PLACE_NAMES.pizzaria = 'Bacana Pizzaria';
DESEJOS.push(['v_pizzaria', 'comer pizza na Bacana']);
JEITOS.cozinheira.de.v_pizzaria = 2;
ACH.push(['pizza', 'Pizzaiola da Bacana']);
