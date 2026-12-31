'use strict';
// ===== Franca: o jogo do Sesi Franca no Pedrocão (torcer junto) e os arremessos na quadra =====
const ADVERSARIOS = ['FLAMENGO', 'MINAS', 'SÃO PAULO', 'PAULISTANO', 'BAURU', 'PINHEIROS', 'CORINTHIANS'];
const TORCIDA = [
  { k: 'maos', t: 'Mãos ao alto', pede: 'Mãos ao alto!', cor: '#d8ecff' },
  { k: 'grito', t: 'FRANCA!', pede: 'Grite FRANCA!', cor: '#ffd8d0' },
  { k: 'palmas', t: 'Palmas', pede: 'Bata palmas!', cor: '#fff0c0' }
];
const LANCES = {
  maos: ['Bola de três no ar!', 'Lá vem a enterrada!', 'Vamos fazer a ola!'],
  grito: ['Franca no ataque!', 'Falta pouco, empurra o time!', 'Contra-ataque do Franca!'],
  palmas: ['Hora da defesa!', 'Lance livre do Franca!', 'Tempo técnico, força ao time!']
};
const telaCheia = f => { f.cheia = true; return f; };   // usa a tela toda, inclusive o espaço de cima do celular em pé
const embaralhar = l => l.slice().sort(() => Math.random() - .5);

// ---------- desenhos ----------
const jogador = (c, x, y, camisa, faixa, passo) => {
  R(c, x - 3, y - 17, 6, 6, '#c8906a'); R(c, x - 3, y - 18, 6, 2, '#2a1a10'); R(c, x - 4, y - 11, 8, 7, camisa); R(c, x - 4, y - 8, 8, 1, faixa);
  R(c, x - 4, y - 4, 8, 3, camisa); R(c, x - 3, y - 1, 2, 3 - passo, '#c8906a'); R(c, x + 1, y - 1, 2, 2 + passo, '#c8906a');
};
const bolaBasquete = (c, x, y, r = 4) => { disc(c, x, y, r, r, '#e8702a'); R(c, x - r, y, r * 2 + 1, 1, '#5a2a10'); R(c, x, y - r, 1, r * 2 + 1, '#5a2a10'); };
const tabela = (c, x, y) => { R(c, x + 14, y - 22, 4, 112 - y + 22, '#4a4a52'); R(c, x - 2, y - 26, 20, 30, '#f4f4f8'); R(c, x + 3, y - 18, 10, 14, '#d8302c'); R(c, x + 5, y - 16, 6, 10, '#f4f4f8'); R(c, x - 16, y, 16, 2, '#f86020'); for (let i = 0; i < 5; i++) R(c, x - 15 + i * 3, y + 2, 1, 9, '#ffffff'); R(c, x - 13, y + 8, 10, 1, '#ffffff'); };
function arquibancada(c, y0, y1, pulo) {
  R(c, 0, y0, W, y1 - y0, '#2a3a6a');
  for (let y = y0 + 7, l = 0; y < y1 - 6; y += 12, l++) {
    R(c, 0, y + 7, W, 3, '#1c2850');
    for (let x = 4 + (l % 2) * 7; x < W; x += 14) {
      const s = (x * 7 + l * 13) % 9, sobe = pulo && ((T >> 3) + (x >> 4)) % 3 !== 0 ? 1 : 0, yy = y - (sobe ? 2 : 0);
      R(c, x - 4, yy + 2, 9, 7, ['#c8202c', '#ffffff', '#c8202c', '#e8404a'][s % 4]); disc(c, x, yy - 1, 3, 3, ['#d8a078', '#8a5a3a', '#f0c8a0'][s % 3]);
      if (sobe) { R(c, x - 6, yy - 6, 2, 8, '#d8a078'); R(c, x + 5, yy - 6, 2, 8, '#d8a078'); }
    }
  }
}
function torcedorLili(c, x, y, k, gesto) {
  const st = curStage(), o = { stage: st, t: T, mood: 'happy', bow: S.bow, hair: S.hair, nails: S.nails, pose: gesto === 'maos' || gesto === 'grito' ? 'up' : gesto === 'palmas' ? 'hug' : undefined };
  const e = k * PSC[st] / 2;   // o mesmo tamanho dela perto dos adultos que nos lugares
  c.save(); c.translate(x, y - (gesto && (T >> 3) & 1 ? 3 : 0)); c.scale(e, e); if (st === 0) drawBaby(c, 0, 0, o); else if (st === 1) drawCrawler(c, 0, 0, o); else drawGirl(c, 0, 0, o); c.restore();
}
function familiaNaTorcida(c, k, gesto) {
  [['papaleco', 20], ['mamaleca', 56], ['ro', 100], ['pedrao', 136], ['ju', 173]].forEach(([id, x], i) => {
    const pula = gesto && ((T >> 3) + i) & 1 ? 3 : 0, y = 110 - pula;
    retrato(c, id, x, y, k, { wave: false, prop: null });
    const kp = k * (PEOPLE[id].sz || 1), ombro = y - Math.round(24 * kp), l = Math.round(17 * kp);
    if (gesto === 'maos') [-1, 1].forEach(d => { R(c, x + d * Math.round(9 * k) - 2, ombro - l, 4, l, '#e0aa84'); disc(c, x + d * Math.round(9 * k), ombro - l, 3, 3, '#e9b894'); });
    if (gesto === 'palmas') { const a = (T >> 2) & 1 ? 1 : 5; disc(c, x - a - 1, ombro + 6, 3, 3, '#e9b894'); disc(c, x + a + 1, ombro + 6, 3, 3, '#e9b894'); if (a === 1) R(c, x - 1, ombro - 1, 2, 4, '#f8d95e'); }
    if (gesto === 'grito') disc(c, x, y - Math.round(31 * kp), 2, 3, '#5a1a1a');
  });
  torcedorLili(c, 214, 110, k, gesto);
}
const icoTorcida = {
  maos: (c, x, y) => { [-9, 7].forEach(d => { R(c, x + d, y + 6, 3, 14, '#c8906a'); disc(c, x + d + 1, y + 5, 3, 4, '#e9b894'); }); disc(c, x, y + 16, 6, 6, '#e9b894'); },
  grito: (c, x, y) => { disc(c, x - 8, y + 12, 9, 9, '#e9b894'); R(c, x - 13, y + 8, 3, 3, '#24243a'); disc(c, x - 5, y + 15, 3, 4, '#5a1a1a'); [[3, 7, 7], [5, 13, 10], [3, 19, 7]].forEach(([a, b, l]) => R(c, x + a, y + b, l, 2, '#d8302c')); },
  palmas: (c, x, y) => { R(c, x - 10, y + 7, 8, 13, '#e9b894'); R(c, x + 2, y + 7, 8, 13, '#c8906a'); R(c, x - 1, y + 1, 2, 5, '#e8902a'); R(c, x - 8, y + 2, 3, 3, '#e8902a'); R(c, x + 6, y + 2, 3, 3, '#e8902a'); }
};

