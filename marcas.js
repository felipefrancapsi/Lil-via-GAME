'use strict';
// ===== A marca de cada casa (o que só acontece lá), as brincadeiras novas e o álbum da família =====

// quem brinca numa casa ganha o selo dela no álbum (conta um por dia)
function selo(casa) {
  if (String(casa).startsWith('bisa_')) casa = 'bisavo';   // a cozinha e a costura também são a casa da Bisa
  if (!S || !FAMILIAS.some(f => f.id === casa)) return;
  const L = S.selos || (S.selos = {}), v = L[casa] || (L[casa] = { n: 0, dia: -1 });
  if (v.dia !== S.dia) { v.n++; v.dia = S.dia; save(); }
}
function seta(c, x, y, dir, cor) {
  for (let k = 0; k < 6; k++) { if (dir === 'up') R(c, x - k, y - 3 + k, k * 2 + 1, 1, cor); else R(c, x + (dir === 'left' ? k - 3 : 3 - k), y - k, 1, k * 2 + 1, cor); }
}
async function depoisDeBrincar(fx) { add(Object.assign({}, fx)); selo(place.bg); await flushAch(); await conferirDesejo(); }

// ---------- ligar os pontos: serve para a costura e para as estrelas ----------
async function ligarPontos({ titulo, fundo, pontos, cor, aberto, dica }) {
  let i = 0;
  return rodada(c => {
    fundo(c); Font.draw(c, titulo, 8, 5, '#fff8e0');
    for (let k = 1; k < i; k++) linha(c, pontos[k - 1], pontos[k], cor);
    if (i === pontos.length && !aberto) linha(c, pontos[i - 1], pontos[0], cor);
    pontos.forEach(([x, y], k) => {
      const r = k === i ? 4 + ((T >> 3) & 1) : 3;
      disc(c, x, y, r + 1, r + 1, '#24243a'); disc(c, x, y, r, r, k < i ? cor : k === i ? '#ffe060' : '#c8c8d8');
    });
    faixa(c, i === pontos.length ? 'Ficou lindo!' : dica, 'B: sair');
  }, async () => {
    while (i < pontos.length) {
      const e = await entrada(); if (e.k === 'b') return false;
      const [x, y] = pontos[i];
      if (e.k === 'a' || (e.x !== undefined && Math.hypot(e.x - x, e.y - y) < 18)) { tone(330 + i * 45, .12, 'triangle', .06); burst('star', 1, x, y); i++; }
    }
    sfx('good'); await wait(1400); return true;
  });
}
// o crochê é de memória: a Bisa mostra três pontos piscando, e se repete na mesma ordem (toque no ponto, ou setas e A)
async function pontosDeCabeca({ titulo, fundo, pontos, cor, aberto }) {
  let i = 0, aceso = -1, cursor = 0, setas = false, msg = '';
  return rodada(c => {
    fundo(c); Font.draw(c, titulo, 8, 5, '#fff8e0');
    for (let k = 1; k < i; k++) linha(c, pontos[k - 1], pontos[k], cor);
    if (i === pontos.length && !aberto) linha(c, pontos[i - 1], pontos[0], cor);
    pontos.forEach(([x, y], k) => {
      const r = k === aceso ? 6 : 3;
      disc(c, x, y, r + 1, r + 1, '#24243a'); disc(c, x, y, r, r, k === aceso ? '#ffe060' : k < i ? cor : '#c8c8d8');
      if (setas && k === cursor && aceso < 0) { R(c, x - 2, y - 11, 5, 3, '#d8306a'); R(c, x - 1, y - 8, 3, 2, '#d8306a'); }
    });
    faixa(c, msg, 'B: sair');
  }, async () => {
    while (i < pontos.length) {
      const fim = Math.min(pontos.length, i + 3), inicio = i;
      msg = 'Olhe a ordem...'; await wait(700);
      for (let k = inicio; k < fim; k++) { aceso = k; tone(330 + k * 45, .2, 'triangle', .06); await wait(520); aceso = -1; await wait(160); }
      msg = 'Sua vez! Toque na mesma ordem';
      while (i < fim) {
        const e = await entrada(); if (e.k === 'b') return false;
        let k = -1;
        if (e.x !== undefined) { const perto = pontos.map(([x, y], n) => [Math.hypot(e.x - x, e.y - y), n]).sort((a, b) => a[0] - b[0])[0]; if (perto[0] < 14) k = perto[1]; setas = false; }
        else if (e.k === 'a') { if (setas) k = cursor; else setas = true; }
        else if (e.k) { setas = true; cursor = (cursor + (e.k === 'left' || e.k === 'up' ? pontos.length - 1 : 1)) % pontos.length; }
        if (k < 0) continue;
        if (k === i) { tone(330 + i * 45, .12, 'triangle', .06); burst('star', 1, pontos[k][0], pontos[k][1]); i++; }
        else { sfx('miss'); msg = 'Ops! Vamos ver de novo'; i = inicio; await wait(800); break; }
      }
    }
    msg = 'Ficou lindo!'; sfx('good'); await wait(1400); return true;
  });
}
function linha(c, [x1, y1], [x2, y2], cor) {
  const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
  for (let k = 0; k <= n; k++) R(c, Math.round(x1 + (x2 - x1) * k / n), Math.round(y1 + (y2 - y1) * k / n), 2, 2, cor);
}

