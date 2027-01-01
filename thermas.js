'use strict';
// ===== Olímpia: o Thermas dos Laranjais, parque de águas quentinhas (desenho próprio, sem logotipo) =====
// no mapa: o parque inteiro, com as piscinas, os toboáguas e os pés de laranja
PREDIOS.laranjais = function (c, x, y) {
  const px = x - 64, py = y - 42, w = 176, h = 72;
  R(c, px - 2, py - 2, w + 4, h + 4, '#24243a'); R(c, px, py, w, h, '#f0dcae');
  disc(c, px + 46, py + 40, 40, 24, '#2a8ac8'); disc(c, px + 46, py + 39, 37, 22, '#5ac0ee'); for (let i = 0; i < 6; i++) R(c, px + 20 + i * 9, py + 30 + (i % 3) * 8, 7, 1, '#d8f4ff');   // piscina de ondas
  R(c, px + 94, py + 6, 76, 14, '#2a8ac8'); R(c, px + 94, py + 8, 76, 10, '#5ac0ee'); R(c, px + 156, py + 18, 14, 44, '#5ac0ee'); [110, 136].forEach(a => { disc(c, px + a, py + 13, 5, 4, '#f8d030'); disc(c, px + a, py + 13, 2, 1, '#5ac0ee'); });   // rio lento
  [['#f8d030', 0], ['#e8504a', 10], ['#8a5ac8', 20]].forEach(([cor, d]) => { R(c, px + 100 + d, py + 22, 3, 30, '#8a96a8'); for (let i = 0; i < 26; i++) R(c, px + 101 + d + i, py + 24 + i + Math.round(Math.sin(i / 4) * 3), 4, 3, cor); R(c, px + 97 + d, py + 20, 10, 3, cor); });   // toboáguas
  [[6, 8], [80, 10], [8, 66], [146, 62], [86, 62]].forEach(([a, b]) => { R(c, px + a - 1, py + b - 2, 3, 8, '#7a4a30'); disc(c, px + a, py + b - 6, 7, 6, '#2f8a50'); [[-3, -7], [2, -4], [3, -9]].forEach(([u, v]) => R(c, px + a + u, py + b + v, 2, 2, '#f89820')); });
  [['#e8504a', 24, 62], ['#3a8ae0', 56, 66]].forEach(([cor, a, b]) => { R(c, px + a, py + b - 8, 1, 10, '#8a5a34'); for (let i = 0; i < 5; i++) R(c, px + a - i * 2, py + b - 10 + i, 1 + i * 4, 1, i % 2 ? '#ffffff' : cor); });
  placa(c, x, y, 'THERMAS DOS\nLARANJAIS');
};
// um pé de laranja carregado
function laranjeira(c, x, y) { R(c, x - 2, y - 8, 5, 9, '#7a4a30'); disc(c, x, y - 16, 12, 11, '#1f5a44'); disc(c, x, y - 17, 10, 9, '#3a9a48'); [[-6, -20], [3, -23], [6, -14], [-3, -12], [0, -18]].forEach(([a, b]) => disc(c, x + a, y + b, 2, 2, '#f89820')); }

// lá dentro: piscina de ondas, rio lento, toboágua (no mesmo lugar do escorregador do clube) e os laranjais
function drawThermas(c, t) {
  R(c, 0, 0, 240, 60, '#bfe6fa'); arcoNoCeu(c, 60, 70); disc(c, 112, 16, 8, 8, '#ffe066'); [[64, 14], [156, 12]].forEach(([x, y]) => { const xx = x + Math.sin(t / 90 + x) * 5; disc(c, xx, y, 11, 5, '#fff'); disc(c, xx + 9, y + 1, 8, 4, '#fff'); });
  R(c, 0, 40, 240, 72, '#86cf62'); [14, 44, 74].forEach(x => laranjeira(c, x, 48));
  // o toboágua gigante, lá no fundo
  R(c, 106, 14, 3, 40, '#8a96a8'); R(c, 118, 14, 3, 40, '#8a96a8'); for (let y = 20; y < 52; y += 7) R(c, 109, y, 9, 2, '#8a96a8'); R(c, 102, 11, 23, 5, '#e8504a'); R(c, 102, 11, 23, 2, '#f8d030');
  for (let i = 0; i < 40; i++) { const x = 100 - Math.round(Math.sin(i / 6) * 14) - (i >> 2), y = 15 + i; R(c, x, y, 6, 2, i % 8 < 4 ? '#f8d030' : '#f08a3c'); }
  R(c, 0, 52, 240, 34, '#2a8ac8'); R(c, 0, 55, 240, 31, '#5ac0ee');
  for (let i = 0; i < 18; i++) { const x = (i * 29 + Math.floor(t / 3)) % 250 - 6, y = 58 + (i % 4) * 7 + Math.round(Math.sin(t / 14 + i) * 2); R(c, x, y, 9, 1, '#e0f8ff'); R(c, x + 2, y - 1, 5, 1, '#e0f8ff'); }
  [[46, 66, '#f8d030'], [120, 76, '#e8504a'], [70, 80, '#8a5ac8']].forEach(([x, y, cor], i) => { const yy = y + Math.round(Math.sin(t / 18 + i * 2)); disc(c, x, yy, 9, 5, cor); disc(c, x, yy - 1, 4, 2, '#5ac0ee'); });
  // o baldão: enche, vira e despeja
  const ciclo = t % 260, virou = ciclo > 210;
  R(c, 160, 22, 3, 50, '#8a96a8'); R(c, 146, 22, 16, 3, '#8a96a8');
  if (virou) { R(c, 134, 20, 18, 12, '#d87818'); R(c, 134, 30, 18, 3, '#f8d030'); for (let i = 0; i < 26; i++) { const k = (i * 7 + t * 2) % 40; R(c, 130 + (i % 9) * 2 - (k >> 3), 33 + k, 2, 4, i % 3 ? '#8ad8f8' : '#e0f8ff'); } }
  else { R(c, 140, 25, 16, 14, '#d87818'); R(c, 138, 24, 20, 3, '#f8d030'); R(c, 142, 30, 12, 2, '#f8d030'); R(c, 140, 25, 16, 2, '#5ac0ee'); }
  R(c, 0, 86, 240, 26, '#f0dcae'); for (let i = 0; i < 240; i += 16) R(c, i, 86, 1, 26, '#dcc690');
  R(c, 222, 10, 4, 76, '#8a96a8'); R(c, 234, 10, 4, 76, '#8a96a8'); for (let y = 18; y < 84; y += 8) R(c, 224, y, 12, 2, '#8a96a8'); R(c, 212, 8, 28, 5, '#8a5ac8');
  for (let i = 0; i < 72; i++) { const x = 216 - i, y = 12 + i * 0.75; R(c, x, y, 3, 9, '#2ab8a8'); R(c, x, y, 3, 2, '#8a5ac8'); R(c, x, y + 8, 3, 2, '#8a5ac8'); }
  const n = 'THERMAS DOS LARANJAIS', w = Font.width(n) + 8; placaNoAlto(c, 13, () => { R(c, 2, 1, w, 12, '#d87818'); Font.draw(c, n, 6, 3, '#ffffff'); });
}