// ---------- o jogo: cada lance pede um jeito de torcer; todo grito ajuda ----------
async function jogoDoFranca() {
  const adv = pick(ADVERSARIOS), N = 8, pedidos = embaralhar(['maos', 'grito', 'palmas', 'maos', 'grito', 'palmas', 'grito', 'maos']);
  let nos = 60 + Math.floor(Math.random() * 8), eles = nos + pick([-1, 0, 1]), certos = 0, torcida = 0, sel = 1, pede = null, gesto = null, lance = 0, frase = 'Último quarto!', voo = null, saiu = false;
  await say('Hoje tem Franca contra ' + adv.charAt(0) + adv.slice(1).toLowerCase() + ' no Pedrocão! Vamos torcer bem alto?', { who: 'PEDRÃO' });
  semRelogio = true;
  const botoes = i => [2 + i * 79, 114, 77, 45];
  overlay = telaCheia(c => {
    const alto = EX >= 70, y0 = -EX, k = alto ? 1.55 : 1.15;
    R(c, 0, y0, W, EX + 112, '#1c2450');
    const quadra = alto ? -18 : 56;
    arquibancada(c, y0 + (alto ? 58 : 32), quadra, !!gesto);
    R(c, 0, quadra, W, 112 - quadra, '#d89a58'); for (let x = 0; x < W; x += 16) R(c, x, quadra, 1, 112 - quadra, '#b87a40'); R(c, 0, quadra, W, 2, '#ffffff');
    const py = quadra + (alto ? 34 : 22);
    tabela(c, 218, py - 24);
    for (let i = 0; i < 3; i++) { const m = Math.sin(T / 17 + i * 2) * 14; jogador(c, Math.round(60 + i * 48 + m), py + (i % 2) * 10, '#ffffff', '#c8202c', (T >> 3) & 1); jogador(c, Math.round(82 + i * 48 - m * .7), py + 6 - (i % 2) * 8, '#1c3a8a', '#f8d95e', (T >> 3) & 1); }
    if (voo) { const p = clamp((performance.now() - voo.t0) / 800, 0, 1), x = 90 + (210 - 90) * p, yy = py - 14 + (py - 22 - (py - 14)) * p - Math.sin(p * Math.PI) * (voo.entra ? 34 : 22); bolaBasquete(c, Math.round(x), Math.round(yy)); }
    else bolaBasquete(c, 96 + Math.round(Math.sin(T / 9) * 30), py + 4 - Math.round(Math.abs(Math.sin(T / 5)) * 12), 3);
    // placar
    const ph = alto ? 30 : 18; box(c, 2, y0 + 2, 236, ph, { fill: '#24243a', inner: '#c8202c' });
    const ty = y0 + (alto ? 13 : 8);
    Font.draw(c, 'FRANCA', 9, ty, '#ffffff'); Font.draw(c, adv, 231 - Font.width(adv), ty, '#ffffff');
    const pl = nos + ' x ' + eles; if (alto) grande(c, pl, 120 - Font.width(pl), y0 + 9, '#f8d95e'); else Font.draw(c, pl, 120 - (Font.width(pl) >> 1), ty, '#f8d95e');
    // o que o lance pede
    const texto = pede ? TORCIDA.find(t => t.k === pede).pede : frase, by = y0 + ph + 4;
    if (alto) { const L = Font.wrap(frase, 220); box(c, 2, by, 236, 24 + L.length * 10, { fill: '#fffaf0', inner: '#f8b040' }); L.slice(0, 2).forEach((l, i) => Font.draw(c, l, 9, by + 5 + i * 10, '#6a6a88')); if (pede) grande(c, texto, 9, by + 17, '#c8202c'); }
    else { const t = pede ? frase + ' ' + texto : frase; box(c, 2, by, 236, 13, { fill: '#fffaf0', inner: '#f8b040' }); Font.draw(c, t, 8, by + 3, pede ? '#c8202c' : '#303040'); }
    familiaNaTorcida(c, k, gesto);
    if (gesto === 'grito') for (let i = 0; i < 3; i++) { const yy = (alto ? 40 : 60) - ((T * .8 + i * 26) % 60); grande(c, 'FRAN-CA!', 20 + i * 66 + Math.round(Math.sin(T / 8 + i) * 5) - (i === 2 ? 30 : 0), Math.round(yy), '#ffffff', '#c8202c'); }
    R(c, 0, 112, W, 48, '#24243a');
    TORCIDA.forEach((t, i) => { const [x, y, w, h] = botoes(i), on = i === sel; box(c, x, y, w, h, { fill: t.cor, inner: on ? '#e8407a' : '#c8d4f0', line: on ? '#8a1a48' : '#383848' }); icoTorcida[t.k](c, x + (w >> 1), y + 4); Font.draw(c, t.t, x + ((w - Font.width(t.t)) >> 1), y + h - 11, '#303040'); });
  });
  try {
    for (lance = 0; lance < N && !saiu; lance++) {
      pede = pedidos[lance]; frase = pick(LANCES[pede]); gesto = null; voo = null; falar(frase + ' ' + TORCIDA.find(t => t.k === pede).pede);
      let feito = null;
      const ate = performance.now() + (S.desafio ? 3500 : 1e9);
      while (!feito) {
        const e = await entrada(S.desafio ? ate - performance.now() : 0);
        if (!e) break;
        if (e.k === 'b') { saiu = true; break; }
        if (e.k === 'left' || e.k === 'up') { sel = (sel + 2) % 3; sfx('ok'); continue; }
        if (e.k === 'right' || e.k === 'down') { sel = (sel + 1) % 3; sfx('ok'); continue; }
        if (e.k === 'a') feito = TORCIDA[sel].k;
        if (e.x !== undefined) { const i = [0, 1, 2].find(i => { const [x, , w] = botoes(i); return e.y > 104 && e.x >= x && e.x < x + w; }); if (i !== undefined) { sel = i; feito = TORCIDA[i].k; } }
      }
      if (saiu) break;
      const certo = feito === pede; pede = null;
      if (feito) {
        gesto = feito; torcida += certo ? 2 : 1; if (certo) certos++;
        if (feito === 'grito') { falar('Franca! Franca!'); [0, .25, .5, .75].forEach((w, i) => tone(i % 2 ? 330 : 440, .22, 'sawtooth', .04, w)); }
        else if (feito === 'palmas') for (let i = 0; i < 6; i++) tone(900, .03, 'square', .04, i * .16);
        else [523, 659, 784].forEach((f, i) => tone(f, .12, 'triangle', .05, i * .1));
      }
      const defesa = pedidos[lance] === 'palmas';
      const entra = !defesa && Math.random() < (certo ? .9 : feito ? .6 : .3);
      if (!defesa) voo = { t0: performance.now(), entra };
      await wait(850);
      if (!defesa) { const pts = entra ? pick([2, 2, 3]) : 0; nos += pts; frase = entra ? (pts === 3 ? 'CESTA DE TRÊS DO FRANCA!' : 'CESTA DO FRANCA!') : 'Bateu no aro... vamos, Franca!'; if (entra) { sfx('good'); burst('star', 5, 208, 30); } }
      else { const passou = !certo && Math.random() < .7; if (passou) eles += 2; frase = passou ? 'Eles fizeram dois. Força, Franca!' : 'QUE DEFESA! A bola é do Franca!'; if (!passou) sfx('good'); }
      await wait(900);
      if (lance % 2 && lance < N - 1 && Math.random() < .7) eles += 2;
    }
    if (!saiu) {
      const venceu = certos >= 5;
      gesto = null; frase = 'Última bola...'; await wait(900);
      if (venceu) { if (nos <= eles) { voo = { t0: performance.now(), entra: true }; await wait(850); nos = eles + 2; } gesto = 'maos'; frase = 'O FRANCA VENCEU!'; sfx('good'); burst('heart', 8, 120, 40); falar('O Franca venceu!'); }
      else { if (eles <= nos) eles = nos + pick([1, 2]); gesto = 'palmas'; frase = 'Foi por pouco!'; }
      await wait(2200);
    }
  } finally { overlay = tapHandler = null; semRelogio = false; }
  if (saiu) return;
  passar(60); add({ diversao: 20 + certos * 2, carinho: 10, sono: -8 }); marcar('brinquedo'); grant('torcida');
  await say(certos >= 5 ? 'O Franca ganhou! Com uma torcida dessas, não tinha como perder!' : 'Perdemos por pouquinho. Franca a gente apoia ganhando ou perdendo!', { who: 'PEDRÃO' });
  await rewardStars('jogo_franca', 1 + (certos >> 1));
}

