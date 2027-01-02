'use strict';
// ===== Para todas as idades: ler em voz alta, letra grande, menu enxuto, modo criança, "O que faço agora?" e "Quem é?" =====

// ---------- 1. ler em voz alta, com a voz do próprio celular ----------
const temVoz = () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
const paraFalar = t => String(t).replace(/[★♥♪*]/g, '').replace(/\s+/g, ' ').replace(/\p{Lu}{2,}/gu, p => p[0] + p.slice(1).toLowerCase()).trim();
function falar(t) {
  if (!temVoz() || !S || !S.voz) return;
  const texto = paraFalar(t); if (!texto) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto), v = speechSynthesis.getVoices().find(v => /pt[-_]br/i.test(v.lang));
    u.lang = 'pt-BR'; u.rate = 0.95; if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { }
}
function calar() { if (temVoz()) try { speechSynthesis.cancel(); } catch (e) { } }
const nomeDeQuem = who => !who ? '' : ((typeof QUEM !== 'undefined' && QUEM[who]) ? QUEM[who][1] : paraFalar(who)) + ': ';
const caixaSom = () => [214, (S && S.letra ? 88 : 112) - 14, 24, 15];
function drawSom(c) {
  if (!temVoz()) return;
  const [x, y, w, h] = caixaSom(), on = S && S.voz;
  box(c, x, y, w, h, { inner: on ? '#f8b040' : '#c8d4f0' });
  R(c, x + 5, y + 6, 3, 4, '#383848'); R(c, x + 8, y + 5, 1, 6, '#383848'); R(c, x + 9, y + 4, 2, 8, '#383848');
  if (on) { R(c, x + 13, y + 6, 1, 4, '#383848'); R(c, x + 15, y + 5, 1, 6, '#383848'); R(c, x + 17, y + 4, 1, 8, '#383848'); }
  else for (let i = 0; i < 5; i++) { R(c, x + 13 + i, y + 5 + i, 1, 1, '#c83a3a'); R(c, x + 17 - i, y + 5 + i, 1, 1, '#c83a3a'); }
}
// toque no alto-falante da caixa de texto: liga ou desliga (não avança o texto)
function toqueNoSom(x, y) {
  if (!dlg || !S || !temVoz()) return false;
  const [a, b, w, h] = caixaSom(); if (x < a - 6 || x > a + w + 2 || y < b - 6 || y > b + h) return false;
  S.voz = S.voz ? 0 : 1; save(); sfx('ok');
  if (S.voz) falar(dlg.fala); else calar();
  return true;
}

