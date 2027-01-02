'use strict';
// ===== Lilívia: um jogo de cuidar em pixel art (16 bits), só pra família =====
const W = 240, H = 160;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
let EX = 0;   // faixa extra no topo (celular em pé): a cena fica igual, só ganha mais céu/parede
function fitCanvas() {
  const tall = matchMedia('(orientation:portrait) and (pointer:coarse)').matches;
  // em tela baixa a faixa extra encolhe, para o jogo e os botões caberem sem rolar
  const pad = document.getElementById('pad'), tela = document.getElementById('screen');
  const sobra = tall ? innerHeight - pad.offsetHeight - 34 - (tela.offsetHeight - cv.offsetHeight) - 24 : 0;
  const ex = tall ? Math.max(0, Math.min(140, Math.floor(sobra * W / Math.max(1, cv.clientWidth)) - H)) : 0;
  if (ex === EX && cv.height === H + ex) return;
  EX = ex; cv.height = H + ex; cv.style.aspectRatio = W + '/' + (H + ex);
  ctx.imageSmoothingEnabled = false;
}
fitCanvas(); addEventListener('resize', fitCanvas);
const QS = new URLSearchParams(location.search);
const MONTH_MS = 86400000 / (parseFloat(QS.get('ritmo')) || 1);   // 1 dia de verdade = 1 mês de vida
const KEY = 'lilivia.v2', KEY_ANTIGA = 'lilivia.v1';   // chave nova: abas com a versão velha não gravam por cima
const ABA = Math.random().toString(36).slice(2);   // cada aba se identifica ao salvar
let meuSave = 0;
const VERSAO = 'v261';   // igual ao cache do sw.js; aparece na tela inicial
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const nextFrame = () => new Promise(r => requestAnimationFrame(r));
let T = 0;

// ---------- estado e save ----------
let S = null;
const defaults = () => ({
  v: 1, born: Date.now(), last: Date.now(),
  needs: { fome: 78, sono: 90, higiene: 85, diversao: 70, carinho: 75 },
  stars: 0, bow: 'verde', bows: ['verde'], nails: null, sweets: [], ach: {}, seenStage: 0, seenYear: 0, seenMonth: 0, sick: false, wakeDay: null, dormiu: null, comeu: null, vacina: null,
  music: true, sfx: true, cool: {}, age0: 0, t0: Date.now(), rate: 1, hair: 'pig', dress: 'verde', job: null, coins: 0, dia: 1, min: 420, feito: {}, vac: {}, consulta: null, ultMamada: null, beliscou: null, lessons: {}, read: {}, fast: 0, contrast: 0, visited: {}, poop: false, fish: {}, presentes: [],
  sac: {}, vez: {}, amigo: {}, amigoDia: {}, gosto: {}, desejo: null, surpresa: null,
  itens: {}, usa: {}, festas: {}, niver: {}, lojaAberta: 0, bkp: 0, bkpDepois: 0, secou: null, diaVisto: '',
  jeito: {}, jeitoVisto: null, ano: { n: {}, l: {}, g: {}, m0: 0 }, livro: {}, missao: null, missoes: {}, missaoDia: 0,
  fases: {}, col: { fig: {}, receita: {}, concha: {}, ok: {} }, rua: { dia: 0, hoje: {}, vistos: {}, fig: null },
  bicho: null, bichoVisto: 0, deco: {}, decoDia: 0
});
const COPIA = 'lilivia.copia';   // cópia da última noite, para o caso de o save principal se estragar
function arrumarSave(cru) {   // completa o que falta e conserta números inválidos
  const o = Object.assign(defaults(), cru), d = defaults();
  o.needs = Object.assign(d.needs, cru.needs);
  for (const k in o.needs) if (!Number.isFinite(o.needs[k])) o.needs[k] = 60;
  for (const k of ['min', 'dia', 'age0', 'stars', 'coins']) if (!Number.isFinite(o[k])) o[k] = d[k];
  for (const k of ['feito', 'vac', 'ach', 'cool', 'lessons', 'read', 'visited', 'fish', 'sac', 'vez', 'amigo', 'amigoDia', 'gosto', 'itens', 'usa', 'festas', 'niver', 'jeito', 'livro', 'missoes', 'fases', 'deco']) if (!o[k] || typeof o[k] !== 'object') o[k] = {};
  if (!Array.isArray(o.presentes)) o.presentes = [];
  if (o.bicho && !(ESPECIES[o.bicho.esp] && PELOS[o.bicho.pelo])) o.bicho = null;
  o.col = Object.assign(d.col, o.col); o.rua = Object.assign(d.rua, o.rua);
  for (const q of [o.amigo, o.amigoDia, o.gosto, o.col.fig]) if (q && q.ISABELA !== undefined) { q.ISABELLA = q.ISABELA; delete q.ISABELA; }   // o nome dela é com dois L
  if (!o.ano || !o.ano.n) o.ano = { n: {}, l: {}, g: {}, m0: Math.floor(o.age0 || 0) };
  if (!cru.t0) { o.t0 = o.born; o.age0 = 0; }
  if (cru.dia === undefined) { o.age0 = Math.floor((o.age0 || 0) + (Date.now() - (o.t0 || o.born)) / MONTH_MS * (o.rate || 1)); o.min = 480; o.wakeDay = 'd1'; o.migrar = true; }
  return o;
}
function load() {
  for (const k of [KEY, KEY_ANTIGA, COPIA]) try {
    const cru = JSON.parse(localStorage.getItem(k));
    if (!cru || !cru.needs) continue;
    const o = arrumarSave(cru); meuSave = o.last || 0; return o;
  } catch (e) { }
  return null;
}
function guardarCopia() { try { localStorage.setItem(COPIA, JSON.stringify(S)); } catch (e) { } }
// outra aba salvou depois de mim? então esta está atrasada e não pode gravar por cima
function abaAtrasada() { try { const d = JSON.parse(localStorage.getItem(KEY)); return !!d && d.aba !== ABA && d.last > meuSave; } catch (e) { return false; } }
function save() { if (!S || abaAtrasada()) return; try { S.aba = ABA; S.last = Date.now(); const j = JSON.stringify(S); salvarCofre(j); localStorage.setItem(KEY, j); meuSave = S.last; } catch (e) { } }
const ageM = () => S.age0 || 0;   // idade em meses; cada noite de sono é uma semana
function setAgeM(m) { S.age0 = m; delete S.dias; }
const stageOf = m => m < 6 ? 0 : m < 12 ? 1 : m < 24 ? 2 : m < 48 ? 3 : m < 84 ? 4 : m < 156 ? 5 : m < 216 ? 6 : 7;
const curStage = () => stageOf(ageM());
const bebeDeColo = () => ageM() < 12;   // antes dos primeiros passinhos
const STAGES = ['Bebê', 'Engatinhando', 'Primeiros passinhos', 'Lilívia de hoje', 'Menina grande', 'Mocinha', 'Adolescente', 'Adulta'];
const STAGE_AT = [0, 6, 12, 24, 48, 84, 156, 216];
function ageLong() {
  const m = Math.floor(ageM()), y = Math.floor(m / 12), mo = m % 12;
  if (!y) return mo === 1 ? '1 mês' : mo + ' meses';
  return y + (y === 1 ? ' ano' : ' anos') + (mo ? ' e ' + mo + (mo === 1 ? ' mês' : ' meses') : '');
}
// na ficha, o primeiro ano conta também as semanas
function idadeComSemanas() {
  const m = Math.floor(ageM()), s = m < 12 ? Math.floor((diasDela() - diasDe(m)) / 7) : 0, sem = s ? s + (s === 1 ? ' semana' : ' semanas') : '';
  return !sem ? ageLong() : m ? ageLong() + ' e ' + sem : sem;
}
function ageShort() { const m = Math.floor(ageM()), y = Math.floor(m / 12), mo = m % 12; return y ? y + 'a ' + mo + 'm' : mo + 'm'; }
const horaDoJogo = () => typeof horaAgora === 'function' ? horaAgora() : 8;   // rotina.js pode não ter carregado ainda
const isNight = () => { const h = horaDoJogo(); return h >= 19 || h < 6; };
const isDusk = () => { const h = horaDoJogo(); return (h >= 17 && h < 19) || (h >= 6 && h < 7); };

// ---------- necessidades ----------
const RATE = { fome: 0.2, sono: 0.07, higiene: 0.07, diversao: 0.11, carinho: 0.09 };  // por minuto do dia dela
function decay(min, floor) {
  for (const k in RATE) {
    let r = RATE[k]; if (k === 'sono' && isNight()) r *= 1.6; if (k === 'higiene' && S.poop) r *= 2.5;
    // comeu há menos de 3 horas: a fome não chega a pedir de novo
    const cheia = k === 'fome' && S.mamou && (S.dia || 1) * 1440 + S.min - S.mamou < 180 && S.needs[k] >= 36;
    S.needs[k] = Math.max(cheia ? 36 : floor, S.needs[k] - r * min);
  }
}
function maybePoop(min) {
  if (!S || S.poop || sleeping || ageM() >= 36 || S.cocoDia === S.dia) return;   // cocô: no máximo um por dia
  if ((S.dia || 1) * 1440 + S.min - (S.trocou || 0) < 480) return;   // trocou há pouco: 8 horas de folga
  if (Math.random() < Math.min(0.5, min / 240)) { S.poop = true; S.cocoDia = S.dia; sfx('miss'); if (menuUI && menuUI.prompt !== undefined && mode === 'home') menuUI.prompt = promptText(); }
}
let beliscando = false;
const add = d => { if (!beliscando && typeof marcarRefeicao === 'function') marcarRefeicao(d); if (d.fome > 0 && S) S.mamou = (S.dia || 1) * 1440 + S.min; for (const k in d) S.needs[k] = clamp(S.needs[k] + d[k], 0, 100); };
let sleeping = false;
function mood() {
  if (sleeping) return 'sleepy';
  if (S.sick) return 'sad';
  if (S.poop && ageM() < 36) return 'cry';
  const v = Object.values(S.needs), min = Math.min(...v), avg = v.reduce((a, b) => a + b, 0) / 5;
  if (min < 12) return 'cry';
  if (min < 28) return 'sad';
  if (S.needs.sono < 20) return 'sleepy';
  return avg >= 68 ? 'happy' : 'ok';
}
function worst() {
  let k = null, m = 35;
  for (const n in S.needs) if (S.needs[n] < m) { m = S.needs[n]; k = n; }
  return k;
}

// ---------- álbum de marcos ----------
const ACH = [
  ['banho', 'Primeiro banho de espuma'], ['mamadeira', 'Mamadeira gostosa'], ['fruta', 'Primeira frutinha'],
  ['doce', 'Primeiro docinho'], ['acai', 'Açaí da Tia Nany'], ['livro', 'Hora da leitura'],
  ['danca', 'Dancinha com música'], ['teletubbies', 'Brincou de Teletubbies'], ['mickey', 'Minnie e Mickey'],
  ['lacinho', 'Lacinho novo'], ['unhas', 'Unhas pintadinhas'], ['bolo', 'Ajudou a Voinha no bolo'],
  ['bisa', 'Colinho da Bisa'], ['titia', 'Docinhos da Titia Thamirez'], ['madrinha', 'Presente da Madrinha Naná'],
  ['tia_te', 'Livrinho com a Tia Tê'], ['natacao', 'Primeira braçada'], ['amigos', 'Brincou com Benício e Pérola'],
  ['passeio', 'Primeiro passeio na cidade'], ['aniv1', 'Primeiro aninho'], ['aniv2', 'Dois aninhos!'],
  ['aniv3', 'Três aninhos'], ['aniv4', 'Quatro aninhos'], ['aniv5', 'Cinco aninhos'], ['aniv6', 'Seis aninhos'], ['aniv7', 'Sete aninhos']
];
[['zesoldado', 'Bar do Zé Soldado'], ['magal', 'Amiga do Magal'], ['miguel', 'Coxinha do Miguel'], ['lele', 'Médica com a Lelê'], ['injecao', 'Corajosa na injeção'], ['primas', 'Brincou com Aninha e Malu'], ['wandinho', 'Cavalinho do Wandinho'], ['bruno', 'Voo do Tio Bruno'], ['maciel', 'Corrida de colher'], ['fabio', 'Vozes do Tio Fábio'], ['edson', 'Risadas do Tio Edson'], ['primos', 'Força do Guilherme'], ['distrib', 'Torre de caixas'], ['panelas', 'Batuqueira'], ['pulo', 'Pulou na sala da Bisa'], ['reza', 'Aprendeu a rezar'], ['terco', 'Rezou o terço'], ['biso', 'Beijinho no Biso'], ['cozinha', 'Cozinheirinha'], ['musica', 'Aula de música'], ['ingles', 'Aula de inglês'], ['leitora10', '10 histórias lidas'], ['leitora50', '50 histórias lidas'], ['leitora100', 'As 100 histórias!'], ['carro', 'Passeio de carro'], ['fralda', 'Trocou a fralda'], ['violao', 'Violão do Papaleco'], ['tucunare', 'Pescou um tucunaré'], ['antonela', 'Primeiro beijinho na Antonela'], ['pesca', 'Pescaria com o Wandinho'], ['papaleco', 'Papaleco'], ['mamaleca', 'Mamaleca'], ['profissao', 'Escolheu uma profissão'], ['trabalho', 'Primeiro dia de trabalho'], ['salario', 'Primeiro salário']].forEach(a => ACH.push(a));
for (let y = 8; y <= 18; y++) ACH.push(['aniv' + y, y + ' anos']);
const pendingAch = [];
function grant(id) { if (S.ach[id]) return; S.ach[id] = +hojeDela(); pendingAch.push(id); }
async function flushAch() {
  while (pendingAch.length) {
    const id = pendingAch.shift(), a = ACH.find(x => x[0] === id);
    if (!a) continue;
    sfx('good');
    await say('Novo marco no Álbum:\n★ ' + a[1] + ' ★');
  }
}

// ---------- som ----------
let AC = null, melodyOn = false;
function initAudio() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); startMusic(); } catch (e) { }
}
function tone(f, d, type = 'square', vol = 0.05, when = 0) {
  if (!AC || !S || !S.sfx) return;
  try {
    const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + when;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + d + 0.02);
  } catch (e) { }
}
function sfx(n) {
  const seq = {
    ok: [[880, .05]], back: [[440, .06]], good: [[784, .08], [988, .08], [1319, .14]], miss: [[200, .16, 'sawtooth']],
    heart: [[1175, .05, 'triangle'], [1568, .08, 'triangle']], eat: [[330, .05], [392, .05], [330, .05]],
    splash: [[500, .05, 'sawtooth'], [420, .05, 'sawtooth'], [560, .05, 'sawtooth']],
    grow: [[523, .12], [659, .12], [784, .12], [1047, .3]], step: [[150, .03, 'triangle']]
  }[n];
  if (!seq) return;
  let w = 0; seq.forEach(([f, d, ty]) => { tone(f, d, ty || 'square', 0.05, w); w += d; });
}
// a música do jogo: alegre e saltitante, em dó maior, com um baixinho por baixo (composta para o jogo)
const NOTA = { c: 523.3, d: 587.3, e: 659.3, f: 698.5, g: 784, a: 880, b: 987.8, C: 1046.5 };
const MEL = ('e g C . g e g . a a g e d . . . ' + 'f a C a g e c . d e f d c . . . ' + 'g g e g C . b a a f a C b . g . ' + 'e f g e a g f d c e g e C . . .').split(' ').map(n => NOTA[n] || 0);
const BAIXO = [130.8, 130.8, 174.6, 196, 174.6, 130.8, 196, 130.8, 130.8, 130.8, 174.6, 196, 130.8, 174.6, 196, 130.8];   // um acorde a cada 4 passos
let melI = 0;
function nota(f, dur, tipo, vol, quando = 0) {
  const o = AC.createOscillator(), g = AC.createGain(), t0 = AC.currentTime + quando;
  o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}
function startMusic() {
  if (melodyOn) return; melodyOn = true;
  let pausa = 0;
  setInterval(() => {
    if (!AC || !S || !S.music || document.hidden || tocando) return;
    if (sleeping && (pausa ^= 1)) return;   // dormindo, vira caixinha de música: devagar, suave e sem baixo
    const i = melI++ % MEL.length, f = MEL[i];
    if (f) { if (sleeping) nota(f / 2, 0.6, 'sine', 0.03); else { nota(f, 0.24, 'triangle', 0.032); nota(f * 2, 0.09, 'sine', 0.008); } }
    if (!sleeping && i % 2 === 0) { const raiz = BAIXO[Math.floor(i / 4) % BAIXO.length]; nota(i % 4 ? raiz * 1.5 : raiz, 0.2, 'sine', 0.035); }
  }, 240);
}

// ---------- entrada (teclado, toque, canvas) ----------
const held = { up: 0, down: 0, left: 0, right: 0 };
const waiters = [];
let tapHandler = null;
function press(k) {
  initAudio();
  if (k === 'b' && mode === 'town' && !town.busy && !dlg && !menuUI) { askHome(); return; }
  waiters.splice(0).forEach(f => f(k));
}
const nextPress = () => new Promise(r => waiters.push(r));
// true se apertou dentro do prazo; false se o tempo acabou (sem deixar espera pendente)
const pressWithin = ms => new Promise(res => { const w = () => { clearTimeout(t); res(true); }; const t = setTimeout(() => { const i = waiters.indexOf(w); if (i >= 0) waiters.splice(i, 1); res(false); }, ms); waiters.push(w); });
const KMAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', KeyZ: 'a', Enter: 'a', Space: 'a', KeyX: 'b', Escape: 'b', Backspace: 'b' };
addEventListener('keydown', e => { const k = KMAP[e.code]; if (!k) return; e.preventDefault(); if (held[k] !== undefined) held[k] = 1; if (!e.repeat || held[k] !== undefined) press(k); });
addEventListener('keyup', e => { const k = KMAP[e.code]; if (k && held[k] !== undefined) held[k] = 0; });
document.querySelectorAll('.ab [data-k]').forEach(b => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('on'); if (held[k] !== undefined) held[k] = 1; press(k); });
  const up = () => { b.classList.remove('on'); if (held[k] !== undefined) held[k] = 0; };
  b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
});
// o direcional é uma peça só: vale a direção do dedo em relação ao centro, uma de cada vez, e dá para deslizar
(() => {
  const dp = document.querySelector('.dpad'); let tecla = null, dedo = null;
  const solta = () => { if (!tecla) return; held[tecla] = 0; dp.querySelector('[data-k=' + tecla + ']').classList.remove('on'); tecla = null; };
  const aponta = e => {
    const r = dp.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    if (Math.hypot(x, y) < r.width * .08) return;
    // quem já vai para um lado só muda de eixo se o dedo for bem para o outro
    const deitada = tecla === 'left' || tecla === 'right', peso = tecla ? 1.6 : 1;
    const h = !tecla ? Math.abs(x) >= Math.abs(y) : deitada ? Math.abs(y) < Math.abs(x) * peso : Math.abs(x) > Math.abs(y) * peso;
    const k = h ? (x > 0 ? 'right' : 'left') : (y > 0 ? 'down' : 'up');
    if (k === tecla) return;
    solta(); tecla = k; held[k] = 1; dp.querySelector('[data-k=' + k + ']').classList.add('on'); press(k);
  };
  dp.addEventListener('pointerdown', e => { e.preventDefault(); dedo = e.pointerId; try { dp.setPointerCapture(dedo); } catch (x) { } aponta(e); });
  dp.addEventListener('pointermove', e => { if (e.pointerId === dedo) aponta(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => dp.addEventListener(n, e => { if (e.pointerId === dedo) { dedo = null; solta(); } }));
})();
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); initAudio();
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * (H + EX) / r.height - EX;
  if (toqueNoSom(x, y)) return;
  if (typeof gestoNoMapa === 'function' && gestoNoMapa(e)) return;
  if (tapHandler) tapHandler(x, y); else press('a');
});
// Ao sair e voltar, o celular pode apagar as imagens prontas (letras, ícones, cidade): refaz tudo
function refazerImagens() { Font.reset(); REPINTAR.forEach(f => f()); if (typeof esquecerCidade === 'function') esquecerCidade(); }
// ao voltar para uma aba antiga, recarrega com o progresso mais novo
function retomar() { if (S && abaAtrasada()) { location.reload(); return; } refazerImagens(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); if (S && !abaAtrasada()) salvarCofre(JSON.stringify(S), true); } else retomar(); });
addEventListener('pageshow', retomar);
addEventListener('focus', retomar);
setInterval(() => {   // garantia: se um ícone ficou em branco sem aviso, refaz
  if (!document.hidden && !ICON.apple.getContext('2d').getImageData(0, 0, ICON.apple.width, ICON.apple.height).data.some(v => v)) refazerImagens();
}, 1500);
setInterval(() => { if (!document.hidden) save(); }, 8000);

// ---------- diálogo e menus ----------
let dlg = null, menuUI = null, overlay = null, mode = 'title', fadeA = 0;
// o que se fala na chegada espera o lugar pôr as pessoas na cena: sai junto com a primeira fala ou menu de lá
function depoisDasPessoas(fala) { const antes = place.falaChegada; place.falaChegada = async () => { if (antes) await antes(); await fala(); }; }
async function contarChegada() { const f = place.falaChegada; if (f) { place.falaChegada = null; await f(); } }
const SEGUIR = {};   // saiu direto para a próxima parada da missão
async function chegada(id, dirigiu) {
  const falas = async () => { if (dirigiu) await say(CAR_CHEGADA[id] || 'Chegamos!', { who: 'MAMALECA' }); await chegouComChuva(id); };
  // sempre depois que o lugar põe as pessoas na cena, também na missão
  place.falaChegada = async () => { await falas(); await chegadaVida(id); };
}
// antes dos 2 anos ela não diz nada: o balão dela tem só os sons que faz
const SONS_DELA = ['Agu!', 'Gugu!', 'Ba-ba-bá!', 'Da-da!', 'Guiii!', 'Hihihi!', 'Ááá!', 'Bu-bu!', 'Brrrr!', 'Aaaguu!', 'Eeeh!', 'Hummm...'];
const somDela = t => /bu[aá]{2,}|\bai[!,]/i.test(t) ? 'Buááá!' : pick(SONS_DELA) + ' ' + pick(SONS_DELA);
async function say(text, o = {}) {
  if (place.falaChegada && mode === 'place') await contarChegada();
  if (S && typeof variar === 'function') text = variar(text);
  if (typeof porIdade === 'function' && S) text = porIdade(text);
  if (o.who === 'LILÍVIA' && S && ageM() < 24) text = somDela(text);
  let tecla = null;
  const big = !!(S && S.letra), lines = Font.wrap(text, big ? 108 : 216), pages = [], fala = nomeDeQuem(o.who) + text;
  falar(fala);
  for (let i = 0; i < lines.length; i += 3) pages.push(lines.slice(i, i + 3));
  for (const pg of pages) {
    dlg = { lines: pg, n: 0, total: pg.join('\n').length, who: o.who, fala, big };
    for (; ;) { tecla = await nextPress(); if (!dlg) { calar(); return tecla; } if (dlg.n < dlg.total) { dlg.n = dlg.total; continue; } break; }
  }
  dlg = null; calar();
  return tecla;
}
async function choose(items, o = {}) {
  if (place.falaChegada && mode === 'place') await contarChegada();
  if (falaPendente && mode === 'place') { const nova = proximaFalaDoLugar(falaPendente); falaPendente = null; if (nova) for (const f of nova) await say(f.txt, { who: f.who }); }
  const boxW = o.boxW || 240, lista = items.map(i => typeof i === 'string' ? { t: i } : i);
  let cols = o.cols || 2;
  // nome que não cabe na coluna: passa para uma coluna só, para nunca sobrepor
  if (boxW >= W && lista.some(i => Font.width(i.t) > (boxW - 22) / cols - 10)) cols = 1;
  const rows = o.rows || 3, top = 160 - (rows * 12 + 12);
  const m = { items: lista, cols, rows, top, boxW, sel: Math.min(o.start || 0, items.length - 1), prompt: o.prompt, live: o.live, scroll: 0 };
  if (S && S.letra) menuGrande(m);
  m.scroll = Math.max(0, ((m.sel / m.cols) | 0) - m.rows + 1);
  menuUI = m;
  if (o.prompt && (!o.live || o.prompt !== choose.dito)) { falar(o.prompt); if (o.live) choose.dito = o.prompt; }
  const lh = m.lh || 12, alto = m.grande ? 5 : 8, cw = (m.boxW - 22) / m.cols, bx = W - m.boxW;
  const hit = (x, y) => {
    for (let i = 0; i < m.items.length; i++) {
      const col = i % m.cols, row = ((i / m.cols) | 0) - m.scroll, ix = bx + 8 + col * cw, iy = m.top + alto + row * lh;
      if (row < 0 || row >= m.rows) continue;
      if (x >= ix && x < ix + cw && y >= iy && y < iy + lh) return i;
    }
    return -1;
  };
  tapHandler = (x, y) => { if (m.grande && Math.ceil(m.items.length / m.cols) > m.rows && x > 214 && y >= m.top && (y < m.top + 16 || y > 144)) { press(y > 144 ? 'down' : 'up'); return; } const i = hit(x, y); if (i >= 0) { m.sel = i; press('a'); } else if (o.tap) { const r = o.tap(x, y); if (typeof r === 'number') { m.sel = r; press('a'); } } };
  let res = -1;
  for (; ;) {
    const k = await nextPress(), n = m.items.length;
    if (k === 'a') { if (m.items[m.sel].off) { sfx('miss'); continue; } sfx('ok'); res = m.sel; break; }
    if (k === 'b' && o.cancel !== false) { sfx('back'); res = -1; break; }
    if (k === 'agenda') { sfx('ok'); res = -2; break; }
    if (k === 'convite') { sfx('ok'); res = -3; break; }
    if (k === 'ajuda') { sfx('ok'); res = -4; break; }
    if (k === 'salvar') { sfx('ok'); res = -5; break; }
    let s = m.sel;
    const C = m.cols;
    if (k === 'up') s = s - C >= 0 ? s - C : s;
    if (k === 'down') s = s + C < n ? s + C : s;
    if (k === 'left' && s % C > 0) s--;
    if (k === 'right' && s % C < C - 1 && s + 1 < n) s++;
    if (s !== m.sel) { m.sel = s; sfx('ok'); falar(m.items[s].t); const rr = (s / C) | 0; if (rr < m.scroll) m.scroll = rr; if (rr > m.scroll + m.rows - 1) m.scroll = rr - m.rows + 1; }
  }
  menuUI = null; tapHandler = null;
  return res;
}
let fadeVez = 0;   // se outra transição começa no meio, só a mais nova continua: duas juntas travavam a tela
async function fadeTo(v) {
  const vez = ++fadeVez;
  while (Math.abs(fadeA - v) > 0.001) { fadeA += Math.sign(v - fadeA) * Math.min(0.09, Math.abs(v - fadeA)); await nextFrame(); if (vez !== fadeVez) return; }
  fadeA = v;
}

// ---------- animações e partículas ----------
let A = {};
const fx = [];
function burst(ic, n, x, y) { for (let i = 0; i < n; i++) fx.push({ x: x + (Math.random() * 24 - 12), y: y + (Math.random() * 8), vy: -0.5 - Math.random() * 0.5, vx: (Math.random() - .5) * .4, life: 50 + Math.random() * 20, ic }); }
async function anim(a, ms) { A = a; await wait(ms); A = {}; }

