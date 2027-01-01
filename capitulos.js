'use strict';
// ===== Horta da Vovó Sil, cozinha da Voinha, capítulos da vida, corações nos eventos e surpresas no caminho =====

// ---------- a horta é só da Vovó Sil: planta, ela rega enquanto a Lilívia está longe, e depois é colher ----------
const PLANTAS = [['Tomate', '#e8404a'], ['Cenoura', '#f08830'], ['Morango', '#e83870'], ['Milho', '#f8d048']];
const horta = () => S.horta || (S.horta = [null, null, null]);
const cesta = () => S.cesta || (S.cesta = [0, 0, 0, 0]);
const naCesta = () => cesta().reduce((a, b) => a + b, 0);
async function hortaDaVovo() {
  // Uberlândia é longe: a cada dia que passou, a vovó regou por ela
  let regou = false;
  horta().forEach(p => { if (p && p.dia >= 0 && S.dia > p.dia && p.est < 3) { p.est = Math.min(3, p.est + S.dia - p.dia); p.dia = S.dia; regou = true; } });
  let sel = 0, muda = 0, msg = regou ? 'A Vovó Sil regou por você!' : 'Setas escolhem. A: mexer. B: voltar', fim = false; const O = '#24243a';
  await rodada(c => {
    R(c, 0, 0, 240, 112, isNight() ? '#2a3a5a' : '#bfe4f8'); R(c, 0, 40, 240, 72, '#6ab86a'); for (let x = 4; x < 240; x += 14) R(c, x, 30, 4, 18, '#f4ecd8'); R(c, 0, 35, 240, 3, '#f4ecd8');
    Font.draw(c, 'HORTA DA VOVÓ SIL', 8, 6, isNight() ? '#fffaf0' : '#2a6a3a'); const q = 'Na cesta: ' + naCesta(); Font.draw(c, q, 232 - Font.width(q), 6, isNight() ? '#fffaf0' : '#8a4a2a');
    horta().forEach((p, i) => {
      const x = 14 + i * 74; if (i === sel) R(c, x - 3, 51, 70, 40, '#f8d048'); R(c, x, 54, 64, 34, '#8a5a34'); for (let y = 60; y < 86; y += 8) R(c, x + 3, y, 58, 2, '#6a4024');
      if (p) for (let k = 0; k < 4; k++) { const px = x + 10 + k * 15, h = 3 + p.est * 5; R(c, px, 76 - h, 2, h, '#2a7a38'); disc(c, px + 1, 76 - h, 2 + p.est, 2 + (p.est > 1), '#48a050'); if (p.est >= 3) disc(c, px + 1, 76 - h + 2, 3, 3, PLANTAS[p.t][1]); }
      const nome = p ? PLANTAS[p.t][0] : '+ ' + PLANTAS[muda][0], s = !p ? 'plantar' : p.est >= 3 ? 'COLHER!' : p.dia === S.dia ? 'regado' : 'regar';
      Font.draw(c, nome, x + 32 - (Font.width(nome) >> 1), 91, O); Font.draw(c, s, x + 32 - (Font.width(s) >> 1), 101, O);
    });
    R(c, 6, 17, 228, 12, '#fffaf0'); Font.draw(c, msg, 120 - (Font.width(msg) >> 1), 20, O);
  }, async () => {
    while (!fim) {
      const k = await nextPress();
      if (k === 'b') fim = true;
      else if (k === 'left' || k === 'right') { sel = (sel + (k === 'left' ? 2 : 1)) % 3; sfx('ok'); }
      else if (k === 'up' || k === 'down') { muda = (muda + (k === 'up' ? 1 : PLANTAS.length - 1)) % PLANTAS.length; msg = 'Muda escolhida: ' + PLANTAS[muda][0]; sfx('ok'); }
      else if (k === 'a') {
        const p = horta()[sel];
        if (!p) { horta()[sel] = { t: muda, est: 0, dia: -1 }; msg = 'Plantou! Agora é regar.'; sfx('good'); }
        else if (p.est >= 3) { cesta()[p.t]++; horta()[sel] = null; msg = 'Colheu ' + PLANTAS[p.t][0].toLowerCase() + ' para a cesta!'; sfx('grow'); burst('star', 6, 46 + sel * 74, 60); contarCapitulo('horta'); }
        else if (p.dia === S.dia) { msg = 'Já bebeu água. Volte amanhã!'; sfx('miss'); }
        else { p.est++; p.dia = S.dia; msg = p.est >= 3 ? 'Ficou pronto!' : 'Chuá! Cresceu um pouquinho.'; sfx('splash'); }
        save();
      }
    }
  });
}
// a cozinha é só da Voinha: o que veio da horta vira prato
const PRATOS_HORTA = [['Molho de tomate', 'apple'], ['Bolo de cenoura', 'sweet'], ['Vitamina de morango', 'grapes'], ['Curau de milho', 'cookie']];
async function cozinharDaHorta() {
  const receitas = PRATOS_HORTA.map((p, i) => ({ n: p[0], ic: p[1], i: [['apple', 'drop', 'drop'], ['apple', 'flour', 'egg'], ['apple', 'milk', 'drop'], ['apple', 'milk', 'sweet']][i], t: i })).filter(r => cesta()[r.t]);
  const feito = await cookMenu(receitas, 'VOINHA EDNA', 'cozinhar', 'bolo', 'voinha');
  const r = receitas.find(x => x.n === feito); if (!r) return;
  cesta()[r.t]--; save(); await say('Com ' + PLANTAS[r.t][0].toLowerCase() + ' da horta da Vovó Sil! Vou ligar para contar para ela.', { who: 'VOINHA EDNA' });
}
async function darDaHorta() {
  const casa = place.bg, tem = PLANTAS.map((p, i) => [p[0] + ' (' + cesta()[i] + ')', i]).filter(x => cesta()[x[1]]);
  const r = await choose(tem.map(x => x[0]).concat('Voltar'), { cols: 1, rows: 4, prompt: 'Levar de presente' });
  if (r < 0 || r >= tem.length) return;
  const t = tem[r][1]; cesta()[t]--; (S.presenteou = S.presenteou || {})[casa] = S.dia; contarCapitulo('presente'); save();
  const donos = ANFITRIOES[casa].filter(nasceu).slice(0, 2).map(p => PEOPLE[p].nm);
  burst('heart', 8, place.lx, 60); await say(PLANTAS[t][0] + ' da horta, que ela ajudou a regar! Muito obrigado por lembrar daqui.', { who: donos[0] });
  for (const who of donos) await ganharAmizade(who, 3);
}
{ const _socorroSemHorta = socorro; socorro = function () {
  const L = _socorroSemHorta();
  const extra = (t, f) => { const a = [t, f]; a.extra = true; L.push(a); };
  if (place.bg === 'vovosil') extra('Horta', hortaDaVovo);
  if (place.bg === 'voinha' && naCesta()) extra('Cozinhar da horta', cozinharDaHorta);
  if (ANFITRIOES[place.bg] && naCesta() && (S.presenteou || {})[place.bg] !== S.dia) extra('Dar da horta', darDaHorta);
  return L;
}; }