// ---------- 2. letra grande ----------
function grande(c, texto, x, y, cor, sombra) { c.save(); c.translate(Math.round(x), Math.round(y)); c.scale(2, 2); Font.draw(c, texto, 0, 0, cor || '#303040', sombra); c.restore(); }
// caixa de baixo dos mapas e da estrada: menos palavras, bem maiores
function legendaGrande(c, titulo, extra) {
  const L = Font.wrap(titulo, 110).slice(0, 2);
  if (L.length < 2 && extra) L.push(...Font.wrap(extra, 110).slice(0, 1));
  L.forEach((t, i) => grande(c, t, 10, 119 + i * 20, i ? '#b0306a' : '#303040'));
}
function menuGrande(m) {
  const casa = !!m.live && m.boxW < W;
  m.grande = true; m.casa = casa; m.boxW = W;
  m.cols = m.items.every(i => Font.width(i.t) * 2 <= 95) ? 2 : 1;
  const max = (EX >= 70 ? 8 : 7) - (m.prompt && !casa ? 2 : 0);
  m.rows = Math.min(Math.ceil(m.items.length / m.cols), max);
  m.lh = casa ? 18 : 20;
  m.top = 160 - (m.rows * m.lh + 10);
}
function drawMenuGrande(c) {
  const m = menuUI, cw = (W - 22) / m.cols, total = Math.ceil(m.items.length / m.cols);
  box(c, 0, m.top, W, 160 - m.top);
  m.items.forEach((it, i) => {
    const col = i % m.cols, row = ((i / m.cols) | 0) - m.scroll, x = 16 + col * cw, y = m.top + 8 + row * m.lh;
    if (row < 0 || row >= m.rows) return;
    const cor = it.off ? '#b0b0c0' : '#303040';
    if (Font.width(it.t) * 2 <= cw - 10) grande(c, it.t, x, y, cor); else Font.draw(c, it.t, x, y + 4, cor);
    if (i === m.sel) for (let k = 0; k < 6; k++) R(c, x - 10 + k, y + 1 + k, 1, 13 - k * 2, '#b0306a');
  });
  const seta = (y, d) => { for (let k = 0; k < 5; k++) R(c, 228 - k, y + d * k, 1 + k * 2, 1, '#b0306a'); };
  if (m.scroll > 0) seta(m.top + 5, 1);
  if (m.scroll + m.rows < total) seta(155, -1);
  const prompt = m.live ? promptText() : m.prompt; if (!prompt) return;
  if (m.casa && EX < 70) {   // deitado: a frase fica à direita do convite
    const T1 = Font.wrap(prompt, 118), a = T1.length * 10 + 6, w = Math.max(...T1.map(t => Font.width(t))) + 14;
    box(c, 106, m.top - a - 1, w, a, { inner: '#f0b0c8' }); T1.forEach((t, i) => Font.draw(c, t, 113, m.top - a + 4 + i * 10, '#303040')); return;
  }
  const L = Font.wrap(prompt, m.casa ? 96 : 110).slice(0, m.casa ? 3 : 2), h = L.length * 20 + 6, y = m.casa ? 2 : m.top - h - 2;
  box(c, 3, y, Math.min(234, Math.max(...L.map(t => Font.width(t))) * 2 + 16), h, { inner: '#f0b0c8' });
  L.forEach((t, i) => grande(c, t, 11, y + 7 + i * 20));
}

