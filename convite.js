'use strict';
// ===== A casa no centro: um convite por dia (o resto continua em PASSEAR) =====
// [lugar, quem chama, o convite, o que aparece no cartão]
const CONVITES = [
  ['voinha', 'VOINHA', 'Saiu bolo quentinho! Vem provar com a Voinha?', 'Provar o bolo da Voinha'],
  ['bisavo', 'BISA', 'Estou com saudade dessa menina. Venham me ver!', 'Visitar a Bisa'],
  ['rayssa', 'BENÍCIO', 'Vem brincar aqui do lado! Já separei os brinquedos.', 'Brincar com o Benício'],
  ['jhow', 'PADRINHO JHOW', 'Bençabençoe, Migles! Venham lanchar com a gente e a Pérola.', 'Lanche com a Pérola'],
  ['thamirez', 'TITIA THAMIREZ', 'Tem brigadeiro saindo! Traz a minha confeiteirinha.', 'Doce com a Thamirez'],
  ['edilene', 'MIGUEL', 'Queimei a primeira fornada, kkkkk! A segunda ficou boa. Venham!', 'Coxinha do Miguel e da Rafa'],
  ['nany', 'TIA NANY', 'O açaí está geladinho esperando vocês!', 'Açaí na Tia Nany'],
  ['tia_te', 'TIA TÊ', 'Separei um livro novo. Vamos ler juntas?', 'Ler com a Tia Tê'],
  ['kadu', 'TIO KADU', 'A Dudinha quer brincar. Venham!', 'Brincar com a Dudinha'],
  ['casaedson', 'TIO EDSON', 'Passem aqui! Estou esfregando as mãos de alegria.', 'Visitar o Tio Edson'],
  ['casaamalia', 'TIA AMÁLIA', 'Temos um presentinho para a Lilívia. Venham buscar!', 'Presente na Tia Amália'],
  ['parque', 'MAMALECA', 'Que tal o parquinho hoje? Os amiguinhos estão lá.', 'Ir ao parquinho'],
  ['praca', 'PAPALECO', 'Vamos ver a fonte luminosa da praça?', 'Passear na praça'],
  ['saopedro', 'PADRE RHILTON', 'A igreja está de portas abertas. Venham!', 'Ir à igreja'],
  ['clube', 'PAPALECO', 'Dia bom de piscina! Vamos ao clube?', 'Piscina no clube'],
  ['agnaldo', 'TIO AGNALDO', 'Tem sertanejo e roupa nova na loja. Venham!', 'Visitar o Tio Agnaldo'],
  ['nana', 'MADRINHA NANÁ', 'Amoooooo...oooorrrrr! Venham para Poços, que a saudade está grande.', 'Madrinha Naná, em Poços'],
  ['simone', 'TIA SIMONE', 'A Laika já está abanando o rabo. Venham!', 'Tia Simone, em Poços'],
  ['pouso', 'ANA ALICE', 'Venham para Pouso Alegre! Quero brincar com ela.', 'Ana Alice, em Pouso Alegre'],
  ['casaro', 'TIA RÔ', 'Tem bolo de nozes e o Pedrão quer jogar bola. Venham!', 'Tia Rô e Pedrão, em Franca'],
  ['binho', 'TIO BINHO', 'São Paulo espera vocês! Já arrumei o quarto.', 'Tio Binho, em São Paulo'],
  ['laranjais', 'MAMALECA', 'Vamos para a água quentinha em Olímpia?', 'Thermas dos Laranjais'],
  ['vovosil', 'VOVÓ SIL', 'A Lessi e eu estamos esperando no portão. Venham!', 'Vovó Sil, em Uberlândia']
];
const longe = id => (VIAGEM[id] || 0) > 90;   // viagem longa: só no fim de semana e saindo cedo
const fimDeSemana = () => [0, 6].includes(((S && S.dia) || 1) % 7);   // conta pelos dias jogados
let naCasa = false;   // o cartão só aparece com o menu da casa na tela
// em cima do quarto quando há espaço; com o celular deitado, logo abaixo das barras (sem tampar nada importante)
const caixaConvite = () => EX >= 102 ? [3, -102, 234, 31] : EX >= 70 ? [3, 3, 169, 31] : [3, 62, 100, S && S.letra ? 33 : 45];

