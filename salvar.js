'use strict';
// ===== Salvar o progresso: botão em casa, pedido antes da noite e aviso de versão nova (só atualiza com o toque de vocês) =====
// salva em todos os lugares e confere, lendo de volta, se ficou mesmo guardado
function salvarConferindo() {
  save(); guardarCopia(); salvarCofre(JSON.stringify(S), true);
  try { const d = JSON.parse(localStorage.getItem(KEY)); return !!d && d.last === S.last && d.dia === S.dia; } catch (e) { return false; }
}
let _salvoEm = -999;
const caixaSalvar = () => [123, relogioCaixa.y, 49, 19];
const salvarNaTela = () => mode === 'home' && naCasa && !sleeping && !A.nopanel && !dlg && !!S && !S.crianca;
const tocouNoSalvar = (x, y) => { const [a, b, w, h] = caixaSalvar(); return salvarNaTela() && x >= a - 2 && x <= a + w + 2 && y >= b - 4 && y <= b + h + 5; };
function disquete(c, x, y) { R(c, x, y, 9, 9, '#24243a'); R(c, x + 1, y + 1, 7, 7, '#3a6ad0'); R(c, x + 2, y + 1, 4, 3, '#e8eef8'); R(c, x + 4, y + 1, 1, 2, '#24243a'); R(c, x + 2, y + 5, 5, 3, '#ffffff'); }
function drawSalvar(c) {
  if (!salvarNaTela()) return;
  const [x, y, w, h] = caixaSalvar(), feito_ = T - _salvoEm < 150, t = feito_ ? 'SALVO!' : 'SALVAR';
  box(c, x, y, w, h, { fill: feito_ ? '#c8f0c0' : '#ffffff', inner: feito_ ? '#48a848' : '#3a6ad0' });
  if (Font.width(t) + 12 <= w - 6) { disquete(c, x + 4, y + 5); Font.draw(c, t, x + 15, y + 6, feito_ ? '#1a6a2a' : '#24346a'); }
  else Font.draw(c, t, x + ((w - Font.width(t)) >> 1), y + 6, feito_ ? '#1a6a2a' : '#24346a');
}
async function salvarPeloBotao() {
  if (salvarConferindo()) { _salvoEm = T; sfx('good'); burst('star', 5, 148, Math.max(6, relogioCaixa.y + 10)); return; }
  sfx('miss'); await say('O celular não deixou salvar. Veja se há espaço livre e guarde um arquivo em MAIS, Ajustes, Backup.');
}
// com a Lilívia já deitada: o jogo pede para salvar, e só depois vem o outro dia
async function salvarAntesDaNoite() {
  const i = await choose(['Salvar o progresso'], { cols: 1, rows: 1, cancel: false, prompt: 'A Lilívia dormiu. Salve para não perder!' });
  if (i !== 0) return;
  if (salvarConferindo()) { sfx('good'); await say('Progresso salvo! Pode ficar tranquilo: está tudo guardado. Até amanhã, Lilívia!'); }
  else await salvarPeloBotao();
}
// ---------- versão nova ----------
window.versaoNova = false;
const podeAtualizar = () => window.versaoNova && !sleeping && (window.naCapa || salvarNaTela());
function atualizarJogo() {
  if (S && mode === 'home') { if (!salvarConferindo()) { salvarPeloBotao(); return; } try { sessionStorage.setItem('lilivia_volta', '1'); } catch (e) { } }
  window.versaoNova = false; location.reload();
}
(function () {
  const d = document.createElement('div'); d.id = 'novidade'; d.setAttribute('role', 'status'); d.hidden = true;
  d.innerHTML = '<span>Tem versão nova do jogo!</span><button type="button">Atualizar</button>'; document.body.appendChild(d);
  d.querySelector('button').addEventListener('click', e => { e.stopPropagation(); if (podeAtualizar()) atualizarJogo(); });
  setInterval(() => { const ver = podeAtualizar(); if (d.hidden === ver) d.hidden = !ver; }, 300);
})();