// ---------- 3. telas de cartões grandes (menu enxuto e modo criança) ----------
let cartazes = null;
function desenharIcone(c, ic, cx, y, s) {
  if (typeof ic === 'function') { ic(c, cx, y, s); return; }
  const im = ICON[ic]; if (im) c.drawImage(im, Math.round(cx - im.width * s / 2), Math.round(y), im.width * s, im.height * s);
}
const icoFamilia = (c, cx, y) => [[-13, 4, '#5a3a22', '#4a86d0'], [13, 4, '#7a4a2a', '#e8407a'], [0, 12, '#3a2a1a', '#f2c230']].forEach(([dx, dy, cabelo, roupa]) => { disc(c, cx + dx, y + dy + 7, 7, 7, cabelo); disc(c, cx + dx, y + dy + 9, 5, 5, '#f0cdb0'); R(c, cx + dx - 3, y + dy + 8, 2, 2, '#202028'); R(c, cx + dx + 2, y + dy + 8, 2, 2, '#202028'); R(c, cx + dx - 6, y + dy + 15, 12, 8, roupa); });
const icoFoto = (c, cx, y) => { R(c, cx - 18, y + 8, 36, 24, '#383848'); R(c, cx - 8, y + 4, 16, 5, '#383848'); disc(c, cx, y + 20, 9, 9, '#c8d4f0'); disc(c, cx, y + 20, 5, 5, '#4a86d0'); R(c, cx + 10, y + 11, 5, 3, '#f8d95e'); };
const icoAjustes = (c, cx, y) => { [[0, -15], [0, 15], [-15, 0], [15, 0], [-11, -11], [11, -11], [-11, 11], [11, 11]].forEach(([a, b]) => R(c, cx + a - 3, y + 18 + b - 3, 7, 7, '#6a6a88')); disc(c, cx, y + 18, 13, 13, '#6a6a88'); disc(c, cx, y + 18, 5, 5, '#f8f8f4'); };
// cartões: [{ t, ic, r: [x, y, w, h], cor }]. Devolve o índice tocado, ou -1 (B)
async function escolherCartao(cartoes, desenharFundo, sel = 0) {
  const ui = cartazes = { sel: Math.min(sel, cartoes.length - 1), cartoes };
  overlay = c => {
    desenharFundo(c);
    ui.cartoes.forEach((k, i) => {
      const [x, y, w, h] = k.r, on = i === ui.sel;
      box(c, x, y, w, h, { fill: k.cor || '#fffaf0', inner: on ? '#e8407a' : '#c8d4f0', line: on ? '#8a1a48' : '#383848' });
      if (k.ic) desenharIcone(c, k.ic, x + w / 2, y + 3, k.s || 4);
      const duplo = Font.width(k.t) * 2 <= w - 6, ty = k.ic ? y + h - (duplo ? 18 : 12) : y + ((h - (duplo ? 14 : 8)) >> 1), tx = x + ((w - Font.width(k.t) * (duplo ? 2 : 1)) >> 1);
      if (duplo) grande(c, k.t, tx, ty); else Font.draw(c, k.t, tx, ty, '#303040');
    });
  };
  let res = -1;
  for (; ;) {
    tapHandler = (x, y) => { const i = ui.cartoes.findIndex(({ r }) => x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3]); if (i >= 0) { ui.sel = i; press('a'); } };
    const k = await nextPress();
    if (k === 'a') { sfx('ok'); falar(ui.cartoes[ui.sel].t); res = ui.sel; break; }
    if (k === 'b') { sfx('back'); break; }
    const passo = { left: -1, up: -1, right: 1, down: 1 }[k];
    if (passo) { ui.sel = (ui.sel + passo + ui.cartoes.length) % ui.cartoes.length; sfx('ok'); falar(ui.cartoes[ui.sel].t); }
  }
  overlay = tapHandler = cartazes = null;
  return res;
}
const fundoCartoes = titulo => c => { R(c, 0, -EX, W, EX + 160, '#4a3a86'); for (let i = 0; i < 26; i++) R(c, (i * 53) % W, -EX + (i * 37) % (EX + 150), 2, 2, i % 2 ? '#f8d95e' : '#f0b0c8'); grande(c, titulo, (W - Font.width(titulo) * 2) >> 1, 3, '#ffffff', '#241c4e'); };

const GRUPOS = [
  { t: 'Família', ic: icoFamilia, itens: () => [['Convite de hoje', abrirConvite], ['Quem é?', quemE], ['Álbum da família', albumDaFamilia], ['Nossa família', familiaScreen], ['Videochamada', videochamada], ['Datas especiais', datasMenu]] },
  { t: 'Brincar', ic: 'ball', itens: () => [['Quem é?', quemE], ['Missões', missoesMenu], ['Coleções', colecoesMenu], ['Lojinha ★', lojinha], [S.bicho ? S.bicho.nome : 'Bichinho', bichoMenu], ['Decorar o quarto', decorarQuarto]] },
  { t: 'Lembranças', ic: icoFoto, itens: () => [['Tirar foto', tirarFoto], ['Álbum', albumScreen], ['Livro da vida', livroDaVida], ['Metas', metasScreen], ['Status', statusScreen]] },
  { t: 'Ajustes', ic: icoAjustes, itens: () => [['Letra, som e jogos', ajustesMenu], ['Agenda', async () => fazerCompromisso(await agendaScreen())], ['Como jogar', tutorial], ['Backup', backupMenu]] }
];
async function maisMenu() {
  for (let g = 0; ;) {
    const R4 = [[5, 21, 113, 55], [122, 21, 113, 55], [5, 79, 113, 55], [122, 79, 113, 55]];
    A = { nopanel: true };
    const i = await escolherCartao(GRUPOS.map((x, k) => ({ t: x.t, ic: x.ic, r: R4[k], s: x.ic === 'ball' ? 4 : 1 })).concat([{ t: 'Modo criança', r: [5, 137, 150, 22], cor: '#ffe8a0' }, { t: 'Voltar', r: [159, 137, 76, 22] }]), fundoCartoes('O que vamos ver?'), g);
    A = {};
    if (i < 0 || i === 5) return;
    if (i === 4) { await entrarModoCrianca(); return; }
    g = i;
    for (let sel = 0; ;) {
      const op = GRUPOS[i].itens().concat([['Voltar']]);
      sel = await choose(op.map(x => x[0]), { cols: 2, rows: 4, start: sel, prompt: GRUPOS[i].t });
      if (sel < 0 || !op[sel][1]) break;
      const r = await op[sel][1](undefined); await flushAch(); await conferirDesejo(); if (r === 'restart') return 'restart'; if (r === 'restore') return;
    }
  }
}