// ---------- os arremessos: pequena, quem joga por ela são o Papaleco e a Mamaleca ----------
async function quadraDeBasquete(comPedrao) {
  const m = mesAtual(), pequena = m < 48, baixa = !pequena && m < 96, N = pequena ? 6 : 5;
  const vez = i => pequena ? (i % 2 ? 'mamaleca' : 'papaleco') : 'lili';
  const NOMES = { papaleco: 'Papaleco', mamaleca: 'Mamaleca', lili: 'Lilívia' };
  const FALAS = { papaleco: ['Olha a pontaria do papai, filha!', 'Essa é para você, Lilívia!'], mamaleca: ['Deixa com a mamãe!', 'Agora aprende comigo.'], lili: ['Vai, Lilívia!', 'Olho no aro!'] };
  await say(pequena ? 'A Lilívia ainda é pequena: hoje quem arremessa por ela são o Papaleco e a Mamaleca!' : baixa ? 'A Lilívia já arremessa! A cesta dela é mais baixinha.' : 'Cesta de gente grande! Mostra o que você sabe, Lilívia!', { who: comPedrao ? 'PEDRÃO' : 'PAPALECO' });
  let cestas = 0, dele = 0, i = 0, voo = null, msg = '', t0 = performance.now(), parado = null, quem = vez(0), saiu = false;
  const periodo = () => S.desafio ? 1200 : 2200, zona = () => (S.desafio ? .09 : .17) + (baixa ? .04 : 0);
  const marca = () => { if (parado !== null) return parado; const x = ((performance.now() - t0) / periodo()) % 2; return x < 1 ? x : 2 - x; };
  semRelogio = true;
  overlay = telaCheia(c => {
    const alto = EX >= 70, y0 = -EX, aro = baixa ? 56 : alto ? -8 : 34;
    R(c, 0, y0, W, EX + 112, '#2a3a6a');
    arquibancada(c, y0 + (alto ? 36 : 18), alto ? 44 : 60, voo && voo.entra);
    R(c, 0, 80, W, 32, '#d89a58'); for (let x = 0; x < W; x += 16) R(c, x, 80, 1, 32, '#b87a40'); R(c, 0, 80, W, 2, '#ffffff');
    tabela(c, 212, aro);
    const k = alto ? 1.6 : 1.3, x0 = 46;
    if (quem === 'pedrao') retrato(c, 'pedrao', x0, 108, k, { wave: false, prop: null }); else if (quem === 'lili') torcedorLili(c, x0, 108, k + .2, voo ? 'maos' : null); else retrato(c, quem, x0, 108, k, { wave: false, prop: null });
    if (pequena) torcedorLili(c, 108, 110, k, voo && voo.entra ? 'maos' : null);
    const mx = x0 + 16, my = 108 - Math.round((quem === 'lili' ? 34 : 40) * k);
    if (voo) {
      const p = clamp((performance.now() - voo.t0) / 750, 0, 1), x = mx + (voo.tx - mx) * p, y = my + (voo.ty - my) * p - Math.sin(p * Math.PI) * voo.arco;
      if (p < 1) bolaBasquete(c, Math.round(x), Math.round(y), 5);
      else { const q = clamp((performance.now() - voo.t0 - 750) / 450, 0, 1); bolaBasquete(c, Math.round(voo.tx + (voo.entra ? 0 : -30 * q)), Math.round(voo.ty + (103 - voo.ty) * q * q), 5); }
    } else bolaBasquete(c, mx, my, 5);
    box(c, 2, y0 + 2, 236, 18, { fill: '#24243a', inner: '#f86020' });
    const pl = pequena ? 'Cestas da família: ' + cestas : 'Cestas da Lilívia: ' + cestas; Font.draw(c, pl, 9, y0 + 8, '#ffffff');
    const t2 = comPedrao ? 'Pedrão: ' + dele : (Math.min(i + 1, N)) + ' de ' + N; Font.draw(c, t2, 231 - Font.width(t2), y0 + 8, '#f8d95e');
    R(c, 0, 112, W, 48, '#f8f8f4'); R(c, 0, 112, W, 1, '#383848');
    const texto = msg || (quem === 'pedrao' ? 'Vez do Pedrão...' : 'Toque quando a bolinha estiver no verde!');
    Font.draw(c, texto, (W - Font.width(texto)) >> 1, 119, '#303040');
    const bx = 20, bw = 200, w = zona(); R(c, bx - 1, 132, bw + 2, 12, '#383848'); R(c, bx, 133, bw, 10, '#f0a0a0'); R(c, bx + Math.round((.5 - w - .1) * bw), 133, Math.round((w + .1) * 2 * bw), 10, '#f8d95e'); R(c, bx + Math.round((.5 - w) * bw), 133, Math.round(w * 2 * bw), 10, '#6ac86a');
    if (quem !== 'pedrao') bolaBasquete(c, bx + Math.round(marca() * bw), 138, 6);
    const d = NOMES[quem] || 'Pedrão'; Font.draw(c, d, 8, 149, '#b0306a'); Font.draw(c, 'B: sair', 232 - Font.width('B: sair'), 149, '#8a8aa0');
  });
  // arremesso: erro = distância do meio da barra (negativo: curto; positivo: forte demais)
  const lanca = async (erro) => {
    const alto = EX >= 70, aro = baixa ? 56 : alto ? -8 : 34, w = zona(), a = Math.abs(erro), aro_ = a > w && a <= w + .1, entra = a <= w || (aro_ && Math.random() < .5);
    voo = { t0: performance.now(), entra, arco: baixa ? 36 : 52, tx: entra ? 204 : aro_ ? 196 : erro < 0 ? 160 : 212, ty: entra ? aro + 2 : aro_ ? aro - 2 : erro < 0 ? aro + 14 : aro - 20 };
    tone(300, .15, 'triangle', .05); await wait(760);
    if (entra) { sfx('good'); burst('star', 6, 204, Math.max(8, aro)); } else sfx('miss');
    msg = entra ? (a <= w / 2 ? 'CHUÁ! Nem tocou no aro!' : 'CESTA!') : aro_ ? 'Rodou no aro e saiu!' : erro < 0 ? 'Fraquinho demais!' : 'Forte demais!'; falar(msg);
    await wait(900); voo = null; msg = '';
    return entra;
  };
  try {
    for (i = 0; i < N; i++) {
      quem = vez(i); parado = null; t0 = performance.now(); msg = pick(FALAS[quem]); await wait(700); msg = '';
      const e = await entrada(); if (e.k === 'b') { saiu = true; break; }
      if (e.k && e.k !== 'a') { i--; continue; }
      parado = marca(); if (await lanca(parado - .5)) cestas++;
      if (comPedrao) { quem = 'pedrao'; parado = .5; await wait(500); if (await lanca(Math.random() < .65 ? 0 : pick([-.4, .4]))) dele++; }
    }
  } finally { overlay = tapHandler = null; semRelogio = false; }
  if (saiu) return;
  passar(30); add({ diversao: 18 + cestas * 3, carinho: 10, sono: -5 }); marcar('bola'); grant('cesta');
  const fim = comPedrao ? (cestas > dele ? 'Vocês ganharam de mim! Quero revanche!' : cestas < dele ? 'Ganhei! Mas vocês jogam muito!' : 'Empate! Todo mundo campeão!') : cestas >= N - 1 ? 'Que pontaria! A quadra inteira aplaudiu!' : cestas ? 'Muito bem! ' + cestas + (cestas === 1 ? ' cesta.' : ' cestas.') : 'Hoje a bola não quis entrar. Vale o riso!';
  await say(fim, { who: comPedrao ? 'PEDRÃO' : 'MAMALECA' });
  await rewardStars('cesta', 1 + cestas);
}

