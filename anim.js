'use strict';
// ===== Animações: a Lilívia faz a ação junto com a pessoa, e a pessoa reage =====
function tipoAnim(rotulo, tipo, flags = '') {
  const r = rotulo.toLowerCase();
  if (/álbum|ver fotos/.test(r)) return 'album';
  if (/bolo/.test(r)) return 'bolo';
  if (/usar o chapéu/.test(r)) return 'chapeu';
  if (/regar|horta/.test(r)) return 'regar';
  const regras = [
    ['alto', /voa|alto|força/], ['cavalinho', /cavalinho/], ['aviao', /aviãozinho|aviao/], ['ombro', /gigante|gol/],
    ['esconde', /cadê|esconde/], ['careta', /careta|nariz|piada|provador|óculos|barba|imitar|assobi|varinha|chapéu seletor|fazer vozes/],
    ['cosquinha', /cosquinha/], ['danca', /dançar|estátua|penas|vai são/], ['bolhas', /bolha|chafariz|pés na água/],
    ['bola', /bola|bolinha|uva|queda de|chutar/], ['correr', /pega|correr|pique|escorrega|gira|moto|patins|balanço|carrinho|quintal/],
    ['abraco', /abraço|beijinho|mão|toca aqui|coração/], ['colo', /colo|cafuné|ninar|penteado|laço|maquiagem|usar o|chapéu|medir/]
  ];
  if (tipo === 'F') return 'comer';
  const achou = regras.find(([, re]) => re.test(r));
  if (achou) return achou[0];
  return flags.includes('m') || /cant|chocalho|batuc|buzin|palma/.test(r) ? 'musica' : 'perto';
}
function atorDe(who) {
  const i = place.actors.findIndex(a => (a.nm || '').toUpperCase() === who);
  if (i >= 0) return i;
  const j = place.actors.findIndex(a => !a.peer); return j >= 0 ? j : 0;
}
function comecarAnim(tipo, who) {
  if (!place.actors.length) return;
  const i = atorDe(who), a = place.actors[i], st = curStage();
  // quem é criança não carrega no colo; e menina grande não é jogada pra cima
  if (['alto', 'colo', 'ombro', 'aviao', 'cavalinho'].includes(tipo)) {
    if (a.peer || a.kid) tipo = 'abraco';
    else if (st >= 5) tipo = tipo === 'colo' ? 'abraco' : 'danca';
  }
  place.anim = { tipo, i, t0: T };
}
const lado = x => x > 150 ? -1 : 1;   // de que lado da pessoa a Lilívia fica
const alturaLili = st => [30, 32, 38, 40, 42, 44, 44, 44][st] * PSC[st];