// ---------- 4. modo criança: quatro botões enormes, sem menus ----------
let sairArmado = -1000;
async function entrarModoCrianca() {
  S.vozAntes = S.voz || 0; S.crianca = 1; S.voz = temVoz() ? 1 : 0; save();
  await say('Modo criança ligado! São só quatro botões: comer, banho, brincar e passear. Para sair, toque duas vezes em SAIR.');
}
function sairModoCrianca() { S.crianca = 0; S.voz = S.vozAntes || 0; delete S.vozAntes; calar(); save(); }
const icoBanho = (c, cx, y) => { R(c, cx - 18, y + 18, 36, 14, '#ffffff'); R(c, cx - 20, y + 16, 40, 4, '#c8d4f0'); R(c, cx - 14, y + 32, 4, 3, '#6a6a88'); R(c, cx + 10, y + 32, 4, 3, '#6a6a88'); [[-10, 12, 6], [1, 8, 7], [12, 13, 5]].forEach(([a, b, r]) => disc(c, cx + a, y + b, r, r, '#8fc6f2')); };
function botoesCrianca() {
  const noite = S.min >= 19 * 60;
  const L = [{ t: 'Comer', ic: 'apple', f: criancaComer, cor: '#ffe0d0' }, { t: 'Banho', ic: icoBanho, f: criancaBanho, cor: '#d8ecff' }, { t: 'Brincar', ic: 'ball', f: criancaBrincar, cor: '#fff0c0' }, { t: 'Passear', ic: carinhaCarro, f: criancaPassear, cor: '#d8f4d0' }];
  if (noite) L.push({ t: 'Dormir', ic: 'moon', f: () => dormirNoite(), cor: '#e0d8f8' });
  const w = Math.floor(234 / L.length);
  return L.map((k, i) => Object.assign(k, { r: [3 + i * w, 104, w - 2, 55], s: 4 }));
}
function carinhaCarro(c, cx, y) { R(c, cx - 11, y + 7, 22, 12, '#24243a'); R(c, cx - 9, y + 9, 8, 8, '#8fc6f2'); R(c, cx + 1, y + 9, 8, 8, '#8fc6f2'); R(c, cx - 21, y + 18, 42, 12, '#24243a'); R(c, cx - 19, y + 20, 38, 8, '#c6ccd6'); R(c, cx + 16, y + 21, 3, 3, '#f8d95e'); [-11, 11].forEach(d => { disc(c, cx + d, y + 31, 6, 6, '#24243a'); disc(c, cx + d, y + 31, 2, 2, '#c8c8d4'); }); }
async function criancaComer() { await comer(mesAtual() < 6 ? 'bottle' : pick(['comida', 'apple'])); }
async function criancaBanho() { await cuidar((S.poop && ageM() < 36) || molhada() ? 'fralda' : 'banho'); }
async function criancaBrincar() {
  const jogos = ['quem', 'bolhas', 'cosquinha', 'ritmo', 'esconde'];
  const j = sortear('crianca_brincar', jogos);
  if (j === 'quem') await quemE(3); else await jogarTipo(j);
}
async function criancaPassear() {
  const pode = destinosDeCarro(), c = sortear('crianca_passeio', CONVITES.filter(c => pode.includes(c[0]) && !longe(c[0]) && ID_DE[c[1]]));
  const [id, quem] = c;
  marcar('passeio'); await mapaViagem(id);
  await fadeTo(1); mode = 'place'; Object.assign(place, { bg: id, mood: null, anim: null, actors: [actor(ID_DE[quem], 74)], hideLili: false, pose: 'idle', lx: 160, hop: false }); await fadeTo(0);
  burst('heart', 5, 160, 60); sfx('heart');
  await say(falaDe(quem), { who: quem });
  add({ carinho: 14, diversao: 14, sono: -3 }); grant('carro'); S.visited = S.visited || {}; S.visited[id] = 1; marcar('v_' + id);
  await mapaViagem(id, true);
  await fadeTo(1); mode = 'home'; place.actors = []; await fadeTo(0);
}
async function turnoDaCrianca() {
  if (S.min >= 23 * 60) await dormirNoite(true);
  await checkGrowth(); await acordar(); await diaNovo(); await flushAch(); save();
  mode = 'home';
  const L = botoesCrianca(), sair = { t: S && T - sairArmado < 200 ? 'SAIR?' : 'SAIR', r: [196, EX >= 70 ? 2 : 40, 41, 18], cor: '#ffffff' };
  const i = await escolherCartao(L.concat([sair]), c => {
    box(c, 0, 101, W, 59);
    const falta = promptText(), tag = Font.wrap(falta, 176).slice(0, 2), y = EX >= 70 ? 2 : 62;
    box(c, 3, y, Math.max(...tag.map(t => Font.width(t))) + 14, tag.length * 11 + 7, { inner: '#f0b0c8' }); tag.forEach((t, k) => Font.draw(c, t, 10, y + 6 + k * 11, '#303040'));
  });
  if (i < 0 || i === L.length) {
    if (T - sairArmado < 200) { sairModoCrianca(); return; }
    sairArmado = T; falar('Toque de novo para sair.'); return;
  }
  await L[i].f(); await flushAch(); mode = 'home'; save();
}

