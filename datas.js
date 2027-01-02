'use strict';
// ===== Datas especiais: seguem o calendário da Lilívia. Cada noite anda uma semana, mas para no dia de cada data, e a festa é nesse dia.
// Aniversários da família são cadastrados dentro do jogo e ficam só neste celular =====
const dt = (y, m, d) => new Date(y, m - 1, d, 12), mais = (d, n) => dt(d.getFullYear(), d.getMonth() + 1, d.getDate() + n);
function pascoa(y) { const a = y % 19, b = y / 100 | 0, c = y % 100, d = b >> 2, e = b % 4, g = ((8 * b + 13) / 25) | 0, h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = ((a + 11 * h + 19 * l) / 433) | 0, n = ((h + l - 7 * m + 90) / 25) | 0; return dt(y, n, (h + l - 7 * m + 33 * n + 19) % 32); }
const domingo = (y, m, n) => { const d = dt(y, m, 1); return dt(y, m, 1 + (7 - d.getDay()) % 7 + 7 * (n - 1)); };
// [id, nome, dia da festa, saudação]
const DATAS = [
  ['anonovo', 'Ano-Novo', y => dt(y, 1, 1), 'Feliz Ano-Novo!', 'O Ano-Novo está chegando!'], ['carnaval', 'Carnaval', y => mais(pascoa(y), -47), 'É Carnaval!', 'O Carnaval está chegando!'],
  ['pascoa', 'Páscoa', y => pascoa(y), 'Feliz Páscoa!', 'A Páscoa está chegando!'], ['maes', 'Dia das Mães', y => domingo(y, 5, 2), 'Feliz Dia das Mães, Mamaleca!', 'O Dia das Mães está chegando!'],
  ['junina', 'Festa junina', y => dt(y, 6, 24), 'Viva São João!', 'A festa junina está chegando!'], ['avos', 'Dia dos Avós', y => dt(y, 7, 26), 'Feliz Dia dos Avós!', 'O Dia dos Avós está chegando!'],
  ['pais', 'Dia dos Pais', y => domingo(y, 8, 2), 'Feliz Dia dos Pais, Papaleco!', 'O Dia dos Pais está chegando!'], ['advogada', 'Dia da Advogada', y => dt(y, 8, 11), 'Parabéns, doutora Mamaleca!', 'O Dia da Advogada está chegando!'],
  ['psicologo', 'Dia do Psicólogo', y => dt(y, 8, 27), 'Parabéns, psicólogo Papaleco!', 'O Dia do Psicólogo está chegando!'], ['criancas', 'Dia das Crianças', y => dt(y, 10, 12), 'Feliz Dia das Crianças!', 'O Dia das Crianças está chegando!'],
  ['natal', 'Natal', y => dt(y, 12, 25), 'Feliz Natal!', 'O Natal está chegando!']
];
const nomeProprio = n => n.toLowerCase().replace(/(^|\s)(\S)/g, (_, a, b) => a + b.toUpperCase());
const nomeDe = id => nomeProprio(PEOPLE[id].nm);
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
// todas as datas, com a próxima vez de cada uma. falta = quantas noites de sono (semanas) até lá
function calendario(d = hojeDela()) {
  const h = dt(d.getFullYear(), d.getMonth() + 1, d.getDate()), Y = d.getFullYear(), out = [];
  const por = (id, nome, ini, viva, chega) => { for (const y of [Y, Y + 1]) { const a = ini(y), n = Math.round((a - h) / 864e5); if (n >= 0) { out.push({ id, nome, viva, oi: n > 0 && n < 7 ? chega || 'Vem aí: ' + nome + '!' : viva, quando: a, falta: Math.floor(n / 7), chave: id + a.getFullYear(), vale: n < 7, hoje: n === 0 || (id === 'anonovo' && n === 1) }); return; } } };
  DATAS.forEach(x => por(...x));
  // o aniversário da Lilívia tem a festa própria dela, quando completa cada ano
  Object.entries((S && S.niver) || {}).forEach(([p, [m, dia]]) => { if (PEOPLE[p]) por('niver:' + p, 'Aniversário: ' + nomeDe(p), y => dt(y, m, Math.min(dia, new Date(y, m, 0).getDate())), 'Tem aniversário: ' + nomeDe(p) + '!'); });
  return out.sort((a, b) => a.quando - b.quando);
}
let _cal = null, _calDia = '';
function calHoje() { const k = diaReal(hojeDela()) + JSON.stringify((S && S.niver) || 0); if (k !== _calDia) { _calDia = k; _cal = calendario(); } return _cal; }
const festasDeHoje = () => calHoje().filter(x => x.hoje);
const festasDaSemana = () => calHoje().filter(x => x.vale);
// o Carnaval enfeita só nos quatro dias: de sábado a terça
const ehCarnaval = (d = hojeDela()) => { const n = Math.round((mais(pascoa(d.getFullYear()), -47) - dt(d.getFullYear(), d.getMonth() + 1, d.getDate())) / 864e5); return n >= 0 && n <= 3; };
// as cidades se enfeitam nas datas em que todo mundo se prepara
function enfeiteDaCidade(d = hojeDela()) {
  if (_decorTeste !== undefined) return _decorTeste;
  const m = d.getMonth() + 1, dia = d.getDate(), ateP = Math.round((pascoa(d.getFullYear()) - dt(d.getFullYear(), m, dia)) / 864e5);
  if ((m === 12 && dia >= 27) || (m === 1 && dia <= 3)) return 'anonovo';
  if (m === 12) return 'natal';
  if (ehCarnaval(d)) return 'carnaval';
  if (ateP >= 0 && ateP <= 13) return 'pascoa';   // de antes de Ramos até o domingo de Páscoa
  if (m === 6) return 'junina';
  if (m === 9 && dia <= 7) return 'patria';
  if (m === 10 && dia >= 6 && dia <= 12) return 'criancas';
  return null;
}
const enfeiteDaEpoca = () => { if (_decorTeste !== undefined) return _decorTeste; if (ehViradaDoAno()) return 'anonovo'; if (ehCarnaval()) return 'carnaval'; const v = festasDaSemana().filter(x => x.id !== 'carnaval'), n = v.find(x => !/^niver/.test(x.id)); return n ? n.id : v.length ? 'niver' : ehNatal() ? 'natal' : null; };   // os enfeites de Natal ficam o mês todo
let _decorTeste;