// ---------- o Pedrocão no mapa de Franca ----------
PREDIOS.pedrocao = (c, x, y) => { MINIATURA.pedrocao(c, x, y); placa(c, x, y - 3, 'PEDROCÃO'); };
Object.assign(PLACE_NAMES, { pedrocao: 'Ginásio Pedrocão (Franca)' });
Object.assign(VIAGEM, { pedrocao: 240 });
Object.assign(CAR_DEST, { pedrocao: [['PAPALECO', 'Rumo ao Pedrocão! Hoje tem basquete.'], ['MAMALECA', 'Já vai treinando o grito, filha: Fran-ca!']] });
Object.assign(CAR_VOLTA, { pedrocao: [['MAMALECA', 'Voltamos sem voz, mas voltamos felizes.'], ['PAPALECO', 'Aquela última cesta eu vou contar a semana inteira.']] });
Object.assign(CAR_CHEGADA, { pedrocao: 'Chegamos no Pedrocão! Olha o tamanho da torcida!' });
CONVITES.push(['pedrocao', 'PEDRÃO', 'Hoje tem jogo do Franca no Pedrocão! Vamos torcer?', 'Torcer no Pedrocão']);
VIAGEM.pedrocao = VIAGEM.casaro;
ACH.push(['torcida', 'Torcedora no Pedrocão'], ['cesta', 'Primeiros arremessos']);
PLACES.pedrocao = async function () {
  place.lx = 190; PEOPLE.pedrao.sz = idadeDoPedrao() < 16 ? 1.02 : 1.07;
  const turma = () => { place.actors = [actor('papaleco', 20), actor('mamaleca', 54), actor('ro', 90), actor('pedrao', 122), actor('ju', 156)]; };
  turma();
  await say('Vocês vieram! Vamos ver o jogo ou arremessar primeiro?', { who: 'PEDRÃO' }); marcar('v_tur_franca'); await carimboCidade(CIDADES.tur_franca, CIDADES.tur_franca.lugares.find(l => l.id === 'pedrocao'));
  const pedrao = { t: 'Pedrão', who: 'PEDRÃO', ach: 'pedrao', semExtras: true, a: [['Arremessar juntos', cestaComPedrao], ['Gritar Franca!', brinca('Os dois gritaram "Franca!" até o ginásio inteiro olhar.', 'note')], ['Toca aqui', brinca('Ela bateu a mãozinha na mão grande dele. Time fechado!')], ['Abraço', brinca('Abraço de torcedor, apertado.')]] };
  for (let sel = 0; ;) {
    const i = await choose(['Ver o jogo', 'Arremessar', 'Com o Pedrão', 'Tirar foto', 'Ir embora'], { cols: 2, start: sel, prompt: 'O que vamos fazer no Pedrocão?' });
    if (i < 0 || i > 3) break;
    sel = i;
    if (i === 0) await jogoDoFranca();
    else if (i === 1) await quadraDeBasquete();
    else if (i === 2) await comPessoa(pedrao);
    else await tirarFoto();
    turma(); await flushAch(); await conferirDesejo();
  }
  place.lx = 190;
};
