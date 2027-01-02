'use strict';
// ===== Minijogos curtos, para a família brincar junto. Todos: toque na tela ou use os botões; B pula =====
const faixa = (c, txt, dir) => { box(c, 0, 112, W, 48, { fill: '#f0f0f8' }); Font.draw(c, txt, (W - Font.width(txt)) >> 1, 120, '#303040'); const d = dir || 'B: pular'; Font.draw(c, d, 230 - Font.width(d), 148, '#8a8aa0'); };
const centro = (c, t, y, cor) => Font.draw(c, t, (W - Font.width(t)) >> 1, y, cor || '#303040');
// espera uma tecla ou um toque na tela; devolve { k } ou { x, y }; null se o tempo acabar
function entrada(ms) {
  return new Promise(res => {
    let t = null; const fim = v => { clearTimeout(t); tapHandler = null; const i = waiters.indexOf(tecla); if (i >= 0) waiters.splice(i, 1); res(v); };
    const tecla = k => fim({ k }); waiters.push(tecla); tapHandler = (x, y) => fim({ x, y });
    if (ms) t = setTimeout(() => fim(null), Math.max(1, ms));
  });
}
// deixa o minijogo com começo, meio e fim limpos, mesmo se der erro
// as setas vão para onde apontam: o ponto mais próximo naquela direção; no fim do caminho, dá a volta
function paraOLado(P, atual, k) {
  const d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[k]; if (!d) return atual;
  let melhor = -1, nota = 1e9, volta = atual, longe = 0;
  P.forEach(([x, y], i) => {
    if (i === atual) return; const dx = x - P[atual][0], dy = y - P[atual][1], frente = dx * d[0] + dy * d[1], lado = Math.abs(dx * d[1] - dy * d[0]);
    if (frente > 2 && frente + lado * 1.5 < nota) { nota = frente + lado * 1.5; melhor = i; }
    if (-frente - lado * .5 > longe) { longe = -frente - lado * .5; volta = i; }
  });
  return melhor >= 0 ? melhor : volta;
}
async function rodada(desenho, fn) { overlay = desenho; try { return await fn(); } finally { overlay = null; tapHandler = null; } }

