// ===== A fonte da praça, os pombos e o passeio de ônibus =====
// A fonte (centro em x=92): a Lilívia vai para a beira dela, e a água respinga no nariz
async function naFonte(fn) {
  const antes = { actors: place.actors, lx: place.lx };
  const quem = antes.actors.slice(0, 2); const lado = [188, 222];
  place.actors = quem.map((a, i) => Object.assign({}, a, { x: lado[i] })); place.lx = 134;
  const s = { t0: T, moeda: 0 };
  overlay = c => {
    const ny = 84, noite = isNight(), cor = noite ? ['#f8d840', '#f868a8', '#58e898', '#58b8f8'][(T >> 5) % 4] : '#58b8f0';
    for (let i = 0; i < 16; i++) { const p = ((T * 1.3 + i * 5) % 80) / 80, x = 96 + (place.lx - 96 + ((i % 3) - 1) * 3) * p, y = 20 + (ny - 20) * p - Math.sin(p * Math.PI) * 30; disc(c, Math.round(x), Math.round(y), 2, 2, cor); R(c, Math.round(x), Math.round(y) - 1, 1, 1, '#ffffff'); }
    for (let i = 0; i < 10; i++) { const p = ((T * 2 + i * 7) % 30) / 30, a = Math.PI * (1.05 + (i % 5) * .22); R(c, Math.round(place.lx + Math.cos(a) * p * 24), Math.round(ny + Math.sin(a) * p * 18 + p * p * 14), 2, 2, i & 1 ? '#ffffff' : cor); }
    disc(c, place.lx, 109, 18, 2, 'rgba(90,180,240,.45)');
    if (s.moeda) { const p = Math.min(1, (T - s.moeda) / 45), x = place.lx - (place.lx - 96) * p, y = 88 - Math.sin(p * Math.PI) * 50 - p * 10; disc(c, Math.round(x), Math.round(y), 4, 4, '#24243a'); disc(c, Math.round(x), Math.round(y), 3, 3, '#f8d040'); }
  };
  try { await fn(s); } finally { overlay = null; place.actors = antes.actors; place.lx = antes.lx; }
}
const verFonte = async () => {
  await naFonte(async () => {
    sfx('splash'); await wait(900); burst('bubble', 5, place.lx, 70); sfx('splash');
    await say(isNight() ? 'As luzes acenderam: água amarela, rosa, verde... e respingou no nariz dela!' : 'A água subiu bem alto e caiu em gotinhas no nariz dela. Que festa!', { who: 'MAMALECA' });
  });
  add({ diversao: 16, carinho: 6 });
};
const moedaNaFonte = async () => {
  await naFonte(async s => {
    await say('Segura a moedinha junto com o papai... um, dois e já!', { who: 'PAPALECO' });
    s.moeda = T; tone(880, .08, 'square', .04); await wait(800); sfx('splash'); await wait(500);
    await say('Plim! Ela fez um desejo que só ela sabe.', { who: 'MAMALECA' });
  });
  add({ diversao: 10, carinho: 6 });
};
// os pombos: ciscando no chão; depois de 1 ano e meio dá para correr atrás
function desenharPombo(c, x, y, voa, dir, i) {
  const O = '#3a3a48', a = (T >> 2) & 1, cis = !voa && ((T + i * 23) % 70) < 18 ? 3 : 0;
  if (!voa) { R(c, x - 2, y - 2, 1, 3, '#e87848'); R(c, x + 2, y - 2, 1, 3, '#e87848'); }
  disc(c, x, y - 5, 5, 3, O); disc(c, x, y - 5, 4, 2, i & 1 ? '#9aa0b0' : '#b8bcc8'); R(c, x - dir * 7, y - 6, 4, 2, O);
  disc(c, x + dir * 4, y - 9 + cis, 3, 3, O); disc(c, x + dir * 4, y - 9 + cis, 2, 2, '#7a8a9a'); R(c, x + dir * 3, y - 7 + cis, 3, 1, '#58a878'); R(c, x + dir * 7, y - 9 + cis, 2, 1, '#e8a830');
  if (voa) { R(c, x - 5, y - 8 - (a ? 5 : -3), 10, 3, O); R(c, x - 4, y - 7 - (a ? 5 : -3), 8, 1, '#c8ccd8'); }
}
async function pombos(correr) {
  const antes = { actors: place.actors, lx: place.lx };
  place.actors = antes.actors.slice(0, 2).map((a, i) => Object.assign({}, a, { x: 20 + i * 34 }));
  const B = Array.from({ length: 7 }, (_, i) => ({ x: 112 + i * 17, y: 103 + (i % 3) * 4, voo: 0, i }));
  place.lx = correr ? 94 : 90; let t0 = 0;
  overlay = c => {
    if (t0) { place.lx = Math.min(220, 94 + (T - t0) * 1.1); B.forEach(b => { if (!b.voo && b.x - place.lx < 22) b.voo = T; }); }
    B.forEach(b => { const v = b.voo ? T - b.voo : 0; desenharPombo(c, Math.round(b.x + v * (.8 + b.i * .12)), Math.round(b.y - v * (1.4 + (b.i % 3) * .3)), !!b.voo, b.voo ? 1 : (b.i & 1 ? 1 : -1), b.i); });
  };
  try {
    if (correr) {
      await wait(500); t0 = T; for (let k = 0; k < 6; k++) { tone(300 + k * 30, .05, 'square', .02); await wait(330); }
      await say('Lá vai ela atrás dos pombos! Eles voaram todos, fingindo muita pressa.', { who: 'PAPALECO' });
    } else {
      await wait(1200); tone(260, .2, 'sine', .04);
      await say(pick(['Olha os pombos, filha! Um, dois, três... sete ciscando o chão.', 'Pru, pru! Eles vieram bem perto, e ela arregalou os olhos.']), { who: 'MAMALECA' });
    }
  } finally { overlay = null; place.actors = antes.actors; place.lx = antes.lx; }
  add(correr ? { diversao: 20, carinho: 6, sono: -6 } : { diversao: 12, carinho: 4 });
}
const verPombos = () => pombos(false);
const correrDosPombos = async () => {
  if (ageM() >= 18) return pombos(true);
  await say('Correr atrás dos pombos é para quando ela crescer, lá pelos 1 ano e meio. Por enquanto, só olhar!', { who: 'PAPALECO' });
  await pombos(false);
};
// ----- ônibus -----
const MOTORISTA = gente('MOTORISTA', { skin: '#b87c56', hair: '#2a1a16', beard: 'rala', top: '#8ac0e8', bottom: '#2a3a5a', hat: '#2a3a5a' });
let noOnibus = null;   // { t0, parado, passa }
// o ônibus passando na frente, com o motorista na janela dando tchau
function onibusPassando(c, x) {
  const O = '#24243a', y = 44;
  R(c, x, y, 126, 52, O); R(c, x + 2, y + 2, 122, 48, '#109848'); R(c, x + 2, y + 34, 122, 4, '#ffffff');
  for (let i = 0; i < 4; i++) { R(c, x + 8 + i * 21, y + 8, 17, 18, O); R(c, x + 9 + i * 21, y + 9, 15, 16, '#bfe4f8'); }
  R(c, x + 94, y + 5, 28, 26, O); R(c, x + 95, y + 6, 26, 24, '#d8f0ff');
  c.save(); c.beginPath(); c.rect(x + 95, y + 6, 26, 24); c.clip(); drawSized(c, x + 106, y + 44, .85, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 0 }, MOTORISTA))); c.restore();
  const a = (T >> 3) & 1; R(c, x + 115 + a * 2, y + 12 - a, 4, 6, '#b87c56'); R(c, x + 114, y + 18, 3, 6, '#8ac0e8');   // a mão do tchau
  Font.draw(c, 'ALFETUR', x + 24, y + 40, '#ffffff');
  [22, 100].forEach(a2 => { disc(c, x + a2, y + 52, 9, 9, O); disc(c, x + a2, y + 52, 4, 4, '#c8ccd8'); });
}
const verOsOnibus = async () => {
  const s = { t0: T };
  overlay = c => {
    const k = T - s.t0, x = k < 90 ? 250 - k * 1.5 : k < 240 ? 112 : 112 - (k - 240) * 4; onibusPassando(c, Math.round(x));
    lili(c, 88, 108, 1, { arms: 'up', pose: 'up' }); const a = (T >> 3) & 1; R(c, 99 + a * 3, 72 - a, 5, 6, '#f2c4a0'); R(c, 98, 78, 3, 7, '#a8c8a0');
    if (k > 110 && k < 240) Font.draw(c, 'Bi-bi!', 190, 30, '#24243a', '#ffffff');
  };
  const escondia = place.hideLili, gente_ = place.actors; place.hideLili = true; place.actors = gente_.slice(0, 2).map((a2, i) => Object.assign({}, a2, { x: 20 + i * 38 }));
  try {
    await wait(1700); tone(330, .18, 'square', .04); tone(330, .18, 'square', .04, .24);
    await say('A Lilívia deu tchau, e o motorista respondeu com a mão e a buzina: bi-bi!', { who: 'PAPALECO' });
  } finally { overlay = null; place.hideLili = escondia; place.actors = gente_; }
  add({ diversao: 14, carinho: 4 });
};
// dentro do ônibus: ela na cadeirinha da janela, Mamaleca de um lado, Papaleco do outro
CENAS.dentrodoonibus = c => {
  const v = noOnibus; if (!v) return;
  const O = '#24243a', k = v.parado ? v.parado : T, bal = v.parado ? 0 : (T >> 4) & 1;
  R(c, 0, 0, 240, 112, '#e4e8ee');
  c.save(); c.beginPath(); c.rect(6, 10, 176, 48); c.clip();
  R(c, 6, 10, 176, 48, isNight() ? '#2a2c5a' : '#9fd8f8'); for (let i = 0; i < 4; i++) { const x = 220 - ((k * .3 + i * 70) % 260); disc(c, x, 18 + (i & 1) * 5, 10, 4, '#ffffff'); }
  R(c, 6, 46, 176, 12, '#78c060');
  for (let i = 0; i < 7; i++) { const x = Math.round(220 - ((k * 1.2 + i * 46) % 320)); if (i % 3 === 0) { R(c, x + 6, 36, 3, 12, '#8a6238'); disc(c, x + 7, 32, 9, 9, '#3a8a48'); } else if (i % 3 === 1) { R(c, x, 30, 24, 18, ['#f8d488', '#f0a0a0', '#a8c8f0'][i % 3 + (i > 3 ? 1 : 0)] || '#f8d488'); R(c, x - 2, 26, 28, 5, '#b8503a'); R(c, x + 5, 36, 6, 6, '#5a7a9a'); R(c, x + 14, 36, 6, 12, '#6a3a22'); } else { R(c, x, 40, 16, 7, '#d8403a'); disc(c, x + 3, 48, 2, 2, O); disc(c, x + 13, 48, 2, 2, O); } }
  c.restore();
  [6, 64, 122, 182].forEach(x => R(c, x, 8, 4, 52, '#5a6a7a')); R(c, 6, 8, 180, 3, '#5a6a7a'); R(c, 6, 57, 180, 3, '#5a6a7a'); R(c, 0, 3, 240, 2, '#f8c820');
  // o motorista, lá na frente
  R(c, 188, 10, 50, 48, '#bfe4f8'); R(c, 188, 10, 3, 48, '#5a6a7a');
  drawSized(c, 212, 90 + bal, 1.05, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 1 }, MOTORISTA)));
  disc(c, 196, 70, 10, 10, O); disc(c, 196, 70, 7, 7, '#e4e8ee'); R(c, 186, 78, 54, 34, '#5a6a7a');
  // os bancos
  R(c, 0, 100, 186, 12, '#6a6a78');
  const banco = x => { R(c, x, 52, 46, 44, O); R(c, x + 2, 54, 42, 40, '#3a6ab8'); R(c, x + 6, 58, 34, 8, '#5a8ad8'); };
  banco(6); banco(126);
  drawSized(c, 29, 106 + bal, 1.5, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 2 }, PEOPLE.mamaleca)));
  drawSized(c, 149, 106 + bal, 1.5, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 3 }, PEOPLE.papaleco)));
  // a cadeirinha dela, presa no banco do meio
  R(c, 70, 50, 48, 50, O); R(c, 72, 52, 44, 46, '#e86a8a'); R(c, 76, 56, 36, 38, '#f8b0c0');
  lili(c, 94, 97 + bal, 1.2, v.aponta ? { arms: 'up', pose: 'up' } : {});
  R(c, 74, 90, 40, 8, '#e86a8a'); R(c, 82, 72, 3, 20, '#3a3a48'); R(c, 103, 72, 3, 20, '#3a3a48'); R(c, 90, 88, 8, 6, '#f8c820');
};
async function passeioDeOnibus() {
  await say('Duas passagens e meia! A meia é ela, que não gostou muito da conta.', { who: 'MAMALECA' });
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx, hide: place.hideLili };
  await fadeTo(1); noOnibus = { parado: 0 }; Object.assign(place, { bg: 'dentrodoonibus', actors: [], hideLili: true, cena: null, anim: null }); await fadeTo(0);
  try {
    await say('Boa viagem, família! Cadeirinha presa? Então vamos.', { who: 'MOTORISTA' });
    sfx('ok'); tone(140, .5, 'sawtooth', .02); await wait(1500);
    noOnibus.aponta = true; await say(pick(['Ela colou os olhos na janela: árvore, casa, carro, árvore...', 'Cada carro que passava ganhava um "ó!" bem alto.']), { who: 'MAMALECA' });
    noOnibus.aponta = false; await wait(1200);
    await say(pick(['No balanço do ônibus ela quase cochilou, segurando o dedo do papai.', 'Passou uma vaca no pasto. A Lilívia olhou até sumir.']), { who: 'PAPALECO' });
    noOnibus.aponta = true; noOnibus.parado = T; tone(330, .2, 'square', .04); await wait(600);
    await say('Ponto final! Tchau, passageirinha.', { who: 'MOTORISTA' });
  } finally { await fadeTo(1); noOnibus = null; Object.assign(place, { bg: antes.bg, actors: antes.actors, lx: antes.lx, hideLili: antes.hide }); await fadeTo(0); }
  add({ diversao: 30, carinho: 10, sono: -8 }); passar(30);
}
// na rodoviária: as opções antigas viram cenas, e entram os pombos
ACOES_DA_RODOVIARIA.forEach((a, i) => { if (a[0] === 'Ver os ônibus') ACOES_DA_RODOVIARIA[i] = ['Ver os ônibus', verOsOnibus]; if (a[0] === 'Comprar passagem') ACOES_DA_RODOVIARIA[i] = ['Passeio de ônibus', passeioDeOnibus]; });
ACOES_DA_RODOVIARIA.splice(2, 0, ['Ver os pombos', verPombos], ['Correr atrás dos pombos', correrDosPombos]);
// ----- o carrinho de compras: ela vai sentada dentro, e o Papaleco empurra de um lado ao outro -----
async function noCarrinhoDeCompras() {
  const antes = { actors: place.actors, lx: place.lx, hide: place.hideLili }, t0 = T;
  place.hideLili = true; place.actors = antes.actors.filter(a => a.id !== 'papaleco');
  overlay = c => {
    const k = (T - t0) % 360, vai = k < 180, x = Math.round(vai ? 84 + k * .75 : 219 - (k - 180) * .75), d = vai ? 1 : -1, y = 108, O = '#3a3a48', M = '#c8ccd8';
    drawSized(c, x - d * 34, y, 1.8, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 3 }, PEOPLE.papaleco, { wave: false })));
    R(c, x - 24, y - 40, 48, 3, O);
    lili(c, x, y - 14, 1.15, { arms: 'up', pose: 'up' });
    // o cesto de arame, na frente das perninhas dela
    R(c, x - 21, y - 31, 42, 3, '#d8403a'); for (let a = -20; a <= 20; a += 5) R(c, x + a, y - 28, 1, 17, M); [-24, -18].forEach(b => R(c, x - 20, y + b, 41, 1, M)); R(c, x - 21, y - 11, 42, 3, O);
    R(c, x - d * 22 - 1, y - 40, 3, 12, O); R(c, x - 16, y - 8, 2, 5, O); R(c, x + 14, y - 8, 2, 5, O);
    [-15, 15].forEach(a => { disc(c, x + a, y - 2, 4, 4, '#20202a'); disc(c, x + a, y - 2, 1, 1, M); });
  };
  try {
    sfx('ok'); await wait(1600); burst('heart', 4, 160, 60);
    await say('Vrum! Lá vai ela dentro do carrinho de compras, com os bracinhos para cima.', { who: 'MAMALECA' });
  } finally { overlay = null; place.actors = antes.actors; place.lx = antes.lx; place.hideLili = antes.hide; }
  add({ diversao: 16, carinho: 6 });
}