// ---------- desenho do quarto e da Lilívia ----------
let liliRect = { x: 120, y: 50, w: 60, h: 56 };
function drawMouse(c, x, y, minnie, t) {
  const b = (Math.sin(t / 8) > 0) ? -1 : 0; y += b;
  disc(c, x - 5, y - 11, 3, 3, '#202028'); disc(c, x + 5, y - 11, 3, 3, '#202028');
  disc(c, x, y - 6, 6, 6, '#202028'); disc(c, x, y - 4, 5, 4, '#f4d4b0');
  R(c, x - 3, y - 6, 2, 2, '#202028'); R(c, x + 1, y - 6, 2, 2, '#202028'); R(c, x - 1, y - 3, 3, 2, '#202028');
  if (minnie) { R(c, x - 3, y - 14, 3, 3, '#e6484e'); R(c, x + 1, y - 14, 3, 3, '#e6484e'); R(c, x, y - 13, 1, 1, '#b02a32'); R(c, x - 6, y + 1, 12, 8, '#e6484e'); [-4, 0, 3].forEach(d => R(c, x + d, y + 3, 1, 1, '#fff')); }
  else { R(c, x - 5, y + 1, 10, 8, '#e6484e'); R(c, x - 5, y + 9, 4, 2, '#f2c230'); R(c, x + 1, y + 9, 4, 2, '#f2c230'); }
  R(c, x - 5, y + 9, 4, 2, minnie ? '#f2c230' : '#f2c230');
}
function drawTele(c, x, y, i, t) {
  const col = ['#8a52d8', '#3aa860', '#f2c230', '#e6484e'][i], b = (Math.sin(t / 7 + i) > 0.3) ? -2 : 0; y += b;
  R(c, x - 5, y - 4, 10, 12, col); R(c, x - 6, y, 12, 6, col);
  disc(c, x, y - 9, 5, 5, col); R(c, x - 3, y - 11, 6, 6, '#f2c4a0'); R(c, x - 2, y - 9, 1, 2, '#202028'); R(c, x + 1, y - 9, 1, 2, '#202028');
  R(c, x - 3, y + 1, 6, 4, '#fff8e8');
  if (i === 0) { R(c, x, y - 17, 1, 6, '#202028'); R(c, x - 1, y - 19, 3, 3, '#202028'); }
  if (i === 1) { R(c, x, y - 18, 1, 8, '#202028'); }
  if (i === 2) { R(c, x - 1, y - 17, 3, 2, '#202028'); R(c, x + 1, y - 19, 2, 2, '#202028'); }
  if (i === 3) { disc(c, x, y - 17, 2, 2, '#202028'); R(c, x, y - 15, 1, 4, '#202028'); }
  R(c, x - 5, y + 8, 4, 2, col); R(c, x + 1, y + 8, 4, 2, col);
}
function drawBanheiro(c) {
  const y0 = -EX - 4; R(c, 0, y0, 240, 92 - y0, '#cdeaf0');
  for (let y = 92 - 14, l = 0; y > y0 - 14; y -= 14, l++) { R(c, 0, y, 240, 1, '#aad4de'); for (let x = 0; x < 240; x += 18) R(c, x, y, 1, 14, '#aad4de'); }
  R(c, 0, 62, 240, 4, '#6ab8c8'); R(c, 0, 92, 240, 20, '#e8e0d0'); for (let x = 0; x < 240; x += 24) { R(c, x, 92, 12, 10, '#d8cebb'); R(c, x + 12, 102, 12, 10, '#d8cebb'); }
  R(c, 14, 12, 36, 40, '#8a94a8'); R(c, 16, 14, 32, 36, '#e8f8ff'); R(c, 20, 18, 4, 14, '#ffffff'); R(c, 26, 18, 2, 8, '#ffffff');   // espelho
  R(c, 10, 66, 44, 8, '#ffffff'); R(c, 14, 74, 36, 6, '#dce4ee'); R(c, 27, 80, 10, 22, '#dce4ee'); R(c, 30, 58, 4, 8, '#8a94a8'); R(c, 30, 58, 10, 3, '#8a94a8');   // pia
  R(c, 190, 30, 40, 3, '#8a94a8'); R(c, 196, 33, 14, 30, '#f48ab4'); R(c, 196, 55, 14, 3, '#ffffff'); R(c, 213, 33, 14, 24, '#f8d860'); R(c, 213, 49, 14, 3, '#ffffff');   // toalhas
  R(c, 74, 0, 3, 34, '#8a94a8'); R(c, 74, 0, 24, 3, '#8a94a8'); R(c, 92, 3, 12, 6, '#8a94a8'); if (A.tub) for (let i = 0; i < 9; i++) R(c, 92 + (i % 4) * 3, 10 + ((T * 1.6 + i * 9) % 30), 1, 4, '#5ab0e8');   // chuveiro
  const px = 196, py = 100; disc(c, px, py, 8, 5, '#f8d030'); disc(c, px - 4, py - 6, 4, 4, '#f8d030'); R(c, px - 10, py - 6, 4, 2, '#f08030'); R(c, px - 5, py - 7, 1, 1, '#24243a');   // patinho
}
function drawHome(c) {
  const stage = curStage(), banheiro = !!A.tub && !sleeping;
  if (banheiro) drawBanheiro(c); else { drawRoom(c, { stage, night: isNight(), dusk: isDusk(), t: T }); drawDecor(c, enfeiteDaEpoca()); drawEnfeites(c); }
  const tem = S.presentes || [];
  // os brinquedos ficam em prateleiras na parede, ao lado do quadro de barrinhas
  // com o berço na frente (bebê), a prateleira vai para a parede da esquerda; em tela baixa, onde o quadro cobre essa parede, fica mais embaixo
  const esq = stage === 0 ? 105 : 0, alto = stage === 0 && EX < 70 ? 74 : 46;
  if (!banheiro) tem.slice(-10).forEach((id, i) => { const x = 119 - esq + (i % 5) * 16, y = alto + (i / 5 | 0) * 15; if (i % 5 === 0) { R(c, 109 - esq, y, 79, 2, '#b07848'); R(c, 109 - esq, y + 2, 79, 1, '#8a5a34'); [113, 182].forEach(a => R(c, a - esq, y + 3, 2, 3, '#8a5a34')); } drawPresente(c, id, x, y); });
  if (!banheiro) drawBichoCasa(c);
  if (sleeping) {
    c.save(); c.translate(150, 108); c.scale(2, 2); drawSleeper(c, 0, 0, { stage, bow: S.bow }); c.restore(); liliRect = { x: 90, y: 50, w: 120, h: 56 };
    R(c, 0, 0, 240, 112, 'rgba(10,12,50,0.38)');
  } else {
    const m = mood(), SC = 2;
    const o = { stage, mood: mao ? 'happy' : m, t: T, bow: S.bow, nails: S.nails, hair: S.hair, pose: A.pose, eating: A.eating, hop: 0, crawl: false, tapete: !banheiro, swim: banheiro ? 'banho' : undefined };
    if (m === 'happy' && T % 300 < 26) o.hop = -Math.round(Math.abs(Math.sin(T / 4)) * 3);
    if (A.hop) o.hop = -Math.round(Math.abs(Math.sin(T / 5)) * 4);
    let cx = 150, fy = 106, r;
    if (stage === 0) cx = 166;
    if (stage === 1) { cx = 150 + Math.round(Math.sin(T / 110) * 30); o.crawl = !A.pose; }
    if (stage >= 2) o.step = (A.pose === 'dance' && ((T >> 3) & 1)) ? 1 : 0;
    if (banheiro) cx = 120;
    if (stage === 0 && !banheiro) cribPart(c, cx, fy, false); else disc(c, cx, fy + 1, stage === 1 ? 34 : 24, 4, 'rgba(0,0,0,.14)');
    c.save(); c.translate(cx, fy); c.scale(SC, SC);
    if (stage === 0) r = drawBaby(c, 0, 0, o); else if (stage === 1) r = drawCrawler(c, 0, 0, o); else r = drawGirl(c, 0, 0, o);
    c.restore();
    if (stage === 0 && tem.length && !banheiro) drawPresente(c, tem[tem.length - 1], cx + 28, fy - 10);   // o último presente vai para o berço
    if (stage === 0 && !banheiro) cribPart(c, cx, fy, true);
    const hh = r.h * SC;
    liliRect = { x: cx - 40, y: fy - hh, w: 80, h: hh };
    const mxp = cx + r.mx * SC, myp = fy + r.my * SC; bocaLili.x = mxp; bocaLili.y = myp;
    // adereços
    if (A.prop && ICON[A.prop] && A.eating) big(c, A.prop, mxp + 12, myp - 12 - (((T >> 4) & 1) ? 2 : 0), 3);
    const chest = fy - SC * (stage <= 1 ? 8 : DIMS[stage].leg + 2 + Math.floor(DIMS[stage].torso * 0.5));
    if (A.prop === 'book') { R(c, cx - 22, chest - 12, 44, 26, '#4a86d0'); R(c, cx - 20, chest - 10, 20, 22, '#fff8e8'); R(c, cx + 1, chest - 10, 20, 22, '#fff8e8'); R(c, cx - 1, chest - 10, 2, 22, '#c8bca0'); for (let i = 0; i < 5; i++) { R(c, cx - 17, chest - 6 + i * 4, 13, 1, '#c8c0b0'); R(c, cx + 5, chest - 6 + i * 4, 13, 1, '#c8c0b0'); } }
    if (A.prop === 'tele') [0, 1, 2, 3].forEach(i => drawTele(c, 40 + i * 22, 104, i, T));
    if (A.prop === 'mm') { drawMouse(c, 96, 100, false, T); drawMouse(c, 120, 100, true, T); }
    if (A.prop === 'bolhas') for (let i = 0; i < 8; i++) { const yy = 100 - ((T * 0.7 + i * 17) % 80), xx = 80 + i * 11 + Math.sin(T / 12 + i) * 4; disc(c, xx, yy, 3 + (i % 3), 3 + (i % 3), 'rgba(160,220,250,.7)'); R(c, xx - 1, yy - 2, 1, 1, '#fff'); }
    if (A.tub) {
      const tubTop = stage === 0 ? fy - 30 : stage === 1 ? fy - 22 : chest + 2;   // a espuma cobre até o peito
      R(c, cx - 46, tubTop, 92, fy + 6 - tubTop, '#f4f6fa'); R(c, cx - 49, tubTop, 98, 4, '#ffffff');
      R(c, cx - 46, tubTop + 4, 92, 2, '#bcd8f0'); R(c, cx - 46, fy + 2, 92, 4, '#cfdbe8');
      R(c, cx - 42, fy + 6, 6, 3, '#c0c8d4'); R(c, cx + 36, fy + 6, 6, 3, '#c0c8d4');
      for (let i = 0; i < 11; i++) { const xx = cx - 42 + i * 8 + Math.sin(T / 9 + i) * 2; disc(c, xx, tubTop - 1 - (i % 3), 3 + (i % 2), 2 + (i % 2), '#fff'); }
      for (let i = 0; i < 7; i++) disc(c, cx - 21 + i * 7, tubTop - 2 - (i % 2) * 2 + Math.round(Math.sin(T / 11 + i)), 6, 4, i % 2 ? '#ffffff' : '#eef8ff');   // montinho de espuma na frente dela
      disc(c, cx, liliRect.y + 4, 8, 4, '#fff'); disc(c, cx - 6, liliRect.y + 1, 4, 3, '#fff'); disc(c, cx + 7, liliRect.y + 2, 3, 3, '#fff');
      for (let i = 0; i < 7; i++) { const yy = tubTop - 6 - ((T * 0.6 + i * 13) % 50), xx = cx - 44 + i * 14; if (yy > 20) c.drawImage(ICON.bubble, Math.round(xx), Math.round(yy)); }
    }
    if (S.poop && ageM() < 36) {
      const px = stage === 0 ? cx - 98 : cx - 70;
      big(c, 'poop', px, fy - 36, 4);
      for (let i = 0; i < 3; i++) { const yy = fy - 44 - ((T * 0.5 + i * 9) % 26), xx = px + 4 + i * 10 + Math.sin(T / 7 + i) * 2; R(c, xx, yy, 1, 6, 'rgba(120,180,70,.85)'); }
    }
    if (A.prop === 'violao') drawPapaleco(c);
    if (A.prop === 'radio') { R(c, 40, 78, 36, 24, '#6a6a88'); R(c, 42, 80, 32, 20, '#8a8aa8'); disc(c, 52, 91, 6, 6, '#383848'); disc(c, 52, 91, 3, 3, '#6a6a88'); R(c, 62, 84, 10, 3, '#f2c230'); R(c, 62, 90, 10, 2, '#e8e8f0'); R(c, 74, 60, 1, 18, '#a8a8b8'); }
    if (A.prop === 'bola') big(c, 'ball', 70 + Math.sin(T / 12) * 28, 92 - Math.abs(Math.sin(T / 7)) * 38, 3);
    if (A.prop === 'blocos') { const n = 1 + ((T >> 5) % 5); ['#e86a6a', '#4a86d0', '#f2c230', '#5aa86a', '#c07ad8'].slice(0, n).forEach((cl, i) => { R(c, 60 + (i % 2) * 2, 102 - i * 9, 18, 9, cl); R(c, 62 + (i % 2) * 2, 104 - i * 9, 4, 3, 'rgba(255,255,255,.4)'); }); }
    if (A.prop === 'boneca') { const bx = 86, by = 98; R(c, bx - 1, by - 14, 12, 5, '#4a2a1a'); disc(c, bx + 5, by - 9, 6, 6, '#f0cdb0'); R(c, bx + 2, by - 9, 2, 2, '#222'); R(c, bx + 7, by - 9, 2, 2, '#222'); R(c, bx + 4, by - 5, 3, 1, '#c8505a'); R(c, bx, by - 3, 11, 12, '#f6a6c4'); R(c, bx - 3, by - 2, 4, 3, '#f0cdb0'); R(c, bx + 10, by - 2, 4, 3, '#f0cdb0'); R(c, bx + 1, by + 9, 3, 3, '#f0cdb0'); R(c, bx + 7, by + 9, 3, 3, '#f0cdb0'); }
    // balão de necessidade
    const w = S.sick ? 'febre' : avisoDoCorpo();
    if (w && !A.pose && !A.tub && (T % 90) < 64) {
      const ic = w === 'febre' ? null : iconeDoAviso(w), bx = liliRect.x + 62, by = Math.max(4, liliRect.y - 8);
      box(c, bx, by, 16, 15, { inner: '#c8d4f0' }); if (ic) c.drawImage(ICON[ic], bx + 4, by + 3); else { R(c, bx + 7, by + 2, 3, 8, '#383848'); R(c, bx + 8, by + 4, 1, 7, '#e84a4a'); disc(c, bx + 8, by + 11, 2, 2, '#e84a4a'); } R(c, bx + 3, by + 15, 3, 2, '#383848'); R(c, bx + 4, by + 14, 1, 1, '#f8f8f4');
    }
  }
  // painel de status
  if (!A.nopanel && EX < 70) drawPanel(c);
  box(c, 0, 112, W, 48);
  if (menuUI && menuUI.prompt && !menuUI.grande) Font.wrap(menuUI.live ? promptText() : menuUI.prompt, 240 - menuUI.boxW - 24).forEach((l, i) => Font.draw(c, l, 10, 124 + i * 12, '#303040'));
}
function drawPanel(c) {
  box(c, 3, 3, 116, 58);
  Font.draw(c, 'LILÍVIA', 10, 10, '#303040');
  const at = ageShort(); Font.draw(c, at, 114 - Font.width(at), 10, '#6a6a88');
  NEEDS.forEach((n, i) => {
    const y = 19 + i * 8, v = S.needs[n.k];
    c.drawImage(ICON[n.ic], 9, y - 1);
    R(c, 21, y, 44, 6, '#383848'); R(c, 22, y + 1, 42, 4, '#dcdce6');
    const low = v < 25 && ((T >> 3) & 1);
    R(c, 22, y + 1, Math.round(v * 0.42), 4, low ? '#e84a4a' : n.col);
    R(c, 22, y + 1, Math.round(v * 0.42), 1, 'rgba(255,255,255,.35)');
    Font.draw(c, ['FOME', 'SONO', 'BANHO', 'DIVERTIR', 'CARINHO'][i], 68, y - 1, '#4a4a68');
  });
}
function cribPart(c, cx, fy, front) {
  const L = cx - 56, Rr = cx + 56;
  if (!front) {
    disc(c, cx, fy + 3, 62, 5, 'rgba(0,0,0,.16)');
    R(c, L, fy - 92, 112, 4, '#c08a58');
    for (let x = L + 5; x < Rr - 4; x += 8) R(c, x, fy - 88, 2, 82, '#e8c698');
    R(c, L, fy - 92, 5, 98, '#b27a4c'); R(c, Rr - 5, fy - 92, 5, 98, '#b27a4c');
    R(c, L + 5, fy - 10, 102, 12, '#f2d8e0'); R(c, L + 5, fy - 10, 102, 2, '#fbe9ee');
  } else {
    R(c, L, fy - 18, 112, 22, '#b27a4c'); R(c, L, fy - 18, 112, 3, '#c89060'); R(c, L + 6, fy - 12, 100, 12, '#e8c698');
    for (let x = L + 12; x < Rr - 8; x += 12) R(c, x, fy - 11, 2, 10, '#c89060');
    R(c, cx - 34, fy - 30, 68, 14, '#cfe0c8'); R(c, cx - 34, fy - 30, 68, 2, '#e2eedc');
    for (let x = -30; x < 30; x += 12) { R(c, cx + x, fy - 26, 3, 3, '#f6fff0'); R(c, cx + x + 6, fy - 21, 3, 3, '#f6fff0'); }
    R(c, L + 2, fy + 4, 6, 6, '#9a6a44'); R(c, Rr - 8, fy + 4, 6, 6, '#9a6a44');
  }
}
function drawPapaleco(c) {
  c.save(); c.translate(56, 108); c.scale(2, 2);
  drawPerson(c, 0, 0, Object.assign({ t: T, ph: 1 }, PEOPLE.papaleco, { wave: false }));
  c.restore();
  const sw = (T >> 3) & 1;
  disc(c, 66, 88, 11, 9, '#b8743a'); disc(c, 66, 88, 11, 9, '#b8743a'); disc(c, 66, 88, 4, 4, '#3a2210'); R(c, 60, 94, 12, 2, '#7a4a22');
  for (let i = 0; i < 16; i++) R(c, 74 + i * 2, 84 - ((i * 1.4) | 0), 3, 3, '#7a4a22');
  R(c, 104, 62, 5, 8, '#5a3a1a');
  R(c, 66, 86 + sw, 8, 1, '#f4f0e0'); R(c, 66, 89 - sw, 8, 1, '#f4f0e0');
}

// ---------- cidade ----------
const DX = { left: -1, right: 1, up: 0, down: 0 }, DY = { left: 0, right: 0, up: -1, down: 1 };
const town = { px: 352, py: 352, tx: 22, ty: 22, dir: 'up', moving: 0, step: 0, busy: false, res: null, miguel: { x: 150, av: 2, dir: 1, cool: 0 } };
function updateTown() {
  const p = town, mg = p.miguel;
  if (!p.busy && !dlg && !menuUI) {
    mg.x += mg.dir * 0.6; if (mg.x > TOWN.fim * 16 - 40 || mg.x < 30) { mg.dir = mg.x < 30 ? 1 : -1; mg.x += mg.dir * 2; if (Math.abs(mg.x - p.px) > 170) mg.av = (mg.av + 1) % TOWN.filas; }   // dá a volta por outra avenida
    if (Date.now() > mg.cool && Math.abs(p.px + 8 - (mg.x + 10)) < 20 && Math.abs(p.py + 8 - meioAv(mg.av)) < 22) { miguelMeet(); return; }
  }
  if (p.busy || dlg || menuUI) return;
  if (p.moving > 0) {
    p.px += DX[p.dir] * 2; p.py += DY[p.dir] * 2; p.moving--; rastro();
    if (T % 4 === 0) p.step ^= 1;
    if (p.moving === 0) { p.px = p.tx * 16; p.py = p.ty * 16; const d = TOWN.doors.find(d => d.x === p.tx && d.y === p.ty); if (d) enterPlace(d); else pisou(); }
    return;
  }
  let d = null; for (const k of ['up', 'down', 'left', 'right']) if (held[k]) { d = k; break; }
  if (d) { p.dir = d; const nx = p.tx + DX[d], ny = p.ty + DY[d]; if (!TOWN.blocked(nx, ny)) { p.tx = nx; p.ty = ny; p.moving = 8; } }
}
async function miguelMeet() {
  town.busy = true; town.miguel.cool = Date.now() + 120000;
  await say('Brrrum! O Miguel parou a moto: "Oi, Lilívia! Olha só, uma coxinha quentinha pra você!"', { who: 'MIGUEL' });
  sfx('eat'); add({ fome: 22, carinho: 8, diversao: 6, higiene: -3 }); grant('miguel'); burst('heart', 3, 120, 70);
  await say('Nham! A coxinha do Miguel e da Rafa é a melhor da cidade.');
  await flushAch();
  town.busy = false;
}
function camX() { return clamp(Math.round(town.px + 8 - 120), 0, TOWN.w * 16 - 240); }
function drawTownScene(c) {
  const p = town, cam = camX(), camY = camYDe(p.py, 160), chove = chovendo();
  c.save(); c.translate(-cam, -camY);
  c.drawImage(townBackground(), 0, 0);
  if (chove) for (let r = 0; r < TOWN.filas; r++) for (let x = 60; x < TOWN.fim * 16; x += 190) pocas(c, x, meioAv(r) + 5, 2);
  drawRua(c);
  drawMotoboy(c, Math.round(p.miguel.x), meioAv(p.miguel.av) - 8, p.miguel.dir > 0 ? 'right' : 'left', T);
  drawKidSmall(c, Math.round(p.px), Math.round(p.py) - 4, p.dir, p.moving ? p.step : 0, { bow: S.bow });
  if (chove) drawGuardaChuva(c, Math.round(p.px), Math.round(p.py));
  TOWN.arvores.forEach(([x, y, n]) => { if (y > p.ty && y <= p.ty + 2 && Math.abs(x - p.tx) < 3) arvoreGBA(c, x * 16 + 8, y * 16 + 14, n); });   // passa por trás da árvore
  c.restore();
  drawTempoRua(c, 0, -EX, W, EX + 160); drawGuias(c, cam, camY);
  let near = null;
  TOWN.doors.forEach(d => { if (Math.abs(d.x - p.tx) + Math.abs(d.y - p.ty) <= 1) near = d; });
  if (near && !dlg && !menuUI && !town.busy) { const w = Font.width(near.label) + 14; const ny = 6 - EX; box(c, (W - w) >> 1, ny, w, 15); Font.draw(c, near.label, ((W - w) >> 1) + 7, ny + 5, '#303040'); }
  if (!dlg && !menuUI && !town.busy) { const t = 'Setas: andar - B: voltar'; Font.draw(c, t, (W - Font.width(t)) >> 1, 150, '#ffffff', '#383848'); }
}
function walkTown() {
  return new Promise(res => {
    town.res = res; town.busy = false; prepararRua();
    const q = TOWN.doors.find(d => d.id === 'casa'); mode = 'town'; town.tx = q.x; town.ty = q.y + 1; town.px = town.tx * 16; town.py = town.ty * 16; town.dir = 'down'; town.moving = 0;
    town.miguel.av = filaDe(q); town.miguel.x = Math.max(40, town.px + (Math.random() < .5 ? -1 : 1) * (190 + Math.random() * 260));   // o Miguel passa perto de casa
    fadeTo(0);
  });
}
async function askHome() {
  if (town.busy) return; town.busy = true;
  const i = await choose(['SIM', 'NÃO'], { cols: 2, boxW: 120, prompt: 'Voltar para casa?' });
  if (i === 0) { await fadeTo(1); town.res && town.res(); town.res = null; }
  town.busy = false;
}