function novoConvite() {
  const base = { dia: S.dia, feito: false };
  const f = festasDeHoje().find(x => !S.festas[x.chave]);
  if (f) return Object.assign(base, { tipo: 'festa', chave: 'festa', resumo: 'Hoje tem festa!' });
  const p = passoAtual(); if (p) return Object.assign(base, { tipo: 'passo', chave: 'missao', resumo: 'Missão: ' + missaoAtual().nome });
  const m = missoesLivres()[0];
  if (m && S.dia >= 2 && S.dia >= (S.missaoDia || 0)) { S.missaoDia = S.dia + 3; return Object.assign(base, { tipo: 'missao', m: m.id, chave: 'missao', quem: m.de, texto: m.oi, resumo: 'Missão: ' + m.nome }); }
  if (S.dia % 5 === 4) { const who = sortear('ligou', LIGAR); return Object.assign(base, { tipo: 'video', chave: 'video', quem: who, texto: comNome('Trim, trim! É {o}!', who), resumo: comNome('Chamada de vídeo {do}', who) }); }
  const pode = destinosDeCarro(), folga = fimDeSemana() && S.min <= 12 * 60;
  const L = CONVITES.filter(c => pode.includes(c[0]) && (folga || !longe(c[0])));
  // no fim de semana de folga, metade das vezes o convite é para viajar
  const fora = L.filter(c => longe(c[0])), c = sortear('convite', folga && fora.length && Math.random() < .5 ? fora : L);
  return Object.assign(base, { tipo: 'visita', id: c[0], chave: 'v_' + c[0], quem: c[1], texto: c[2], resumo: c[3] });
}
function conviteDeHoje() {
  const v = S.convite;
  if (!v || v.dia !== S.dia || (v.tipo === 'passo' && !v.feito && !passoAtual())) { S.convite = novoConvite(); S.desejo = null; }
  return S.convite;
}
// quando o cartão aparece: de dia, com ela bem, e enquanto o convite não foi aceito nem cumprido
function conviteNaTela() {
  if (!naCasa || sleeping || !S || S.crianca || S.sick || S.min < 7 * 60 || S.min >= 19 * 60 || A.nopanel || dlg) return false;
  const v = conviteDeHoje(); return !v.feito && !desejoDeHoje().ok;
}
function drawConvite(c) {
  if (!conviteNaTela()) return;
  const v = S.convite, [x, y, w, h] = caixaConvite(), brilho = (T >> 5) & 1;
  R(c, x, y, w, h, '#24243a'); R(c, x + 1, y + 1, w - 2, h - 2, brilho ? '#f8b020' : '#e8407a'); R(c, x + 3, y + 3, w - 6, h - 6, '#fffaf0');
  Font.draw(c, w > 120 ? '★ CONVITE DE HOJE' : '★ CONVITE', x + 8, y + 6, '#b0306a');
  if (w > 200) Font.draw(c, 'Toque para ir', x + w - 8 - Font.width('Toque para ir'), y + 6, '#8a8aa0');
  Font.wrap(v.resumo, w - 14).slice(0, h > 31 ? 3 : 1).forEach((l, i) => Font.draw(c, l, x + 7, y + 17 + i * 9, '#303040'));
}
const tocouNoConvite = (x, y) => { if (!conviteNaTela()) return false; const [a, b, w, h] = caixaConvite(); return x >= a && x < a + w && y >= b - 2 && y < b + h + 2; };

async function abrirConvite() {
  const v = conviteDeHoje();
  if (v.feito || desejoDeHoje().ok) { await say('O convite de hoje já foi aceito. Amanhã tem outro!'); return; }
  if (S.sick && await oferecerMedico('A Lilívia está dodói. Levar na Dra. Lelê antes de sair?')) return;
  if (v.tipo === 'festa') { _convidou = null; await convidarFesta(); v.feito = !festasDeHoje().some(x => !S.festas[x.chave]); return; }
  if (v.tipo === 'passo') {
    const em = passoAtual().em; await say('Agora: ' + passoAtual().dica);
    if (await choose(['Vamos!', 'Agora não'], { cols: 1, rows: 2, prompt: v.resumo }) !== 0) return;
    v.feito = true; save(); if (em === 'casa') await missaoEmCasa(); else await carPasseio(em); return;
  }
  if (v.tipo === 'visita' && longe(v.id) && S.min > 12 * 60) {
    await say('Já está tarde para pegar estrada. Essa viagem fica para outro dia!', { who: 'PAPALECO' });
    S.convite = novoConvite(); S.desejo = null; save(); return;
  }
  await say(v.texto, { who: v.quem });
  if (await choose(['Vamos!', 'Agora não'], { cols: 1, rows: 2, prompt: v.resumo }) !== 0) return;
  desejoDeHoje();   // anota como estava antes, para contar o que foi feito agora
  v.feito = true; save();
  if (v.tipo === 'video') await videochamada(v.quem);
  else if (v.tipo === 'missao') { const m = MISSOES.find(q => q.id === v.m); await comecarMissao(m); const em = passoAtual().em; if (em === 'casa') await missaoEmCasa(); else await carPasseio(em); }
  else await carPasseio(v.id);
}