// ---------- enfeites da casa ----------
function drawPinheiro(c, x, y, k = 1) {
  R(c, x - 3 * k, y - 6 * k, 6 * k, 6 * k, '#7a4a2a'); [[17, 14], [14, 13], [10, 12]].forEach(([w, h], j) => { for (let i = 0; i < h * k; i++) { const l = w * k * (i + 2) / (h * k + 2); R(c, x - l, y - (6 + j * 10) * k - h * k + i, l * 2, 1, i > h * k - 3 ? '#1f6a3a' : '#2f8a4a'); } });
  [[-9, -9], [6, -8], [-2, -14], [9, -12], [-7, -20], [4, -22], [-3, -28], [5, -31], [0, -36]].forEach(([a, b], i) => { const on = ((T >> 4) + i) % 3; R(c, x + a * k - 1, y + b * k, 2 * k, 2 * k, on ? ['#ff5a6a', '#ffd84a', '#5ac8ff', '#ff9ad0'][i % 4] : '#fff6c0'); });
  const e = Math.round(y - 38 * k); R(c, x - 1, e - 6, 3, 7, '#ffe04a'); R(c, x - 3, e - 4, 7, 3, '#ffe04a');
}
const presenteBox = (c, x, y, a, b, s = 10) => { R(c, x, y - s, s + 2, s, a); R(c, x + (s >> 1), y - s, 2, s, b); R(c, x, y - (s >> 1) - 1, s + 2, 2, b); R(c, x + (s >> 1) - 2, y - s - 2, 3, 2, b); R(c, x + (s >> 1) + 1, y - s - 2, 3, 2, b); };
const bandeirinhas = (c, y0) => { for (let i = 0; i < 20; i++) { const x = i * 12 + 2, y = y0 + Math.round(Math.sin(i / 19 * Math.PI * 3) ** 2 * 5), k = ['#e84a5a', '#f8c830', '#3a8ae0', '#3ab070', '#f07ab0'][i % 5]; R(c, x - 2, y - 1, 12, 1, '#f4f0e0'); R(c, x, y, 8, 5, k); R(c, x, y + 5, 3, 2, k); R(c, x + 5, y + 5, 3, 2, k); } };
const ovo = (c, x, y, a, b) => { disc(c, x, y, 4, 5, a); R(c, x - 3, y - 1, 7, 1, b); R(c, x - 3, y + 2, 7, 1, b); };
function varalCarnaval(c) {
    const cor = ['#f0508a', '#f8a820', '#3ab070', '#3a8ae0', '#a05ad8'], nome = 'CARNAVAL', x0 = 120 - nome.length * 8;
    const yv = x => Math.round(Math.sin((x - 4) / 232 * Math.PI) * 2);
    for (let x = 4; x < 236; x++) R(c, x, yv(x), 1, 1, '#6a5a6a');
    for (let i = 0; i < nome.length; i++) { const x = x0 + i * 16, y = yv(x + 7); R(c, x, y, 15, 14, '#24243a'); R(c, x + 1, y + 1, 13, 12, cor[i % 5]); Font.draw(c, nome[i], x + 8 - (Font.width(nome[i]) >> 1), y + 3, '#ffffff'); }
    [14, 34, 206, 226].forEach((x, i) => { for (let j = 0; j < 30; j++) R(c, x + Math.round(Math.sin(j / 3 + T / 30 + i) * 5), yv(x) + j, 3, 2, cor[(i + 1) % 5]); });
}
function drawDecor(c, id) {
  if (!id) return;
  if (id === 'anonovo') {   // sem árvore: balões brancos e dourados, fogos e o ano que está entrando
    const d = hojeDela(), ano = String(d.getFullYear() + (d.getMonth() === 11 ? 1 : 0)), px = mode === 'place' ? 164 : 92;
    [[46, 16, '#f8d048'], [196, 12, '#ffffff'], [128, 20, '#f8d048']].forEach(([x, y, k], i) => { const f = ((T + i * 37) % 90) / 90; if (f < .7) for (let j = 0; j < 10; j++) { const a = j / 10 * 6.283, r = 4 + f * 18; R(c, x + Math.cos(a) * r, y + Math.sin(a) * r * .7, 2, 2, k); } });
    [[-16, 46, '#ffffff'], [-6, 38, '#f8c840'], [28, 44, '#ffffff'], [38, 36, '#f8c840']].forEach(([a, y, k], i) => { const yy = y + Math.round(Math.sin(T / 20 + i * 2) * 2); R(c, px + a, yy + 7, 1, 88 - yy, '#b8b0c0'); disc(c, px + a, yy, 6, 7, '#8a7a4a'); disc(c, px + a, yy, 5, 6, k); });
    const w = Font.width('FELIZ ' + ano) + 10; R(c, 120 - (w >> 1) - 1, 3, w + 2, 13, '#8a6a20'); R(c, 120 - (w >> 1), 4, w, 11, '#fffaf0'); Font.draw(c, 'FELIZ ' + ano, 125 - (w >> 1), 6, '#8a6a20');
    for (let i = 0; i < 22; i++) { const b = (i * 37 + T * .5) % 100; R(c, (i * 61) % 238, b, 2, 2, ['#f8d048', '#ffffff', '#c8d0e0'][i % 3]); }
  }
  if (id === 'natal') {
    for (let i = 0; i < 30; i++) { const x = i * 8, y = 2 + Math.round(Math.sin(i / 29 * Math.PI * 4) ** 2 * 6); disc(c, x + 4, y, 5, 2, '#2f8a4a'); if (i % 3 === 1) disc(c, x + 4, y + 3, 2, 2, ['#e83a4a', '#f8d048', '#e8f0f8', '#4ad8ff'][((i / 3 | 0) + (T >> 4)) % 4]);   /* o pisca-pisca de casa */ }
    const px = mode === 'place' ? 164 : 92, k = mode === 'place' ? 1.5 : 1; drawPinheiro(c, px, 92, k); presenteBox(c, px - 20, 98, '#e84a5a', '#ffe04a'); presenteBox(c, px + 8, 99, '#4a8ae0', '#ffffff', 9);
  }
  if (id === 'junina') { bandeirinhas(c, 3); [[88, 30], [178, 18]].forEach(([x, y], i) => { const yy = y + Math.round(Math.sin(T / 24 + i) * 2); for (let j = 0; j < 7; j++) R(c, x - j, yy + j, j * 2 + 1, 1, '#f8c830'); for (let j = 0; j < 7; j++) R(c, x - 6 + j, yy + 7 + j, 13 - j * 2, 1, '#e84a5a'); R(c, x - 1, yy + 13, 3, 3, '#ffb040'); }); R(c, 74, 90, 18, 9, '#d8a058'); R(c, 74, 90, 18, 2, '#f0c888'); for (let i = 0; i < 6; i++) disc(c, 76 + i * 3, 89, 2, 2, '#fffaf0'); }
  if (id === 'pascoa') { R(c, 72, 92, 26, 9, '#c89050'); R(c, 72, 92, 26, 2, '#e8b878'); ovo(c, 78, 89, '#f48ab4', '#fff'); ovo(c, 86, 88, '#7ac0f0', '#f8e05a'); ovo(c, 93, 89, '#b48ae4', '#fff'); for (let i = 0; i < 9; i++) { ovo(c, 12 + i * 27, 9 + (i % 2) * 3, ['#f8b0c8', '#a8d8f8', '#f8e08a'][i % 3], '#fff'); R(c, 12 + i * 27, 0, 1, 5 + (i % 2) * 3, '#c8b8a8'); } }
  if (id === 'carnaval') {   // varal com o nome, serpentinas nas pontas e confete no chão
    if (!(mode === 'home' && EX >= 70)) varalCarnaval(c);   // em tela alta ele é desenhado depois, mais perto do quadro
    for (let i = 0; i < 26; i++) R(c, (i * 47) % 238, 94 + (i * 31) % 16, 2, 2, ['#f0508a', '#f8a820', '#3ab070', '#3a8ae0', '#a05ad8'][i % 5]);
  }
  if (id === 'niver' || id === 'criancas') { bandeirinhas(c, 3); [[84, 44, '#f06a8a'], [92, 38, '#5ab0f0'], [100, 45, '#f8c840']].forEach(([x, y, k], i) => { const yy = y + Math.round(Math.sin(T / 20 + i * 2) * 2); R(c, x, yy + 7, 1, 38, '#b8b0c0'); disc(c, x, yy, 6, 8, k); R(c, x - 3, yy - 4, 2, 3, 'rgba(255,255,255,.6)'); }); }
  if (['maes', 'pais', 'avos', 'advogada', 'psicologo'].includes(id)) for (let i = 0; i < 12; i++) c.drawImage(ICON.heart, 6 + i * 20, 3 + (i % 2) * 4 + Math.round(Math.sin(T / 20 + i)));
}