const FORMAS = {
  coracao: [[120, 42], [137, 27], [157, 30], [165, 48], [152, 68], [120, 96], [88, 68], [75, 48], [83, 30], [103, 27]],
  estrela: Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 19 : 44; return [Math.round(120 + Math.cos(a) * r), Math.round(62 + Math.sin(a) * r)]; }),
  casinha: [[86, 96], [86, 58], [120, 28], [154, 58], [154, 96], [130, 96], [130, 72], [110, 72], [110, 96]],
  pipa: [[120, 22], [154, 52], [120, 94], [86, 52]]
};
const NOME_FORMA = { coracao: 'um coração', estrela: 'uma estrela', casinha: 'uma casinha', pipa: 'uma pipa' };

async function costurar() {
  const f = sortear('costura', Object.keys(FORMAS));
  const pano = c => { R(c, 0, 0, W, 112, '#8a5a8a'); R(c, 34, 16, 172, 92, '#f4e6cc'); for (let x = 38; x < 202; x += 8) { R(c, x, 19, 4, 1, '#c8a878'); R(c, x, 104, 4, 1, '#c8a878'); } };
  if (!await ligarPontos({ titulo: 'COSTURA DA MAÍRA', fundo: pano, pontos: FORMAS[f], cor: '#d8405a', dica: 'Toque no ponto amarelo (ou A)' })) return;
  await say('A Maíra deu o nó e mostrou: ' + NOME_FORMA[f] + ' para o vestido da boneca!', { who: 'MAÍRA' });
  await depoisDeBrincar({ diversao: 20, carinho: 12 }); await rewardStars('costura', 3);
}
async function verEstrelas() {
  const f = sortear('constelacao', Object.keys(FORMAS));
  const ceu = c => {
    R(c, 0, 0, W, 112, '#141a48'); for (let k = 0; k < 40; k++) R(c, (k * 67) % W, 16 + (k * 29) % 92, 1, 1, (k + (T >> 4)) % 5 ? '#8a92c8' : '#ffffff');
    disc(c, 208, 24, 11, 11, '#f8f0c0'); disc(c, 203, 21, 9, 9, '#141a48');
  };
  await say('Olha quanta estrela! Vamos ligar uma por uma e ver que desenho aparece?', { who: 'TIA CARLA' });
  if (!await ligarPontos({ titulo: 'VER AS ESTRELAS', fundo: ceu, pontos: FORMAS[f], cor: '#ffe060', dica: 'Toque na estrela amarela (ou A)' })) return;
  await say('Apareceu ' + NOME_FORMA[f] + ' no céu! A Lilívia apontou e não quis mais parar de olhar.', { who: 'TIA CARLA' });
  await depoisDeBrincar({ diversao: 18, carinho: 14 }); await rewardStars('estrelas', 3);
}