// ---------- 1. Cadê? Achou!: quem se escondeu mexe o esconderijo de levinho ----------
const ESCONDERIJOS = ['cortina', 'caixa', 'almofada'];
function drawEsconderijo(c, tipo, x, mexe, aberto) {
  const j = mexe ? Math.round(Math.sin(T / 2.5) * 2) : 0; x += j;
  if (tipo === 'cortina') { R(c, x - 24, 30, 48, 3, '#8a5a38'); if (aberto) { R(c, x - 24, 33, 9, 70, '#d8587a'); R(c, x + 15, 33, 9, 70, '#d8587a'); } else for (let i = 0; i < 6; i++) R(c, x - 24 + i * 8, 33, 8, 70, i % 2 ? '#d8587a' : '#e87a96'); }
  if (tipo === 'caixa') { const y = 62; if (aberto) { R(c, x - 28, y - 4, 10, 4, '#e0b070'); R(c, x + 18, y - 4, 10, 4, '#e0b070'); } R(c, x - 22, y + (aberto ? 16 : 0), 44, 42 - (aberto ? 16 : 0), '#d8a060'); if (!aberto) { R(c, x - 24, y - 4, 48, 8, '#e8b878'); R(c, x - 3, y - 4, 6, 20, '#f4dca8'); } R(c, x - 22, 100, 44, 4, '#a87840'); }
  if (tipo === 'almofada') { const y = aberto ? 92 : 80; disc(c, x, y + 10, 25, 14, '#5a9ad0'); disc(c, x, y + 8, 21, 11, '#7ab4e4'); R(c, x - 2, y + 5, 4, 4, '#f8d95e'); if (!aberto) { disc(c, x, 62, 20, 12, '#f0a04a'); disc(c, x, 60, 16, 9, '#f8b868'); } }
}
async function jogoEsconde(who, turnos = 3) {
  const a = place.actors[atorDe(who)], XS = [44, 120, 196], casa = mode === 'home';
  let certo = 0, sel = 1, onde = 0, abriu = -1, msg = '';
  const pessoa = (c, x) => { if (casa || !a) c.drawImage(ICON.heart, x - 8, 60, 16, 16); else drawSized(c, x, 104, 1.6, cc => { if (a.custom) desenhaBicho(a.custom)(cc, 0, 0, T); else if (a.peer && stageOf(ageM() + PEER_MODEL[a.id].dage) < 2) withLook(PEER_MODEL[a.id].pal, () => drawBaby(cc, 0, 0, { stage: 0, mood: 'happy', bow: PEER_MODEL[a.id].bow, suit: PEER_MODEL[a.id].suit, t: T })); else drawPerson(cc, 0, 0, Object.assign({ t: T }, a, { arms: 'up', face: 'uau' })); }); };
  return rodada(c => {
    R(c, 0, 0, W, 112, '#fbe8d0'); R(c, 0, 88, W, 24, '#e0b888'); Font.draw(c, 'CADÊ? ACHOU!', 8, 6, '#a04a6a');
    for (let i = 0; i < turnos; i++) { c.drawImage(ICON.star, 226 - i * 12, 5); if (i >= certo) R(c, 226 - i * 12, 5, 8, 8, 'rgba(251,232,208,.75)'); }
    XS.forEach((x, i) => { if (abriu === i && i === onde) pessoa(c, x); drawEsconderijo(c, ESCONDERIJOS[i], x, abriu < 0 && i === onde && (T % 100) < 26, abriu === i); });
    if (abriu < 0) { const x = XS[sel], y = 18 + Math.round(Math.sin(T / 8) * 2); R(c, x - 1, y, 3, 5, '#e84a4a'); for (let i = 0; i < 4; i++) R(c, x - 3 + i, y + 5 + i, 7 - i * 2, 1, '#e84a4a'); }
    faixa(c, msg || 'Qual deles se mexeu? Toque ou escolha!');
  }, async () => {
    for (let r = 0; r < turnos; r++) {
      onde = Math.floor(Math.random() * 3); abriu = -1; msg = '';
      for (; ;) {
        const e = await entrada();
        if (e.k === 'b') return certo;
        if (e.k === 'left') { sel = Math.max(0, sel - 1); sfx('ok'); continue; }
        if (e.k === 'right') { sel = Math.min(2, sel + 1); sfx('ok'); continue; }
        if (e.k && e.k !== 'a') continue;
        if (e.x !== undefined) { if (e.y > 112) continue; sel = XS.reduce((m, x, i) => Math.abs(x - e.x) < Math.abs(XS[m] - e.x) ? i : m, 0); }
        abriu = sel; if (sel === onde) { certo++; msg = pick(['Achou!', 'Achou! Que esperta!', 'Buuu! Achou!']); sfx('good'); burst('heart', 4, XS[sel], 50); await wait(1000); break; }
        msg = pick(['Aqui não tem ninguém...', 'Só tinha poeira! Tenta outro.', 'Hummm, não é esse!']); sfx('miss'); await wait(750); abriu = -1; msg = '';
      }
    }
    return certo;
  });
}
// ---------- 2. Bolhas de sabão: estourar o máximo que der ----------
async function jogoBolhas(meta = 10, seg = 14, vel = 1) {
  if (!S.desafio) { seg = Math.round(seg * 1.5); vel *= 0.7; }
  const bs = []; let n = 0; const fim = performance.now() + seg * 1000;
  const nova = () => ({ x: 24 + Math.random() * 192, y: 118 + Math.random() * 30, r: 7 + Math.random() * 6, v: (0.45 + Math.random() * 0.4) * vel, f: Math.random() * 6, cor: pick(['rgba(140,210,250,.75)', 'rgba(250,180,220,.75)', 'rgba(190,240,190,.75)', 'rgba(250,230,150,.75)']) });
  for (let i = 0; i < 7; i++) { const b = nova(); b.y -= i * 16; bs.push(b); }
  let ult = T;
  const passo = () => { const d = Math.min(4, T - ult); ult = T; bs.forEach((b, i) => { b.y -= b.v * d; if (b.y < -b.r) bs[i] = nova(); }); };
  const estourar = b => { n++; sfx('heart'); burst('star', 2, b.x, b.y); bs[bs.indexOf(b)] = nova(); };
  return rodada(c => {
    passo(); R(c, 0, -EX, W, EX + 112, 'rgba(200,235,252,.55)');
    c.save(); c.beginPath(); c.rect(0, 1, W, 111); c.clip(); bs.forEach(b => { const x = b.x + Math.sin(T / 24 + b.f) * 5; b.vx = x; disc(c, x, b.y, b.r, b.r, b.cor); R(c, x - b.r * 0.4, b.y - b.r * 0.5, 2, 2, '#ffffff'); }); c.restore();
    faixa(c, 'Estoure as bolhas! ' + n + ' de ' + meta); const p = clamp((fim - performance.now()) / (seg * 1000), 0, 1); R(c, 20, 134, 200, 6, '#dcdce6'); R(c, 20, 134, Math.round(200 * p), 6, '#5aa8e0');
  }, async () => {
    while (n < meta) {
      const e = await entrada(fim - performance.now());
      if (!e || e.k === 'b') break;
      const vis = bs.filter(b => b.y > -EX && b.y < 108); if (!vis.length) continue;
      if (e.x !== undefined) { const b = vis.map(q => [Math.hypot((q.vx || q.x) - e.x, q.y - e.y), q]).sort((p, q) => p[0] - q[0])[0]; if (b[0] < b[1].r + 9) estourar(b[1]); }
      else estourar(vis.sort((p, q) => p.y - q.y)[0]);   // no botão, estoura a mais alta
    }
    await wait(350); return n;
  });
}
// ---------- 3. Cosquinha: quanto mais rápido, mais risada ----------
async function jogoCosquinha(seg = 7) {
  if (!S.desafio) seg += 4;
  let g = 0, n = 0, ganhou = false; const fim = performance.now() + seg * 1000, HA = ['ha!', 'hi hi!', 'hahaha!', 'ai, ai!', 'hihihi!', 'HAHAHA!']; const soltas = [];
  return rodada(c => {
    R(c, 0, 0, W, 112, '#ffeef4'); const st = curStage(), t = g > 0 ? Math.round(Math.sin(T / 2) * Math.min(3, g / 25)) : 0;
    const o = { stage: st, t: T, mood: g > 15 ? 'happy' : 'ok', bow: S.bow, hair: S.hair, nails: S.nails, pose: g > 60 ? 'up' : undefined };
    c.save(); c.translate(120 + t, 104); c.scale(2, 2); if (st === 0) drawBaby(c, 0, 0, o); else if (st === 1) drawCrawler(c, 0, 0, o); else drawGirl(c, 0, 0, o); c.restore();
    const mao = Math.round(Math.sin(T / 3) * 4); [[92, 78], [148, 78]].forEach(([x, y], i) => { const mx = x + (i ? -mao : mao); R(c, mx - 5, y, 10, 8, '#e0b090'); for (let k = 0; k < 4; k++) R(c, mx - 5 + k * 3, y - 4 + ((T >> 2) + k) % 3, 2, 5, '#e0b090'); });
    for (let i = soltas.length - 1; i >= 0; i--) { const s = soltas[i]; s.y -= 0.5; if (--s.v < 0) soltas.splice(i, 1); else Font.draw(c, s.t, s.x, Math.round(s.y), '#d8407a', '#ffffff'); }
    faixa(c, ganhou ? 'Gargalhada máxima!' : 'Toque bem rápido para fazer cosquinha!');
    R(c, 20, 134, 200, 9, '#383848'); R(c, 21, 135, 198, 7, '#dcdce6'); R(c, 21, 135, Math.round(198 * g / 100), 7, g > 70 ? '#f06a9a' : '#f8b040');
  }, async () => {
    while (performance.now() < fim && g < 100) {
      const e = await entrada(Math.min(180, fim - performance.now()));
      if (e && e.k === 'b') break;
      if (!e) { g = Math.max(0, g - 1.2); continue; }
      n++; g = Math.min(100, g + 7); if (n % 2) { soltas.push({ t: pick(HA), x: 40 + Math.random() * 140, y: 20 + Math.random() * 50, v: 40 }); tone(500 + Math.random() * 500, .07, 'triangle', .05); }
    }
    ganhou = g >= 100; if (ganhou) { sfx('good'); burst('heart', 6, 120, 50); } await wait(ganhou ? 900 : 350);
    return ganhou ? 3 : g > 60 ? 2 : 1;
  });
}
// ---------- 4. Siga o ritmo: olhar a sequência e repetir ----------
const RITMO = [{ k: 'up', x: 120, y: 30, cor: '#f8d95e', f: 659, t: 'Palma' }, { k: 'left', x: 72, y: 60, cor: '#f06a9a', f: 392, t: 'Pé' }, { k: 'right', x: 168, y: 60, cor: '#5aa8e0', f: 523, t: 'Giro' }, { k: 'down', x: 120, y: 90, cor: '#5ac07a', f: 330, t: 'Pulo' }];
async function jogoRitmo(quantos, ms = 380) {
  if (!S.desafio) ms = Math.round(ms * 1.35);
  const seq = []; let aceso = -1, vez = false, certo = 0, msg = 'Olhe a sequência...';
  const meta = quantos || (curStage() < 2 ? 3 : curStage() < 4 ? 4 : 5);
  const toca = async (i, ms) => { aceso = i; tone(RITMO[i].f, .22, 'triangle', .07); await wait(ms); aceso = -1; await wait(90); };
  return rodada(c => {
    R(c, 0, 0, W, 112, '#3a2f6a'); for (let i = 0; i < 24; i++) R(c, (i * 47) % W, (i * 31 + (T >> 2)) % 112, 2, 2, ['#f8d95e', '#f06a9a', '#5aa8e0'][i % 3]);
    RITMO.forEach((p, i) => { const on = aceso === i; disc(c, p.x, p.y, 25, 14, on ? '#ffffff' : 'rgba(0,0,0,.25)'); disc(c, p.x, p.y, 23, 12, on ? '#fffbe0' : p.cor); Font.draw(c, p.t, p.x - (Font.width(p.t) >> 1), p.y - 3, '#303040'); });
    Font.draw(c, 'SIGA O RITMO', 6, 5, '#ffffff'); const s = certo + '/' + meta; Font.draw(c, s, 232 - Font.width(s), 5, '#ffffff');
    faixa(c, msg);
  }, async () => {
    await wait(500);
    while (certo < meta) {
      seq.push(Math.floor(Math.random() * 4)); vez = false; msg = 'Olhe a sequência...'; await wait(350);
      for (const i of seq) await toca(i, ms);
      vez = true; msg = 'Sua vez! Toque ou use as setas';
      for (let j = 0; j < seq.length;) {
        const e = await entrada(); if (e.k === 'b') return certo;
        const i = e.k ? RITMO.findIndex(p => p.k === e.k) : RITMO.findIndex(p => Math.hypot((p.x - e.x) / 25, (p.y - e.y) / 14) < 1.15);
        if (i < 0) continue;
        await toca(i, 150);
        if (i !== seq[j]) { msg = pick(['Quase! Errar no ritmo também é dançar!', 'Ih, trocou o passo! Que engraçado!']); sfx('miss'); await wait(1100); return certo; }
        j++;
      }
      certo++; msg = pick(['Isso!', 'Que ritmo!', 'Muito bem!']); sfx('good'); burst('note', 3, 120, 60); await wait(500);
    }
    return certo;
  });
}
// ---------- 5. Pega-pega: apertar na hora em que ela passa ----------
async function jogoPega(turnos = 3, vel = 0, raio = 36) {
  const calma = S.desafio ? 1 : 0.65; if (!S.desafio) raio += 8;
  let r = 0, n = 0, pego = null, msg = 'Aperte quando ela passar no círculo!';
  const xis = () => { const p = (T * calma * (vel ? vel + r * .2 : 1.5 + r * 0.45)) % 480; return p < 240 ? p : 480 - p; };
  let x = 0;
  return rodada(c => {
    R(c, 0, 0, W, 112, '#cfeec0'); R(c, 0, 84, W, 28, '#8ed070'); for (let i = 0; i < 9; i++) { R(c, 10 + i * 28, 90 + (i % 3) * 6, 2, 4, '#5aa84a'); }
    disc(c, 120, 96, raio - 2, 9, pego === null ? 'rgba(255,255,255,.55)' : pego ? '#fff0a0' : 'rgba(240,120,120,.5)'); if (pego === null) x = xis();
    const st = curStage(), o = { stage: st, t: T, mood: 'happy', bow: S.bow, hair: S.hair, step: (T >> 3) & 1, crawl: true, pose: pego ? 'up' : undefined };
    drawSized(c, Math.round(x), 100 - (pego ? Math.abs(Math.sin(T / 5)) * 8 : 0), 1.6, cc => { if (st === 0) drawBaby(cc, 0, 0, o); else if (st === 1) drawCrawler(cc, 0, 0, o); else drawGirl(cc, 0, 0, o); });
    Font.draw(c, 'PEGA-PEGA', 8, 6, '#2a6a3a'); for (let i = 0; i < turnos; i++) { c.drawImage(ICON.star, 226 - i * 12, 5); if (i >= n) R(c, 226 - i * 12, 5, 8, 8, 'rgba(207,238,192,.75)'); }
    faixa(c, msg);
  }, async () => {
    for (r = 0; r < turnos; r++) {
      pego = null; msg = 'Aperte quando ela passar no círculo!';
      const e = await entrada(); if (e.k === 'b') break;
      pego = Math.abs(x - 120) < raio; if (pego) { n++; msg = pick(['Peguei!', 'Peguei! Agora é a minha vez de fugir!', 'Te peguei com um abraço!']); sfx('good'); burst('heart', 3, 120, 60); } else { msg = pick(['Escapou! Que rapidinha!', 'Passou voando!']); sfx('miss'); }
      await wait(1000);
    }
    return n;
  });
}
// que ação vira minijogo (o texto da ação aparece depois)
const JOGOS_DE = [
  [/cadê|esconde|esconderijo/i, 'esconde', w => jogoEsconde(w)],
  [/bolh|bolinha sabão|bolinha de sabão/i, 'bolhas', () => jogoBolhas()],
  [/cosquinha|sopro na/i, 'cosquinha', () => jogoCosquinha()],
  [/dançar|dança do|palma|palminha|batucar|estátua|cantiga de roda|música na colher|ginástica|marchar/i, 'ritmo', () => jogoRitmo()],
  [/pega-pega|^pique$|^corrida$|^correr$/i, 'pega', () => jogoPega()]
];
const jogoDe = rot => JOGOS_DE.find(([re]) => re.test(rot));
const jogarTipo = tipo => jogarAntes(null, null, JOGOS_DE.find(x => x[1] === tipo));
async function jogarAntes(rot, who, j = jogoDe(rot)) {
  if (!j) return 0;
  const n = await j[2](who); marcar(j[1]); add({ diversao: 4 + n, carinho: 3 }); return n;
}