// ---------- 5. "O que faço agora?" ----------
const caixaAjuda = () => [214, EX >= 70 ? 2 : 36, 23, 21];
function drawAjuda(c) {
  const [x, y, w, h] = caixaAjuda(), pisca = (T >> 5) & 1;
  box(c, x, y, w, h, { fill: pisca ? '#ffe070' : '#ffd040', inner: '#e89020' }); grande(c, '?', x + 7, y + 4, '#5a2a10');
}
const tocouNaAjuda = (x, y) => { const [a, b, w, h] = caixaAjuda(); return x >= a - 3 && x <= a + w + 3 && y >= b - 3 && y <= b + h + 3; };
function proximoPasso() {
  const n = S.needs;
  if (S.sick) return ['A Lilívia está dodói. Vamos cuidar disso com a Dra. Lelê?', () => passear()];
  if (S.poop && ageM() < 36) return ['A Lilívia fez cocô. Vamos trocar a fralda?', () => cuidar('fralda')];
  if (molhada()) return ['A Lilívia fez xixi. Vamos trocar a fralda?', () => cuidar('fralda')];
  if (comSede()) return ['A Lilívia está com sede. Vamos dar água?', () => comer('agua')];
  if (S.min >= 20 * 60) return ['Já é noite. Vamos dormir?', () => dormirNoite()];
  if (n.fome < 45) return ['A Lilívia está com fome. Vamos dar de comer?', () => comerMenu()];
  if (n.higiene < 45) return ['A Lilívia precisa de um banho. Vamos?', () => cuidar('banho')];
  if (n.sono < 35) return ['A Lilívia está com sono. Vamos fazer ela dormir?', () => dormir()];
  if (n.carinho < 45) return ['A Lilívia quer colo. Vamos?', () => cuidar('colo')];
  if (n.diversao < 45) return ['A Lilívia quer brincar. Vamos?', () => brincarMenu()];
  if ((vacinasPendentes().length || consultaPendente()) && postoAberto()) {   // vai direto à médica, não à lista do dia
    const oQue = vacinasPendentes().length ? (consultaPendente() ? 'vacina e consulta' : 'vacina') : 'consulta do mês';
    return ['Tem ' + oQue + ' esperando. Vamos na Dra. Lelê?', () => carPasseio('hospital')];
  }
  const v = conviteDeHoje();
  if (!v.feito && !desejoDeHoje().ok && S.min < 19 * 60) return ['Tem um convite hoje: ' + v.resumo.replace(/[.!]$/, '') + '. Vamos ver?', () => abrirConvite()];
  return ['Está tudo em ordem! Que tal um passeio?', () => passear()];
}
async function oQueFaco() {
  const [texto, ir] = proximoPasso();
  await say(texto);
  if (await choose(['Vamos!', 'Agora não'], { cols: 2, prompt: texto.length < 34 ? texto : 'Vamos lá?' }) === 0) await ir();
}