// ---------- o passeio ----------
PLACES.laranjais = async function () {
  place.actors = [actor('papaleco', 34), actor('mamaleca', 94)]; place.lx = 186;
  [{ swim: 'regata', top: '#ffffff', bottom: '#d87818' }, { swim: 'maio', top: '#2a8ac8' }].forEach((r, i) => Object.assign(place.actors[i], r, { shoe: '#e8a040' })); place.boia = false; place.escorrega = null;
  await say('O Thermas dos Laranjais! Água quentinha, onda, toboágua e cheiro de laranja no ar.', { who: 'MAMALECA' });
  add({ diversao: 16 });
  const agua = (txt, who, boia) => async () => { place.boia = !!boia; comecarAnim('perto', who); sfx('splash'); passar(15); add({ diversao: 26, higiene: 6, sono: -6, carinho: 6 }); place.cena = { obj: 'piscina', t0: T }; await say(txt, { who }); place.boia = false; place.anim = null; place.cena = null; };
  await comQuem([
    { t: 'Papaleco', who: 'PAPALECO', semExtras: true, a: [
      ['Piscina de ondas', agua('Lá vem a onda... No colo do papai, ela subiu, desceu e gargalhou. Praia sem mar!', 'PAPALECO')],
      ['Rio lento', agua('De boia no rio lento, a água levando devagarinho. Ela quase cochilou.', 'PAPALECO', true)],
      ['Toboágua', async () => {
        place.escorrega = T; sfx('grow'); passar(10); add({ diversao: 30, carinho: 8 });
        await say(curStage() < 2 ? 'No colo do Papaleco, no toboágua dos pequenos, bem devagar... Tchibum!' : 'No toboágua dos pequenos: Uiiiii! Tchibum! "De novo!"', { who: 'PAPALECO' });
        place.escorrega = null; sfx('splash'); burst('star', 5, 150, 70);
      }],
      ['Baldão', agua('O baldão virou lá em cima e caiu água para todo lado. O Papaleco levou a pior!', 'PAPALECO')],
      ['Olhar o gigante', 'De longe, eles olharam o toboágua gigante. "Esse é só para gente grande", disse o papai.', 'B']] },
    { t: 'Mamaleca', who: 'MAMALECA', semExtras: true, a: [
      ['Protetor solar', 'Protetor no nariz, na bochecha e no ombro. Ficou parecendo um bolinho com cobertura.', 'C'],
      ['Parquinho na água', 'No parquinho molhado, ela tentou pegar o esguicho com a mão.', 'B'],
      ['Suco de laranja', 'Suco geladinho, na terra dos laranjais. Metade no copo, metade no queixo.', 'F', 'f'],
      ['Sombra fresca', 'Na sombra, enrolada na toalha, no colo da mamãe.', 'R']] }
  ]);
  place.boia = false; place.escorrega = null;
};
Object.assign(CAR_DEST, { laranjais: [['PAPALECO', 'Hoje é dia de Thermas dos Laranjais, em Olímpia! Malas no carro!'], ['MAMALECA', 'Boia, toalha, protetor e chapéu. Não esqueci nada... eu acho.']] });
Object.assign(CAR_VOLTA, { laranjais: [['MAMALECA', 'Todo mundo com cheiro de cloro e cara de sono. Dia perfeito.'], ['PAPALECO', 'Perdi um chinelo no rio lento. Ele ainda deve estar dando voltas.']] });
Object.assign(CAR_CHEGADA, { laranjais: 'Chegamos em Olímpia! Lá do carro já dá para ver os toboáguas.' });
Object.assign(PLACE_NAMES, { laranjais: 'Thermas dos Laranjais (Olímpia)' });
DESEJOS.push(['v_laranjais', 'brincar na água quentinha']); JEITOS.esportista.de.v_laranjais = 2;
ACH.push(['laranjais', 'Peixinha de Olímpia']);