// ---------- visitas ----------
const place = { bg: 'voinha', actors: [], hideLili: false, pose: 'idle', lx: 182, hop: false, pans: false, reading: false, working: false };
const PEOPLE = {
  papaleco: { skin: '#dba784', hair: '#1a1210', style: 'topete', top: '#a9c096', gola: 'polo', bottom: '#cfc4b0', shoe: '#6a4a36', glasses: true, beard: 'cheia', nm: 'PAPALECO', wave: true, sz: 1.1, broad: true },
  mamaleca: { skin: '#f0cdb0', hair: '#1a1214', style: 'ondas', top: '#b4caa4', babado: true, gola: 'quadrada', perola: true, skirt: true, longo: true, bottom: '#a8c098', shoe: '#e8ddc8', nm: 'MAMALECA', wave: true, sz: 0.95 },
  voinha: { skin: '#f0c4a4', hair: '#5a3a2a', style: 'bob', top: '#fafafa', coat: true, chefhat: true, wide: true, bottom: '#7a6aa0', prop: 'whisk', wave: true, nm: 'VOINHA EDNA' },
  wandinho: { skin: '#d8a280', hair: '#6a6a74', style: 'short', hat: '#2a3060', olhos: '#5a3018', top: '#eef4fb', ml: true, stripe: '#3a78d8', bottom: '#2a4a9a', nm: 'VOINHO WANDINHO', wave: true },
  bisavo: { skin: '#e6bd9c', hair: '#b2b0b8', style: 'curto', top: '#8a2438', ml: true, gola: 'camisa', bottom: '#3a3a4a', glasses: '#8a7a8a', wave: true, nm: 'BISA', sz: 0.94 },
  thamirez: { skin: '#f3d3ba', hair: '#141016', style: 'long', top: '#f0a0b8', skirt: true, bottom: '#2a5f86', apron: '#fff8e8', shades: true, prop: 'cake', nm: 'TITIA THAMIREZ', wide: true, sz: 0.98 },
  bruno: { skin: '#cd9a72', hair: '#1a1210', style: 'cacho', beard: 'cheia', colar: true, top: '#2a5f86', bottom: '#23252f', shoe: '#e8e8ec', sz: 1.12, wide: true, nm: 'TIO BRUNO', wave: true },
  nany: { skin: '#eac4a4', hair: '#1c1214', style: 'ondas', top: '#9a8f62', gola: 'v', bottom: '#4a4a68', apron: '#f2e2dc', prop: 'acai', nm: 'TIA NANY' },
  maciel: { skin: '#dba684', hair: '#241812', style: 'topete', top: '#1e1e26', gola: 'camisa', golaCor: '#5a5a6c', ml: true, bottom: '#5a6a9a', nm: 'TIO MACIEL', wave: true, sz: 1.06 },
  jhow: { skin: '#d8a07a', hair: '#1c1412', style: 'short', top: '#8c9a98', bottom: '#3a4a68', glasses: true, beard: 'rala', wave: true, nm: 'PADRINHO JHOW', sz: 1.1, broad: true },
  marina: { skin: '#f3d3ba', hair: '#2a1a16', style: 'bob', top: '#5a3a30', gola: 'v', bottom: '#4a4a68', glasses: '#b8a8a4', wave: true, nm: 'MADRINHA MARINA', sz: 0.92, cheinha: true },
  nana: { skin: '#e8bf9c', hair: '#1c1418', style: 'long', top: '#f6f6fa', ml: true, gola: 'camisa', cracha: true, bottom: '#2e3450', wave: true, nm: 'MADRINHA NANÁ', sz: 0.92 },
  silas: { skin: '#d9a47e', hair: '#1c1418', style: 'topete', top: '#25252c', estampa: 'escrita', bottom: '#7a5a3a', shoe: '#c8c8d0', beard: 'rala', nm: 'TIO SILAS', wave: true, sz: 1.2, broad: true },
  aninha: { skin: '#f0cdb0', hair: '#8a5a34', style: 'ondas', top: '#fbf3ee', skirt: true, bottom: '#f6a6c4', bow: '#f6a6c4', shoe: '#f6a6c4', kid: true, peer: true, nm: 'ANINHA' },
  malu: { skin: '#e2b896', hair: '#20141a', style: 'ondas', top: '#e4e4ea', skirt: true, estampa: 'quadradinho', bottom: '#d8d8e0', bow: '#ffffff', shoe: '#2a2a34', kid: true, peer: true, nm: 'MALU' },
  vovo_sil: { skin: '#c99672', hair: '#241a1c', style: 'bob', ondula: true, top: '#2a2a36', ml: true, bottom: '#4a4a68', nm: 'VOVÓ SIL', wave: true },
  vovo_ivo: { skin: '#bf8866', hair: '#8a8682', style: 'short', beard: 'rala', top: '#1f2a5a', ml: true, bottom: '#5a5a70', nm: 'VOVÔ IVO', wave: true, sz: 1.04 },
  lessi: { custom: 'lessi', nm: 'LESSI' },
  simone: { skin: '#d29a72', hair: '#2a1a16', style: 'bob', ondula: true, top: '#5e6e7c', gola: 'v', bottom: '#8e8e98', wave: true, nm: 'TIA SIMONE' },
  maira: { skin: '#d8a27a', hair: '#141014', style: 'long', top: '#7a4ac0', skirt: true, bottom: '#5a34a0', cosplay: 'maga', nm: 'MAÍRA' },
  maiara: { skin: '#d8a27a', hair: '#141014', style: 'long', top: '#e8782a', skirt: true, bottom: '#2a9a94', cosplay: 'raposa', nm: 'MAIARA' },
  laika: { custom: 'laika', nm: 'LAIKA' },
  binho: { skin: '#e8b694', hair: '#7a6e66', style: 'bald', olhos: '#4a9ae8', glasses: '#8a90a0', beard: 'cavanhaque', top: '#26262e', ml: true, bottom: '#5a86c0', nm: 'TIO BINHO', wave: true, sz: 1.12, broad: true },
  carla: { skin: '#d8a078', hair: '#2e1c18', style: 'long', top: '#f4f2ec', ml: true, bottom: '#1c1c22', shoe: '#1c1c22', scarf: '#ead9c0', nm: 'TIA CARLA', wave: true },
  tia_te: { skin: '#dcaa84', hair: '#1c1418', style: 'long', top: '#25253a', hp: true, wave: false, bottom: '#2a2a30', prop: 'book', nm: 'TIA TÊ', wide: true, mais: true },
  fabio: { skin: '#f0cdb0', hair: '#8c8784', style: 'short', olhos: '#4a9ae8', top: '#fafafa', spfc: true, bottom: '#2a2a3a', beard: 'rala', nm: 'TIO FÁBIO', wave: true, sz: 1.12, wide: true },
  debora: { skin: '#e0b090', hair: '#2a1a14', style: 'bun', top: '#e84a4a', gola: 'v', semManga: true, bottom: '#28406a', wave: true, nm: 'PROFESSORA DÉBORA' },
  grazy: { skin: '#dba988', hair: '#24161a', style: 'ondas', top: '#c8307a', ml: true, gola: 'alta', bottom: '#2a2a3a', wave: true, nm: 'PROFESSORA GRAZY' },
  luh: { skin: '#c98e68', hair: '#4a2e20', mecha: '#c08a4c', style: 'curly', top: '#2f7a5a', gola: 'ombro', semManga: true, bottom: '#4a4a78', wave: true, nm: 'TEACHER LUH' },
  henry: { skin: '#f2d2b8', hair: '#5a3c2a', style: 'short', top: '#f8f5ee', gola: 'polo', bottom: '#d8d4cc', short: true, kid: true, wave: true, nm: 'HENRY' },
  rayssa: { skin: '#f0c8aa', hair: '#b48a5e', style: 'ondas', top: '#1e2440', babado: true, bottom: '#6a9ad0', shoe: '#e8ddc8', colar: true, wave: true, nm: 'TIA RAYSSA' },
  phelipe: { skin: '#eebf9e', hair: '#2e1e18', style: 'topete', beard: 'rala', top: '#26304e', bottom: '#5a5e6e', wave: true, nm: 'TIO PHELIPE', sz: 1.1, broad: true },
  petrous: { skin: '#dda582', hair: '#2c1f1a', style: 'bald', sobAlta: true, top: '#1f2c52', regata: true, semManga: true, bottom: '#34343e', shoe: '#e8e8ec', muscle: 2, prop: 'halter', wave: true, nm: 'TIO PETROUS', sz: 0.86 },   // baixinho, careca e forte
  estela: { skin: '#f0cbb0', hair: '#1e1416', style: 'rabo', top: '#24242e', regata: true, semManga: true, bottom: '#5a4a6e', shoe: '#e86a9a', wave: true, nm: 'TIA ESTELA', sz: 0.92 },
  pietro: { skin: '#f0cdb0', hair: '#3a2820', style: 'short', top: '#d0202a', stripe: '#1c1c22', bottom: '#26262e', short: true, shoe: '#1c1c22', kid: true, wave: true, nm: 'PIETRO' },
  kadu: { skin: '#e2b08c', hair: '#1e1614', style: 'topete', top: '#dcc8a6', gola: 'camisa', bottom: '#5a86bc', shoe: '#ece4d4', wave: true, nm: 'TIO KADU', sz: 1.12, broad: true },
  carol: { skin: '#f0cbb0', hair: '#20161a', style: 'bob', top: '#1f6a52', gola: 'alta', semManga: true, skirt: true, longo: true, bottom: '#1f6a52', shoe: '#c8a050', wave: true, nm: 'TIA CAROL', sz: 0.95 },
  dudinha: { skin: '#eec6a8', hair: '#7a5238', style: 'curly', top: '#2a9a5a', babado: true, skirt: true, bottom: '#2a9a5a', bow: '#ffffff', shoe: '#ffffff', kid: true, wave: true, nm: 'DUDINHA' },
  biso: { skin: '#d8b090', hair: '#b8b4b0', style: 'bald', clown: true, glasses: '#2a2228', top: '#22304a', ml: true, gola: 'camisa', bottom: '#4a4a54', nm: 'BISO' },   // aparece no quadro e nas lembranças
  benicio: { skin: '#f0cfb4', hair: '#5a4030', style: 'topete', top: '#f0803c', estampa: 'xadrez', gola: 'camisa', bottom: '#eeeae2', short: true, shoe: '#2a2228', kid: true, wave: true, nm: 'BENÍCIO' },
  perola: { skin: '#f0cdb0', hair: '#6a4630', style: 'bun', top: '#b8a8e8', estampa: 'escama', skirt: true, bottom: '#8ec6e8', bow: '#f6a6c4', kid: true, nm: 'PÉROLA' },
  pedro: { skin: '#f0cdb0', hair: '#3a2418', style: 'short', top: '#8ed0a8', bottom: '#d8d8dc', kid: true, wave: true, nm: 'PEDRO' },
  livia: { skin: '#c98e68', hair: '#1c1418', style: 'pigtailsL', top: '#fbf3f0', estampa: 'cereja', skirt: true, bottom: '#fbf3f0', shoe: '#e02c3c', bow: '#ffffff', kid: true, nm: 'LÍVIA' },
  edilene: { skin: '#e0ad88', hair: '#4a2a1a', style: 'bob', ondula: true, top: '#eaf2fb', estampa: 'floral', semManga: true, skirt: true, longo: true, bottom: '#c89a72', wave: true, nm: 'TIA EDILENE' },
  magal: { custom: 'magal', nm: 'MAGAL' },
  miguel: { skin: '#f0cdb0', hair: '#4a3224', style: 'topete', beard: 'cheia', top: '#4a4a34', ml: true, gola: 'camisa', bottom: '#c4b6a2', shoe: '#e8e8ec', nm: 'MIGUEL', wave: true, sz: 1.06 },
  rafa: { skin: '#e8bc98', hair: '#2a1a14', style: 'ondas', top: '#1f5a4a', gola: 'ombro', semManga: true, skirt: true, longo: true, bottom: '#1f5a4a', nm: 'RAFA', wave: true },
  edson: { skin: '#d89a6c', hair: '#4a4650', style: 'bald', clown: true, top: '#7a1a3a', gola: 'camisa', bottom: '#2a2a48', glasses: '#7a7a8a', wide: true, nm: 'TIO EDSON', wave: true },
  iraides: { skin: '#dba684', hair: '#4e3426', mecha: '#8e6444', style: 'curly', top: '#26301e', estampa: 'folhas', ml: true, gola: 'v', bottom: '#e8e0d0', shoe: '#b8863a', wave: true, nm: 'TIA IRAÍDES', sz: 0.96 },
  isabela: { skin: '#ecc3a4', hair: '#3e2a20', style: 'long', top: '#1c1c24', coat: true, vet: true, bottom: '#2e3038', shoe: '#ffffff', wave: true, nm: 'ISABELLA', sz: 0.95 },
  edicao: { skin: '#e4b08c', hair: '#1a1210', style: 'topete', top: '#1e1e28', gola: 'camisa', bottom: '#3a3a4a', beard: 'rala', nm: 'EDINHO', wave: true, sz: 1.06 },
  nathalia: { skin: '#efc8a6', hair: '#120e12', style: 'long', top: '#26222c', ml: true, get gravida() { return !!S && faseAntonela() === 1; }, bottom: '#9ab0cc', nm: 'NATHALIA', wave: true },
  antonela: { skin: '#efc8a6', hair: '#1a1216', style: 'long', top: '#c8a4e8', babado: true, skirt: true, bottom: '#c8a4e8', bow: '#ffffff', shoe: '#ffffff', kid: true, wave: true, nm: 'ANTONELA' },
  guilherme: { skin: '#e4b08c', hair: '#1a1210', style: 'topete', top: '#1f2a44', estampa: 'escrita', bottom: '#a4b4cc', shoe: '#e8e8ec', muscle: true, oculosEscuros: '#1c1c26', beard: 'rala', nm: 'GUILHERME', sz: 1.1 },
  lele: { skin: '#f2d0b6', hair: '#3a2418', style: 'ondas', top: '#7aa8d8', coat: true, bottom: '#4a5a80', nm: 'LELÊ', wave: true },
  leone: { skin: '#dba784', hair: '#1c1412', style: 'topete', top: '#7aa8d8', coat: true, beard: 'rala', bottom: '#3a4460', nm: 'LEONE', wave: true, sz: 1.06 }
};

