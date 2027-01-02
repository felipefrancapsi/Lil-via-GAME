'use strict';
// ===== Iraídes Decor (a loja) e a casa do Tio Edson, com a família inteira =====
// ---------- o showroom de festas: cinco peças, quatro opções cada (ela aluga mesas, cadeiras, sousplats, lustres) ----------
const PECAS = [
  ['painel', 'Painel', ['branco', 'verde', 'amarelo', 'rosa'], [8, 10, 58, 70]],
  ['lustre', 'Lustre', ['de cristal', 'dourado', 'de flores', 'de luzinhas'], [98, 2, 52, 30]],
  ['toalha', 'Toalha', ['azul', 'verde', 'amarela', 'rosa'], [78, 62, 92, 28]],
  ['canto', 'Cantinho', ['com balões', 'com arranjo', 'com louças', 'com bolo'], [184, 22, 48, 60]],
  ['supla', 'Sousplat', ['dourado', 'prateado', 'de palha', 'colorido'], [78, 44, 92, 17]]
];
const COR_TOALHA = [['#4a86d0', '#7ab0ea', '#2f62a8'], ['#3f9a5c', '#74c48a', '#2a7040'], ['#f0bc34', '#fbdc7c', '#c08e18'], ['#ec7ca4', '#fbb0c8', '#c0527c']];
const COR_PAINEL = [['#ffffff', '#dcd8e4'], ['#8ac89a', '#5aae6c'], ['#fbe08a', '#e8b838'], ['#f8b8cc', '#e088a8']];
const SALA0 = [1, 0, 3, 0, 0];
const salaDaLoja = () => S && Array.isArray(S.showroom) && S.showroom.length === 5 ? S.showroom : SALA0;
function drawSalaDecor(c, s, sel = -1) {
  R(c, 0, 0, 240, 80, '#f4ece0'); for (let x = 12; x < 240; x += 24) R(c, x, 4, 1, 72, '#e8dcca'); R(c, 0, 76, 240, 4, '#ffffff'); R(c, 0, 80, 240, 32, '#c89868'); R(c, 0, 80, 240, 1, '#8a6038'); for (let x = 0; x < 240; x += 32) R(c, x + 8, 81, 1, 31, '#b88658');
  const disco = (x, y, rx, ry, k) => disc(c, x, y, rx, ry, k);
  // painel de tecido com arco de balões
  const [k1, k2] = COR_PAINEL[s[0]]; R(c, 14, 20, 46, 60, k1); for (let x = 19; x < 60; x += 9) R(c, x, 20, 3, 60, k2); R(c, 12, 18, 50, 3, '#b8863a');
  for (let i = 0; i <= 10; i++) { const a = Math.PI + i * Math.PI / 10, x = Math.round(37 + Math.cos(a) * 26), y = Math.round(38 + Math.sin(a) * 24); disco(x, y, 6, 6, [k2, '#ffffff', '#e8c060'][i % 3]); R(c, x - 2, y - 3, 2, 2, '#ffffff'); }
  // lustre pendurado
  const L = 124; R(c, L - 1, 2, 2, 8, '#b8863a');
  if (s[1] === 0) { R(c, L - 20, 10, 40, 2, '#d8a850'); for (let i = -2; i <= 2; i++) { R(c, L + i * 9 - 1, 7, 3, 3, '#fff6c0'); R(c, L + i * 9, 12, 1, 6 + (2 - Math.abs(i)) * 4, '#a8d8ec'); R(c, L + i * 9 - 1, 18 + (2 - Math.abs(i)) * 4, 3, 3, '#e8f8ff'); } }
  if (s[1] === 1) { disco(L, 18, 20, 9, '#c8921c'); disco(L, 17, 17, 7, '#f8d860'); disco(L, 16, 9, 4, '#fff6c0'); for (let i = -2; i <= 2; i++) R(c, L + i * 8, 26, 1, 4, '#d8a850'); }
  if (s[1] === 2) { R(c, L - 20, 10, 40, 2, '#4a9a5a'); for (let i = 0; i < 11; i++) { const x = L - 20 + i * 4, y = 13 + (i % 3) * 4; R(c, x, 11, 1, y - 11, '#4a9a5a'); disco(x, y, 3, 3, ['#f0709a', '#ffffff', '#f8c030', '#b48ae4'][i % 4]); R(c, x, y, 1, 1, '#fff6c0'); } }
  if (s[1] === 3) { for (let j = 0; j < 3; j++) for (let i = 0; i <= 8; i++) { const x = L - 24 + i * 6, y = 9 + j * 7 + Math.round(Math.sin(i / 8 * Math.PI) * 5); R(c, x, y - 1, 1, 1, '#6a6a4a'); disco(x, y + 1, 1, 1, (i + j + (T >> 4)) % 3 ? '#ffe07a' : '#fff6c0'); } }
  // cadeiras douradas, atrás da mesa
  [88, 120, 152].forEach(x => { R(c, x - 8, 36, 16, 2, '#f8d860'); [-8, -3, 2, 6].forEach(d => R(c, x + d, 38, 2, 26, '#c8921c')); R(c, x - 9, 34, 3, 3, '#f8d860'); R(c, x + 6, 34, 3, 3, '#f8d860'); });
  // mesa posta: toalha, sousplats, taças e arranjo
  const [a, b, d] = COR_TOALHA[s[2]]; R(c, 76, 56, 96, 7, b); R(c, 78, 63, 92, 27, a); for (let x = 84; x < 168; x += 12) R(c, x, 63, 3, 27, d); for (let x = 78; x < 170; x += 8) disco(x + 4, 90, 4, 2, a); R(c, 82, 91, 3, 8, '#6a4028'); R(c, 163, 91, 3, 8, '#6a4028');
  const sp = [['#f8d860', '#c8921c'], ['#e4e8f0', '#9aa4b8'], ['#d8b070', '#a87c40'], ['#f0709a', '#4a86d0']][s[4]];
  [90, 124, 158].forEach(x => { disco(x, 58, 11, 4, sp[1]); disco(x, 57, 10, 3, sp[0]); disco(x, 57, 7, 2, '#ffffff'); R(c, x + 9, 47, 5, 5, '#d8f0fc'); R(c, x + 11, 52, 1, 5, '#a8c8d8'); });
  R(c, 104, 47, 7, 9, '#ffffff'); disco(104, 44, 4, 4, '#f0709a'); disco(111, 45, 4, 4, '#f8c030'); disco(108, 40, 4, 4, '#ffffff');
  // cantinho
  if (s[3] === 0) { [[196, 34, '#f0709a'], [212, 26, '#f8c030'], [224, 40, '#6ab0ec'], [206, 46, '#78cc78']].forEach(([x, y, k]) => { R(c, x, y + 7, 1, 74 - y, '#9a8a8a'); disco(x, y, 8, 9, k); R(c, x - 3, y - 4, 2, 3, '#ffffff'); }); R(c, 198, 80, 22, 4, '#b8863a'); }
  if (s[3] === 1) { R(c, 200, 62, 17, 18, '#f4f0e8'); R(c, 198, 60, 21, 3, '#d8a850'); [[-12, 44], [12, 42], [0, 30], [-7, 34], [8, 32], [-4, 50], [6, 52]].forEach(([x, y], i) => { R(c, 208 + x * .5, y, 1, 60 - y, '#2f7040'); disco(208 + x, y, 6, 5, ['#f0709a', '#ffffff', '#f8a8c4', '#b48ae4'][i % 4]); R(c, 208 + x, y, 1, 1, '#f8c030'); }); }
  if (s[3] === 2) { R(c, 188, 24, 42, 58, '#a8703c'); [28, 46, 64].forEach(y => { R(c, 191, y, 36, 14, '#6a4028'); for (let i = 0; i < 3; i++) { disco(198 + i * 11, y + 7, 5, 5, '#ffffff'); disco(198 + i * 11, y + 7, 3, 3, ['#d8e8f8', '#fbe8c0', '#fbd8e4'][i]); } }); }
  if (s[3] === 3) { R(c, 190, 66, 38, 4, '#ffffff'); R(c, 207, 70, 4, 12, '#b8863a'); R(c, 200, 82, 18, 3, '#b8863a'); [[194, 52, 30, 14], [199, 40, 20, 12], [204, 30, 10, 10]].forEach(([x, y, w, h]) => { R(c, x, y, w, h, '#fbd8e4'); R(c, x, y, w, 3, '#ffffff'); for (let i = 2; i < w; i += 5) R(c, x + i, y + 3, 2, 2, '#ffffff'); }); R(c, 208, 24, 2, 6, '#f8c030'); }
  if (sel >= 0) { const [x, y, w, h] = PECAS[sel][3], k = (T >> 4) & 1 ? '#e8407a' : '#ffffff'; R(c, x, y, w, 1, k); R(c, x, y + h, w, 1, k); R(c, x, y, 1, h, k); R(c, x + w, y, 1, h, k); }
}
const CENTROS_DAS_PECAS = PECAS.map(p => [p[3][0] + p[3][2] / 2, p[3][1] + p[3][3] / 2]);
const pecaEm = (x, y) => PECAS.findIndex(p => { const [a, b, w, h] = p[3]; return x >= a && x <= a + w && y >= b && y <= b + h; });
// cada cliente faz três pedidos; toque em cada peça para trocar até acertar
const CLIENTES = ['rayssa', 'estela', 'marina', 'kadu', 'carla', 'fabio', 'grazy', 'silas', 'nany', 'maciel', 'luh', 'phelipe'];
async function jogoClientes() {
  const fila = CLIENTES.slice().sort(() => Math.random() - .5), META = 4; let n = 0, sel = 2, s, ped, feliz = -99, nova = false;
  const novo = () => { s = PECAS.map(() => Math.floor(Math.random() * 4)); const quais = [0, 1, 2, 3, 4].sort(() => Math.random() - .5).slice(0, 3).sort(); ped = quais.map(i => [i, (s[i] + 1 + Math.floor(Math.random() * 3)) % 4]); };
  novo();
  await partida(75, (c, r) => {
    if (nova && T - feliz > 55) { nova = false; if (n < META) novo(); }
    drawSalaDecor(c, s, nova ? -1 : sel); retrato(c, fila[Math.min(n - (nova ? 1 : 0), META - 1)], 24, 111, 1.15, nova ? { arms: 'up' } : {}); lili(c, 222, 110, .95, { pose: nova ? 'up' : undefined });
    if (nova) Font.draw(c, 'Amei!', 12, 34, '#e8407a', '#ffffff');
    box(c, 0, 112, W, 48, { fill: '#f0f0f8' }); ped.forEach(([i, q], j) => { const ok = s[i] === q; Font.draw(c, (ok ? '★ ' : '- ') + PECAS[i][1] + ' ' + PECAS[i][2][q], 12, 118 + j * 11, ok ? '#2f8a4a' : '#303040'); });
    const t = 'Cliente ' + Math.min(META, n + (nova ? 0 : 1)) + ' de ' + META; Font.draw(c, t, 230 - Font.width(t), 118, '#8a5a8a'); Font.draw(c, 'B: pular', 230 - Font.width('B: pular'), 148, '#8a8aa0'); barraTempo(c, r);
  }, e => {
    if (nova) return n >= META;
    if (e.k && e.k !== 'a') { sel = paraOLado(CENTROS_DAS_PECAS, sel, e.k); sfx('ok'); return; }
    if (e.x !== undefined) { const i = pecaEm(e.x, e.y); if (i < 0) return; sel = i; }
    s[sel] = (s[sel] + 1) % 4; tone(360 + s[sel] * 60, .07, 'triangle', .06);
    if (ped.every(([i, q]) => s[i] === q)) { n++; nova = true; feliz = T; sfx('good'); burst('heart', 5, 40, 60); }
  });
  passar(20); add({ diversao: 12 + n * 3, carinho: 6 }); if (n >= META) grant('decoradora');
  await say(n >= META ? 'Quatro festas montadas! Lilívia, você leva jeito. Quer ser minha sócia?' : n ? (n === 1 ? 'Um cliente' : n + ' clientes') + ' com a festa do jeitinho certo. Obrigada pela ajuda!' : 'Montar festa pede calma mesmo. Vamos tentar outra vez?', { who: 'TIA IRAÍDES' });
  await rewardStars('decor', n);
}
// a vitrine da loja: monta do jeito que quiser, e fica assim para a próxima visita
async function montarVitrine() {
  const s = salaDaLoja().slice(); let sel = 2, mexeu = 0;
  await partida(90, c => { drawSalaDecor(c, s, sel); lili(c, 222, 110, .95); faixa(c, PECAS[sel][1] + ' ' + PECAS[sel][2][s[sel]], 'Toque para trocar   B: pronto'); }, e => {
    if (e.k && e.k !== 'a') { sel = paraOLado(CENTROS_DAS_PECAS, sel, e.k); sfx('ok'); return; }
    if (e.x !== undefined) { const i = pecaEm(e.x, e.y); if (i < 0) return; sel = i; }
    s[sel] = (s[sel] + 1) % 4; mexeu++; tone(360 + s[sel] * 60, .07, 'triangle', .06);
  });
  S.showroom = s; save(); if (!mexeu) return; passar(15); add({ diversao: 16, carinho: 8 }); grant('vitrine'); sfx('good'); burst('star', 6, 130, 50);
  await say(sortear('vitrine', ['Ficou lindo! Vou deixar o showroom assim, do jeitinho da Lilívia.', 'Olha essa mesa! Quem passar na rua vai querer alugar a festa inteira.', 'Que bom gosto! Essa festa tem a sua cara.']), { who: 'TIA IRAÍDES' });
}
// ---------- enfeites que só a Iraídes Decor vende ----------
const DA_DECOR = [['costela', 'Vaso de folhagem', 10], ['quadromar', 'Quadro do mar', 10], ['espelho', 'Espelho dourado', 14], ['poltrona', 'Poltrona fofa', 16], ['lustre', 'Lustre de cristal', 20]];
LOJA.find(x => x[0] === 'enfeite')[2].push(...DA_DECOR.map(([id, n]) => [id, n, 0, '@']));
Object.assign(ENFEITE_DES, {
  costela: c => { R(c, 217, 86, 15, 14, '#f0ece4'); R(c, 215, 84, 19, 3, '#ffffff'); R(c, 217, 92, 15, 2, '#d8a850'); [[-8, 74], [8, 72], [0, 64], [-4, 78], [6, 80]].forEach(([a, y]) => { R(c, 224 + a * .5, y, 1, 86 - y, '#2f7040'); disc(c, 224 + a, y, 6, 5, '#3f9a5c'); R(c, 224 + a, y - 3, 1, 7, '#8ad08a'); R(c, 224 + a + 3, y - 1, 3, 1, '#2f7040'); R(c, 224 + a - 5, y + 1, 3, 1, '#2f7040'); }); },
  quadromar: c => { c.translate(-156, 14); R(c, 160, 8, 34, 22, '#b8863a'); R(c, 162, 10, 30, 18, '#a8dcf8'); disc(c, 185, 14, 2, 2, '#ffd850'); R(c, 162, 19, 30, 9, '#3a94c8'); R(c, 170, 18, 9, 3, '#a8603a'); R(c, 174, 12, 1, 6, '#6a4028'); R(c, 175, 13, 3, 4, '#ffffff'); [[164, 23], [176, 25], [184, 22]].forEach(([x, y]) => R(c, x, y, 5, 1, '#c8ecff')); },
  espelho: c => { disc(c, 92, 30, 12, 16, '#c8921c'); disc(c, 92, 30, 11, 15, '#f8d860'); disc(c, 92, 30, 9, 13, '#c4e8f4'); for (let i = 0; i < 9; i++) R(c, 87 + i, 36 - i * 2, 2, 2, '#f4fcff'); R(c, 90, 13, 5, 3, '#f8d860'); },
  poltrona: c => { c.translate(-45, 0); R(c, 134, 68, 26, 20, '#3f9a5c'); R(c, 134, 68, 26, 2, '#74c48a'); R(c, 129, 76, 7, 20, '#3f9a5c'); R(c, 158, 76, 7, 20, '#3f9a5c'); R(c, 129, 76, 7, 2, '#74c48a'); R(c, 158, 76, 7, 2, '#74c48a'); R(c, 136, 84, 22, 8, '#74c48a'); R(c, 136, 92, 22, 4, '#2a7040'); R(c, 141, 74, 12, 10, '#f8d460'); [131, 159].forEach(x => R(c, x, 96, 3, 4, '#6a4028')); },
  lustre: c => { c.translate(-60, 0); const b = (T >> 4) & 1; R(c, 119, 3, 2, 6, '#b8863a'); R(c, 106, 9, 28, 2, '#d8a850'); disc(c, 120, 10, 4, 3, '#f8d860'); [106, 113, 120, 127, 133].forEach((x, i) => { R(c, x - 1, 6, 3, 3, (b + i) % 2 ? '#fff6c0' : '#ffe07a'); R(c, x, 11, 1, 5 + (i === 2 ? 4 : i % 2 * 2), '#c4e8f4'); R(c, x - 1, 15 + (i === 2 ? 4 : i % 2 * 2), 3, 2, (b + i) % 2 ? '#ffffff' : '#9ad4ec'); }); }
});
Object.assign(ENFEITE_CX, { costela: [209, 58, 30, 42], quadromar: [4, 22, 34, 22], espelho: [80, 13, 25, 34], poltrona: [84, 68, 36, 32], lustre: [44, 3, 32, 20] });
async function comprarNaDecor() {
  let sel = 0;
  try {
    for (; ;) {
      const rot = DA_DECOR.map(([id, n, p]) => n + (tem(id) ? ' (meu)' : ': ' + p + ' ★'));
      overlay = c => { const x = menuUI && DA_DECOR[menuUI.sel]; _prova = x ? { enfeite: x[0] } : null; try { drawProva(c, 'enfeite', x && x[0]); } finally { _prova = null; } const t = S.stars + (S.stars === 1 ? ' estrela' : ' estrelas'); box(c, 3, 3, 28 + Font.width(t), 16, { inner: '#f8d95e' }); c.drawImage(ICON.star, 9, 7); Font.draw(c, t, 21, 8, '#303040'); };
      const i = await choose(rot.concat('Voltar'), { cols: 1, start: sel, prompt: 'Assim fica no quarto' }); if (i < 0 || i >= DA_DECOR.length) return;
      sel = i; const [id, n, p] = DA_DECOR[i];
      if (tem(id)) { await say(n + ' já está na sua casa. Para mudar de lugar, é só arrastar em Decorar o quarto.', { who: 'TIA IRAÍDES' }); continue; }
      if (S.stars < p) { sfx('miss'); await say('Faltam ' + (p - S.stars) + ' ★. Fica guardado aqui para você, combinado?', { who: 'TIA IRAÍDES' }); continue; }
      if (await choose(['Comprar', 'Agora não'], { cols: 1, boxW: 120, prompt: n + ' por ' + p + ' ★?' }) !== 0) continue;
      S.stars -= p; darItem(id); grant('decor'); marcar('loja'); sfx('grow'); burst('star', 10, 150, 60); save();
      await say('Embrulhado com laço! Quando vocês chegarem em casa, já vai estar no quarto da Lilívia.', { who: 'TIA IRAÍDES' });
    }
  } finally { overlay = null; _prova = null; }
}
PLACES.decor = async function () {
  place.actors = [actor('iraides', 60)];
  await say(sortear('decor1', ['Oi, mulher! Bem-vinda à Iraídes Decor! Aqui a festa já está montada para você escolher.', 'Oi, mulher! Chegou a minha consultora de festas, a Lilívia!', 'Oi, mulher! Entra, que chegaram lustres e sousplats novos para alugar.']), { who: 'TIA IRAÍDES' });
  await comQuem([{ t: 'Tia Iraídes', who: 'TIA IRAÍDES', ach: 'iraides', a: [
    ['Montar festas', jogoClientes], ['Arrumar a mesa', montarVitrine], ['Enfeites do quarto', comprarNaDecor],
    ['Ver os lustres', 'Os lustres acenderam um por um. A Lilívia abriu a boca e não piscou.', 'S'],
    ['Os sousplats', 'Ela contou os sousplats: um, dois, prato! E quis um de cada cor.', 'S'],
    ['A cadeirinha', 'Sentou na cadeira dourada da festa, bem comportada, por quase três segundos.', 'B'],
    ['Colo', 'No colo da Tia Iraídes, ela viu a loja inteira de cima e aprovou.', 'C'],
    ['Descansar', 'Atrás do painel tem uma almofada grande. A Lilívia encostou e suspirou.', 'R']] }]);
};