// ---------- as festas ----------
const SALA = () => [actor('mamaleca', 40), actor('papaleco', 92)];
async function escolherPresente(ops, who) { const i = await choose(ops.map(x => x[0]), { cols: 1, cancel: false, prompt: 'O que a Lilívia vai dar?' }); sfx('heart'); burst('heart', 8, 110, 60); await say(ops[i][1], { who }); }
async function abrirPresentes(tema) {
  const cor = [['#e84a5a', '#ffe04a'], ['#4a8ae0', '#ffffff'], ['#3aa860', '#f8d040']], dentro = [['um abraço de urso', 'heart'], ['uma chuva de estrelas', 'star'], ['uma musiquinha', 'note']].sort(() => Math.random() - .5), aberto = [0, 0, 0]; let sel = 0;
  await rodada(c => {
    R(c, 0, 0, W, 112, '#7a2a3a'); R(c, 0, 92, W, 20, '#a86a40'); drawPinheiro(c, 120, 92, 1.7); [44, 120, 196].forEach((x, i) => { const m = aberto[i] ? 0 : Math.round(Math.sin(T / 5 + i * 2)); if (aberto[i]) { R(c, x - 15, 84, 30, 20, cor[i][0]); big(c, dentro[i][1], x - 12, 54, 3); } else presenteBox(c, x - 14 + m, 104, cor[i][0], cor[i][1], 28); if (i === sel && !aberto[i]) R(c, x - 8, 108, 16, 2, '#ffffff'); }); faixa(c, 'Toque nos presentes para abrir!', ' ');
  }, async () => { while (aberto.includes(0)) { const e = await entrada(); if (e.k === 'left') { sel = Math.max(0, sel - 1); continue; } if (e.k === 'right') { sel = Math.min(2, sel + 1); continue; } if (e.k === 'b') return; if (e.x !== undefined) sel = e.x < 82 ? 0 : e.x < 158 ? 1 : 2; if (aberto[sel]) { sel = aberto.indexOf(0); continue; } aberto[sel] = 1; sfx('good'); burst(dentro[sel][1], 8, 44 + sel * 76, 70); await wait(500); } await wait(900); });
}
async function fogos() {
  const fs = []; let n = 0; const solta = (x, y) => { n++; fs.push({ x, y, t: T, k: ['#ff6a7a', '#ffe04a', '#6ad8ff', '#a8ff8a', '#e09aff'][n % 5] }); tone(200 + Math.random() * 500, .25, 'triangle', .05); tone(90, .2, 'square', .03, .05); };
  await partida(16, (c, k) => {
    R(c, 0, 0, W, 112, '#12123a'); for (let i = 0; i < 30; i++) R(c, (i * 59) % W, (i * 31) % 80, 1, 1, '#c8d0ff'); if (T % 70 === 0) fs.push({ x: 20 + (T * 7) % 200, y: 20 + (T * 3) % 40, t: T, k: '#ffb0d0' });
    for (let i = fs.length - 1; i >= 0; i--) { const f = fs[i], a = T - f.t; if (a > 55) { fs.splice(i, 1); continue; } for (let j = 0; j < 16; j++) { const g = j * Math.PI / 8, r = Math.min(26, a * 1.1) * (j % 2 ? 1 : .62); if (a < 40 || j % 3 === T % 3) R(c, f.x + Math.cos(g) * r, f.y + Math.sin(g) * r + a * a / 260, 2, 2, j % 4 ? f.k : '#ffffff'); } }
    [['#2a2a5a', 0, 26], ['#24244e', 40, 36], ['#2a2a5a', 84, 20], ['#24244e', 176, 32], ['#2a2a5a', 210, 22]].forEach(([k2, x, h]) => { R(c, x, 112 - h, 34, h, k2); for (let j = 0; j < 3; j++) R(c, x + 6 + j * 9, 116 - h, 3, 4, '#ffe08a'); }); lili(c, 140, 110, 1.2, { pose: 'up' }); R(c, 0, 0, W, 1, '#12123a'); faixa(c, 'Toque no céu para soltar os fogos!'); barraTempo(c, k);
  }, e => { if (e.x !== undefined) solta(e.x, Math.min(e.y, 80)); else solta(20 + Math.random() * 200, 14 + Math.random() * 50); }); return n;
}
async function cacaOvos() {
  const pos = [[22, 98], [66, 60], [104, 100], [150, 74], [188, 101], [222, 58]].map((p, i) => ({ x: p[0], y: p[1], ok: 0, k: ['#f48ab4', '#7ac0f0', '#f8d040', '#b48ae4', '#7ad08a', '#f8a05a'][i] })); let n = 0, sel = 0;
  await rodada(c => {
    R(c, 0, 0, W, 112, '#c4e8fa'); disc(c, 40, 74, 70, 22, '#a4dc8a'); disc(c, 190, 74, 80, 26, '#94d07c'); R(c, 0, 72, W, 40, '#84c86c'); [[66, 66], [222, 64], [150, 80]].forEach(([x, y]) => { disc(c, x, y, 17, 11, '#3f9c5c'); disc(c, x - 4, y - 3, 9, 6, '#5ab872'); }); lili(c, 122, 92, 1);
    pos.forEach((o, i) => { if (o.ok) return; ovo(c, o.x + (T % 120 < 12 && i === (T / 120 | 0) % 6 ? Math.sin(T) * 2 : 0), o.y, o.k, '#fff'); if (i === sel) R(c, o.x - 5, o.y + 7, 11, 1, '#ffffff'); }); [[22, 100], [104, 102], [188, 103]].forEach(([x, y]) => { for (let i = 0; i < 8; i++) R(c, x - 9 + i * 2.4, y - (i * 5) % 6, 2, 9, i % 2 ? '#4aa05a' : '#62bc6c'); });
    for (let i = 0; i < 6; i++) if (i < n) ovo(c, 12 + i * 13, 10, pos[i].k, '#fff'); faixa(c, 'Ache os ovinhos escondidos: ' + n + '/6');
  }, async () => { while (n < 6) { const e = await entrada(); if (e.k === 'b') return; if (e.k === 'left' || e.k === 'right') { const d = e.k === 'left' ? 5 : 1; do sel = (sel + d) % 6; while (pos[sel].ok); continue; } if (e.x !== undefined) { const i = pos.findIndex(o => !o.ok && Math.hypot(o.x - e.x, o.y - e.y) < 15); if (i < 0) { sfx('step'); continue; } sel = i; } else if (e.k !== 'a') continue; pos[sel].ok = 1; n++; sfx('good'); burst('star', 4, pos[sel].x, pos[sel].y - 8); if (n < 6) while (pos[sel].ok) sel = (sel + 1) % 6; } await wait(500); });
}
async function quadrilha() {
  const G = [['Olha a chuva!', 'Já passou!', 'Vou tomar banho!'], ['Olha a cobra!', 'É mentira!', 'Dá um beijo nela!'], ['A ponte quebrou!', 'Já consertaram!', 'Vamos nadando!'], ['Caminho da roça!', 'Todo mundo em fila!', 'Eu vou de avião!'], ['Balancê!', 'Dançar juntinho!', 'Balançar a rede!']]; let ok = 0;
  for (const g of G.sort(() => Math.random() - .5).slice(0, 4)) {
    place.hop = true; await say(g[0], { who: 'PAPALECO' }); const o = Math.random() < .5 ? [1, 2] : [2, 1], i = await choose(o.map(k => g[k]), { cols: 1, cancel: false, prompt: g[0] });
    if (o[i] === 1) { ok++; sfx('good'); burst('star', 6, 130, 60); await playMelody([523, 659, 784, 659], .14); } else { sfx('miss'); await say('"' + g[2] + '" Todo mundo caiu na risada e a dança continuou.'); }
  } place.hop = false; return ok;
}
const FESTAS = {
  natal: { bg: 'casa', gente: () => [actor('voinha', 22), actor('wandinho', 58), actor('mamaleca', 96), actor('papaleco', 134)], lx: 200, itens: ['gorro', 'natal'], async f() {
    await say(hojeDela().getDate() < 24 ? 'A família adiantou a festa de Natal! A Voinha trouxe a rabanada, e o Voinho já "provou" três.' : 'Noite de Natal! A Voinha trouxe a rabanada, e o Voinho já "provou" três.', { who: 'VOINHA EDNA' }); await say('Psiu! Ouvi um barulhinho perto da árvore. Tem três presentes com o nome da Lilívia!', { who: 'PAPALECO' }); await abrirPresentes(); await playMelody([330, 330, 330, 0, 330, 330, 330, 0, 330, 392, 262, 294, 330], .2); await say('O melhor presente deste Natal tem laço na cabeça e se chama Lilívia.', { who: 'MAMALECA' }); } },
  anonovo: { bg: 'casa', gente: SALA, lx: 180, itens: ['cartola'], async f() {
    const h = hojeDela(), ano = h.getFullYear() + (h.getMonth() === 11 ? 1 : 0);   // a semana do Ano-Novo pode começar em dezembro
    await say('Vamos comemorar a chegada de ' + ano + ', com contagem e tudo?', { who: 'PAPALECO' }); let n = 10; overlay = c => { const t = n ? String(n) : 'FELIZ ' + ano + '!'; c.save(); const k = n ? 6 : 2; c.scale(k, k); Font.draw(c, t, Math.round((W / k - Font.width(t)) / 2), Math.round(30 / k), '#ffffff', '#a04a7a'); c.restore(); };
    try { for (; n > 0; n--) { tone(n < 4 ? 784 : 523, .12, 'triangle', .07); await wait(620); } sfx('grow'); burst('star', 14, 120, 50); await wait(1200); } finally { overlay = null; } await fogos(); await say('Que ' + ano + ' seja cheinho de risada, saúde e colo. Feliz ano novo, Lilívia!', { who: 'MAMALECA' }); } },
  carnaval: { bg: 'casa', gente: () => [actor('thamirez', 30), actor('bruno', 76), actor('mamaleca', 122)], lx: 184, itens: ['penas'], async f() { await say('O bloquinho da Lilívia vai sair! Confete na mão e pé no ritmo!', { who: 'TIO BRUNO' }); await jogoRitmo(); place.hop = true; await playMelody([523, 659, 523, 784, 659, 523, 659, 784], .16); place.hop = false; await say('O bloco deu a volta na sala inteira. Tem confete até na geladeira!', { who: 'TITIA THAMIREZ' }); } },
  pascoa: { bg: 'casa', gente: SALA, lx: 180, itens: ['coelho'], async f() { await say('Tem pegadas de coelho no quintal! Quem será que passou por aqui?', { who: 'MAMALECA' }); await cacaOvos(); await say(ageM() < 24 ? 'Os ovinhos são de brinquedo: chocolate, só depois dos 2 aninhos.' : 'Um ovinho agora, o resto depois do almoço. O Papaleco também, viu?', { who: 'MAMALECA' }); } },
  junina: { bg: 'casa', gente: () => [actor('bisavo', 24), actor('voinha', 60), actor('papaleco', 100), actor('mamaleca', 138)], lx: 194, itens: ['palha', 'caipira'], async f() { await say('Arraiá da Lilívia! Tem milho, canjica e bandeirinha até no banheiro, sô!', { who: 'BISA' }); const n = await quadrilha(); await say(n >= 3 ? 'Eita quadrilha animada! A Lilívia dançou melhor que o Papaleco.' : 'Ninguém acertou o passo, e foi a melhor quadrilha do mundo!', { who: 'VOINHA EDNA' }); } },
  maes: { bg: 'casa', gente: SALA, lx: 180, async f() { await say('Shhh! A Mamaleca ainda não sabe. Vamos preparar a surpresa?', { who: 'PAPALECO' }); await escolherPresente([['Uma flor do quintal', 'Uma flor! Vou guardar no meu livro mais bonito.'], ['Um desenho', 'Sou eu nesse desenho? Que cabelo maravilhoso você me deu!'], ['Um abraço demorado', 'Esse abraço vale mais que qualquer presente do mundo.']], 'MAMALECA'); await say('Ser sua mamãe é a melhor causa que eu já defendi.', { who: 'MAMALECA' }); } },
  pais: { bg: 'casa', gente: SALA, lx: 180, async f() { await say('O Papaleco está fingindo que dorme. Vamos acordar ele com surpresa?', { who: 'MAMALECA' }); await escolherPresente([['Um desenho dos dois', 'Olha a minha barba! Ficou melhor que a de verdade.'], ['Um café de mentirinha', 'Hummm! O melhor café invisível que eu já tomei.'], ['Um abraço demorado', 'Pode apertar mais. O Papaleco aguenta!']], 'PAPALECO'); await say('De todos os nomes que eu tenho, o que eu mais gosto é Papaleco.', { who: 'PAPALECO' }); } },
  avos: { bg: 'casa', gente: () => [actor('voinha', 22), actor('wandinho', 58), actor('vovo_sil', 98), actor('vovo_ivo', 136)], lx: 194, async f() { await say('Os quatro avós na mesma sala! Quem ganha o primeiro abraço?', { who: 'MAMALECA' }); await escolherPresente([['Abraço em grupo', 'Cabe todo mundo! Aperta que o amor é grande.'], ['Quatro beijinhos', 'Um para cada um, para ninguém ficar com ciúme!'], ['Uma foto juntos', 'Sorriam! Essa vai para a parede da sala.']], 'VOVÓ SIL'); } },
  advogada: { bg: 'casa', gente: SALA, lx: 180, async f() { await say('Silêncio no tribunal da sala! A juíza Lilívia vai dar a sentença.', { who: 'PAPALECO' }); await escolherPresente([['Condenada a cosquinha', 'Eu recorro! Ha, ha, ha, eu recorro!'], ['Condenada a cafuné', 'Aceito a sentença sem recurso nenhum.'], ['Condenada a sobremesa', 'A justiça foi feita. E com cobertura!']], 'MAMALECA'); } },
  psicologo: { bg: 'consultorio', gente: () => [actor('papaleco', 60)], lx: 170, async f() { await say('Hoje quem atende é a doutora Lilívia. Pode se deitar, Papaleco.', { who: 'LILÍVIA' }); await escolherPresente([['E como se sente?', 'Sinto que sou o pai mais sortudo do mundo, doutora.'], ['Quer um abraço?', 'Era exatamente isso que eu precisava. A senhora é ótima!'], ['Hora do soninho', 'Zzz... Melhor sessão da minha vida.']], 'PAPALECO'); } },
  criancas: { bg: 'casa', gente: () => [par('perola', 34), par('livia', 72), par('benicio', 110)], lx: 180, async f() { await say('Hoje a bagunça está liberada! A sala virou piscina de bolinhas!', { who: 'PAPALECO' }); await jogoBolinhas(); await say('Dia das Crianças devia ser todo dia. Aqui em casa, quase é!', { who: 'MAMALECA' }); } }
};
async function festaDeNiver(p) {
  const a = [PEER_MODEL[p] ? par(p, 90) : actor(p, 90), p === 'mamaleca' ? null : actor('mamaleca', 34), p === 'papaleco' ? null : actor('papaleco', 138)].filter(Boolean), n = nomeDe(p);
  await cena('casa', a, 192, async () => {
    place.decor = 'niver'; sfx('grow'); await say('Surpresa! Hoje é aniversário: ' + n + '! A Lilívia faz questão de enfeitar o bolo.', { who: p === 'mamaleca' ? 'PAPALECO' : 'MAMALECA' });
    await enfeitarBolo('TITIA THAMIREZ'); place.hop = true; await playMelody(PARABENS, .26); place.hop = false; burst('heart', 10, 110, 60); burst('star', 8, 150, 60);
    await say(['laika', 'lessi', 'luna'].includes(PEOPLE[p].custom) ? 'Au, au! (Isso quer dizer: "obrigada, Lilívia!")' : 'O melhor presente é ter você na minha festa, Lilívia!', { who: PEOPLE[p].nm });
  });
}
async function fazerFesta(x, valendo) {
  const p = x.id.startsWith('niver:') ? x.id.slice(6) : null, F = FESTAS[x.id];
  if (x.id === 'anonovo') S.min = Math.max(S.min, 1430);   // a virada é perto da meia-noite
  try {
    if (p) await festaDeNiver(p); else await cena(F.bg, F.gente(), F.lx, async () => { place.decor = x.id; sfx('good'); await F.f(); });
  } finally { place.decor = null; }
  add({ diversao: 40, carinho: 40 });
  if (valendo && !S.festas[x.chave]) {
    S.festas[x.chave] = 1; S.stars += 8; const g = ((F && F.itens) || []).filter(i => darItem(i)); grant('festa'); grant('f_' + (p ? 'niver' : x.id)); save(); sfx('grow'); burst('star', 10, 150, 60);
    await say(x.viva + ' A Lilívia ganhou 8 estrelinhas' + (g.length ? ' e um presente: ' + g.map(i => itemDe(i).nome.toLowerCase()).join(' e ') + '!' : '!')); if (g.length) await say('Já está vestida! Para trocar: CUIDAR > Visual > Guarda-roupa.');
  }
}
let _convidou = '';
async function convidarFesta() {
  if (QS.has('meses') && !QS.has('data')) return;
  const mes = diaReal(hojeDela()); if (_convidou === mes) return; _convidou = mes;
  for (let l; (l = festasDeHoje().filter(x => !S.festas[x.chave])).length;) {
    sfx('grow'); if (l.length === 1) await say(l[0].oi);
    const i = await choose(l.length === 1 ? ['Fazer a festa!', 'Mais tarde'] : l.map(x => x.nome).concat('Mais tarde'), { cols: 1, rows: Math.min(5, Math.max(3, l.length + 1)), prompt: l.length === 1 ? 'Vamos comemorar?' : 'Semana de festas! Qual primeiro?' });
    if (i < 0 || i >= l.length) { await say('Quando quiser: MAIS > Datas especiais.'); return; } await fazerFesta(l[i], true);
  }
}
const dataCurta = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
const hojeCurto = () => { const d = hojeDela(); return dataCurta(d) + '/' + String(d.getFullYear()).slice(2); };
const hojePorExtenso = () => { const d = hojeDela(); return (d.getDate() === 1 ? '1º' : d.getDate()) + ' de ' + MESES[d.getMonth()].toLowerCase() + ' de ' + d.getFullYear(); };
// o que se diz em casa, conforme o dia do jogo (0 e 6 são o fim de semana)
const FALA_SEMANA = ['Dia de família e almoço demorado!', 'Semana nova, risada nova!', 'Hoje tem gostinho de aventura.', 'Que tal fazer uma visita?', 'Dia bom para ouvir uma música.', 'O fim de semana vem aí!', 'Fim de semana: dia de passear bastante!'];
// de manhã, em cada dia do jogo: conta que semana é no calendário dela
async function diaNovo() {
  if (QS.has('meses') && !QS.has('data')) return; if (S.diaVisto === diaReal(hojeDela())) return;
  S.diaVisto = diaReal(hojeDela()); save(); await say('Começa a semana de ' + hojePorExtenso() + '.', { who: 'PAPALECO' });
}
const faltam = n => n === 1 ? 'falta 1 noite de sono' : 'faltam ' + n + ' noites de sono';
async function datasMenu() {
  for (let s = 0; ;) {
    const l = calHoje(), pr = programasDeAgora(), op = pr.map(p => (programaFeito(p) ? '(feito) ' : '> ') + p.nome).concat(l.map(x => (x.hoje ? '★ ' : MESES[x.quando.getMonth()].slice(0, 3) + ': ') + x.nome.replace('Aniversário: ', 'Aniv. ') + (x.hoje && S.festas[x.chave] ? ' (feita)' : '')));
    s = await choose(['Cadastrar aniversário'].concat(op, 'Voltar'), { cols: 1, rows: 5, start: s, prompt: 'Hoje: ' + hojeCurto() }); if (s < 0 || s > pr.length + l.length) return;
    if (s === 0) { await cadastrarNiver(); continue; } if (s <= pr.length) { await fazerPrograma(pr[s - 1]); return; } const x = l[s - 1 - pr.length];
    if (x.hoje) { await fazerFesta(x, true); return; }
    if (/^niver/.test(x.id)) { const r = await choose(['Mudar ou apagar', 'Voltar'], { cols: 1, prompt: faltam(x.falta).replace(/^f/, 'F') }); if (r === 0) await cadastrarNiver(x.id.slice(6)); continue; }
    if (Object.keys(S.festas).some(k => k.startsWith(x.id))) { const r = await choose(['Reviver a festa', 'Voltar'], { cols: 1, prompt: faltam(x.falta).replace(/^f/, 'F') }); if (r === 0) { await fazerFesta(x, false); return; } }
    else await say(x.nome + ': ' + faltam(x.falta) + '. A festa abre sozinha no dia, com presente.');
  }
}
async function cadastrarNiver(p) {
  if (!p) { await say('As datas ficam só neste celular. No dia, tem festa surpresa com bolo!'); const ids = ['papaleco', 'mamaleca'].concat(Object.keys(PEOPLE).filter(i => !['papaleco', 'mamaleca', 'biso', 'magal'].includes(i)).sort((a, b) => nomeDe(a).localeCompare(nomeDe(b)))), i = await choose(ids.map(k => nomeDe(k) + (S.niver[k] ? ' ' + String(S.niver[k][1]).padStart(2, '0') + '/' + String(S.niver[k][0]).padStart(2, '0') : '')).concat('Voltar'), { cols: 1, rows: 6, prompt: 'De quem?' }); if (i < 0 || !ids[i]) return; p = ids[i]; }
  const m = await choose(MESES.concat(S.niver[p] ? ['Apagar'] : [], 'Voltar'), { cols: 2, rows: 6, start: S.niver[p] ? S.niver[p][0] - 1 : 0, prompt: 'Mês' }); if (m < 0 || (m >= 12 && !(m === 12 && S.niver[p]))) return;
  if (m === 12) { delete S.niver[p]; save(); await say('Data apagada.'); return; }
  const n = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m], d = await choose(Array.from({ length: n }, (_, i) => String(i + 1)), { cols: 6, rows: 6, start: S.niver[p] && S.niver[p][0] === m + 1 ? S.niver[p][1] - 1 : 0, prompt: 'Dia' }); if (d < 0) return;
  S.niver[p] = [m + 1, d + 1]; save(); sfx('good'); await say('Anotado! ' + nomeDe(p) + ': ' + (d + 1) + ' de ' + MESES[m].toLowerCase() + '.');
}