// ---------- fazer um robô com o Tio Binho ----------
const PECAS_ROBO = [
  { nome: 'a cabeça', op: ['#c8d0e0', '#f0a0b8', '#90d8a0'] },
  { nome: 'o corpo', op: ['#5a9ae0', '#f0b030', '#a070d8'] },
  { nome: 'os pés', op: ['#4a4a5a', '#d85050', '#30a090'] }
];
function drawRobo(c, x, y, esc, ate, pisca) {
  const [h, b, p] = esc, pula = pisca ? ((T >> 3) & 1) * 3 : 0; y -= pula;
  if (ate > 2) {
    if (p === 0) for (const d of [-13, 13]) { disc(c, x + d, y - 6, 6, 6, PECAS_ROBO[2].op[0]); disc(c, x + d, y - 6, 2, 2, '#c8c8d8'); }
    else if (p === 1) for (const d of [-16, 6]) R(c, x + d, y - 8, 11, 8, PECAS_ROBO[2].op[1]);
    else for (const d of [-12, 12]) for (let k = 0; k < 4; k++) R(c, x + d - 5 + (k % 2) * 2, y - 10 + k * 3, 9, 2, PECAS_ROBO[2].op[2]);
  }
  if (ate > 1) { const cor = PECAS_ROBO[1].op[b]; R(c, x - 20, y - 46, 40, 36, '#24243a'); R(c, x - 19, y - 45, 38, 34, cor); R(c, x - 11, y - 38, 22, 12, '#24243a'); for (let k = 0; k < 3; k++) R(c, x - 8 + k * 7, y - 35, 4, 4, pisca && (T >> 2) % 3 === k ? '#ffffff' : ['#f85050', '#f8d040', '#50e070'][k]); R(c, x - 28, y - 42 + (pisca && (T >> 3) & 1 ? -5 : 0), 8, 22, cor); R(c, x + 20, y - 42 + (pisca && (T >> 3) & 1 ? 0 : -5), 8, 22, cor); }
  const cor = PECAS_ROBO[0].op[h]; R(c, x - 17, y - 76, 34, 30, '#24243a'); R(c, x - 16, y - 75, 32, 28, cor);
  if (h === 1) disc(c, x, y - 75, 14, 7, cor); if (h === 2) { R(c, x - 1, y - 86, 2, 11, '#24243a'); disc(c, x, y - 87, 3, 3, pisca && (T >> 3) & 1 ? '#ffe060' : '#f85050'); } else { R(c, x - 21, y - 66, 4, 9, '#8a8aa0'); R(c, x + 17, y - 66, 4, 9, '#8a8aa0'); }
  for (const d of [-8, 8]) { disc(c, x + d, y - 64, 5, 5, '#ffffff'); disc(c, x + d, y - 64, 2, 2, '#24243a'); }
  R(c, x - 7, y - 54, 14, 3, '#24243a');
}
async function montarRobo() {
  const esc = [0, 0, 0]; let parte = 0, pronto = false;
  await say('Vamos montar um robô? Você escolhe as peças e eu aperto os parafusos!', { who: 'TIO BINHO' });
  const fez = await rodada(c => {
    R(c, 0, 0, W, 112, '#d8e8f4'); R(c, 0, 96, W, 16, '#a89878'); Font.draw(c, 'FÁBRICA DE ROBÔ', 8, 5, '#24436a');
    drawRobo(c, 120, 102, esc, parte + 1, pronto);
    if (!pronto) { const y = [38, 72, 94][parte]; for (const [x, d] of [[58, 'left'], [182, 'right']]) { disc(c, x, y, 13, 13, '#e8407a'); seta(c, x, y, d, '#ffffff'); } }
    faixa(c, pronto ? 'Bip, bip! O robô ligou!' : 'Escolha ' + PECAS_ROBO[parte].nome + '. A: encaixar', 'B: sair');
  }, async () => {
    for (; parte < 3;) {
      const e = await entrada(); if (e.k === 'b') return false;
      let d = e.k === 'left' ? -1 : e.k === 'right' ? 1 : 0, ok = e.k === 'a';
      if (e.x !== undefined && e.y < 112) { if (e.x < 90) d = -1; else if (e.x > 150) d = 1; else ok = true; }
      if (d) { esc[parte] = (esc[parte] + d + 3) % 3; sfx('ok'); }
      if (ok) { tone(220 + parte * 110, .2, 'square', .05); burst('star', 3, 120, 60); if (parte === 2) break; parte++; }
    }
    pronto = true; for (let k = 0; k < 10; k++) { tone([523, 659, 784, 1046][k % 4], .12, 'square', .04); await wait(230); }
    return true;
  });
  if (!fez) return;
  await say('O robô dançou e a Lilívia imitou o "bip, bip!". O Tio Binho quer um igual no escritório.', { who: 'TIO BINHO' });
  await depoisDeBrincar({ diversao: 24, carinho: 10, sono: -3 }); await rewardStars('robo', 3);
}

