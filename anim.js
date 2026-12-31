'use strict';
// ===== Animações: a Lilívia faz a ação junto com a pessoa, e a pessoa reage =====
function tipoAnim(rotulo, tipo, flags = '') {
  const r = rotulo.toLowerCase();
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
  if (an.tipo === 'bolhas') for (let i = 0; i < 9; i++) { const yy = 96 - ((t * 0.7 + i * 17) % 76), xx = (a.x + l.x) / 2 - 40 + i * 10 + Math.sin(t / 12 + i) * 4; c.drawImage(ICON.bubble, Math.round(xx), Math.round(yy)); }
  if (an.tipo === 'musica' || an.tipo === 'danca') for (let i = 0; i < 4; i++) { const yy = 60 - ((t * 0.6 + i * 15) % 56); c.drawImage(ICON.note, Math.round((a.x + l.x) / 2 - 30 + i * 18), Math.round(yy)); }
  if ((an.tipo === 'colo' || an.tipo === 'abraco' || an.tipo === 'ombro') && t % 22 === 0) burst('heart', 1, l.x, Math.max(14, l.y - h));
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
