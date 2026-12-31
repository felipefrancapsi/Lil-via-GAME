'use strict';
// ===== Surpresas na rua: gente e bichos que aparecem quando ela passeia a pé, e as figurinhas escondidas na cidade =====
const rua = { ev: [], fig: [], segue: null, alvo: null, trilha: [] };
let _alcance = null;
function alcancaveis() {   // quadros onde dá para chegar andando a partir de casa
  if (_alcance) return _alcance; const q = TOWN.doors.find(d => d.id === 'casa'), v = new Set([q.x + ',' + (q.y + 1)]), f = [[q.x, q.y + 1]];
  while (f.length) { const [x, y] = f.shift(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + a) + ',' + (y + b); if (v.has(k) || TOWN.blocked(x + a, y + b) || TOWN.doors.some(d => d.x === x + a && d.y === y + b)) continue; v.add(k); f.push([x + a, y + b]); } }
  return _alcance = v;
}
const longeDePorta = (x, y, n) => TOWN.doors.every(d => Math.abs(d.x - x) + Math.abs(d.y - y) >= n);
function sortearLugar(perto, de, ate, calcada, usados) {
  const L = [...alcancaveis()].map(k => k.split(',').map(Number)).filter(([x, y]) => { const d = Math.abs(x - perto[0]) + Math.abs(y - perto[1]); return d >= de && d <= ate && x > 1 && x < TOWN.fim - 2 && (calcada ? y % FILA === 4 : y % FILA !== 5 && y % FILA !== 6) && longeDePorta(x, y, 3) && usados.every(u => Math.abs(u[0] - x) + Math.abs(u[1] - y) >= 5); });
  return L.length ? pick(L) : null;
}
const ENCONTROS = ['cao', 'sorvete', 'pipa', 'balao', 'musico', 'senhora', 'sapo'];
function prepararRua() {
  if (S.rua.mapa !== 2) { S.rua.mapa = 2; S.rua.fig = null; }   // a cidade cresceu: esconde as figurinhas de novo
  if (S.rua.dia !== S.dia) S.rua = Object.assign(S.rua, { dia: S.dia, hoje: {}, fig: null });
  const casa = TOWN.doors.find(d => d.id === 'casa'), aqui = [casa.x, casa.y + 1], us = []; Object.assign(rua, { ev: [], segue: null, alvo: null, trilha: [] });
  if (!S.rua.fig) { S.rua.fig = []; for (let i = 0; i < 3; i++) { const p = sortearLugar(aqui, i ? 7 : 3, [9, 18, 34][i], false, S.rua.fig); if (p) S.rua.fig.push(p); } }
  us.push(...S.rua.fig); const noite = isNight(), L = ENCONTROS.filter(e => !S.rua.hoje[e] && !(noite && ['pipa', 'sorvete', 'senhora'].includes(e)) && !(chovendo() && ['pipa', 'sorvete', 'balao'].includes(e)) && (e !== 'sapo' || chovendo() || tempoAgora() === 'arcoiris' || S.dia % 3 === 0)).sort(() => Math.random() - .5);
  // o que ainda não aconteceu nunca aparece primeiro
  L.sort((a, b) => (S.rua.vistos[a] ? 1 : 0) - (S.rua.vistos[b] ? 1 : 0)); L.slice(0, 3).forEach((t, i) => { const p = t === 'musico' ? sortearLugar([TOWN.praca.x + 5, TOWN.praca.y + 3], 0, 9, true, us) : sortearLugar(aqui, 5, [12, 20, 30][i], true, us); if (p) { us.push(p); rua.ev.push({ t, x: p[0], y: p[1] }); } });
}
// ---------- desenho ----------
function gentinha(c, x, y, g) {   // pessoa pequenina, do tamanho da Lilívia na cidade
  const b = (T >> 4) % 6 === 0 ? 1 : 0; y -= b; R(c, x + 2, y + 15, 12, 2, 'rgba(20,50,40,.22)');
  R(c, x + 3, y - 2, 10, 5, g.h); R(c, x + 4, y - 3, 8, 1, g.h); R(c, x + 3, y + 2, 10, 5, g.s); R(c, x + 3, y + 2, 10, 1, g.h); R(c, x + 5, y + 4, 1, 2, '#22120c'); R(c, x + 10, y + 4, 1, 2, '#22120c'); R(c, x + 7, y + 6, 2, 1, '#b85a5a');
  if (g.longo) { R(c, x + 1, y + 1, 3, 7, g.h); R(c, x + 12, y + 1, 3, 7, g.h); } if (g.chapeu) { R(c, x + 1, y - 1, 14, 2, g.chapeu); R(c, x + 4, y - 4, 8, 3, g.chapeu); }
  R(c, x + 3, y + 7, 10, 6, g.c); R(c, x + 2, y + 8, 1, 4, g.s); R(c, x + 13, y + 8, 1, 4, g.s); R(c, x + 4, y + 13, 3, 3, g.p); R(c, x + 9, y + 13, 3, 3, g.p); if (g.saia) R(c, x + 2, y + 11, 12, 3, g.c);
}
const PELOS = { cao: ['#c88a50', '#8a5a30', '#f4e0c0'], caramelo: ['#e0a050', '#b87830', '#fbe4bc'], pretinho: ['#4a4450', '#2a2630', '#e8e0e8'], branquinho: ['#f8f4ee', '#c8b8a8', '#ffffff'], gato: ['#e89a4a', '#c87428', '#fff0dc'], gatocinza: ['#9aa0b0', '#6a7084', '#f0f2f8'], coelho: ['#f6f0ea', '#e8c8c0', '#ffffff'], tartaruga: ['#6ab06a', '#3a7a4a', '#a8d890'] };
// bichinho pequeno, para a cidade; esp: cao, gato, coelho ou tartaruga
function bichinho(c, x, y, esp, pelo, vira, anda) {
  const [a, b, l] = PELOS[pelo], s = anda && (T >> 2) & 1 ? 1 : 0, X = (d, w) => vira ? x + 14 - d - w : x + d, Q = (d, dy, w, h, k) => R(c, X(d, w), y + dy, w, h, k); R(c, x + 1, y + 11, 13, 2, 'rgba(20,50,40,.2)');
  if (esp === 'tartaruga') { Q(2, 4, 9, 6, b); Q(3, 3, 7, 1, b); Q(4, 5, 2, 2, l); Q(7, 5, 2, 2, l); Q(11, 5, 4, 4, a); Q(13, 6, 1, 1, '#22120c'); Q(3, 10 - s, 2, 2, a); Q(8, 9 + s, 2, 2, a); return; }
  Q(2, 5, 8, 5, a); Q(3, 9, 6, 1, l); Q(2, 10 - s, 2, 2, b); Q(7, 9 + s, 2, 2, b); Q(8, 1, 7, 6, a); Q(12, 4, 3, 2, l); Q(11, 3, 1, 1, '#22120c'); Q(14, 4, 1, 1, '#22120c');
  if (esp === 'cao') { Q(8, 1, 2, 5, b); Q(0, 3 - s, 2, 3, b); Q(8, 7, 5, 1, '#e8506a'); } if (esp === 'gato') { Q(8, -1, 2, 2, a); Q(12, -1, 2, 2, a); Q(0, 0 + s, 1, 6, b); Q(4, 5, 1, 3, b); Q(6, 5, 1, 3, b); } if (esp === 'coelho') { Q(9, -5, 2, 6, a); Q(12, -5, 2, 6, a); Q(9, -4, 1, 4, b); Q(0, 6, 3, 3, l); }
}
function drawEncontro(c, e) {
  const x = e.x * 16, y = e.y * 16 - 2;
  if (e.t === 'cao') bichinho(c, x, y + 2 - Math.round(Math.abs(Math.sin(T / 9)) * 2), 'cao', 'caramelo', (T >> 6) & 1);
  if (e.t === 'sorvete') { gentinha(c, x - 9, y - 1, { h: '#3a2a20', s: '#c89070', c: '#ffffff', p: '#4a86d0', chapeu: '#f06a9a' }); R(c, x + 6, y + 2, 19, 11, '#ffffff'); R(c, x + 6, y + 2, 19, 2, '#f06a9a'); R(c, x + 6, y + 9, 19, 2, '#8ad0f0'); disc(c, x + 10, y + 14, 2, 2, '#383848'); disc(c, x + 21, y + 14, 2, 2, '#383848'); R(c, x + 15, y - 8, 1, 10, '#8a8a98'); for (let i = 0; i < 6; i++) R(c, x + 15 - i * 2, y - 13 + i, i * 4 + 1, 1, i % 2 ? '#f06a9a' : '#fff0a0'); }
  if (e.t === 'pipa') { gentinha(c, x, y, { h: '#5a3a20', s: '#e0a888', c: '#4aa860', p: '#3a4a8a' }); arvoreGBA(c, x + 24, y + 12, 4); const m = Math.round(Math.sin(T / 12)); for (let i = 0; i < 6; i++) { R(c, x + 25 - i + m, y - 24 + i, i * 2 + 1, 1, '#f0508a'); R(c, x + 25 - i + m, y - 13 - i, i * 2 + 1, 1, '#f8d040'); } R(c, x + 25 + m, y - 12, 1, 9, '#ffffff'); }
  if (e.t === 'balao') { const yy = y - 12 + Math.round(Math.sin(T / 16) * 4), xx = x + 8 + Math.round(Math.sin(T / 30) * 6); disc(c, x + 8, y + 14, 5, 2, 'rgba(20,50,40,.2)'); disc(c, xx, yy, 6, 8, '#c02a4a'); disc(c, xx, yy, 5, 7, '#f0506a'); R(c, xx - 3, yy - 4, 2, 3, '#ffc0cc'); for (let i = 0; i < 12; i++) R(c, xx + Math.round(Math.sin((i + T / 6) / 2)), yy + 8 + i, 1, 1, '#ffffff'); }
  if (e.t === 'musico') { gentinha(c, x, y, { h: '#2a2024', s: '#b07a58', c: '#e08a3a', p: '#4a3a5a', chapeu: '#6a4a30' }); R(c, x + 4, y + 8, 8, 5, '#c8803a'); R(c, x + 11, y + 6, 7, 2, '#7a4a28'); disc(c, x + 7, y + 10, 1, 1, '#4a2a14'); const k = (T >> 3) % 14; c.drawImage(ICON.note, x + 16, y - 4 - k); R(c, x - 8, y + 13, 7, 3, '#6a4a30'); }
  if (e.t === 'senhora') { gentinha(c, x, y, { h: '#d8d4dc', s: '#e8c0a0', c: '#8a6ab0', p: '#6a5a6a', saia: true, longo: true }); [[-5, '#5aa86a'], [16, '#e8a040']].forEach(([d, k]) => { R(c, x + d, y + 9, 6, 6, k); R(c, x + d + 1, y + 7, 4, 1, '#ffffff'); }); }
  if (e.t === 'sapo') { const j = Math.round(Math.abs(Math.sin(T / 12)) * 5); disc(c, x + 8, y + 14, 9, 3, '#7ab4e0'); disc(c, x + 8, y + 9 - j, 6, 4, '#5ab04a'); R(c, x + 3, y + 3 - j, 3, 3, '#5ab04a'); R(c, x + 10, y + 3 - j, 3, 3, '#5ab04a'); R(c, x + 4, y + 4 - j, 1, 1, '#22120c'); R(c, x + 11, y + 4 - j, 1, 1, '#22120c'); }
  if ((T >> 4) % 3) { R(c, x + 6, y - 24 - (e.t === 'pipa' ? 0 : e.t === 'balao' ? 8 : 0), 6, 9, '#ffffff'); R(c, x + 8, y - 23 - (e.t === 'balao' ? 8 : 0), 2, 4, '#e8407a'); R(c, x + 8, y - 18 - (e.t === 'balao' ? 8 : 0), 2, 2, '#e8407a'); }
}
function drawRua(c) {
  (S.rua.fig || []).forEach(([x, y], i) => { const X = x * 16 + 4, Y = y * 16 + 2 - ((T >> 4) + i) % 2; R(c, X - 1, Y - 1, 10, 13, '#7a5a10'); R(c, X, Y, 8, 11, '#ffffff'); R(c, X + 1, Y + 1, 6, 6, ['#f06a8a', '#5ab0f0', '#8ac85a'][i % 3]); disc(c, X + 4, Y + 4, 1, 1, '#ffe0c0'); R(c, X + 1, Y + 8, 6, 2, '#f8d040'); const b = (T >> 3) % 8; if (b < 3) { R(c, X + 9, Y - 3, 1, 5, '#fff6b0'); R(c, X + 7, Y - 1, 5, 1, '#fff6b0'); } });
  rua.ev.forEach(e => { if (Math.abs(e.x - town.tx) < 14) drawEncontro(c, e); });
  if (rua.alvo && rua.segue) { const [x, y] = rua.alvo; if (rua.segue === 'cao') { gentinha(c, x * 16, y * 16 - 2, { h: '#8a4a2a', s: '#f0c8a8', c: '#f8c840', p: '#4a6aa0', longo: true }); } else { R(c, x * 16 - 2, y * 16 - 14, 20, 28, '#7a4a30'); R(c, x * 16, y * 16 - 12, 16, 26, '#b06a48'); R(c, x * 16 + 12, y * 16 + 1, 2, 2, '#f8d040'); } }
  if (S.bicho) { const p = rua.trilha[Math.max(0, rua.trilha.length - (rua.segue ? 21 : 10))] || { x: town.px - 14, y: town.py, v: false }; drawBicho(c, S.bicho, p.x + 7, p.y + 13, 1, { vira: p.v, anda: town.moving > 0 }); }
  if (rua.segue) { const p = rua.trilha[Math.max(0, rua.trilha.length - 11)] || { x: town.px, y: town.py, v: false }, an = town.moving > 0; if (rua.segue === 'cao') bichinho(c, p.x, p.y + 1, 'cao', 'caramelo', p.v, an); else drawEncontroEm(c, p.x, p.y); }
}
const drawEncontroEm = (c, x, y) => gentinha(c, x, y - 2, { h: '#d8d4dc', s: '#e8c0a0', c: '#8a6ab0', p: '#6a5a6a', saia: true, longo: true });
// setas que mostram para onde ir, mesmo com o lugar fora da tela
function guia(c, cam, camY, x, y, cor) {
  const sx = x * 16 + 8 - cam, sy = y * 16 - camY, topo = -EX + 50, j = Math.round(Math.sin(T / 8) * 2);
  if (sx > 8 && sx < 232 && sy > topo && sy < 146) { for (let i = 0; i < 7; i++) { R(c, sx - 7 + i, sy - 32 + i + j, 15 - i * 2, 1, '#24243a'); if (i < 6) R(c, sx - 6 + i, sy - 32 + i + j, 13 - i * 2, 1, cor); } return; }
  const X = clamp(sx, 14, 226), Y = clamp(sy, topo, 138), ex = sx <= 8 ? -1 : sx >= 232 ? 1 : 0, ey = ex ? 0 : sy <= topo ? -1 : 1;
  disc(c, X, Y, 10, 10, '#24243a'); disc(c, X, Y, 9, 9, '#ffffff'); for (let i = 0; i < 6; i++) { if (ex) R(c, X + ex * (i - 1), Y - 5 + i, 1, 11 - i * 2, cor); else R(c, X - 5 + i, Y + ey * (i - 1), 11 - i * 2, 1, cor); }
}
function drawGuias(c, cam, camY) {
  if (rua.alvo) guia(c, cam, camY, rua.alvo[0], rua.alvo[1], '#e8407a');
  const p = passoAtual(), d = p && !p.espera && TOWN.doors.find(q => q.id === p.em && q.x < TOWN.fim); if (d) guia(c, cam, camY, d.x, d.y, '#e8a010');
  const n = (S.rua.fig || []).length; if (n && !dlg && !menuUI) { const t = 'Figurinhas por aqui: ' + n, y = EX ? -EX + 24 : 22; R(c, 4, y, Font.width(t) + 8, 11, 'rgba(36,36,58,.72)'); Font.draw(c, t, 8, y + 2, '#ffffff'); }
}
// guarda o caminho, para quem vem atrás
function rastro() { rua.trilha.push({ x: town.px, y: town.py, v: town.dir === 'left' }); if (rua.trilha.length > 40) rua.trilha.shift(); }
// chamada quando ela termina um passo; devolve true se aconteceu algo
function pisou() {
  const x = town.tx, y = town.ty, i = (S.rua.fig || []).findIndex(f => f[0] === x && f[1] === y);
  if (i >= 0) { S.rua.fig.splice(i, 1); naRua(async () => { await ganharFigura(1, pick(['Brilhou no chão!', 'Olha o que ela achou!', 'Escondida na calçada!'])); if (!S.rua.fig.length) await say('Ela achou as três de hoje! Amanhã tem mais.'); }); return true; }
  if (rua.alvo && Math.abs(rua.alvo[0] - x) + Math.abs(rua.alvo[1] - y) <= 1) { naRua(entregar); return true; }
  if (rua.segue) return false; const e = rua.ev.find(q => Math.abs(q.x - x) + Math.abs(q.y - y) <= 1); if (e) { naRua(() => encontro(e)); return true; } return false;
}
async function naRua(fn) { town.busy = true; try { await fn(); } catch (e) { limparTela(e); } await flushAch(); save(); town.busy = false; }
async function fimEncontro(t, g = 2) {
  rua.ev = rua.ev.filter(e => e.t !== t); S.rua.hoje[t] = 1; S.rua.vistos[t] = (S.rua.vistos[t] || 0) + 1; marcar('rua'); passar(10); S.stars += g; sfx('good'); burst('star', 5, 120, 60); await say('Ganhou ' + g + (g === 1 ? ' estrelinha' : ' estrelinhas') + '! ★');
  if (Math.random() < .35) await ganharFigura(1, 'E ainda veio uma figurinha!'); grant('rua'); if (ENCONTROS.every(e => S.rua.vistos[e])) grant('ruatudo');
}
async function encontro(e) {
  const bebe = ageM() < 24;
  if (e.t === 'cao') {
    await say('Um cachorrinho caramelo olhou para a Lilívia e chorou baixinho. Na coleira está escrito: "Pipoca".'); const i = await choose(['Ajudar o Pipoca', 'Agora não'], { cols: 1, prompt: 'Vamos achar a dona dele?' }); if (i !== 0) { e.x = -9; return; }
    const p = sortearLugar([town.tx, town.ty], 9, 17, true, []); if (!p) return; rua.segue = 'cao'; rua.alvo = p; rua.trilha = [{ x: e.x * 16, y: e.y * 16 }]; rua.ev = rua.ev.filter(q => q !== e); sfx('good'); await say('O Pipoca vem atrás! Siga a seta cor-de-rosa até a dona dele.'); return;
  }
  if (e.t === 'senhora') {
    await say('Uma vovó parou na calçada com duas sacolas bem cheias. "Ufa! Alguém me ajuda até em casa?"', { who: 'DONA LOURDES' }); const i = await choose(['Ajudar', 'Agora não'], { cols: 1, prompt: 'Levar uma sacola?' }); if (i !== 0) { e.x = -9; return; }
    const p = sortearLugar([town.tx, town.ty], 9, 17, true, []); if (!p) return; rua.segue = 'senhora'; rua.alvo = p; rua.trilha = [{ x: e.x * 16, y: e.y * 16 }]; rua.ev = rua.ev.filter(q => q !== e); sfx('good'); await say(bebe ? 'A Mamaleca pegou uma sacola, e a Lilívia levou... uma cenoura. Siga a seta!' : 'A Lilívia pegou a sacola das laranjas. Siga a seta cor-de-rosa!'); return;
  }
  if (e.t === 'sorvete') {
    await say('Plim, plim! "Olha o picolé de fruta! Geladinho igual abraço de pinguim!"', { who: 'SORVETEIRO' }); const L = ['Morango', 'Manga', 'Uva', 'Limão'], i = await choose(L.concat('Hoje não'), { cols: 2, prompt: 'Qual sabor?' }); if (i < 0 || i > 3) { e.x = -9; return; }
    sfx('eat'); await wait(350); sfx('eat'); add({ fome: 10, diversao: 18, higiene: -6 }); burst('heart', 4, 120, 60); await say(['O nariz ficou cor-de-rosa. O vestido também.', 'Escorreu até o cotovelo! Valeu cada pingo.', 'Língua roxa! Ela mostrou para todo mundo.', 'Que careta! E depois: "de novo!"'][i]); await fimEncontro('sorvete', 1); return;
  }
  if (e.t === 'pipa') {
    await say('"Minha pipa ficou presa lá em cima! Alguém me ajuda a balançar a árvore?"', { who: 'MENINO DA PIPA' }); let g = 0;
    await partida(9, (c, k) => { R(c, 0, -EX, W, EX + 112, '#a8dcf6'); R(c, 0, 92, W, 20, '#6ac068'); g = Math.max(0, g - .16); const m = Math.round(Math.sin(T / 2) * Math.min(4, g / 14)), cai = g >= 100 ? 40 : 0; c.save(); c.translate(120 + m, 106); c.scale(3, 3); arvoreGBA(c, 0, 0, 4); c.restore(); const yy = 30 + cai; for (let i = 0; i < 12; i++) { R(c, 128 - i + m, yy + i, i * 2 + 1, 1, '#f0508a'); R(c, 128 - i + m, yy + 23 - i, i * 2 + 1, 1, '#f8d040'); } lili(c, 72, 108, 1.4, { pose: 'up' }); faixa(c, 'Toque bem rápido para balançar!'); R(c, 20, 134, 200, 9, '#383848'); R(c, 21, 135, Math.round(198 * Math.min(100, g) / 100), 7, '#5ac07a'); barraTempo(c, k); }, () => { g += 9; tone(180 + g * 2, .05, 'square', .03); return g >= 100; });
    await say(g >= 100 ? 'A pipa desceu dançando! "Valeu! Você salvou o meu domingo!"' : 'A pipa balançou, balançou... e o vento deu a ajuda final. Caiu!', { who: 'MENINO DA PIPA' }); add({ diversao: 14 }); await fimEncontro('pipa', g >= 100 ? 3 : 1); return;
  }
  if (e.t === 'balao') { await say('Um balão vermelho está fugindo de uma festa! Dá para pegar pela cordinha.'); const h = await timing({ theme: 'danca', title: 'PEGUE O BALÃO', rounds: 3 }); add({ diversao: 16 }); await say(h ? 'Pegou! A Lilívia devolveu o balão para uma aniversariante de olhos arregalados.' : 'O balão subiu, subiu e virou um pontinho. "Tchau, balão! Manda um beijo para as nuvens!"'); await fimEncontro('balao', h ? 2 : 1); return; }
  if (e.t === 'musico') { await say('"Boa tarde, respeitável público! Preciso de alguém com ritmo. A mocinha aí topa?"'.replace('Boa tarde', isNight() ? 'Boa noite' : S.min < 720 ? 'Bom dia' : 'Boa tarde'), { who: 'MÚSICO DA PRAÇA' }); const n = await jogoRitmo(4); marcar('ritmo'); add({ diversao: 18 }); await say(n >= 3 ? 'O povo parou para ver! Teve até quem jogasse moeda no chapéu.' : 'A Lilívia inventou outro ritmo. O músico gostou mais do dela!'); S.coins = (S.coins || 0) + 2; await fimEncontro('musico', 2); return; }
  await say('Croac! Um sapo verde está tomando banho na poça.'); const i = await choose(['Imitar o sapo', 'Dar bom dia', 'Só olhar'], { cols: 1, prompt: 'E a Lilívia?' }); sfx('splash'); await say(['"Croac!", fez ela. O sapo parou, pensou... e respondeu!', 'O sapo piscou um olho de cada vez. Muito educado!', 'Um minuto inteiro de silêncio. O sapo pulou, e ela bateu palma.'][Math.max(0, i)]); add({ diversao: 14 }); await fimEncontro('sapo', 1);
}
async function entregar() {
  const t = rua.segue; rua.segue = null;
  if (t === 'cao') { await say('"PIPOCA! Meu amor, onde você se meteu?" O cachorrinho pulou no colo dela e lambeu todo mundo.', { who: 'DONA DO PIPOCA' }); add({ carinho: 16, diversao: 10 }); rua.alvo = null; S.pipoca = 1; await say('"Obrigada, mocinha! Você tem um coração de veterinária."', { who: 'DONA DO PIPOCA' }); await fimEncontro('cao', 3); }
  else { await say('"Chegamos! Que menina prestativa. Leva uma laranja, bem docinha."', { who: 'DONA LOURDES' }); rua.alvo = null; add({ carinho: 14, fome: 6 }); await fimEncontro('senhora', 3); }
}
ACH.push(['rua', 'Primeira surpresa na rua'], ['ruatudo', 'Viveu todas as surpresas da rua']);