// ---------- a casa do Tio Edson e da Tia Iraídes ----------
const CHARADAS = [
  ['O que é, o que é: tem dente, mas não morde?', 'O pente', 'O jacaré', 'O sapato'], ['O que é, o que é: cai em pé e corre deitada?', 'A chuva', 'A bola', 'A Tia Iraídes'],
  ['O que é, o que é: quanto mais se tira, maior fica?', 'O buraco', 'O bolo', 'O cabelo'], ['O que é, o que é: tem coroa, mas não é rei?', 'O abacaxi', 'O leão', 'O Guilherme'],
  ['O que é, o que é: tem asa, mas não voa?', 'A xícara', 'O passarinho', 'A borboleta'], ['O que é, o que é: tem pescoço, mas não tem cabeça?', 'A garrafa', 'A girafa', 'O Edinho'],
  ['O que é, o que é: nasce grande e morre pequeno?', 'O lápis', 'O elefante', 'O pé'], ['O que é, o que é: tem pé, mas não anda?', 'A mesa', 'O pato', 'O Tio Edson'],
  ['O que é, o que é: enche a casa, mas não enche a mão?', 'O botão', 'O sofá', 'A visita'], ['O que é, o que é: fica cheio de furinhos e mesmo assim segura água?', 'A esponja', 'O balde', 'O copo']
];
async function showDeCharadas() {
  let n = 0;
  for (let k = 0; k < 3; k++) {
    const q = CHARADAS[sortear('charada', CHARADAS.map((_, i) => String(i)))]; await say(q[0], { who: 'TIO EDSON' });
    const L = [0, 1, 2].sort(() => Math.random() - .5), i = await choose(L.map(x => q[x + 1]), { cols: 1, cancel: false, prompt: 'O que é, o que é?' });
    if (L[i] === 0) { n++; sfx('good'); burst('star', 4, place.lx, 60); await say(sortear('acertou', ['Ho-ho-hô! Acertou! Quem contou a resposta para você?', 'Certa a resposta! Essa menina puxou a mim!', 'É isso mesmo! Vou precisar de charadas mais difíceis.']), { who: 'TIO EDSON' }); }
    else { sfx('miss'); await say('Quase! Era: ' + q[1].toLowerCase() + '. Essa derruba até gente grande!', { who: 'TIO EDSON' }); }
  }
  passar(10); add({ diversao: 14 + n * 4, carinho: 6 }); if (n === 3) grant('charadas'); await rewardStars('charadas', n);
}
// hospital de bichinhos: olhe o que o paciente tem e escolha o cuidado certo
const CUIDADOS = [['Curativo', 'dodoi'], ['Remédio', 'febre'], ['Banho', 'sujo'], ['Comida', 'fome']];
function drawPaciente(c, b, prob, x, y, t0) {
  const K = 4.2, treme = prob === 'febre' ? Math.sin(T / 2) * 1 : 0; drawBicho(c, b, x + treme, y, K, { truque: prob === 'ok' ? { p: 'pulo', t0 } : null });
  const tart = b.esp === 'tartaruga';
  if (prob === 'dodoi') { const px = x + 5, py = y - 5; R(c, px - 1, py - 1, 9, 4, '#e8304a'); R(c, px + 1, py - 3, 2, 2, '#e8304a'); if ((T >> 4) & 1) { [[-6, -9], [12, -7]].forEach(([a, d]) => { R(c, px + a, py + d, 3, 1, '#e8304a'); R(c, px + a + 1, py + d - 1, 1, 3, '#e8304a'); }); } }
  if (prob === 'febre') { const hx = x + 20, hy = y - (tart ? 34 : 54); R(c, x + 14, y - (tart ? 22 : 34), 6, 4, 'rgba(240,60,70,.55)'); [0, 7, 14].forEach((d, i) => { const u = ((T >> 2) + i * 5) % 14; R(c, hx - 8 + d, hy - u + 6, 2, 4, 'rgba(240,90,60,.75)'); }); R(c, x + 34, y - (tart ? 20 : 30), 14, 3, '#ffffff'); R(c, x + 34, y - (tart ? 19 : 29), 9, 1, '#e8304a'); }
  if (prob === 'sujo') { [[-18, -20], [-6, -28], [6, -18], [16, -34], [-10, -12]].forEach(([a, d]) => { const Y = tart ? d * .6 - 4 : d; R(c, x + a, y + Y, 6, 4, '#6a4a28'); R(c, x + a + 1, y + Y - 1, 3, 1, '#6a4a28'); }); [[-26, -46], [30, -48]].forEach(([a, d], i) => { const u = Math.sin(T / 8 + i) * 4; R(c, x + a + u, y + d, 2, 2, '#3a3a3a'); R(c, x + a + u - 1, y + d - 1, 4, 1, 'rgba(255,255,255,.8)'); }); }
  if (prob === 'fome') { box(c, x + 28, y - 66, 24, 20, { inner: '#c8d4f0' }); c.drawImage(ICON[b.esp === 'gato' ? 'fish' : 'cookie'], x + 36, y - 61); }
}
async function jogoVet() {
  const META = 8, dela = bicho(), fila = Array.from({ length: META }, () => { const a = pick(ADOCAO); return { esp: a[0], pelo: a[1], cor: pick(COLEIRAS)[1] }; }); if (dela) fila[0] = dela;
  const probs = []; while (probs.length < META) { const p = CUIDADOS[Math.floor(Math.random() * 4)][1]; if (p !== probs[probs.length - 1]) probs.push(p); }
  let n = 0, sel = 0, bom = -99, ruim = -99, curado = false;
  await partida(45, (c, r) => {
    if (curado && T - bom > 45) { curado = false; }
    const i = Math.min(META - 1, curado ? n - 1 : n), x = 112;
    R(c, 0, 0, W, 112, '#d8f0ea'); for (let k = 0; k < 8; k++) R(c, k * 32, 0, 16, 76, '#e4f6f0'); R(c, 0, 76, W, 36, '#a8d0c4'); R(c, 6, 8, 42, 26, '#ffffff'); R(c, 25, 11, 5, 19, '#3aa870'); R(c, 18, 18, 19, 5, '#3aa870'); R(c, 60, 70, 104, 5, '#e8eef4'); R(c, 60, 75, 104, 3, '#a8b4c4'); [66, 154].forEach(a => R(c, a, 78, 4, 14, '#8a96a8'));
    retrato(c, 'isabela', 196, 88, 1.3, curado ? { arms: 'up' } : {}); lili(c, 226, 88, .85, { pose: curado ? 'up' : undefined }); drawPaciente(c, fila[i], curado ? 'ok' : probs[i], x, 70, bom); if (curado) Font.draw(c, fila[i] === dela ? dela.nome + ' sarou!' : ESPECIES[fila[i].esp].som, 62, 12, '#2f8a5c', '#ffffff');
    CUIDADOS.forEach(([t], k) => { const X = 4 + k * 59; box(c, X, 90, 56, 16, { inner: sel === k ? '#f8d95e' : '#d8dcec' }); Font.draw(c, t, X + 28 - (Font.width(t) >> 1), 95, '#303040'); });
    if (T - ruim < 30) Font.draw(c, 'Esse não...', 66, 12, '#c8303a', '#ffffff'); { const t = n + ' de ' + META; Font.draw(c, t, 27 - (Font.width(t) >> 1), 38, '#2a6a50'); }
    faixa(c, 'O que o bichinho precisa?'); barraTempo(c, r);
  }, e => {
    if (n >= META) return true; if (curado) return;
    if (e.k && e.k !== 'a') { sel = (sel + (e.k === 'left' || e.k === 'up' ? 3 : 1)) % 4; return; }
    if (e.x !== undefined) { if (e.y < 84) return; sel = Math.max(0, Math.min(3, Math.floor((e.x - 3) / 59))); }
    if (CUIDADOS[sel][1] === probs[n]) { n++; curado = true; bom = T; sfx('good'); burst('heart', 4, 112, 40); } else { ruim = T; sfx('miss'); }
  });
  passar(15); add({ diversao: 12 + n * 2, carinho: 8 }); if (n >= META) grant('vet');
  if (dela && n) { dela.limpo = clamp(dela.limpo + 25, 0, 100); dela.feliz = clamp(dela.feliz + 20, 0, 100); ganharAmor('vet', 6); }
  await say(n >= META ? 'Todos os pacientes foram para casa sorrindo! Doutora Lilívia, parabéns.' : n > 2 ? n + ' bichinhos cuidados! O segredo é olhar com atenção antes de escolher.' : 'Todo veterinário começa assim, devagarinho. Vamos olhar juntas da próxima vez?', { who: 'ISABELLA' });
  if (dela && n) await say(dela.nome + ' também passou na consulta: saúde ótima e rabinho feliz!', { who: 'ISABELLA' });
  await rewardStars('vet', Math.min(5, Math.ceil(n / 2)));
}
PLACES.casaedson = async function () {
  const f = faseAntonela();
  place.lx = 218; place.actors = [actor('edson', 22), actor('iraides', 56), actor('edicao', 90), actor('nathalia', 122)].concat(f === 2 ? [par('antonela', 140)] : [], [actor('guilherme', 158), actor('isabela', 190)]);
  await say(sortear('casaedson1', ['Ho-ho-hô! A família está completa: agora chegou a Lilívia!', 'Entra, entra! Aqui em casa sempre cabe mais uma. Ainda mais desse tamanhinho!', 'Olha a sobrinha-neta aí, gente! Abram alas!']), { who: 'TIO EDSON' });
  await say(sortear('casaedson2', ['Oi, mulher! Que saudade! Vem cá me dar um abraço.', 'Oi, mulher! Senta, que o café já está passando.', 'Oi, mulher! Trouxe a Lilívia? Então a visita está perfeita.']), { who: 'TIA IRAÍDES' });
  await novidadeAntonela();
  await comQuem([
    { t: 'Tio Edson', who: 'TIO EDSON', ach: 'edson', semExtras: true, a: [
      ['Charadas', showDeCharadas],
      ['Churrasquinho', 'O Tio Edson acendeu a churrasqueira e separou um pratinho especial, bem molinho, para a Lilívia.', 'F', 'f'],
      ['Rede', 'A rede balançou, o Tio Edson cochilou primeiro. A Lilívia ficou de guarda.', 'R'],
      ['Mágica', 'A moeda sumiu da mão do Tio Edson e apareceu atrás da orelha da Lilívia. De novo! De novo!', 'B'],
      ['Colo', 'No colo do Tio Edson, a barriga dele treme quando ele ri. É quase um brinquedo!', 'C']] },
    { t: 'Tia Iraídes', who: 'TIA IRAÍDES', ach: 'iraides', a: [
      ['Arrumar a mesa', 'A Lilívia ajudou a pôr a mesa. Os guardanapos viraram barquinhos.', 'S'],
      ['Colher flores', 'As duas colheram flores do jardim e montaram um arranjo de revista.', 'S'],
      ['Cafuné', 'Cafuné da Tia Iraídes, com almofada nova e cheirinho de flor.', 'C'],
      ['Bolinho', 'A Tia Iraídes serviu bolinho na louça bonita. "Visita especial merece!"', 'F', 'f']] },
    { t: 'Isabella', who: 'ISABELLA', ach: 'isabela', a: [
      ['Hospital de bichos', jogoVet],
      ['Ouvir o coração', 'A Isabella emprestou o estetoscópio. Tum-tum, tum-tum... O urso está ótimo!', 'S'],
      ['Imitar bichos', 'Miau, au-au, muuu! A Isabella faz a ovelha mais convincente da família.', 'B'],
      ['Penteado', 'A Isabella fez uma trança caprichada e contou a história de um gatinho resgatado.', 'C'],
      ['Colo', 'No colo da Isabella, a Lilívia ficou quietinha igual filhote no quentinho.', 'C']] },
    { t: 'Edinho', who: 'EDINHO', ach: 'distrib', semExtras: true, a: [
      f === 1 ? ['Montar o berço', 'O Edinho está montando o berço da Antonela. Sobrou um parafuso, e a Lilívia guardou o segredo.', 'S'] : f === 2 ? ['Trocar a fralda', 'O Edinho trocou a fralda da Antonela em tempo recorde. A Lilívia entregou o paninho!', 'S'] : ['Castelo de cartas', casteloDeCartas],
      ['Continência', 'O Edinho fez continência na porta da cozinha. A Lilívia respondeu no mesmo passo.', 'B'],
      ['Cavalinho', 'O Edinho galopou da sala até a varanda.' + (f === 1 ? ' Está treinando para ser papai!' : ' Relinchou até acordar o vizinho!'), 'A', 'h'],
      ['Colo', 'O Edinho está craque em colo. A Lilívia deu nota dez!', 'C']] },
    { t: 'Nathalia', who: 'NATHALIA', ach: f === 1 ? 'antonela' : 'primos', semExtras: true, a: (f === 1 ? [
      ['Oi, Antonela!', 'A Lilívia encostou a boca na barriga da Nathalia e contou uma fofoca. A Antonela chutou de tanto rir!', 'C'],
      ['Dobrar roupinha', 'As duas dobraram as roupinhas da Antonela. Cada meia cabe em um dedo!', 'S']
    ] : [['Folhear revista', 'A Nathalia e a Lilívia escolheram a festa mais bonita da revista. Com três bolos!', 'S'], ['Passar perfume', 'Um tiquinho de perfume no pulso. A Lilívia cheirou e quis no pé também.', 'B']]).concat([
      ['Cantar', async () => { await cantar('A Lilívia cantou baixinho, e a Nathalia fez a segunda voz.', 'NATHALIA'); }],
      ['Descansar', 'Pés para cima e almofada nas costas. A Nathalia e a Lilívia fizeram a pausa das duas.', 'R']]) },
    { t: 'Guilherme', who: 'GUILHERME', ach: 'primos', semExtras: true, a: [
      ['Treino de luta', treinoDeLuta],
      ['Levantar o sofá', '"Olha como sou forte!" O Guilherme levantou o sofá com uma mão. Embaixo havia três meias e um controle.', 'B'],
      ['Espelho', 'O Guilherme deu bom-dia para o espelho. "Sou lindão!" A Lilívia mandou beijo para o dela.', 'B'],
      ['A medalha', 'Ele contou como ganhou a medalha. A cada vez, o adversário fica um palmo maior!', 'S'],
      ['Voar alto', 'Ela voou até quase encostar no lustre. A Tia Iraídes fechou os olhos!', 'A', 'h']] }
  ].concat(f === 2 ? [{ t: 'Antonela', who: 'ANTONELA', ach: 'antonelinha', a: AMIGOS.antonela }] : []));
  place.lx = 190;
};