// ---------- modelos dos amiguinhos (bebê, engatinhando e crescendo junto com a Lilívia) ----------
// dage = diferença de idade para a Lilívia (meses); from = idade da Lilívia em que o amiguinho aparece.
const PEER_MODEL = {
  aninha: { dage: 12, from: 0 },   // um ano mais velha que a Lilívia
  malu: { dage: 36, from: 0 },     // três anos mais velha
  perola: { dage: 12, from: 0, bow: 'lilas', suit: '#e6dcf8', pal: { skin: '#f0cdb0', skinSh: '#d8b090', hair: '#3a2418', hairHi: '#5a3a2a', hairD: '#24140c', dress: '#b8a8e8', dressL: '#cabef0', dressD: '#9484c8' } },
  livia: { dage: 0, from: 4, bow: 'rosa', suit: '#fbe6ec', pal: { skin: '#c98e68', skinSh: '#b07650', hair: '#1c1418', hairHi: '#3a2c34', hairD: '#100a0e', dress: '#e8707a', dressL: '#f08a92', dressD: '#c4545e' } },
  benicio: { dage: -6, from: 6, bow: 'none', suit: '#fadcb8', pal: { skin: '#f0cfb4', skinSh: '#d8b296', hair: '#6a4a30', hairHi: '#8a6848', hairD: '#44301e', dress: '#f08a3c', dressL: '#f4a45e', dressD: '#c86a24' } },
  pedro: { dage: -18, from: 18, bow: 'none', suit: '#d8f0e0', pal: { skin: '#f0cdb0', skinSh: '#d8b090', hair: '#3a2418', hairHi: '#5a3a2a', hairD: '#24140c', dress: '#8ed0a8', dressL: '#a8e0bc', dressD: '#6cb088' } },
  dudinha: { dage: 7, from: 0, bow: 'branco', suit: '#eafaf0', pal: { cachos: true, skin: '#eec6a8', skinSh: '#d4a88a', hair: '#7a5238', hairHi: '#a07450', hairD: '#543624', dress: '#2a9a5a', dressL: '#48b474', dressD: '#1f7a46' } },
  pietro: { dage: -20, from: 20, bow: 'none', suit: '#dfe3e8', pal: { skin: '#f0cdb0', skinSh: '#d8b090', hair: '#3a2820', hairHi: '#5e443a', hairD: '#241814', dress: '#d0202a', dressL: '#e04a50', dressD: '#a01820' } },
  antonela: { dage: -26, from: 26, bow: 'lilas', suit: '#eee2fa', pal: { skin: '#efc8a6', skinSh: '#d6ac8a', hair: '#1a1216', hairHi: '#3a2c34', hairD: '#0e080c', dress: '#c8a4e8', dressL: '#dcc0f4', dressD: '#a480c8' } },
  henry: { dage: 0, from: 12, bow: 'none', suit: '#dce8f8', pal: { skin: '#f2d2b8', skinSh: '#dab89c', hair: '#4a3022', hairHi: '#6e4a34', hairD: '#2e1c12', dress: '#8fb4e0', dressL: '#a8c6ec', dressD: '#6e94c4' } }
};
function withLook(pal, fn) {
  const keep = {}; Object.keys(pal).forEach(k => { keep[k] = P[k]; P[k] = pal[k]; });
  _amigo++; try { fn(); } finally { _amigo--; Object.keys(keep).forEach(k => { P[k] = keep[k]; }); }
}
const actor = (id, x) => Object.assign({ x, id }, PEOPLE[id], lookDoDia(id));
// cada criança só aparece na idade que a família contou (from); quem ainda é bebê é desenhado como bebê
const nasceu = id => !PEER_MODEL[id] || ageM() >= PEER_MODEL[id].from;
{ let _atores = place.actors; Object.defineProperty(place, 'actors', { enumerable: true, get: () => _atores, set: lista => {
  _atores = lista.filter(a => nasceu(a.id)); _atores.forEach(a => { if (PEER_MODEL[a.id] && stageOf(ageM() + PEER_MODEL[a.id].dage) < 2) a.peer = true; });
} }); }
const _fundo = document.createElement('canvas'); _fundo.width = 240; _fundo.height = 1;
const CEU_ALTO = {};   // o que algum cenário desenha na faixa de céu do celular em pé
// o céu de cima, nos lugares abertos: sol ou lua, nuvens de vários tamanhos passando, passarinhos e um balão
function nuvemAlta(c, x, y, k, cor, sombra) {
  const B = (dx, dy, rx, ry, f) => disc(c, Math.round(x + dx * k), Math.round(y + dy * k), Math.round(rx * k), Math.max(1, Math.round(ry * k)), f);
  B(0, 2, 16, 4, sombra); B(0, 0, 15, 5, cor); B(-6, -4, 7, 5, cor); B(3, -6, 8, 6, cor); B(11, -2, 6, 4, cor);
}
function ceuCheio(c, t) {
  if (EX < 30) return;
  const noite = isNight(), fechado = /chuva|nublado|frio/.test(tempoAgora()), Y = f => Math.round(-EX + EX * f), vai = (x0, v) => ((x0 + t * v) % (W + 80) + W + 80) % (W + 80) - 40;
  if (!fechado) { const sx = 36, sy = Y(.24);
    if (noite) { disc(c, sx, sy, 10, 10, '#f4f0d0'); disc(c, sx + 4, sy - 3, 8, 8, 'rgba(40,40,90,.9)'); }
    else { disc(c, sx, sy, 15, 15, 'rgba(255,240,150,.4)'); disc(c, sx, sy, 10, 10, '#ffd84a'); disc(c, sx - 2, sy - 2, 5, 5, '#ffee90'); } }
  const cor = noite ? 'rgba(190,196,230,.55)' : fechado ? '#d8dce4' : '#ffffff', sombra = noite ? 'rgba(130,140,190,.45)' : fechado ? '#b8bcc8' : '#d4ecfc';
  [[140, .20, .9, .010], [20, .12, .9, .020], [110, .30, 1.3, .012], [190, .08, .7, .028], [250, .52, 1.1, .016], [70, .68, .8, .024], [160, .82, 1, .010], [300, .44, .6, .032]].forEach(([x0, f, k, v]) => nuvemAlta(c, vai(x0, v), Y(f), k, cor, sombra));
  if (noite || fechado) return;
  [[0, .40, .11], [150, .74, .07]].forEach(([x0, f, v], i) => { for (let j = 0; j < 3; j++) { const x = Math.round(vai(x0 + j * 11, v)), y = Y(f) + (j & 1) * 5, a = ((t >> 4) + j + i) & 1; R(c, x - 3, y - a, 3, 1, '#3a5a80'); R(c, x + 1, y - a, 3, 1, '#3a5a80'); R(c, x, y, 1, 1, '#3a5a80'); } });
  // o clube fica em frente ao aeroporto: ali passa avião, e nada de balão
  if (mode === 'place' && /^clube/.test(place.bg)) return aviaoPassando(c, t, Y(.34));
  // balão, só no céu das águas de Olímpia
  if (!(mode === 'place' && place.bg === 'laranjais')) return;
  const bx = Math.round(vai(200, .006)), by = Y(.5) + Math.round(Math.sin(t / 60) * 3);
  disc(c, bx, by, 9, 10, '#e8506a'); R(c, bx - 2, by - 10, 4, 20, '#ffd84a'); R(c, bx - 4, by + 10, 1, 5, '#8a6238'); R(c, bx + 3, by + 10, 1, 5, '#8a6238'); R(c, bx - 4, by + 15, 8, 5, '#a8744a');
}
// entra por um lado, cruza o céu e some no outro; um tempinho depois vem outro, voltando
function aviaoPassando(c, t, y) {
  const VOO = 620, CICLO = 700, n = Math.floor(t / CICLO), f = (t % CICLO) / VOO; if (f > 1) return;
  const d = n % 2 ? -1 : 1, x = Math.round(d > 0 ? -40 + f * (W + 80) : W + 40 - f * (W + 80)), yy = Math.round(y - f * 10 + (n % 3) * 7);
  const b = (dx, dy, w, h, cor) => R(c, d > 0 ? x + dx : x - dx - w, yy + dy, w, h, cor);
  for (let i = 0; i < 12; i++) b(-24 - i * 6, 1, 4, 2, 'rgba(255,255,255,' + (.75 * (1 - i / 12)).toFixed(2) + ')');
  b(-18, -2, 36, 7, '#f4f6fa'); b(18, -1, 4, 5, '#f4f6fa'); b(22, 1, 2, 2, '#c8ccd8'); b(-18, 3, 36, 2, '#c8ccd8'); b(-18, -10, 5, 9, '#e0404a'); b(-13, -7, 3, 6, '#e0404a'); b(-22, -1, 8, 2, '#a8b0c0');
  b(-4, 4, 11, 3, '#8a96b0'); b(-8, 7, 9, 2, '#8a96b0'); for (let i = 0; i < 6; i++) b(-9 + i * 4, 0, 2, 2, '#5aa8e8'); b(14, -1, 4, 2, '#3a5a8a'); b(-18, 1, 36, 1, '#e0404a');
}
// ninguém na frente de ninguém: separa quem está encavalado e, se a sala lotar, encolhe um pouco todos
function larguraDe(a) {
  if (a.custom) return 34;
  if (a.peer) return 36 * (a.k || 1);
  return (a.skirt && !a.kid ? 42 : 36 + (a.wide ? 8 : 0) + (a.gordo ? 10 : 0) + (a.broad || a.muscle ? 6 : 0) + (a.cosplay ? 4 : 0)) * (a.sz || 1);
}
function espacar(lista) {
  lista._ok = true; lista._k = 1;
  const ordem = lista.slice().sort((a, b) => a.x - b.x), min = 4, max = place.lx >= 150 ? place.lx - 20 : 236;
  let larg = ordem.map(larguraDe), total = larg.reduce((s, w) => s + w, 0);
  if (total > max - min) {
    const k = Math.max(lista.length > 6 ? 0.72 : 0.8, (max - min) / total);
    lista._k = k; ordem.forEach(a => { if (a.peer) a.k = k; else if (!a.custom) a.sz = (a.sz || 1) * k; });
    larg = ordem.map(larguraDe); total = larg.reduce((s, w) => s + w, 0);
  }
  const folga = Math.min(0, (max - min - total) / Math.max(1, ordem.length - 1));   // se ainda não couber, encosta por igual
  let borda = min;
  ordem.forEach((a, i) => { a.x = Math.max(a.x, borda + larg[i] / 2); borda = a.x + larg[i] / 2 + folga; });
  borda = max;
  for (let i = ordem.length - 1; i >= 0; i--) { const a = ordem[i]; a.x = Math.round(Math.min(a.x, borda - larg[i] / 2)); borda = a.x - larg[i] / 2 - folga; }
}
// a boia: a metade de trás antes dela, a da frente depois, com a água mexendo em volta
function naBoia(c, x, y, frente) {
  for (let a = 0; a < 6.283; a += .09) { const s = Math.sin(a); if (frente !== s >= -.05) continue; disc(c, Math.round(x + Math.cos(a) * 18), Math.round(y + s * 6), 4, s < -.35 ? 3 : 4, Math.floor((a + .4) / .785) % 2 ? '#f8f8f8' : '#f0506a'); }
  if (!frente) return;
  const o = (T >> 4) % 4; [-1, 1].forEach(s => { R(c, x + s * (24 + o) - 3, y + 7, 7, 1, '#bfe8fa'); R(c, x + s * (10 - o) - 4, y + 12, 9, 1, '#8ad0f4'); });
}
function drawPlace(c) {
  if (place.actors.length && !place.actors._ok) espacar(place.actors);
  _placas = []; _subir = EX >= 34 ? c : null;
  _paredeBase = null; drawInterior(c, place.bg, T);
  _fundo.getContext('2d').drawImage(cv, 0, EX, W, 1, 0, 0, W, 1);   // o céu de cima é copiado antes da chuva, senão cada gota vira um risco
  tempoNoLugar(c, place.bg); if (place.decor) drawDecor(c, place.decor); _subir = null;
  const naPorta = place.naPorta === place.bg && !menuUI; c.save(); if (naPorta) { c.translate(120, 106); c.scale(.5, .5); c.translate(-120, -108); }   // na calçada do estádio, a família aparece pequena
  if (place.moto && (place.bg === 'quintal' || place.bg === 'casa')) drawMoto(c, place.moto.x, 108);
  if (place.bg === 'bar') drawFregueses(c);
  if (!SEM_CHAO.includes(place.bg)) chaoDaFrente(c);
  place.actors.forEach((a, ai) => {
    const an = typeof animAtor === 'function' ? animAtor(a, ai) : null;
    if (an && an.horse) { drawSized(c, an.x, 108 + an.y, 2 * (a.sz || 1), cc => drawCavalo(cc, a, an.horse)); return; }
    if (an) a = Object.assign({}, a, an.look, { x: an.x });
    else if (a.id === 'edson' && T % 150 < 80) a = Object.assign({}, a, { arms: 'esfrega' });
    const pm = a.peer ? PEER_MODEL[a.id] : null, pst = pm ? stageOf(ageM() + pm.dage) : 0, SCP = pm ? PSP[pst] * (a.k || 1) : 2 * (a.sz || 1);
    if (!SEM_CHAO.includes(place.bg) && !(an && an.y < -6)) sombra(c, a.x, 108, a.custom ? 9 : 6 * SCP);
    const ay = 108 + (an ? an.y : puloDaChegada(ai) || (Math.sin(T / 14 + a.x) > 0.75 ? -1 : 0));
    drawSized(c, a.x, ay, SCP, (cc) => {
      if (a.custom === 'noel') drawNoel(cc, 0, 0, a);
      else if (a.custom === 'magal') drawMagal(cc, 0, 0, T);
      else if (a.custom === 'lessi') drawLessi(cc, 0, 0, T);
      else if (a.custom === 'laika') drawLaika(cc, 0, 0, T);
      else if (a.custom === 'luna') drawLuna(cc, 0, 0, T);
      else if (pm && pst === 0) withLook(pm.pal, () => drawBaby(cc, 0, 0, { stage: 0, mood: 'happy', bow: pm.bow, suit: pm.suit, swim: a.swim && (a.swim === 'regata' ? 'sunga' : 'biquini'), t: T + a.x }));
      else if (pm && pst === 1) withLook(pm.pal, () => drawCrawler(cc, 0, 0, { stage: 1, mood: 'happy', bow: pm.bow, suit: pm.suit, swim: a.swim && (a.swim === 'regata' ? 'sunga' : 'biquini'), t: T + a.x, crawl: true }));
      else if (pm) drawPerson(cc, 0, 0, Object.assign({ t: T, ph: a.x }, a, pst >= 6 ? { kid: false, teen: false } : pst >= 4 ? { kid: false, teen: true } : { kid: true }));
      else drawPerson(cc, 0, 0, Object.assign({ t: T, ph: a.x }, a));
    });
  });

  if (place.reading && place.actors[0]) { const x = place.actors[0].x - 14; box(c, x, 4, 28, 17, { inner: '#fff8e0' }); c.drawImage(ICON.book, x + 4, 8); Font.draw(c, ((T >> 4) % 3 === 0 ? '.' : (T >> 4) % 3 === 1 ? '..' : '...'), x + 14, 12, '#6a6a88'); }
  if (!place.hideLili && !place.borda) {
    const st = curStage(), hop = place.hop ? -Math.round(Math.abs(Math.sin(T / 3)) * 10) : 0;
    const al = typeof animLili === 'function' ? animLili(st) : null;
    const po = { stage: st, swim: ['clube_piscina', 'laranjais', 'piscina'].includes(place.bg) ? 'biquini' : null, mood: (al && al.mood) || place.mood || mood(), eating: al ? al.eating : false, bow: S.bow, nails: S.nails, hair: S.hair, job: place.working ? S.job : null, t: T, pose: al ? al.pose : place.hop ? 'up' : (place.pose === 'idle' ? undefined : place.pose) };
    const esc = ['clube_piscina', 'laranjais'].includes(place.bg) && place.escorrega != null ? Math.min(1, (T - place.escorrega) / 100) : null;
    const lx = esc !== null ? 220 - esc * 72 : al ? al.x : place.lx, ly = esc !== null ? 40 + esc * 56 : al ? al.y : place.bg === 'piscina' ? (st === 0 ? 100 : 108) + hop : 108 + hop;
    const carregada = al && place.anim && ['alto', 'colo', 'ombro', 'aviao', 'album'].includes(place.anim.tipo);
    const fant = place.festa && place.festa.tema;
    if (fant !== undefined && fant !== null) po.suit = TEMAS_MES[fant][1][0];
    const pintar = (cc) => { const r = st === 0 || (st === 1 && carregada) ? drawBaby(cc, 0, 0, po) : st === 1 ? drawCrawler(cc, 0, 0, po) : drawGirl(cc, 0, 0, po); if (po.suit && r) drawFantasia(cc, 0, r.top + 2, r.top + r.h * .52, 6, fant, 8); };
    if (place.segura) { const meio = alturaLili(st) / 2; c.save(); c.translate(136, 90 + Math.sin(T / 22)); c.rotate(-1.45); drawSized(c, 0, meio, PSC[st], pintar); c.restore(); }
    // na boia ela fica dentro da água: só aparece da cintura para cima, com o aro por trás e pela frente
    else if (place.bg === 'piscina' || (place.boia && ['clube_piscina', 'laranjais'].includes(place.bg) && esc === null)) {
      const dm = DIMS[st] || { leg: 4, torso: 8 }, bx = al ? al.x : place.lx, by = (place.bg === 'piscina' ? 83 : 72) + ((T >> 4) & 1), pe = by + 2 * (dm.leg + 2 + Math.floor(dm.torso * 0.4)) - 2;
      naBoia(c, bx, by, false);
      c.save(); c.beginPath(); c.rect(0, -EX, W, EX + by + 3); c.clip(); drawSized(c, bx, pe, PSC[st] * (place.actors._k || 1), pintar); c.restore();
      naBoia(c, bx, by, true);
    }
    else if (al && al.rot) { const meio = alturaLili(st) / 2; c.save(); c.translate(lx, ly - meio); c.rotate(al.rot); drawSized(c, 0, meio, PSC[st], pintar); c.restore(); }
    else { if (!SEM_CHAO.includes(place.bg) && ly > 100) sombra(c, lx, 108, 7 * PSC[st]); drawSized(c, lx, ly, PSC[st] * (place.actors._k || 1), pintar); }
    if (al) drawAnimFx(c, st);
    else {   // fora de casa também aparece por que ela está chorando
      const w = avisoDoCorpo();
      if (w && (T % 90) < 64) { const ic = iconeDoAviso(w), bx = Math.round(Math.min(220, place.lx + 10)), by = Math.round(108 - alturaLili(st) * (place.actors._k || 1) - 16); box(c, bx, by, 16, 15, { inner: '#c8d4f0' }); if (ICON[ic]) c.drawImage(ICON[ic], bx + 4, by + 3); }
    }
    if (place.chapeu && place.bg !== 'carro') drawChapeu(c, place.chapeu, al || { x: place.lx, y: 108 });
    const v = place.vestida;
    if (v && v.bg === place.bg && v.dia === S.dia && S.min <= v.ate && !(place.cena && place.cena.roupa)) drawRoupa(c, 'vagalume', al || { x: place.lx, y: 108 }, alturaLili(st), T);
    if (place.cena && !overlay && place.bg !== 'carro') {   // o objeto e a roupa da ação
      const l = al || { x: place.lx, y: 108 }, alt = alturaLili(st), o = place.cena.obj, p = place.anim && place.actors[place.anim.i];
      if (place.cena.roupa) drawRoupa(c, place.cena.roupa, l, alt, T - place.cena.t0);
      if (o && o !== 'nada') drawObjeto(c, o, p ? (Math.abs(l.x - p.x) > 26 ? (l.x + p.x) / 2 : l.x + (l.x > p.x ? 30 : -30)) : l.x - 28, T - place.cena.t0, l, alt);
    }
    if (place.brinde && place.bg !== 'carro') { const pulo = Math.abs(Math.sin(T / 9)) * 14, bx = al ? al.x : place.lx, by = al ? al.y : 108; drawPresente(c, place.brinde, bx + (bx > 200 ? -16 : 16), by - (place.brinde === 'sapinho' ? 6 + pulo : 4)); }
    if (place.bg === 'carro' && place.novos) place.novos.slice(0, 6).forEach((id, i) => drawPresente(c, id, i % 2 ? 160 + (i >> 1) * 16 : 80 - (i >> 1) * 16, 106));
    if (place.curativo && place.bg === 'hospital') { R(c, place.lx + 6, 108 - PSC[st] * 9, 7, 3, '#f2c090'); R(c, place.lx + 8, 108 - PSC[st] * 9, 3, 3, '#fff'); }
    if (place.pans) { c.drawImage(ICON.pan, place.lx - 30, 94 + ((T >> 3) & 1) * 2, 16, 16); c.drawImage(ICON.pan, place.lx + 16, 94 + ((T >> 3) & 1 ? 0 : 2), 16, 16); }
  }
  if (typeof drawFesta === 'function') drawFesta(c);
  if (place.bg === 'piscina') {   // a água na cintura, e a boia boiando em cima dela
    R(c, 0, 90, 240, 22, 'rgba(58,168,216,.55)'); for (let x = (T >> 3) % 16; x < 240; x += 16) R(c, x, 90, 8, 1, '#c8f0fc');
    if (place.segura) {   // os dois braços da professora por baixo das costas e das pernas
      const y = 96 + Math.round(Math.sin(T / 22));
      [[100, 126], [96, 152]].forEach(([de, ate]) => { for (let i = 0; i <= 20; i++) { const u = i / 20; R(c, Math.round(de + (ate - de) * u) - 2, Math.round(80 + (y - 80) * Math.min(1, u * 1.6)) - 2, 5, 5, '#d8a684'); } R(c, ate - 3, y - 3, 8, 5, '#e9b894'); });
      for (let i = 0; i < 5; i++) R(c, 112 + i * 14 + ((T >> 4) % 3), y + 5 + (i % 2) * 3, 10, 1, '#c8f0fc');
    }
  }
  if (place.borda) naBorda(c);
  c.restore();
  box(c, 0, 112, W, 48);
}
// sentada na borda (de frente), batendo os pezinhos na água
function naBorda(c) {
  const st = curStage(), x = Math.round(Math.min(190, Math.max(60, place.lx - 8))), y = 82, ch = Math.round(Math.sin(T / 5) * 3);
  R(c, x - 34, y, 68, 7, '#eef4f8'); R(c, x - 34, y, 68, 2, '#ffffff'); R(c, x - 34, y + 7, 68, 3, '#9ab8c8');
  c.save(); c.beginPath(); c.rect(0, 0, W, y + 2); c.clip();
  lili(c, x, y + [2, 6, 10, 13, 16, 18, 20, 22][st], PSC[st], { pose: 'front', swim: 'biquini' });
  c.restore();
  [[-8, ch], [3, -ch]].forEach(([dx, d]) => { R(c, x + dx, y + 1, 5, 17 + d, P.skin); R(c, x + dx + 4, y + 1, 1, 17 + d, P.skinSh); R(c, x + dx - 1, y + 16 + d, 7, 4, P.skin); });
  R(c, x - 24, y + 17, 48, 13, 'rgba(58,168,216,.6)'); R(c, x - 20, y + 17, 40, 1, '#c8f0fc');
  for (let i = 0; i < 10; i++) { const p = (T + i * 5) % 20; R(c, x + (i % 2 ? 1 : -1) * (8 + (i % 5) * 3), Math.round(y + 17 - Math.sin(p / 20 * Math.PI) * 11), 2, 2, i % 3 ? '#ffffff' : '#a8e4fc'); }
}
async function casaDoce(d) {
  town.busy = true;
  const i = await choose(['Entrar em casa', 'Ficar na rua'], { cols: 1, prompt: 'Minha casa' });
  if (i === 0) {
    await fadeTo(1); place.bg = 'casa'; place.actors = [actor('papaleco', 40), actor('mamaleca', 100)]; place.hideLili = false; place.working = false; place.lx = 190; mode = 'place'; await fadeTo(0);
    try { await PLACES.casa(); } catch (e) { limparTela(e); }
    await flushAch(); save();
    await fadeTo(1); mode = 'town'; await fadeTo(0); town.busy = false;
    await askHome(); return;
  }
  town.busy = false; town.ty = d.y + 2; town.py = town.ty * 16;
}
// ninguém nem nada do lugar anterior aparece na chegada
function lugarLimpo() { place._ult = null; place.naPorta = FRENTE[place.bg] ? place.bg : null; place.falaChegada = null; place.actors = []; place.mood = null; place.anim = null; place.curativo = false; place.urso = false; place.chapeu = null; }
async function visitInside(id) {
  const keep = { bg: place.bg, actors: place.actors, lx: place.lx };
  S.visited = S.visited || {}; S.visited[id] = 1; marcar('v_' + id);
  await fadeTo(1);
  place.bg = id; lugarLimpo(); place.hideLili = false; place.pose = 'idle'; place.lx = 190; place.hop = false; place.pans = false; place.reading = false; place.working = false; mode = 'place';
  fadeTo(0);
  try { await PLACES[id](); } catch (e) { limparTela(e); }
  await flushAch(); save();
  await fadeTo(1);
  place.bg = keep.bg; place.actors = keep.actors; place.lx = keep.lx; place.hop = false; mode = 'place';
  await fadeTo(0);
}
// desenha um sprite (feito em escala 2) com outra escala, sem borrar: vai para uma tela auxiliar e volta sem suavização
const _off = document.createElement('canvas'); _off.width = 140; _off.height = 130;
function drawSized(c, x, y, k, fn) {
  if (k === 2) { c.save(); c.translate(x, y); c.scale(2, 2); fn(c); c.restore(); return; }
  const o = _off.getContext('2d'); o.clearRect(0, 0, 140, 130); o.save(); o.translate(70, 120); o.scale(2, 2); fn(o); o.restore();
  const r = k / 2, sm = c.imageSmoothingEnabled; c.imageSmoothingEnabled = false;
  c.drawImage(_off, 0, 0, 140, 130, Math.round(x - 70 * r), Math.round(y - 120 * r), Math.round(140 * r), Math.round(130 * r));
  c.imageSmoothingEnabled = sm;
}
// escala da Lilívia (e dos amigos da idade dela) nos lugares: cresce até o tamanho dos adultos
const PSC = [1.0, 1.1, 1.5, 1.6, 1.5, 1.48, 1.7, 1.66];   // ela cresce, mas não passa dos adultos
const PSP = [1.0, 1.1, 1.5, 1.6, 1.8, 1.9, 2, 2];   // amigos
async function enterPlace(d) {
  town.busy = true;
  if (d.id === 'casa') { town.busy = false; await casaDoce(d); return; }
  grant('passeio'); if (S) { S.visited = S.visited || {}; S.visited[d.id] = 1; marcar('v_' + d.id); }
  await fadeTo(1);
  place.bg = d.id; lugarLimpo(); place.hideLili = false; place.pose = 'idle'; place.lx = 190; place.hop = false; place.pans = false; place.reading = false; place.working = false;
  mode = 'place';
  await chegada(d.id, false); fadeTo(0);
  try { await PLACES[d.id](); await contarChegada(); } catch (e) { limparTela(e); }
  await flushAch();
  save();
  await fadeTo(1);
  mode = 'town'; town.tx = d.x; town.ty = d.y + 1; town.px = town.tx * 16; town.py = town.ty * 16; town.dir = 'down'; town.moving = 0;
  await fadeTo(0);
  town.busy = false;
}
function starsFor(id, n) {
  const now = Date.now(); if ((S.cool[id] || 0) > now) return 0;
  S.cool[id] = now + 20 * 60000; S.stars += n; return n;
}
async function rewardStars(id, n) { const g = starsFor(id, n); if (g) { sfx('good'); await say('Lilívia ganhou ' + g + (g === 1 ? ' estrelinha' : ' estrelinhas') + '! ★'); } }
const BOOKS = [
  { t: 'A Estrelinha Sonolenta', p: ['Era uma vez uma estrelinha que não queria dormir. Ela pulava de nuvem em nuvem.', 'A Lua cantou bem baixinho, e a estrelinha fechou os olhinhos. Fim!'] },
  { t: 'O Coelhinho da Maçã', p: ['O coelhinho Tito achou uma maçã vermelhinha. Crec, crec!', 'Ele dividiu com todos os amigos. Barriguinha cheia, coração feliz. Fim!'] },
  { t: 'A Bailarina de Laço Verde', p: ['A pequena bailarina amava dançar com seu lacinho verde.', 'Ela girou, girou, e todas as flores giraram junto. Todo mundo aplaudiu. Fim!'] }
];
// ----- cozinhar -----
const RECIPES_V = [
  { n: 'Bolo de chocolate', i: ['flour', 'egg', 'milk', 'choc'], ic: 'sweet' }, { n: 'Pão de queijo', i: ['flour', 'egg', 'milk', 'egg'], ic: 'cookie' },
  { n: 'Macarronada', i: ['flour', 'drop', 'apple'], ic: 'apple' }, { n: 'Panqueca', i: ['flour', 'egg', 'milk'], ic: 'cookie' },
  { n: 'Sopinha', i: ['apple', 'drop', 'fish'], ic: 'drop' }, { n: 'Salada de frutas', i: ['apple', 'grapes', 'drop'], ic: 'grapes' },
  { n: 'Peixinho assado', i: ['fish', 'apple', 'drop'], ic: 'fish' }, { n: 'Pudim', i: ['egg', 'milk', 'sweet', 'choc'], ic: 'sweet' }
];
const RECIPES_T = [
  { n: 'Brigadeiro', i: ['choc', 'milk', 'sweet'], ic: 'choc' }, { n: 'Beijinho', i: ['milk', 'sweet', 'cookie'], ic: 'sweet' },
  { n: 'Cupcake', i: ['flour', 'egg', 'milk', 'cupcake'], ic: 'cupcake' }, { n: 'Biscoitinho', i: ['flour', 'egg', 'choc', 'cookie'], ic: 'cookie' },
  { n: 'Torta de limão', i: ['cookie', 'milk', 'drop'], ic: 'sweet' }, { n: 'Mousse choc.', i: ['choc', 'egg', 'milk', 'choc'], ic: 'choc' }
];
const RECIPES_N = [
  { n: 'Açaí com frutas', i: ['acai', 'apple', 'grapes'], ic: 'acai' }, { n: 'Açaí leite ninho', i: ['acai', 'milk', 'cookie'], ic: 'acai' },
  { n: 'Açaí na tigela', i: ['acai', 'choc', 'sweet', 'grapes'], ic: 'acai' }, { n: 'Sorvete de frutas', i: ['milk', 'apple', 'grapes'], ic: 'grapes' }
];
async function cookMenu(list, who, verb, ach, starId, fx) {
  const i = await choose(list.map(r => r.n).concat(['Voltar']), { cols: 2, prompt: 'O que vamos ' + verb + '?' });
  if (i < 0 || i >= list.length) return;
  const r = list[i];
  marcar('cozinha'); await say('Vamos lá! Primeiro os ingredientes: ' + r.i.length + ' passos. Aperte A quando a barrinha estiver no verde!', { who });
  const hits = await timing({ theme: 'bolo', title: r.n.toUpperCase(), ings: r.i });
  add(Object.assign({ fome: 10 + hits * 4, diversao: 12 + hits * 3, carinho: 8 }, fx || {}, podeProvar(r.n) ? {} : { fome: 0, higiene: 0 })); grant(ach); grant('cozinha'); burst('heart', 4, place.lx, 70);
  await say(hits >= r.i.length - 1 ? r.n + ' ficou uma delícia! Todo mundo quis repetir.' : hits >= 1 ? r.n + ' ficou gostoso, só um pouquinho bagunçado!' : 'Ops, caiu tudo no chão! Mas foi muito divertido, e a gente limpa juntos.', { who });
  if (hits >= 1) await provar(r, who);
  const nota = hits >= r.i.length ? 3 : hits >= r.i.length / 2 ? 2 : 1, tinha = S.col.receita[r.n] || 0; if (nota > tinha) S.col.receita[r.n] = nota; if (!tinha) await say('Receita nova no caderno: ' + r.n + '! ' + '★'.repeat(nota));
  await rewardStars(starId, 1 + hits); await conferirColecao('receita');
  return hits >= 1 ? r.n : null;
}
// a idade manda na comida: até 6 meses só cheira (só leite); introdução alimentar aos 6, sem açúcar; fritura com 1 ano; açúcar aos 2
const idadeDoPrato = n => /bolo|pudim|brigadeiro|beijinho|cupcake|biscoit|torta|mousse|leite ninho|na tigela/i.test(n) ? 24 : /coxinha|pizza/i.test(n) ? 12 : 6;
const podeProvar = n => ageM() >= idadeDoPrato(n);
// o prato pronto na mesa e a Lilívia provando, de colherada (ou só cheirando)
async function provar(r, who) {
  const t0 = T; overlay = c => pratoPronto(c, r, T - t0);
  if (!podeProvar(r.n)) {
    try { sfx('good'); await say('Prontinho: ' + r.n.toLowerCase() + '! A Lilívia ainda não pode comer: só olhou e sentiu o cheirinho. Huuum!', { who }); } finally { overlay = null; }
    return;
  }
  const nham = setInterval(() => sfx('eat'), 900);
  try { sfx('good'); burst('heart', 4, 120, 40); await say('Prontinho: ' + r.n.toLowerCase() + '! A Lilívia ' + (/coxinha|queijo|brigadeiro|pizza|beijinho|biscoit|cupcake/i.test(r.n) ? 'pegou um pedacinho com a mãozinha' : 'pegou a colher') + '. Nham, nham!', { who }); }
  finally { clearInterval(nham); overlay = null; }
}
function pratoPronto(c, r, t) {
  const come = podeProvar(r.n), X = 120, vai = (t % 48) / 48, sobe = vai < .5 ? vai * 2 : 2 - vai * 2, falta = come ? Math.max(.25, 1 - t / 500) : 1;
  R(c, 0, 0, W, 112, '#f9e6b0'); R(c, 0, 80, W, 32, '#c89858'); R(c, 0, 80, W, 3, '#a87838');
  R(c, X - 18, 58, 36, 30, '#f7f4ee'); R(c, X - 18, 58, 36, 3, '#cfe0cc');
  c.save(); c.translate(X, 8); c.scale(3, 3); drawHead(c, 0, 0, { w: 16, h: 17, style: 'pig', pw: 4, ph: 6, mood: 'happy', bow: S.bow, eating: come && sobe > .7, closed: !come && (t % 90) > 45, t: T }); c.restore();
  const salada = r.n === 'Salada de frutas', acai = r.ic === 'acai', cores = salada ? ['#e8404a', '#f8c830', '#8a48b8', '#78c848', '#f88a30'] : ['#5a2a68', '#e8404a', '#f8f0d8', '#78c848'];
  if (salada || acai || r.ic === 'drop') {   // na tigela
    const q = Math.round(26 * falta); disc(c, X, 90, 34, 7, '#24243a'); disc(c, X, 90, 32, 6, acai ? '#4a1a58' : salada ? '#ffe8a0' : '#e8a848');
    for (let i = 0; i < q; i++) { const x = X - 26 + (i * 19) % 52, y = 84 + (i * 7) % 8; disc(c, x, y, 4, 3, '#24243a'); disc(c, x, y, 3, 2, cores[i % cores.length]); }
    for (let k = 0; k < 16; k++) { const m = 34 - Math.round(k * k / 14); R(c, X - m, 92 + k, m * 2 + 1, 1, k < 2 ? '#8ad0f0' : '#4a90d0'); }
  } else {   // no prato
    disc(c, X, 100, 40, 9, '#24243a'); disc(c, X, 100, 38, 8, '#ffffff'); disc(c, X, 99, 28, 5, '#e8f0f4');
    if (/pizza/i.test(r.n)) { disc(c, X, 90, 34, 12, '#24243a'); disc(c, X, 90, 32, 11, '#d8903c'); disc(c, X, 89, 27, 8, '#f8d870'); [[-16, -2], [-4, 3], [9, -3], [18, 2], [0, -5]].forEach(([a, b]) => disc(c, X + a, 89 + b, 4, 2, '#d8303a')); }
    else if (/coxinha/i.test(r.n)) { [-22, 0, 22].forEach(a => { for (let k = 0; k < 20; k++) { const m = Math.round(Math.min(11, 1 + k * .7) - Math.max(0, k - 16) * 2); R(c, X + a - m - 1, 80 + k, m * 2 + 2, 1, '#24243a'); R(c, X + a - m, 80 + k, m * 2, 1, k > 13 ? '#c87820' : '#e8a030'); } }); }
    else if (/queijo|brigadeiro|beijinho/i.test(r.n)) { const cor = /queijo/i.test(r.n) ? '#f0c050' : /briga/i.test(r.n) ? '#5a2e1a' : '#f8f4e8'; [[-20, 96], [0, 97], [20, 96], [-10, 86], [10, 86]].forEach(([a, y]) => { disc(c, X + a, y, 10, 8, '#24243a'); disc(c, X + a, y, 9, 7, cor); disc(c, X + a - 3, y - 3, 2, 2, '#ffffff'); }); }
    else if (/^Bolo/.test(r.n)) {   // bolo inteiro, com cobertura escorrendo e morango
      R(c, X - 29, 77, 58, 23, '#24243a'); R(c, X - 28, 78, 56, 21, '#8a5030'); R(c, X - 28, 87, 56, 3, '#f8d898'); R(c, X - 28, 78, 56, 6, '#4a2414');
      for (let k = 0; k < 7; k++) R(c, X - 25 + k * 8, 83, 4, 3 + (k % 3) * 2, '#4a2414');
      disc(c, X, 78, 28, 5, '#5a2e1a'); [-16, 0, 16].forEach(a => { disc(c, X + a, 74, 4, 4, '#e8303a'); R(c, X + a - 1, 69, 3, 2, '#48a848'); });
    } else big(c, r.ic, X - 16, 74, 4);
  }
  if (!come) {   // sem colher: só o cheirinho subindo até o nariz
    [-14, 2, 16].forEach((a, i) => { for (let k = 0; k < 20; k++) { const y = 74 - k - (t / 3 + i * 7) % 10; R(c, Math.round(X + a + Math.sin((k + t / 4) / 3 + i) * 3), Math.round(y), 2, 1, 'rgba(255,255,255,.9)'); } });
    return;
  }
  const hx = X + 30 - sobe * 28, hy = 86 - sobe * 38;   // a colher: da tigela até a boca
  for (let k = 0; k < 18; k++) R(c, Math.round(hx + k), Math.round(hy + k * .5), 3, 3, '#c8c8d8'); disc(c, hx, hy, 5, 3, '#e8e8f4'); if (vai < .55) disc(c, hx, hy - 2, 3, 2, cores[(t / 48 | 0) % cores.length]);
  disc(c, hx + 17, hy + 9, 5, 4, P.skin);
}
// ----- melodia, oração e terço -----
const PAI_NOSSO = 'Pai nosso, que estais no céu, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.';
const AVE_MARIA = 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.';
const GLORIA = 'Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.';
const MELODIA = [392, 392, 440, 494, 494, 440, 392, 330, 294, 330, 392, 392, 330, 294, 262, 0, 330, 330, 392, 440, 440, 392, 330, 294, 262, 294, 330, 294, 262, 196, 262, 0];
let tocando = 0;   // enquanto alguém canta, a música de fundo espera
async function playMelody(notes, step = 0.3) { tocando++; notes.forEach((f, i) => { if (f) tone(f, step * 0.95, 'square', 0.045, i * step); }); await wait(notes.length * step * 1000); tocando--; }
function drawRosary(c, n) {
  box(c, 76, 4, 88, 86, { fill: '#fffaf0' });
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 10, x = 120 + Math.cos(a) * 28, y = 34 + Math.sin(a) * 24; disc(c, x, y, 3, 3, i < n ? '#e8c050' : '#a8a8c0'); R(c, x - 1, y - 1, 1, 1, '#fff'); }
  R(c, 119, 66, 2, 16, '#8a5a38'); R(c, 114, 70, 12, 2, '#8a5a38'); R(c, 119, 58, 2, 8, '#c8a050');
}
async function terco() {
  await say('A Bisa pegou o terço com carinho: "Vem, Lilívia! Vamos rezar juntinhas, bem devagarzinho."', { who: 'BISA' });
  await say('Primeiro, o sinal da cruz: Em nome do Pai, e do Filho, e do Espírito Santo. Amém.', { who: 'BISA' });
  await say(PAI_NOSSO, { who: 'BISA' });
  let n = 0; overlay = c => drawRosary(c, n);
  for (n = 1; n <= 10; n++) { sfx('ok'); await say(n === 1 ? AVE_MARIA : 'Ave Maria, cheia de graça... (conta ' + n + ' de 10)', { who: 'BISA' }); }
  await say(GLORIA, { who: 'BISA' });
  overlay = null; add({ carinho: 30, sono: 5, diversao: 4 }); grant('terco'); burst('heart', 5, place.lx, 70);
  await say('A Bisa deu um beijinho na testa da Lilívia. "Que Nossa Senhora te abençoe, meu amor."', { who: 'BISA' });
}
async function rezar() {
  for (; ;) {
    const i = await choose(['Pai-Nosso', 'Ave-Maria', 'Rezar o terço', 'Mãezinha do Céu', 'Voltar'], { cols: 2, prompt: 'A Bisa ensina:' });
    if (i < 0 || i === 4) return;
    if (i === 0) { await say('"Juntinha as mãozinhas, filha." A Bisa ensinou o Pai-Nosso:', { who: 'BISA' }); await say(PAI_NOSSO, { who: 'BISA' }); add({ carinho: 18 }); grant('reza'); }
    else if (i === 1) { await say('Agora a Ave-Maria, devagarinho:', { who: 'BISA' }); await say(AVE_MARIA, { who: 'BISA' }); add({ carinho: 18 }); grant('reza'); }
    else if (i === 2) await terco();
    else { await say('A Bisa cantarolou "Mãezinha do Céu" bem baixinho, e a Lilívia ouviu atenta...', { who: 'BISA' }); await cantarMaezinha(); add({ carinho: 22, sono: 6 }); grant('reza'); burst('heart', 4, place.lx, 70); await say('Que paz! A música ficou tocando no coração.'); }
  }
}
// ----- histórias da Tia Tê -----
// história surpresa: primeiro as que ela ainda não ouviu
function novaHistoria() { const t = STORY_SETS.flatMap(s => s.list), n = t.filter(x => !(S.read && S.read[x[0]])); return pick(n.length ? n : t); }
async function contarHistoria(story, who = 'TIA TÊ') {
  place.reading = true; marcar('historia');
  await say('"' + story[0] + '"', { who: who + ' LENDO' });
  await say(story[1], { who: who + ' LENDO' });
  place.reading = false;
  S.read = S.read || {}; S.read[story[0]] = 1;
  add({ diversao: 18, carinho: 12, sono: -2 }); grant('tia_te'); burst('heart', 3, place.lx, 70);
  const n = Object.keys(S.read).length; if (n >= 10) grant('leitora10'); if (n >= 50) grant('leitora50'); if (n >= 100) grant('leitora100');
  await say(sortear('fimhist' + (ageM() < 12 ? 0 : ageM() < 84 ? 1 : 2), ageM() < 12 ? ['Lilívia ouviu tudo, de olhinhos arregalados!', 'Ela quis pegar a página com a mãozinha.', 'Um bocejo, um sorriso e fim da história.'] : ageM() < 84 ? ['Lilívia bateu palminhas! "De novo, de novo!"', '"E depois?" Ela sempre quer saber o que vem depois.', 'Ela virou a última página e fez "ahhh!"', '"Agora outra!" E já foi puxando o próximo livro.'] : ['"Eu adoro esse final", disse a Lilívia.', 'Ela ficou um tempo pensando na história.', '"Um dia eu escrevo a minha", disse ela.']) + '  (' + n + ' de ' + STORY_TOTAL + ' histórias)');
}
async function escolherHistoria() {
  for (; ;) {
    const i = await choose(STORY_SETS.map(s => s.name + ' (' + s.list.length + ')').concat(['Voltar']), { cols: 1, prompt: 'Qual coleção?' });
    if (i < 0 || i >= STORY_SETS.length) return;
    const list = STORY_SETS[i].list; let pg = 0;
    for (; ;) {
      const per = 5, items = list.slice(pg * per, pg * per + per).map(x => (S.read && S.read[x[0]] ? '* ' : '') + x[0]);
      if ((pg + 1) * per < list.length) items.push('Próxima página >'); if (pg > 0) items.push('< Página anterior'); items.push('Voltar');
      const k = await choose(items, { cols: 1, prompt: 'Página ' + (pg + 1) + ' de ' + Math.ceil(list.length / per) });
      if (k < 0 || items[k] === 'Voltar') break;
      if (items[k] === 'Próxima página >') { pg++; continue; }
      if (items[k] === '< Página anterior') { pg--; continue; }
      await contarHistoria(list[pg * per + k]);
    }
  }
}
// ----- aulas -----
function nivel(n, names) { return names[Math.min(names.length - 1, Math.floor(n / 2))]; }
async function lessonDone(key, names, aulaTxt) {
  S.lessons[key] = (S.lessons[key] || 0) + 1; const n = S.lessons[key];
  await say(aulaTxt + ' Nível: ' + nivel(n, names) + '. (aula ' + n + ')');
}
const WORDS = [['apple', 'APPLE'], ['ball', 'BALL'], ['book', 'BOOK'], ['star', 'STAR'], ['heart', 'HEART'], ['moon', 'MOON'], ['egg', 'EGG'], ['milk', 'MILK'], ['fish', 'FISH'], ['grapes', 'GRAPES'], ['sun', 'SUN'], ['cat', 'CAT'], ['dog', 'DOG'], ['flower', 'FLOWER'], ['cookie', 'COOKIE'], ['drop', 'WATER']];
async function quizIngles() {
  let hits = 0; const pool = WORDS.slice().sort(() => Math.random() - 0.5);
  for (let q = 0; q < 5; q++) {
    const w = pool[q], opts = [w[1]]; while (opts.length < 3) { const o = pick(WORDS)[1]; if (!opts.includes(o)) opts.push(o); }
    opts.sort(() => Math.random() - 0.5);
    overlay = c => { box(c, 70, 4, 100, 98, { fill: '#2a5a48', inner: '#2a5a48' }); Font.draw(c, 'What is this?', 120 - (Font.width('What is this?') >> 1), 12, '#ffffff'); big(c, w[0], 100, 34, 5); };
    const a = await choose(opts, { cols: 3, cancel: false, prompt: 'Teacher Luh pergunta' });
    overlay = null;
    if (opts[a] === w[1]) { hits++; sfx('good'); burst('star', 3, 120, 60); await say('Very good! ' + w[1] + ' = ' + (w[0] === 'drop' ? 'água' : w[0] === 'apple' ? 'maçã' : 'isso mesmo!') , { who: 'TEACHER LUH' }); }
    else { sfx('miss'); await say('Almost! It is ' + w[1] + '. Let us try again later!', { who: 'TEACHER LUH' }); }
  }
  return hits;
}
// os roteiros dos outros lugares ficam em acoes.js
const PLACES = {
  async bisavo() {
    place.actors = [actor('bisavo', 50)];
    await say('Ai, que alegria! A minha bisneta mais linda chegou! Olha o Biso ali no quadro, sorrindo pra você.', { who: 'BISA' });
    await casaDaBisa();
  }

};
var c; // evita erro de variável solta

