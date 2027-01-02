// ===== Rosto e corpo acompanham o que se fala: biquinho faz bico, "tchau" acena, "palmas" bate palma =====
// vale para todo mundo, em qualquer fala do jogo: quem fala e a Lilívia fazem o gesto juntos
const GESTOS_FALA = [
  // [palavras da fala, gesto]
  [/biquinho|assobi/i, 'bico'], [/beij/i, 'beijo'], [/língua/i, 'lingua'], [/piscad|piscou|piscadinha/i, 'piscada'], [/careta/i, 'careta'],
  [/palma/i, 'palmas'], [/tchau|acenou|acena /i, 'tchau'], [/b[eê]n[çc]|deus te|am[eé]m|rezar|rezou|oração/i, 'bencao'],
  [/dan[çc]|rebol|rodopi|rodou/i, 'danca'], [/pulou|pulando|\bpula|voar|\bvoa\b|lá no alto|\bupa\b/i, 'pulo'], [/abra[çc]|cafuné/i, 'abraco'],
  [/boceja|soninho|dormiu|dormindo|cochil|\bzzz/i, 'sono'], [/chorou|chorando|\bchora\b|buá/i, 'choro'],
  [/gargalh|kkk|haha|risada|\brindo\b|\briu\b|\briram\b|achou!/i, 'riso'], [/\buau\b|nossa!|susto|surpresa|\bcadê\b|\boh\b/i, 'uau'], [/\bhmm+|deixa eu pensar|será que/i, 'pensa']
];
let gestoFala = null, _quemFalou = null;
const gestoDe = txt => { const g = GESTOS_FALA.find(k => k[0].test(txt)); return g ? g[1] : null; };
const gestoAtivo = () => gestoFala && ((dlg && dlg.gestoF === gestoFala) || T - gestoFala.t0 < 90) ? gestoFala : null;
const _pulo = (g, t) => g.tipo === 'pulo' ? -Math.round(Math.abs(Math.sin(t / 8)) * 7) : g.tipo === 'riso' ? -((t >> 3) & 1) * 2 : 0;
const _gingado = (g, t) => g.tipo === 'danca' ? Math.round(Math.sin(t / 9) * 4) : 0;

// o gesto começa junto com a fala
{ const _falaSemGesto = say; say = async function (text, o = {}) {
  if (o.who) _quemFalou = o.who;
  const tipo = gestoDe(String(text));
  const novo = tipo ? { tipo, who: o.who || _quemFalou, t0: T } : null;
  if (novo) gestoFala = novo; else if (o.who) gestoFala = null;
  const p = _falaSemGesto(text, o);
  if (novo) { const marcarFala = () => { if (dlg) dlg.gestoFala = novo; else setTimeout(marcarFala, 30); }; marcarFala(); }
  return p;
}; }