// ---------- 6. Enfeitar o bolo: massa, cobertura e enfeites onde você quiser ----------
const ENFEITES = [
  ['Morango', mk('..gg.g../.gggg.../.rrrrrr./rrwrrwrr/rrrrrrrr/.rwrrwr./..rrrr../...rr...', { g: '#4a9a3a', r: '#e02c44', w: '#ffd8a0' })],
  ['Confete', mk('b..../..y../r...g/.p.../...b./y..r.', { b: '#4aa8e8', y: '#f8d03a', r: '#e84a5a', g: '#5aba5a', p: '#c07ad8' })],
  ['Estrela', ICON.star], ['Coração', ICON.heart], ['Flor', mk('..pp.../.pyyp../ppyypp./.pppp../..pp...', { p: '#ff9ecb', y: '#f8e04a' })],
  ['Cereja', mk('....g./...g../..g.../.rrr../rwrrr./rrrrr./.rrr..', { g: '#3a7a3a', r: '#c81c34', w: '#ffb0b8' })],
  ['Chocolate', mk('.bbbb./bBbbbb/bbbbBb/bbBbbb/.bbbb.', { b: '#5a2e1a', B: '#8a5a3a' })],
  ['Velinha', mk('..y../..o../..w../.bwb./.wbw./.bwb./.wbw./.bwb./.wbw.', { y: '#ffe060', o: '#f08a2a', w: '#ffffff', b: '#5aa8e8' })]
];
const MASSAS = [['Baunilha', '#f0cf8a'], ['Chocolate', '#7a4628'], ['Morango', '#f29ab0']], COBERTURAS = [['Chantili', '#fffaf4'], ['Cor-de-rosa', '#f8a8c8'], ['Chocolate', '#6a3a22'], ['Azul-céu', '#a4d4f4']];
// contorno do bolo: andar de cima e andar de baixo
const ANDAR = [{ x0: 88, x1: 152, y0: 34, y1: 64 }, { x0: 72, x1: 168, y0: 64, y1: 98 }];
function noBolo(x, y) { y = clamp(y, ANDAR[0].y0 - 3, ANDAR[1].y1 - 5); const a = y < ANDAR[0].y1 ? ANDAR[0] : ANDAR[1]; return { x: clamp(x, a.x0 + 5, a.x1 - 5), y }; }
function drawBoloGrande(c, b) {
  R(c, 60, 98, 120, 3, '#f4f4fa'); R(c, 66, 101, 108, 2, '#c8c8d8'); R(c, 108, 103, 24, 4, '#dcdce8'); R(c, 98, 107, 44, 3, '#c8c8d8');
  ANDAR.slice().reverse().forEach(a => {
    const w = a.x1 - a.x0, h = a.y1 - a.y0, cor = b.m || '#f0cf8a', cob = b.c;
    R(c, a.x0, a.y0 + 2, w, h - 2, cor); R(c, a.x0 + 2, a.y0, w - 4, 2, cor); R(c, a.x1 - 5, a.y0 + 2, 5, h - 2, 'rgba(0,0,0,.10)'); R(c, a.x0, a.y0 + (h >> 1) + 2, w, 3, 'rgba(255,250,240,.85)');
    if (cob) { R(c, a.x0 - 1, a.y0 + 1, w + 2, 9, cob); R(c, a.x0 + 2, a.y0 - 1, w - 4, 2, cob); for (let x = a.x0 - 1, i = 0; x < a.x1; x += 8, i++) { const q = [6, 3, 8, 4, 7, 2][i % 6]; R(c, x, a.y0 + 10, 6, q, cob); R(c, x + 1, a.y0 + 10 + q, 4, 1, cob); } R(c, a.x0 + 4, a.y0 + 2, w >> 1, 1, 'rgba(255,255,255,.55)'); }
  });
  (b.t || []).forEach(([k, x, y]) => { const im = ENFEITES[k][1]; c.drawImage(im, Math.round(x - im.width / 2), Math.round(y - (y <= ANDAR[0].y0 ? im.height - 1 : im.height / 2))); });
}
async function enfeitarBolo(who) {
  const b = { m: null, c: null, t: [] }; let k = 0, foco = 'bolo', mao = { x: 120, y: 50 }, fase = 0; const MAX = 30, ID = { 'VOINHA EDNA': 'voinha', 'TIA RÔ': 'ro' }[who] || 'thamirez', st = curStage(), prova = { 'VOINHA EDNA': 'O Voinho', 'TIA RÔ': 'O Pedrão' }[who] || 'O Tio Bruno';
  const cena = c => {
    R(c, 0, -EX, W, EX + 112, '#fbe4ee'); for (let i = 0; i < 12; i++) R(c, i * 20, -EX, 10, EX + 84, 'rgba(255,255,255,.35)'); R(c, 0, 84, W, 28, '#d8a878'); R(c, 0, 84, W, 2, '#b98a5c');
    retrato(c, ID, 30, 112, 1.5, { wave: false, prop: null }); const o = { stage: st, t: T, mood: 'happy', bow: S.bow, hair: S.hair, pose: fase === 2 ? 'up' : undefined };
    drawSized(c, 206, 112, st < 2 ? 1.1 : Math.min(1.5, PSC[st]), cc => { if (st === 0) drawBaby(cc, 0, 0, o); else if (st === 1) drawCrawler(cc, 0, 0, o); else drawGirl(cc, 0, 0, o); });
    drawBoloGrande(c, b);
    if (fase !== 1) return;
    const im = ENFEITES[k][1], p = noBolo(mao.x, mao.y); if (foco === 'bolo') { c.globalAlpha = 0.55 + Math.sin(T / 8) * 0.25; c.drawImage(im, Math.round(p.x - im.width / 2), Math.round(p.y - im.height / 2)); c.globalAlpha = 1; [[-8, -8, 4, 1], [-8, -8, 1, 4], [5, -8, 4, 1], [8, -8, 1, 4], [-8, 8, 4, 1], [-8, 5, 1, 4], [5, 8, 4, 1], [8, 5, 1, 4]].forEach(([x, y, w, h]) => R(c, Math.round(p.x) + x, Math.round(p.y) + y, w, h, '#e8407a')); }
    box(c, 0, 112, W, 48, { fill: '#fff8fb' }); Font.draw(c, foco === 'bolo' ? 'Toque no bolo para enfeitar com: ' + ENFEITES[k][0] : 'Escolha o enfeite: ' + (k < 8 ? ENFEITES[k][0] : ''), 9, 117, '#303040');
    ENFEITES.forEach((e, i) => { const x = 8 + i * 22, on = i === k; R(c, x, 130, 20, 20, on ? '#ffd4e6' : '#f4ecf0'); if (on) { R(c, x, 130, 20, 1, '#e8407a'); R(c, x, 149, 20, 1, '#e8407a'); R(c, x, 130, 1, 20, '#e8407a'); R(c, x + 19, 130, 1, 20, '#e8407a'); } c.drawImage(e[1], x + 10 - (e[1].width >> 1), 140 - (e[1].height >> 1)); });
    R(c, 186, 130, 48, 20, foco === 'pronto' ? '#e8407a' : '#5aba6a'); Font.draw(c, 'PRONTO', 210 - (Font.width('PRONTO') >> 1), 137, '#ffffff');
  };
  return rodada(cena, async () => {
    await say(st === 0 ? 'A Lilívia é a chefe: aponta com os olhinhos, e você enfeita!' : sortear('bolo1', ['Avental, chapeuzinho e mãos limpas. Hoje a confeiteira é a Lilívia!', 'Este bolo está peladinho! Vamos vestir ele?', 'Encomenda especial: o bolo mais bonito da família!']), { who });
    let i = await choose(MASSAS.map(x => x[0]), { cols: 1, prompt: '1. Qual vai ser a massa?'}); if (i < 0) return; b.m = MASSAS[i][1]; sfx('good');
    i = await choose(COBERTURAS.map(x => x[0]), { cols: 2, prompt: '2. E a cobertura?'}); if (i < 0) return; b.c = COBERTURAS[i][1]; sfx('splash');
    fase = 1;
    for (; ;) {
      const e = await entrada(); let por = false;
      if (e.k === 'b') break;
      if (e.x !== undefined) {
        if (e.y >= 126) { if (e.x >= 184) break; const q = Math.floor((e.x - 7) / 22); if (q >= 0 && q < 8) { k = q; foco = 'bolo'; sfx('ok'); } continue; }
        if (e.y > 110) continue; mao = noBolo(e.x, e.y); foco = 'bolo'; por = true;
      } else if (foco === 'bolo') {
        const d = { left: [-7, 0], right: [7, 0], up: [0, -7], down: [0, 7] }[e.k];
        if (d) { if (e.k === 'down' && mao.y + 7 > ANDAR[1].y1 - 5) { foco = 'bandeja'; continue; } mao = noBolo(mao.x + d[0], mao.y + d[1]); continue; }
        por = e.k === 'a';
      } else if (foco === 'pronto') { if (e.k === 'a') break; if (e.k === 'left') foco = 'bandeja'; if (e.k === 'up') foco = 'bolo'; continue; }
      else { if (e.k === 'left') k = Math.max(0, k - 1); if (e.k === 'right') { if (k === 7) foco = 'pronto'; else k++; } if (e.k === 'up' || e.k === 'a') foco = 'bolo'; continue; }
      if (por) { const p = noBolo(mao.x, mao.y); if (b.t.length >= MAX) { sfx('miss'); continue; } b.t.push([k, Math.round(p.x), Math.round(p.y)]); tone(520 + (b.t.length % 8) * 60, .09, 'triangle', .06); burst('star', 1, p.x, p.y); }
    }
    fase = 2; const tipos = new Set(b.t.map(x => x[0])).size, vela = b.t.some(x => x[0] === 7);
    S.bolos = (S.bolos || 0) + 1; marcar('bolo'); grant('boloLindo'); passar(20); add({ diversao: 24, carinho: 12 }); burst('heart', 8, 120, 50); sfx('good'); save();
    await say(!b.t.length ? 'Simples e elegante! Às vezes, menos é mais.' : b.t.length >= MAX ? 'Uau! Não cabe nem mais um confete. É o bolo mais enfeitado do mundo!' : tipos >= 5 ? sortear('bolo2', ['Tem de tudo um pouco! Parece um carnaval de açúcar.', who === 'TIA RÔ' ? 'Que capricho! Esse eu vou querer fotografar.' : 'Que capricho! Vou pôr na vitrine da Doce Sonho.', 'Esse bolo merece uma festa só para ele!']) : sortear('bolo3', ['Ficou lindo! Dá até dó de cortar. Mas a gente corta!', 'Olha que artista! Eu contrato agora mesmo.', 'Um bolo com a cara da Lilívia: doce e cheio de graça!', 'A Lilívia olhou para o bolo e abriu o maior sorriso.']), { who });
    for (; ;) {
      const op = (vela ? ['Soprar a velinha'] : []).concat(['Tirar foto', 'Cortar uma fatia', 'Guardar para depois']), j = await choose(op, { cols: 1, rows: op.length > 3 ? 4 : 3, prompt: 'E agora?' }), o = op[j];
      if (o === 'Tirar foto') { await tirarFoto(true); overlay = cena; continue; }
      if (o === 'Soprar a velinha') { b.t = b.t.filter(x => x[0] !== 7); sfx('splash'); burst('star', 8, 120, 34); await say('Fuuuu! Apagou! Todo mundo bateu palma e fez um pedido.'); add({ diversao: 6 }); return b.t.length + 1; }
      if (o === 'Cortar uma fatia') { sfx('eat'); if (ageM() >= 24) { add({ fome: 14 }); S.beliscou = S.min; } await say(ageM() < 24 ? '{} provou por ela: "Hummm!" A Lilívia só lambeu o ar e deu risada.'.replace('{}', prova) : 'Uma fatia para a Lilívia, uma para quem ajudou e duas para ' + prova.replace('O ', 'o ') + '!'); }
      return b.t.length + 1;
    }
  });
}