// ---------- cuidar das plantas com a Vovó Sil e o Vovô Ivo ----------
function drawVaso(c, x, nivel, sede) {
  const chao = 100;
  R(c, x - 15, chao - 20, 30, 20, '#c8683a'); R(c, x - 18, chao - 24, 36, 6, '#e08050');
  const h = 14 + nivel * 16, murcha = nivel === 0;
  R(c, x - 1, chao - 24 - h, 3, h, '#3a8a40');
  for (const s of [-1, 1]) disc(c, x + s * 8, chao - 30 - nivel * 5 + (murcha ? 4 : 0), 7, 3, murcha ? '#a0a050' : '#50b050');
  if (nivel >= 2) { const y = chao - 26 - h; for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 + T / 60; disc(c, x + Math.cos(a) * 7, y + Math.sin(a) * 7, 5, 5, '#f878a8'); } disc(c, x, y, 4, 4, '#ffe060'); }
  if (sede) { const y = 14 + ((T >> 3) & 1) * 2; disc(c, x, y + 8, 6, 6, '#48a8f0'); R(c, x - 2, y - 1, 4, 5, '#48a8f0'); R(c, x - 3, y + 5, 2, 3, '#d0ecff'); }
}
async function regarPlantas() {
  const X = [60, 120, 180], nivel = [0, 0, 0]; let sede = Math.floor(Math.random() * 3), sel = 1, pingo = 0, msg = '';
  await say('Vem cuidar das plantas com a gente! Quem está com sede mostra uma gotinha.', { who: 'VOVÓ SIL' });
  const fez = await rodada(c => {
    R(c, 0, 0, W, 112, '#c8ecf8'); R(c, 0, 100, W, 12, '#8ac860');
    X.forEach((x, k) => drawVaso(c, x, nivel[k], k === sede && msg === ''));
    const rx = X[sel] - 20, ry = 34; R(c, rx - 9, ry, 18, 14, '#5a7ae0'); R(c, rx + 8, ry + 3, 12, 4, '#5a7ae0'); R(c, rx - 13, ry + 2, 4, 10, '#3a52a8');
    if (pingo) for (let k = 0; k < 6; k++) R(c, rx + 20 + (k % 3) * 2, ry + 8 + ((T * 2 + k * 9) % 34), 2, 4, '#48a8f0');
    faixa(c, msg || 'Toque em quem está com sede', 'B: sair');
  }, async () => {
    for (; nivel.some(n => n < 2);) {
      const e = await entrada(); if (e.k === 'b') return false;
      let regar = e.k === 'a';
      if (e.k === 'left') sel = Math.max(0, sel - 1); if (e.k === 'right') sel = Math.min(2, sel + 1);
      if (e.x !== undefined && e.y < 112) { sel = X.reduce((m, x, k) => Math.abs(x - e.x) < Math.abs(X[m] - e.x) ? k : m, 0); regar = true; }
      if (!regar) { sfx('ok'); continue; }
      if (sel !== sede) { msg = 'Essa não quer água. Ache a gotinha!'; sfx('back'); await wait(900); msg = ''; continue; }
      pingo = 1; tone(700, .3, 'sine', .05); await wait(700); pingo = 0; nivel[sel]++; sfx('good'); burst('heart', 2, X[sel], 50);
      const faltam = [0, 1, 2].filter(k => nivel[k] < 2), outras = faltam.filter(k => k !== sel); sede = pick(outras.length ? outras : faltam.length ? faltam : [sel]);
    }
    msg = 'Todas floridas!'; await wait(1500); return true;
  });
  if (!fez) return;
  await say(sortear('plantas', ['Que mãozinha boa para planta! Florou tudo.', 'Olha só essas flores! Vou tirar foto para a família toda ver.']), { who: 'VOVÓ SIL' });
  await depoisDeBrincar({ diversao: 20, carinho: 16, higiene: -5 }); await rewardStars('plantas', 3);
}

