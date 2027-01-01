'use strict';
// ===== Domingo é dia de jogo: o América joga no campo dele =====
const ehDomingo = () => !!S && (S.dia || 1) % 7 === 0;
const VISITANTES = ['Unidos do Cerrado', 'Estrela da Serra', 'Atlético Cafezal', 'Juventude do Lago', 'Real Montanha', 'Independente do Sul'];
function jogoDeHoje() {
  if (!S.jogo || S.jogo.dia !== S.dia) S.jogo = { dia: S.dia, contra: VISITANTES[Math.floor(S.dia / 7) % VISITANTES.length], nos: 0, eles: 0, fim: false };
  return S.jogo;
}
async function avisoDoJogo() {
  if ((QS.has('meses') && !QS.has('jogo')) || !ehDomingo() || S.jogoAvisado === S.dia) return;
  S.jogoAvisado = S.dia; save(); sfx('good');
  await say('Hoje é domingo, dia de jogo do América contra o ' + jogoDeHoje().contra + '! Vamos torcer no campo?', { who: 'PAPALECO' });
}

// ---------- os jogadores ----------
function jogadorDeCampo(c, x, y, camisa, k, pele = '#c8905a') {
  const p = (Math.floor(T / 8) + k) % 2, O = '#24243a';
  disc(c, x, y, 4, 1, 'rgba(0,0,0,.2)');
  R(c, x - 3 + p, y - 4, 2, 4, '#f4f4f8'); R(c, x + 1 - p, y - 4, 2, 4, '#f4f4f8'); R(c, x - 4, y - 11, 8, 8, O); R(c, x - 3, y - 10, 6, 6, camisa);
  R(c, x - 3, y - 17, 7, 7, O); R(c, x - 2, y - 15, 5, 4, pele); R(c, x - 2, y - 16, 5, 2, k % 3 ? '#24181a' : '#6a4028');
}
// onze de cá e onze de lá seria gente demais para a telinha: cinco de cada lado
function partidaDeDomingo(c, x, y, w, h) {
  const PELES_DO_JOGO = ['#c8905a', '#eabf9c', '#85522f', '#d29a6e', '#57341f'], bolaX = x + w / 2 + Math.sin(T / 47) * (w / 2 - 14), bolaY = y + h / 2 + Math.sin(T / 23) * (h / 2 - 8);
  for (let i = 0; i < 10; i++) {
    const nosso = i < 5, baseX = x + 12 + ((i % 5) * 2 + (nosso ? 0 : 1)) * (w - 24) / 10, baseY = y + 12 + ((i * 7) % 4) * (h - 14) / 4;
    const jx = baseX + (bolaX - baseX) * .35 + Math.sin(T / 19 + i * 2) * 5, jy = baseY + (bolaY - baseY) * .3 + Math.cos(T / 17 + i) * 3;
    jogadorDeCampo(c, Math.round(jx), Math.round(jy), nosso ? '#2a9a5a' : '#f2c230', i, PELES_DO_JOGO[(i * 3) % 5]);
  }
  jogadorDeCampo(c, x + 6, Math.round(y + h / 2 + Math.sin(T / 23) * 8), '#3a6ad0', 11); jogadorDeCampo(c, x + w - 6, Math.round(y + h / 2 - Math.sin(T / 23) * 8), '#c8303a', 12);
  disc(c, Math.round(bolaX), Math.round(bolaY), 3, 3, '#24243a'); disc(c, Math.round(bolaX), Math.round(bolaY), 2, 2, '#ffffff');
}

// ---------- no campo, por dentro: o jogo rolando e o placar ----------
const campoSemJogo = campoDoAmerica;
campoDoAmerica = function (c, t) {
  campoSemJogo(c, t);
  if (!S || !ehDomingo()) return;
  const j = jogoDeHoje(), s = 'AMÉRICA ' + j.nos + ' X ' + j.eles + ' VISITANTE', w = Font.width(s) + 10;
  R(c, 235 - w, 26, w + 2, 14, '#24243a'); R(c, 236 - w, 27, w, 12, '#f4f4f8'); Font.draw(c, s, 241 - w, 29, '#24243a');   // à direita: as cabeças não tampam
  partidaDeDomingo(c, 4, 58, 232, 30);
};

