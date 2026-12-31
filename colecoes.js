'use strict';
// ===== Minijogos com fases e medalhas, e as coleções da Lilívia =====

// ---------- 1. fases: cinco por jogo, com bronze, prata e ouro ----------
// caixinhas: o sapinho entra numa caixa e elas trocam de lugar
async function jogoCaixinhas(turnos, trocas, ms) {
  if (!S.desafio) ms = Math.round(ms * 1.4);
  const XS = [48, 120, 192], pos = [0, 1, 2]; let certo = 0, alvo = 0, sel = 1, msg = '', aberta = -1, anda = null, vez = false;
  const xDe = i => { if (!anda || (i !== anda.a && i !== anda.b)) return [XS[pos[i]], 0]; const k = clamp((performance.now() - anda.t0) / ms, 0, 1), de = XS[i === anda.a ? anda.pa : anda.pb], para = XS[i === anda.a ? anda.pb : anda.pa]; return [de + (para - de) * k, Math.sin(k * Math.PI) * (i === anda.a ? 16 : -12)]; };
  return rodada(c => {
    R(c, 0, 0, W, 112, '#e4f0fb'); for (let i = 0; i < 9; i++) disc(c, 14 + i * 28, 18 + (i % 2) * 10, 2, 2, ['#ff9ec0', '#f8d040', '#8ad0f8'][i % 3]); R(c, 0, 78, W, 34, '#c89868'); R(c, 0, 78, W, 3, '#e0b888'); Font.draw(c, 'CAIXINHAS', 8, 6, '#4a5a9a'); for (let i = 0; i < turnos; i++) { c.drawImage(ICON.star, 226 - i * 12, 5); if (i >= certo) R(c, 226 - i * 12, 5, 8, 8, 'rgba(228,240,251,.78)'); }
    [0, 1, 2].map(i => [i, ...xDe(i)]).sort((a, b) => a[2] - b[2]).forEach(([i, x, dy]) => { const y = 94 + dy * .6, u = aberta === i ? 22 : 0; if (u && i === alvo) drawPresente(c, 'sapinho', x, y - 2 - Math.abs(Math.sin(T / 6)) * 3); disc(c, x, y + 1, 22, 4, 'rgba(0,0,0,.16)'); if (!u || i !== alvo) R(c, x - 17, y - 26 - u, 34, 26, '#e8506a'); else R(c, x - 17, y - 48, 34, 26, '#e8506a'); R(c, x - 3, y - 26 - u, 6, 26, '#f8d040'); R(c, x - 19, y - 31 - u, 38, 7, '#f06a82'); R(c, x - 3, y - 31 - u, 6, 7, '#ffe680'); });
    if (vez) { const x = XS[sel], s = 44 + Math.round(Math.sin(T / 8) * 2); for (let k = 0; k < 4; k++) R(c, x - 3 + k, s + k, 7 - k * 2, 1, '#e84a4a'); } faixa(c, msg);
  }, async () => {
    for (let r = 0; r < turnos; r++) {
      alvo = Math.floor(Math.random() * 3); msg = 'Olhe onde o sapinho entrou...'; aberta = alvo; sfx('ok'); await wait(1100); aberta = -1; await wait(300); msg = 'Siga a caixinha!';
      for (let k = 0; k < trocas; k++) { const a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3; anda = { a, b, pa: pos[a], pb: pos[b], t0: performance.now() }; tone(300 + k * 24, .06, 'triangle', .04); await wait(ms); pos[a] = anda.pb; pos[b] = anda.pa; anda = null; await wait(40); }
      vez = true; msg = 'Onde está o sapinho?';
      for (; ;) { const e = await entrada(); if (e.k === 'b') return certo; if (e.k === 'left') { sel = Math.max(0, sel - 1); sfx('ok'); continue; } if (e.k === 'right') { sel = Math.min(2, sel + 1); sfx('ok'); continue; } if (e.k && e.k !== 'a') continue; if (e.x !== undefined) { if (e.y > 112) continue; sel = clamp(Math.floor(e.x / 80), 0, 2); } break; }
      vez = false; aberta = pos.indexOf(sel); if (aberta === alvo) { certo++; msg = pick(['Croac! Achou!', 'Olho de águia!', 'Era essa mesmo!']); sfx('good'); burst('star', 5, XS[sel], 60); await wait(1000); } else { msg = 'Vazia! Ele estava ali, ó.'; sfx('miss'); await wait(700); aberta = alvo; await wait(1000); } aberta = -1;
    }
    return certo;
  });
}
// memória da família: devolve os erros (quanto menos, melhor)
async function jogoMemoria(pares) {
  const gente = ['PAPALECO', 'MAMALECA', 'VOINHA EDNA', 'VOINHO WANDINHO', 'BISA', 'TITIA THAMIREZ', 'TIO BRUNO', 'TIA NANY', 'PADRINHO JHOW', 'MADRINHA MARINA', 'MADRINHA NANÁ', 'TIO SILAS', 'VOVÓ SIL', 'VOVÔ IVO', 'TIA TÊ', 'TIO FÁBIO', 'MAGAL'].sort(() => Math.random() - .5).slice(0, pares);
  const L = gente.concat(gente).sort(() => Math.random() - .5), col = pares <= 3 ? 3 : pares <= 4 ? 4 : pares <= 5 ? 5 : pares <= 6 ? 6 : 6, lin = Math.ceil(L.length / col), lw = Math.min(40, Math.floor(224 / col) - 3), lh = lin > 2 ? 29 : 44, x0 = Math.round((W - col * (lw + 4) + 4) / 2), y0 = Math.round((112 - lin * (lh + 4) + 4) / 2) + (lin > 2 ? 0 : 5);
  const P2 = i => [x0 + (i % col) * (lw + 4), y0 + (i / col | 0) * (lh + 4)], ok = {}; let sel = 0, a = -1, b = -1, erros = 0, msg = '';
  return rodada(c => {
    R(c, 0, 0, W, 112, '#f4e6f6'); if (lin < 3) Font.draw(c, 'MEMÓRIA DA FAMÍLIA', 8, 5, '#8a4a9a');
    L.forEach((w, i) => { const [x, y] = P2(i), v = ok[i] || i === a || i === b; R(c, x, y, lw, lh, i === sel ? '#e8407a' : '#6a4a8a'); R(c, x + 1, y + 1, lw - 2, lh - 2, v ? '#fffaf0' : '#a87ad0'); if (v) { c.save(); c.beginPath(); c.rect(x + 1, y + 1, lw - 2, lh - 2); c.clip(); retrato(c, ID_DE[w], x + (lw >> 1), y + (lin > 2 ? 57 : 62), 1.25, { wave: false, prop: null }); c.restore(); if (ok[i]) R(c, x + 1, y + lh - 3, lw - 2, 2, '#5ac07a'); } else c.drawImage(ICON.heart, x + (lw >> 1) - 4, y + (lh >> 1) - 4); });
    faixa(c, msg || 'Ache os pares! Erros: ' + erros);
  }, async () => {
    for (; Object.keys(ok).length < L.length;) {
      const e = await entrada(); if (e.k === 'b') return 99;
      const d = { left: -1, right: 1, up: -col, down: col }[e.k]; if (d) { const q = sel + d; if (q >= 0 && q < L.length) sel = q; sfx('ok'); continue; }
      if (e.x !== undefined) { const i = L.findIndex((_, j) => { const [x, y] = P2(j); return e.x >= x - 2 && e.x < x + lw + 2 && e.y >= y - 2 && e.y < y + lh + 2; }); if (i < 0) continue; sel = i; }
      if (ok[sel] || sel === a) continue; if (a < 0) { a = sel; sfx('ok'); continue; }
      b = sel; if (L[a] === L[b]) { ok[a] = ok[b] = 1; msg = QUEM[L[a]][1] + '!'; sfx('good'); await wait(550); } else { erros++; sfx('miss'); await wait(850); } a = b = -1; msg = '';
    }
    await wait(300); return erros;
  });
}
// [chave, nome, ícone, o que conta, fases: [explicação, [bronze, prata, ouro], jogo]]; "menos" = quanto menor, melhor
const FASES = [
  { k: 'bolhas', n: 'Bolhas', ic: 'bubble', u: ['bolha', 'bolhas'], f: [[8, 11, 14, 14, 1], [10, 14, 18, 14, 1.25], [12, 17, 22, 15, 1.5], [14, 19, 25, 15, 1.8], [16, 22, 30, 16, 2.1]].map(([a, b, c, s, v]) => [[a, b, c], () => jogoBolhas(c, s, v)]) },
  { k: 'ritmo', n: 'No ritmo', ic: 'note', u: ['passo', 'passos'], f: [[4, 380], [5, 330], [6, 290], [7, 250], [9, 210]].map(([m, ms]) => [[m - 2, m - 1, m], () => jogoRitmo(m, ms)]) },
  { k: 'pega', n: 'Pega-pega', ic: 'ball', u: ['pega', 'pegas'], f: [[1.4, 36], [1.9, 33], [2.4, 30], [2.9, 27], [3.5, 25]].map(([v, r]) => [[3, 4, 5], () => jogoPega(5, v, r)]) },
  { k: 'foguete', n: 'Foguete', ic: 'star', u: ['estrela', 'estrelas'], f: [[8, 12, 16, 20, 26, 1, 0], [10, 14, 19, 22, 24, 1.2, 60], [11, 16, 21, 22, 22, 1.4, 48], [12, 18, 24, 24, 21, 1.6, 40], [14, 20, 28, 26, 19, 1.9, 32]].map(([a, b, c, s, i, v, m]) => [[a, b, c], () => voarFoguete(s, i, v, m)]) },
  { k: 'caixas', n: 'Caixinhas', ic: 'cupcake', u: ['acerto', 'acertos'], f: [[3, 480], [4, 400], [6, 330], [7, 270], [9, 215]].map(([t, ms]) => [[3, 4, 5], () => jogoCaixinhas(5, t, ms)]) },
  { k: 'memoria', n: 'Memória', ic: 'heart', u: ['erro', 'erros'], menos: true, f: [[3, 6, 3, 1], [4, 9, 6, 3], [5, 12, 8, 5], [6, 16, 11, 7], [9, 28, 20, 13]].map(([p, a, b, c]) => [[a, b, c], () => jogoMemoria(p)]) }
];
const MEDALHA = ['', 'bronze', 'prata', 'ouro'], COR_MED = [['#d8d0c8', '#c0b8b0'], ['#d8904a', '#a8602a'], ['#d8e0ec', '#98a4b8'], ['#f8d040', '#c8921c']];
function drawMedalha(c, x, y, m, k = 1) { if (k > 1) { R(c, x - 5, y - 15, 4, 11, '#4a86d0'); R(c, x + 2, y - 15, 4, 11, '#e8505a'); } const r = k > 1 ? 9 : 5; disc(c, x, y, r, r, COR_MED[m][1]); disc(c, x, y, r - 1, r - 1, COR_MED[m][0]); if (m) { R(c, x - (k > 1 ? 4 : 2), y - (k > 1 ? 5 : 2), k > 1 ? 3 : 1, k > 1 ? 2 : 1, 'rgba(255,255,255,.8)'); if (k > 1) c.drawImage(ICON.star, x - 4, y - 4); } }
const medalhas = k => (S.fases[k] || (S.fases[k] = { m: [0, 0, 0, 0, 0], r: [null, null, null, null, null] }));
const quantasMedalhas = m => FASES.reduce((s, j) => s + medalhas(j.k).m.filter(x => m ? x === m : x).length, 0);
function drawFases(c, sel) {
  R(c, 0, -EX, W, EX + 112, '#fdf3e2'); R(c, 0, 0, W, 17, '#e8607a'); Font.draw(c, 'FASES E MEDALHAS', 10, 5, '#ffffff'); const s = quantasMedalhas(3) + ' de ouro'; Font.draw(c, s, 230 - Font.width(s), 5, '#ffffff');
  FASES.forEach((j, i) => { const y = 19 + i * 13; if (i === sel) R(c, 4, y - 1, 232, 13, '#ffe2a8'); c.drawImage(ICON[j.ic], 10, y + 2); Font.draw(c, j.n, 24, y + 3, '#303040'); for (let f = 0; f < 5; f++) drawMedalha(c, 128 + f * 22, y + 6, medalhas(j.k).m[f]); });
}
async function fasesMenu() {
  A = { nopanel: true }; let sel = 0;
  try {
    for (; ;) {
      overlay = c => drawFases(c, menuUI ? menuUI.sel : sel);
      const i = await choose(FASES.map(j => j.n).concat('Voltar'), { cols: 2, rows: 4, start: sel }); if (i < 0 || i >= FASES.length) return; sel = i; await fasesDe(FASES[i], i);
    }
  } finally { overlay = null; A = {}; }
}
async function fasesDe(j, i) {
  let sel = Math.max(0, medalhas(j.k).m.findIndex(x => x < 1));
  for (; ;) {
    const q = medalhas(j.k), un = n => n + ' ' + j.u[n === 1 ? 0 : 1];
    overlay = c => { drawFases(c, i); R(c, 0, 17, W, 95, '#fdf3e2'); const f = menuUI ? clamp(menuUI.sel, 0, 4) : sel, [b, p, o] = j.f[f][0]; Font.draw(c, j.n.toUpperCase() + ', FASE ' + (f + 1), 12, 24, '#a04a6a'); drawMedalha(c, 196, 46, q.m[f], 2); [[1, b], [2, p], [3, o]].forEach(([m, n], k) => { drawMedalha(c, 18, 43 + k * 15, m); Font.draw(c, MEDALHA[m] + ': ' + (j.menos ? 'até ' : '') + un(n), 30, 40 + k * 15, q.m[f] >= m ? '#303040' : '#8a8aa0'); }); if (q.r[f] !== null) Font.draw(c, 'Recorde: ' + un(q.r[f]), 130, 62, '#5a4a9a'); };
    const r = await choose(j.f.map((_, f) => f && !q.m[f - 1] ? { t: 'Fase ' + (f + 1) + ': trancada', off: true } : 'Fase ' + (f + 1) + (q.m[f] ? ': ' + MEDALHA[q.m[f]] : '')).concat('Voltar'), { cols: 2, start: sel });
    if (r < 0 || r > 4) return; sel = r; const [alvo, jogar] = j.f[r]; overlay = null; passar(10); marcar('fase'); if (j.k === 'bolhas' || j.k === 'ritmo' || j.k === 'pega') marcar(j.k);
    const p = await jogar(), m = p === 99 && j.menos ? 0 : [3, 2, 1].find(x => j.menos ? p <= alvo[x - 1] : p >= alvo[x - 1]) || 0, antes = q.m[r], rec = !(p === 99 && j.menos) && (q.r[r] === null || (j.menos ? p < q.r[r] : p > q.r[r])), tinha = q.r[r] !== null;
    if (rec) q.r[r] = p; add({ diversao: 12, carinho: 4 });
    overlay = c => { R(c, 0, -EX, W, EX + 112, '#fdf3e2'); drawMedalha(c, 120, 40, m, 2); lili(c, 60, 108, 1.4, { pose: m ? 'up' : undefined }); Font.draw(c, m ? 'MEDALHA DE ' + MEDALHA[m].toUpperCase() + '!' : 'QUASE!', 100, 66, '#a04a6a'); Font.draw(c, j.menos && p === 99 ? 'Jogo parado' : un(p), 100, 80, '#303040'); if (rec && tinha) Font.draw(c, 'NOVO RECORDE!', 100, 94, '#5a4a9a'); };
    if (m) { sfx('grow'); burst('star', 4 + m * 3, 120, 40); } else sfx('miss');
    if (m > antes) { q.m[r] = m; const g = m - antes; S.stars += g; save(); await say('Medalha de ' + MEDALHA[m] + '! Ganhou ' + g + (g === 1 ? ' estrelinha' : ' estrelinhas') + '! ★' + (!antes && r < 4 ? ' E abriu a fase ' + (r + 2) + '!' : '')); sel = !antes && r < 4 ? r + 1 : r; }
    else await say(m ? pick(['Mandou muito bem outra vez!', 'Ela pediu: "Mais uma!"', 'Está ficando fácil, hein?']) : 'Faltou pouquinho para o bronze. Respira e tenta de novo!');
    if (quantasMedalhas() >= 1) grant('medalha1'); if (quantasMedalhas(3) >= 6) grant('ouro6'); if (quantasMedalhas(3) >= 30) grant('ouro30'); save(); await flushAch();
  }
}

