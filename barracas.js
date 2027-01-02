// ===== As barracas da feira: pastel, caldo de cana, frutas, verduras, flores e a lista de compras =====
const FEIRANTES = {
  tonho: gente('SEU TONHO', { skin: '#c89070', hair: '#5a5a60', beard: 'rala', top: '#f4f4f4', apron: '#c8303a', hat: '#ffffff' }),
  nico: gente('SEU NICO', { skin: '#a8714c', hair: '#140e0a', top: '#3a8a4a', apron: '#f0e0c4', hat: '#c8a060' }),
  rosinha: gente('DONA ROSINHA', { style: 'long', hair: '#3a2218', top: '#e8708a', apron: '#fff4e4' }),
  margarida: gente('DONA MARGARIDA', { style: 'long', hair: '#9a9aa4', top: '#8a6ac8', apron: '#f8e080', glasses: '#24242c' }),
  zico: gente('SEU ZICO', { hair: '#2a1a14', beard: 'rala', top: '#2a6ab8', apron: '#8a5a30' })
};
// o desenho de cada mercadoria (uns 12 x 10)
const BANCA_FRUTAS = ['Banana', 'Maçã', 'Melancia', 'Melão', 'Manga', 'Laranja', 'Uva', 'Mamão', 'Abacaxi', 'Morango'];
const BANCA_VERDURAS = ['Cenoura', 'Tomate', 'Batata', 'Abóbora', 'Beterraba', 'Alface'];
const BANCA_FLORES = ['Girassol', 'Rosa', 'Margarida', 'Violeta'];
function mercadoria(c, n, x, y) {
  const O = '#24243a', bola = (cor, r = 5) => { disc(c, x, y, r + 1, r + 1, O); disc(c, x, y, r, r, cor); R(c, x - 2, y - 3, 2, 2, '#ffffff'); };
  if (n === 'Banana') { [-3, 0, 3].forEach(d => { R(c, x + d - 2, y - 4, 3, 8, '#f8d030'); R(c, x + d, y + 3, 3, 2, '#f8d030'); R(c, x + d - 2, y - 5, 2, 2, '#6a4a20'); }); }
  else if (n === 'Maçã') { bola('#d8303a'); R(c, x, y - 9, 1, 3, '#6a4a20'); R(c, x + 1, y - 8, 3, 2, '#4aa83a'); }
  else if (n === 'Melancia') { bola('#2a7a3a', 7); [-4, 0, 4].forEach(d => R(c, x + d, y - 5, 1, 10, '#8ac860')); }
  else if (n === 'Melão') { bola('#e8d870', 6); [-3, 1].forEach(d => R(c, x + d, y - 4, 1, 8, '#c8b850')); }
  else if (n === 'Manga') { bola('#f0a030'); disc(c, x + 2, y + 1, 3, 3, '#e8603a'); R(c, x - 1, y - 8, 4, 2, '#4aa83a'); }
  else if (n === 'Laranja') { bola('#f8902a'); R(c, x - 1, y - 7, 3, 2, '#4aa83a'); }
  else if (n === 'Uva') { [[-3, -3], [1, -3], [5, -3], [-1, 1], [3, 1], [1, 5]].forEach(([a, b]) => disc(c, x + a - 1, y + b, 2, 2, '#7a3a9a')); R(c, x, y - 8, 2, 3, '#4a7a2a'); }
  else if (n === 'Mamão') { disc(c, x, y, 7, 5, '#f0a83a'); disc(c, x, y, 4, 2, '#3a2a1a'); }
  else if (n === 'Abacaxi') { disc(c, x, y + 1, 4, 6, '#e8b030'); [-3, 0, 3].forEach(d => R(c, x + d, y - 9 + Math.abs(d) / 3, 2, 5, '#3a8a3a')); R(c, x - 3, y, 7, 1, '#a87820'); R(c, x - 3, y + 3, 7, 1, '#a87820'); }
  else if (n === 'Morango') { disc(c, x, y - 1, 5, 3, '#e8303a'); R(c, x - 3, y + 1, 7, 3, '#e8303a'); R(c, x - 1, y + 4, 3, 2, '#e8303a'); R(c, x - 3, y - 5, 7, 2, '#3a9a3a'); [[-2, 0], [2, 1], [0, 3]].forEach(([a, b]) => R(c, x + a, y + b, 1, 1, '#ffe080')); }
  else if (n === 'Cenoura') { for (let i = 0; i < 8; i++) R(c, x - 3 + (i >> 2), y - 3 + i, 7 - (i >> 1) - (i > 5 ? 1 : 0), 1, '#f0801a'); R(c, x - 2, y - 8, 2, 5, '#3a9a3a'); R(c, x + 1, y - 7, 2, 4, '#3a9a3a'); }
  else if (n === 'Tomate') { bola('#e84030'); R(c, x - 2, y - 7, 5, 2, '#3a9a3a'); }
  else if (n === 'Batata') { disc(c, x, y, 7, 5, '#c89a58'); [[-3, -1], [2, 2], [4, -2]].forEach(([a, b]) => R(c, x + a, y + b, 1, 1, '#7a5a2a')); }
  else if (n === 'Abóbora') { disc(c, x, y, 8, 6, '#e8781a'); [-4, 0, 4].forEach(d => R(c, x + d, y - 5, 1, 10, '#c05a10')); R(c, x - 1, y - 9, 3, 4, '#4a7a2a'); }
  else if (n === 'Beterraba') { bola('#8a2050'); R(c, x - 1, y - 10, 2, 5, '#3a9a3a'); R(c, x, y + 6, 1, 3, '#8a2050'); }
  else if (n === 'Alface') { [[-4, 1], [4, 1], [0, -3], [0, 3]].forEach(([a, b]) => disc(c, x + a, y + b, 4, 4, '#6ac040')); disc(c, x, y, 3, 3, '#b0e870'); }
  else if (n === 'Pastel') { for (let i = 0; i < 6; i++) R(c, x - 8 + i, y + 3 - i, 16 - i * 2, 1, '#e8a830'); R(c, x - 8, y + 4, 16, 2, '#c88020'); [-6, -2, 2, 6].forEach(a => R(c, x + a, y + 5, 2, 1, '#8a5a10')); }
  else if (n === 'Caldo') { R(c, x - 5, y - 6, 10, 13, O); R(c, x - 4, y - 5, 8, 11, '#c8d860'); R(c, x - 4, y - 5, 8, 2, '#f0f8c0'); R(c, x + 1, y - 11, 2, 7, '#e8303a'); }
  else if (BANCA_FLORES.includes(n)) { const cor = { Girassol: '#f8c820', Rosa: '#e8506a', Margarida: '#ffffff', Violeta: '#8a5ac8' }[n]; R(c, x, y, 2, 10, '#3a8a3a'); R(c, x + 2, y + 4, 3, 2, '#3a8a3a'); [[0, -4], [4, -1], [2, 3], [-2, 3], [-4, -1]].forEach(([a, b]) => disc(c, x + a + 1, y + b - 1, 3, 3, cor)); disc(c, x + 1, y - 1, 2, 2, n === 'Girassol' ? '#6a3a10' : '#f8d030'); }
  else if (n === 'queijo') { R(c, x - 7, y - 2, 14, 8, '#f8d850'); R(c, x - 7, y - 4, 14, 2, '#fff0a0'); R(c, x - 3, y + 1, 2, 2, '#c8a020'); R(c, x + 3, y + 3, 2, 2, '#c8a020'); }
  else if (n === 'café') { R(c, x - 5, y - 5, 10, 12, '#6a3a1e'); R(c, x - 5, y - 2, 10, 5, '#fff4e4'); disc(c, x, y, 2, 2, '#6a3a1e'); }
  else if (n === 'mel') { R(c, x - 5, y - 4, 10, 11, '#f0a820'); R(c, x - 6, y - 7, 12, 3, '#c8303a'); R(c, x - 3, y - 2, 2, 5, '#ffd860'); }
  else if (n === 'banana') mercadoria(c, 'Banana', x, y); else if (n === 'tomate') mercadoria(c, 'Tomate', x, y); else if (n === 'laranja') mercadoria(c, 'Laranja', x, y);
}
// a cena de uma barraca: a família de um lado, o balcão no meio e quem vende do outro (todo mundo no mesmo tamanho)
const naProporcao = (c, x, p, ph, k = 1.5) => drawSized(c, x, 108, k, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph }, p)));
let feirinha = null;   // { nome, cor, quem, itens, voando, moendo, fritando }
CENAS.barraca = c => {
  const b = feirinha; if (!b) return;
  R(c, 0, 0, 240, 112, '#a4d8fc'); R(c, 0, 72, 240, 40, '#c8c0b0'); for (let x = 0; x < 240; x += 24) R(c, x, 76, 1, 36, '#aca494');
  for (let x = 108; x < 238; x += 10) { const m = (x / 10) & 1 ? b.cor : '#fffaf0'; R(c, x, 4, 10, 11, m); disc(c, x + 5, 15, 5, 3, m); }
  R(c, 110, 15, 2, 62, '#6a4428'); R(c, 236, 15, 2, 62, '#6a4428');
  const w = Font.width(b.nome) + 10; R(c, 158 - (w >> 1), 20, w, 14, b.cor); R(c, 159 - (w >> 1), 21, w - 2, 12, '#fff8fa'); Font.draw(c, b.nome, 163 - (w >> 1), 24, '#5a2a1a');
  naProporcao(c, 218, b.quem, 216); naProporcao(c, 24, PEOPLE.mamaleca, 2); naProporcao(c, 60, PEOPLE.papaleco, 3);
  R(c, 114, 74, 84, 5, '#a87a4a'); R(c, 118, 79, 76, 20, '#c89a62'); R(c, 118, 87, 76, 1, '#a87a4a');
  b.itens.forEach((n, i) => mercadoria(c, n, 124 + (i % 5) * 16, i < 5 ? 66 : 49));
  if (b.fritando) { R(c, 128, 58, 58, 16, '#4a4a5a'); R(c, 131, 60, 52, 10, '#e8b838'); for (let i = 0; i < 12; i++) { const h = (T + i * 7) % 16; disc(c, 134 + i * 4, 68 - (h >> 1), 1 + (h & 1), 1 + (h & 1), '#fff0a0'); } mercadoria(c, 'Pastel', 158, 62 + Math.round(Math.sin(T / 6) * 2)); }
  if (b.moendo) { R(c, 130, 46, 34, 28, '#8a8a98'); const a = T / 5; [140, 154].forEach((x, i) => { disc(c, x, 58, 7, 7, '#5a5a68'); R(c, Math.round(x + Math.cos(a * (i ? -1 : 1)) * 5), Math.round(58 + Math.sin(a * (i ? -1 : 1)) * 5), 2, 2, '#f8f8f8'); }); R(c, 104 + ((T >> 1) % 24), 56, 30, 3, '#a8c850'); for (let y = 66; y < 74; y += 3) R(c, 170, y + ((T >> 2) % 3), 2, 2, '#c8d860'); mercadoria(c, 'Caldo', 171, 69); }
  lili(c, 94, 109, 1.1, {});
  if (b.voando) { const v = b.voando, q = Math.min(1, (T - v.t0) / 40), x = Math.round(150 + (v.x - 150) * q), y = Math.round(62 + (v.y - 62) * q - Math.sin(q * Math.PI) * 38); mercadoria(c, v.n, x, y); }
};
async function naBarraca(nome, cor, quem, itens, fn) {
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx, hide: place.hideLili };
  const b = feirinha = { nome, cor, quem: FEIRANTES[quem], itens: itens.slice() };
  await fadeTo(1); Object.assign(place, { bg: 'barraca', actors: [], lx: 94, hideLili: true, cena: null, anim: null }); await fadeTo(0);
  try { await fn(b, b.quem.nm); } finally { await fadeTo(1); feirinha = null; Object.assign(place, { bg: antes.bg, actors: antes.actors, lx: antes.lx, hideLili: antes.hide }); await fadeTo(0); }
}
// a mercadoria sai do balcão: para a Lilívia, para a Mamaleca ou para o Papaleco
async function entregar(b, n, para = 'lili') {
  const [x, y] = { lili: [place.lx, 88], mae: [24, 76], pai: [60, 76] }[para];
  b.voando = { n, x, y, t0: T }; tone(520, .1, 'triangle', .06); await wait(750); b.voando = null; sfx('good'); burst('heart', 4, x, y - 24);
}
const barracaDoPastel = async () => {
  await naBarraca('PASTEL', '#e8a830', 'tonho', ['Pastel', 'Pastel', 'Pastel', 'Pastel'], async (b, who) => {
    await say('Opa, freguesinha! Sai um pastel estalando na hora. Olha o óleo!', { who });
    b.fritando = true; sfx('splash'); await wait(1800); b.fritando = false;
    if (ageM() < 12) { await entregar(b, 'Pastel', 'pai'); await say('Pastel é comida de gente grande. A Lilívia sentiu o cheirinho e o Papaleco comeu por ela!', { who: 'MAMALECA' }); }
    else { await entregar(b, 'Pastel'); sfx('eat'); add({ fome: 20 }); await say('Ela soprou o pastel com tanta força que o guardanapo voou.', { who: 'MAMALECA' }); }
  });
  add({ diversao: 12, carinho: 8 });
};
const barracaDoCaldo = async () => {
  await naBarraca('CALDO DE CANA', '#6aa83a', 'nico', ['Caldo', 'Caldo', 'Caldo'], async (b, who) => {
    await say('Cana fresquinha! Liga a moenda que lá vem caldo.', { who });
    b.moendo = true; for (let i = 0; i < 6; i++) { tone(140 + (i & 1) * 30, .18, 'sawtooth', .02); await wait(360); } b.moendo = false;
    if (ageM() < 12) { await entregar(b, 'Caldo', 'mae'); await say('A Mamaleca tomou o caldo. A Lilívia ficou olhando a moenda rodar, encantada.', { who: 'PAPALECO' }); }
    else { await entregar(b, 'Caldo'); add({ fome: 10 }); await say('Um golinho de caldo de cana e um bigode verde de presente.', { who: 'PAPALECO' }); }
  });
  add({ diversao: 12, carinho: 8 });
};
// frutas e verduras: escolhe, a feirante entrega e a reação depende da idade
const bancaDeEscolher = (nome, cor, quem, lista, oi) => async () => {
  await naBarraca(nome, cor, quem, lista, async (b, who) => {
    await say(oi, { who });
    for (let n = 0; n < 4; n++) {
      const i = await choose(lista.concat('Voltar'), { cols: 2, rows: 3, prompt: 'O que a Lilívia quer ver?' }); if (i < 0 || i >= lista.length) break;
      const f = lista[i], m = ageM();
      await entregar(b, f);
      const fruta = BANCA_FRUTAS.includes(f);
      await say(m < 6 ? pick([f + ': ela cheirou, arregalou os olhos e quis agarrar. Comer, só depois dos 6 meses!', f + '! Cheirinho bom. Por enquanto é só para cheirar e conhecer.'])
        : fruta ? pick([f + ' amassadinha na colher: fez careta e pediu mais.', 'Nham! ' + f + ' até no nariz.']) : pick([f + ' cozidinha vai para o almoço. Ela apertou para conferir.', f + '! Ela segurou com as duas mãos e não queria devolver.']), { who: 'MAMALECA' });
      if (m >= 6 && fruta) add({ fome: 8 }); add({ diversao: 5, carinho: 3 });
    }
    await say('Volte sempre, que amanhã tem mais fresquinho!', { who });
  });
};
const barracaDasFrutas = bancaDeEscolher('FRUTAS', '#e84030', 'rosinha', BANCA_FRUTAS, 'Fruta docinha, colhida hoje cedo! Vem conhecer, minha flor.');
const barracaDasVerduras = bancaDeEscolher('VERDURAS', '#3a9a4a', 'nico', BANCA_VERDURAS, 'Verdura da horta, sem pressa. Quer conferir uma por uma?');
const barracaDasFlores = async () => {
  await naBarraca('FLORES', '#d8508a', 'margarida', BANCA_FLORES, async (b, who) => {
    await say('Flor para quem a gente ama nunca é demais. Qual vai ser?', { who });
    const i = await choose(BANCA_FLORES, { cols: 2, cancel: false, prompt: 'Qual flor para a mamãe?' });
    await entregar(b, BANCA_FLORES[i], 'mae');
    await say('Ganhei ' + (i === 0 ? 'um girassol' : 'uma ' + BANCA_FLORES[i].toLowerCase()) + ' da minha menina! Vai direto para o vasinho de casa.', { who: 'MAMALECA' });
  });
  add({ diversao: 10, carinho: 16 });
};
const barracaDaLista = async () => {
  let r;
  await naBarraca('MERCEARIA', '#2a6ab8', 'zico', ['banana', 'queijo', 'café', 'tomate', 'mel', 'laranja'], async (b, who) => {
    await say('Bom dia, família! Trouxeram a sacola? Então vamos à lista.', { who });
    r = await lembrarPedido('MAMALECA', ['banana', 'queijo', 'café', 'tomate', 'mel', 'laranja'], 'Na sacola:');
    for (const n of ['queijo', 'café', 'mel'].slice(0, r.n)) await entregar(b, n, 'pai');
    await say(r.certos === r.n ? 'Lista completa! Ajudante de feira nota dez.' : 'Faltou coisa e sobrou pastel. Feira é assim.', { who: 'MAMALECA' });
  });
  add({ diversao: 16, carinho: 8 });
};
// as opções antigas da feira abrem a barraca, e entram as verduras
{
  const A = PONTOS.feira.acoes, troca = { 'Lista da feira': ['Lista da feira', barracaDaLista], 'Pastel': ['Barraca do pastel', barracaDoPastel], 'Caldo de cana': ['Caldo de cana', barracaDoCaldo], 'Cheirar as frutas': ['Banca de frutas', barracaDasFrutas], 'Flor para a mamãe': ['Banca de flores', barracaDasFlores] };
  A.forEach((a, i) => { if (troca[a[0]]) A[i] = troca[a[0]]; });
  A.push(['Banca de verduras', barracaDasVerduras]);
}
