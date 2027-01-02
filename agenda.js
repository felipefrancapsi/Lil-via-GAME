'use strict';
// ===== O tempo dela: relógio próprio, compromissos por idade, calendário e noites =====
// Um dia do jogo vai de quando ela acorda até dormir à noite; cada noite é uma semana de vida.

// Calendário Nacional de Vacinação da criança, Ministério da Saúde, IN 2026 (4ª ed., 08/10/2026).
// [mês de vida, id, nome curto]
const VACINAS = [
  [0, 'bcg', 'BCG'], [0, 'hepb', 'Hepatite B'],
  [2, 'penta1', 'Penta dose 1'], [2, 'vip1', 'Pólio VIP dose 1'], [2, 'rota1', 'Rotavírus dose 1'], [2, 'pneumo1', 'Pneumo 20 dose 1'],
  [3, 'menc1', 'Meningo C dose 1'],
  [4, 'penta2', 'Penta dose 2'], [4, 'vip2', 'Pólio VIP dose 2'], [4, 'rota2', 'Rotavírus dose 2'], [4, 'pneumo2', 'Pneumo 10 dose 2'],
  [5, 'menc2', 'Meningo C dose 2'],
  [6, 'penta3', 'Penta dose 3'], [6, 'vip3', 'Pólio VIP dose 3'], [6, 'gripe1', 'Gripe dose 1'], [6, 'covid1', 'Covid dose 1'],
  [7, 'gripe2', 'Gripe dose 2'], [7, 'covid2', 'Covid dose 2'],
  [9, 'covid3', 'Covid dose 3'], [9, 'fa1', 'Febre amarela'],
  [12, 'pneumo3', 'Pneumo 20 ref.'], [12, 'acwy1', 'Meningo ACWY'], [12, 'scr1', 'Tríplice viral 1'],
  [15, 'dtp1', 'DTP reforço 1'], [15, 'vip4', 'Pólio VIP ref.'], [15, 'scr2', 'Tríplice viral 2'], [15, 'var1', 'Varicela dose 1'], [15, 'hepa', 'Hepatite A'],
  [18, 'gripeA1', 'Gripe do ano'], [30, 'gripeA2', 'Gripe do ano'], [42, 'gripeA3', 'Gripe do ano'],
  [48, 'dtp2', 'DTP reforço 2'], [48, 'vip5', 'Pólio VIP ref. 2'], [48, 'var2', 'Varicela dose 2'], [48, 'fa2', 'Febre amarela ref.'],
  [54, 'gripeA4', 'Gripe do ano'], [66, 'gripeA5', 'Gripe do ano'],
  [108, 'hpv', 'HPV'], [120, 'deng1', 'Dengue dose 1'], [123, 'deng2', 'Dengue dose 2'], [132, 'acwy2', 'Meningo ACWY']
];
const mesAtual = () => Math.floor(ageM());
const vacinasPendentes = () => VACINAS.filter(v => v[0] <= mesAtual() && !S.vac[v[1]]);
function vacinasEmDia(antesDe) { VACINAS.forEach(v => { if (v[0] < antesDe || v[0] === 0) S.vac[v[1]] = 1; }); }
const temConsulta = m => m <= 24 || (m <= 72 ? m % 6 === 0 : m % 12 === 0);
const consultaPendente = () => temConsulta(mesAtual()) && S.consulta !== mesAtual();
const postoAberto = () => S.min >= 8 * 60 && S.min < 17 * 60;