// ---------- castelo de cartas: cada toque põe mais um pedaço; no fim a Lilívia sopra ----------
const CARTAS_DO_CASTELO = (() => {   // cada peça é um par de cartas em pé (v) ou uma carta deitada (h)
  const p = [], chao = 100;
  for (let andar = 0; andar < 3; andar++) {
    const n = 3 - andar, y = chao - andar * 25;
    for (let i = 0; i < n; i++) p.push({ t: 'v', x: 120 + (i - (n - 1) / 2) * 34, y });
    if (n > 1) for (let i = 0; i < n - 1; i++) p.push({ t: 'h', x: 120 + (i - (n - 2) / 2) * 34, y: y - 23 });
  }
  return p;
})();
function drawCarta(c, x1, y1, x2, y2, naipe) {   // uma carta vista de lado: borda escura, miolo branco e o naipe
  const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
  for (let i = 0; i <= n; i++) R(c, x1 + (x2 - x1) * i / n - 2, y1 + (y2 - y1) * i / n - 1, 5, 3, '#3a2a4a');
  for (let i = 1; i < n; i++) R(c, x1 + (x2 - x1) * i / n - 1, y1 + (y2 - y1) * i / n, 3, 1, '#fffaf0');
  R(c, (x1 + x2) / 2 - 1, (y1 + y2) / 2 - 1, 3, 3, naipe % 2 ? '#d8303c' : '#241c2c');
}
async function casteloDeCartas() {
  let n = 0, soprou = null, msg = 'A: pôr mais uma carta';
  const voo = CARTAS_DO_CASTELO.map((q, i) => ({ vx: (q.x - 70) * .03 + Math.random() * 1.2, vy: -1.2 - Math.random() * 2.2, g: .5 + Math.random() }));
  await rodada(c => {
    R(c, 0, 0, W, 112, '#fbe8d0'); R(c, 0, 100, W, 12, '#5a9a6a'); R(c, 0, 100, W, 2, '#3f7a4c');
    Font.draw(c, 'CASTELO DE CARTAS', 8, 6, '#a04a6a');
    const t = soprou === null ? 0 : T - soprou;
    CARTAS_DO_CASTELO.slice(0, n).forEach((q, i) => {
      const v = voo[i], dx = v.vx * t, dy = v.vy * t + .06 * t * t, cai = Math.min(q.y + dy, 100) - q.y, x = q.x + dx, y = q.y + cai, deitada = soprou !== null && q.y + dy >= 100;
      if (deitada) drawCarta(c, x - 9, 99, x + 9, 99, i);
      else if (q.t === 'v') { const g = t * .12 * v.g; drawCarta(c, x - 11 + g, y, x - 1, y - 22 + g, i); drawCarta(c, x + 11 - g, y, x + 1, y - 22 + g, i + 1); }
      else drawCarta(c, x - 17, y - Math.sin(t * .2) * t * .1, x + 17, y + Math.sin(t * .2) * t * .1, i);
    });
    drawSized(c, 22, 104, 1.5, cc => { const o = { stage: curStage(), mood: soprou === null ? 'happy' : 'idle', t: T, bow: S.bow, hair: S.hair, eating: soprou !== null && t < 30 }; if (curStage() === 0) drawBaby(cc, 0, 0, o); else if (curStage() === 1) drawCrawler(cc, 0, 0, o); else drawGirl(cc, 0, 0, o); });
    if (soprou !== null && t < 45) for (let i = 0; i < 5; i++) { const x = 40 + ((t * 3 + i * 17) % 80); R(c, x, 66 + i * 6, 9, 1, '#8ab8e8'); }
    Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 16, '#5a3a6a');
  }, async () => {
    while (n < CARTAS_DO_CASTELO.length) { await nextPress(); n++; sfx('ok'); }
    msg = 'Ficou pronto! A: e agora?'; burst('star', 5, 120, 40); await nextPress();
    msg = 'Fuuuu!'; soprou = T; sfx('good'); await wait(1800);
  });
  add({ diversao: 16, carinho: 8 }); burst('heart', 4, place.lx, 60); passar(10);
  await say('A Lilívia soprou. Fim do castelo! O Edinho riu e já foi catar as cartas.', { who: 'EDINHO' });
}