// ---------- cantar na igreja com a Bisa: ela puxa, a gente repete (melodias originais) ----------
const TONS_LOUVOR = [{ x: 90, f: 262, cor: '#e85060', k: 'left' }, { x: 140, f: 330, cor: '#f0b030', k: 'up' }, { x: 190, f: 392, cor: '#4a90e0', k: 'right' }];
async function cantarNaIgreja() {
  let acesa = -1, msg = '', saiu = false;
  await say('Vamos cantar os louvores que eu cantava na igreja com o Biso? Eu puxo e vocês repetem.', { who: 'BISA' });
  const fez = await rodada(c => {
    R(c, 0, 0, W, 112, '#5a4a7a');
    for (const x of [34, 214]) { disc(c, x, 30, 14, 14, '#f8d878'); R(c, x - 14, 30, 29, 40, '#f8d878'); R(c, x - 1, 18, 2, 52, '#5a4a7a'); R(c, x - 14, 42, 29, 2, '#5a4a7a'); }
    R(c, 139, 6, 3, 22, '#f8f0d0'); R(c, 132, 12, 17, 3, '#f8f0d0');
    retrato(c, 'bisavo', 34, 108, 1.5);
    TONS_LOUVOR.forEach((n, i) => { const on = acesa === i, r = on ? 22 : 18; disc(c, n.x + 0, 66, r + 2, r + 2, '#24243a'); disc(c, n.x, 66, r, r, on ? '#ffffff' : n.cor); seta(c, n.x, 66, n.k, '#24243a'); if (on) { disc(c, n.x - 2, 39, 3, 2, '#ffe060'); R(c, n.x + 1, 28, 2, 12, '#ffe060'); R(c, n.x + 3, 28, 4, 3, '#ffe060'); } });
    faixa(c, msg, 'B: sair');
  }, async () => {
    const vigia = k => { if (k === 'b') saiu = true; else waiters.push(vigia); };   // B durante a música
    const toca = async i => { acesa = i; tone(TONS_LOUVOR[i].f, .34, 'triangle', .08); await wait(380); acesa = -1; await wait(120); };
    for (const tam of [2, 3, 4]) {
      const frase = Array.from({ length: tam }, () => Math.floor(Math.random() * 3));
      for (let erros = 0; ;) {
        msg = 'Ouça a Bisa...'; waiters.push(vigia); await wait(600); for (const i of frase) { if (saiu) break; await toca(i); }
        const k = waiters.indexOf(vigia); if (k >= 0) waiters.splice(k, 1); if (saiu) return false;
        msg = 'Sua vez! Toque nas mesmas cores'; let certo = true;
        for (const alvo of frase) {
          let i = -1; while (i < 0) { const e = await entrada(); if (e.k === 'b') return false; i = e.x !== undefined ? TONS_LOUVOR.findIndex(n => Math.hypot(e.x - n.x, e.y - 66) < 26) : TONS_LOUVOR.findIndex(n => n.k === e.k); }
          await toca(i); if (i !== alvo) { certo = false; break; }
        }
        if (certo) { msg = 'Que voz bonita!'; sfx('good'); burst('heart', 3, 120, 50); await wait(900); break; }
        if (++erros >= 2) { msg = 'Cantando junto também vale!'; await wait(1100); break; }
        msg = 'Quase! Ouça de novo.'; await wait(900);
      }
    }
    return true;
  });
  if (!fez) return;
  await say('A Bisa enxugou o olho e disse: "Essa menina canta com o coração. O Biso ia amar ouvir."', { who: 'BISA' });
  await depoisDeBrincar({ diversao: 18, carinho: 26 }); await rewardStars('louvor', 3);
}