// ---------- um carinho a mais quando a amizade cresce ----------
const MOMENTOS = { 1: 'ganhou um abraço bem apertado de {o}.', 2: 'fez um desenho e deu para {o}.', 4: 'tirou uma foto abraçada com {o}.' };
{ const _amizadeSemMomento = ganharAmizade; ganharAmizade = async function (who, pts) {
  const antes = coracoes(who); await _amizadeSemMomento(who, pts);
  const n = coracoes(who); if (n <= antes) return; contarCapitulo('coracao');
  if (MOMENTOS[n]) await say(comNome('A Lilívia ' + MOMENTOS[n], who));
}; }

// ---------- os capítulos da vida dela ----------
const METAS_CAP = { visita: 'Visitar a família', conversa: 'Conversar', coracao: 'Ganhar corações', mesa: 'Comer junto', brinquedo: 'Brincar', horta: 'Colher na horta', presente: 'Dar da horta' };
const CAPITULOS = [
  [0, 'Chegou em casa', { visita: 2, conversa: 2 }], [3, 'Primeiros sorrisos', { conversa: 3, coracao: 1 }], [6, 'Primeiros dentinhos', { mesa: 1, visita: 3 }], [8, 'Engatinhando', { brinquedo: 5, coracao: 2 }],
  [12, 'Primeiros passos', { horta: 1, mesa: 2 }], [18, 'Primeiras palavras', { conversa: 5, presente: 1 }], [24, 'Menina grande', { horta: 3, coracao: 3 }], [36, 'Pequena exploradora', { visita: 8, presente: 3 }]
];
// quem já joga há tempos começa pelo capítulo da idade dela
function capitulo() { if (!S.cap) S.cap = { i: Math.max(0, CAPITULOS.filter(q => q[0] <= ageM()).length - 1), p: {} }; return S.cap; }
function contarCapitulo(k) { if (!S) return; const q = capitulo(); q.p[k] = (q.p[k] || 0) + 1; }
{ const _marcarSemCapitulo = marcar; marcar = function (k) { _marcarSemCapitulo(k); if (k === 'conversa' || k === 'brinquedo') contarCapitulo(k); else if (String(k).startsWith('ev_')) contarCapitulo('mesa'); else if (ANFITRIOES[String(k).slice(2)] && String(k).startsWith('v_')) contarCapitulo('visita'); }; }
async function capitulosTela() {
  tapHandler = () => press('a');
  await pageScreen(c => {
    const q = capitulo(), atual = CAPITULOS[q.i];
    R(c, 0, 0, W, H, '#f6ecdc'); box(c, 4, 4, 232, 152, { fill: '#fffaf0' }); Font.draw(c, 'A HISTÓRIA DA LILÍVIA', 12, 11, '#303040');
    CAPITULOS.forEach((cap, i) => Font.draw(c, (i < q.i ? '★ ' : '') + (i + 1) + '. ' + (i <= q.i ? cap[1] : '...'), 12, 24 + i * 10, i === q.i ? '#b0306a' : i < q.i ? '#3a8a4a' : '#a0a0b0'));
    if (!atual) return void Font.draw(c, 'Todos os capítulos vividos!', 12, 112, '#8a5a6a');
    Font.draw(c, ageM() < atual[0] ? 'Abre quando ela crescer mais.' : 'Para fechar este capítulo:', 12, 108, '#8a5a6a');
    if (ageM() >= atual[0]) Object.entries(atual[2]).forEach(([k, n], i) => Font.draw(c, METAS_CAP[k] + ': ' + Math.min(n, q.p[k] || 0) + '/' + n, 20, 121 + i * 11, '#303040'));
  });
  tapHandler = null;
}
{ const _lembrancas = GRUPOS[2].itens; GRUPOS[2].itens = () => [['Capítulos', capitulosTela]].concat(_lembrancas()); }

