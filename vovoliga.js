// ===== A Vovó Sil mora longe e, de vez em quando, liga de vídeo para a Lilívia =====
const VOVO_NO_VIDEO = [
  ['Cadê a minha netinha? Chega mais perto da tela, que a vovó quer ver!', 'Uberlândia é longe, mas o meu coração está aí com você.'],
  ['Alô, alô! É a vovó! Dá um sorriso para mim?', 'Olha como você está grande! Cada ligação, um tamanho.'],
  ['Liguei só para ouvir esse barulhinho gostoso que você faz.', 'A Lessi ouviu a sua voz e veio correndo para perto do telefone!'],
  ['Minha florzinha, a vovó estava com saudade.', 'Manda um beijinho na tela. Assim! Guardei aqui comigo.'],
  ['Vamos brincar de achou? Cadê a vovó... Achou!', 'Quando vier me visitar, quero um abraço bem apertado.'],
  ['O Vovô Ivo está aqui do lado, mandando um beijo.', 'Come direitinho e dorme bem, que a vovó reza por você.']
];
async function falasDeVideoDaVovo() {
  const [a, b] = sortear('vovovideo', VOVO_NO_VIDEO);
  await say(a, { who: 'VOVÓ SIL' }); burst('heart', 6, 120, 50); await say(b, { who: 'VOVÓ SIL' });
}
// o telefone toca quando ela volta para casa, de dia (no máximo a cada 3 dias)
async function vovoLiga() {
  if (S.sick || S.crianca || S.dia < 2 || S.min < 9.5 * 60 || S.min > 19.5 * 60 || S.dia - (S.silLigou || 0) < 3) return;
  S.silLigou = S.dia; save();
  sfx('good'); tone(660, .15, 'triangle', .05); tone(880, .2, 'triangle', .05, .16);
  if (await choose(['Atender', 'Agora não'], { cols: 1, rows: 2, prompt: 'Trim, trim! É a Vovó Sil!' }) === 0) await videochamada('VOVÓ SIL', true);
}