// ---------- minijogo de timing ----------
let mini = null;
function markerPos(now) { const x = ((now - mini.t0) * mini.speed) % 2; return x < 1 ? x : 2 - x; }
async function timing({ theme, rounds = 4, title, ings, inst }) {
  if (ings) rounds = ings.length;
  const st = curStage();
  const calma = !S.desafio, zw = [0.15, 0.14, 0.13, 0.12, 0.11, 0.1, 0.095, 0.095][st] * (calma ? 1.15 : 1);
  mini = { theme, title, ings, inst, rounds, round: 0, hits: 0, zone: 0.5, zw, speed: (0.0008 + Math.min(st, 5) * 0.0001) * (calma ? 0.65 : 1), t0: performance.now(), res: null, done: false, color: theme === 'unhas' ? NAILS[S._nailPick] : null };
  overlay = drawMini;
  for (let r = 0; r < rounds; r++) {
    mini.round = r; mini.res = null; mini.zone = mini.zw + Math.random() * (1 - 2 * mini.zw);   // o verde cabe inteiro dentro da barra mini.t0 = performance.now();
    await nextPress();
    const hit = Math.abs(markerPos(performance.now()) - mini.zone) <= zw;
    mini.res = hit ? 'ok' : 'miss'; if (hit) mini.hits++;
    sfx(hit ? 'good' : 'miss'); if (hit) burst('star', 3, 120, 60);
    await wait(650);
  }
  mini.done = true; const h = mini.hits; await wait(200); overlay = null; mini = null;
  return h;
}
// a aula de música de perto: a professora e a Lilívia com o instrumento escolhido nas mãos
function aulaDeMusica(c, m) {
  const toca = m.res === 'ok' || m.done, b = (T >> (toca ? 2 : 4)) & 1, X = 142, mao = (x, y) => { disc(c, x, y, 5, 4, P.skin); R(c, x - 4, y + 3, 9, 1, P.skinSh); };
  R(c, 0, 0, W, 112, '#efe2fa'); R(c, 0, 86, W, 26, '#b898d8'); R(c, 0, 84, W, 3, '#8a68b0');
  retrato(c, 'grazy', 36, 110, 1.6, { wave: toca });
  disc(c, X, 108, 46, 7, '#fbe3ea');
  R(c, X - 18, 62, 36, 30, '#f7f4ee'); R(c, X - 18, 62, 36, 3, '#cfe0cc'); [-18, 6].forEach(a => { R(c, X + a, 92, 12, 14, P.skin); R(c, X + a - 1, 103, 14, 5, P.skinSh); });
  c.save(); c.translate(X, 14); c.scale(3, 3); drawHead(c, 0, 0, { w: 16, h: 17, style: 'pig', pw: 4, ph: 6, mood: m.res === 'miss' ? 'sad' : 'happy', bow: S.bow, t: T }); c.restore();
  const i = m.inst;
  if (i === 'FLAUTA') {   // atravessada na boca, com os furinhos e as duas mãos
    R(c, X - 6, 53, 62, 9, '#24243a'); R(c, X - 5, 54, 60, 7, '#d8a860'); R(c, X - 5, 54, 60, 2, '#f8d898'); R(c, X + 50, 52, 7, 11, '#a87838');
    for (let k = 0; k < 5; k++) disc(c, X + 10 + k * 8, 57, 2, 2, '#5a3a1a'); mao(X + 14, 63 + b); mao(X + 36, 63 + (1 - b));
  } else if (i === 'VIOL\u00c3O') {
    disc(c, X - 8, 82, 24, 20, '#24243a'); disc(c, X - 8, 82, 22, 18, '#c88a48'); disc(c, X + 12, 74, 15, 13, '#c88a48'); disc(c, X - 2, 79, 7, 7, '#3a2414');
    for (let k = 0; k < 40; k++) R(c, X + 20 + k, 70 - Math.round(k * .55), 2, 7, '#7a4a24'); R(c, X + 58, 44, 11, 11, '#5a3418');
    for (let k = 0; k < 3; k++) for (let j = 0; j < 70; j += 2) R(c, X - 24 + j, 88 - Math.round(j * .45) + k * 2, 2, 1, '#f8f0d8');
    mao(X - 2, 80 + b * 5); mao(X + 44, 57);
  } else if (i === 'TAMBOR') {
    disc(c, X, 100, 30, 9, '#a8242c'); R(c, X - 30, 78, 61, 22, '#d8343c'); disc(c, X, 78, 30, 9, '#24243a'); disc(c, X, 78, 28, 8, '#f8f0dc');
    for (let k = -3; k <= 3; k++) R(c, X + k * 9, 88, 2, 12, '#f8d040');
    [[-1, b], [1, 1 - b]].forEach(([l, v]) => { const hx = X + l * 30, hy = 62 + v * 8; for (let k = 0; k < 18; k++) R(c, hx - l * k, hy + Math.round(k * (v ? .85 : .35)), 3, 3, '#8a5a34'); disc(c, hx - l * 19, hy + (v ? 16 : 7), 4, 4, '#f8d040'); mao(hx, hy); });
  } else {   // piano (teclado de brinquedo)
    R(c, X - 52, 72, 105, 30, '#24243a'); R(c, X - 50, 74, 101, 7, '#e8506a'); R(c, X - 50, 81, 101, 19, '#ffffff');
    for (let k = 1; k < 10; k++) R(c, X - 50 + k * 10, 81, 1, 19, '#9a9aac'); [1, 2, 4, 5, 6, 8, 9].forEach(k => R(c, X - 53 + k * 10, 81, 6, 11, '#1c1c28'));
    mao(X - 24 + (toca ? ((T >> 3) % 3) * 6 : 0), 82 + b * 6); mao(X + 26 - (toca ? ((T >> 3) % 3) * 6 : 0), 82 + (1 - b) * 6);
  }
  for (let k = 0; k < (toca ? 6 : 2); k++) c.drawImage(ICON.note, 72 + ((k * 31 + T) % 150), Math.round(44 - ((T + k * 17) % 44)), 11, 11);
}
// a Lilívia de perto, sentada no chão, batucando nas panelas da Bisa com duas colheres de pau
function batucada(c, m) {
  const forte = m.res === 'ok' || m.done, v = forte ? 2 : 4, b = (T >> v) & 1, X = 138;
  R(c, 0, 0, W, 112, '#f6e0a8'); for (let x = 0; x < W; x += 12) for (let y = 66; y < 84; y += 9) R(c, x + ((y / 9) & 1) * 6, y, 6, 9, '#e8cc88');
  R(c, 0, 84, W, 28, '#c07048'); for (let x = 0; x < W; x += 24) R(c, x, 84, 12, 28, '#b06440');
  retrato(c, 'bisavo', 34, 110, 1.6, { wave: forte });
  R(c, X - 18, 60, 36, 32, '#f7f4ee'); R(c, X - 18, 60, 36, 3, '#cfe0cc');
  c.save(); c.translate(X, 12); c.scale(3, 3); drawHead(c, 0, 0, { w: 16, h: 17, style: 'pig', pw: 4, ph: 6, mood: m.res === 'miss' ? 'sad' : 'happy', bow: S.bow, t: T }); c.restore();
  [-1, 1].forEach((l, i) => {
    const bate = i === b, px = X + l * 30, treme = bate && forte ? ((T & 1) ? 1 : -1) : 0, y = 90 + treme;
    disc(c, px, 106, 24, 5, 'rgba(60,30,20,.3)'); R(c, px - 22, y, 45, 16, '#24243a'); R(c, px - 21, y + 1, 43, 14, '#9aa4b8'); R(c, px - 21, y + 1, 7, 14, '#c8d2e0'); R(c, px + l * 22 - 5, y + 4, 11, 4, '#606a7a'); disc(c, px, y, 22, 5, '#24243a'); disc(c, px, y, 20, 4, '#c8d2e0');
    const mx = X + l * 22, my = bate ? 72 : 60, tx = px + l * 2, ty = bate ? y - 3 : 56;   // a colher desce e sobe
    for (let k = 0; k <= 18; k++) R(c, Math.round(mx + (tx - mx) * k / 18) - 2, Math.round(my + (ty - my) * k / 18) - 2, 4, 4, '#a8703c');
    disc(c, tx, ty, 5, 4, '#c89050'); disc(c, mx, my, 5, 5, P.skin);
    if (bate) { [[-16, -8], [16, -8], [0, -13], [-9, -12], [9, -12]].forEach(([dx, dy]) => R(c, tx + dx, ty + dy, 3, 3, '#ffffff')); if (forte) Font.draw(c, i ? 'TCHA!' : 'BUM!', px - 12, 38, '#c8303a', '#ffffff'); }
  });
}
function drawMini(c) {
  const m = mini; if (!m) return;
  const prog = m.hits, done = m.done;
  if (m.theme === 'bolo') {
    const ing = (m.ings || ['egg', 'flour', 'milk', 'choc'])[m.round % (m.ings ? m.ings.length : 4)];
    disc(c, 120, 92, 24, 9, '#e8e0d0'); R(c, 96, 78, 48, 14, '#e8e0d0'); disc(c, 120, 78, 24, 5, '#c8c0b0');
    disc(c, 120, 78, 21, 4, ['#f6e8c0', '#f6e0a0', '#f0d080', '#c89050'][Math.min(3, prog)]);
    if (!done && m.res === null) big(c, ing, 112, 24 + (Math.sin(T / 8) * 3), 2);
    if (m.res === 'ok') big(c, ing, 112, 52 + ((T % 20)), 2);
    if (done && prog >= 3) { R(c, 104, 56, 32, 10, '#e0a060'); R(c, 106, 48, 28, 10, '#f6a6c4'); R(c, 119, 42, 3, 6, '#e84a4a'); }
  }
  if (m.theme === 'gol' || m.theme === 'defesa') desenhaLance(c, m);
  if (m.theme === 'natacao') {
    const x = 34 + (prog + (m.res === 'ok' ? 0.5 : 0)) * 34, y = 78 + Math.round(Math.sin(T / 9) * 1.5);
    c.save(); c.translate(x, y + 6); c.scale(2, 2);
    const sw = (T >> 3) & 1; R(c, -14, -5 + sw * 3, 4, 8, P.skin); R(c, 11, -5 + (1 - sw) * 3, 4, 8, P.skin);
    drawHead(c, 0, -17, { w: 16, h: 17, style: 'pig', pw: 4, ph: 6, mood: 'happy', bow: S.bow, t: T });
    c.restore();
    R(c, 0, y + 8, 240, 30, 'rgba(58,168,216,.65)');
    R(c, 214, 70, 3, 40, '#fff'); R(c, 214, 70, 12, 6, '#e84a4a');
  }
  if (m.theme === 'perninha') {   // de lado, segurando a prancha: cada acerto é um chute e um pedaço de piscina
    const x = 44 + (prog + (m.res === 'ok' ? 0.5 : 0)) * 28, y = 76 + Math.round(Math.sin(T / 9) * 1.5), forte = m.res === 'ok', ch = Math.sin(T / (forte ? 2 : 6)) * (forte ? 9 : 5);
    [[-ch, P.skinSh], [ch, P.skin]].forEach(([d, cor]) => { for (let i = 0; i < 22; i++) { const k = i / 22, yy = Math.round(y + 2 - d * k); R(c, Math.round(x - 14 - i), yy, 2, 7, cor); } R(c, Math.round(x - 40), Math.round(y + 3 - d), 7, 6, cor); });
    disc(c, x - 4, y + 9, 14, 7, P.skin); R(c, Math.round(x - 15), y + 5, 8, 10, '#f04a8a'); R(c, Math.round(x - 1), y + 4, 5, 10, '#f04a8a');
    R(c, x + 6, y + 8, 22, 5, P.skin); R(c, x + 22, y + 11, 24, 7, '#f8d048'); R(c, x + 22, y + 11, 24, 2, '#fbe8a0');
    c.save(); c.translate(x + 10, y - 22); c.scale(2, 2); drawHead(c, 0, 0, { w: 16, h: 17, style: 'pig', pw: 4, ph: 6, mood: m.res === 'miss' ? 'sad' : 'happy', bow: S.bow, t: T }); c.restore();
    R(c, 0, y + 12, 240, 28, 'rgba(58,168,216,.6)'); for (let i = (T >> 2) % 14; i < 240; i += 14) R(c, i, y + 12, 7, 1, '#c8f0fc');
    for (let i = 0; i < (forte ? 16 : 6); i++) { const p = (T * 2 + i * 7) % 24; R(c, Math.round(x - 38 - (i % 5) * 5 - p / 3), Math.round(y + 10 - Math.sin(p / 24 * Math.PI) * (forte ? 30 : 14)), 3, 3, i % 3 ? '#ffffff' : '#a8e4fc'); }
    if (forte) Font.draw(c, 'CHUÁ!', Math.max(4, x - 54), y - 22, '#ffffff');
    R(c, 214, 70, 3, 40, '#fff'); R(c, 214, 70, 12, 6, '#e84a4a');
  }
  if (m.theme === 'musica') aulaDeMusica(c, m);
  if (m.theme === 'panelas') batucada(c, m);
  if (m.theme === 'danca') {
    for (let i = 0; i < 5; i++) { const yy = 14 + ((T * 0.8 + i * 22) % 70), xx = 40 + i * 36; c.drawImage(ICON.note, xx, Math.round(yy), 12, 12); }
  }
  if (m.theme === 'tummy') {
    R(c, 0, 0, W, 112, '#f6e6d0'); disc(c, 120, 92, 92, 18, '#8fc8e8'); disc(c, 120, 90, 80, 14, '#bfe0f4');
    const sobe = m.res === 'ok' || done ? -6 : Math.round(Math.sin(T / 10) * 2) + 2;
    drawSized(c, 120, 96 + sobe, 1.6, cc => drawCrawler(cc, 0, 0, { t: T, mood: m.res === 'miss' ? 'sad' : 'happy', bow: S.bow }));
    c.drawImage(ICON.star, 40, 60 + Math.round(Math.sin(T / 9) * 3), 12, 12);
  }
  if (m.theme === 'mamada') {
    R(c, 0, 0, W, 112, '#fbe3ee'); disc(c, 120, 58, 52, 48, '#fff4f8');
    drawSized(c, 108, 108, 1.7, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 1 }, PEOPLE.mamaleca, { wave: false, arms: 'hold' })));
    drawSized(c, 138, 76, 0.55, cc => drawBaby(cc, 0, 0, { t: T, mood: m.res === 'miss' ? 'sad' : 'happy', bow: S.bow }));
    if (m.res === 'ok' || done) c.drawImage(ICON.heart, 160, 24 - ((T >> 2) % 6), 12, 12);
  }
  if (m.theme === 'injecao') {
    R(c, 0, 20, 150, 34, P.skin); R(c, 0, 50, 150, 4, P.skinSh); R(c, 0, 16, 40, 42, '#8fb8a0');
    const perto = done || m.res === 'ok' ? 0 : 16 + Math.round(Math.sin(T / 8) * 4), x = 108 + perto;
    R(c, x, 36, 14, 2, '#8a8aa8'); R(c, x + 14, 31, 46, 12, '#383848'); R(c, x + 15, 32, 44, 10, '#e8f4fc'); R(c, x + 15, 36, 26, 6, '#f6a6c4'); R(c, x + 60, 35, 14, 4, '#8a8aa8'); R(c, x + 72, 29, 4, 16, '#383848');
    if (done || m.res === 'ok') { R(c, 102, 30, 16, 8, '#f2c090'); R(c, 107, 31, 6, 6, '#fff'); }
  }
  if (m.theme === 'unhas') {
    R(c, 0, 0, 240, 112, '#fbe3ee');
    R(c, 70, 52, 100, 62, P.skin); R(c, 70, 52, 100, 4, P.skinSh);
    const lens = [26, 34, 38, 34, 26], xs = [76, 98, 120, 142, 164];
    for (let i = 0; i < 5; i++) {
      const hgt = lens[i]; R(c, xs[i] - 2, 52 - hgt, 16, hgt + 2, P.skin); R(c, xs[i] - 2, 52 - hgt, 16, 2, P.skinSh);
      const painted = i < prog || done; R(c, xs[i], 52 - hgt + 2, 12, 9, painted ? m.color : '#f8d8c8'); if (painted) R(c, xs[i] + 2, 52 - hgt + 3, 3, 2, 'rgba(255,255,255,.6)');
    }
    if (!done && m.round < 5) { const i = m.round; big(c, 'polish', xs[i] - 2, 52 - lens[i] - 20 + Math.round(Math.sin(T / 6) * 2), 2); }
  }
  // barra de timing
  box(c, 0, 112, W, 48, { fill: '#f0f0f8' });
  Font.draw(c, m.title, (W - Font.width(m.title)) >> 1, 118, '#303040');
  R(c, 20, 134, 200, 12, '#383848'); R(c, 21, 135, 198, 10, '#dcdce6');
  const zx = 21 + (m.zone - m.zw) * 198, zwid = Math.round(m.zw * 2 * 198);
  R(c, Math.round(zx), 135, zwid, 10, m.res === 'miss' ? '#e8a0a0' : '#7ad06a');
  const mp = m.res !== null || m.done ? (m._last || 0) : markerPos(performance.now());
  if (m.res === null && !m.done) m._last = mp;
  const mx = Math.round(21 + (m.res === null ? mp : m._last) * 198);
  R(c, mx - 1, 131, 3, 18, '#e84a4a'); R(c, mx - 2, 131, 5, 2, '#e84a4a');
  for (let i = 0; i < m.rounds; i++) { c.drawImage(ICON.star, 20 + i * 11, 148, 8, 8); if (i >= m.hits + (m.round - m.hits) && i > m.round) { R(c, 20 + i * 11, 148, 8, 8, 'rgba(240,240,248,.75)'); } }
  const hint = m.res === 'ok' ? 'Muito bem!' : m.res === 'miss' ? 'Quase! Tente de novo!' : 'Aperte A no verde!';
  Font.draw(c, hint, 220 - Font.width(hint), 150, m.res === 'ok' ? '#2a8a3a' : '#6a6a88');
}