// ----- nos adultos e nas crianças -----
function gestoNaPessoa(c, cx, ey, torsoTop, o, skin, boca) {
  const g = o.gestoF, t = T - g.t0, escuro = '#3a1420';
  const semBoca = () => R(c, cx - 3, ey + 3, 6, 2, skin);
  const fechados = () => [cx - 5, cx + 1].forEach(x => { R(c, x, ey - 1, 4, 3, skin); R(c, x + 1, ey, 2, 1, P.eye); R(c, x, ey + 1, 1, 1, P.eye); R(c, x + 3, ey + 1, 1, 1, P.eye); });
  const maos = (x, y) => { R(c, x - 2, y, 4, 4, tom(skin, .86)); R(c, x - 2, y, 3, 3, skin); };
  if (g.tipo === 'bico' || g.tipo === 'beijo') { const d = g.tipo === 'bico' ? ((t >> 4) & 1 ? 1 : -1) : 0; semBoca(); R(c, cx - 2 + d, ey + 2, 4, 4, boca); R(c, cx - 1 + d, ey + 3, 2, 2, escuro); R(c, cx - 2 + d, ey + 2, 1, 1, skin); R(c, cx + 1 + d, ey + 2, 1, 1, skin);
    if (g.tipo === 'beijo') c.drawImage(ICON.heart, cx + 7, ey - 2 - (t / 3 % 12)); }
  else if (g.tipo === 'lingua') { semBoca(); R(c, cx - 3, ey + 3, 6, 1, boca); R(c, cx - 2, ey + 4, 4, 3, '#f07888'); R(c, cx, ey + 4, 1, 2, '#c85068'); }
  else if (g.tipo === 'piscada') { R(c, cx + 1, ey - 1, 4, 3, skin); R(c, cx + 1, ey, 4, 1, P.eye); }
  else if (g.tipo === 'careta') { const f = (t >> 4) % 2; semBoca(); R(c, cx - 3, ey + 3 + f, 5, 2, escuro); if (f) R(c, cx - 2, ey + 5, 3, 3, '#f07888'); R(c, cx - 5, ey - 1, 4, 3, skin); R(c, cx - 4, ey, 3, 1, P.eye); }
  else if (g.tipo === 'uau') { semBoca(); R(c, cx - 2, ey + 2, 4, 5, boca); R(c, cx - 1, ey + 3, 2, 3, escuro); R(c, cx - 5, ey - 4, 3, 1, P.eye); R(c, cx + 2, ey - 4, 3, 1, P.eye); }
  else if (g.tipo === 'riso') { fechados(); semBoca(); R(c, cx - 3, ey + 2, 6, 4, boca); R(c, cx - 2, ey + 2, 4, 1, '#ffffff'); R(c, cx - 2, ey + 4, 4, 2, escuro); }
  else if (g.tipo === 'sono') { fechados(); semBoca(); R(c, cx - 1, ey + 3, 2, 3, escuro); Font.draw(c, 'z', cx + 8, ey - 10 - (t / 5 % 8), '#6a5aa8'); }
  else if (g.tipo === 'choro') { semBoca(); R(c, cx - 2, ey + 3, 4, 3, escuro); const d = (t >> 2) % 6; R(c, cx - 5, ey + 2 + d, 1, 2, '#6cc4f4'); R(c, cx + 4, ey + 2 + d, 1, 2, '#6cc4f4'); }
  else if (g.tipo === 'palmas') { const a = (t >> 3) & 1 ? 1 : 4; maos(cx - a, torsoTop + 5); maos(cx + a, torsoTop + 5); if (a === 1) { R(c, cx - 6, torsoTop + 2, 2, 1, '#f8c820'); R(c, cx + 4, torsoTop + 2, 2, 1, '#f8c820'); } }
  else if (g.tipo === 'bencao') { maos(cx - 1, torsoTop + 3); maos(cx + 1, torsoTop + 3); fechados(); R(c, cx - 1, torsoTop + 1, 2, 2, skin); }
  else if (g.tipo === 'pensa') { maos(cx + 3, ey + 6); R(c, cx - 5, ey - 4, 3, 1, P.eye); Font.draw(c, '?', cx + 9, ey - 9, '#6a5aa8'); }
  else if (g.tipo === 'abraco') { maos(cx - 4, torsoTop + 5); maos(cx + 4, torsoTop + 5); c.drawImage(ICON.heart, cx + 8, ey - 4 - (t / 4 % 10)); }
}
// quem está falando ganha o gesto; tchau, dança e pulo mexem o corpo todo
{ const _pessoaSemGesto = drawPerson; drawPerson = function (c, cx, fy, o) {
  const g = gestoAtivo();
  if (!g || !o.nm || o.nm !== g.who) return _pessoaSemGesto(c, cx, fy, o);
  const t = T - g.t0, extra = { gestoF: g };
  if (g.tipo === 'tchau') Object.assign(extra, { wave: true, t: (o.t || 0) || T });
  if (g.tipo === 'danca') extra.arms = (t >> 4) & 1 ? 'up' : 'hold';
  if (g.tipo === 'pulo') extra.arms = 'up';
  return _pessoaSemGesto(c, cx + _gingado(g, t), fy + _pulo(g, t), Object.assign({}, o, extra));
}; }

