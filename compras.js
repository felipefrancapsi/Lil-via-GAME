'use strict';
// ===== Compras: os supermercados abertos, "Comprar" em todas as lojas e as missões de receita =====

const DONO_DO_SUPER = [
  ['alf', gente('SEU NONATO', { hair: '#8a8682', top: '#2a8a4a', apron: '#f4f0e8' }), 'Bom dia, família! A banana chegou hoje e o queijo é daqui da região.'],
  ['pg', gente('DONA IVONE', { hair: '#5a3a2a', style: 'bob', top: '#c8502a', apron: '#fff8e8' }), 'Entra, gente! Aqui é pequeno, mas tem de tudo um pouco.'],
  ['pc', gente('SEU AUGUSTO', { hair: '#c8c4c0', top: '#2a7ab0', glasses: '#24242c' }), 'Sejam bem-vindos! Levem um biscoito de polvilho, é o orgulho da casa.'],
  ['pa', gente('JOANA DO CAIXA', { hair: '#2a1a16', style: 'long', top: '#c8303a' }), 'Oi, gente! Hoje o morango está que é uma beleza.'],
  ['fr', gente('SEU TADEU', { hair: '#3a2a22', top: '#8a4a20', beard: 'rala' }), 'Opa! Procurando alguma coisa? Eu sei onde está tudo, até o que acabou.'],
  ['sp', gente('MOÇA DO CAIXA', { hair: '#7a2a6a', style: 'bob', top: '#5a3a9a' }), 'Próximo! Ai, que fofura. Pode passar na frente, bebê tem preferência.'],
  ['ol', gente('SEU TIÃO', { hair: '#5a5a60', top: '#e8801a', hat: '#e8d030' }), 'Calorão, né? O suco de laranja está geladinho ali no fundo.'],
  ['ub', gente('DONA ZIZI', { hair: '#8a5a3a', style: 'ondas', top: '#3a6a2a' }), 'Cheguem! Pamonha quentinha saiu agora, aproveitem.'],
  ['vg', gente('DONA NEUZA', { hair: '#5a5a60', style: 'bob', top: '#6a3a22', apron: '#f4f0e8' }), 'Cheguem, cheguem! O café moído na hora está cheirando lá fora.']
];
const ESPECIAL = [['Queijo fresco', 'Um cubinho de queijo. Ela mastigou de olhos fechados.'], ['Doce de leite', 'Uma colherada de doce de leite. Pediu outra apontando o pote.'], ['Biscoito de polvilho', 'Croc, croc! O polvilho foi parar até no cabelo.'], ['Morango', 'Vermelhinho e doce. Sujou a bochecha inteira.'],
  ['Pão de mel', 'Macio e cheiroso. Ela lambeu os dedos um por um.'], ['Uva', 'Uma uva de cada vez, partidinha pela mamãe.'], ['Suco de laranja', 'Fez careta na primeira e sorriu na segunda.'], ['Pamonha', 'Quentinha! Assopraram bastante e ela adorou.'], ['Biscoito de disco', 'Redondo como um disco voador. Sumiu em duas mordidas.']];