// ---------- 2. coleções ----------
const FIGURAS = Object.keys(QUEM);   // o álbum tem a família inteira
const CONCHAS = [['caracol', 'Caracol', '#f0c060', '#c8923a'], ['leque', 'Leque rosa', '#f8a8c0', '#d8708c'], ['lua', 'Meia-lua', '#e8e4f8', '#a8a0d0'], ['estrela', 'Estrelinha', '#f88a5a', '#c85a34'], ['perola', 'Ostra', '#a8b8c8', '#6a7a90'], ['torre', 'Torrinha', '#c8e0a0', '#7aa050'], ['pedra', 'Pedrinha', '#e86a7a', '#a83a4a'], ['vidro', 'Vidro do mar', '#6ad0c0', '#2a9a8a']];
function drawConcha(c, id, x, y, k = 1) {
  const [, , a, b] = CONCHAS.find(q => q[0] === id), D = (dx, dy, r, s, cor) => disc(c, x + dx * k, y + dy * k, r * k, s * k, cor), Q = (dx, dy, w, h, cor) => R(c, x + dx * k, y + dy * k, w * k, h * k, cor);
  if (id === 'caracol') { D(0, 0, 7, 6, b); D(0, 0, 6, 5, a); D(1, 0, 4, 3, b); D(1, 0, 3, 2, a); D(2, 0, 1, 1, b); Q(-8, 3, 5, 3, a); }
  if (id === 'leque') { for (let i = 0; i < 9; i++) Q(-8 + i * .9, -5 + i, 16 - i * 1.8, 1, a); [-5, -2, 1, 4].forEach(d => Q(d, -5, 1, 7, b)); Q(-2, 4, 4, 2, b); }
  if (id === 'lua') { D(0, 0, 7, 7, b); D(0, 0, 6, 6, a); D(4, -2, 5, 5, '#fffaf0'); }
  if (id === 'estrela') { Q(-1, -7, 3, 5, b); Q(-7, -2, 15, 3, a); Q(-3, -4, 7, 7, a); Q(-5, 2, 4, 5, a); Q(2, 2, 4, 5, a); Q(0, -6, 1, 4, a); [[-2, -1], [1, -1], [0, 2]].forEach(([p, q]) => Q(p, q, 1, 1, b)); }
  if (id === 'perola') { D(0, 3, 8, 4, b); D(0, 2, 7, 3, '#f4e8f0'); D(0, -4, 8, 4, a); Q(-6, -3, 12, 1, b); D(0, 1, 2, 2, '#ffffff'); }
  if (id === 'torre') { for (let i = 0; i < 6; i++) { Q(-1 - i * .9, -7 + i * 2.4, 2 + i * 1.8, 2, i % 2 ? b : a); } }
  if (id === 'pedra') { D(-3, -2, 4, 4, a); D(3, -2, 4, 4, a); for (let i = 0; i < 7; i++) Q(-6 + i, 0 + i, 13 - i * 2, 1, a); Q(-4, -4, 2, 2, '#ffc8d0'); Q(1, 3, 2, 1, b); }
  if (id === 'vidro') { D(0, 0, 7, 5, b); D(0, 0, 6, 4, a); D(-2, -1, 3, 2, 'rgba(255,255,255,.55)'); }
}
const TODAS_RECEITAS = () => [].concat(RECIPES_V, RECIPES_T, RECIPES_N);
const CURTO = { 'Bolo de chocolate': 'Bolo choc.', 'Salada de frutas': 'Salada', 'Peixinho assado': 'Peixinho', 'Torta de limão': 'Torta', 'Mousse choc.': 'Mousse', 'Açaí com frutas': 'Açaí frutas', 'Açaí leite ninho': 'Açaí ninho', 'Açaí na tigela': 'Açaí tigela', 'Sorvete de frutas': 'Sorvete' };   // nomes que cabem no caderno
const peixesBons = () => FISH_TYPES.filter(f => !f.boot);
// [chave, nome, quantos tem, total, prêmio, onde achar]
const COLECOES = [
  { k: 'fig', n: 'Figurinhas', tem: () => FIGURAS.filter(f => S.col.fig[f]).length, tot: () => FIGURAS.length, premio: 'album', dica: 'Brilham no chão da cidade e aparecem nos passeios. Tem pacotinho também!' },
  { k: 'peixe', n: 'Peixes', tem: () => peixesBons().filter(f => S.fish[f.id]).length, tot: () => peixesBons().length, premio: 'pesca', dica: 'No Pesqueiro. Alguns só aparecem à noite, na chuva ou no frio.' },
  { k: 'receita', n: 'Receitas', tem: () => TODAS_RECEITAS().filter(r => S.col.receita[r.n]).length, tot: () => TODAS_RECEITAS().length, premio: 'xadrez', dica: 'Cozinhe com a Voinha, com a Titia Thamirez e com a Tia Nany.' },
  { k: 'concha', n: 'Conchinhas', tem: () => CONCHAS.filter(q => S.col.concha[q[0]]).length, tot: () => CONCHAS.length, premio: 'sereia', dica: 'Na beira da água: no Pesqueiro e no Clube.' }
];
async function conferirColecao(k) {
  const q = COLECOES.find(x => x.k === k); if (S.col.ok[k] || q.tem() < q.tot()) return;
  S.col.ok[k] = 1; S.stars += 15; sfx('grow'); burst('star', 14, 120, 50); await say('Coleção completa: ' + q.n + '! A Lilívia ganhou 15 estrelinhas! ★');
  if (darItem(q.premio)) await say('E um prêmio que não se compra: ' + itemDe(q.premio).nome + '!'); grant('col_' + k); if (COLECOES.every(x => S.col.ok[x.k])) grant('col_tudo'); save();
}
// ganha uma figurinha: as que faltam têm mais chance
function sortearFigura() { const f = FIGURAS.filter(x => !S.col.fig[x]); return f.length && Math.random() < .72 ? pick(f) : pick(FIGURAS); }
function drawFigura(c, who, x, y, brilha) {   // cartão de 50 x 56
  const cor = ['#e8607a', '#4a86d0', '#4aa860', '#e08a3a', '#8a5ac0'][FIGURAS.indexOf(who) % 5]; R(c, x, y, 50, 56, '#ffffff'); R(c, x + 2, y + 2, 46, 42, tom(cor, 1.45)); for (let i = 0; i < 6; i++) R(c, x + 2 + i * 8, y + 2, 4, 42, 'rgba(255,255,255,.22)');
  c.save(); c.beginPath(); c.rect(x + 2, y + 2, 46, 42); c.clip(); retrato(c, ID_DE[who], x + 25, y + 60, 1.25, { wave: false, prop: null }); if (brilha) { const s = (T * 1.4) % 116 - 30; for (let i = 0; i < 42; i++) R(c, x + s + 10 - i * .4, y + 2 + i, 6, 1, 'rgba(255,255,255,.4)'); } c.restore();
  R(c, x, y + 44, 50, 10, cor); let n = QUEM[who][1]; if (Font.width(n) > 48) n = n.replace(/^\S+ /, ''); Font.draw(c, n, x + 25 - (Font.width(n) >> 1), y + 46, '#ffffff');
}
async function ganharFigura(quantas = 1, onde) {
  const L = Array.from({ length: quantas }, sortearFigura), nova = L.map((w, i) => !S.col.fig[w] && L.indexOf(w) === i); L.forEach(w => { S.col.fig[w] = (S.col.fig[w] || 0) + 1; }); save(); sfx('grow'); const ant = overlay, x0 = 120 - L.length * 27 + 2;
  overlay = c => { if (ant) ant(c); R(c, 0, -EX, W, EX + 112, 'rgba(24,16,48,.72)'); L.forEach((w, i) => { const y = 26 + Math.round(Math.sin(T / 14 + i) * 2); drawFigura(c, w, x0 + i * 54, y, nova[i]); if (nova[i]) { R(c, x0 + i * 54 + 12, y - 11, 26, 10, '#f8d040'); Font.draw(c, 'NOVA', x0 + i * 54 + 25 - (Font.width('NOVA') >> 1), y - 9, '#7a4a10'); } }); };
  try {
    const nn = nova.filter(Boolean).length; if (nn) burst('star', 6, 120, 40);
    await say((onde ? onde + ' ' : '') + (quantas > 1 ? (nn ? (nn === 1 ? 'Uma figurinha nova!' : nn + ' figurinhas novas!') : 'Todas repetidas! Dá para trocar no álbum.') : nova[0] ? 'Figurinha nova: ' + QUEM[L[0]][1] + '!' : 'Repetida: ' + QUEM[L[0]][1] + '. Boa para trocar!'));
  } finally { overlay = ant; }
  grant('figura'); await conferirColecao('fig');
}
const repetidas = () => FIGURAS.reduce((s, w) => s + Math.max(0, (S.col.fig[w] || 0) - 1), 0);
async function albumFiguras() {
  for (let sel = 0; ;) {
    const rp = repetidas(), op = ['Ver o álbum', 'Pacotinho: 4 ★', { t: 'Trocar 3 repetidas', off: rp < 3 }, 'Voltar'];
    overlay = c => { R(c, 0, -EX, W, EX + 112, '#2a6a4a'); R(c, 60, 10, 120, 92, '#1f5038'); R(c, 56, 6, 120, 92, '#e8b830'); R(c, 60, 10, 112, 84, '#f8d860'); Font.draw(c, 'ÁLBUM DA FAMÍLIA', 116 - (Font.width('ÁLBUM DA FAMÍLIA') >> 1), 16, '#7a4a10'); lili(c, 116, 84, 1.2, { pose: 'up' }); const t = COLECOES[0].tem() + ' de ' + FIGURAS.length; Font.draw(c, t, 116 - (Font.width(t) >> 1), 86, '#7a4a10'); box(c, 3, 3, 46, 16, { inner: '#f8d95e' }); c.drawImage(ICON.star, 8, 7); Font.draw(c, String(S.stars), 20, 8, '#303040'); Font.draw(c, 'Repetidas', 184, 40, '#ffffff'); Font.draw(c, String(rp), 184, 52, '#f8d860'); };
    sel = await choose(op, { cols: 1, rows: 4, start: sel }); if (sel < 0 || sel === 3) return;
    if (sel === 0) await verFiguras();
    if (sel === 1) { if (S.stars < 4) { sfx('miss'); await say('Faltam ' + (4 - S.stars) + ' ★ para o pacotinho.'); continue; } S.stars -= 4; await ganharFigura(3, 'Rasg! Abriu o pacotinho.'); await flushAch(); }
    if (sel === 2) { let n = 3; for (const w of FIGURAS) while (n && (S.col.fig[w] || 0) > 1) { S.col.fig[w]--; n--; } const f = FIGURAS.filter(x => !S.col.fig[x]); if (f.length) { const w = pick(f); S.col.fig[w] = 1; save(); sfx('good'); await say('Troca feita com o Benício! Veio a figurinha que faltava: ' + QUEM[w][1] + '.'); await conferirColecao('fig'); await flushAch(); } else { S.stars += 2; save(); await say('O álbum já está completo! A troca virou 2 estrelinhas. ★'); } }
  }
}
async function verFiguras() {
  const POR = 8, pags = Math.ceil(FIGURAS.length / POR), ant = overlay; tapHandler = x => press(x < 70 ? 'left' : x > 170 ? 'right' : 'b');
  await pageScreen((c, pg) => { R(c, 0, -EX, W, EX + H, '#2a6a4a'); FIGURAS.slice(pg * POR, pg * POR + POR).forEach((w, i) => { const x = 10 + (i % 4) * 57, y = 8 + (i >> 2) * 66, q = S.col.fig[w]; if (q) { drawFigura(c, w, x, y); if (q > 1) { disc(c, x + 47, y + 3, 7, 6, '#e84a5a'); const t = String(q); Font.draw(c, t, x + 47 - (Font.width(t) >> 1), y, '#ffffff'); } } else { R(c, x, y, 50, 56, '#1f5038'); R(c, x + 2, y + 2, 46, 52, '#245c42'); const n = String(pg * POR + i + 1); Font.draw(c, n, x + 25 - (Font.width(n) >> 1), y + 25, '#4a8a6a'); } }); const t = '< ' + (pg + 1) + '/' + pags + ' >   B: voltar'; Font.draw(c, t, (W - Font.width(t)) >> 1, 146, '#c8e8d4'); }, pags);
  tapHandler = null; overlay = ant;
}
async function verColecao(q) {
  if (q.k === 'fig') { await albumFiguras(); overlay = null; return; }
  const itens = q.k === 'peixe' ? peixesBons() : q.k === 'receita' ? TODAS_RECEITAS() : CONCHAS, POR = 9, pags = Math.ceil(itens.length / POR); tapHandler = x => press(x < 70 ? 'left' : x > 170 ? 'right' : 'b');
  await pageScreen((c, pg) => {
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' }); Font.draw(c, q.n.toUpperCase(), 12, 11, '#303040'); const s = q.tem() + '/' + q.tot(); Font.draw(c, s, 228 - Font.width(s), 11, '#8a5a6a');
    itens.slice(pg * POR, pg * POR + POR).forEach((it, i) => {
      const x = 10 + (i % 3) * 74, y = 23 + (i / 3 | 0) * 33, ok = q.k === 'peixe' ? S.fish[it.id] : q.k === 'receita' ? S.col.receita[it.n] : S.col.concha[it[0]]; R(c, x, y, 71, 31, ok ? '#e8f4fa' : '#efeae0');
      if (!ok) { Font.draw(c, '?', x + 33, y + 7, '#b8b0a0'); if (q.k === 'peixe' && it.quando) { const d = { noite: 'à noite', chuva: 'na chuva', frio: 'no frio', dia: 'de dia' }[it.quando]; Font.draw(c, d, x + 35 - (Font.width(d) >> 1), y + 21, '#a0a0b0'); } return; }
      if (q.k === 'peixe') drawFishBig(c, x + 35, y + 10, it, -1, T); else if (q.k === 'receita') { c.drawImage(ICON[it.ic], x + 5, y + 3, 16, 16); for (let e = 0; e < 3; e++) { c.globalAlpha = e < ok ? 1 : .2; c.drawImage(ICON.star, x + 28 + e * 11, y + 7); } c.globalAlpha = 1; } else drawConcha(c, it[0], x + 35, y + 10, 1);
      const n = (q.k === 'peixe' ? it.n.replace(/^uma? /, '').replace('!', '') + ' x' + ok : q.k === 'receita' ? CURTO[it.n] || it.n : it[1]); Font.draw(c, n[0].toUpperCase() + n.slice(1), x + 35 - (Font.width(n) >> 1), y + 22, '#303040');
    });
    Font.wrap(q.dica, 214).slice(0, 2).forEach((l, i) => Font.draw(c, l, 12, 124 + i * 9, '#8a5a6a')); Font.draw(c, (pags > 1 ? '< ' + (pg + 1) + '/' + pags + ' >   ' : '') + 'B: voltar', 12, 145, '#6a6a88');
  }, pags); tapHandler = null;
}
async function colecoesMenu() { A = { nopanel: true }; try { await colecoesEscolha(); } finally { A = {}; } }
async function colecoesEscolha() {
  for (let sel = 0; ;) {
    sel = await choose(COLECOES.map(q => q.n + ': ' + q.tem() + '/' + q.tot() + (S.col.ok[q.k] ? ' ★' : '')).concat('Voltar'), { cols: 1, rows: 5, start: sel, prompt: 'Coleções da Lilívia' });
    if (sel < 0 || sel >= COLECOES.length) return; await verColecao(COLECOES[sel]);
  }
}
// ao chegar num passeio: às vezes há uma concha na água ou uma figurinha no caminho
async function achadosDoPasseio(id) {
  if (['lago', 'clube'].includes(id) && S.col.dia !== S.dia && COLECOES[3].tem() < CONCHAS.length) {
    S.col.dia = S.dia; const i = await choose(['Procurar', 'Agora não'], { cols: 1, prompt: 'Algo brilhou na beira da água!' }); if (i !== 0) return;
    const f = CONCHAS.filter(q => !S.col.concha[q[0]]), q = pick(f); await procurar('NA BEIRA DA ÁGUA', 'star', 'Achou!'); S.col.concha[q[0]] = 1; save(); sfx('good');
    overlay = c => { R(c, 0, -EX, W, EX + 112, '#bfe8f4'); R(c, 0, 70, W, 42, '#f4e0b0'); R(c, 0, 68, W, 4, '#ffffff'); drawConcha(c, q[0], 120, 52, 3); }; try { await say('Uma conchinha nova: ' + q[1] + '!'); } finally { overlay = null; } grant('concha'); await conferirColecao('concha');
  } else if (Math.random() < .3 && (S.col.figDia || [0, 0])[0] !== S.dia) { S.col.figDia = [S.dia, 1]; await ganharFigura(1, pick(['Olha o que estava no banco do carro!', 'Tinha uma figurinha grudada no portão!', 'O vento trouxe um presente!'])); }
}
ACH.push(['medalha1', 'Primeira medalha'], ['ouro6', 'Seis medalhas de ouro'], ['ouro30', 'Ouro em todas as fases'], ['figura', 'Primeira figurinha'], ['concha', 'Primeira conchinha'], ['col_fig', 'Álbum de figurinhas completo'], ['col_peixe', 'Todos os peixes'], ['col_receita', 'Todas as receitas'], ['col_concha', 'Todas as conchinhas'], ['col_tudo', 'Todas as coleções completas']);
