'use strict';
// ===== Cenas: o nascimento da Lilívia (abertura) e o carrinho andando pela cidade =====
let nasc = null, viagem = null;

// carro pequeno de lado; dir = 1 (para a direita) ou -1
function drawCarro(c, x, y, dir, k = 1) {   // o carro da família: prata
  c.save(); c.translate(Math.round(x), Math.round(y)); c.scale(dir * k, k);
  R(c, -15, -10, 30, 10, '#4a4e5a'); R(c, -8, -16, 16, 7, '#4a4e5a');
  R(c, -13, -9, 26, 7, '#c6ccd6'); R(c, -14, -7, 28, 4, '#c6ccd6'); R(c, -7, -15, 14, 6, '#c6ccd6'); R(c, -13, -9, 26, 2, '#eef2f8'); R(c, -7, -15, 14, 1, '#eef2f8'); R(c, -14, -3, 28, 1, '#9098a8');
  R(c, -5, -14, 5, 5, '#5a86b0'); R(c, 2, -14, 4, 5, '#5a86b0'); R(c, -4, -13, 1, 2, '#cfe8f6'); R(c, 3, -13, 1, 2, '#cfe8f6');
  R(c, 12, -7, 2, 2, '#fff6a0'); R(c, -14, -7, 2, 2, '#e8404a');
  [-8, 8].forEach(w => { disc(c, w, -2, 3, 3, '#24242c'); R(c, w - 1, -3, 2, 2, '#e8e8f0'); });
  c.restore();
}