// ---------- ações de cuidado ----------
const TXT = {
  bottle: ['Glu glu glu... Lilívia mamou toda a mamadeira!', 'Que mamada gostosa! Barriguinha quentinha.'],
  apple: ['Crec, crec! Lilívia comeu a maçã.', 'Maçãzinha fresquinha! Lilívia fez uma carinha de feliz.'],
  grapes: ['Uvinhas doces! Lilívia comeu uma por uma.', 'Nham! As uvinhas sumiram do pratinho.'],
  acai: ['Açaí geladinho! Lilívia fez uma carinha de espanto de tão gostoso.', 'Hummm, açaí! A Tia Nany ia adorar ver isso.'],
  sweet: ['Nham, nham! Docinho é a coisa favorita dela.', 'Que docinho! Lilívia está com as bochechas sujinhas.']
};
async function comer(k) {
  const st = curStage(), n = S.needs;
  if (k === 'peito' || k === 'bottle') { await mamar(k === 'peito'); return; }
  if (k === 'agua') {
    if (mesAtual() < 6) { await say('Ainda não é hora de água: o leite já mata a sede. Na sede, é o peito.', { who: 'LELÊ' }); return; }
    A = { pose: 'front', prop: 'bottle', eating: true }; sfx('splash'); await wait(500); sfx('eat'); await wait(600); A = {};
    bebeuAgora(); add({ carinho: 4 }); passar(5); burst('bubble', 4, liliRect.x + 22, liliRect.y + 8); save();
    await say(pick(['Glub, glub! Água fresquinha. Passou a sede!', 'A Lilívia tomou a aguinha toda e fez "ah!".'])); return;
  }
  if (st === 0) { await say('A Lilívia ainda não pode: só olha e sente o cheirinho. Até os 6 meses é só leitinho!'); return; }
  if (k === 'grapes' && st < 2) { await say('As uvinhas precisam ser cortadinhas e ela ainda é pequena. Vamos esperar crescer!'); return; }
  if (k === 'sweet' && st < 2) { await say('Docinho só quando ela estiver maiorzinha, tá?'); return; }
  if (n.fome >= 97) { await say('Lilívia está de barriguinha cheia, não quer comer agora.'); return; }
  const comida = k === 'comida', hora = refeicaoDaHora();
  if (comida && S.beliscou !== null && S.min - S.beliscou < 90) { passar(10); sfx('miss'); await say('Lilívia empurrou o prato: beliscou agora há pouco e está sem fome. Tente daqui a pouco.', { who: 'MAMALECA' }); return; }
  if (k === 'sweet') {
    if (feito('doce') >= 2) { await say('Chega de docinho por hoje! Que tal uma fruta?'); return; }
    if (mesAtual() < 24) { await say('Antes dos 2 anos, nada de açúcar. Que tal uma fruta?', { who: 'LELÊ' }); return; }
    marcar('doce');
  }
  const eff = { comida: { fome: 45, carinho: 6, higiene: -6 }, bottle: { fome: 32, carinho: 8 }, apple: { fome: 22, higiene: -2 }, grapes: { fome: 18, diversao: 4, higiene: -3 }, acai: { fome: 28, diversao: 12, higiene: -9 }, sweet: { fome: 6, diversao: 24, carinho: 4, higiene: -5 } }[k];
  await aviaozinho(comida ? 'apple' : k); sfx('eat');
  // fora do lanche, fruta, açaí e doce são beliscada: não contam como refeição e tiram a fome
  beliscando = !comida && !(hora && hora[0] === 'lanche');
  add(eff); beliscando = false; if (!comida && !(hora && hora[0] === 'lanche')) S.beliscou = S.min;
  passar(comida ? 30 : 15);
  A = { pose: 'idle', hop: true }; burst('heart', 3, liliRect.x + 22, liliRect.y + 8); sfx('heart');
  await wait(600); A = {};
  if (k === 'bottle') grant('mamadeira'); if (k === 'apple' || k === 'grapes') grant('fruta'); if (k === 'sweet') grant('doce'); if (k === 'acai') grant('acai');
  await say(comida ? pick(['Arroz, feijão, legumes... raspou o pratinho!', 'Comidinha de verdade! Ela comeu quase tudo sozinha.']) : pick(TXT[k]));
}
async function comerMenu() {
  const m = mesAtual();
  const it = m < 6 ? [['Mamar no peito', 'peito'], ['Mamadeira', 'bottle'], ['Água', 'agua']]
    : (m < 24 ? [['Mamar no peito', 'peito']] : []).concat([['Água', 'agua'], ['Comidinha', 'comida']], m < 36 ? [['Mamadeira', 'bottle']] : [], [['Maçã', 'apple'], ['Uvinhas', 'grapes'], ['Açaí', 'acai'], ['Docinho', 'sweet']]);
  const i = await choose(it.map(x => x[0]), { cols: m < 6 ? 1 : 2 });
  if (i >= 0) await comer(it[i][1]);
}
async function brincar(k) {
  const st = curStage();
  if (k === 'fora') { await brincarFora(); return; }
  if (k === 'fases') { await fasesMenu(); return; }
  if (k === 'meus') { await meusBrinquedos(); return; }
  if (k === 'tummy') { await tummyTime(); return; }
  if (k === 'contraste') { await contraste(); return; }
  if (k === 'j') { const op = [['Cadê? Achou!', 'esconde'], ['Estourar bolhas', 'bolhas'], ['Cosquinha', 'cosquinha'], ['No ritmo', 'ritmo']].concat(ageM() >= 18 ? [['Pega-pega', 'pega']] : []), i = await choose(op.map(x => x[0]).concat(['Voltar']), { cols: 2, prompt: 'Jogar o quê?' }); if (i < 0 || i >= op.length) return; passar(20); const n = await jogarTipo(op[i][1]); burst('heart', 5, 150, 70); await say(sortear('fimjogo', ['Que farra! A Lilívia não parava de rir.', 'Mais uma? Ela topa todas!', 'Ufa! Hora de respirar... e brincar de novo.', 'A casa ficou cheia de risada.', 'Foi o melhor pedaço da tarde!', 'Ela pediu bis com o olhar.']) + (n ? '  (' + n + (n === 1 ? ' ponto)' : ' pontos)') : '')); return; }
  passar(30); if (k === 'livro') { marcar('leitura'); marcar('historia'); }
  if (k === 'danca' || k === 'bola' || k === 'radio') marcar(k);
  if (k === 'livro') {
    const b = pick(BOOKS); A = { pose: 'front', prop: 'book' };
    await say('Lilívia folheia o livro: "' + b.t + '"');
    for (const p of b.p) await say(p);
    A = {}; add({ diversao: 18, carinho: 8, sono: -2 }); grant('livro'); burst('heart', 4, 150, 70);
  } else if (k === 'danca') {
    if (st === 0) { await say('A bebê mexe os bracinhos no ritmo da musiquinha!'); }
    A = { pose: 'dance', hop: false };
    await say('Música! Lilívia começou a dançar!');
    const hits = await timing({ theme: 'danca', rounds: 5, title: 'DANCINHA' });
    A = { pose: 'dance', hop: true }; await wait(500); A = {};
    add({ diversao: 12 + hits * 5, carinho: 5, sono: -4 }); grant('danca'); burst('heart', 5, 150, 70);
    await say(hits >= 4 ? 'Que dancinha linda! Todo mundo bateu palmas!' : 'Lilívia rebolou, girou e riu muito!');
  } else if (k === 'tele') {
    A = { prop: 'tele', pose: 'up' }; sfx('good');
    await say('Lilívia brinca de Teletubbies! Oh-oh! Abraço em todo mundo!');
    A = {}; add({ diversao: 24, carinho: 8 }); grant('teletubbies'); burst('heart', 4, 150, 70);
  } else if (k === 'mm') {
    A = { prop: 'mm', pose: 'wave' }; sfx('good');
    await say('Lilívia faz a Minnie e o Mickey darem tchauzinho!');
    A = {}; add({ diversao: 24, carinho: 8 }); grant('mickey'); burst('heart', 4, 150, 70);
  } else if (k === 'violao') { await violao();
  } else if (k === 'radio') {
    A = { prop: 'radio', pose: 'dance' }; await say(pick(['O Papaleco ligou o radinho e uma musiquinha alegre encheu a sala.', 'Hora da música! A Lilívia balançou a cabecinha no ritmo.']));
    burst('note', 4, 150, 70); await playMelody(MELODIA.slice(0, 16), 0.24); A = {};
    add({ diversao: 20, carinho: 6 }); grant('danca'); burst('heart', 3, 150, 70);
    await say(st === 0 ? 'A bebê abriu um sorrisão e mexeu os pezinhos!' : 'Lilívia pediu bis: "De novo, de novo!"');
  } else if (k === 'bola') {
    const n = await bolaComAMao();
    add({ diversao: 18 + n, sono: -4, carinho: 4 }); burst('star', 4, 150, 70);
    await say(n >= 10 ? pick(['Dez toques sem deixar a bola quieta! Craque da família!', 'Pof, pof, pof! A bola quicou pela sala toda e a Lilívia gargalhou.']) : pick(['A bolinha pula, pula, pula! A Lilívia quer mais.', 'Pof, pof, pof! Lilívia foi buscar a bola atrás do sofá.']));
  } else if (k === 'blocos') {
    await jogoTorre(true);
  } else if (k === 'boneca') {
    A = { prop: 'boneca', pose: 'hug' }; sfx('heart');
    await comAMao({ dica: 'Embale a boneca com carinho!', area: () => ({ x: 40, y: 36, w: 170, h: 74 }), meta: 320, cor: '#f48ab4', som: 'heart', passo: (x, y) => { if (Math.random() < .12) burst('heart', 1, x, y - 6); }, desenho: (c, m) => desenhaMao(c, m.x, m.y) });
    await say(pick(['Lilívia fez cafuné na boneca e deu mamadeira de mentirinha. Shhh, a neném está dormindo.', 'A bonequinha ganhou um laçarote igual ao da Lilívia! "Mamãe", disse ela, bem baixinho.']));
    A = {}; add({ diversao: 22, carinho: 14 }); burst('heart', 4, 150, 70);
  } else if (k === 'bolhas') {
    const n = await jogoBolhas(); add({ diversao: 20, carinho: 4 }); burst('star', 4, 150, 70);
    await say(n >= 10 ? n + ' bolhas estouradas! A sala ficou cheirando a sabão.' : 'Bolinhas de sabão! A Lilívia quer pegar uma por uma.');
  }
}
async function brincarMenu() {
  const st = curStage();
  const it = [['Em família', 'familia'], ['Minijogos', 'j'], ['Fases e medalhas', 'fases'], [foraItem(), 'fora'], ...(temBrinquedo() ? [['Meus brinquedos', 'meus']] : []), ...(mesAtual() < 6 ? [['Tummy time', 'tummy']] : []), ...(mesAtual() < 4 ? [['Contraste', 'contraste']] : []), ['Ler livro', 'livro'], ['Dançar', 'danca'], ['Papaleco violão', 'violao'], ['Ouvir música', 'radio'], st >= 1 ? ['Bola', 'bola'] : ['Bola', 'x'], st >= 1 ? ['Blocos', 'blocos'] : ['Blocos', 'x'], st >= 2 ? ['Boneca', 'boneca'] : ['Boneca', 'x'], st >= 1 ? ['Teletubbies', 'tele'] : ['Teletubbies', 'x'], st >= 1 ? ['Minnie e Mickey', 'mm'] : ['Minnie e Mickey', 'x'], ['Bolhas de sabão', 'bolhas']].filter(x => x[1] !== 'x');
  const i = await choose(it.map(x => x[0]), { cols: 2, rows: 5 });
  if (i >= 0) await (it[i][1] === 'familia' ? emFamilia() : brincar(it[i][1]));
}
// ----- violão do Papaleco -----
function lyric(txt, who = 'PAPALECO') { dlg = { lines: Font.wrap(txt, 216).slice(0, 3), n: 999, total: 0, who }; dlg.total = dlg.lines.join('\n').length; dlg.n = dlg.total; }
const SONGS = {
  estrelinha: { n: 'Estrelinha', parts: [
    ['Brilha, brilha, estrelinha...', [262, 262, 392, 392, 440, 440, 392, 0]], ['Quero ver você brilhar!', [349, 349, 330, 330, 294, 294, 262, 0]],
    ['Lá no alto, no céu azul...', [392, 392, 349, 349, 330, 330, 294, 0]], ['Brilha, brilha, estrelinha...', [262, 262, 392, 392, 440, 440, 392, 0]]] },
  lilivia: { n: 'Canção da Lilívia', parts: [
    ['Lilívia, Lilívia, minha pequena flor...', [262, 330, 392, 330, 262, 294, 330, 0]], ['Cresce devagarinho, cheia de amor...', [349, 330, 294, 330, 392, 349, 330, 0]],
    ['Papai e mamãe estão aqui...', [392, 440, 392, 349, 330, 294, 262, 0]], ['Dorme bem, meu bem, sonha com o céu.', [330, 294, 262, 294, 330, 392, 262, 0]]] },
  nova: { n: 'Música nova do Papaleco', parts: [
    ['Olha quem chegou fazendo o dia clarear...', [330, 330, 392, 440, 392, 330, 294, 0]], ['Passinho no chão, riso solto pelo ar...', [294, 294, 349, 392, 349, 294, 262, 0]],
    ['Se o mundo é grande, eu vou junto com você...', [392, 440, 494, 440, 392, 349, 392, 0]], ['Minha canção mais bonita é te ver.', [440, 392, 349, 330, 294, 330, 262, 0]]] }
};
async function violao(qual) {
  const st = curStage(), nomes = ['estrelinha', 'lilivia', 'nova'];
  const j = qual ? nomes.indexOf(qual) : await choose(['Estrelinha', 'Canção da Lilívia', 'Música nova do Papaleco', 'Voltar'], { cols: 1, rows: 4, prompt: 'Qual música?' });
  if (j < 0 || j > 2) return;
  const song = SONGS[nomes[j]];
  marcar('violao'); A = { prop: 'violao', nopanel: true, pose: st === 0 ? undefined : 'dance' };
  if (j === 2) await say('O Papaleco é cantor e compositor: está fazendo uma música nova, e a primeira a ouvir é ela.', { who: 'PAPALECO' });
  await say(pick(['O Papaleco pegou o violão, afinou as cordas e sorriu: "Essa é pra você, Lilívia."', 'Plim, plom, plim... O Papaleco sentou com o violão e começou a cantar bem baixinho.']), { who: 'PAPALECO' });
  for (const [txt, notes] of song.parts) { lyric(txt); burst('note', 2, 80, 60); await playMelody(notes, 0.3); }
  dlg = null; burst('heart', 6, 150, 70); sfx('heart');
  A = {}; add({ carinho: 34, diversao: 12, sono: 5 }); grant('violao'); grant('papaleco');
  await say(pick(['A Lilívia bateu palminhas e pediu mais: "Mais, mais!"', 'Lilívia ficou olhando o papai cantar, de olhinhos brilhando.', 'No final, o Papaleco ganhou um beijinho e um abraço apertado.']));
}

// ----- pescaria de verdade -----
let pesca = null;
const rodTip = { x: 86, y: 38 }, bobber = { x: 62, y: 80 };
function drawPesca(c) {
  const p = pesca; if (!p) return;
  const by = bobber.y + (p.state === 'bite' ? 3 + ((T >> 1) & 1) * 2 : Math.round(Math.sin(T / 10)));
  c.strokeStyle = 'rgba(250,250,250,.9)'; c.lineWidth = 1; c.beginPath(); c.moveTo(rodTip.x, rodTip.y); c.lineTo(bobber.x + 2, by); c.stroke();
  for (let i = 0; i < 12; i++) R(c, 100 - i * 1.4 + 0, 82 - i * 3.7, 3, 3, '#7a4a22');
  R(c, bobber.x, by, 5, 3, '#e84a4a'); R(c, bobber.x + 1, by - 2, 3, 2, '#ffffff');
  const rip = (T >> 3) % 4; disc(c, bobber.x + 2, by + 3, 6 + rip * 2, 2 + (rip >> 1), 'rgba(255,255,255,.35)');
  if (p.state === 'bite') { const fx0 = bobber.x + 2 + Math.sin(T / 5) * 4; disc(c, fx0, by + 14, p.fish.len * 0.7, p.fish.h * 0.7, 'rgba(30,60,100,.45)'); R(c, bobber.x + 3, by - 18, 3, 9, '#e84a4a'); R(c, bobber.x + 3, by - 7, 3, 3, '#e84a4a'); }
  if (p.state === 'caught') { const k = Math.min(1, (performance.now() - p.t0) / 500), yy = 80 - Math.sin(k * Math.PI) * 38; c.save(); c.translate(p.x0 + (150 - p.x0) * k, yy); c.scale(2, 2); drawFishBig(c, 0, 0, p.fish, -1, T); c.restore(); }
  box(c, 0, 112, W, 48, { fill: '#f0f0f8' });
  Font.draw(c, 'PESCARIA', (W - Font.width('PESCARIA')) >> 1, 117, '#303040');
  Font.wrap(p.msg, 216).slice(0, 2).forEach((l, i) => Font.draw(c, l, (W - Font.width(l)) >> 1, 130 + i * 11, p.state === 'caught' ? '#2a8a3a' : p.state === 'bite' ? '#c82a2a' : '#6a6a88'));
  for (let i = 0; i < p.rounds; i++) { const got = p.log[i]; c.drawImage(ICON.fish, 20 + i * 12, 148, 8, 8); if (got !== 1) R(c, 20 + i * 12, 148, 8, 8, got === 0 ? 'rgba(232,160,160,.8)' : 'rgba(240,240,248,.75)'); }
}
const PESO_PEIXE = { lambari: 24, tilapia: 20, pintado: 12, traira: 11, bota: 9, tucunare: 8, pacu: 9, carpa: 7 };
function sortFish() {   // alguns peixes têm hora e tempo certos
  const t = tempoAgora(), vale = { noite: isNight(), dia: !isNight(), chuva: t === 'chuva' || t === 'arcoiris', frio: t === 'frio' }, L = FISH_TYPES.filter(f => !f.quando || vale[f.quando]);
  let r = Math.random() * L.reduce((s, f) => s + (f.quando ? 11 : PESO_PEIXE[f.id]), 0); return L.find(f => (r -= f.quando ? 11 : PESO_PEIXE[f.id]) < 0) || L[0];
}
async function pescaria() {
  const rounds = 5, caught = [];
  pesca = { rounds, state: 'wait', msg: 'Segure firme... e espere o peixe beliscar!', fish: null, log: [], x0: bobber.x, t0: 0 };
  overlay = drawPesca;
  await wait(900);
  for (let r = 0; r < rounds; r++) {
    pesca.state = 'wait'; pesca.msg = 'Esperando o peixinho... Quando a boia afundar, aperte A!'; pesca.fish = sortFish();
    const early = await pressWithin(1500 + Math.random() * 2400);
    if (early) { pesca.state = 'early'; pesca.log[r] = 0; pesca.msg = 'Puxou cedo demais! O peixe se assustou.'; sfx('miss'); await wait(1400); continue; }
    pesca.state = 'bite'; pesca.msg = 'BELISCOU! Aperte A agora!'; sfx('splash');
    const got = await pressWithin(S.desafio ? 1150 : 2800);
    if (got) {
      pesca.state = 'caught'; pesca.t0 = performance.now(); pesca.log[r] = 1; caught.push(pesca.fish);
      S.fish = S.fish || {}; S.fish[pesca.fish.id] = (S.fish[pesca.fish.id] || 0) + 1;
      pesca.msg = pesca.fish.boot ? 'Puxou ' + pesca.fish.n : 'Pegou ' + pesca.fish.n + '!';
      sfx(pesca.fish.boot ? 'miss' : 'good'); if (!pesca.fish.boot) burst('star', 3, 150, 60);
      if (pesca.fish.id === 'tucunare') grant('tucunare');
      await wait(1900);
    } else { pesca.state = 'late'; pesca.log[r] = 0; pesca.msg = 'Ih, o peixe escapou! Fica pra próxima.'; sfx('miss'); await wait(1300); }
  }
  overlay = null; pesca = null; marcar('pesca'); await conferirColecao('peixe');
  return caught;
}
async function cuidar(k) {
  const st = curStage(), n = S.needs;
  const noite = S.min >= 17 * 60;
  if (k === 'banho' && noite) marcar('banhoNoite');
  if (k === 'dentes' && st >= 1) marcar('dentes');
  passar(k === 'banho' ? 25 : 10);
  if (k === 'banho') {
    const sujou = S.poop && ageM() < 36; S.xixi = false;
    if (n.higiene > 92 && !noite && !sujou) { await say('Lilívia já está cheirosinha, não precisa de banho agora!'); return; }
    await fadeTo(1); A = { tub: true }; await fadeTo(0);
    await say(sujou ? 'Fez cocô? Então vai direto para o banho! A água está morninha.' : st < 2 ? 'Hora do banho! A água está morninha.' : 'Hora do banho de espuma!');
    A = { tub: true, pose: 'up' }; sfx('splash'); burst('bubble', 6, liliRect.x + 22, 60);
    await banhoComAMao(); A = { tub: true }; await wait(400);
    if (sujou) { S.poop = false; S.trocou = (S.dia || 1) * 1440 + S.min; grant('fralda'); }   // banho também limpa o cocô
    add({ higiene: 65, carinho: 6, diversao: 6 }); grant('banho'); burst('heart', 4, 150, 70); save();
    await say(sujou ? 'Cocô limpo, banho tomado e fralda nova. Lilívia está cheirosinha!' : 'Que banho gostoso! Lilívia está cheirosinha e limpinha.');
    await fadeTo(1); A = {}; await fadeTo(0);
  } else if (k === 'fralda') {
    if (ageM() >= 36) {
      A = { pose: 'front' }; sfx('ok'); await wait(1100); A = {};
      add({ higiene: 28, carinho: 4 }); await say('Roupinha trocada! Lilívia gira pra mostrar o vestido novo.');
    } else if (!S.poop && S.xixi) {
      await say('A fralda está pesadinha: muito xixi! Sinal de que mamou bem.');
      A = { pose: 'front' }; sfx('ok'); await fraldaComAMao(false); await cenaDaTroca(false); A = {}; S.xixi = false; save(); add({ higiene: 30, carinho: 6 }); burst('heart', 3, 150, 70); grant('fralda');
      await say('Fralda seca e limpinha! Xixi resolvido.');
    } else if (!S.poop) {
      add({ carinho: 3 }); await say(pick(['A fralda ainda está sequinha e limpinha! Só um cheirinho de bebê.', 'Papaleco conferiu: fralda seca. Nada de cocô por enquanto!', 'Fralda limpa! Quando a Lilívia fizer cocô, ela vai chorar e avisar.']));
    } else {
      await say('Eita! Que cheirinho... A Lilívia chorou e levantou as perninhas. Hora de trocar!');
      A = { pose: 'front' }; sfx('ok'); await fraldaComAMao(true); await cenaDaTroca(true); A = {};
      S.poop = S.xixi = false; S.trocou = (S.dia || 1) * 1440 + S.min; save(); add({ higiene: 55, carinho: 8, diversao: 4 }); burst('heart', 4, 150, 70); grant('fralda');
      await say(pick(['Fralda nova, lencinho e pomadinha: trocada! Agora é só sorriso.', 'Prontinho! Bumbum limpinho e cheiroso. A Lilívia parou de chorar na hora.', 'Missão cumprida! O Papaleco jogou a fralda fora e fez cócegas na barriguinha.']));
    }
  } else if (k === 'colo') {
    A = { pose: 'hug', hop: false }; burst('heart', 4, liliRect.x + 22, liliRect.y); sfx('heart'); await carinhoComAMao(); burst('heart', 6, liliRect.x + 22, liliRect.y); await wait(500); A = {};
    add({ carinho: 38, sono: 3 }); await say('Um abraço bem apertado! Lilívia suspirou de felicidade.');
  } else if (k === 'dentes') {
    if (st < 1) { await say('Ainda não tem dentinhos pra escovar. Só gengivinha!'); return; }
    await escovarComAMao();
    add({ higiene: 12, carinho: 3 }); await say('Dentinhos limpos! Lilívia mostrou o sorrisão.');
  } else if (k === 'cabelo') {
    await visual();
  } else if (k === 'unhas') {
    if (st < 3) { await say('Esmalte só quando ela estiver maiorzinha! Ela vai amar quando chegar a hora.'); return; }
    const names = { rosa: 'Rosa', vermelho: 'Vermelho', azul: 'Azul', roxo: 'Roxo', verde: 'Verde', dourado: 'Dourado' };
    const keys = Object.keys(NAILS);
    const i = await choose(keys.map(k => names[k]), { cols: 2, prompt: 'Qual cor?' });
    if (i < 0) return;
    S._nailPick = keys[i];
    const hits = await timing({ theme: 'unhas', rounds: 5, title: 'PINTANDO AS UNHAS' });
    S.nails = keys[i]; add({ diversao: 16 + hits * 3, carinho: 10 }); grant('unhas'); burst('heart', 5, 150, 70);
    await say(hits >= 4 ? 'Unhas perfeitas! Lilívia ficou toda vaidosa mostrando as mãozinhas.' : 'Ficou fofo! Lilívia soprou os dedinhos pra secar.');
  }
}
const HAIRS = [['pig', 'Maria-chiquinha'], ['tail', 'Rabo de cavalo'], ['long', 'Solto'], ['bun', 'Coque']];
async function visual() {
  const st = curStage(), op = (st >= 5 ? HAIRS.map(h => [h[1], 'h', h[0]]) : []).concat([['Cor do laço', 'l'], ['Cor do vestido', 'v'], [S.semColar ? 'Pôr o colar' : 'Tirar o colar', 'semColar'], [S.semBrinco ? 'Pôr o brinco' : 'Tirar o brinco', 'semBrinco'], ['Guarda-roupa', 'g'], ['Voltar', '']]);
  const i = await choose(op.map(x => x[0]), { cols: 2, prompt: 'Visual da Lilívia' }), o = op[i]; if (!o || !o[1]) return; if (o[1] === 'g') { await guardaRoupa(); return; }
  if (o[1] === 'semColar' || o[1] === 'semBrinco') { const k = o[1], coisa = k === 'semColar' ? 'o colar' : 'o brinco'; S[k] = !S[k]; add({ carinho: 3 }); sfx('good'); save(); await say(S[k] ? `A Mamaleca guardou ${coisa} na caixinha.` : `Prontinho, ${coisa} no lugar. Que graça!`); return; }
  if (o[1] === 'h') { S.hair = o[2]; add({ diversao: 8, carinho: 6 }); grant('cabelo'); burst('heart', 3, 150, 70); await say('Penteado novo! Lilívia se olhou no espelho toda orgulhosa.'); return; }
  const laco = o[1] === 'l', k = Object.keys(laco ? BOWS : VESTIDOS), nome = x => laco ? x[0].toUpperCase() + x.slice(1) : VESTIDOS[x][0];
  const c = await choose(k.map(nome), { cols: 2, prompt: laco ? 'Cor do laço' : 'Cor do vestido' }); if (c < 0) return;
  if (laco) S.bow = k[c]; else { S.dress = k[c]; vestir(); }
  add({ diversao: 6, carinho: 4 }); burst('star', 4, 150, 70); sfx('good'); save();
  await say(sortear('visual', ['Prontinha! Está uma belezura.', 'Uma voltinha para mostrar... linda!', 'A Mamaleca aprovou e já tirou foto.', 'Combinou direitinho com o sorriso dela.', 'O espelho até piscou para a Lilívia.', '"Essa puxou o bom gosto da mãe", disse o Papaleco.']));
}
async function cuidarMenu() {
  const st = curStage();
  const it = [['Banho', 'banho'], [ageM() < 36 ? 'Fralda' : 'Roupinha', 'fralda'], ['Colo', 'colo'], ['Visual', 'cabelo'], ['Unhas', 'unhas'], ['Dentes', 'dentes']];
  const i = await choose(it.map(x => ({ t: x[0], off: x[1] === 'unhas' && st < 3 })), { cols: 2 });
  if (i >= 0) await cuidar(it[i][1]);
}
async function dormir() {
  if (S.min >= 18 * 60) {
    if (S.min < 19.5 * 60 && await choose(['Dormir para a noite', 'Ainda não'], { cols: 1 }) !== 0) return;
    await dormirNoite(); return;
  }
  if (S.needs.sono > 80) { await say('Lilívia ainda não está com soninho. A noite de sono é depois das 18h.'); return; }
  await say(pick(['Hora da sonequinha...', 'Cantando uma musiquinha de ninar...']));
  await fadeTo(1); sleeping = true; A = {}; await fadeTo(0);
  for (let i = 0; i < 4; i++) { burst('z', 1, 128, 66); tone(392 - i * 20, .5, 'triangle', .04); await wait(800); }
  await fadeTo(1); sleeping = false; passar(90); S.needs.sono = clamp(S.needs.sono + 60, 0, 100); add({ carinho: 6 }); await fadeTo(0);
  sfx('good'); await acordar(true);
}
async function escolherProfissao() {
  const JK = Object.keys(JOBS);
  const i = await choose(JK.map(k => JOBS[k].name + (combina(k) ? ' ★' : '')).concat(['Voltar']), { cols: 2, rows: 4, prompt: S.jeitoVisto ? 'Qual profissão? ★ é a cara dela' : 'Qual profissão?' });
  if (i < 0 || i >= JK.length) return false;
  S.job = JK[i]; save();
  await say('A Lilívia agora é ' + JOBS[JK[i]].name.toLowerCase() + '! Cada profissão tem sua responsabilidade.');
  return true;
}const CAR_FALAS = [
  ['PAPALECO', 'Olha, Lilívia, uma vaquinha! Muuuu!'], ['MAMALECA', 'Veja só: uma nuvem em forma de coelhinho!'], ['PAPALECO', 'Sinal vermelho: o carro para. Sinal verde: o carro vai!'],
  ['MAMALECA', 'Quem quer cantar? "O sapo não lava o pé..."'], ['PAPALECO', 'Cinto afivelado, cadeirinha firme. Segurança em primeiro lugar!'], ['MAMALECA', 'Olha o cachorrinho passeando lá fora. Au au!'],
  ['PAPALECO', 'Aquele ônibus amarelo é enorme, não é? Fom, fom!'], ['MAMALECA', 'Respira o ventinho da janela. Que cheirinho de mato!'], ['PAPALECO', 'Já, já a gente chega. Falta só uma curvinha.'],
  ['MAMALECA', 'A Lilívia está olhando tudo com aqueles olhões curiosos.'], ['PAPALECO', 'Ih, passamos por uma lombada! Pulou, pulou!'], ['MAMALECA', 'Estou vendo um passarinho azul na árvore!'],
  ['PAPALECO', 'Quer ouvir uma música no rádio? Vou colocar uma bem alegre.'], ['MAMALECA', 'Ei, o sol está tão bonito hoje. Parece que ele veio passear também.'], ['PAPALECO', 'Vrum, vrum! O carrinho da família está voando baixinho.'],
  ['MAMALECA', 'Olha a padaria! Depois a gente compra pãozinho quentinho.'], ['PAPALECO', 'Uma, duas, três... quantas árvores você consegue contar?'], ['MAMALECA', 'Tem uma bicicleta ali ao lado. Será que ela vai mais rápido que a gente?'],
  ['PAPALECO', 'Atenção, tripulação: decolagem pela avenida!'], ['MAMALECA', 'Quem está com soninho? Pode fechar os olhinhos, que a mamãe cuida.'], ['PAPALECO', 'Lilívia, olha o caminhão de lixo! Ele também trabalha cedinho.'],
  ['MAMALECA', 'Vi uma casa cor-de-rosa. Igualzinha à sua casinha de boneca!'], ['PAPALECO', 'Chegou até a ficar quentinho aqui dentro. Vou ligar o arzinho.'], ['MAMALECA', 'Cadê o chocalho? Ah, está aqui, com a girafinha.'],
  ['PAPALECO', 'Estou dirigindo devagarzinho, para a nossa princesa passear com calma.'], ['MAMALECA', 'Olha o pipoqueiro ali! Mais tarde, quem sabe...'], ['PAPALECO', 'Aquele prédio é altíssimo, quase encosta nas nuvens.'],
  ['MAMALECA', 'Lilívia sorriu pra uma criança no carro do lado. Já fez amiga!'], ['PAPALECO', 'Ploc, ploc, ploc: caiu uma chuvinha de nada. Que cheirinho bom de terra molhada.'], ['MAMALECA', 'Olha, um arco-íris! Quantas cores você enxerga?'],
  ['PAPALECO', 'Hoje o trânsito está tranquilo, que beleza!'], ['MAMALECA', 'A Lilívia está batendo palminhas no ritmo da música do carro.'], ['PAPALECO', 'Mais um quilometrozinho e a gente chega no destino.'],
  ['MAMALECA', 'Vamos brincar de "cadê?": cadê a Lilívia? Achou!'], ['PAPALECO', 'Passamos pela ponte. Embaixo dela tem um riozinho de patinhos.'], ['MAMALECA', 'Vejo um cavalinho no pasto, olha só!'],
  ['PAPALECO', 'Hora do lanchinho: aqui tem uma frutinha, quer?'], ['MAMALECA', 'Quem foi que deixou o ursinho cair? Pronto, já peguei.'], ['PAPALECO', 'Olha a lua lá em cima, mesmo de dia! Ela também veio passear.'],
  ['MAMALECA', 'Ploft: a Lilívia soltou um bocejo enorme. Sonequinha chegando.'], ['PAPALECO', 'Cada semáforo é uma pausa pra gente dar tchau pro mundo!'], ['MAMALECA', 'Passamos pelo posto. Vamos abastecer o carrinho de novo depois.'],
  ['PAPALECO', 'Já ouviu aquele som? É o motor cantando: vrummmm.'], ['MAMALECA', 'Cheiro de bolo no ar... acho que a Voinha andou cozinhando!'], ['PAPALECO', 'Dobramos a esquina com cuidado, e ninguém derrubou o ursinho.'],
  ['MAMALECA', 'Olha o espelhinho: a Lilívia está se vendo e dando tchau pra ela mesma.'], ['PAPALECO', 'Parece que a Lilívia gosta mais de passear do que de dormir!'], ['MAMALECA', 'Vi um balão colorido no céu. Quem será que soltou?'],
  ['PAPALECO', 'Mais uma lombada, segura aí, passageira!'], ['MAMALECA', 'Quanto mais a gente passeia, mais a Lilívia aprende o mundo.']
];