// ---------- avisos que não param o jogo: capítulos e surpresas no caminho ----------
const avisar = (quem, txt) => { _gritoChuva = { t0: T, quem, txt }; };
const SURPRESAS = ['Um arco-íris lá longe!', 'Um cachorrinho abanou o rabo!', 'Uma borboleta no vidro!', 'Um balão colorido no céu!', 'Um passarinho cantou pra ela!'];
setInterval(() => {
  if (!S || mode === 'title' || mode === 'nasceu' || sleeping || dlg || fadeA > 0 || (_gritoChuva && T - _gritoChuva.t0 < 300)) return;
  if (viagem && S.surpresa !== S.dia && Math.random() < .03) {
    S.surpresa = S.dia; S.stars++; const p = pick(Object.values(ANFITRIOES).map(a => a[0]).filter(nasceu));
    avisar('SURPRESA! +1 ★', Math.random() < .3 ? PEOPLE[p].nm + ' acenou!' : pick(SURPRESAS)); sfx('good'); save(); return;
  }
  if (mode !== 'home' || menuUI || overlay) return;
  const q = capitulo(), cap = CAPITULOS[q.i]; if (!cap || ageM() < cap[0]) return;
  if (q.aberto !== q.i) { q.aberto = q.i; avisar('CAPÍTULO ' + (q.i + 1), cap[1]); sfx('grow'); save(); return; }
  if (Object.entries(cap[2]).every(([k, n]) => (q.p[k] || 0) >= n)) { avisar('CAPÍTULO COMPLETO! +8 ★', cap[1]); S.stars += 8; S.cap = { i: q.i + 1, p: {} }; sfx('grow'); burst('star', 10, 150, 60); save(); }
}, 1000);

// ---------- cada missão na sua idade (em meses) ----------
const IDADE_DA_MISSAO = { urso: 3, serenata: 3, surpresa: 12, paodequeijo: 12, pizza: 12, brigadeiro: 24, receita: 24, socorro: 24, herois: 48 };
MISSOES.forEach(m => { if (IDADE_DA_MISSAO[m.id]) m.min = IDADE_DA_MISSAO[m.id]; });
