'use strict';
// ===== Os vizinhos de verdade: a casa da Lívia (três casas acima) e a do Henry (três abaixo) =====
[['casa_livia', 'livia', 'Lívia', 'LÍVIA', '#fdeef2', '#c8506a', '#e8707a'], ['casa_henry', 'henry', 'Henry', 'HENRY', '#eaf4ec', '#3f7a8a', '#3f8a8a']].forEach(([id, quem, nome, placaNome, parede, telhado, cor]) => {
  PREDIOS[id] = (c, x, y) => { casaBase(c, x, y, parede, telhado); florzinhas(c, x + 3, y + 28); placa(c, x, y + 7, 'CASA ' + (quem === 'livia' ? 'DA' : 'DO') + '\n' + placaNome); };
  CAR_DEST[id] = [['PAPALECO', 'É aqui na nossa rua. Vamos a pé mesmo!'], ['MAMALECA', 'Dá a mãozinha na calçada, filha.']];
  CAR_VOLTA[id] = [['PAPALECO', 'Pertinho de casa: dá para voltar brincando.'], ['MAMALECA', 'Dá tchau, filha. Amanhã tem mais!']];
  PLACE_NAMES[id] = (quem === 'livia' ? 'Casa da ' : 'Casa do ') + nome;
  CENAS[id] = (c, t) => {   // o quarto de brincar
    R(c, 0, 0, 240, 112, parede); R(c, 0, 72, 240, 40, '#d8b890'); R(c, 0, 72, 240, 3, '#a8845c'); for (let x = 0; x < 240; x += 30) R(c, x, 75, 1, 37, '#c4a078');
    sinal(c, 24, 14, 48, 34, '#bfe4f8'); R(c, 47, 14, 2, 34, '#24243a'); disc(c, 36, 24, 6, 5, '#ffffff'); disc(c, 60, 38, 12, 7, '#7ac860');
    sinal(c, 174, 30, 50, 42, '#c89a5a'); [36, 50, 64].forEach((y, i) => { R(c, 176, y, 46, 2, '#8a6438'); for (let k = 0; k < 5; k++) R(c, 180 + k * 9, y - 8, 6, 8, ['#e8505a', '#4a86d0', '#f8d048', cor, '#6ab04c'][(k + i) % 5]); });
    disc(c, 118, 100, 62, 9, cor); disc(c, 118, 100, 46, 6, parede);
    [[96, 22], [120, 16], [146, 24]].forEach(([x, y], i) => { disc(c, x, y + Math.round(Math.sin(t / 30 + i * 2) * 2), 7, 8, ['#e8505a', '#f8d048', '#4a86d0'][i]); R(c, x, y + 8, 1, 14, '#8a8a94'); });
  };
  PLACES[id] = async function () {
    const tem = ageM() >= PEER_MODEL[quem].from;
    place.lx = 196; place.actors = [actor('papaleco', 24), actor('mamaleca', 62)].concat(tem ? [Object.assign(actor(quem, 124), { peer: true })] : []);
    await say(tem ? (quem === 'livia' ? 'A casa da Lívia é logo ali, subindo a rua. Toca a campainha, filha!' : 'A casa do Henry é pertinho, descendo a rua. Vamos a pezinho!') : 'Ainda é cedo: ' + nome + ' está para chegar.', { who: tem ? 'MAMALECA' : 'PAPALECO' });
    if (tem) await comQuem([{ t: nome, who: placaNome, ach: 'amigos', a: AMIGOS[quem] }]);
  };
});