// ---------- no campo: torcer e entrar com o time ----------
async function assistirAoJogo() {
  const j = jogoDeHoje(), quem = 'PAPALECO';
  if (j.fim) { await say('O jogo de hoje já acabou: América ' + j.nos + ' a ' + j.eles + '. Domingo que vem tem mais!', { who: quem }); return; }
  await say('Domingo é dia de jogo! Hoje é América contra ' + j.contra + '.', { who: quem });
  for (let lance = 0; lance < 3; lance++) {
    await choose(['Gritar "vai!"', 'Bater palma', 'Abanar a bandeirinha'], { cols: 1, rows: 3, prompt: 'O América vem atacando!' });
    const sorte = Math.random();
    if (sorte < .55) { j.nos++; sfx('good'); burst('star', 5, 120, 60); await say(pick(['GOOOL do América! Ela pulou no colo do papai.', 'GOOOL! A torcida levantou e ela gritou junto.', 'É gol! Ela bateu palma antes de todo mundo.'])); }
    else if (sorte < .7) { j.eles++; await say('Gol do ' + j.contra + '. Ela fez um bico de dar dó.'); }
    else await say(pick(['Na trave! Uuuuuh!', 'O goleiro pegou. Ela aplaudiu o goleiro mesmo assim.', 'Para fora! A bola foi parar na arquibancada.']));
  }
  if (j.nos <= j.eles) { j.nos = j.eles + 1; sfx('good'); burst('star', 6, 120, 60); await say('No último minuto... GOL do América! Virada de domingo!'); }
  j.fim = true; save();
  await say('Fim de jogo: América ' + j.nos + ', ' + j.contra + ' ' + j.eles + '.', { who: 'MAMALECA' });
  add({ diversao: 24, carinho: 12, sono: -5 }); marcar('brinquedo'); await rewardStars('jogo', 3);
}
async function entrarComOTime() {
  await say('Ela entrou em campo de mãos dadas com o capitão, de uniforme verde que ia até o pé.');
  await say('Posou para a foto do time e não quis mais sair de lá.', { who: 'MAMALECA' });
  add({ diversao: 14, carinho: 8 }); burst('heart', 4, place.lx, 60); sfx('good');
}
const campoDeSempre = PLACES.campo;
PLACES.campo = async function () {
  const lista = PONTOS.campo.acoes, hoje = ehDomingo() ? [['Assistir ao jogo', assistirAoJogo], ['Entrar com o time', entrarComOTime]] : [];
  lista.unshift(...hoje);
  try { await campoDeSempre(); } finally { lista.splice(0, hoje.length); }
};

// ---------- no mapa: domingo o campo está cheio ----------
const transitoSemJogo = drawTransito;
drawTransito = function (c, left, top, frente, corte) {
  if (!frente && ehDomingo()) {
    const x = TOWN.campo.x * 16, y = TOWN.campo.y * 16, w = TOWN.campo.w * 16, h = TOWN.campo.h * 16 - 6;
    if (x + w > left && x < left + 240 && y + h > top - 30 && y < top + EX + 140) {
      partidaDeDomingo(c, x, y, w, h);
      const s = 'HOJE TEM JOGO!', sw = Font.width(s) + 8, px = x + (w >> 1) - (sw >> 1); R(c, px - 1, y - 17, sw + 2, 14, '#24243a'); R(c, px, y - 16, sw, 12, '#2a7a4a'); Font.draw(c, s, px + 4, y - 14, '#ffffff');
    }
  }
  transitoSemJogo(c, left, top, frente, corte);
};