// ----- na Lilívia -----
function gestoNaLili(c, cx, top, o, g) {
  const t = T - g.t0, ey = top + (o.eyeY || 9), my = ey + 5, dx = o.eyeDx || 5, ex = [cx - dx, cx + dx - 2], escuro = P.mouthIn;
  const semBoca = () => R(c, cx - 3, my - 2, 7, 5, P.skin);
  const fechados = () => ex.forEach(x => { R(c, x - 1, ey, 4, 3, P.skin); R(c, x - 1, ey + 2, 1, 1, P.eye); R(c, x, ey + 1, 2, 1, P.eye); R(c, x + 2, ey + 2, 1, 1, P.eye); });
  if (g.tipo === 'bico' || g.tipo === 'beijo') { const d = g.tipo === 'bico' ? ((t >> 4) & 1 ? 1 : -1) : 0; semBoca(); R(c, cx - 2 + d, my - 2, 5, 4, P.mouth); R(c, cx - 1 + d, my - 1, 3, 2, escuro); R(c, cx - 2 + d, my - 2, 1, 1, P.skin); R(c, cx + 2 + d, my - 2, 1, 1, P.skin);
    if (g.tipo === 'beijo') c.drawImage(ICON.heart, cx + 8, ey - (t / 3 % 12)); }
  else if (g.tipo === 'lingua' || g.tipo === 'careta') { semBoca(); R(c, cx - 2, my - 1, 5, 1, P.mouth); R(c, cx - 1, my, 3, 3, '#f07888'); if (g.tipo === 'careta') { R(c, ex[0] - 1, ey, 4, 3, P.skin); R(c, ex[0], ey + 1, 3, 1, P.eye); } }
  else if (g.tipo === 'piscada') { R(c, ex[1] - 1, ey, 4, 3, P.skin); R(c, ex[1] - 1, ey + 1, 4, 1, P.eye); }
  else if (g.tipo === 'uau') { semBoca(); R(c, cx - 2, my - 2, 4, 5, P.mouth); R(c, cx - 1, my - 1, 2, 3, escuro); }
  else if (g.tipo === 'riso' || g.tipo === 'palmas' || g.tipo === 'danca' || g.tipo === 'pulo' || g.tipo === 'abraco') { if (g.tipo === 'riso') fechados(); semBoca(); R(c, cx - 2, my - 2, 5, 1, P.mouth); R(c, cx - 2, my - 1, 5, 3, escuro); R(c, cx - 1, my + 1, 3, 1, '#e87a8a'); }
  else if (g.tipo === 'sono') { fechados(); semBoca(); R(c, cx - 1, my - 1, 2, 3, escuro); Font.draw(c, 'z', cx + 9, ey - 10 - (t / 5 % 8), '#6a5aa8'); }
  else if (g.tipo === 'choro') { semBoca(); R(c, cx - 2, my - 1, 5, 3, escuro); const d = (t >> 2) % 5; R(c, ex[0], ey + 3 + d, 1, 2, '#6cc4f4'); R(c, ex[1] + 1, ey + 3 + d, 1, 2, '#6cc4f4'); }
  else if (g.tipo === 'bencao') fechados();
}
{ const _cabecaSemGesto = drawHead; drawHead = function (c, cx, top, o) {
  _cabecaSemGesto(c, cx, top, o);
  const g = gestoAtivo(); if (g && !o.job && !(typeof _amigo !== 'undefined' && _amigo)) gestoNaLili(c, cx, top, o, g);
}; }
// o corpinho dela: pula, balança e bate as mãozinhas
const _maozinhas = (c, cx, y, g) => {
  const t = T - g.t0, mao = x => { R(c, x - 2, y, 4, 4, P.skinSh); R(c, x - 2, y, 3, 3, P.skin); };
  if (g.tipo === 'palmas') { const a = (t >> 3) & 1 ? 1 : 5; mao(cx - a); mao(cx + a); }
  else if (g.tipo === 'tchau') mao(cx + 11 + ((t >> 3) & 1) * 3);
  else if (g.tipo === 'bencao') { mao(cx - 1); mao(cx + 1); }
};
{ const envolver = (fn, altura) => function (c, cx, fy, o) {
  const g = gestoAtivo(); if (!g || (typeof _amigo !== 'undefined' && _amigo)) return fn(c, cx, fy, o);
  const t = T - g.t0, x = cx + _gingado(g, t), y = fy + _pulo(g, t), r = fn(c, x, y, o); _maozinhas(c, x, y - altura, g); return r;   // a tela de casa usa o que a função devolve
};
drawBaby = envolver(drawBaby, 11); drawCrawler = envolver(drawCrawler, 11); drawGirl = envolver(drawGirl, 18); }