const hhmm = min => String(Math.floor(min / 60) % 24).padStart(2, '0') + ':' + String(Math.floor(min % 60)).padStart(2, '0');
const feito = k => S.feito[k] || 0;
function marcar(k) { S.feito[k] = feito(k) + 1; contarVida(k); }
// gasta tempo do dia dela (e as barrinhas acompanham)
function passar(min) { if (!S) return; S.min = Math.min(1439, S.min + min); decay(min, 0); decairBicho(min); conferirXixi(); relogio(); }
// depois de mamar ou beber vem o xixi; e, a partir dos 6 meses, ela sente sede (antes disso o leite basta)
const agoraAbs = () => (S.dia || 1) * 1440 + S.min;
const molhada = () => !!S.xixi && ageM() < 36;
const comSede = () => ageM() >= 6 && agoraAbs() - (S.bebeu || 0) >= 180;
const bebeuAgora = () => { S.bebeu = agoraAbs(); if (ageM() < 36) S.xixiEm = agoraAbs() + 30; };
function conferirXixi() { if (S.xixiEm && agoraAbs() >= S.xixiEm) { S.xixiEm = 0; if (ageM() < 36 && agoraAbs() - (S.trocou || 0) >= 360) { /* trocou há menos de 6 horas: a fralda segura */ S.xixi = true; if (mode === 'home' && menuUI && menuUI.prompt !== undefined) menuUI.prompt = promptText(); } } }
const avisoDoCorpo = () => (S.poop && ageM() < 36) ? 'poop' : molhada() ? 'xixi' : comSede() ? 'sede' : worst();
const iconeDoAviso = w => w === 'poop' || w === 'xixi' ? w : w === 'sede' ? 'drop' : NEEDS.find(n => n.k === w).ic;

// ---------- a lista de hoje ----------
const JANELAS = { cafe: [360, 570], almoco: [630, 840], lanche: [840, 1050], jantar: [1050, 1260] };
function tarefas() {
  const m = mesAtual(), L = [];
  const conta = (nome, k, meta, hora) => L.push({ k, nome, n: Math.min(feito(k), meta), meta, hora: hora || '', ok: feito(k) >= meta });
  const ref = (nome, k) => { const ok = !!(S.comeu && S.comeu.dia === diaDe() && S.comeu[k]), j = JANELAS[k]; L.push({ k, nome, n: ok ? 1 : 0, meta: 1, ok, hora: hhmm(j[0]) + '-' + hhmm(j[1]), perdido: !ok && S.min > j[1] }); };
  if (m < 6) conta('Mamada efetiva', 'mamada', 5, 'a cada 2-3h');
  else if (m < 12) conta('Mamada efetiva', 'mamada', 3);
  else if (m < 24) conta('Mamada efetiva', 'mamada', 2);
  if (m >= 6) { ref('Café da manhã', 'cafe'); ref('Almoço', 'almoco'); ref('Lanche', 'lanche'); ref('Jantar', 'jantar'); }
  if (m < 6) conta('Tummy time', 'tummy', 3, m < 2 ? '1-3 min' : m < 4 ? '3-5 min' : '5-10 min');
  if (m < 4) conta('Cartões de contraste', 'contraste', 1);
  if (m >= 4 && m < 96) conta('Leitura', 'leitura', 1);
  conta('Passear', 'passeio', 1);
  if (m >= 6) conta('Escovar os dentes', 'dentes', 1);
  conta('Banho da noite', 'banhoNoite', 1, 'após 17:00');
  L.push({ k: 'dormir', nome: 'Dormir cedo', n: 0, meta: 1, ok: false, hora: 'até 20:30', perdido: S.min > 1230 });
  return L;
}
const resumoAgenda = () => { const t = tarefas().filter(x => x.nome !== 'Dormir cedo'); return t.filter(x => x.ok).length + '/' + t.length; };