// ---------- o que cada lugar vende: [nome, preço, frase, código] é de comer; um texto só é item da Lojinha ----------
const VENDE = {};
const ROUPAS = [['flores', 'bolinhas'], ['praia', 'listras'], ['oculos', 'florido'], ['gato', 'coracoes'], ['coroa', 'estrelas'], ['fone', 'arcoiris'], ['oculos', 'listras'], ['praia', 'florido'], ['oculos', 'estrelas']];
const SONS = [['piano'], ['vitrola'], ['piano', 'fone'], ['vitrola', 'luzinhas'], ['fone'], ['vitrola', 'fone'], ['relogio'], ['luzinhas', 'piano'], ['vitrola', 'piano']];
CIDADE_LOJA.forEach((k, i) => {
  VENDE['sup_' + k.s] = [['Banana', 1, 'Amassadinha, do jeito que ela gosta. Sobrou só a casca.', 'F'], ['Iogurte', 2, 'Colherada por colherada. Metade foi parar no nariz.', 'F'], [ESPECIAL[i][0], 2, ESPECIAL[i][1], 'F'], i % 2 ? 'baloes' : 'planta'];
  VENDE['pad_' + k.s] = [['Pãozinho quentinho', 1, 'Ela segurou com as duas mãos e comeu o miolo primeiro.', 'F'], ['Sonho de creme', 2, 'Creme no nariz, no queixo e na roupa. Valeu cada mordida.', 'F']];
  VENDE['pos_' + k.s] = [['Água geladinha', 1, 'Gole, gole... aaah! Ela imitou o barulho depois.', 'F'], ['Picolé', 2, 'Gelado! Ela fez careta e pediu mais.', 'F']];
  VENDE['rou_' + k.s] = ROUPAS[i];
  VENDE['mus_' + k.s] = SONS[i];
  VENDE['sor_' + k.s] = [['Picolé zero de fruta', 1, 'Gelado na língua! Fez careta e quis mais.', 'F'], ['Sorvete zero na casquinha', 2, 'Lambeu de um lado, pingou do outro.', 'F'], ['Sorvete zero no copinho', 2, 'Colherzinha na boca, olhos fechados.', 'F']];
  VENDE['gel_' + k.s] = [['Gelato zero de morango', 2, 'Ficou de bigode cor-de-rosa.', 'F'], ['Gelato zero de chocolate', 2, 'Chocolate até na orelha. Não se sabe como.', 'F'], ['Gelato zero de pistache', 3, 'Verde! Ela olhou desconfiada, provou e aprovou.', 'F']];
  VENDE['nut_' + k.s] = [['Vitamina de banana', 2, 'Bebeu tudo e fez bigode branco.', 'F'], ['Água de coco', 1, 'Puxou o canudinho até fazer barulho.', 'F'], ['Barrinha de fruta', 1, 'Mastigou uma ponta e guardou a outra na mão.', 'F']];
  VENDE['fit_' + k.s] = ROUPAS[(i + 4) % ROUPAS.length];
  VENDE['ham_' + k.s] = [['Mini hambúrguer', 3, 'Deu uma mordida gigante para uma boca tão pequena.', 'F'], ['Batata assada', 2, 'Assoprou e comeu uma por uma.', 'F'], ['Suco de laranja', 1, 'Azedinho! Piscou os dois olhos.', 'F']];
  VENDE['cin_' + k.s] = [['Pipoquinha', 2, 'Metade comeu, metade plantou no chão.', 'F'], ['Suco de caixinha', 1, 'Apertou a caixinha e molhou o papai.', 'F']];
});
VENDE.baraviao = [['Mandioca cozida', 2, 'Macia e quentinha, olhando o avião pela janela.', 'F']];