// ---------- o carrinho de controle remoto, para ela e o Benício ----------
function criancaNoCarro(c, x, y, pele, cabelo, laco) {
  disc(c, x, y, 8, 8, pele); disc(c, x, y - 5, 8, 4, cabelo); R(c, x - 8, y - 6, 16, 3, cabelo);
  R(c, x - 4, y - 1, 2, 3, '#24243a'); R(c, x + 2, y - 1, 2, 3, '#24243a'); R(c, x - 2, y + 4, 5, 1, '#a03048');
  if (laco) { disc(c, x - 5, y - 9, 3, 2, laco); disc(c, x + 1, y - 9, 3, 2, laco); R(c, x - 3, y - 10, 3, 3, '#ffffff'); }
  R(c, x - 6, y + 8, 12, 8, laco || '#f0803c');
}
function drawCarroBrinquedo(c, x, y, anda) {
  criancaNoCarro(c, x - 10, y - 22, '#e9b894', '#4a281a', '#f878a8');
  criancaNoCarro(c, x + 10, y - 22, '#f0cfb4', '#6a4a30');
  R(c, x - 25, y - 12, 50, 14, '#24243a'); R(c, x - 24, y - 11, 48, 12, '#e84a5a'); R(c, x - 24, y - 11, 48, 3, '#f88090');
  R(c, x + 22, y - 7, 4, 4, '#ffe060'); R(c, x - 27, y - 22, 2, 12, '#24243a'); disc(c, x - 26, y - 23, 2, 2, '#ffe060');
  for (const d of [-15, 15]) { disc(c, x + d, y + 3, 7, 7, '#24243a'); disc(c, x + d, y + 3, 3, 3, anda && (T >> 2) & 1 ? '#ffffff' : '#c8c8d8'); }
}
async function carrinhoDeControle() {
  const car = { x: 70, y: 88 }, E = Array.from({ length: 6 }, (_, k) => ({ x: 44 + (k % 3) * 76 + Math.floor(Math.random() * 30) - 15, y: (k < 3 ? 46 : 94) + Math.floor(Math.random() * 10) - 5, v: true }));
  await say(curStage() === 0 ? 'Cabem os dois! Vai bem devagarinho, com a Mamaleca segurando do lado.' : 'Cabem os dois! Pode ligar o controle remoto, que eu quero passear!', { who: curStage() === 0 ? 'TIA RAYSSA' : 'BENÍCIO' });
  let saiu = false, alvo = null, anda = false;
  const fez = await rodada(c => {
    R(c, 0, 0, W, 112, '#8ad070'); R(c, 0, 0, W, 30, '#b8e4f8'); for (let x = 0; x < W; x += 16) { R(c, x + 2, 20, 8, 16, '#f4f0e0'); } R(c, 0, 26, W, 3, '#e0d8c0');
    for (let k = 0; k < 24; k++) R(c, (k * 41) % W, 36 + (k * 23) % 74, 3, 2, '#70b858');
    E.forEach(s => s.v && Font.draw(c, '★', s.x - 3, s.y - 4 + ((T >> 3) & 1), '#f8b020'));
    drawCarroBrinquedo(c, Math.round(car.x), Math.round(car.y), anda);
    faixa(c, 'Controle: setas ou toque. ★ ' + E.filter(s => !s.v).length + '/' + E.length, 'B: sair');
  }, async () => {
    const tecla = k => { if (k === 'b') saiu = true; else waiters.push(tecla); }; waiters.push(tecla);
    tapHandler = (x, y) => { if (y < 112) alvo = { x, y }; };
    while (!saiu && E.some(s => s.v)) {
      await wait(30);
      let dx = (held.right ? 1 : 0) - (held.left ? 1 : 0), dy = (held.down ? 1 : 0) - (held.up ? 1 : 0);
      if (dx || dy) alvo = null; else if (alvo) { const ax = alvo.x - car.x, ay = alvo.y - car.y, d = Math.hypot(ax, ay); if (d < 3) alvo = null; else { dx = ax / d; dy = ay / d; } }
      anda = !!(dx || dy); car.x = clamp(car.x + dx * 2, 28, W - 28); car.y = clamp(car.y + dy * 2, 44, 100);
      E.forEach(s => { if (s.v && Math.abs(s.x - car.x) < 26 && Math.abs(s.y - (car.y - 10)) < 20) { s.v = false; tone(600 + E.filter(q => !q.v).length * 80, .12, 'square', .05); burst('star', 3, s.x, s.y); } });
    }
    const i = waiters.indexOf(tecla); if (i >= 0) waiters.splice(i, 1);
    anda = false; if (!saiu) { sfx('good'); await wait(900); }
    return !saiu;
  });
  if (!fez) return;
  await say('Vrum! Bi-bi! Os dois pegaram todas as estrelas e não queriam descer do carrinho.', { who: 'TIA RAYSSA' });
  await depoisDeBrincar({ diversao: 30, carinho: 10, sono: -4 }); await rewardStars('carrinho', 3);
}