// ---------- o calendário na tela ----------
// como cumprir cada compromisso (aparece embaixo do que está marcado)
const COMO_FAZER = {
  mamada: 'A: dar de mamar. Conta se a pega for boa. Depois, espere a FOME baixar.',
  cafe: 'Aperte A e escolha a comida, dentro do horário.', almoco: 'Aperte A e escolha a comida, dentro do horário.',
  lanche: 'Aperte A e escolha a comida, dentro do horário.', jantar: 'Aperte A e escolha a comida, dentro do horário.',
  tummy: 'A: de bruços. Espere 30 min após mamar e 1h entre um e outro.',
  contraste: 'Aperte A e mostre os 4 cartões.', leitura: 'Aperte A para ler um livrinho.', passeio: 'Aperte A e escolha um lugar.',
  dentes: 'Aperte A para escovar.', banhoNoite: 'A: dar banho. Só conta depois das 17:00.', dormir: 'A: pôr no berço. Antes das 20:30 ganha mais.'
};
const temMedico = () => (vacinasPendentes().length > 0 || consultaPendente()) && postoAberto();
// devolve a chave do compromisso escolhido (para fazer na hora) ou null
async function agendaScreen() {
  const t = tarefas(), POR = 7, paginas = [];
  for (let i = 0; i < t.length; i += POR) paginas.push({ titulo: 'HOJE', ini: i, itens: t.slice(i, i + POR) });
  const nHoje = paginas.length;
  const pend = vacinasPendentes(), prox = VACINAS.filter(v => v[0] > mesAtual());
  const med = [];
  if (consultaPendente()) med.push(['Consulta com a Lelê', 'este mês']);
  else med.push(['Consulta do mês', temConsulta(mesAtual()) ? 'feita' : 'só mais adiante']);
  pend.forEach(v => med.push([v[2], v[0] < mesAtual() ? 'ATRASADA' : 'este mês']));
  if (!pend.length) med.push(['Vacinas', 'em dia']);
  prox.slice(0, 8 - Math.min(8, med.length) || 0).forEach(v => med.push([v[2], 'aos ' + (v[0] < 24 ? v[0] + 'm' : Math.floor(v[0] / 12) + 'a')]));
  for (let i = 0; i < med.length; i += 8) paginas.push({ titulo: 'SAÚDE', linhas: med.slice(i, i + 8) });
  const m = mesAtual();
  const dicas = ['Rotina do sono: banho, luz baixa, ' + (m < 6 ? 'mamada' : 'jantar e dentes') + ', história ou música e cama até 20:30.'];
  if (m < 6) dicas.push('Tummy time: de bruços, acordada e com um adulto olhando. Para dormir, sempre de barriga para cima.');
  if (m >= 6) dicas.push('Doce ou beliscada perto da refeição tira a fome.');
  dicas.push('Vacina e consulta: PASSEAR até o Hospital, das 8h às 17h.');
  paginas.push({ titulo: 'ORIENTAÇÕES', texto: dicas });
  let pg = 0, sel = Math.max(0, t.findIndex(x => !x.ok && !x.perdido));
  pg = Math.floor(sel / POR);
  const irPara = i => { sel = Math.max(0, Math.min(t.length - 1, i)); pg = Math.floor(sel / POR); };
  tapHandler = (x, y) => {
    const p = paginas[pg];
    if (y >= 140) { press(x < 70 ? 'b' : 'right'); return; }
    if (p.itens) { const i = Math.floor((y - 23) / 13); if (i >= 0 && i < p.itens.length) { if (sel === p.ini + i) press('a'); else { sel = p.ini + i; sfx('ok'); } return; } if (y >= 116) press('a'); return; }
    press('right');
  };
  overlay = c => {
    const p = paginas[pg];
    R(c, 0, -EX, W, H + EX, '#f6ecdc'); box(c, 2, 2, 236, 156, { fill: '#fffaf0' });
    Font.draw(c, p.titulo + ' - ' + hojeCurto(), 10, 9, '#303040');
    const dir = ageLong(); Font.draw(c, dir, 230 - Font.width(dir), 9, '#8a5a9a'); R(c, 8, 20, 224, 1, '#c8b8a0');
    if (p.itens) {
      p.itens.forEach((x, i) => {
        const y = 24 + i * 13;
        if (p.ini + i === sel) R(c, 6, y - 2, 228, 13, '#ffe8a0');
        R(c, 10, y, 9, 9, '#383848'); R(c, 11, y + 1, 7, 7, x.ok ? '#7ad06a' : x.perdido ? '#e8a0a0' : '#ffffff');
        if (x.ok) { R(c, 13, y + 4, 2, 2, '#1a5a2a'); R(c, 15, y + 2, 2, 3, '#1a5a2a'); }
        Font.draw(c, x.nome + (x.meta > 1 ? ' ' + x.n + '/' + x.meta : ''), 23, y + 1, x.ok ? '#2a8a3a' : x.perdido ? '#c83a3a' : '#303040');
        const h = x.perdido ? 'perdeu' : x.hora; if (h) Font.draw(c, h, 230 - Font.width(h), y + 1, x.perdido ? '#c83a3a' : '#8a8aa0');
      });
      R(c, 8, 116, 224, 1, '#c8b8a0');
      const s = t[sel], como = s.ok ? 'Feito! Vira estrelinha quando ela dormir.' : COMO_FAZER[s.k];
      Font.wrap(como, 220).slice(0, 2).forEach((l, i) => Font.draw(c, l, 10, 120 + i * 10, '#6a4a9a'));
    }
    if (p.linhas) p.linhas.forEach(([a, b], i) => { const y = 26 + i * 14; Font.draw(c, a, 12, y, '#303040'); Font.draw(c, b, 228 - Font.width(b), y, b === 'ATRASADA' ? '#c83a3a' : b === 'este mês' ? '#c87020' : b === 'feita' || b === 'em dia' ? '#2a8a3a' : '#8a8aa0'); });
    if (p.texto) { let y = 25; p.texto.forEach(tx => { Font.wrap(tx, 216).forEach(l => { Font.draw(c, l, 12, y, '#303040'); y += 11; }); y += 5; }); }
    Font.draw(c, 'B: fechar', 10, 147, '#8a8aa0');
    const pe = p.titulo === 'SAÚDE' && temMedico() ? 'A: ir à Lelê' : p.itens ? 'A: fazer  >: saúde' : (pg + 1) + '/' + paginas.length + '  >: mais'; Font.draw(c, pe, 230 - Font.width(pe), 147, '#8a8aa0');
  };
  let res = null;
  for (; ;) {
    const k = await nextPress();
    if (k === 'b') break;
    const hoje = !!paginas[pg].itens;
    if (k === 'a') { if (hoje) { res = t[sel].ok && t[sel].meta === 1 ? null : t[sel].k; if (res) break; sfx('miss'); } else if (paginas[pg].titulo === 'SAÚDE' && temMedico()) { res = 'medico'; break; } else if (pg < paginas.length - 1) pg++; else break; }
    if (k === 'down') { if (hoje && sel < t.length - 1) irPara(sel + 1); else if (!hoje) pg = Math.min(paginas.length - 1, pg + 1); }
    if (k === 'up') { if (hoje) irPara(sel - 1); else { pg--; if (pg < nHoje) irPara(t.length - 1); } }
    if (k === 'right') { pg = pg >= paginas.length - 1 ? 0 : pg < nHoje ? nHoje : pg + 1; if (pg < nHoje) irPara(pg * POR); }
    if (k === 'left') { pg = Math.max(0, pg < nHoje ? pg - 1 : pg - 1); if (pg < nHoje) irPara(pg * POR); }
    sfx('ok');
  }
  overlay = null; tapHandler = null; sfx(res ? 'ok' : 'back');
  return res;
}
// faz o compromisso escolhido na agenda
async function fazerCompromisso(k) {
  if (!k) return;
  if (k === 'medico') await carPasseio('hospital');
  else if (k === 'mamada') await mamar(true);
  else if (['cafe', 'almoco', 'lanche', 'jantar'].includes(k)) await comerMenu();
  else if (k === 'tummy') await tummyTime();
  else if (k === 'contraste') await contraste();
  else if (k === 'leitura') await brincar('livro');
  else if (k === 'passeio') await passear();
  else if (k === 'dentes') await cuidar('dentes');
  else if (k === 'banhoNoite') { if (S.min < 17 * 60) await say('O banho da noite só conta depois das 17:00.', { who: 'AGENDA' }); else await cuidar('banho'); }
  else if (k === 'dormir') await dormir();
  save();
}