async function comprarNaLoja(id) {
  const estoque = VENDE[id], nome = PLACE_NAMES[id].replace(/ \(.*/, '');
  // sorveteria e gelateria: só o zero, e só quando ela já puder tomar
  if (/^(sor|gel)_/.test(id) && ageM() < 24) { await say('Gelato e sorvete zero só a partir dos 2 anos. Por enquanto, a Lilívia fica só olhando a vitrine!', { who: 'MAMALECA' }); return; }
  for (let sel = 0; ;) {
    const lista = estoque.map(v => typeof v === 'string' ? (tem(v) ? { t: itemDe(v).nome + ' (já é seu)', off: true } : itemDe(v).nome + ': ' + itemDe(v).preco + ' ★') : v[0] + ': ' + v[1] + ' ★');
    const i = await choose(lista.concat('Voltar'), { cols: 1, rows: Math.min(5, lista.length + 1), start: sel, prompt: 'Você tem ' + S.stars + ' ★' });
    if (i < 0 || i >= estoque.length) return; sel = i;
    const v = estoque[i], item = typeof v === 'string' && itemDe(v), preco = item ? item.preco : v[1];
    if (S.stars < preco) { await say('Faltam ' + (preco - S.stars) + ' estrelinhas. Brinquem mais um pouco e voltem!', { who: 'MAMALECA' }); continue; }
    S.stars -= preco; sfx('good'); burst('star', 5, 120, 50); marcar('compras'); save();
    if (item) { darItem(v); save(); await say('Comprado: ' + item.nome + '! Também aparece na Lojinha, em casa.'); }
    else await fazerAcao({ who: '', t: nome }, [v[0], v[2], v[3], 'f']);
  }
}
Object.entries(LOJAS).forEach(([id, l]) => { l.acoes.unshift(['Comprar', () => comprarNaLoja(id)]); });

// ---------- a lista de compras ----------
let _lista = null;
const MERCADORIAS = {
  polvilho: ['Polvilho', 'O pó branquinho que faz o pão de queijo crescer.', 'Sabão em pó', 'Areia'], queijo: ['Queijo', 'Vem do leite, é amarelinho e o ratinho adora.', 'Esponja', 'Sabonete'],
  ovos: ['Ovos', 'Têm casca, vêm em caixinha e a galinha que bota.', 'Bolinhas de gude', 'Pilhas'], leite: ['Leite', 'Branco, na caixinha, e vai na mamadeira de muita gente.', 'Água sanitária', 'Cola branca'],
  condensado: ['Leite condensado', 'Docinho, grosso, vem na latinha.', 'Tinta guache', 'Creme dental'], chocolate: ['Chocolate em pó', 'Marrom e gostoso: é o que dá cor ao brigadeiro.', 'Terra de vaso', 'Pó de café'],
  manteiga: ['Manteiga', 'Amarela, mora na geladeira e desliza no pão quente.', 'Cera de vela', 'Massinha'], granulado: ['Granulado', 'Os tracinhos que enfeitam o brigadeiro.', 'Alpiste', 'Parafusos'],
  massa: ['Massa de pizza', 'Redonda, lisinha, vai por baixo de tudo.', 'Tampa de panela', 'Disco de vinil'], tomate: ['Tomate', 'Vermelho e redondo, vira molho.', 'Bola de Natal', 'Nariz de palhaço'],
  manjericao: ['Manjericão', 'A folhinha verde e cheirosa que vai por cima.', 'Grama do jardim', 'Folha de papel']
};
async function fazerCompras(chaves, dono) {
  _lista = chaves.map(k => ({ n: MERCADORIAS[k][0], ok: false }));
  const antes = { actors: place.actors, lx: place.lx }; place.actors = []; place.lx = 44;
  for (let i = 0; i < chaves.length; i++) {
    const [nome, dica, e1, e2] = MERCADORIAS[chaves[i]];
    await say('Lista ' + (i + 1) + ' de ' + chaves.length + ': ' + dica, { who: 'MAMALECA' });
    await decidir('O que vai no carrinho?', [nome, e1, e2], [e1 + ' não se come! A Lilívia riu. Tente outra coisa.', 'Ih, ' + e2.toLowerCase() + ' na receita não! Olha de novo.']);
    _lista[i].ok = true; tone(880, .09, 'square', .05); tone(1175, .12, 'square', .05, .09);
  }
  await say('Tudo no carrinho! Bipe, bipe, bipe... pode levar.', { who: dono }); add({ diversao: 8 }); marcar('compras'); _lista = null; Object.assign(place, antes);
}

// ---------- o supermercado por dentro ----------
function cenaSuper(c, i, t) {
  const k = CIDADE_LOJA[i], [nome, cor] = SUPERS[TOWN.supers[i][0]];
  R(c, 0, 0, 240, 112, k.parede); R(c, 0, 80, 240, 32, '#d8d4cc'); for (let x = 0; x < 240; x += 16) R(c, x, 80, 1, 32, '#bcb8b0'); R(c, 0, 80, 240, 2, cor);
  [8, 92].forEach((x, n) => { R(c, x, 24, 70, 52, '#8a6a48'); [28, 45, 62].forEach((y, f) => { R(c, x + 2, y, 66, 13, '#5a4430'); for (let a = 0; a < 7; a++) { const m = ['#e8484a', '#f8c030', '#48a848', '#3a78c8', '#f4f4f8', '#e87aa8'][(a + f * 2 + n + i) % 6]; if ((a + f + i) % 3 === 0) disc(c, x + 7 + a * 9, y + 8, 4, 4, m); else R(c, x + 3 + a * 9, y + 3, 7, 10, m); } R(c, x, y + 13, 70, 2, '#c8a878'); }); });
  R(c, 174, 56, 62, 26, '#24243a'); R(c, 175, 57, 60, 24, cor); R(c, 175, 57, 60, 5, '#f4f0e8'); R(c, 188, 46, 16, 11, '#3a3a48'); R(c, 190, 48, 12, 6, (t >> 4) % 2 ? '#8ae8a0' : '#6ac888');
  [[218, '#f8c030'], [224, '#e8484a'], [212, '#48a848']].forEach(([x, m]) => disc(c, x, 53, 3, 3, m));
  R(c, 140, 92, 26, 14, '#8a92a4'); for (let a = 143; a < 164; a += 5) R(c, a, 94, 1, 10, '#c8d0e0'); R(c, 164, 86, 3, 10, '#8a92a4'); [143, 160].forEach(x => disc(c, x, 108, 2, 2, '#24243a'));
  faixaNome(c, nome.replace('\n', ' '), cor);
  if (_lista) { const h = 18 + _lista.length * 12; R(c, 104, 19, 132, h, '#24243a'); R(c, 105, 20, 130, h - 2, '#fffaf0'); Font.draw(c, 'LISTA DE COMPRAS', 111, 24, '#8a3a24'); R(c, 111, 33, 118, 1, '#d8c8b0'); _lista.forEach((q, n) => { Font.draw(c, q.n, 111, 37 + n * 12, q.ok ? '#2a8a4a' : '#303040'); if (q.ok) Font.draw(c, '★', 222, 37 + n * 12, '#e8a020'); }); }
}

// ---------- cada supermercado vira um lugar do mapa ----------
const SUPER_DE = {};
TOWN.supers.forEach(([cidade, x, y], i) => {
  const [s, dono, fala] = DONO_DO_SUPER[i], id = 'sup_' + s, k = CIDADE_LOJA[i], quem = dono.nm, idDono = 'dono_' + id, nomes = SUPERS[cidade];
  SUPER_DE[id] = i; PEOPLE[idDono] = dono; ID_DE[quem] = idDono;
  TOWN.marcos.push([id, x + 1, y]); TOWN.pontos.push({ id, x: x + 2, y: y + 1 });
  MINIATURA[id] = (c, px, py) => supermercado(c, px - 16, py, ...nomes); NOMES_MAPA[id] = nomes[0];
  PLACE_NAMES[id] = nomes[0].replace('\n', ' ').toLowerCase().replace(/(^| )(\S)/g, (m, a, b) => a + b.toUpperCase()) + ' (' + k.nome + ')';
  VIAGEM[id] = i === 0 ? 10 : TOWN.areas[i - 1][8];
  CAR_CHEGADA[id] = 'Chegamos no supermercado!'; CAR_DEST[id] = [['PAPALECO', 'Fizeram a lista?'], ['MAMALECA', 'Está na cabeça. Quer dizer... estava.']]; CAR_VOLTA[id] = [['PAPALECO', 'Sacolas no porta-malas.'], ['MAMALECA', 'E esquecemos alguma coisa, aposto.']];
  COBERTOS.push(id);
  PLACES[id] = async function () {
    place.lx = 210; place.actors = [actor('papaleco', 26), actor('mamaleca', 68), actor(idDono, 112)];
    await say(fala, { who: quem });
    await noPonto({ curto: nomes[0].replace('\n', ' '), nome: nomes[0].replace('\n', ' '), acoes: [['Comprar', () => comprarNaLoja(id)], ['Passear no carrinho', 'Vrum! O Papaleco empurrou o carrinho e ela levantou os bracinhos.', 'B'], ['Escolher frutas', 'Apertou a banana, cheirou a laranja e tentou morder o abacaxi.', 'B'], ['Ajudar no caixa', 'Bipe! Ela passou a própria mão no leitor. Não tem preço.', 'B']] });
    place.lx = 190;
  };
});
const interiorSemSuper = drawInterior;
drawInterior = function (c, kind, t) { return SUPER_DE[kind] !== undefined ? cenaSuper(c, SUPER_DE[kind], t) : interiorSemSuper(c, kind, t); };

// ---------- as missões de receita: comprar os ingredientes e cozinhar ----------
const cozinhar = async (title, ings, bom, ruim, quem) => { const h = await timing({ theme: 'bolo', title, ings }); marcar('cozinha'); add({ fome: 18, diversao: 10 }); await F(quem, h >= 3 ? bom : ruim); if (h) await provar({ n: title === 'NOITE DA PIZZA' ? 'Pizza' : title[0] + title.slice(1).toLowerCase(), i: [], ic: 'sweet' }, quem); };
const noSuper = (chaves, abre) => async () => { emCenaCom(['PAPALECO', 'MAMALECA', 'SEU NONATO']); await F('SEU NONATO', abre); await fazerCompras(chaves, 'SEU NONATO'); };
MISSOES.unshift(
  { id: 'paodequeijo', nome: 'Pão de queijo quentinho', de: 'VOINHA EDNA', oi: 'Alô? É a Voinha! Bateu vontade de pão de queijo, mas a despensa está vazia. Vocês fazem as compras para mim?', passos: [
    { em: 'sup_alf', dica: 'Façam as compras no Supermercado Central.', faz: noSuper(['polvilho', 'queijo', 'ovos', 'leite'], 'Pão de queijo da Edna? Se sobrar um, eu aceito!') },
    { em: 'voinha', dica: 'Levem as sacolas para a casa da Voinha.', faz: async () => {
      emCenaCom(['VOINHA EDNA', 'VOINHO WANDINHO']); await F('VOINHA EDNA', 'Chegou tudo! Agora mão na massa, minha ajudante.'); await cozinhar('PÃO DE QUEIJO', ['flour', 'egg', 'milk', 'egg'], 'Cresceu redondinho! A casa inteira está cheirando.', 'Uns ficaram tortos, mas o queijo está puxando que é uma beleza.', 'VOINHA EDNA');
      await F('VOINHO WANDINHO', 'Vim só conferir a qualidade. Já conferi três.'); } }] },
  { id: 'brigadeiro', nome: 'Brigadeiro da encomenda', de: 'TITIA THAMIREZ', oi: 'Lilívia! Chegou encomenda de brigadeiro na Doce Sonho e faltou ingrediente. Me salva?', passos: [
    { em: 'sup_alf', dica: 'Comprem os ingredientes no Supermercado Central.', faz: noSuper(['condensado', 'chocolate', 'manteiga', 'granulado'], 'Brigadeiro? Corredor dois. Cuidado para não comer o granulado no caminho.') },
    { em: 'thamirez', dica: 'Entreguem as sacolas na Doce Sonho.', faz: async () => {
      emCenaCom(['TITIA THAMIREZ', 'TIO BRUNO']); await F('TITIA THAMIREZ', 'Minhas heroínas chegaram! Vamos enrolar.'); await cozinhar('BRIGADEIRO', ['milk', 'choc', 'sweet', 'choc'], 'Bolinhas perfeitas! Vai para a vitrine com o seu nome.', 'Ficaram de tamanhos diferentes: tem para todo mundo.', 'TITIA THAMIREZ');
      await F('TIO BRUNO', 'Eu cuido da raspa da panela. Alguém tem que fazer o serviço pesado.'); } }] },
  { id: 'pizza', nome: 'Noite da pizza', de: 'PAPALECO', oi: 'Tive uma ideia: hoje o jantar é pizza feita por nós três! Só falta ir às compras. Topam?', passos: [
    { em: 'sup_alf', dica: 'Comprem os ingredientes no Supermercado Central.', faz: noSuper(['massa', 'tomate', 'queijo', 'manjericao'], 'Noite de pizza! O manjericão está fresquinho ali na frente.') },
    { em: 'pad_alf', dica: 'Passem na Padaria Pão Quentinho para a sobremesa.', faz: async () => {
      emCenaCom(['PAPALECO', 'MAMALECA', 'DONA ZÉLIA']); await F('DONA ZÉLIA', 'Sobremesa para noite de pizza? Separei três sonhos fresquinhos. Um deles é pequenininho.'); await say('A Lilívia segurou o saquinho com cuidado. Quase sem apertar.'); } },
    { em: 'casa', dica: 'Voltem para casa e montem a pizza.', faz: async () => {
      emCenaCom(['PAPALECO', 'MAMALECA']); await F('MAMALECA', 'Molho, queijo e folhinha. A chef decide onde vai cada um.'); await cozinhar('NOITE DA PIZZA', ['flour', 'apple', 'milk', 'drop'], 'Melhor pizza da cidade, e olha que eu já comi muita!', 'O queijo foi todo para um lado. É a pizza de um lado só, especialidade da casa.', 'PAPALECO');
      burst('heart', 10, 110, 60); await say('Comeram no chão da sala, os três, e ninguém quis sobremesa... até lembrar dela.'); } }] }
);