const CAR_DEST = {
  voinha: [['PAPALECO', 'Vamos ver a Voinha! Ela vai querer apertar essas bochechas.'], ['MAMALECA', 'Será que ela fez bolo hoje? Acho que sim!']],
  bisavo: [['PAPALECO', 'Hoje a gente visita a Bisa. Ela fica tão feliz com a Lilívia!'], ['MAMALECA', 'Vamos levar um sorriso grande pra Bisa.']],
  bar: [['PAPALECO', 'Vamos ao Bar do Zé Soldado, onde o seu Biso trabalhava.'], ['MAMALECA', 'A Tia Edilene vai estar no balcão. Quem sabe tem coxinha!']],
  edilene: [['PAPALECO', 'Vamos na casa do Miguel e da Rafa. Eles vão adorar ver você.'], ['MAMALECA', 'Cheirinho de coxinha já, já!']],
  thamirez: [['PAPALECO', 'A Titia Thamirez mora pertinho da curva. Já estamos chegando!'], ['MAMALECA', 'Ela vai querer colo e muitos beijinhos.']],
  nany: [['PAPALECO', 'Vamos no açaí da Nany! Hoje tem Tia Nany e Tio Maciel.'], ['MAMALECA', 'Quem sabe a Lilívia prova um pouquinho de fruta.']],
  consultorio: [['PAPALECO', 'Hoje você vai conhecer onde o Papaleco trabalha: o consultório!'], ['MAMALECA', 'Cheio de livros... só não vale puxar todos da estante, viu?']],
  jhow: [['PAPALECO', 'Vamos na casa dos padrinhos: o Jhow e a Marina! A Pérola também mora lá.'], ['MAMALECA', 'Eles mal podem esperar pra apertar a afilhada.']],
  nana: [['PAPALECO', 'Hoje a viagem é para Poços de Caldas, ver a Madrinha Naná e o Tio Silas!'], ['MAMALECA', 'Olha a serra pela janela, filha. Tomara que as primas estejam lá!']],
  vovosil: [['PAPALECO', 'Pé na estrada: hoje é viagem longa, até Uberlândia, ver a Vovó Sil e o Vovô Ivo!'], ['PAPALECO', 'Vacas na estrada! "Olha o pé de churrasco!", como diz o Vovô Ivo.'], ['MAMALECA', 'Levei lanche e paninho. A viagem é longa!']],
  casaedson: [['PAPALECO', 'Hoje a família do Tio Edson está toda em casa: Tia Iraídes, Edinho, Nathalia, Guilherme e Isabella!'], ['MAMALECA', 'A Isabella estuda para ser veterinária. Aposto que vai ter bicho na conversa!'], ['PAPALECO', 'Preparem-se: o Tio Edson decorou charadas novas.']],
  decor: [['MAMALECA', 'Vamos na Iraídes Decor, o showroom de festas da Tia Iraídes! Quero ver as novidades.'], ['PAPALECO', 'Da última vez você quis alugar até o lustre para o jantar de terça.'], ['MAMALECA', 'Lilívia, você me ajuda a escolher a mesa da sua festa?']],
  casapetrous: [['PAPALECO', 'Hoje a visita é na casa do Tio Petrous e da Tia Estela. Sem halter, só sofá!'], ['MAMALECA', 'A Tia Estela disse que tem vitamina geladinha esperando a gente.']],
  kadu: [['PAPALECO', 'Vamos na casa do Tio KaDu e da Tia Carol! A Dudinha já está na janela.'], ['MAMALECA', 'A Dudinha é um pouquinho mais velha. Vai querer ensinar tudo para você!'], ['PAPALECO', 'Será que hoje a torre de blocos chega no teto?']],
  academia: [['PAPALECO', 'Hoje tem treino na academia do Tio Petrous! Quem vai levantar mais peso?'], ['MAMALECA', 'Toalhinha, garrafinha e muita disposição. O Tio Petrous já está esperando!'], ['PAPALECO', 'O Tio Petrous é baixinho, mas levanta até geladeira. Cheia!']],
  rayssa: [['PAPALECO', 'A casa do Benício é aqui do lado. Vamos a pé mesmo, é só passar pelo portão!'], ['MAMALECA', 'Vizinho bom é assim: a gente nem precisa ligar o carro.'], ['PAPALECO', 'Toc, toc! Será que os vizinhos estão em casa? A Tia Rayssa sempre está de braços abertos.']],
  simone: [['PAPALECO', 'Vamos a Poços ver a Tia Simone, a gêmea da minha mãe, e as primas!'], ['MAMALECA', 'Maíra e Maiara, gêmeas também. Cuidado para não trocar o nome delas!']],
  binho: [['PAPALECO', 'Rumo a São Paulo, visitar o Tio Binho e a Tia Carla!'], ['PAPALECO', 'Olha quanto prédio! Daqui a pouco a gente chega.'], ['MAMALECA', 'A Tia Carla já deve ter olhado o horóscopo da Lilívia de hoje.']],
  tia_te: [['PAPALECO', 'Vamos na Tia Tê, a bruxinha da Grifinória!'], ['MAMALECA', 'Ela guardou uma história só pra Lilívia.']],
  parque: [['PAPALECO', 'Vamos ao parque brincar com os amiguinhos!'], ['MAMALECA', 'Levei o paninho e a garrafinha. Tudo pronto pro parque.']],
  hospital: [['PAPALECO', 'Hoje é consulta com a Tia Lelê. Ela é médica e cuida da Lilívia.'], ['MAMALECA', 'Vai ser rapidinho, e a gente volta pra casa.']],
  distrib: [['PAPALECO', 'Vamos passar na Distribuidora do Edson!'], ['MAMALECA', 'Lilívia, olha quantas caixas e paletes!']],
  clube: [['PAPALECO', 'Hoje é dia de Alfenas Tênis Clube! Piscina, academia, quadra, dança... escolhe, filha!'], ['MAMALECA', 'Protetor solar, chapéu e boia na bolsa. Ela ama!']],
  piscina: [['PAPALECO', 'Hoje tem natação com a Tia Débora! Ploc, ploc na água.'], ['MAMALECA', 'Toalhinha e fraldinha de água na bolsa. Tudo certo!']],
  musica: [['PAPALECO', 'Vamos para a aula de música! Vai ter chocalho e tambor.'], ['MAMALECA', 'A Lilívia gosta tanto de bater palminhas no ritmo.']],
  ingles: [['PAPALECO', 'Hora do English class com a Teacher Luh! Hello, Lilívia!'], ['MAMALECA', 'Vamos aprender a dizer "car", "bye bye" e "thank you".']],
  lago: [['PAPALECO', 'Vamos pescar com o Voinho! Pega a vara, Lilívia.'], ['MAMALECA', 'Quem sabe a gente leva um peixinho pra casa.']]
};
const CAR_DAY_ONLY = /sol |nuvem|arco-íris|mesmo de dia|cedinho|pipoqueiro|passarinho|balão|padaria|cavalinho|vaquinha|ventinho/i;
const CAR_NIGHT = [
  ['PAPALECO', 'Olha a lua lá em cima! Ela veio acompanhar a gente.'], ['MAMALECA', 'Quantas estrelinhas no céu! Uma, duas, três...'], ['PAPALECO', 'Faróis ligados: o carro enxerga o escuro.'],
  ['MAMALECA', 'Os postes acendem, um por um, para a gente passar.'], ['PAPALECO', 'A rua está bem quietinha, só o nosso carro passeando.'], ['MAMALECA', 'Quem está com soninho? A noite chegou e a mamãe cuida.'],
  ['PAPALECO', 'Olha as luzinhas das janelas das casas. Cada uma é uma família jantando.'], ['MAMALECA', 'Shh, vamos de mansinho: a noite é de ninar.']
];
const CAR_CHEGADA = { casaedson: 'Chegamos na casa do Tio Edson! Dá para ouvir a risada dele lá do portão.', decor: 'Chegamos na Iraídes Decor! A vitrine está uma lindeza.', casapetrous: 'Chegamos na casa do Petrous e da Estela! Já dá para ouvir o liquidificador.', kadu: 'Chegamos na casa da Dudinha! O Tio KaDu abriu o portão e a Tia Carol já está acenando.', academia: 'Chegamos na academia do Tio Petrous! Já dá para ouvir a música animada lá dentro.', clube: 'Chegamos no Alfenas Tênis Clube! A Lilívia já viu a água e começou a bater as perninhas de alegria.', binho: 'Chegamos em São Paulo! O Tio Binho desceu para ajudar com as bolsas e a Tia Carla já veio rindo.', simone: 'Chegamos na Tia Simone! A Laika veio abanando o rabo, e a Maíra e a Maiara logo atrás.', vovosil: 'Chegamos em Uberlândia! A Lessi já veio latindo e a Vovó Sil abriu o portão.', consultorio: 'Chegamos no consultório do Papaleco! Fala baixinho: aqui é lugar de escutar.', jhow: 'Chegamos na casa dos padrinhos! A Marina já abriu a porta e o Jhow acenou da sala.', voinha: 'Chegamos na casa da Voinha! Já dá pra sentir o cheirinho de bolo.', bisavo: 'Chegamos na casa da Bisa. A porta já está aberta, ela nos viu da janela.', bar: 'Olha o Bar do Zé Soldado! A Tia Edilene já acenou da porta.', edilene: 'Chegamos na casa do Miguel e da Rafa, e o cheirinho de coxinha vem lá de dentro.', thamirez: 'Chegamos na casa da Thamirez e do Bruno! Que cheiro bom de brigadeiro.', nany: 'Chegamos na casa da Nany e do Maciel! O açaí está na geladeira, geladinho.', nana: 'Chegamos em Poços de Caldas! A Madrinha Naná, o Tio Silas e as primas já estão no portão.', tia_te: 'Chegamos no cantinho da Tia Tê. Tem muitos livros esperando a Lilívia.', parque: 'Chegamos ao parquinho! Os amiguinhos já estão lá.', hospital: 'Chegamos ao hospital, só para visitar a Lelê e o Leone.', distrib: 'Chegamos na distribuidora do Tio Edson! Ouço a risada dele daqui.', piscina: 'Chegamos na piscina! A professora Débora está esperando.', musica: 'Chegamos na aula de música! A professora Grazy já afinou o violão.', ingles: 'Chegamos na aula de inglês, a Teacher Luh já está na porta.', lago: 'Chegamos ao pesqueiro! O Voinho Wandinho já está com as varas prontas.' };
function destinosDeCarro() {
  const st = curStage();
  const dest = ['dentista', 'teatro_alf', 'es_alfenense', 'nilson', 'saofrancisco', 'futsal', 'casa_livia', 'casa_henry', 'voinha', 'vovosil', 'simone', 'binho', 'bisavo', 'bar', 'edilene', 'thamirez', 'jhow', 'rayssa', 'kadu', 'consultorio', 'nany', 'nana', 'tia_te', 'parque', 'hospital', 'distrib', 'casaedson', 'praca', 'saopedro', 'pizzaria', 'furnas', 'zoo', 'museu', 'cultura', 'unifenas', 'campo', 'feira', 'tur_paraguacu', 'tur_pocos', 'tur_pouso', 'tur_sp', 'tur_franca', 'laranjais', 'casaro', 'pedrocao', 'cemiterio', 'cemiterio_fr', 'estudio', 'tur_uber', 'tur_varginha', 'shopping', 'casaamalia', 'agnaldo', 'dede', 'pouso', 'napoliana', 'decor', 'academia', 'casapetrous', 'piscina', 'musica', 'lago', 'clube'];
  if (st >= 3) dest.push('ingles');
  return dest;
}
// minutos de estrada saindo de Alfenas (cada trecho); no carro ela descansa e gasta menos
const VIAGEM = { laranjais: 330, casaro: 240, agnaldo: 40, dede: 20, pouso: 150, nana: 90, simone: 90, binho: 270, vovosil: 420 };
function viajar(id) { const m = VIAGEM[id]; if (!m) { passar(30); return; } S.min = Math.min(1439, S.min + m); decay(m * 0.35, 0); relogio(); }
// minutos de carro de um lugar para outro
const areaDoLugar = id => { const a = cidadeDe(id); return a ? TOWN.areas.indexOf(a) : -1; };
const tempoEntre = (de, para) => { const a = areaDoLugar(de), b = areaDoLugar(para); return a === b ? 30 : entreCidades(a, b, 8); };
const chaveDoPasso = () => S.missao ? S.missao.id + ':' + S.missao.p : '';
const daParaSeguir = (de, para) => !S.sick && (para === 'rayssa' || destinosDeCarro().includes(para) || TOWN.pontos.some(q => q.id === para)) && S.min + tempoEntre(de, para) <= 21 * 60;
async function seguirPara(de, para) {   // vai direto, sem passar em casa
  await conferirDesejo(); await viagemNaEstrada(para, false, { de: areaDoLugar(de), para: areaDoLugar(para) });
  const m = tempoEntre(de, para); S.min = Math.min(1439, S.min + m); decay(m * .35, 0); relogio(); save();
  await carPasseio(para, true, 'missao');
}
// na saída de uma visita: continuar a missão, ir a outro lugar ou voltar para casa. Devolve true se a família seguiu para outro lugar
async function eAgora(id) {
  if (S.sick || id === 'hospital') return false;
  const area = areaDoLugar(id), fora = area >= 0;   // em outra cidade, o passeio só acaba quando a família quiser
  for (; ;) {
    const p = passoAtual(), em = p && !p.espera && p.em !== id && p.em !== 'casa' && daParaSeguir(id, p.em) ? p.em : null, passeia = S.min < 21 * 60;
    if (!em && !passeia) { if (fora) await say('Já é noite em ' + NOME_CIDADE[area] + '. Hora de pegar a estrada para casa.', { who: 'MAMALECA' }); return false; }
    const mapa = passeia && ['mapa', fora ? 'Continuar em ' + NOME_CIDADE[area] : 'Ir para outro lugar'];
    const L = [em && ['missao', 'Missão: ' + PLACE_NAMES[em]], fora && mapa, ['casa', 'Voltar para casa' + (p && p.em === 'casa' ? ' (missão)' : '')], !fora && mapa].filter(Boolean);
    const i = await choose(L.map(q => q[1]), { cols: 1, rows: L.length, prompt: 'E agora, para onde?' }), k = i >= 0 ? L[i][0] : fora && passeia ? 'mapa' : 'casa';
    if (k === 'casa') return false;
    if (k === 'missao') { await seguirPara(id, em); return true; }
    await conferirDesejo(); const alvo = await escolherNoMapa(id);
    if (alvo === 'casa') { passar(20); await chegouEmCasa(); return true; }
    if (alvo) { await carPasseio(alvo, true, 'mapa'); return true; }
    mode = 'place'; await fadeTo(0);   // desistiu do mapa: continua onde estava
  }
}
async function chegouEmCasa() {
  place.novos = [];
  await fadeTo(1); mode = 'home'; await fadeTo(0);
  await conferirDesejo();
  const pc = passoAtual(); if (pc && pc.em === 'casa' && !S.sick && S.min < 21 * 60 && await choose(['Fazer agora!', 'Depois'], { cols: 1, rows: 2, prompt: 'A missão continua em casa' }) === 0) { await missaoEmCasa(); return; }
  await say(sortear('chegou', ['De volta ao lar! A Lilívia adorou o passeio de carro.', 'Em casa de novo! A Lilívia veio dormindo, cansada de tanto passeio.', 'Casinha! A Lilívia já quer passear de novo.', 'Porta aberta, sapatos na entrada: lar, doce lar!', 'Chegamos! E a Lilívia trouxe um montão de história na cabeça.', 'Casa! O sofá até sorriu quando viu a gente chegar.']));
}
async function carPasseio(alvo, dirigiu, seguindo) {
  if (!seguindo) place.novos = [];
  const st = curStage();
  const dest = destinosDeCarro().concat(TOWN.pontos.some(p => p.id === alvo) || LONGE[alvo] ? [alvo] : []);
  const i = alvo ? dest.indexOf(alvo) : await choose(dest.map(d => PLACE_NAMES[d]).concat(['Voltar']), { cols: 1, rows: 8, prompt: 'Passeio de carro: para onde?' });
  if (i < 0 || i >= dest.length) return;
  const id = dest[i];
  const carro = async (n, intro, volta) => {
    await fadeTo(1); place.mood = null; place.anim = null; place.curativo = false; place.bg = 'carro'; place.actors = []; place.hideLili = false; place.working = false; place.reading = false; place.lx = 120; place.hop = false; place.pans = false; mode = 'place'; await fadeTo(0);
    if (intro) await say(intro, { who: 'PAPALECO' });
    for (const [who, txt] of carFalas(n, id, volta)) { for (let k = 0; k < 3; k++) { tone(180 + k * 6, .5, 'triangle', .02); await wait(300); } await say(txt, { who }); }
  };
  const vizinho = ['rayssa', 'casa_livia', 'casa_henry'].includes(id) && !dirigiu;   // os vizinhos da rua: vai a pé, sem carro
  if (vizinho) { marcar('passeio'); const f = sortear('cd:' + id, CAR_DEST[id]); await say(f[1], { who: f[0] }); }
  else if (dirigiu && !LONGE[id]) {   // já veio dirigindo pelo mapa: é só descer do carro
    marcar('passeio'); if (!cidadeDe(id) && seguindo !== 'missao') viajar(id); else if (cidadeDe(id) && seguindo === 'mapa') passar(15);
  } else {
  marcar('passeio'); viajar(id);
  await carro(4, sortear('ida' + (st < 5), (st < 5 ? ['Cadeirinha afivelada, cinto conferido! Vamos passear de carro, Lilívia?', 'Motor ligado, janela fechada, cinto no lugar: pé na estrada!', 'Cadeirinha: certo. Paninho: certo. Lilívia: certíssima!'] : ['Cinto afivelado? Então vamos, Lilívia!', 'Quem escolhe a música hoje é a Lilívia. Até a segunda curva!']).concat(['Todo mundo no carro! Hoje o destino é surpresa... brincadeira, é ' + PLACE_NAMES[id] + '!', 'Tanque cheio e família completa. Partiu!'])));
  await mapaViagem(id);
  await say(CAR_CHEGADA[id] || 'Chegamos!', { who: 'MAMALECA' });
  }
  add({ carinho: 10, diversao: 8, sono: 4 }); if (!vizinho) grant('carro'); S.visited = S.visited || {}; S.visited[id] = 1; marcar('v_' + id);
  await fadeTo(1);
  place.bg = id; lugarLimpo(); place.hideLili = false; place.pose = 'idle'; place.lx = 190; place.hop = false; place.pans = false; place.reading = false; place.working = false; mode = 'place';
  fadeTo(0);
  const passo0 = chaveDoPasso();
  await chegada(id, dirigiu);
  place.irPara = null;
  depoisDasPessoas(async () => {
    // terminou uma parte da missão: dá para ir direto para a próxima parada
    if (passo0 && S.missao && chaveDoPasso() !== passo0) {
      const em = passoAtual().em;
      if (em !== id && em !== 'casa' && !passoAtual().espera) {
        if (!daParaSeguir(id, em)) await say('Já está ficando tarde. A missão continua amanhã!', { who: 'MAMALECA' });
        else if (await choose(['Ir agora!', 'Ficar mais um pouco'], { cols: 1, rows: 2, prompt: 'Próxima parada: ' + PLACE_NAMES[em] }) === 0) { place.irPara = em; throw SEGUIR; }
      }
    }
    await achadosDoPasseio(id);
  });
  place.deCarro = true;
  try { await PLACES[id](); await contarChegada(); } catch (e) { if (e !== SEGUIR) limparTela(e); }
  place.deCarro = false; await flushAch(); save();
  if (place.irPara) { const alvo = place.irPara; place.irPara = null; await seguirPara(id, alvo); return; }
  if (await eAgora(id)) return;
  if (vizinho) { const f = sortear('cv:' + id, CAR_VOLTA[id]); await fadeTo(1); mode = 'home'; place.novos = []; await fadeTo(0); await say(f[1], { who: f[0] }); await conferirDesejo(); return; }
  if (place.novos.length) { place.bg = 'carro'; }
  await carro(2, place.novos.length ? 'Cinto conferido! E olha quem vai no banco com ela: ' + place.novos.map(id => PRESENTE_NOME[id]).join(' e ') + '.' : sortear('volta', ['Todo mundo no carro de novo! Hora de voltar para casa.', 'Passeio feito, cinto de volta! Vamos pra casa?', 'Foi lindo! Agora é voltar pro lar doce lar.', 'Tchau, tchau, pessoal! Quem deu o último beijo ganhou.', 'Bolsa, mamadeira, Lilívia... tudo aqui. Simbora!', 'Já deu saudade! Mas a nossa casinha está esperando.']), true);
  place.novos = [];
  await mapaViagem(id, true); viajar(id);
  await chegouEmCasa();
}
async function passear() {
  if (S.sick && await oferecerMedico('A Lilívia está dodói. Levar na Dra. Lelê antes de passear?')) return;
  if (curStage() >= 7) {
    const i = await choose(['Passear', 'Trabalhar', 'Mudar profissão', 'Voltar'], { cols: 2 });
    if (i === 1) { await trabalhar(); return; }
    if (i === 2) { await escolherProfissao(); return; }
    if (i !== 0) return;
  }
  const ape = curStage() >= 2;   // bebê pequeno não passeia a pé
  const opcoes = ['IR PARA O MAPA', 'De carro, pela lista'].concat(ape ? ['A pé, pela cidade'] : [], ['Voltar']);
  const modo = await choose(opcoes, { cols: 1, rows: opcoes.length, prompt: 'Como vamos passear?' });
  if (modo === 0) { const id = await escolherNoMapa(); if (id) await carPasseio(id, true); return; }
  if (modo === 1) { await carPasseio(); return; }
  if (!ape || modo !== 2) return;
  await fadeTo(1);
  marcar('passeio'); await walkTown(); passar(60);
  mode = 'home'; await fadeTo(0);
  await say('De volta ao lar! Lilívia se divertiu muito no passeio.');
}

// ---------- telas: álbum, status, mais ----------
async function pageScreen(draw, pages = 1) {
  let pg = 0;
  overlay = c => draw(c, pg);
  for (; ;) {
    const k = await nextPress();
    if (k === 'b' || k === 'a') { if (k === 'a' && pg < pages - 1) { pg++; sfx('ok'); continue; } break; }
    if (k === 'right' || k === 'down') pg = Math.min(pages - 1, pg + 1);
    if (k === 'left' || k === 'up') pg = Math.max(0, pg - 1);
  }
  overlay = null; sfx('back');
}
async function albumScreen() {
  const per = 7, pages = Math.ceil(ACH.length / per);
  tapHandler = () => press('a');
  await pageScreen((c, pg) => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' });
    Font.draw(c, 'ÁLBUM DE MARCOS', 12, 12, '#303040');
    const got = ACH.filter(a => S.ach[a[0]]).length, tx = got + '/' + ACH.length; Font.draw(c, tx, 228 - Font.width(tx), 12, '#6a6a88');
    ACH.slice(pg * per, pg * per + per).forEach((a, i) => {
      const y = 28 + i * 16, ok = S.ach[a[0]];
      c.drawImage(ok ? ICON.star : ICON.heart, 12, y - 1); if (!ok) R(c, 12, y - 1, 8, 8, 'rgba(255,250,240,.85)');
      Font.draw(c, ok ? a[1] : '? ? ?', 26, y, ok ? '#303040' : '#a0a0b0');
      if (ok) { const d = new Date(S.ach[a[0]]), ds = d.getDate() + '/' + (d.getMonth() + 1); Font.draw(c, ds, 228 - Font.width(ds), y, '#8a8aa0'); }
    });
    Font.draw(c, '◄ ' + (pg + 1) + '/' + pages + ' ►  A: próxima  B: voltar'.replace('◄', '<').replace('►', '>'), 12, 146, '#6a6a88');
  }, pages);
  tapHandler = null;
}
async function statusScreen() {
  tapHandler = () => press('a');
  await pageScreen((c, pg) => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' }); if (pg) { drawJeito(c); return; }
    const m = ageM(), st = curStage(), next = STAGE_AT[st + 1];
    Font.draw(c, 'LILÍVIA', 12, 12, '#303040');
    [['Idade', idadeComSemanas()], ['Fase', STAGES[st]], ['Hoje', hojeCurto() + ' (dia ' + S.dia + ' no jogo)'], ['Estrelinhas', S.stars + ' ★'], ['Marcos', Object.keys(S.ach).length + ' de ' + ACH.length]].forEach((r, i) => {
      Font.draw(c, r[0] + ':', 12, 28 + i * 13, '#6a6a88'); Font.draw(c, r[1], 12 + Font.width(r[0] + ': ') + 4, 28 + i * 13, '#303040');
    });
    if (next) { const n = Math.max(1, Math.ceil((diasDe(next) - diasDela()) / 7)); Font.draw(c, 'Próxima fase em ' + n + (n > 1 ? ' noites' : ' noite') + ' de sono', 12, 96, '#6a6a88'); }
    Font.wrap('Ela gosta de: o Alfenas Tênis Clube, música, natação, livros, Teletubbies, Minnie, Mickey, docinhos, açaí, bolo da Voinha e de brincar com Benício e Pérola.', 214).forEach((l, i) => Font.draw(c, l, 12, 112 + i * 11, '#8a5a6a'));
    c.drawImage(ICON.heart, 218, 12);
  }, 2);
  tapHandler = null;
}
const PLACE_NAMES = { casaedson: 'Casa do Tio Edson e Tia Iraídes', decor: 'Iraídes Decor', clube: 'Alfenas Tênis Clube', academia: 'Academia do Tio Petrous', kadu: 'Casa da Dudinha', casapetrous: 'Casa do Tio Petrous e Tia Estela', binho: 'Tio Binho e Tia Carla (São Paulo)', rayssa: 'Casa do Benício', simone: 'Casa da Tia Simone (Poços de Caldas)', vovosil: 'Casa da Vovó Sil (Uberlândia)', consultorio: 'Consultório do Papaleco', voinha: 'Casa da Voinha', bisavo: 'Casa da Bisa', bar: 'Bar do Zé Soldado', edilene: 'Coxinha da Rafa e Miguel', thamirez: 'Doce Sonho', jhow: 'Casa dos Padrinhos', nany: 'Açaí Doce Sonho', nana: 'Casa Naná e Silas (Poços de Caldas)', tia_te: 'Casa da Tia Tê', piscina: 'Aula de natação', musica: 'Aula de música', ingles: 'Aula de inglês', parque: 'Parque', distrib: 'Distribuidora do Edson', hospital: 'Hospital', lago: 'Pesqueiro' };
async function metasScreen() {
  tapHandler = () => press('a');
  await pageScreen(c => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' });
    Font.draw(c, 'METAS DA LILÍVIA', 12, 12, '#303040');
    const ids = Object.keys(PLACE_NAMES), seen = ids.filter(i => S.visited && S.visited[i]).length;
    const rows = [['Marcos', Object.keys(S.ach).length + '/' + ACH.length], ['Histórias lidas', Object.keys(S.read || {}).length + '/' + STORY_TOTAL], ['Lugares visitados', seen + '/' + ids.length], ['Aulas feitas', String(Object.values(S.lessons || {}).reduce((x, y) => x + y, 0))], ['Moedas', String(S.coins || 0)]];
    rows.forEach((r, i) => { Font.draw(c, r[0] + ':', 12, 28 + i * 12, '#6a6a88'); Font.draw(c, r[1], 150, 28 + i * 12, '#303040'); });
    const falta = ids.filter(i => !(S.visited && S.visited[i])).map(i => PLACE_NAMES[i]);
    Font.draw(c, falta.length ? 'Ainda não visitou:' : 'Visitou todos os lugares!', 12, 92, '#8a5a6a');
    Font.wrap(falta.join(', '), 214).slice(0, 4).forEach((l, i) => Font.draw(c, l, 12, 104 + i * 11, '#8a5a6a'));
  });
  tapHandler = null;
}
function applyContrast() { try { cv.style.filter = S && S.contrast ? 'contrast(1.2) saturate(1.2)' : ''; } catch (e) { } }
function exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
async function ajustesMenu() {
  for (let i = 0; ;) {
    const it = ['Letra: ' + (S.letra ? 'grande' : 'normal'), 'Ler em voz alta: ' + (S.voz ? 'sim' : 'não'), 'Jogos: ' + (S.desafio ? 'com desafio' : 'sem pressa'), 'Modo criança', 'Música: ' + (S.music ? 'sim' : 'não'), 'Sons: ' + (S.sfx ? 'sim' : 'não'), 'Relógio: ' + ({ 0.5: 'devagar', 1: 'normal', 2: 'rápido' }[S.rate || 1]), 'Texto: ' + (S.fast ? 'rápido' : 'normal'), 'Contraste: ' + (S.contrast ? 'alto' : 'normal'), 'Voltar'];
    i = await choose(it, { cols: 1, rows: 5, start: Math.max(0, i), prompt: 'Ajustes' });
    if (i === 0) S.letra = S.letra ? 0 : 1;
    else if (i === 1) { if (!temVoz()) { await say('Este aparelho não tem voz para ler.'); continue; } S.voz = S.voz ? 0 : 1; if (S.voz) falar('Agora eu leio para você.'); else calar(); }
    else if (i === 2) S.desafio = S.desafio ? 0 : 1;
    else if (i === 3) { await entrarModoCrianca(); return; }
    else if (i === 4) S.music = !S.music;
    else if (i === 5) S.sfx = !S.sfx;
    else if (i === 6) S.rate = S.rate === 1 ? 2 : S.rate === 2 ? 0.5 : 1;
    else if (i === 7) S.fast = S.fast ? 0 : 1;
    else if (i === 8) { S.contrast = S.contrast ? 0 : 1; applyContrast(); }
    else return;
    save();
  }
}