// ---------- mamada, tummy time e cartões ----------
async function mamar(peito) {
  if (S.needs.fome >= 75) { await say('A barrinha de FOME está cheia: ela está satisfeita. Daqui a um tempinho!', { who: 'MAMALECA' }); return; }
  await say(peito ? 'Barriga com barriga, boca bem aberta pegando quase toda a aréola. Aperte A no verde!' : 'No colo, meio sentadinha, sem pressa. Aperte A no verde!', { who: 'MAMALECA' });
  const hits = await timing({ theme: 'mamada', rounds: 3, title: 'MAMADA EFETIVA' });
  passar(25);
  S.ultMamada = { dia: S.dia, min: S.min }; bebeuAgora();
  if (hits >= 2) { marcar('mamada'); sfx('eat'); add({ fome: mesAtual() < 6 ? 45 : 22, carinho: 14, sono: -3 }); burst('heart', 5, 150, 70); grant('mamadeira'); await say('Mamada efetiva! Sugou com calma, engoliu e soltou satisfeita.', { who: 'MAMALECA' }); }
  else { add({ fome: 14, carinho: 6 }); await say('A pega não ficou boa: mamou pouquinho. Vamos tentar de novo mais tarde.', { who: 'MAMALECA' }); }
}
async function tummyTime() {
  if (S.ultMamada && S.ultMamada.dia === S.dia && S.min - S.ultMamada.min < 30) { await say('Barriguinha cheia! Espere um pouco depois da mamada para colocar de bruços.', { who: 'LELÊ' }); return; }
  if (S.feito.tummyMin !== undefined && S.min - S.feito.tummyMin < 60) { await say('Ela ainda está cansadinha do último tummy time. Daqui a pouco!', { who: 'PAPALECO' }); return; }
  await say('De barriguinha para baixo no tapete, sempre olhando. Aperte A no verde para chamar a atenção dela!', { who: 'PAPALECO' });
  const hits = await timing({ theme: 'tummy', rounds: 3, title: 'TUMMY TIME' });
  passar(10); S.feito.tummyMin = S.min;
  if (hits >= 1) { marcar('tummy'); add({ diversao: 14, carinho: 8, sono: -6 }); burst('star', 4, 150, 70); await say(hits === 3 ? 'Que força! Levantou a cabeça e olhou para o Papaleco.' : 'Muito bem! O pescocinho está ficando firme.', { who: 'PAPALECO' }); }
  else { add({ diversao: -6 }); await say('Hoje ela reclamou e pediu colo. Tudo bem, tentamos mais tarde.', { who: 'PAPALECO' }); }
}
async function contraste() {
  let cartao = 0;
  tapHandler = () => press('a');
  overlay = c => {
    R(c, 0, -EX, W, H + EX, '#101014'); R(c, 66, 8, 108, 100, '#ffffff');
    const K = '#101014', V = '#e02020';
    if (cartao === 0) [44, 34, 24, 14, 5].forEach((r, i) => disc(c, 120, 58, r, r, i % 2 ? '#fff' : i === 4 ? V : K));
    if (cartao === 1) for (let i = 0; i < 6; i++) R(c, 74 + i * 16, 16, 8, 84, i === 2 || i === 3 ? V : K);
    if (cartao === 2) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if ((a + b) % 2) R(c, 76 + a * 22, 14 + b * 22, 22, 22, K);
    if (cartao === 3) { disc(c, 120, 58, 40, 42, K); disc(c, 105, 46, 9, 9, '#fff'); disc(c, 135, 46, 9, 9, '#fff'); disc(c, 105, 46, 4, 4, K); disc(c, 135, 46, 4, 4, K); disc(c, 120, 78, 14, 8, V); }
    box(c, 0, 112, W, 48, { fill: '#f0f0f8' });
    const t = ['Círculos', 'Listras', 'Xadrez', 'Rostinho'][cartao]; Font.draw(c, 'CARTÕES DE CONTRASTE', (W - Font.width('CARTÕES DE CONTRASTE')) >> 1, 119, '#303040');
    Font.draw(c, t + ' - mostre devagar, a uns 30 cm', (W - Font.width(t + ' - mostre devagar, a uns 30 cm')) >> 1, 133, '#6a6a88');
    Font.draw(c, (cartao + 1) + '/4  A: próximo', (W - Font.width('1/4  A: próximo')) >> 1, 147, '#8a8aa0');
  };
  for (cartao = 0; cartao < 4; cartao++) { sfx('ok'); await nextPress(); }
  overlay = null; tapHandler = null;
  passar(10); marcar('contraste'); add({ diversao: 16, carinho: 8, sono: -3 }); burst('star', 4, 150, 70);
  await say('Ela fixou os olhinhos nos cartões e acompanhou de um lado para o outro!', { who: 'MAMALECA' });
}