// como a pessoa fica durante a animação
function animAtor(a, i) {
  const an = place.anim;
  if (!an || an.i !== i) return null;
  const t = T - an.t0, s = Math.sin(t / 14), o = { x: a.x, y: 0, look: {} };
  if (an.tipo === 'alto') { const noAlto = Math.abs(s) > 0.45; o.look = { arms: noAlto ? 'up' : 'hold', face: noAlto ? 'uau' : 'feliz' }; o.y = noAlto ? 0 : 2; }
  if (an.tipo === 'cavalinho') { o.x = 120 + Math.sin(t / 55) * 58; o.horse = Math.cos(t / 55) >= 0 ? 1 : -1; o.y = -Math.abs(Math.sin(t / 7)) * 5; }
  if (an.tipo === 'aviao') { o.x = 120 + Math.sin(t / 50) * 66; o.look = { arms: 'up', face: 'feliz' }; o.y = (t >> 3) & 1 ? -1 : 0; }
  if (an.tipo === 'ombro') { o.look = { arms: 'up', face: 'feliz' }; o.y = -Math.abs(s) * 3; }
  if (an.tipo === 'colo') { o.x = a.x + Math.sin(t / 26) * 4; o.look = { arms: 'hold', face: 'feliz' }; }
  if (an.tipo === 'careta') { const f = (t >> 5) % 3; o.look = { face: f === 2 ? 'uau' : 'careta', arms: f === 0 ? 'up' : null }; o.y = f === 1 ? -((t >> 2) & 1) * 2 : 0; }
  if (an.tipo === 'esconde') { const esc = (t % 120) < 55; o.look = esc ? { arms: 'face' } : { face: 'uau', arms: 'up' }; }
  if (an.tipo === 'cosquinha') o.look = { arms: 'hold', face: 'feliz' };
  if (an.tipo === 'danca' || an.tipo === 'musica') { o.x = a.x + Math.sin(t / 16) * 7; o.y = -Math.abs(Math.sin(t / 16)) * 5; o.look = { arms: an.tipo === 'danca' && ((t >> 5) & 1) ? 'up' : null, face: 'feliz' }; }
  if (an.tipo === 'abraco') o.look = { arms: 'hold', face: 'feliz' };
  if (an.tipo === 'album') { o.look = { arms: 'hold', face: 'feliz' }; o.y = t < 30 ? Math.sin(t / 30 * Math.PI) * 5 : 0; }   // abaixa, pega o álbum e volta
  if (an.tipo === 'chapeu') o.look = { hat: null, face: 'feliz', arms: t < 25 ? 'hold' : null };   // o chapéu foi para a cabeça dela
  if (an.tipo === 'regar') o.look = { arms: 'hold', face: 'feliz' };
  if (an.tipo === 'bolo') o.look = { arms: 'hold', face: 'feliz' };
  if (an.tipo === 'correr') { o.x = 120 + Math.sin(t / 45) * 66; o.y = -Math.abs(Math.sin(t / 6)) * 5; o.look = { face: 'feliz' }; }
  return o;
}
// onde e como a Lilívia fica durante a animação
function animLili(st) {
  const an = place.anim; if (!an) return null;
  const a = place.actors[an.i]; if (!a) return null;
  const t = T - an.t0, s = Math.sin(t / 14), d = lado(a.x), h = alturaLili(st), p = animAtor(a, an.i);
  const o = { x: Math.max(18, Math.min(222, a.x + d * 30)), y: 108, rot: 0, mood: 'happy', pose: undefined };
  if (an.tipo === 'alto') { const k = Math.abs(s); o.x = a.x + d * 4; o.y = 74 - k * Math.max(8, 74 - h - 4); o.pose = k > 0.45 ? 'up' : undefined; }
  if (an.tipo === 'cavalinho') { o.x = p.x - p.horse * 2; o.y = 80 + p.y; o.pose = 'up'; }
  if (an.tipo === 'aviao') { o.x = p.x; o.y = Math.max(h + 4, 34) + Math.sin(t / 9) * 4; o.rot = (Math.cos(t / 50) >= 0 ? 1 : -1) * Math.PI / 2; o.pose = 'up'; }
  if (an.tipo === 'ombro') { o.x = a.x; o.y = Math.max(h, 34) + p.y; o.pose = 'up'; }
  if (an.tipo === 'colo') { o.x = p.x + d * 8; o.y = 78 + Math.sin(t / 26) * 1.5; }
  if (an.tipo === 'careta') { o.y = 108 - ((t >> 5) % 3 !== 0 ? Math.abs(Math.sin(t / 5)) * 6 : 0); }
  if (an.tipo === 'esconde') { if ((t % 120) >= 55) { o.y = 108 - Math.abs(Math.sin(t / 5)) * 8; o.pose = 'up'; } }
  if (an.tipo === 'cosquinha') { o.x = a.x + d * 22 + ((t >> 1) & 1 ? 2 : -2); o.rot = Math.sin(t / 3) * 0.16; }
  if (an.tipo === 'danca' || an.tipo === 'musica') { o.x = o.x - Math.sin(t / 16) * 7; o.y = 108 - Math.abs(Math.cos(t / 16)) * 7; o.rot = Math.sin(t / 16) * 0.14; o.pose = (t >> 5) & 1 ? 'up' : undefined; }
  if (an.tipo === 'abraco') { o.x = a.x + d * (14 + Math.max(0, 20 - t)); o.rot = -d * 0.12 * (1 + Math.sin(t / 12)) / 2; }
  if (an.tipo === 'correr') { const dir = Math.cos(t / 45) >= 0 ? 1 : -1; o.x = Math.max(14, Math.min(226, p.x + dir * 30)); o.y = 108 - Math.abs(Math.cos(t / 6)) * 6; }
  if (an.tipo === 'comer') { o.y = 108 - ((t >> 3) & 1) * 2; o.eating = true; }
  if (an.tipo === 'regar') o.x = a.x + d * 58;
  if (an.tipo === 'album') { const k = Math.min(1, Math.max(0, (t - 20) / 30)); o.x = a.x + d * (30 - 22 * k); o.y = 108 - 26 * k; }   // sobe para o colo
  if (an.tipo === 'bolo') { const cheira = (t % 70) < 45; o.x = a.x + d * (cheira ? 40 : 45); o.rot = cheira ? -d * 0.16 : 0; o.y = 108 - (cheira ? Math.abs(Math.sin(t / 6)) * 2 : 0); }
  return o;
}
// objetos e efeitos por cima
function drawAnimFx(c, st) {
  const an = place.anim; if (!an) return;
  const a = place.actors[an.i], l = animLili(st); if (!a || !l) return;
  const t = T - an.t0, h = alturaLili(st);
  const riso = (x, y) => { if ((t >> 4) & 1) Font.draw(c, 'HA HA!', Math.round(Math.max(2, Math.min(200, x - 16))), Math.round(Math.max(2, y)), '#ffffff', '#383848'); };
  if (an.tipo === 'careta' || an.tipo === 'cosquinha' || an.tipo === 'cavalinho') riso(l.x, l.y - h - 12);
  if (an.tipo === 'alto' && Math.abs(Math.sin(t / 14)) > 0.8) Font.draw(c, 'UPA!', Math.round(Math.min(208, l.x + 14)), 12, '#ffffff', '#383848');
  if (an.tipo === 'esconde') Font.draw(c, (t % 120) < 55 ? 'Cadê?' : 'ACHOU!', Math.round(Math.max(2, Math.min(196, a.x - 16))), 8, '#ffffff', '#383848');
  if (an.tipo === 'bola') { const k = (Math.sin(t / 16) + 1) / 2; big(c, 'ball', a.x + (l.x - a.x) * k - 8, 86 - Math.sin(k * Math.PI) * 44, 2); }
  if (an.tipo === 'comer' && ICON.apple) { const k = (t % 40) / 40; big(c, 'apple', a.x + (l.x - a.x) * k - 8, 70 + (96 - h * 0.5 - 70) * k, 2); }
  if (an.tipo === 'album') drawAlbum(c, a.x + lado(a.x) * 6, Math.round(t < 30 ? 108 - t * 0.6 : 90), t);
  if (an.tipo === 'bolo') {
    const d = lado(a.x), bx = a.x + d * 24; drawBolo(c, bx, 108);
    if ((t % 70) < 45) { for (let i = 0; i < 3; i++) { const p = ((t + i * 9) % 30) / 30; R(c, Math.round(bx + d * p * 12) + (i - 1) * 3, Math.round(86 - p * 8 - i * 3 + Math.sin(t / 5 + i) * 2), 2, 2, '#ffffff'); } Font.draw(c, 'Hummm!', Math.round(Math.max(2, Math.min(196, l.x - 18))), Math.round(Math.max(2, l.y - h - 14)), '#ffffff', '#383848'); }
  }
  if (an.tipo === 'chapeu') {
    const k = Math.min(1, t / 25), s = PSC[st], cor = a.hat || '#2a3060';
    const hx = Math.round(a.x + (l.x - a.x) * k), hy = Math.round(40 + (l.y - h + (st < 2 ? 17 : 15) * s - 40) * k - Math.sin(k * Math.PI) * 18);
    const w = Math.round(30 * s);   // grandão: cobre até os olhos
    R(c, hx - w / 2 - 5, hy, w + 10, 4, cor); R(c, hx - w / 2, hy - Math.round(15 * s), w, Math.round(15 * s), cor); R(c, hx - w / 2 + 3, hy - Math.round(15 * s) - 3, w - 6, 3, cor); R(c, hx - w / 2, hy - 4, w, 2, '#8a94c8');
    if (t > 30) riso(l.x, hy - 34);
  }
  if (an.tipo === 'regar') {
    const d = lado(a.x), px = Math.round(a.x + d * 12), py = 80;
    R(c, px - 6, py, 12, 9, '#4a9ad8'); R(c, px - 4, py - 4, 8, 2, '#2a6aa8'); R(c, px + d * 6 - (d < 0 ? 6 : 0), py + 1, 6, 3, '#4a9ad8');
    for (let i = 0; i < 6; i++) { const p = ((t + i * 6) % 30) / 30; R(c, Math.round(px + d * (13 + p * 12)), Math.round(py + 3 + p * p * 30), 2, 3, '#8ad0ff'); }
    const fx = Math.round(px + d * 26); R(c, fx, 96, 1, 12, '#2a7a38'); disc(c, fx, 95, 3 + Math.min(2, t / 60), 3 + Math.min(2, t / 60), '#f06a8a'); R(c, fx - 1, 94, 2, 2, '#fff8e0');
  }
  if (an.tipo === 'bolhas') for (let i = 0; i < 9; i++) { const yy = 96 - ((t * 0.7 + i * 17) % 76), xx = (a.x + l.x) / 2 - 40 + i * 10 + Math.sin(t / 12 + i) * 4; c.drawImage(ICON.bubble, Math.round(xx), Math.round(yy)); }
  if (an.tipo === 'musica' || an.tipo === 'danca') for (let i = 0; i < 4; i++) { const yy = 60 - ((t * 0.6 + i * 15) % 56); c.drawImage(ICON.note, Math.round((a.x + l.x) / 2 - 30 + i * 18), Math.round(yy)); }
  if ((an.tipo === 'colo' || an.tipo === 'abraco' || an.tipo === 'ombro') && t % 22 === 0) burst('heart', 1, l.x, Math.max(14, l.y - h));
}
// mesinha com bolo
function drawBolo(c, x, y) {
  R(c, x - 14, y - 14, 28, 3, '#b07848'); R(c, x - 11, y - 11, 3, 11, '#8a5a34'); R(c, x + 8, y - 11, 3, 11, '#8a5a34');
  R(c, x - 11, y - 16, 22, 2, '#e8e8f0');
  R(c, x - 9, y - 26, 18, 10, '#c8884a'); R(c, x - 9, y - 22, 18, 2, '#fff0d0');
  R(c, x - 9, y - 28, 18, 3, '#f088b0'); [-7, -2, 4].forEach(i => R(c, x + i, y - 25, 3, 3, '#f088b0'));
  R(c, x - 2, y - 32, 4, 4, '#d8304a'); R(c, x, y - 34, 1, 2, '#3a7a3a');
}
// álbum de fotos aberto, com a página virando
function drawAlbum(c, x, y, t) {
  x = Math.round(x);
  R(c, x - 17, y - 11, 34, 21, '#8a3a4a'); R(c, x - 15, y - 10, 14, 18, '#fff8e8'); R(c, x + 1, y - 10, 14, 18, '#fff8e8'); R(c, x - 1, y - 11, 2, 21, '#5a2030');
  const pg = Math.floor(t / 80), cores = ['#7ab8e8', '#88c878', '#f0a8c0', '#f0c860'];
  [-13, 3].forEach((dx, k) => [-8, 0].forEach((dy, j) => {
    R(c, x + dx, y + dy, 10, 7, cores[(pg + k * 2 + j) % 4]);
    R(c, x + dx + 3, y + dy + 1, 4, 3, '#f0c098'); R(c, x + dx + 3, y + dy + 1, 4, 1, '#4a2c1c'); R(c, x + dx + 2, y + dy + 4, 6, 3, '#ffffff');
  }));
  if (t > 80 && t % 80 < 8) R(c, x + 1, y - 10, Math.max(2, 14 - (t % 80) * 2), 18, '#ffffff');
}
// pessoa de quatro, virando cavalinho
function drawCavalo(c, a, dir) {
  const skin = a.skin || '#e9b894', top = a.top || '#d8708a', bottom = a.bottom || '#5a6aa8', passo = (T >> 3) & 1;
  c.save(); c.scale(dir, 1);
  R(c, -15, -10, 4, 10 - passo, bottom); R(c, -10, -10, 4, 9 + passo, bottom);
  R(c, 6, -12, 3, 12 - (1 - passo), skin); R(c, 10, -12, 3, 11 + (1 - passo) - 1, skin);
  R(c, -16, -18, 30, 9, top); R(c, -16, -12, 8, 4, bottom);
  c.save(); c.translate(14, 18); c.beginPath(); c.rect(-13, -52, 26, 25); c.clip();
  drawPerson(c, 0, 0, Object.assign({ t: 0, ph: 0 }, a, { wave: false, face: 'feliz', prop: null }));
  c.restore(); c.restore();
}