// ---------- crescimento ----------
async function checkGrowth() {
  const st = curStage();
  while (S.seenStage < st) {
    S.seenStage++; sfx('grow'); burst('star', 8, 150, 70); if (S.seenStage >= 6 && (!S.hair || S.hair === 'pig')) S.hair = S.seenStage === 6 ? 'tail' : 'long';
    const t = ['', 'Lilívia está engatinhando! Cuidado com os cantinhos da casa.', 'Primeiros passinhos! Agora ela passeia a pé pela cidade e visita a família.', 'Lilívia chegou na idade de hoje: 2 aninhos! Vaidosa, esperta e cheia de graça. Agora ela até pinta as unhas!', 'Menina grande! Ela corre, canta e quer fazer tudo sozinha.', 'Mocinha! Como o tempo passa rápido...', 'Adolescente! Agora ela escolhe penteado e tem opinião sobre tudo.', 'Adulta! Hora de escolher uma profissão: PASSEAR > Trabalhar.'][S.seenStage];
    await say('A Lilívia cresceu!\nFase: ' + STAGES[S.seenStage]); await say(t);
  }
  if (!S.dentinho && ageM() >= 6) { S.dentinho = 1; save(); if (ageM() < 10) { sfx('grow'); burst('star', 8, 150, 70); await say('Nasceram os primeiros dentinhos! Agora tem escovação, e começa a introdução alimentar: frutinhas!', { who: 'MAMALECA' }); } }
  const m = Math.floor(ageM()), y = Math.floor(m / 12);
  if (y > S.seenYear) {
    while (S.seenYear < y) { S.seenYear++; S.stars += 3; grant('aniv' + S.seenYear); }
    S.seenMonth = m; await festaAniversario(y); await escreverLivro(y); save();
  } else if (m > (S.seenMonth || 0)) { S.seenMonth = m; await festaMesversario(m); save(); }
}

// ---------- laço principal da tela inicial ----------
function promptText() {
  if (sleeping) return 'Zzz...';
  if (S.sick) return 'Lilívia está dodói! Leve na Dra. Lelê (PASSEAR).';
  if (S.min >= 20 * 60) return 'Já passou das 20h: hora de DORMIR.';
  if (S.poop && ageM() < 36) return 'Lilívia fez cocô! Hora de trocar a fralda.';
  if (molhada()) return 'Lilívia fez xixi! Troque a fralda em CUIDAR.';
  if (comSede()) return 'Lilívia está com sede! Dê água em COMER.';
  const w = worst(), m = mood();
  if (w) return { fome: 'Lilívia está com fome!', sono: 'Lilívia está com soninho...', higiene: 'Lilívia precisa de um banho!', diversao: 'Lilívia quer brincar!', carinho: 'Lilívia quer colo!' }[w];
  if (S.bicho && S.bicho.fome < 30 && (T >> 9) % 3 === 1) return S.bicho.nome + ' está com fome! Cuide em MAIS.';
  const fj = (T >> 9) % 8 === 6 && falaDoJeito(); if (fj) return fj;
  const f = festasDaSemana()[0], ft = FALA_TEMPO[tempoAgora()]; if ((T >> 9) % 4 === 0) return f ? f.oi : FALA_SEMANA[S.dia % 7]; if ((T >> 9) % 4 === 2 && !(isNight() && tempoAgora() !== 'chuva' && tempoAgora() !== 'frio')) return ft[S.dia % ft.length];
  return m === 'happy' ? 'Lilívia está radiante!' : 'O que a Lilívia vai fazer?';
}
function limparTela(e) { console.error(e); mao = dlg = menuUI = overlay = tapHandler = mini = pesca = null; place.anim = place.cena = place.brinde = place.moto = null; place.hideLili = false; A = {}; sleeping = false; tocando = 0; }
async function homeLoop() {
  for (; ;) try { await homeVolta(); } catch (e) { limparTela(e); viagem = null; fadeA = 0; save(); await wait(400); }
}
async function homeVolta() {
  mode = 'home'; vestir();
  for (; ;) {
    if (S.crianca) { await turnoDaCrianca(); continue; }
    if (S.min >= 23 * 60) await dormirNoite(true);
    await checkGrowth(); await acordar(); await diaNovo(); await avisoDaFeira(); await avisoDoJogo(); await convidarFesta(); await jeitoNovo(); await convidarBicho(); await vovoLiga(); await lembrarBackup(); await flushAch(); save();
    const st = curStage();
    const items = ['COMER', 'BRINCAR', 'CUIDAR', 'DORMIR', 'PASSEAR', 'MAIS'];
    naCasa = true;
    const c = await choose(items, {
      cols: 2, boxW: 120, cancel: false, prompt: promptText(), live: true,
      tap: (x, y) => { if (tocouNoSalvar(x, y)) { press('salvar'); return true; } if (tocouNaAjuda(x, y)) { press('ajuda'); return true; } if (tocouNoConvite(x, y)) { press('convite'); return true; } const q = relogioCaixa; if (x >= q.x - 4 && x <= q.x + q.w + 4 && y >= q.y - 4 && y <= q.y + q.h + 4) { press('agenda'); return true; } if (tocarVisita(x, y)) return true; if (tocarBicho(x, y)) return true; if (naCaixa(liliRect, x, y)) { tocarLili(x, y); return true; } return false; }
    });
    naCasa = false; mode = 'home';
    if (c === -5) { await salvarPeloBotao(); continue; }
    if (c === -4) await oQueFaco();
    else if (c === -3) await abrirConvite();
    else if (c === -2) await fazerCompromisso(await agendaScreen());
    else if (c === 0) await comerMenu();
    else if (c === 1) await brincarMenu();
    else if (c === 2) await cuidarMenu();
    else if (c === 3) await dormir();
    else if (c === 4) await passear();
    else if (c === 5) { await maisMenu(); }
    await flushAch(); await conferirDesejo(); mode = 'home';
  }
}

// ---------- tela de título ----------
// o céu acima da abertura (parte alta do celular): mais estrelas, piscando, e uma cadente de vez em quando
function estrelasDoAlto(c) {
  for (let i = 0; i < 70; i++) { const x = Math.floor(acaso(i + 1) * 238), y = -EX + 3 + Math.floor(acaso(i + 400) * (EX + 2)), k = (T + i * 17) % 110; if (k < 88) { const g = i % 7 === 0; R(c, x, y, g ? 2 : 1, g ? 2 : 1, i % 3 ? '#fff8c0' : '#ffd0e8'); if (g && k < 30) { R(c, x - 2, y, 6, 1, '#fff8c0'); R(c, x, y - 2, 1, 6, '#fff8c0'); } } }
  const p = (T % 420) / 60; if (p < 1) for (let i = 0; i < 14; i++) R(c, Math.round(200 - p * 150 + i * 2), Math.round(-EX + 12 + p * 60 - i), 2, 1, i < 3 ? '#ffffff' : '#8a80b8');
}
// o nome do jogo; no celular em pé ele sobe para o meio do céu
function nomeDoJogo(c, dy) {
  c.save(); c.translate(0, dy);
  c.save(); c.scale(2, 2); const ow = Font.width('O mundo da'); Font.draw(c, 'O mundo da', ((W / 2 - ow) / 2) | 0, 1, '#ffd0e8', '#0E0C1F'); c.restore();
  c.save(); c.scale(3, 3); const lw = Font.width('LILÍVIA'); Font.draw(c, 'LILÍVIA', ((W / 3 - lw) / 2) | 0, 8, '#fff6c8', '#a04a7a'); c.restore();
  c.restore();
}
function drawTitle(c) {
  R(c, 0, 0, W, H, '#0E0C1F');
  for (let y = 0; y < 128; y += 4) R(c, 0, y, W, 4, ['#0E0C1F', '#131027', '#1D1838', '#272048', '#3A3060', '#4a3a72'][Math.min(5, y / 20 | 0)]);
  for (let i = 0; i < 40; i++) { const x = (i * 53) % 240, y = (i * 29) % 90 + 2;   /* nunca na linha 0: ela se estica até o alto da tela */ if (((T + i * 13) % 80) < 60) R(c, x, y, 1 + (i % 2), 1 + (i % 2), i % 3 ? '#fff8c0' : '#ffd0e8'); }
  disc(c, 214, 22, 12, 12, '#fff2b0'); disc(c, 218, 19, 10, 10, '#131027');
  R(c, 0, 128, W, 32, '#3f8f48'); R(c, 0, 128, W, 3, '#58a85c');
  disc(c, 30, 134, 40, 12, '#fff'); disc(c, 205, 138, 44, 12, '#fff');
  if (!EX || overlay) nomeDoJogo(c, 0);
  const st = S ? curStage() : 0;
  const o = { stage: st, mood: 'happy', t: T, bow: S ? S.bow : 'verde', nails: S ? S.nails : null, hair: S ? S.hair : null };
  const bob = Math.round(Math.sin(T / 20));
  c.save(); c.translate(120, 134 + bob); c.scale(2, 2);
  if (st === 0) drawBaby(c, 0, 0, o); else if (st === 1) drawCrawler(c, 0, 0, o); else drawGirl(c, 0, 0, o);
  c.restore();
  if ((T >> 5) & 1) { const t = 'Toque ou aperte A'; Font.draw(c, t, (W - Font.width(t)) >> 1, 148, '#ffffff', '#0E0C1F'); }
  Font.draw(c, VERSAO, 4, 4, '#ffffff', '#383848');
}
async function tutorial() {
  await say('COMO JOGAR: use as setas para escolher e A (ou toque na tela) para confirmar. B volta.');
  await say('As barrinhas mostram fome, sono, higiene, diversão e carinho. Quando uma estiver baixa, cuide dela em COMER, CUIDAR ou DORMIR.');
  await say('PASSEAR leva a família: de carro quando é bebê e, depois que anda, pela cidade, com visitas, aulas e histórias. Não existe perder: ela só fica com saudade!');
}
async function newGame() {
  S = defaults(); if (_niver) S.niver = _niver;
  if (QS.has('meses')) setAgeM(parseFloat(QS.get('meses')));
  S.ano = anoNovo(); S.seenStage = curStage(); S.seenYear = Math.floor(ageM() / 12); S.seenMonth = Math.floor(ageM()); S.wakeDay = diaDe(); vacinasEmDia(mesAtual());
  mode = 'title'; save();   // já fica salvo, mesmo se sair no meio da abertura
  if (!QS.has('meses')) { await cenaNascimento(); mode = 'title'; fadeA = 0; }
  await say('O relógio é o dela. Cada noite de sono é uma semana de vida: o que vocês fazem de dia muda a noite e a manhã.');
  await say('Toque no relógio para ver a AGENDA: mamadas, refeições, vacinas, consulta e rotina do sono.');
  await say('Cuide dela com muito amor: mamadeira, banho, colo e muita brincadeira. Toque nela para dar carinho!');
  await tutorial();
  save();
  await fadeTo(1); mode = 'home'; await fadeTo(0);
}
async function boot() {
  S = load(); const c2 = QS.has('meses') ? null : await doCofre(S); if (c2) { S = c2; S.last = Date.now(); meuSave = S.last; save(); }
  applyContrast(); vestir(); pedirPersistencia();
  mode = 'title';
  tapHandler = null;
  let volta = false; try { volta = !!S && sessionStorage.getItem('lilivia_volta') === '1'; sessionStorage.removeItem('lilivia_volta'); } catch (e) { }
  for (; ;) {
    if (volta) {   // acabou de atualizar: volta direto para casa, de onde parou
      volta = false; mode = 'home'; fadeA = 0; lastTick = Date.now(); await say('Jogo atualizado! A Lilívia está aqui, com tudo guardadinho.'); await homeLoop(); mode = 'title'; fadeA = 0;
    }
    window.naCapa = true; await nextPress(); window.naCapa = false;
    if (S) {
      const i = await choose(['CONTINUAR', 'NOVO JOGO'], { cols: 1, boxW: 120, cancel: false, prompt: 'Bem-vinda de volta!' });
      if (i === 1) { const r = await choose(['NÃO', 'SIM'], { cols: 2, boxW: 120, prompt: 'Começar outra Lilívia? A de agora fica guardada.' }); if (r !== 1) continue; await arquivarLili(); S = null; await newGame(); }
      else {
        S = load() || S;   // pega o que estiver salvo de mais novo
        if (QS.has('meses')) { setAgeM(parseFloat(QS.get('meses'))); S.seenStage = curStage(); S.seenYear = Math.floor(ageM() / 12); S.seenMonth = Math.floor(ageM()); S.wakeDay = diaDe(); S.vac = {}; vacinasEmDia(mesAtual()); }
        if (S.migrar) { delete S.migrar; vacinasEmDia(mesAtual()); S.seenMonth = mesAtual(); }
        const mins = (Date.now() - S.last) / 60000;
        await fadeTo(1); mode = 'home'; await fadeTo(0);
        if (mins > 240) await say('Lilívia sentiu saudade! Ela ficou esperando por você...');
      }
    } else await newGame();
    lastTick = Date.now();
    await homeLoop();
    mode = 'title'; fadeA = 0;
  }
}

// ---------- ciclo de quadros ----------
let lastTick = Date.now();
function update() {
  T++; cuidarVisita();
  const now = Date.now();
  if (S && mode !== 'title') {
    const dt = (now - lastTick) / 60000; lastTick = now;
    if (typeof relogio === 'function') relogio();
    // 1 segundo parado = pouco mais de 1 minuto do dia dela (um dia leva uns 12 minutos); o tempo espera enquanto há conversa ou jogo na tela
    if (!sleeping && !dlg && !overlay && !mao && dt > 0 && dt < 0.05 /* fora do jogo o relógio não anda */ && (mode === 'home' || mode === 'town' || mode === 'place')) {
      const min = dt * 72 * (S.rate || 1); S.min = Math.min(1439, S.min + min); decay(min * 0.45, 0); conferirXixi(); if (mode === 'home') maybePoop(min / 4);
    }
  } else lastTick = now;
  if (dlg && dlg.n < dlg.total) dlg.n = Math.min(dlg.total, dlg.n + (S && S.fast ? 2.4 : 0.9));
  for (let i = fx.length - 1; i >= 0; i--) { const p = fx[i]; p.x += p.vx; p.y += p.vy; if (--p.life <= 0) fx.splice(i, 1); }
  if (mode === 'town') updateTown();
}
function drawFx(c) {
  fx.forEach(p => {
    if (p.ic === 'z') Font.draw(c, 'Z', Math.round(p.x), Math.round(p.y), '#ffffff', '#383848');
    else if (p.ic === 'bubble') c.drawImage(ICON.bubble, Math.round(p.x), Math.round(p.y));
    else c.drawImage(ICON[p.ic], Math.round(p.x), Math.round(p.y));
  });
}
function drawMenu(c) {
  if (menuUI.grande) { drawMenuGrande(c); return; }
  const m = menuUI, bx = W - m.boxW;
  const top = m.top;
  box(c, bx, top, m.boxW, 160 - top);
  const cw = (m.boxW - 22) / m.cols;
  m.items.forEach((it, i) => {
    const col = i % m.cols, row = ((i / m.cols) | 0) - m.scroll, x = bx + 16 + col * cw, y = top + 12 + row * 12;
    if (row < 0 || row >= m.rows) return;
    Font.draw(c, it.t, x, y, it.off ? '#b0b0c0' : '#303040');
    if (i === m.sel) { R(c, x - 8, y, 1, 7, '#303040'); R(c, x - 7, y + 1, 1, 5, '#303040'); R(c, x - 6, y + 2, 1, 3, '#303040'); R(c, x - 5, y + 3, 1, 1, '#303040'); }
  });
  const tot = Math.ceil(m.items.length / m.cols);
  if (m.scroll > 0) { R(c, bx + m.boxW - 12, top + 4, 5, 1, '#303040'); R(c, bx + m.boxW - 11, top + 3, 3, 1, '#303040'); R(c, bx + m.boxW - 10, top + 2, 1, 1, '#303040'); }
  if (m.scroll + m.rows < tot) { R(c, bx + m.boxW - 12, 155, 5, 1, '#303040'); R(c, bx + m.boxW - 11, 156, 3, 1, '#303040'); R(c, bx + m.boxW - 10, 157, 1, 1, '#303040'); }
  if (m.boxW >= W && m.prompt) { const w = Math.min(232, Font.width(m.prompt) + 14); box(c, 4, top - 13, w, 15, { inner: '#f0b0c8' }); Font.draw(c, m.prompt, 11, top - 8, '#303040'); }   // pergunta numa plaquinha, sem cair em cima da caixa
}
function drawDialog(c) {
  const top = dlg.big ? 88 : 112;
  box(c, 0, top, W, 160 - top);
  if (dlg.who) { const w = Font.width(dlg.who) + 14; box(c, 6, top - 13, w, 15, { inner: '#f0b0c8' }); Font.draw(c, dlg.who, 13, top - 8, '#303040'); }
  let left = Math.floor(dlg.n);
  dlg.lines.forEach((l, i) => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; if (!s) return; if (dlg.big) grande(c, s, 10, 96 + i * 20); else Font.draw(c, s, 10, 124 + i * 12, '#303040'); });
  drawSom(c);
  if (dlg.n >= dlg.total && ((T >> 4) & 1)) { R(c, 226, 148, 7, 1, '#303040'); R(c, 227, 149, 5, 1, '#303040'); R(c, 228, 150, 3, 1, '#303040'); R(c, 229, 151, 1, 1, '#303040'); }
}
// quando um minijogo ou cartão cobre o alto da cena, o pedaço de cima do celular usa a mesma cor dele (sem emenda)
const _linha = document.createElement('canvas'); _linha.width = 240; _linha.height = 1;
const _lc = _linha.getContext('2d', { willReadFrequently: true }), _cobre = new WeakMap();
function desenharPorCima(c) {
  let v = _cobre.get(overlay);
  if (v && v.n++ < 20) { overlay(c); return v.sim; }
  _lc.drawImage(c.canvas, 0, EX, W, 1, 0, 0, W, 1); const antes = _lc.getImageData(0, 0, W, 1).data;
  overlay(c);
  _lc.drawImage(c.canvas, 0, EX, W, 1, 0, 0, W, 1); const dep = _lc.getImageData(0, 0, W, 1).data;
  let mudou = 0; for (let i = 0; i < W * 4; i += 4) if (Math.abs(antes[i] - dep[i]) + Math.abs(antes[i + 1] - dep[i + 1]) + Math.abs(antes[i + 2] - dep[i + 2]) > 6) mudou++;
  v = { n: 0, sim: mudou > W * .6 }; if (overlay) _cobre.set(overlay, v); return v.sim;
}
function render() {
  const c = ctx;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, W, H + EX);
  c.translate(0, EX);
  if (mode === 'title') drawTitle(c);
  else if (mode === 'home') drawHome(c);
  else if (mode === 'town') drawTownScene(c);
  else if (mode === 'nasceu') drawNascimento(c);
  else if (mode === 'mapa') drawViagem(c);
  else if (mode === 'place') drawPlace(c);
  const alto = EX && (mode === 'place' || mode === 'home') && !(overlay && overlay.cheia) ? lerOAlto(c) : null;   // lido antes do escurecer
  // lugar fechado tem parede; ao ar livre (e a casa, quando a cena é de céu) tem céu
  const dentro = !!alto && (mode === 'place' ? !(aoArLivre(place.bg) || place.bg === 'carro' || /^ch_/.test(place.bg) || CEU_ALTO[place.bg]) : !alto.ceu);
  let porCima = false;
  if (overlay) { if (EX && !overlay.cheia && mode !== 'mapa' && mode !== 'town') porCima = desenharPorCima(c); else overlay(c); }
  if (mode === 'home' && !overlay) { drawVisita(c); drawMao(c); }
  if (!overlay) drawFalinha(c);
  drawFx(c);
  let veu = 0;   // o escurecer do fim do dia: vale para a cena e para o céu de cima, senão aparece uma emenda
  if (mode !== 'title' && mode !== 'nasceu' && !(overlay && overlay.cheia)) { const h = horaAgora(), a = veu = (h >= 21 || h < 5) ? 0.28 : (h >= 18 || h < 7) ? 0.12 : 0; if (a) { const rua = mode === 'mapa' || mode === 'town'; R(c, 0, rua ? -EX : 0, W, rua ? EX + (mode === 'town' ? 160 : 112) : 112, 'rgba(24,20,70,' + a + ')'); } }
  if (porCima) R(c, 0, -EX, W, EX, _rgb(_maiorCor(c.getImageData(0, EX, W, 1).data, 1)));
  else if (dentro) paredeLisa(c, alto.faixa);   // a mesma cor da cena, já com a luz e o escurecer: sem emenda, sem enfeite
  else if (mode === 'place' && alto && place.bg !== 'carro') { if (CEU_ALTO[place.bg]) { c.drawImage(_fundo, 0, 0, W, 1, 0, -EX, W, EX); ceuCheio(c, T); CEU_ALTO[place.bg](c, T); } else ceuDoLugar(c, alto); if (aoArLivre(place.bg)) drawTempoRua(c, 0, -EX, W, EX, !CEU_ALTO[place.bg]); if (veu) R(c, 0, -EX, W, EX, 'rgba(24,20,70,' + veu + ')'); }
  else if (EX && !(overlay && overlay.cheia)) { if (mode === 'mapa') { /* o mapa já ocupa a tela toda */ } else if (mode === 'town') { /* a cidade também */ } else if (mode === 'nasceu') R(c, 0, -EX, W, EX, '#bfe6fa'); else if (mode === 'place') { c.drawImage(_fundo, 0, 0, W, 1, 0, -EX, W, EX); if (aoArLivre(place.bg) && place.bg !== 'carro') ceuCheio(c, T); if (CEU_ALTO[place.bg]) CEU_ALTO[place.bg](c, T); if (aoArLivre(place.bg)) drawTempoRua(c, 0, -EX, W, EX); if (veu) R(c, 0, -EX, W, EX, 'rgba(24,20,70,' + veu + ')'); } else c.drawImage(cv, 0, EX, W, 1, 0, -EX, W, EX); if (isNight() && mode !== 'nasceu' && mode !== 'mapa' && mode !== 'town' && !(mode === 'place' && place.bg === 'carro')) for (let yy = 8; yy < EX; yy += 22) for (let xx = ((yy / 22) & 1) * 14 + 6; xx < W; xx += 28) { const on = ((T >> 5) + xx + yy) % 5 ? 0.28 : 0.6; R(c, xx, -yy, 1, 3, 'rgba(255,255,255,' + on + ')'); R(c, xx - 1, -yy + 1, 3, 1, 'rgba(255,255,255,' + on + ')'); } }
  if (EX && mode !== 'mapa' && mode !== 'town' && mode !== 'title') semBlocoLiso(c);
  // o varal de Carnaval sobe pela parede, até logo abaixo do quadro de barrinhas
  if (mode === 'home' && !overlay && EX >= 70 && !(A.tub && !sleeping) && enfeiteDaEpoca() === 'carnaval') { c.save(); c.translate(0, -8); varalCarnaval(c); c.restore(); }
  if (mode === 'title' && !overlay && EX) { estrelasDoAlto(c); nomeDoJogo(c, -Math.round(EX * .5)); }
  if (mode === 'place' && !overlay) desenhaPlacas(c);
  if (mode === 'home' && !A.nopanel && EX >= 70 && !(overlay && overlay.cheia)) { c.save(); c.translate(0, -68); drawPanel(c); c.restore(); }
  if (!semRelogio && mode === 'home') drawConvite(c);
  if (!semRelogio && S && ((mode === 'home' && !A.nopanel) || (mode === 'place' && EX >= 70))) drawRelogio(c, EX >= 70 ? -65 : 3);
  if (fadeA > 0) R(c, 0, -EX, W, H + EX, 'rgba(14,10,30,' + fadeA.toFixed(3) + ')');   // antes das falas e dos menus: eles nunca ficam escondidos no escuro
  if (menuUI) drawMenu(c);
  if (mode === 'home' && naCasa && !sleeping && !A.nopanel && !dlg && !S.crianca) { drawAjuda(c); drawSalvar(c); }
  if (dlg) drawDialog(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
}
const PASSO = 1000 / 60;
let ultimoQuadro = 0, sobra = 0, erroVisto = '';
function frame(agora) {
  requestAnimationFrame(frame);
  const dt = Math.min(100, agora - (ultimoQuadro || agora - PASSO)); ultimoQuadro = agora; sobra += dt;
  if (sobra < PASSO - 1) return;   // telas de 90 e 120 Hz: mesma velocidade e menos bateria
  try {
    for (let i = 0; i < 4 && sobra >= PASSO - 1; i++) { update(); sobra -= PASSO; }
    if (sobra > PASSO) sobra = 0;
    render();
  } catch (e) { ctx.setTransform(1, 0, 0, 1, 0, 0); if (erroVisto !== String(e)) { erroVisto = String(e); console.error(e); } }
}
// só começa depois que todos os arquivos carregaram
addEventListener('DOMContentLoaded', () => { requestAnimationFrame(frame); boot(); });

// ajuda pra testes
window.__dbg = {
  S: () => S, setAge: m => { setAgeM(m); S.seenStage = curStage(); S.seenYear = Math.floor(ageM() / 12); S.seenMonth = Math.floor(ageM()); }, setNeeds: n => Object.assign(S.needs, n),
  press, say, choose, mode: () => mode, state: () => ({ mode, dlg: !!dlg, txt: dlg ? dlg.lines.join(' ') : null, sel: menuUI ? menuUI.sel : -1, menu: menuUI ? menuUI.items.map(i => i.t).join('|') : null, bg: place.bg, pesca: pesca ? pesca.state : null }), PLACES, enterPlace, cuidar, brincar, timing, set: (k, v) => { A = v; }, setMode: m => { mode = m; }
};