// ---------- nascimento ----------
function drawNascimento(c) {
  const n = nasc; if (!n) return;
  R(c, 0, 0, 240, 112, '#bfe6fa');
  [[24, 34], [208, 26]].forEach(([x, y], i) => { const xx = x + Math.sin(T / 90 + i * 3) * 6; disc(c, xx, y, 11, 5, '#ffffff'); disc(c, xx + 8, y + 2, 8, 4, '#ffffff'); });
  R(c, 0, 90, 240, 22, '#86cf62'); R(c, 0, 98, 240, 14, '#8a8a96'); for (let x = 4; x < 240; x += 24) R(c, x, 105, 12, 1, '#f8f8f4');
  const arvore = (x, y, r) => { R(c, x - 3, y - 14, 6, 14, '#8a5a38'); disc(c, x, y - 24, r, r, '#3f8f48'); disc(c, x - 4, y - 28, r >> 1, r >> 1, '#58a85c'); };
  arvore(20, 95, 13); arvore(42, 92, 10); arvore(198, 92, 11); arvore(222, 95, 14);
  // o hospital, só o lado de fora
  R(c, 56, 40, 128, 55, '#f6fafc'); R(c, 52, 36, 136, 6, '#c8d4e0'); R(c, 56, 93, 128, 2, '#a8b4c4');
  R(c, 112, 43, 16, 16, '#ffffff'); R(c, 117, 44, 6, 14, '#e84a4a'); R(c, 113, 48, 14, 6, '#e84a4a');
  [61, 76, 153, 168].forEach(x => [46, 72].forEach(y => { R(c, x, y, 11, 12, '#7aa8d8'); R(c, x + 1, y + 1, 9, 10, '#cfe8f6'); R(c, x + 5, y + 1, 1, 10, '#7aa8d8'); }));
  const hw = Font.width('HOSPITAL') + 10; R(c, 120 - (hw >> 1), 60, hw, 12, '#3a5a8a'); Font.draw(c, 'HOSPITAL', 120 - (Font.width('HOSPITAL') >> 1), 62, '#ffffff');
  R(c, 107, 74, 26, 21, '#8a9ab0'); R(c, 109, 76, 22, 19, n.porta ? '#2a3444' : '#cfe8f6'); if (!n.porta) R(c, 119, 76, 2, 19, '#8a9ab0');
  if (n.freada) [104, 108].forEach(y => R(c, 128, y, 40, 1, '#4a4a56'));   // marcas da freada
  if (n.carro !== null) {
    if (n.corre) for (let i = 0; i < 4; i++) R(c, n.carro - 34 - (i % 2) * 10 - i * 3, 90 + i * 5, 16, 1, '#ffffff');   // vento
    drawCarro(c, n.carro, 109, 1, 1.3);
    if (n.fumaca) [[-20, 106, 4], [-27, 103, 3], [22, 106, 3]].forEach(([dx, y, r], i) => disc(c, n.carro + dx, y - ((T >> 2) + i) % 4, r, r, '#e4e8ee'));
  }
  if (n.papa !== null) drawSized(c, n.papa.x, n.papa.y, 0.65, cc => drawPerson(cc, 0, 0, Object.assign({ t: T, ph: 1 }, PEOPLE.papaleco, { wave: false })));
  // data e cronômetro
  const data = NASCEU.getDate() + ' de ' + MESES[NASCEU.getMonth()].toLowerCase() + ' de ' + NASCEU.getFullYear(), hora = n.seg >= 60 ? '12:00:00' : '11:59:' + n.seg;
  box(c, 50, 2, 140, 31);
  Font.draw(c, data, 120 - (Font.width(data) >> 1), 7, '#6a6a88');
  c.save(); c.translate(120, 17); c.scale(1.5, 1.5); Font.draw(c, hora, -(Font.width(hora) >> 1), 0, n.seg >= 60 ? '#d0306a' : '#303040'); c.restore();
  // balões subindo
  if (n.baloes) {
    const cores = ['#e86a8a', '#f2c230', '#4a86d0', '#5aa86a', '#c07ad8'];
    for (let i = 0; i < 14; i++) {
      const t = T - n.baloes, x = 8 + (i * 37) % 226 + Math.sin((t + i * 20) / 18) * 4, y = 130 - ((t * (0.5 + (i % 3) * 0.15) + i * 23) % 150);
      if (y > 100 || y < 10 || (x > 44 && x < 196 && y < 42)) continue;
      R(c, x, y + 7, 1, 10, '#6a6a88'); disc(c, x, y, 5, 7, cores[i % 5]); R(c, x - 2, y - 4, 2, 2, 'rgba(255,255,255,.7)');
    }
  }
  box(c, 0, 112, W, 48);
}
async function cenaNascimento() {
  let pular = false;
  const ouvir = () => { const f = k => { if (k === 'b') pular = true; else if (nasc) waiters.push(f); }; waiters.push(f); };
  const passos = async (ms, fn) => { const t0 = performance.now(); while (!pular) { const k = Math.min(1, (performance.now() - t0) / ms); if (fn) fn(k); if (k >= 1) break; await wait(30); } };
  nasc = { seg: 50, carro: null, papa: null, porta: false, baloes: 0 };
  await fadeTo(1); mode = 'nasceu'; A = {}; await fadeTo(0);
  ouvir();
  await passos(1200);
  // chega voando, passa do hospital, freia e volta de ré até a porta
  if (!pular) { nasc.corre = true; tone(180, 0.6, 'sawtooth', 0.04); }
  await passos(750, k => { nasc.carro = -30 + k * 176; });
  nasc.corre = false; nasc.fumaca = nasc.freada = true; if (!pular) tone(1400, 0.35, 'sawtooth', 0.04);
  await passos(350, k => { nasc.carro = 146 + (1 - (1 - k) * (1 - k)) * 14; });
  await passos(500); nasc.fumaca = false;
  await passos(900, k => { if (!pular && Math.floor(k * 6) % 2 === 0) tone(880, 0.05, 'square', 0.02); nasc.carro = 160 - k * 62; });
  nasc.carro = 98; if (!pular) sfx('back');
  await passos(300);
  if (!pular) { nasc.papa = { x: 118, y: 108 }; sfx('ok'); }
  await passos(650, k => { nasc.papa = { x: 118 + k * 2, y: 108 - k * 13 }; });
  nasc.porta = true; await passos(400); nasc.papa = null; await passos(500); nasc.porta = false;
  for (let s = 51; s <= 60 && !pular; s++) { await passos(900); nasc.seg = s; tone(s === 60 ? 1047 : 660, 0.09, 'square', 0.05); }
  nasc.seg = 60; nasc.baloes = T; sfx('grow');
  playMelody(PARABENS.slice(0, 13), 0.24);
  await wait(900);
  await say('Lilívia nasceu!', { who: 'DRA. JORDANA' });
  await say('Parabéns, Papaleco e Mamaleca. É uma menina linda e cheia de saúde!', { who: 'DRA. JORDANA' });
  await fadeTo(1); nasc = null;
}