// ---------- a noite ----------
async function dormirNoite(apagou) {
  const m = mesAtual(), deitou_ = S.min, lista = tarefas();
  const cedo = deitou_ <= 1230;
  const refeicoes = m >= 6 ? ['cafe', 'almoco', 'jantar'].filter(k => !(S.comeu && S.comeu.dia === diaDe() && S.comeu[k])).length : 0;
  const fomeDeNoite = S.needs.fome < 35 || refeicoes >= 2 || (m < 6 && feito('mamada') < 3 && S.needs.fome < 60);
  const contam = lista.filter(x => x.nome !== 'Dormir cedo'), ok = contam.filter(x => x.ok).length + (cedo ? 1 : 0), total = contam.length + 1;
  const estrelas = ok === total ? 3 : ok >= total * 0.7 ? 1 : 0;
  if (apagou) await say('Já é muito tarde... Lilívia apagou de cansaço no colo.', { who: 'MAMALECA' });
  else await say(cedo ? 'Luz baixa, de barriguinha para cima... Boa noite, Lilívia!' : 'Passou da hora, mas agora vai. Boa noite, Lilívia...', { who: 'PAPALECO' });
  await fadeTo(1); sleeping = true; A = {}; await fadeTo(0);
  for (let i = 0; i < 5; i++) { burst('z', 1, 128, 66); tone(392 - i * 20, .5, 'triangle', .04); S.min = (S.min + 100) % 1440; await wait(800); if (i === 0) await beijoDeBoaNoite(); if (i === 1) await salvarAntesDaNoite(); }
  await fadeTo(1); sleeping = false;
  let acorda = 420 + Math.max(0, Math.min(240, deitou_ - 1230));
  if (fomeDeNoite) acorda += 60;
  S.stars += estrelas;
  S.dia++; semanaPassou(); S.min = acorda; S.feito = {}; S.ultMamada = null; S.beliscou = null; S.poop = ageM() < 36 && Math.random() < 0.3; if (S.poop) S.cocoDia = S.dia; S.xixi = ageM() < 36; S.xixiEm = 0;
  S.needs.sono = Math.max(30, 100 - Math.max(0, deitou_ - 1230) / 3 - (fomeDeNoite ? 30 : 0));
  S.needs.fome = fomeDeNoite ? 15 : 45; S.needs.higiene = Math.max(45, S.needs.higiene - 10); S.needs.carinho = Math.max(55, S.needs.carinho); S.needs.diversao = Math.max(55, S.needs.diversao);
  save(); guardarCopia(); await fadeTo(0); sfx('good');
  await say('Ontem: ' + ok + ' de ' + total + ' compromissos.' + (estrelas ? ' Ganharam ' + estrelas + (estrelas > 1 ? ' estrelinhas!' : ' estrelinha!') : ' Hoje dá para fazer melhor.'), { who: 'AGENDA' });
  if (fomeDeNoite) await say('Ela foi dormir sem comer direito: acordou de madrugada chorando de fome e levantou só às ' + hhmm(acorda) + '.', { who: 'MAMALECA' });
  else if (!cedo) await say('Dormiu tarde, acordou tarde: ' + hhmm(acorda) + ', ainda com sono.', { who: 'MAMALECA' });
  else await say('Bom dia! São ' + hhmm(acorda) + ' e a Lilívia acordou descansada.', { who: 'PAPALECO' });
  await acordar(false);
}