// ---------- as famílias: uma página no álbum e uma marca para cada ----------
// m: [rótulo no menu, quem (na casa), ação que já existe ou função nova]
const FAMILIAS = [
  { id: 'voinha', t: 'Voinha e Voinho', g: ['voinha', 'wandinho'], m: [['Cozinhar', 'VOINHA EDNA', 'Cozinhar!']] },
  { id: 'bisavo', t: 'Bisa', g: ['bisavo'], m: [['Quadro do Biso'], ['Rezar'], ['Cantar na igreja']] },
  { id: 'jhow', t: 'Padrinhos', g: ['jhow', 'marina', 'perola', 'pedro'], m: [['Bênção', 'PADRINHO JHOW', 'Pedir a bênção']] },
  { id: 'rayssa', t: 'Casa do Benício', g: ['rayssa', 'phelipe', 'benicio'], m: [['Carrinho', 'BENÍCIO', carrinhoDeControle]] },
  { id: 'kadu', t: 'Casa da Dudinha', g: ['kadu', 'carol', 'dudinha'], m: [['Cabaninha', 'TIO KADU', 'Cabaninha']] },
  { id: 'thamirez', t: 'Thamirez e Bruno', g: ['thamirez', 'bruno'], m: [['Fazer doces', 'TITIA THAMIREZ', 'Fazer doces']] },
  { id: 'nany', t: 'Nany e Maciel', g: ['nany', 'maciel'], m: [['Fazer açaí', 'TIA NANY', 'Fazer açaí']] },
  { id: 'tia_te', t: 'Tia Tê e Fábio', g: ['tia_te', 'fabio'], m: [['Chapéu seletor', 'TIA TÊ', 'Chapéu seletor']] },
  { id: 'bar', t: 'Edilene e Magal', g: ['edilene', 'magal'], m: [['História do Zé', 'TIA EDILENE', 'História do Zé']] },
  { id: 'edilene', t: 'Miguel e Rafa', g: ['miguel', 'rafa'], m: [['Coxinhas', 'RAFA', 'Enrolar coxinha']] },
  { id: 'casaedson', t: 'Tio Edson e família', g: ['edson', 'iraides', 'isabela', 'edicao', 'nathalia', 'guilherme', 'antonela'], m: [['Churrasco', 'TIO EDSON', 'Churrasquinho']] },
  { id: 'academia', t: 'Petrous e Estela', g: ['petrous', 'estela', 'pietro'], m: [['Levantar peso', 'TIO PETROUS', 'Levantar peso']] },
  { id: 'casaamalia', t: 'Matheus e Amália', g: ['matheus', 'amalia', 'mary', 'luna'], m: [['Loja', 'TIO MATHEUS', 'Brincar de loja']] },
  { id: 'dede', t: 'Tio Dedê', g: ['dede'], m: [['Trilha de moto', 'TIO DEDÊ', 'Trilha de moto']] },
  { id: 'napoliana', t: 'Tia Napoliana', g: ['napoliana', 'marcio', 'leticia', 'larissa'], m: [['Café da tarde', 'TIA NAPOLIANA', 'Café da tarde']] },
  { id: 'vovosil', t: 'Vovó Sil e Vovô Ivo', g: ['vovo_sil', 'vovo_ivo', 'lessi'], m: [['Plantas', 'VOVÓ SIL', regarPlantas]] },
  { id: 'simone', t: 'Tia Simone', g: ['simone', 'maira', 'maiara', 'laika'], m: [['Costura', 'MAÍRA', costurar]] },
  { id: 'nana', t: 'Naná e Silas', g: ['nana', 'silas', 'aninha', 'malu'], m: [['Festa do chá', 'MADRINHA NANÁ', 'Festa do chá']] },
  { id: 'binho', t: 'Binho e Carla', g: ['binho', 'carla'], m: [['Estrelas', 'TIA CARLA', verEstrelas], ['Robô', 'TIO BINHO', montarRobo]] },
  { id: 'casaro', t: 'Rô, Ju e Pedrão', g: ['ro', 'ju', 'pedrao'], m: [['Arremessar', 'PEDRÃO', 'Arremessar juntos']] },
  { id: 'agnaldo', t: 'Tio Agnaldo', g: ['agnaldo'], m: [['Desfile', 'TIO AGNALDO', 'Desfile de moda']] },
  { id: 'pouso', t: 'Ana Alice e Regiane', g: ['anaalice', 'regiane'], m: [['Balé', 'ANA ALICE', 'Aula de balé']] }
];
// as marcas da casa em que estamos, prontas para o menu: [rótulo com estrela, como fazer]
function marcasDaCasa(pessoas) {
  const f = FAMILIAS.find(x => x.id === place.bg); if (!f) return [];
  return f.m.map(([rot, who, acao]) => {
    const p = pessoas.find(q => q.who === who) || { who };
    if (typeof acao === 'function') return ['★ ' + rot, async () => { await acao(); }];
    const a = (p.a || []).concat(MAIS_ACOES[who] || []).find(x => x[0] === acao);
    return a ? ['★ ' + rot, () => fazerAcao(p, a)] : null;
  }).filter(Boolean);
}

