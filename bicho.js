'use strict';
// ===== O bichinho de estimação: adotar, dar nome, cuidar, ensinar truques. Ele mora no quarto e anda junto na rua =====
const ESPECIES = {
  cao: { som: 'Au, au!', come: 'raçãozinha', gosto: 'adora buscar bolinha', brinca: 'a bolinha', tr: [['Sentar', 'baixa'], ['Dar a patinha', 'pulo'], ['Rolar', 'rola'], ['Virar estátua', 'para']] },
  gato: { som: 'Miau!', come: 'sachê de peixe', gosto: 'adora um solzinho', brinca: 'o novelo', tr: [['Dar a patinha', 'pulo'], ['Caçar o próprio rabo', 'gira'], ['Rolar', 'rola'], ['Virar estátua', 'para']] },
  coelho: { som: 'Fuc, fuc!', come: 'cenoura', gosto: 'dá pulinhos quando está feliz', brinca: 'a cenourinha', tr: [['Dar um pulão', 'pulo'], ['Rodopiar', 'gira'], ['Deitar de barriga', 'rola'], ['Virar estátua', 'para']] },
  tartaruga: { som: '...', come: 'folhinha de alface', gosto: 'não tem pressa para nada', brinca: 'a folhinha', tr: [['Esticar o pescoço', 'baixa'], ['Dançar devagar', 'gira'], ['Dar um pulinho (quase)', 'pulo'], ['Virar estátua', 'para']] }
};
const ADOCAO = [['cao', 'caramelo', 'Cachorro caramelo'], ['cao', 'pretinho', 'Cachorro pretinho'], ['cao', 'branquinho', 'Cachorro branquinho'], ['gato', 'gato', 'Gato laranja'], ['gato', 'gatocinza', 'Gato cinza'], ['coelho', 'coelho', 'Coelho branco'], ['tartaruga', 'tartaruga', 'Tartaruga']];
const NOMES_BICHO = ['Paçoca', 'Farofa', 'Bolota', 'Mel', 'Biscoito', 'Luna', 'Thor', 'Nina', 'Pingo'];
const COLEIRAS = [['Vermelha', '#e8506a'], ['Azul', '#3a8ae0'], ['Verde', '#4aa860'], ['Amarela', '#f0b820'], ['Lilás', '#a070d8'], ['Rosa', '#f07ab0']];
const PRECISA = [0, 15, 35, 60];   // amizade para cada truque
const bicho = () => S && S.bicho, esp = () => ESPECIES[S.bicho.esp], amizadeBicho = () => Math.floor(S.bicho.amor / 20);
const tamanhoBicho = b => { const d = S.dia - b.desde; return d < 4 ? 1.5 : d < 9 ? 1.75 : 2; };   // filhote cresce
let bichoRect = null, truque = null;
// (x, y) = chão, no meio do corpo
function drawBicho(c, b, x, y, k, o = {}) {
  let dy = 0, vira = o.vira, rot = 0; const tr = o.truque; if (tr) { const q = (T - tr.t0) / 60; if (tr.p === 'pulo') dy = -Math.abs(Math.sin(q * 5)) * 12; if (tr.p === 'gira') vira = (T >> (b.esp === 'tartaruga' ? 4 : 2)) & 1; if (tr.p === 'rola') rot = Math.min(1, q / 1.6) * Math.PI * 2; if (tr.p === 'baixa') dy = 2; }
  c.save(); c.translate(Math.round(x), Math.round(y + dy)); if (rot) { c.translate(0, -7 * k); c.rotate(rot); c.translate(0, 7 * k); }
  drawSized(c, 0, 0, k, cc => { bichinho(cc, -7, -12, b.esp, b.pelo, vira, o.anda || (tr && tr.p === 'gira')); const X = (d, w) => vira ? 7 - d - w : -7 + d; if (b.esp === 'tartaruga') { R(cc, X(10, 2), -5, 2, 3, b.cor); } else { R(cc, X(8, 5), -5, 5, 1, b.cor); R(cc, X(11, 1), -4, 1, 1, '#f8d040'); } if (o.dorme) { const p = PELOS[b.pelo][0]; if (b.esp === 'tartaruga') R(cc, X(13, 1), -6, 1, 1, tom(p, .7)); else { R(cc, X(11, 1), -9, 1, 1, p); R(cc, X(14, 1), -8, 1, 1, p); } } });
  c.restore();
}
function drawBichoCasa(c) {
  const b = bicho(); if (!b || A.tub || A.prop === 'violao') return; const q = T % 900, k = tamanhoBicho(b), anda = !sleeping && !truque && q < 420, x = sleeping ? 56 : 84 + Math.round(Math.sin((q < 420 ? q : 420) / 420 * Math.PI * 2) * 24), vira = q > 105 && q < 315;
  disc(c, x, 109, 13, 2, 'rgba(0,0,0,.14)'); drawBicho(c, b, x, 109, k, { anda, vira, dorme: sleeping, truque }); bichoRect = { x: x - 16, y: 109 - 15 * k, w: 32, h: 15 * k };
  if (sleeping) Font.draw(c, 'z', x + 14, 84 - ((T >> 4) % 6), '#ffffff', '#383848'); else if (b.fome < 30 && (T % 100) < 60) { box(c, x - 8, bichoRect.y - 16, 16, 14, { inner: '#c8d4f0' }); c.drawImage(ICON[b.esp === 'gato' ? 'fish' : 'cookie'], x - 4, bichoRect.y - 13); }
}
function tocarBicho(x, y) {
  const b = bicho(), r = bichoRect; if (!b || !r || x < r.x || x > r.x + r.w || y < r.y || y > r.y + r.h) return false;
  b.feliz = clamp(b.feliz + 3, 0, 100); truque = { p: 'pulo', t0: T }; setTimeout(() => { truque = null; }, 700); burst('heart', 2, x, y - 14); sfx('heart'); return true;
}
function decairBicho(min) { const b = bicho(); if (!b) return; b.fome = clamp(b.fome - min * .045, 0, 100); b.feliz = clamp(b.feliz - min * .03, 0, 100); b.limpo = clamp(b.limpo - min * .02, 0, 100); }
function ganharAmor(k, n) {   // a primeira vez do dia vale mais
  const b = bicho(); if (b.hoje.dia !== S.dia) b.hoje = { dia: S.dia }; const antes = amizadeBicho(), novo = !b.hoje[k]; b.hoje[k] = 1; b.amor = clamp(b.amor + (novo ? n : 1), 0, 100); marcar('bicho'); return amizadeBicho() > antes;
}
// ---------- adoção ----------
function drawFeira(c, sel) {
  R(c, 0, -EX, W, EX + 112, '#a8dcf6'); R(c, 0, 58, W, 54, '#8fd07a'); for (let i = 0; i < 15; i++) R(c, i * 16, 0, 16, 14, i & 1 ? '#ffffff' : '#5ab08a'); for (let i = 0; i < 15; i++) disc(c, i * 16 + 8, 14, 8, 4, i & 1 ? '#ffffff' : '#5ab08a'); if (EX) R(c, 0, -EX, W, EX, '#5ab08a');
  const t = 'FEIRINHA DE ADOÇÃO', w = Font.width(t) + 16; box(c, 120 - (w >> 1), 21, w, 15, { inner: '#c8ecd8' }); Font.draw(c, t, 120 - (Font.width(t) >> 1), 25, '#2a6a4a');
  ADOCAO.forEach(([e, p], i) => { const x = 28 + (i % 4) * 46 + (i > 3 ? 22 : 0), y = i > 3 ? 95 : 68, on = i === sel; R(c, x - 18, y - 1, 36, 4, on ? '#f8d040' : '#c89060'); drawBicho(c, { esp: e, pelo: p, cor: '#e8506a' }, x, y - 1 - (on ? Math.round(Math.abs(Math.sin(T / 8)) * 4) : 0), 1.75, { vira: (T >> 6) + i & 1 }); });
  lili(c, 218, 98, curStage() < 2 ? 1 : .9, { pose: 'up' });
}
async function escolherNomeBicho() {
  const i = await choose(NOMES_BICHO.concat('Outro nome...'), { cols: 2, rows: 3, prompt: 'Como vai se chamar?' }); if (i < 0) return null; if (i < NOMES_BICHO.length) return NOMES_BICHO[i];
  let t = null; try { t = prompt('Nome do bichinho (até 10 letras):'); } catch (e) { } t = (t || '').replace(/[^A-Za-zÀ-ÿ ]/g, '').replace(/ +/g, ' ').trim().slice(0, 10).trim(); return t ? t[0].toUpperCase() + t.slice(1) : null;
}
async function escolherColeira() { const i = await choose(COLEIRAS.map(x => x[0]), { cols: 2, prompt: 'Cor da coleira?' }); return i < 0 ? null : COLEIRAS[i][1]; }
async function adotar() {
  A = { nopanel: true };
  try {
    let sel = 0; overlay = c => drawFeira(c, menuUI && menuUI.items.length > 6 ? menuUI.sel : sel); await say('Quantos focinhos esperando uma família! Qual deles vai morar com a Lilívia?', { who: 'MAMALECA' });
    for (; ;) {
      const i = await choose(ADOCAO.map(x => x[2]).concat('Agora não'), { cols: 2, rows: 4, start: sel }); if (i < 0 || i >= ADOCAO.length) { await say('Tudo bem! A feirinha volta sempre: MAIS > Bichinho.'); return; } sel = i; const [e, p, n] = ADOCAO[i], E = ESPECIES[e];
      await say('"' + E.som + '" ' + n + ': ' + E.gosto + '.'); if (await choose(['É esse!', 'Ver os outros'], { cols: 1, prompt: 'Levar para casa?' }) !== 0) continue;
      const nome = await escolherNomeBicho() || 'Pingo', cor = await escolherColeira() || COLEIRAS[0][1];
      S.bicho = { esp: e, pelo: p, nome, cor, fome: 60, feliz: 90, limpo: 80, amor: 0, truques: {}, desde: S.dia, hoje: { dia: S.dia } }; save(); sfx('grow'); burst('heart', 12, 120, 60);
      overlay = c => { drawFeira(c, -1); R(c, 0, 16, W, 96, '#8fd07a'); disc(c, 120, 100, 80, 10, '#a8e090'); lili(c, 88, 106, 1.6, { pose: 'hug' }); drawBicho(c, S.bicho, 150, 106, 2.5); };
      await say(nome + ' agora é da família! A Lilívia não quis mais soltar.'); await say('No quarto, toque em ' + nome + ' para fazer carinho. Para cuidar: MAIS > ' + nome + '. E nos passeios a pé, vai junto!'); grant('bicho'); return;
    }
  } finally { overlay = null; A = {}; save(); }
}
async function convidarBicho() {
  if (QS.has('meses') && !QS.has('bicho')) return; if (S.bicho || S.bichoVisto || S.sick || S.missao || S.dia < 5 || S.min < 480 || S.min > 1020) return;
  S.bichoVisto = 1; save(); sfx('good'); await say('Tem feirinha de adoção na praça! Será que chegou a hora de um bichinho?', { who: 'PAPALECO' }); if (await choose(['Vamos lá ver!', 'Agora não'], { cols: 1, prompt: 'Adotar um bichinho?' }) === 0) await adotar(); else await say('Quando quiserem, a feirinha fica em MAIS > Bichinho.');
}
// ---------- cuidar ----------
function drawFicha(c, o = {}) {
  const b = S.bicho; drawRoom(c, { stage: Math.max(2, curStage()), night: isNight(), t: T }); drawEnfeites(c); R(c, 0, 0, W, 112, 'rgba(255,250,240,.35)');
  box(c, 3, 3, 104, 48); Font.draw(c, b.nome, 10, 10, '#303040'); for (let i = 0; i < 5; i++) { c.globalAlpha = i < amizadeBicho() ? 1 : .2; c.drawImage(ICON.heart, 57 + i * 9, 9); } c.globalAlpha = 1;
  [['Barriga', b.fome, '#e88a3a'], ['Alegria', b.feliz, '#e8506a'], ['Limpeza', b.limpo, '#3a9ae0']].forEach(([n, v, k], i) => { const y = 21 + i * 9; Font.draw(c, n, 10, y, '#6a6a88'); R(c, 52, y, 48, 6, '#383848'); R(c, 53, y + 1, 46, 4, '#dcdce6'); R(c, 53, y + 1, Math.round(v * .46), 4, k); });
  lili(c, 196, 98, 1.5, { pose: o.pose }); if (o.bolhas) { R(c, 96, 84, 56, 18, '#f4f6fa'); R(c, 94, 82, 60, 4, '#ffffff'); R(c, 96, 87, 56, 2, '#bcd8f0'); }
  drawBicho(c, b, 124, o.bolhas ? 88 : 98, tamanhoBicho(b) + .75, { truque, vira: o.vira }); if (o.bolhas) { R(c, 96, 84, 56, 18, '#f4f6fa'); R(c, 94, 82, 60, 3, '#ffffff'); for (let i = 0; i < 9; i++) disc(c, 98 + i * 7, 81 - (i % 3) + Math.sin(T / 9 + i), 4, 3, '#ffffff'); }
  if (o.come) { R(c, 142, 94, 18, 6, '#4a86d0'); R(c, 140, 93, 22, 2, '#7ab0ec'); R(c, 144, 91, 14, 2, b.esp === 'cao' ? '#a8703a' : b.esp === 'gato' ? '#f08a6a' : b.esp === 'coelho' ? '#f08a3a' : '#6ac05a'); }
}
async function mostrarTruque(t) { truque = { p: t[1], t0: T }; sfx('good'); await wait(1500); truque = null; }
async function bichoMenu() {
  if (!S.bicho) return void await adotar(); const b = S.bicho; let cena = {};
  A = { nopanel: true };
  try {
    for (let sel = 0; ;) {
      cena = {}; overlay = c => drawFicha(c, cena);
      sel = await choose(['Dar comida', 'Carinho', 'Banho', 'Buscar ' + esp().brinca, 'Truques', 'Coleira e nome', 'Voltar'], { cols: 2, rows: 4, start: sel }); if (sel < 0 || sel === 6) return;
      let subiu = false; passar(10);
      if (sel === 0) { if (b.fome > 92) { await say(b.nome + ' virou a carinha: barriga cheia!'); continue; } cena = { come: true }; truque = { p: 'baixa', t0: T }; for (let i = 0; i < 3; i++) { sfx('eat'); await wait(420); } truque = null; b.fome = clamp(b.fome + 45, 0, 100); subiu = ganharAmor('comer', 4); burst('heart', 4, 124, 70); await say(sortear('bcomer', ['Nhoc, nhoc! ' + b.nome + ' comeu tudo: ' + esp().come + '.', 'O potinho ficou brilhando de tão limpo.', b.nome + ' comeu e pediu mais com os olhos. Que ator!', 'A Lilívia serviu direitinho. Só caiu metade no chão.'])); }
      if (sel === 1) { cena = { pose: 'hug' }; for (let i = 0; i < 3; i++) { burst('heart', 3, 124, 66); sfx('heart'); await wait(350); } b.feliz = clamp(b.feliz + 25, 0, 100); subiu = ganharAmor('carinho', 4); add({ carinho: 8 }); await say(sortear('bcarinho', ['"' + esp().som + '" ' + b.nome + ' fechou os olhinhos de gostoso.', 'Atrás da orelha! É ali que ' + b.nome + ' mais gosta.', 'A Lilívia contou um segredo. ' + b.nome + ' prometeu guardar.', 'Um cafuné puxa o outro. Já foram doze.'])); }
      if (sel === 2) { if (b.limpo > 92) { await say(b.nome + ' já está cheirando a shampoo de camomila!'); continue; } cena = { bolhas: true }; sfx('splash'); const h = await timing({ theme: 'bolo', title: 'BANHO DO BICHINHO', rounds: 3 }); overlay = c => drawFicha(c, cena); burst('bubble', 8, 124, 80); await wait(900); b.limpo = 100; subiu = ganharAmor('banho', 5); add({ diversao: 8, higiene: -4 }); await say(h >= 2 ? 'Esfrega, enxágua, sacode! ' + b.nome + ' saiu brilhando.' : b.nome + ' se sacudiu e deu banho em todo mundo. Pronto: todos limpos!'); }
      if (sel === 3) { const n = await jogoBusca(); overlay = c => drawFicha(c, cena); b.feliz = clamp(b.feliz + 20 + n * 2, 0, 100); subiu = ganharAmor('busca', 5); add({ diversao: 14, carinho: 4 }); await say(n >= 7 ? n + ' no ar! ' + b.nome + ' é craque.' : n >= 3 ? 'Pegou ' + n + '! E trouxe todas babadas de volta.' : b.esp === 'tartaruga' ? b.nome + ' chegou lá. Amanhã. Mas chegou!' : b.nome + ' foi buscar e voltou com um chinelo. Valeu!'); }
      if (sel === 4) subiu = await truquesMenu(() => { overlay = c => drawFicha(c, cena); });
      if (sel === 5) { const i = await choose(['Mudar a coleira', 'Mudar o nome', 'Voltar'], { cols: 1 }); if (i === 0) b.cor = await escolherColeira() || b.cor; if (i === 1) b.nome = await escolherNomeBicho() || b.nome; save(); continue; }
      if (subiu) { sfx('grow'); burst('heart', 10, 124, 60); await say('A amizade cresceu: ' + amizadeBicho() + (amizadeBicho() === 1 ? ' coração' : ' corações') + ' com ' + b.nome + '!'); if (amizadeBicho() >= 5) { grant('bicho5'); await say(b.nome + ' e Lilívia: melhores amigos para a vida toda.'); } }
      const f = ['comer', 'carinho', 'banho', 'busca', 'truque'].filter(k => b.hoje[k]).length; if (f >= 3 && !b.hoje.premio) { b.hoje.premio = 1; S.stars += 2; sfx('good'); await say(b.nome + ' trouxe 2 estrelinhas na boca, de agradecimento! ★'); if (Math.random() < .4) await ganharFigura(1, 'E ainda uma figurinha!'); }
      save(); await flushAch();
    }
  } finally { overlay = null; truque = null; A = {}; save(); }
}
async function truquesMenu(volta) {
  const b = S.bicho, L = esp().tr, i = await choose(L.map((t, j) => b.truques[j] ? '★ ' + t[0] : b.amor < PRECISA[j] ? { t: t[0] + ': ' + Math.ceil(PRECISA[j] / 20) + (PRECISA[j] <= 20 ? ' coração' : ' corações'), off: true } : 'Ensinar: ' + t[0]).concat('Voltar'), { cols: 1, rows: 3 }); if (i < 0 || i >= L.length) return false;
  if (b.truques[i]) { await say(b.nome + ', ' + L[i][0].replace(/ \(.*/, '').toLowerCase() + '!'); await mostrarTruque(L[i]); add({ diversao: 8 }); await say(L[i][1] === 'para' ? 'Nem piscou! ...Piscou. Mas foi por pouco.' : sortear('btruque', ['Palmas! A plateia de ursinhos ficou de pé.', 'Perfeito! E um petisco de prêmio.', 'De novo! De novo!'])); return ganharAmor('truque', 3); }
  await say('Para ensinar: aperte na hora certa e repita com calma.'); const h = await timing({ theme: 'danca', title: 'ENSINAR O TRUQUE', rounds: 4 }); volta(); add({ diversao: 10 });
  if (h >= 2) { b.truques[i] = 1; await mostrarTruque(L[i]); burst('star', 8, 124, 60); await say(b.nome + ' aprendeu: ' + L[i][0] + '!'); grant('truque'); if (L.every((_, j) => b.truques[j])) grant('truques'); return ganharAmor('truque', 6); }
  await say(b.nome + ' inclinou a cabeça: "Hã?" Com carinho e repetição, aprende.'); return ganharAmor('truque', 3);
}
// buscar no ar: a bolinha voa e o bichinho pula na hora do toque
async function jogoBusca() {
  const b = S.bicho, k = 2, PX = 168; let n = 0, tot = 0, bx = 44, vel = 1.6, alto = 40, pulo = 0, pegou = 0, msg = '', ate = 0; const nova = () => { bx = 44; tot++; vel = 1.5 + Math.random() * 1.3; alto = 36 + Math.random() * 16; pegou = 0; };
  nova(); tot = 0;
  await partida(20, (c, q) => {
    R(c, 0, -EX, W, EX + 112, '#a8dcf6'); disc(c, 40, 20, 14, 5, '#fff'); disc(c, 52, 22, 10, 4, '#fff'); disc(c, 190, 14, 12, 5, '#fff'); R(c, 0, 78, W, 34, '#8fd07a'); for (let i = 0; i < 12; i++) R(c, i * 21 + 5, 86 + (i % 3) * 8, 1, 3, '#5aa84a');
    if (pegou) { if (T > pegou + 26) nova(); } else { bx += vel; if (bx > 250) nova(); }
    pulo = Math.max(0, pulo - .045); const y = 98 - Math.sin(Math.min(1, (bx - 44) / 200) * Math.PI) * alto, py = 104 - Math.sin(pulo * Math.PI) * 26, pode = Math.abs(bx - PX) < 17 && !pegou;
    lili(c, 28, 106, 1.3, { pose: bx < 80 ? 'up' : undefined }); disc(c, PX, 105, 16, 3, pode ? '#f8d040' : 'rgba(0,0,0,.16)'); drawBicho(c, b, PX, py, k, { vira: true, anda: !pulo && !pegou && b.esp !== 'tartaruga' });
    const X = pegou ? PX - 18 : bx, Y = pegou ? py - 12 : y; if (b.esp === 'tartaruga') { disc(c, X, Y, 5, 3, '#4aa850'); R(c, X - 4, Y, 8, 1, '#a8e080'); } else if (b.esp === 'coelho') { R(c, X - 5, Y - 1, 9, 4, '#f08a3a'); R(c, X + 4, Y - 2, 3, 2, '#4aa850'); } else { disc(c, X, Y, 4, 4, b.esp === 'gato' ? '#e86a9a' : '#c8e040'); R(c, X - 3, Y, 7, 1, '#ffffff'); }
    Font.draw(c, 'NO AR: ' + n, 8, 6, '#303040'); if (T < ate) Font.draw(c, msg, PX - (Font.width(msg) >> 1), 56, '#e8407a', '#ffffff'); faixa(c, 'Toque quando passar pertinho!'); barraTempo(c, q);
  }, () => { if (pulo > .2 || pegou) return; pulo = 1; if (Math.abs(bx - PX) < 17) { n++; pegou = T; msg = pick(['Pegou!', 'No ar!', 'Isso!']); sfx('good'); } else { msg = bx < PX ? 'Cedo!' : 'Passou!'; sfx('miss'); } ate = T + 34; });
  return n;
}
ACH.push(['bicho', 'Um bichinho na família'], ['truque', 'Primeiro truque do bichinho'], ['truques', 'Todos os truques'], ['bicho5', 'Cinco corações com o bichinho'], ['decorou', 'Quarto com o jeito dela']);

// ===== Decorar o quarto: arrastar os enfeites para onde quiser =====
Object.assign(ENFEITE_DES, {
  relogio: c => { R(c, 45, 22, 2, 3, '#8a5a34'); for (let i = 0; i < 9; i++) R(c, 46 - i, 24 + i, i * 2 + 1, 1, '#a8603a'); R(c, 39, 33, 15, 17, '#c8864a'); R(c, 39, 48, 15, 2, '#8a5a34'); disc(c, 46, 41, 5, 5, '#ffffff'); R(c, 46, 37, 1, 5, '#303040'); R(c, 46, 41, 3, 1, '#303040'); const p = (T >> 5) & 1 ? 1 : -1; R(c, 46 + p, 50, 1, 6, '#8a5a34'); disc(c, 46 + p * 2, 57, 2, 2, '#f8d040'); if (T % 400 < 60) { R(c, 45, 28, 4, 3, '#5ab0f0'); R(c, 49, 29, 2, 1, '#f8a030'); } },
  quadro: c => { R(c, 60, 24, 24, 20, '#c8923a'); R(c, 62, 26, 20, 16, '#e8f6ff'); [[67, 33, '#f06a8a'], [74, 31, '#f8c840'], [78, 36, '#a87ad8']].forEach(([x, y, k]) => { R(c, x, y, 1, 9, '#4aa850'); disc(c, x, y, 2, 2, k); R(c, x, y, 1, 1, '#fff6b0'); }); },
  varal: c => { for (let i = 0; i <= 54; i++) R(c, 92 + i, 24 + Math.round(Math.sin(i / 54 * Math.PI) * 4), 1, 1, '#8a7a6a'); [[96, '#8fd0f0', '#1a1210'], [110, '#f8c0d4', '#4a281a'], [124, '#c8ecc0', '#3a1a12'], [137, '#ffe8a0', '#d8d4dc']].forEach(([x, k, h], i) => { const y = 27 + [0, 2, 2, 0][i]; R(c, x, y, 9, 11, '#ffffff'); R(c, x + 1, y + 1, 7, 7, k); R(c, x + 3, y + 3, 3, 2, h); R(c, x + 3, y + 5, 3, 2, '#f0cdb0'); R(c, x + 4, y - 2, 1, 3, '#e8505a'); }); },
  girassol: c => { R(c, 115, 90, 12, 10, '#4a86d0'); R(c, 114, 88, 14, 3, '#6aa4e8'); R(c, 120, 70, 2, 18, '#3a8a4a'); disc(c, 116, 82, 4, 2, '#5ab85a'); disc(c, 126, 78, 4, 2, '#5ab85a'); [[0, -6], [5, -3], [5, 3], [0, 6], [-5, 3], [-5, -3]].forEach(([a, b]) => disc(c, 121 + a, 68 + b, 3, 3, '#f8c830')); disc(c, 121, 68, 4, 4, '#7a4a28'); },
  abajur: c => { const l = isNight() || isDusk(); if (l) disc(c, 68, 72, 20, 16, 'rgba(255,236,150,.32)'); R(c, 67, 76, 2, 20, '#8a5a34'); R(c, 62, 96, 12, 3, '#a87040'); for (let i = 0; i < 13; i++) R(c, 64 - i * .5, 63 + i, 9 + i, 1, l ? '#ffe89a' : '#f8b8cc'); R(c, 58, 75, 20, 1, '#e88aa8'); },
  vitrola: c => { R(c, 93, 88, 26, 11, '#a8603a'); R(c, 93, 88, 26, 2, '#c8864a'); R(c, 95, 99, 3, 3, '#7a4428'); R(c, 114, 99, 3, 3, '#7a4428'); disc(c, 103, 86, 9, 2, '#2a2430'); disc(c, 103, 86, 2, 1, '#e8506a'); disc(c, 116, 74, 7, 6, '#f8d040'); disc(c, 116, 74, 4, 3, '#c8921c'); R(c, 113, 79, 2, 8, '#c8921c'); if (tocando || (T >> 7) & 1) c.drawImage(ICON.note, 122, 62 - ((T >> 3) % 8)); },
  tenda: c => { for (let i = 0; i < 40; i++) { const w = 3 + i * 1.05; R(c, 216 - w / 2, 62 + i, w, 1, (i >> 2) % 2 ? '#fff4e0' : '#f0a0b8'); } for (let i = 0; i < 28; i++) R(c, 216 - i * .28, 74 + i, i * .56 + 1, 1, '#7a4a5a'); R(c, 215, 55, 2, 8, '#a87040'); R(c, 217, 55, 7, 4, '#5ab0f0'); disc(c, 216, 101, 7, 2, '#f8d040'); },
  casinha: c => { for (let i = 0; i < 13; i++) R(c, 104 - i * 1.5, 62 + i, i * 3 + 1, 1, '#e8506a'); R(c, 88, 75, 33, 26, '#fff0d8'); R(c, 88, 87, 33, 1, '#c8a27a'); R(c, 104, 75, 1, 26, '#c8a27a'); R(c, 91, 78, 10, 8, '#bfe4f8'); R(c, 94, 82, 4, 4, '#f06a8a'); R(c, 107, 78, 11, 8, '#f8d8e4'); R(c, 109, 83, 7, 3, '#a87ad8'); R(c, 91, 90, 10, 11, '#d8ecc8'); R(c, 93, 96, 6, 5, '#c8864a'); R(c, 107, 90, 11, 11, '#ffe8a0'); R(c, 110, 94, 5, 7, '#8a5a34'); R(c, 88, 100, 33, 2, '#a8603a'); }
});
// retângulo de cada enfeite no lugar de fábrica
const ENFEITE_CX = { album: [4, 22, 30, 24], medalha: [156, 4, 12, 20], estrela: [189, 2, 20, 18], luzinhas: [0, 3, 240, 11], retrato: [116, 3, 34, 15], baloes: [168, 16, 24, 50], planta: [68, 65, 20, 32], aquario: [90, 66, 26, 33], urso: [206, 54, 33, 52], relogio: [37, 22, 19, 38], quadro: [60, 24, 24, 20], varal: [92, 23, 55, 18], girassol: [113, 59, 16, 41], abajur: [58, 63, 20, 36], vitrola: [93, 68, 31, 34], tenda: [194, 55, 44, 48], casinha: [85, 62, 38, 40] };
const caixaDe = id => { const [x, y, w, h] = ENFEITE_CX[id], d = S.deco[id] || [0, 0]; return [x + d[0], y + d[1], w, h]; };
function moverEnfeite(id, nx, ny) { const [x, y, w, h] = ENFEITE_CX[id]; S.deco[id] = [Math.round(clamp(nx, 0, W - w)) - x, Math.round(clamp(ny, 3, 110 - h)) - y]; }
const paraFrente = id => { delete S.usa.enfeite[id]; S.usa.enfeite[id] = 1; };   // o último mexido fica na frente
const BOTOES_DECO = [['bau', 'Baú', 12, 62], ['guardar', 'Guardar', 84, 66], ['b', 'Pronto', 160, 66]];
async function decorarQuarto(primeiro) {
  A = { nopanel: true }; S.usa.enfeite = Object.assign({}, S.usa.enfeite); let sel = primeiro || null, pega = null, mexeu = false; const usados = () => Object.keys(S.usa.enfeite || {}).filter(id => ENFEITE_CX[id]);
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * (H + EX) / r.height - EX]; };
  const desenho = c => {
    drawRoom(c, { stage: curStage(), night: isNight(), dusk: isDusk(), t: T }); drawEnfeites(c);
    if (sel && enfeitado(sel)) { const [x, y, w, h] = caixaDe(sel), o = (T >> 3) % 4; for (let i = 0; i < w + 4; i++) if ((i + o) % 4 < 2) { R(c, x - 2 + i, y - 2, 1, 1, '#e8407a'); R(c, x - 2 + i, y + h + 1, 1, 1, '#e8407a'); } for (let i = 0; i < h + 4; i++) if ((i + o) % 4 < 2) { R(c, x - 2, y - 2 + i, 1, 1, '#e8407a'); R(c, x + w + 1, y - 2 + i, 1, 1, '#e8407a'); } }
    box(c, 0, 112, W, 48); if (menuUI) return; Font.draw(c, sel && enfeitado(sel) ? itemDe(sel).nome + ': arraste com o dedo!' : usados().length ? 'Toque num enfeite e arraste!' : 'Abra o baú para escolher um enfeite.', 12, 121, '#303040');
    BOTOES_DECO.forEach(([k, n, x, w]) => { const off = k === 'guardar' && !(sel && enfeitado(sel)); box(c, x, 136, w, 17, { inner: off ? '#e4e4ea' : k === 'b' ? '#b8e8c8' : '#f8d95e' }); Font.draw(c, n, x + (w >> 1) - (Font.width(n) >> 1), 141, off ? '#a0a0b0' : '#303040'); });
  };
  const toque = (x, y) => {
    const b = y > 130 && BOTOES_DECO.find(q => x >= q[2] && x < q[2] + q[3]); if (b) { press(b[0]); return; } if (y > 112) return;
    const L = usados().reverse(), dentro = m => L.find(id => { const [a, t, w, h] = caixaDe(id); return x >= a - m && x < a + w + m && y >= t - m && y < t + h + m; }), id = dentro(0) || dentro(5); if (!id) { sel = null; return; }
    const [a, t] = caixaDe(id); sel = id; pega = [x - a, y - t]; paraFrente(id); sfx('ok');
  };
  const move = e => { if (!pega || !sel || menuUI) return; const [x, y] = pos(e); moverEnfeite(sel, x - pega[0], y - pega[1]); mexeu = true; }, solta = () => { if (pega) { pega = null; sfx('step'); save(); } };
  cv.addEventListener('pointermove', move); addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
  try {
    for (; ;) {
      overlay = desenho; tapHandler = toque; const k = await nextPress(); if (k === 'b') break;
      if (k === 'a') { const L = usados(); if (L.length) { sel = L[0]; paraFrente(sel); sfx('ok'); } }
      if (DX[k] !== undefined && sel && enfeitado(sel)) { const [x, y] = caixaDe(sel); moverEnfeite(sel, x + DX[k] * 4, y + DY[k] * 4); mexeu = true; }
      if (k === 'guardar' && sel && enfeitado(sel)) { delete S.usa.enfeite[sel]; sel = null; sfx('back'); save(); }
      if (k === 'bau') { const L = LOJA.find(x => x[0] === 'enfeite')[2].filter(x => tem(x[0]) && !enfeitado(x[0])), i = await choose(L.map(x => x[1]).concat('Comprar mais na Lojinha', 'Voltar'), { cols: 1, prompt: L.length ? 'O que sai do baú?' : 'Baú vazio' }); if (i >= 0 && i < L.length) { sel = L[i][0]; S.usa.enfeite[sel] = 1; sfx('good'); save(); } else if (i === L.length) { await lojaCategoria('enfeite'); S.usa.enfeite = Object.assign({}, S.usa.enfeite); A = { nopanel: true }; } }
    }
  } finally { cv.removeEventListener('pointermove', move); removeEventListener('pointerup', solta); removeEventListener('pointercancel', solta); overlay = null; tapHandler = null; A = {}; save(); }
  if (mexeu) { marcar('decorar'); grant('decorou'); if (S.decoDia !== S.dia) { S.decoDia = S.dia; add({ diversao: 10, carinho: 6 }); await say(sortear('deco', ['Agora sim: o quarto ficou a cara dela!', 'A Lilívia olhou tudo e bateu palma. Aprovado!', 'A Mamaleca adorou. O Papaleco só perguntou onde foi parar o chinelo.'])); } }
}