// ---------- 7. "Quem é?": reconhecer a família ----------
function conhecidos() { return Object.keys(QUEM).filter(w => w !== 'MAGAL' && ID_DE[w] && PEOPLE[ID_DE[w]] && !(idadeDoAmigo(w) !== null && idadeDoAmigo(w) < 0)); }
async function quemE(rodadas = 5) {
  const todos = conhecidos(), ja = [];
  let certos = 0, fim = false;
  A = { nopanel: true };
  for (let r = 0; r < rodadas && !fim; r++) {
    const who = pick(todos.filter(w => !ja.includes(w))); ja.push(who);
    const opcoes = [who];
    while (opcoes.length < 3) { const o = pick(todos); if (!opcoes.includes(o) && QUEM[o][0] === QUEM[who][0]) opcoes.push(o); }
    opcoes.sort(() => Math.random() - .5);
    let errou = false;
    for (; ;) {
      const fundo = c => {
        R(c, 0, -EX, W, EX + 160, '#fbe8d0'); R(c, 0, 92, W, 68, '#e0b888');
        disc(c, 120, 50, 46, 46, '#f6d4a8');
        retrato(c, ID_DE[who], 120, 93, 2.1, { wave: false, prop: null });
        grande(c, 'QUEM É?', 6, 9, '#a04a6a');
        const p = (r + 1) + '/' + rodadas; Font.draw(c, p, 234 - Font.width(p), 11, '#a04a6a');
      };
      const i = await escolherCartao(opcoes.map((w, k) => ({ t: QUEM[w][1], r: [20, 96 + k * 21, 200, 20], cor: errou && w !== who ? '#e8e0d8' : '#fffaf0' })), fundo);
      if (i < 0) { fim = true; break; }
      overlay = fundo;
      if (opcoes[i] === who) { if (!errou) certos++; sfx('good'); burst('heart', 5, 120, 50); await say('Isso! É ' + QUEM[who][0] + ' ' + QUEM[who][1] + '!'); overlay = null; break; }
      errou = true; sfx('miss'); await say('Quase! ' + (QUEM[who][0] === 'a' ? 'Essa' : 'Esse') + ' não é ' + QUEM[opcoes[i]][0] + ' ' + QUEM[opcoes[i]][1] + '. Tente de novo.'); overlay = null;
    }
  }
  A = {};
  if (fim) return;
  add({ diversao: 6 + certos * 3, carinho: 4 + certos * 2 });
  await say('Você acertou ' + certos + ' de ' + rodadas + '!' + (certos === rodadas ? ' Conhece a família toda!' : ''));
  if (certos >= rodadas - 1 && typeof rewardStars === 'function') rewardStars('quem', 1);
}