// ---------- carrinho pela cidade ----------
// carrinho visto de cima, com contorno, no estilo dos jogos de aventura
function drawCarrinho(c, x, y, sentido) {
  x = Math.round(x); y = Math.round(y);
  const O = '#24243a', V = '#c6ccd6', E = '#9098a8', L = '#eef2f8', J = '#5a86b0';   // prata, como o carro da abertura
  disc(c, x, y + 3, 13, 4, 'rgba(0,0,0,.22)');
  if (sentido === 'lado' || sentido === 'volta') {
    c.save(); c.translate(x, y); if (sentido === 'volta') c.scale(-1, 1);
    [-9, 7].forEach(w => { R(c, w - 3, -1, 7, 6, O); R(c, w - 1, 1, 3, 2, '#c8c8d4'); });
    R(c, -14, -10, 28, 13, O); R(c, -13, -9, 26, 11, V); R(c, -13, -1, 26, 3, E); R(c, -13, -9, 26, 2, L);
    R(c, -9, -19, 17, 11, O); R(c, -8, -18, 15, 9, V); R(c, -8, -18, 15, 2, L);
    R(c, -6, -15, 5, 6, J); R(c, 1, -15, 5, 6, J); R(c, 2, -14, 1, 3, '#fff');
    disc(c, -3, -12, 2, 2, '#e8b896'); R(c, -5, -15, 4, 2, '#4a281a');
    R(c, 11, -6, 3, 3, '#fff6a0'); R(c, -14, -6, 2, 3, '#f2a020'); c.restore();
  } else {
    const frente = sentido === 'baixo';
    [-10, 7].forEach(w => [-12, -1].forEach(h => { R(c, x + w, y + h, 4, 7, O); }));
    R(c, x - 9, y - 18, 19, 23, O); R(c, x - 8, y - 17, 17, 21, V); R(c, x - 8, y - 17, 17, 2, L); R(c, x + 6, y - 15, 3, 19, E);
    R(c, x - 6, y - 12, 13, 11, O); R(c, x - 5, y - 11, 11, 9, L); R(c, x - 5, frente ? y - 5 : y - 11, 11, 4, J);
    if (frente) { R(c, x - 7, y + 1, 3, 3, '#fff6a0'); R(c, x + 5, y + 1, 3, 3, '#fff6a0'); disc(c, x - 2, y - 3, 2, 2, '#e8b896'); }
    else { R(c, x - 7, y + 1, 3, 2, '#f2a020'); R(c, x + 5, y + 1, 3, 2, '#f2a020'); }
  }
}
// PASSEAR > IR PARA O MAPA: escolher o destino na própria cidade (setas ou toque); devolve o id ou null
async function escolherNoMapa() {
  const lugares = destinosDeCarro().map(id => { const d = TOWN.doors.find(p => p.id === id); return d && { id, x: d.x * 16 + 8, y: d.y * 16 }; }).filter(Boolean);
  const casa = TOWN.doors.find(d => d.id === 'casa');
  const pm = passoAtual(); let sel = lugares.find(l => pm && l.id === pm.em) || lugares.find(l => l.id === 'voinha') || lugares[0];
  const marcar = l => { sel = l; viagem.x = l.x; viagem.y = l.y; viagem.fim = [l.x, l.y]; viagem.titulo = PLACE_NAMES[l.id]; };
  viagem = { escolhe: true, carro: [casa.x * 16 + 8, casa.y * 16 + 16], cam: camDoMapa(sel.x), camY: camYDe(sel.y + 16, 112) };
  marcar(sel);
  await fadeTo(1); mode = 'mapa'; await fadeTo(0);
  const vizinho = k => {   // o lugar mais próximo naquela direção
    const [dx, dy] = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[k];
    let melhor = null, custo = 1e9;
    lugares.forEach(l => { const ax = (l.x - sel.x) * dx + (l.y - sel.y) * dy, lado = Math.abs((l.x - sel.x) * dy) + Math.abs((l.y - sel.y) * dx); if (ax > 8 && ax + lado * 2 < custo) { custo = ax + lado * 2; melhor = l; } });
    return melhor;
  };
  tapHandler = (x, y) => {
    if (y >= 112) { press('a'); return; }
    if (temMini() && x < MINI.x + MINI.w && y < miniY() + MINI.h && y >= miniY()) {   // tocar no mapinha leva direto para aquele canto
      const mx = (x - MINI.x - 2) * 32, my = (y - miniY() - 2) * 32; marcar(lugares.slice().sort((a, b) => Math.hypot(a.x - mx, a.y - my) - Math.hypot(b.x - mx, b.y - my))[0]); sfx('ok'); return;
    }
    const wx = x + viagem.cam, wy = y + viagem.camY;
    const perto = lugares.filter(l => Math.abs(l.x - wx) < 34 && wy > l.y - 40 && wy < l.y + 40).sort((a, b) => Math.hypot(a.x - wx, a.y - wy) - Math.hypot(b.x - wx, b.y - wy))[0];
    if (perto) { if (perto === sel) press('a'); else { marcar(perto); sfx('ok'); } }
    else { const dx = wx - sel.x, dy = wy - sel.y; press(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down'); }
  };
  let res = null;
  for (; ;) {
    const k = await nextPress();
    if (k === 'a') { sfx('ok'); res = sel.id; break; }
    if (k === 'b') { sfx('back'); break; }
    if (k === 'left' || k === 'right' || k === 'up' || k === 'down') { const l = vizinho(k); if (l) { marcar(l); sfx('ok'); } }
  }
  tapHandler = null;
  await fadeTo(1); viagem = null; mode = 'home';
  if (!res) await fadeTo(0);
  return res;
}
// seta grande, com contorno, pulando sobre o lugar escolhido (a ponta fica em x, y)
function setaDestino(c, x, y) {
  const forma = (cor, g) => { R(c, x - 5 - g, y - 24 - g, 11 + g * 2, 12 + g * 2, cor); for (let i = 0; i < 12; i++) R(c, x - 11 + i - g, y - 13 + i, 23 - i * 2 + g * 2, 1 + g, cor); };
  forma('#24243a', 2); forma('#ffffff', 1); forma('#ff2a5a', 0); R(c, x - 3, y - 22, 3, 9, '#ff9ab0');
}
function drawViagem(c) {
  const v = viagem; if (!v) return;
  if (v.escolhe) { v.cam += (camDoMapa(v.x) - v.cam) * 0.16; v.camY += (camYDe(v.y + 16, 112) - v.camY) * 0.16; }   // a tela desliza até o lugar marcado
  const cam = Math.round(v.escolhe ? v.cam : camDoMapa(v.x)), camY = Math.round(v.escolhe ? v.camY : camYDe(v.y, 112));
  c.save(); c.translate(-cam, -camY);
  c.drawImage(townBackground(), 0, 0);
  const [ax, ay] = v.fim; setaDestino(c, ax, Math.max(camY - EX + 34, ay - 24) - Math.round(Math.abs(Math.sin(T / 12)) * 7) + 7);
  if (v.escolhe) drawCarrinho(c, v.carro[0], v.carro[1] + 4, 'lado');
  else drawCarrinho(c, v.x, v.y + 4, v.sentido);
  c.restore();
  drawTempoRua(c, 0, -EX, W, EX + 112);
  drawMapinha(c, v.escolhe ? v.carro : [v.x, v.y], v.fim);
  box(c, 0, 112, W, 48);
  Font.draw(c, v.titulo, 10, 124, '#303040');
  Font.draw(c, v.escolhe ? 'Toque na casa. A: ir   B: voltar' : v.rapido ? 'Vruuum! Toque: devagar' : 'Vrum, vrum...  Toque: acelerar', 10, 138, '#6a6a88');
}
async function mapaViagem(id, volta) {
  let pts = caminho(id); if (!pts) return;
  if (volta) pts = pts.slice().reverse();
  const trechos = pts.slice(1).map((p, i) => ({ a: pts[i], b: p, d: Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]) })).filter(s => s.d > 0);
  const total = trechos.reduce((m, s) => m + s.d, 0);
  viagem = { sentido: 'lado', x: pts[0][0], y: pts[0][1], dir: pts[pts.length - 1][0] >= pts[0][0] ? 1 : -1, fim: pts[pts.length - 1], titulo: volta ? 'Voltando para casa' : (PLACE_NAMES[id] || '') };
  await fadeTo(1); mode = 'mapa'; await fadeTo(0);
  const pe = () => { viagem.rapido = !viagem.rapido; sfx('ok'); waiters.push(pe); }; waiters.push(pe);   // tocar acelera; tocar de novo volta ao passeio
  let t0 = performance.now(), tick = 0, andou = 0;
  for (; ;) {
    const t1 = performance.now(), dt = Math.min(120, t1 - t0); t0 = t1;
    andou += dt * (viagem.x > TOWN.fim * 16 ? .16 : .11) * (viagem.rapido ? 3 : 1);   // na estrada anda mais ligeiro que na cidade
    const k = Math.min(1, andou / total); let d = k * total;
    for (const s of trechos) {
      if (d <= s.d || s === trechos[trechos.length - 1]) {
        const f = Math.min(1, d / s.d);
        viagem.x = s.a[0] + (s.b[0] - s.a[0]) * f; viagem.y = s.a[1] + (s.b[1] - s.a[1]) * f;
        viagem.sentido = s.b[0] > s.a[0] ? 'lado' : s.b[0] < s.a[0] ? 'volta' : s.b[1] > s.a[1] ? 'baixo' : 'cima';
        break;
      }
      d -= s.d;
    }
    if (++tick % 9 === 0) tone(150 + (tick % 18), 0.12, 'triangle', 0.02);
    if (k >= 1) break;
    await wait(30);
  }
  { const i = waiters.indexOf(pe); if (i >= 0) waiters.splice(i, 1); }
  sfx('good'); await wait(700);
}
