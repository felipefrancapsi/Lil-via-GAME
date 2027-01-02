// ===== Um coração ao lado do nome de quem fala: a cor esquenta com a convivência =====
// 0 branco, 1 rosinha, 2 rosa, 3 laranja, 4 vermelho, 5 vermelho com brilho dourado
const CORES_DO_CORACAO = ['#ffffff', '#ffc4d8', '#f4729a', '#f8922a', '#e0202c', '#e0202c'];
function coracaoNaFala(c, x, y, n) {
  const O = n >= 5 ? ((T >> 4) & 1 ? '#f8c820' : '#c89000') : '#24243a', cor = CORES_DO_CORACAO[n];
  const linhas = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
  const ponto = (dx, dy, k) => linhas.forEach((l, j) => [...l].forEach((p, i) => { if (p === '#') R(c, x + i + dx, y + j + dy, 1, 1, k); }));
  [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => ponto(dx, dy, O));
  ponto(0, 0, cor); R(c, x + 1, y + 1, 1, 1, n ? '#ffffff' : '#d8d8e0');
}
{ const _falaSemCoracao = drawDialog; drawDialog = function (c) {
  _falaSemCoracao(c);
  if (!dlg || !dlg.who || dlg.who === 'LILÍVIA' || !S) return;
  const top = dlg.big ? 88 : 112, x = 6 + Font.width(dlg.who) + 14 + 2;
  box(c, x, top - 13, 17, 15, { inner: '#f0b0c8' }); coracaoNaFala(c, x + 5, top - 9, coracoes(dlg.who));
}; }
// quem não ganha pontos pelas conversas (a moça do caixa, o feirante, o motorista...) e os pais,
// que estão sempre junto, esquentam um pouco a cada dia em que falam com ela
{ const _falaSemConviver = say; say = function (text, o = {}) {
  const who = o.who;
  if (S && who && who !== 'LILÍVIA' && (!QUEM[who] || who === 'PAPALECO' || who === 'MAMALECA')) {
    S.conviveu = S.conviveu || {};
    if (S.conviveu[who] !== S.dia) { S.conviveu[who] = S.dia; S.amigo[who] = (S.amigo[who] || 0) + 2; }
  }
  return _falaSemConviver(text, o);
}; }