// ---------- o álbum da família ----------
async function albumDaFamilia() {
  let i = 0; const n = FAMILIAS.length;
  A = { nopanel: true };
  await rodada(c => {
    const f = FAMILIAS[i], v = (S.selos || {})[f.id], tem = FAMILIAS.filter(x => (S.selos || {})[x.id]).length, k = f.g.length <= 2 ? 1.45 : f.g.length <= 4 ? 1.3 : 0.95;
    R(c, 0, 0, W, 160, '#4a3a86'); R(c, 4, 20, 232, 122, '#fffaf0'); R(c, 4, 20, 232, 3, '#e8c8a0');
    Font.draw(c, f.t.toUpperCase(), 8, 7, '#ffffff'); const pg = (i + 1) + '/' + n; Font.draw(c, pg, 232 - Font.width(pg), 7, '#f8d95e');
    R(c, 10, 100, 220, 3, '#d8b890'); f.g.forEach((id, j) => {   // os bebês entram menores, na proporção de quem está de pé
      const pm = PEER_MODEL[id], bebe = pm && stageOf(Math.max(0, ageM() + pm.dage)) < 2;
      retrato(c, id, Math.round(120 + (j - (f.g.length - 1) / 2) * Math.min(62, 208 / f.g.length)), 101, bebe ? k * 0.62 : k);
    });
    if (v) { disc(c, 214, 40, 15, 15, '#c88a10'); disc(c, 214, 40, 13, 13, '#f8d040'); Font.draw(c, '★', 211, 36, '#ffffff'); }
    Font.draw(c, 'Só aqui: ' + f.m.map(x => x[0]).join(', '), 10, 108, '#b0306a');
    Font.draw(c, v ? 'Brincamos aqui ' + v.n + (v.n === 1 ? ' vez' : ' vezes') : 'Ainda sem selo. Vamos visitar?', 10, 120, '#303040');
    Font.draw(c, 'Selos: ' + tem + ' de ' + n, 10, 132, '#8a5a9a');
    seta(c, 11, 152, 'left', '#d8d0f0'); seta(c, 21, 152, 'right', '#d8d0f0'); Font.draw(c, 'virar a página', 30, 149, '#d8d0f0'); Font.draw(c, 'B: voltar', 232 - Font.width('B: voltar'), 149, '#d8d0f0');
  }, async () => {
    for (; ;) {
      const e = await entrada(); if (e.k === 'b') return;
      const d = e.k === 'left' || e.k === 'up' ? -1 : e.k === 'right' || e.k === 'down' || e.k === 'a' ? 1 : e.x !== undefined ? (e.x < 120 ? -1 : 1) : 0;
      if (d) { i = (i + d + n) % n; sfx('ok'); }
    }
  });
  A = {};
}
