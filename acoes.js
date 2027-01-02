'use strict';
// ===== Ações dos personagens: cada um tem o próprio menu, no estilo da casa da Bisa =====
// Formato: [rótulo (até 16 letras), 'fala1|fala2' ou função, tipo, sinais]
// tipo: C carinho · B brincadeira · A agitação · F comida · S aprender · R descanso
// sinais: h = pula · f = comida (bebezinha ganha só mamadeira) · m = musiquinha
const FX = {
  C: { carinho: 28, diversao: 6 }, B: { diversao: 22, carinho: 8, sono: -4 }, A: { diversao: 24, carinho: 6, sono: -7, higiene: -4 },
  F: { fome: 18, diversao: 6, higiene: -3 }, S: { diversao: 16, carinho: 8, sono: -3 }, R: { carinho: 20, sono: 8 }
};

// ações de fora de casa: vão para o quintal e depois voltam para a sala
async function fazer(a, who) {
  const fora = typeof a[1] !== 'function' && /quintal|plantas|horta|flores/i.test(a[0]) && place.actors.length;
  if (!fora) return fazerAqui(a, who);
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx };
  const quem = place.actors[atorDe(who)];
  await fadeTo(1); place.bg = 'quintal'; place.actors = [Object.assign({}, quem, { x: 70 })]; place.lx = 130; await fadeTo(0);
  await fazerAqui(a, who);
  await fadeTo(1); Object.assign(place, antes); await fadeTo(0);
}
async function fazerAqui(a, who) {
  const [, fala, tipo, flags = ''] = a;
  if (typeof fala === 'function') { await fala(); await amigar(who); return; }
  const soMama = flags.includes('f') && curStage() === 0;
  if (jogoDe(a[0]) && !soMama) { place.anim = null; const cena = place.cena; place.cena = null; await jogarAntes(a[0], who); place.cena = cena; }
  if (soMama) {
    add({ fome: 45, carinho: 6 }); sfx('eat');   // mamadeira de verdade: mata a fome
    comecarAnim(tipoAnim(a[0], tipo, flags), who);
    await say('A Lilívia ainda é bebezinha: cheirou, fez carinha de curiosa e ganhou a mamadeira.', { who });
    place.anim = null;
    return;
  }
  comecarAnim(tipoAnim(a[0], tipo, flags), who);
  if (flags.includes('h')) sfx('good');
  if (flags.includes('f')) sfx('eat');
  passar(10); if (flags.includes('f') && !refeicaoDaHora()) S.beliscou = S.min;
  if (flags.includes('m')) { sfx('good'); burst('note', 4, place.lx, 70); }
  add(FX[tipo]);
  if (tipo === 'C' || tipo === 'R') burst('heart', 5, place.lx, 70); else if (!flags.includes('m')) burst('star', 3, place.lx, 70);
  await say(falaDaAcao(a, who, tipo), { who });
  place.anim = null; await amigar(who);
}
// brincar junto também aumenta a amizade (até 3 vezes por dia com cada um)
async function amigar(who) { if (!QUEM[who] || feito('am:' + who) >= 3) return; marcar('am:' + who); await ganharAmizade(who, 1); }

// repertório extra: cada mês de vida aparece uma parte diferente, para não ficar repetido
const MAIS_ACOES = {
  'PAPALECO': [
    ['Cafuné no sofá', 'Papaleco fez cafuné até a Lilívia quase dormir no peito dele.', 'C', ''],
    ['Voz de bicho', 'Papaleco fez voz de pato, de vaca e de leão. O leão saiu rouco!', 'B', ''],
    ['Sopro na barriga', 'Prrrrr! Papaleco soprou na barriguinha e veio a maior gargalhada.', 'C', ''],
    ['Jogar bola', 'Papaleco chutou fraquinho e a Lilívia comemorou gol sozinha.', 'A', '', 2],
    ['Nomear emoções', '"Isso é alegria, isso é saudade." Papaleco deu nome ao que ela sentiu.', 'S', '', 2],
  ],
  'MAMALECA': [
    ['Beijo de esquimó', 'Nariz com nariz: Mamaleca e Lilívia riram bem de pertinho.', 'C', ''],
    ['Canção de ninar', 'Mamaleca cantou baixinho e o mundo ficou macio.', 'R', 'm'],
    ['Massagem no pé', 'Mamaleca massageou os pezinhos, um dedinho de cada vez.', 'C', ''],
    ['Arrumar cabelo', 'Mamaleca fez um penteado novo com lacinho.', 'C', '', 2],
    ['Contar o dia', '"E você, o que fez hoje?" Mamaleca ouviu tudinho com atenção.', 'S', '', 2],
  ],
  'VOINHA EDNA': [
    ['Ver álbum antigo', 'A Voinha achou fotos antigas: "Olha a sua mãe com o seu tamanho!"', 'S', ''],
    ['Cheirar o bolo', 'A Voinha abriu o forno e o cheirinho de bolo tomou a casa.', 'F', ''],
    ['Cheiro no cangote', 'A Voinha deu um cheiro no cangote que fez cosquinha.', 'C', ''],
    ['Bater a massa', 'A Lilívia mexeu a massa com a colher e sujou até a testa.', 'S', '', 2],
    ['Contar história', 'A Voinha contou como era quando ela era menina. Lilívia nem piscou.', 'S', '', 2],
  ],
  'VOINHO WANDINHO': [
    ['Cadê o Voinho?', 'O Voinho se escondeu atrás do chapéu. Achou!', 'B', ''],
    ['Balanço na rede', 'Na rede, o Voinho balançou devagarinho até dar soninho.', 'R', ''],
    ['Imitar bichos', 'O Voinho imitou o sapo e pulou. A Lilívia quase caiu de rir.', 'B', ''],
    ['Regar a horta', 'Foram ver a horta: cada planta ganhou um golinho de água.', 'B', '', 2],
  ],
  'TIA EDILENE': [
    ['Toca aqui!', 'Toca aqui! Tia Edilene fingiu que a mãozinha era muito forte.', 'B', ''],
    ['Cadê a Lilívia?', 'Tia Edilene procurou a Lilívia até atrás do balcão.', 'B', ''],
    ['Ajudar no balcão', 'A Lilívia entregou os guardanapos, toda importante.', 'S', '', 2],
    ['Contar do Biso', async () => { await lembrarBiso('TIA EDILENE'); add({ carinho: 20 }); burst('heart', 5, place.lx, 60); }, 'S', '', 0],
  ],
  'MAGAL': [
    ['Dança do Magal', 'Magal ensinou um passinho sem sair do lugar.', 'A', ''],
    ['Careta do Magal', 'Magal fez uma careta tão engraçada que até o bar riu.', 'B', ''],
    ['Adivinha o som', 'Magal imitou a chuva, o trem e o galo. Ela acertou o galo!', 'S', '', 2],
  ],
  'MIGUEL': [
    ['Aviãozinho', 'O Miguel fez aviãozinho por toda a lanchonete!', 'A', 'h'],
    ['Toca aqui!', 'Toca aqui! O Miguel fez um cumprimento secreto.', 'B', ''],
    ['Contar os pratos', 'Um, dois, três... O Miguel ajudou a Lilívia a contar.', 'S', '', 2],
  ],
  'RAFA': [
    ['Palminhas', 'A Rafa puxou palminhas e todo mundo acompanhou.', 'B', 'm'],
    ['Cafuné', 'A Rafa fez um cafuné caprichado.', 'C', ''],
    ['Massinha', 'Com um pedacinho de massa, fizeram uma coxinha de brinquedo.', 'S', '', 2],
  ],
  'PADRINHO JHOW': [
    ['Bênção, Migles!', '"Bençabençoe, Migles!" O Padrinho deu um abraço de urso.', 'C', ''],
    ['Cavalinho', 'O Padrinho fez cavalinho e relinchou bem alto.', 'A', 'h'],
    ['Cosquinha', 'Cosquinha do Padrinho: ninguém escapa!', 'B', ''],
    ['Chutar bola', 'O Padrinho ensinou a chutar com o pé direito... saiu com o esquerdo.', 'A', '', 2],
  ],
  'PÉROLA': [
    ['Cadê? Achou!', 'A Pérola se escondeu e apareceu fazendo "buuu".', 'B', ''],
    ['Dar as mãos', 'As duas ficaram de mãos dadas, sem combinar nada.', 'C', ''],
    ['Desenhar juntas', 'Saiu um desenho de sol com pernas. Obra de arte!', 'S', '', 2],
  ],
  'MADRINHA MARINA': [
    ['Colo da Dinda', 'A Dinda embalou a Lilívia e cantou o nome dela.', 'C', ''],
    ['Cantiga da Dinda', 'A Dinda cantou uma música que só as duas conhecem.', 'R', 'm'],
    ['Pintar as unhas', 'Uma unha de cada cor, soprando para secar.', 'S', '', 2],
  ],
  'TITIA THAMIREZ': [
    ['Cheirar o bolo', 'A Titia desenformou o bolo e deixou a Lilívia sentir o cheirinho.', 'F', ''],
    ['Abraço doce', 'Abraço da Titia tem cheiro de baunilha.', 'C', ''],
    ['Granulado', 'A Lilívia colocou granulado no doce, no chão e no cabelo.', 'S', '', 2],
  ],
  'TIA NANY': [
    ['Beijinho estalado', 'Beijinho estalado da Tia Nany, um em cada bochecha.', 'C', ''],
    ['Música na colher', 'A Tia Nany batucou no copinho e fez uma orquestra.', 'B', 'm'],
    ['Escolher fruta', 'A Lilívia escolheu a fruta mais roxa que achou.', 'S', '', 2],
  ],
  'TIO MACIEL': [
    ['Força, Lilívia!', 'O Tio Maciel levantou a Lilívia bem alto!', 'A', 'h'],
    ['Careta', 'Concurso de careta: a Lilívia ganhou.', 'B', ''],
    ['Marchar', 'Um, dois! Marcharam pela sala igual soldadinhos.', 'A', '', 2],
  ],
  'TIO SILAS': [
    ['Voa, Lilívia!', 'O Tio Silas fez a Lilívia voar quase até o teto.', 'A', 'h'],
    ['Toca aqui!', 'O Tio Silas levantou a mão lá em cima: pulo e toca aqui!', 'B', ''],
    ['Montar torre', 'Montaram uma torre enorme. O melhor foi derrubar.', 'S', '', 2],
  ],
  'ANINHA': [
    ['Cadê? Achou!', 'A Aninha se escondeu atrás das próprias mãos.', 'B', ''],
    ['Abraço apertado', 'Aninha abraçou tão forte que as duas caíram sentadas.', 'C', ''],
    ['Bolhas de sabão', 'Correram atrás das bolhas e nenhuma sobrou.', 'B', '', 2],
  ],
  'MALU': [
    ['Fazer careta', 'A Malu ensinou a careta de peixinho.', 'B', ''],
    ['Penteado', 'A Malu penteou a Lilívia com muito cuidado. Ou quase.', 'C', ''],
    ['Contar segredo', 'A Malu cochichou um segredo: "tem bala na bolsa".', 'S', '', 2],
  ],
  'TIA TÊ': [
    ['Varinha mágica', '"Lumos!" A Tia Tê acendeu a ponta da varinha.', 'B', ''],
    ['Cafuné', 'Cafuné da Tia Tê com direito a cheirinho na cabeça.', 'C', ''],
    ['Poção de suco', 'Misturaram suco de uva e laranja: poção da alegria.', 'S', '', 2],
  ],
  'TIO FÁBIO': [
    ['É gol!', '"GOOOL!" O Tio Fábio levantou a Lilívia como uma taça.', 'A', 'h'],
    ['Bater palminha', 'Palminhas no ritmo da torcida.', 'B', 'm'],
    ['Embaixadinha', 'O Tio Fábio fez embaixadinha e a Lilívia tentou contar.', 'A', '', 2],
  ],
  'PROFESSORA DÉBORA': [
    ['Pés na água', 'Chap chap! Os pezinhos fizeram a maior onda.', 'B', ''],
    ['Bolhas na água', 'Blub blub! A professora ensinou a soprar bolhas.', 'B', ''],
    ['Pegar a argola', 'A Lilívia buscou a argola colorida bem contente.', 'A', 'h', 2],
  ],
  'PROFESSORA GRAZY': [
    ['Chocalho', 'Chique chique! A Lilívia descobriu o chocalho.', 'B', 'm'],
    ['Cantiga de roda', 'Cantaram de roda, e a roda era do tamanho do colo.', 'A', 'm'],
    ['Tambor', 'Bum, bum! O tambor foi o sucesso da aula.', 'A', 'm', 2],
  ],
  'TEACHER LUH': [
    ['Hello song', '"Hello, hello!" A Lilívia deu tchau na hora do hello.', 'B', 'm'],
    ['Animals', '"Dog! Cat!" A Teacher Luh mostrou os bichinhos.', 'S', ''],
    ['Colors', '"Pink!" Foi a primeira cor que a Lilívia apontou.', 'S', '', 2],
  ],
  'TIA IRAÍDES': [
    ['Sentir os tecidos', 'Macio, peludinho, geladinho... A Lilívia elegeu o veludo como o melhor de todos.', 'S', ''],
    ['Espelho', 'A Lilívia deu tchau para o espelho. A menina de lá respondeu na mesma hora!', 'B', ''],
    ['Desenhar a sala', 'Desenharam a sala dos sonhos. Tem escorregador no lugar da escada!', 'S', '', 2],
  ],
  'ISABELLA': [
    ['Andar de gatinho', 'As duas atravessaram a sala de quatro, sem fazer barulho. Miau!', 'A', ''],
    ['Livro dos bichos', 'A Isabella virou as páginas e a Lilívia fez carinho em cada desenho.', 'S', ''],
    ['Vacinar a boneca', 'A boneca foi corajosa e ganhou um adesivo. O urso pediu um também.', 'S', '', 2],
  ],
  'EDINHO': [
    ['Toca aqui!', 'Toca aqui com o Edinho, com barulho de explosão.', 'B', ''],
    ['Cavalinho', 'O Edinho deu uma volta de cavalinho pela distribuidora.', 'A', 'h'],
    ['Contar caixas', 'Contaram as caixas e sempre sobrava uma.', 'S', '', 2],
  ],
  'GUILHERME': [
    ['Cadê? Achou!', 'O Guilherme se escondeu atrás da caixa. "Difícil esconder tanta beleza!"', 'B', ''],
    ['Pose', 'O Guilherme fez pose de campeão. A Lilívia fez igualzinho, com a barriga para a frente.', 'B', ''],
    ['A medalha', 'Ele tirou a medalha do pescoço e deixou a Lilívia usar. "Só um minutinho, hein?"', 'S', ''],
    ['Corrida', 'Apostaram corrida e os dois ganharam.', 'A', 'h', 2],
  ],
  'VOVÓ SIL': [
    ['Cheirar as flores', 'A Vovó mostrou as flores e a Lilívia cheirou uma por uma.', 'B', ''],
    ['Cafuné da Vovó', 'Cafuné da Vovó Sil é o melhor de Uberlândia.', 'C', ''],
    ['Ver álbum antigo', 'A Vovó Sil mostrou o álbum: "Olha o seu papai pequenininho!"', 'S', ''],
    ['Dobrar roupinha', 'A Lilívia ajudou a dobrar as roupas. Do jeito dela.', 'S', '', 2],
  ],
  'VOVÔ IVO': [
    ['Água é líquida', '"Bom mesmo é tomar água porque é líquido!" E os dois beberam.', 'S', ''],
    ['Consertar coisas', 'A Lilívia segurou o parafuso como assistente oficial.', 'S', '', 2],
  ],
  'TIA SIMONE': [
    ['Sapinho de pano', 'A Tia Simone fez o sapinho de pano pular no nariz dela.', 'B', ''],
    ['Abraço de tia', 'Abraço demorado da Tia Simone.', 'C', ''],
    ['Brincar médica', 'Com o estetoscópio de brinquedo, a Lilívia ouviu o coração da tia.', 'S', '', 2],
  ],
  'MAÍRA': [
    ['Capa de maga', 'A Maíra colocou a capa na Lilívia e fez um feitiço.', 'B', ''],
    ['Carinho na Laika', 'A Maíra ajudou a Lilívia a fazer carinho bem devagar.', 'C', ''],
    ['Costurar botão', 'A Lilívia escolheu o botão mais brilhante para a fantasia.', 'S', '', 2],
  ],
  'MAIARA': [
    ['Orelhinhas', 'A Maiara emprestou as orelhinhas de raposa.', 'B', ''],
    ['Ouvir coração', 'Com o estetoscópio, ouviram o coração da Laika: tum tum!', 'S', ''],
    ['Imitar raposa', 'Pularam igual raposa pela sala.', 'A', 'h', 2],
  ],
  'TIO BINHO': [
    ['Foto em família', 'Tio Binho tirou uma foto e guardou como preferida.', 'C', ''],
    ['Cavalinho robô', 'Bip bop! O Tio Binho virou um cavalinho robô.', 'A', 'h'],
    ['Jogar juntos', 'A Lilívia apertou todos os botões e venceu.', 'B', '', 2],
  ],
  'TIA RAYSSA': [
    ['Pentear cabelo', 'A Tia Rayssa penteou com calma e finalizou com um laço. Que luxo!', 'C', ''],
    ['Escolher look', 'Três casacos, dois óculos e um chapéu. A Lilívia escolheu tudo ao mesmo tempo.', 'B', '', 1],
    ['Massagem', 'Massagem nos pezinhos com creme cheiroso. A Lilívia ficou molinha.', 'R', ''],
    ['Tiara de pérolas', 'A tiara escorregou até o nariz, mas ela não tirou nem para o lanche.', 'S', ''],
    ['Soprar bolhas', 'A Tia Rayssa soprou bem devagar, e a bolha saiu gigante.', 'B', ''],
  ],
  'TIO KADU': [
    ['Aviãozinho', 'Atenção, passageira Lilívia: o voo da sala vai decolar!', 'B', ''],
    ['Cavalinho', 'O cavalinho KaDu deu três voltas no tapete e pediu água.', 'A', 'h'],
    ['Contar piada', '"O que o tapete falou para o chão? Eu te cubro!" A Dudinha já conhecia e riu do mesmo jeito.', 'B', '', 2],
  ],
  'TIA CAROL': [
    ['Ver fotos', 'A Tia Carol mostrou as fotos da Dudinha bebê. Quanto cachinho!', 'S', ''],
    ['Fazer o penteado', 'A Tia Carol penteou devagar, contando um segredo a cada mecha.', 'C', '', 2],
    ['Desenhar juntas', 'Desenharam uma casa, uma árvore e quatro pessoas de vestido verde. Até o KaDu!', 'S', '', 2],
  ],
  'TIO PETROUS': [
    ['Aviãozinho', 'O braço do Tio Petrous virou pista de decolagem. Vuuum!', 'B', ''],
    ['Saco de pancada', 'Puf! Um soquinho de brincadeira e o saco balançou. O Tio Petrous fingiu que caiu!', 'A', '', 2],
    ['Contar repetições', '"Um, dois, sete, dez!" Com a Lilívia contando, o treino acaba rapidinho.', 'S', '', 2],
    ['Cavalinho', 'O Tio Petrous deu a volta na academia inteira. Nem cansou!', 'A', 'h'],
  ],
  'TIA ESTELA': [
    ['Fazer o penteado', 'Rabo de cavalo igualzinho ao da Tia Estela. Pronta para treinar!', 'C', '', 2],
    ['Respirar fundo', 'Puxa o ar pelo nariz, solta pela boca... Ufa, que calma!', 'R', ''],
    ['Corrida no tapete', 'Da parede até o espelho, valendo! A Tia Estela perdeu por um nariz.', 'A', 'h', 2],
  ],
  'TIO PHELIPE': [
    ['Aviãozinho', 'Decolou! A Lilívia sobrevoou o sofá e pousou na almofada.', 'B', ''],
    ['Cabaninha', 'Um lençol, duas cadeiras e uma lanterna. Virou a casa mais legal da rua!', 'B', ''],
    ['Encher balão', 'O balão escapou e saiu fazendo barulho de pum. A Lilívia riu até soluçar.', 'B', ''],
    ['Fazer careta', 'O Tio Phelipe fez a careta mais feia da vizinhança. Ganhou o campeonato!', 'B', ''],
    ['Tocar tambor', 'Uma caixa de papelão e duas colheres de pau: nasceu uma banda!', 'S', ''],
    ['Regar plantas', 'A Lilívia regou a planta, o chão e o pé do Tio Phelipe.', 'S', '', 1],
  ],
  'TIA CARLA': [
    ['Carinho do astral', '"Essa menina tem uma luz!" A Tia Carla encheu de beijo.', 'C', ''],
    ['Dançar na sala', 'A Tia Carla botou música e dançaram sem regra nenhuma.', 'A', 'm'],
    ['Desenhar o céu', 'Desenharam o céu inteiro, com uma lua sorrindo.', 'S', '', 2],
  ],
};
// brincadeira que pede andar, correr ou pular só aparece quando ela já tem idade (fica guardada até lá)
const IDADE_DA_BRINCADEIRA = [[36, /^Pular corda/], [24, /triciclo|^Escalar/], [18, /^(Correr|Pega-pega|Pular|Chutar|Subir (?!na balança)|Escorregar)/], [12, /^(Caminhar|Andar de fininho)/]];
const AMIGOS_DE_ESCONDER = ['PÉROLA', 'ANINHA', 'DUDINHA'];
function naIdade(a, who = '') {
  if (a[0] === 'Cadê? Achou!' && AMIGOS_DE_ESCONDER.includes(who) && ageM() < 12) return false;
  if (a[0] === 'Dar a mão' && who === 'PÉROLA' && ageM() < 12) return false;
  const r = IDADE_DA_BRINCADEIRA.find(x => x[1].test(a[0]));
  return !r || ageM() >= r[0];
}
// vale para qualquer menu do jogo: a opção que a idade ainda não permite não aparece
{ const _escolher = choose; choose = async function (items, o = {}) {
  if (!S) return _escolher(items, o);
  const vale = items.map((_, i) => i).filter(i => naIdade([typeof items[i] === 'string' ? items[i] : items[i].t]));
  if (vale.length === items.length || !vale.length) return _escolher(items, o);
  const nova = i => { const k = vale.indexOf(i); return k < 0 ? undefined : k; }, op = Object.assign({}, o);
  if (o.start) op.start = nova(o.start) || 0;
  if (o.tap) op.tap = (x, y) => { const k = o.tap(x, y); return k === undefined ? k : nova(k); };
  const r = await _escolher(vale.map(i => items[i]), op);
  return r >= 0 ? vale[r] : r;
}; }
// opções da vez: a principal e os minijogos ficam; o resto se alterna a cada mês de vida
function acoesDaVez(p) {
  p = Object.assign({}, p, { a: p.a.filter(x => naIdade(x, p.who)) });
  const fixas = p.a.filter((x, k) => k === 0 || typeof x[1] === 'function');
  const extras = (p.semExtras ? [] : MAIS_ACOES[p.who] || []).filter(x => curStage() >= (x[4] || 0) && naIdade(x, p.who) && !p.a.some(y => y[0] === x[0]));
  const roda = p.a.filter(x => !fixas.includes(x)).concat(extras);
  if (!roda.length) return fixas;
  const n = Math.min(roda.length, Math.max(2, 6 - fixas.length)), ini = (mesAtual() * n) % roda.length;
  return fixas.concat(Array.from({ length: n }, (_, k) => roda[(ini + k) % roda.length]));
}
// presentes: o que ela ganha vai no carro e fica em casa (prateleira e berço)
const PRESENTE_DE = { 'Sapinho de pano': 'sapinho', 'Orelhinhas': 'orelhas', 'Capa de maga': 'capa', 'Robozinho': 'robo', 'Varinha mágica': 'varinha', 'Chocalho': 'chocalho',
  'Desenhar juntas': 'desenho', 'Fantasia': 'fantasia', 'Provar cosplay': 'fantasia', 'Massinha': 'massinha', 'Ganhar adesivo': 'adesivo', 'Laço novo': 'laco', 'Sapatinho': 'sapatinho', 'Plantar flor': 'vaso' };
const PRESENTE_NOME = { sapinho: 'o sapinho de pano', orelhas: 'as orelhinhas de raposa', capa: 'a capinha de maga', robo: 'o robozinho', varinha: 'a varinha', chocalho: 'o chocalho',
  desenho: 'o desenho', massinha: 'a massinha', adesivo: 'o adesivo de estrela', laco: 'o laço novo', sapatinho: 'o sapatinho', fantasia: 'a fantasia de vaga-lume', vaso: 'o vasinho com a flor', panela: 'as panelinhas' };
async function ganhar(id) {
  if (!id || (S.presentes || []).includes(id)) return;
  S.presentes = (S.presentes || []).concat(id); (place.novos = place.novos || []).push(id); save(); sfx('good'); burst('star', 5, place.lx, 70);
  const n = PRESENTE_NOME[id];
  await say('A Lilívia ganhou ' + n + '! Vai levar para casa.');
}
function drawPresente(c, id, x, y) {   // (x, y) é o pé do brinquedo
  x = Math.round(x); y = Math.round(y);
  if (typeof PRESENTE_EXTRA !== 'undefined' && PRESENTE_EXTRA[id]) return PRESENTE_EXTRA[id](c, x, y);
  if (id === 'fantasia') { R(c, x - 4, y - 9, 8, 9, '#f8d030'); disc(c, x, y - 4, 2, 2, '#b8f060'); disc(c, x - 7, y - 7, 3, 4, '#cfefff'); disc(c, x + 7, y - 7, 3, 4, '#cfefff'); R(c, x - 3, y - 14, 1, 5, '#3a3a48'); R(c, x + 2, y - 14, 1, 5, '#3a3a48'); disc(c, x - 3, y - 14, 1, 1, '#b8f060'); disc(c, x + 3, y - 14, 1, 1, '#b8f060'); }
  if (id === 'sapinho') { disc(c, x, y - 5, 7, 5, '#8acc3a'); disc(c, x - 4, y - 10, 2, 2, '#8acc3a'); disc(c, x + 4, y - 10, 2, 2, '#8acc3a'); R(c, x - 4, y - 11, 1, 1, '#201008'); R(c, x + 4, y - 11, 1, 1, '#201008'); R(c, x - 3, y - 4, 7, 1, '#3a6a20'); }
  if (id === 'orelhas') { R(c, x - 7, y - 3, 14, 2, '#c83a3a'); R(c, x - 7, y - 10, 4, 7, '#e8782a'); R(c, x + 3, y - 10, 4, 7, '#e8782a'); R(c, x - 6, y - 8, 2, 4, '#fff0e0'); R(c, x + 4, y - 8, 2, 4, '#fff0e0'); }
  if (id === 'capa') { for (let i = 0; i < 11; i++) R(c, x - 3 - (i >> 1), y - 11 + i, 6 + (i >> 1) * 2, 1, '#5a34a0'); R(c, x - 2, y - 11, 4, 2, '#f8d040'); }
  if (id === 'robo') { R(c, x - 5, y - 9, 10, 7, '#a8b4c8'); R(c, x - 3, y - 14, 6, 5, '#c8d2e0'); R(c, x - 2, y - 12, 1, 2, '#2a6aff'); R(c, x + 1, y - 12, 1, 2, '#2a6aff'); R(c, x, y - 17, 1, 3, '#d83a3a'); R(c, x - 4, y - 2, 3, 2, '#606a7a'); R(c, x + 1, y - 2, 3, 2, '#606a7a'); }
  if (id === 'varinha') { for (let i = 0; i < 9; i++) R(c, x - 5 + i, y - 2 - i, 2, 2, '#8a5a34'); R(c, x + 3, y - 14, 3, 3, '#ffe860'); R(c, x + 4, y - 16, 1, 7, '#ffe860'); R(c, x + 1, y - 13, 7, 1, '#ffe860'); }
  if (id === 'chocalho') { R(c, x - 1, y - 7, 3, 7, '#f8d040'); disc(c, x, y - 11, 5, 5, '#f06a8a'); R(c, x - 3, y - 12, 2, 2, '#fff'); R(c, x + 2, y - 9, 2, 2, '#4a9ad8'); }
  if (id === 'desenho') { R(c, x - 7, y - 13, 14, 13, '#fffdf4'); disc(c, x - 2, y - 8, 3, 3, '#ffc830'); R(c, x + 2, y - 5, 4, 4, '#e05a5a'); R(c, x - 6, y - 3, 12, 1, '#4aaa4a'); }
  if (id === 'massinha') { R(c, x - 7, y - 4, 4, 4, '#e84a5a'); R(c, x - 2, y - 6, 4, 6, '#4a9ad8'); R(c, x + 3, y - 3, 4, 3, '#f8d040'); }
  if (id === 'adesivo') { disc(c, x, y - 7, 6, 6, '#fff'); R(c, x - 1, y - 12, 2, 10, '#f8c020'); R(c, x - 5, y - 8, 10, 2, '#f8c020'); R(c, x - 3, y - 10, 6, 6, '#f8c020'); }
  if (id === 'laco') { R(c, x - 7, y - 9, 5, 7, '#f06a9a'); R(c, x + 2, y - 9, 5, 7, '#f06a9a'); R(c, x - 2, y - 7, 4, 3, '#c03a6a'); }
  if (id === 'sapatinho') { R(c, x - 8, y - 4, 7, 4, '#f4a0c0'); R(c, x - 8, y - 7, 3, 3, '#f4a0c0'); R(c, x + 1, y - 4, 7, 4, '#f4a0c0'); R(c, x + 1, y - 7, 3, 3, '#f4a0c0'); }
  if (id === 'vaso') { R(c, x - 4, y - 6, 8, 6, '#c8704a'); R(c, x - 5, y - 7, 10, 2, '#e08a60'); R(c, x, y - 12, 1, 5, '#2a7a38'); disc(c, x, y - 13, 3, 3, '#f06a8a'); R(c, x - 1, y - 14, 2, 2, '#fff8e0'); }
  if (id === 'panela') { R(c, x - 7, y - 7, 11, 7, '#9aa4b8'); R(c, x + 4, y - 6, 4, 2, '#606a7a'); R(c, x - 8, y - 9, 13, 2, '#c8d2e0'); }
}
// se ela precisar de algo durante a visita, a solução aparece no próprio menu
function socorro() {
  const L = [];
  if (comSede()) L.push(['Dar água', async () => { sfx('splash'); bebeuAgora(); add({ carinho: 4 }); passar(5); save(); burst('bubble', 4, place.lx, 70); await say('A Mamaleca tirou a garrafinha da bolsa. Glub, glub, glub!', { who: 'MAMALECA' }); }]);
  if ((S.poop && ageM() < 36) || molhada()) L.push(['Trocar fralda', async () => {
    const tinhaCoco = !!S.poop; await cenaDaTroca(tinhaCoco); S.poop = S.xixi = false; S.trocou = (S.dia || 1) * 1440 + S.min; passar(10); add({ higiene: 55, carinho: 8 }); grant('fralda'); save(); burst('heart', 4, place.lx, 70);
    await say('Fralda trocada, com lencinho e pomadinha. Passou o choro!', { who: 'MAMALECA' });
  }]);
  if (S.needs.fome < 35) {
    const m = ageM();
    if (m < 24) L.push(['Dar de mamar', async () => { await mamar(true); save(); }]);
    if (m < 6) L.push(['Dar mamadeira', async () => { await mamar(false); save(); }]);
    else L.push(['Dar um lanche', async () => {
      comecarAnim('comer', ''); sfx('eat'); passar(10); add({ fome: 55, carinho: 6 }); S.beliscou = S.min; save();
      await say('Comeu tudinho e ficou satisfeita.', { who: 'MAMALECA' });
      place.anim = null;
    }]);
  }
  return L;
}
const avisoSocorro = L => { L = L.filter(a => !a.extra); return !L.length ? null : L[0][0] === 'Trocar fralda' ? (S.poop ? 'Ela fez cocô!' : 'Ela fez xixi!') : 'Ela está com fome!'; };
// estas já têm cena própria (outro cenário, minijogo ou animação específica)
const CENA_PROPRIA = /jogar tênis|ver a moto|toboágua|de boia|regar plantas|plantar flor|ver as vacas|ferramentas|mengo|ir pescar|pescar!|cozinhar|fazer doces|usar o chapéu|álbum|ver fotos|provar o bolo|cheirar o bolo|enfeitar bolo|enfeitar o bolo|ir à missa|tocar o sino|conversar|contar do biso|no quintal|regar a horta/i;
// uma brincadeira com alguém: a cena, o que se ganha e o selo da casa
async function fazerAcao(p, acao) {
  place.brinde = PRESENTE_DE[acao[0]] || null;   // o brinquedo aparece na cena
  const rot = acao[0], casa = place.bg;
  if (/capacete|quepe/i.test(rot)) { place.chapeu = /quepe/i.test(rot) ? 'quepe' : /^bomb_/.test(casa) ? 'bombeiro' : 'capacete'; sfx('ok'); }   // fica na cabeça até sair do lugar
  if (rot === 'Pés na água') {   // cena própria: sentada na borda, com os pezinhos na piscina
    place.borda = true; sfx('splash');
    try { await fazer(acao, p.who); } finally { place.borda = false; }
  } else {
  if (!CENA_PROPRIA.test(rot)) {
    place.cena = Object.assign({ t0: T }, cenaDe(rot));
    if (place.cena.roupa === 'vagalume') place.vestida = { bg: place.bg, dia: S.dia, ate: S.min + 90 };   // fica de fantasia o resto da visita
    if (typeof acao[1] === 'function' && !place.anim) comecarAnim(tipoAnim(rot, 'B'), p.who);
  }
  await noCantinho(acao, p, () => fazer(acao, p.who));   // boneca, desenho, lanche... vão para o cômodo certo
  place.cena = null; if (typeof acao[1] === 'function') place.anim = null;
  }
  await ganhar(PRESENTE_DE[rot]); place.brinde = null;
  if (p.ach) grant(p.ach);
  selo(casa);
  await flushAch(); await conferirDesejo();
}
// ações de uma pessoa: fica no menu dela até escolher Voltar
async function comPessoa(p) {
  let sel = 0;
  for (; ;) {
    const ajuda = socorro(), lista = ajuda.concat(acoesDaVez(p), QUEM[chaveDe(p)] ? [['Conversar', () => conversar(p)]] : []);
    const i = await choose(lista.map(x => x[0]).concat(['Voltar']), { cols: 2, start: ajuda.length ? 0 : sel, prompt: avisoSocorro(ajuda) || undefined });
    if (i < 0 || i >= lista.length) return;
    if (i < ajuda.length) { await ajuda[i][1](); continue; }
    sel = i - ajuda.length;
    await fazerAcao(p, lista[i]);
  }
}
async function comQuem(pessoas) {
  pessoas = quemFicou(pessoas).filter(p => nasceu(ID_DE[p.who]));
  let sel = 0; place.anim = null; place.aconteceu = false;
  await imprevisto(true);
  for (; ;) {
    const ajuda = socorro();
    const marcas = marcasDaCasa(pessoas), antes = ajuda.length + marcas.length;   // a marca da casa vem primeiro
    const n = antes + pessoas.length, i = await choose(ajuda.map(a => a[0]).concat(marcas.map(a => a[0]), pessoas.map(p => p.t), ['Tirar foto', place.voltar || 'Ir embora']), { cols: 2, start: ajuda.length ? 0 : sel, prompt: avisoSocorro(ajuda) || 'Com quem?',
      tap: (x, y) => {   // tocar na pessoa abre o menu dela; tocar na Lilívia dá carinho
        if (y < 0 || y > 108) return;
        let k = -1, d = 24; pessoas.forEach((p, j) => { const a = place.actors.find(q => (q.nm || '').toUpperCase() === p.who); if (a && Math.abs(a.x - x) < d) { d = Math.abs(a.x - x); k = j; } });
        if (Math.abs(place.lx - x) < Math.min(d, 24)) { gracaNoLugar(x, y); return; }
        if (k >= 0) return antes + k;
      } });
    if (i === n) { await tirarFoto(); await flushAch(); await conferirDesejo(); continue; }
    if (i < 0 || i > n) return;
    if (i < ajuda.length) { await ajuda[i][1](); continue; }
    sel = i - ajuda.length;
    if (i < antes) await marcas[sel][1]();
    else if (pessoas[i - antes].ja) await pessoas[i - antes].ja(); else await comPessoa(pessoas[i - antes]);
    await imprevisto(false);
  }
}

// ---------- ações que usam minijogo ou algo especial ----------
const jogo = async (cfg, fx, bom, ruim, who, id) => {
  const hits = await timing(cfg);
  add(Object.assign({}, fx)); burst('star', 4, place.lx, 70);
  await say(hits >= Math.ceil((cfg.rounds || cfg.ings.length) * 0.7) ? bom : ruim, { who });
  if (id) await rewardStars(id, 1 + hits);
};
const cantar = async (fala, who) => {
  comecarAnim('musica', who);
  await say(fala, { who }); await playMelody(MELODIA.slice(0, 16), 0.26);
  place.anim = null;
  add({ diversao: 18, carinho: 12 }); burst('note', 5, place.lx, 70);
};
const doces = async () => {
  if (curStage() === 0) { add({ diversao: 12, carinho: 10 }); comecarAnim('bolo', 'TITIA THAMIREZ'); await say('A Lilívia ainda é bebezinha: só assistiu a titia mexer a panela, de olhos bem abertos.', { who: 'TITIA THAMIREZ' }); place.anim = null; return; }
  if (feito('doce') >= 2) { add({ fome: 14, carinho: 12 }); await say('Hoje já teve bastante docinho! Vamos guardar esses pra depois e comer uma fruta.', { who: 'TITIA THAMIREZ' }); return; }
  marcar('doce'); S.beliscou = S.min; const prato = await cookMenu(RECIPES_T, 'TITIA THAMIREZ', 'fazer', 'titia', 'titia', { diversao: 10 });
  if (prato) await entrega(prato, 'bruno', 'TITIA THAMIREZ');
};
const pescar = async () => {
  await say('O Wandinho amarrou a isca, jogou a linha e entregou a varinha: "Quando a boia afundar, puxa!"', { who: 'VOINHO WANDINHO' });
  const got = await pescaria(), real = got.filter(f => !f.boot);
  add({ diversao: 14 + real.length * 4, carinho: 12, sono: -3, fome: -2 }); grant('pesca'); burst('star', 4, place.lx, 70);
  if (real.length) { const cnt = {}; real.forEach(f => { cnt[f.n] = (cnt[f.n] || 0) + 1; }); await say('Pescaria do dia: ' + Object.keys(cnt).map(n => cnt[n] + 'x ' + n.replace(/^(um|uma) /, '').replace('!', '')).join(', ') + '.'); }
  await say(real.some(f => f.id === 'tucunare') ? 'Um tucunaré de verdade! O Wandinho tirou foto e mostrou pra família toda, orgulhoso demais.' : real.length >= 3 ? 'Que pescaria boa! O Wandinho disse que a Lilívia puxou a ele.' : real.length ? 'Pegou algum peixinho! Soltaram de volta pra crescer mais.' : 'Nenhum peixe hoje, mas a paisagem e o lanchinho valeram a pena.', { who: 'VOINHO WANDINHO' });
  await rewardStars('pesca', 1 + real.length);
};

// ---------- casa dos pais ----------
PLACES.casa = async function () {
  await say('Lilívia chegou em casa! O Papaleco e a Mamaleca abriram os braços.', { who: 'PAPALECO' });
  await comQuem([
    { t: 'Papaleco', who: 'PAPALECO', ach: 'papaleco', a: [
      ['Aviãozinho', 'O Papaleco levantou a Lilívia nos ombros e fez aviãozinho.', 'A', 'h'],
      ['Música nova', async () => { await violao('nova'); }],
      ['O livro dele', async () => { place.cena = { obj: 'livro', t0: T }; marcar('historia'); passar(10); add({ carinho: 18, diversao: 10, sono: 4 }); await say(ageM() < 24 ? 'O Papaleco abriu o livro que ele mesmo escreveu e leu uma página bem baixinho. Ela fechou os olhos na segunda linha.' : 'O Papaleco abriu o livro que ele mesmo escreveu. Ela virou três páginas de uma vez e disse: "Acabou!"', { who: 'PAPALECO' }); place.cena = null; }],
      ['Por quê?', async () => { passar(5); add({ carinho: 14, diversao: 12 }); await say(ageM() < 24 ? 'O Papaleco, que também é formado em Filosofia, perguntou o que é o tempo. Ela respondeu com um bocejo. Ele anotou.' : '"Por quê?" "Porque sim." "Por quê?" O Papaleco, formado em Filosofia, abriu um sorrisão: "Agora a conversa ficou boa!"', { who: 'PAPALECO' }); }],
      ['A moto dele', async () => { const antes = place.lx; place.lx = 214; place.moto = { x: 153 }; sfx('ok'); passar(10); add({ diversao: 20, carinho: 10 }); await say(ageM() < 120 ? 'O Papaleco mostrou a moto, desligada. Ela apertou a buzina: bi-bi! Passear de moto, só quando crescer.' : 'Capacete afivelado, ela conferiu o farol e a buzina com o pai. Bi-bi!', { who: 'PAPALECO' }); place.moto = null; place.lx = antes; }],
      ['Colo', 'No colo do Papaleco dá pra ouvir o coração dele. A Lilívia ficou bem quietinha.', 'R'],
      ['Sentimentos', 'O Papaleco, que é psicólogo, perguntou: "Como você está se sentindo hoje?" A Lilívia apontou o coração e sorriu.|"Todo sentimento é bem-vindo: alegria, raiva, sono, saudade. A gente conversa sobre todos."', 'C'],
      ['Ouvir história', async () => { await contarHistoria(novaHistoria(), 'PAPALECO'); }],
      ['Cosquinha', 'O Papaleco fez o bicho da cosquinha subir pela barriguinha. Haja risada!', 'B'],
      ['Dançar', 'O Papaleco rodopiou pela sala com a Lilívia agarradinha no peito.', 'B', 'm']] },
    { t: 'Mamaleca', who: 'MAMALECA', ach: 'mamaleca', a: [
      ['Cafuné', 'A Mamaleca fez cafuné e cantou baixinho até a Lilívia suspirar.', 'R'],
      ['Tribunal', 'A Mamaleca, que é advogada, virou juíza de brinquedo com a colher de pau: "Em nome da brincadeira, a Lilívia ganhou beijinho!"', 'B'],
      ['Penteado', 'A Mamaleca arrumou os cachinhos e colocou um laço. "Que moça linda!"', 'C'],
      ['Ler livrinho', async () => { await contarHistoria(novaHistoria(), 'MAMALECA'); }],
      ['Cadê? Achou!', 'A Mamaleca se escondeu atrás da almofada... "Cadê? Achou!" A Lilívia gargalhou toda vez.', 'B'],
      ['Lanchinho', 'A Mamaleca preparou uma frutinha amassada com todo carinho.', 'F', 'f']] }
  ]);
};

// ---------- consultório do Papaleco ----------
PLACES.consultorio = async function () {
  place.actors = [actor('papaleco', 92)]; place.lx = 148;
  await say('Bem-vinda ao meu consultório, filha! Duas poltronas: uma é minha e hoje a outra é sua.', { who: 'PAPALECO' });
  await comPessoa({ who: 'PAPALECO', ach: 'papaleco', a: [
    ['Sentimentos', 'O Papaleco perguntou: "Como você está se sentindo hoje?" A Lilívia apontou o coração e sorriu.|"Todo sentimento é bem-vindo: alegria, raiva, sono, saudade. A gente conversa sobre todos."', 'C'],
    ['Ser psicóloga', 'A Lilívia sentou na poltrona, cruzou as perninhas e perguntou: "Cuma cê tá?" O Papaleco respondeu bem sério.', 'S'],
    ['Ler um livro', async () => { await contarHistoria(novaHistoria(), 'PAPALECO'); }],
    ['Arrumar livros', 'Ela tirou um livro da estante. E outro. E mais doze. "Arrumado!", disse, orgulhosa.', 'S'],
    ['Desenhar', 'Desenharam uma carinha feliz, uma brava e uma com sono. A Lilívia escolheu a feliz.', 'S'],
    ['Os bonecos', 'Com os bonecos, fizeram a família toda: Papaleco, Mamaleca e uma Lilívia mandando em todos.', 'B'],
    ['Respirar', '"Cheira a florzinha... assopra a velinha." Os dois respiraram bem devagar.', 'R'],
    ['Abraço', 'O Papaleco deu um abraço demorado. O melhor atendimento do dia.', 'C']] });
  place.lx = 190;
};

// ---------- Voinha e Voinho ----------
const GENTE_DA_VOINHA = () => [
    { t: 'Voinha Edna', who: 'VOINHA EDNA', a: [...acaoDoJoelho(),
      ['Cozinhar!', async () => { const feito = await cookMenu(RECIPES_V, 'VOINHA EDNA', 'cozinhar', 'bolo', 'voinha'); if (/^(Bolo|Pudim)/.test(feito || '')) await entrega(feito, 'bruno', 'VOINHA EDNA'); }],
      ['Festa do buffet', festaBuffet],
      ['Colo da Voinha', 'A Voinha deu um abraço bem apertado e um beijo estalado!|No colo da Voinha tem cheirinho de bolo e muito cafuné.|"Minha netinha linda! Quer um beijo de açúcar?"', 'C'],
      ['Cantiga', 'A Voinha cantou uma musiquinha antiga e a Lilívia balançou no ritmo.', 'R', 'm'],
      ['Enfeitar o bolo', async () => { if (await enfeitarBolo('VOINHA EDNA')) await entrega('bolo', 'bruno', 'VOINHA EDNA'); }],
      ['Provar o bolo', 'A Voinha separou um pedacinho fofinho, soprou bem e deu na boquinha.', 'F', 'f'],
      ['Ver fotos', 'A Voinha abriu o álbum e contou quem é quem na família. A Lilívia apontou uma por uma.', 'S']] },
    { t: 'Voinho Wandinho', who: 'VOINHO WANDINHO', ach: 'wandinho', a: [
      ['Cavalinho', 'O Voinho fez cavalinho nas costas e a Lilívia riu até a barriga doer!|Upa, upa, cavalinho! O Wandinho trotou pela cozinha com a Lilívia nas costas.', 'A', 'h'],
      ['Ir pescar', async () => { await say('O Voinho pegou a vara e o chapéu: "Bora, pescar? Hoje o tucunaré não me escapa!"', { who: 'VOINHO WANDINHO' }); await visitInside('lago'); await say(ehSabado() ? 'De volta! Quando a Voinha chegar da feira, vai ter peixe fresco.' : 'De volta à cozinha! A Voinha já está com a frigideira pronta.', { who: ehSabado() ? 'VOINHO WANDINHO' : 'VOINHA EDNA' }); }],
      ['Causo de pescador', '"Uma vez peguei um peixe tão grande que a foto dele pesou dois quilos!" A Lilívia arregalou os olhos.', 'S'],
      ['Usar o chapéu', 'O Voinho colocou o chapéu na Lilívia. Sumiu a cabeça inteira!', 'B'],
      ['Assobiar', 'O Voinho assobiou igual passarinho. A Lilívia fez biquinho tentando imitar.', 'B', 'm'],
      ['No quintal', 'Passearam no quintal vendo as folhas, as formigas e um passarinho curioso.', 'B']] }
  ];
PLACES.voinha = async function () {
  place.actors = [actor('voinha', 50), actor('wandinho', 112)];
  if (joelhoDoi()) await chegadaComJoelho(); else await say('Lilívia! Que bom que você veio! Vem cozinhar com a vovó? Hoje a Cozinha da Edna está de portas abertas!', { who: 'VOINHA EDNA' });
  await say('Bora, pescar?', { who: 'VOINHO WANDINHO' });
  await comQuem(GENTE_DA_VOINHA());
};

// ---------- Bar do Zé Soldado ----------
PLACES.bar = async function () {
  place.actors = [actor('edilene', 30), actor('magal', 128)]; place.lx = 82;
  place.fregueses = sortearFregueses();
  await say('Cadê a bonitinha da titia?', { who: 'TIA EDILENE' });
  await say('Seja bem-vinda ao Bar do Zé Soldado, Lilívia! Aqui o seu Biso trabalhava, sabia? Hoje a Tia Edilene toca o balcão.', { who: 'TIA EDILENE' });
  await comQuem([
    { t: 'Tia Edilene', who: 'TIA EDILENE', a: [
      ['Suquinho', 'A Tia Edilene serviu um suquinho gelado, com canudinho colorido.', 'F', 'f'],
      ['Comer coxinha', 'Uma coxinha quentinha, bem crocante! A Lilívia comeu devagarzinho, soprando antes.', 'F', 'f'],
      ['Ajudar a servir', async () => { await jogo({ theme: 'danca', rounds: 4, title: 'SERVINDO NO BALCÃO' }, { diversao: 20, carinho: 8, sono: -4 }, 'Nenhum copo caiu! A Tia Edilene ficou orgulhosa da ajudante.', 'Alguns copos balançaram, mas ninguém se molhou.', 'TIA EDILENE', 'bar'); }],
      ['História do Zé', async () => { add({ carinho: 18, diversao: 6 }); await say('O Zé Soldado era um homem de bom coração que ajudava todo mundo do bairro. O Biso trabalhava aqui e fazia todos rirem.', { who: 'TIA EDILENE' }); await lembrarBiso('TIA EDILENE'); await say('A Tia Edilene mostrou o quadro na parede. "Esse lugar guarda muitas lembranças da nossa família."', { who: 'TIA EDILENE' }); grant('zesoldado'); }],
      ['Caixa do bar', 'A Lilívia apertou os botões da caixa registradora. Plim! Vendeu um abraço por um beijo.', 'S'],
      ['Colo da Tia', 'A Tia Edilene pegou no colo e mostrou a rua passando pela porta do bar.', 'C']] },
    { t: 'Magal', who: 'MAGAL', ach: 'magal', a: [
      ['A chuva!', 'Magal ergueu a cervejinha com canudinho, deu uma gargalhada e olhou pro céu: "A chuva!" Era a frase que o Biso sempre dizia.', 'B'],
      ['Imitar o Magal', 'A Lilívia apontou pro céu igualzinho. "A xuva!" O Magal quase caiu de rir.', 'B'],
      ['Usar o boné', 'O Magal colocou o boné virado na Lilívia. Ficou a maior estilosa do bar.', 'C'],
      ['Batucar', 'Magal batucou no balcão: tum, tum, tá! A Lilívia acompanhou com as mãozinhas.', 'B', 'm'],
      ['Dançar', 'O Magal puxou um passinho no meio do bar e todo mundo bateu palma.', 'A', 'hm'],
      ['Brindar', 'Tim-tim! O Magal com o copo dele e a Lilívia com a mamadeirinha de água.', 'B']] }
  ]);
  place.lx = 190;
};

// ---------- Miguel e Rafa ----------
PLACES.edilene = async function () {
  place.actors = [actor('miguel', 50), actor('rafa', 112)];
  await arteDoMiguel();
  await comQuem([
    { t: 'Miguel', who: 'MIGUEL', ach: 'miguel', a: [...acaoDoMiguel(),
      ['Ganhar coxinha', 'O Miguel entregou a primeira coxinha. "Pra você, Catarrenta, sempre!"', 'F', 'f'],
      ['Ver a moto', verMoto],
      ['Buzinar', 'Bi-bi! A Lilívia achou a buzina da moto e não quis mais largar.', 'B', 'm'],
      ['Jogar bola', 'O Miguel rolou a bola e a Lilívia devolveu do jeito dela. Golaço!', 'A'],
      ['Aviãozinho', 'Nheeeom! O Miguel fez a Lilívia voar pela cozinha.', 'A', 'h'],
      ['Toca aqui!', '"Toca aqui, Catarrenta!" Ela bateu a mãozinha e o Miguel fingiu que doeu muito.', 'B']] },
    { t: 'Rafa', who: 'RAFA', a: [
      ['Enrolar coxinha', async () => { await jogo({ theme: 'bolo', title: 'ENROLANDO COXINHAS', ings: ['flour', 'milk', 'egg', 'cookie'] }, { diversao: 20, carinho: 8, fome: 6 }, 'Coxinhas perfeitinhas! A Rafa tirou foto da bandeja.', 'Umas ficaram meio tortinhas, mas essas viram a merenda da casa.', 'RAFA', 'edilene'); grant('cozinha'); await provar({ n: 'Coxinha', i: [], ic: 'sweet' }, 'RAFA'); }],
      ['Brincar na massa', 'A Rafa deu um pedacinho de massa. A Lilívia amassou, puxou e sujou o nariz.', 'B'],
      ['Colo da Rafa', 'A Rafa pegou no colo e encheu as bochechas de beijinho.', 'C'],
      ['Tirar foto', 'Xis! A Rafa fez uma foto da Lilívia com a touca de cozinheira.', 'B'],
      ['Cantar', async () => { await cantar('A Rafa puxou uma música enquanto a coxinha fritava.', 'RAFA'); }],
      ['Cadê? Achou!', 'A Rafa se escondeu atrás da bandeja. "Achou!" De novo, de novo!', 'B']] }
  ]);
};

// ---------- Padrinhos Jhow e Marina ----------
// casa do Benício: a Tia Rayssa é a mãe dele
PLACES.rayssa = async function () {
  const tem = ageM() >= PEER_MODEL.benicio.from;
  place.actors = [actor('rayssa', 32), actor('phelipe', 78)].concat(tem ? [Object.assign(actor('benicio', 124), { peer: true })] : []);
  await say(!nasceu('benicio') ? 'Oi, princesa! Entra, que a casa é sua.' : tem ? sortear('rayssa1', ['Oi, princesa! O Benício ouviu o portão e já ficou todo agitado!', 'Entra, Lilívia! A casa está uma bagunça, mas é bagunça de criança feliz.', 'Olha quem chegou, filho! A sua amiga preferida!']) : sortear('rayssa0', ['Oi, princesa! O Benício está no soninho dele. Vem cá, que o colo é todo seu.', 'Shhh! O Benício acabou de dormir. Vamos conversar baixinho?']), { who: 'TIA RAYSSA' });
  await comQuem([{ t: 'Tia Rayssa', who: 'TIA RAYSSA', ach: 'rayssa', a: [
    ['Gravar vídeo', async () => { await jogo({ theme: 'danca', rounds: 4, title: 'LUZ, CÂMERA, AÇÃO!' }, { diversao: 22, carinho: 10, sono: -4 }, 'Corta! Ficou perfeito de primeira. A Lilívia nasceu para brilhar!', 'Saiu tremido e cheio de risada. O melhor vídeo do mundo!', 'TIA RAYSSA', 'rayssa'); }],
    ['Colo', 'No colo da Tia Rayssa tem cafuné, perfume bom e conversa mansa.', 'C'],
    ['Provar óculos', 'A Tia Rayssa pôs os óculos escuros na Lilívia. Que estilo!', 'B'],
    ['Espelho', 'As duas fizeram careta no espelho grande. O espelho fez igualzinho!', 'B'],
    ['Frutinha', 'A Tia Rayssa picou a fruta em formato de estrelinha.', 'F', 'f'],
    ['Cantar', async () => { await cantar(nasceu('benicio') ? 'A Tia Rayssa puxou a música da festa do Benício.' : 'A Tia Rayssa puxou uma música de festa.', 'TIA RAYSSA'); }]] },
  { t: 'Tio Phelipe', who: 'TIO PHELIPE', ach: 'phelipe', a: [
    ['Jogar bola', async () => { await jogo({ theme: 'danca', rounds: 4, title: 'CHUTE A GOL!' }, { diversao: 22, carinho: 8, sono: -6 }, 'Goooool! O Tio Phelipe saiu correndo de braços abertos pela sala!', 'A bola foi parar embaixo do sofá, e todo mundo caiu na risada.', 'TIO PHELIPE', 'phelipe'); }],
    ['Cavalinho', 'Pocotó, pocotó! O Tio Phelipe deu três voltas no tapete.', 'B'],
    ['Carrinhos', 'Vrum! O Tio Phelipe fez uma pista no tapete, com ponte, curva e posto de gasolina.', 'B'],
    ['Colo', 'No colo do Tio Phelipe dá para ver a sala inteira lá de cima.', 'C'],
    ['Lanchinho', 'O Tio Phelipe trouxe banana amassadinha com carinho.', 'F', 'f'],
    ['Montar bloquinhos', 'A torre ficou enorme! A Lilívia derrubou com um dedinho só.', 'S']] }].concat(tem ? [{ t: 'Benício', who: 'BENÍCIO', ach: 'amigos', a: AMIGOS.benicio }] : []));
};
// a Antonela, do Edinho e da Nathalia: 0 = ainda não, 1 = na barriga, 2 = nasceu
const faseAntonela = () => ageM() >= PEER_MODEL.antonela.from ? 2 : ageM() >= PEER_MODEL.antonela.from - 6 ? 1 : 0;
async function novidadeAntonela() {
  const f = faseAntonela();
  if (f === 2 && !S.ach.antonelinha) { sfx('good'); burst('heart', 8, place.lx, 60); await say('Ela chegou! Lilívia, esta é a Antonela. Antonela, esta é a prima de quem eu tanto falei!', { who: 'NATHALIA' }); await say('Agora eu sou pai! Já sei trocar fralda, dar banho e dormir em pé.', { who: 'EDINHO' }); grant('antonelinha'); }
  else if (f === 1 && !S.ach.antonela) await say('Temos novidade: tem um bebê a caminho! É uma menina, e o nome dela é Antonela.', { who: 'NATHALIA' });
}
// o Pietro: primeiro na barriga da Tia Estela, depois no tapete (0 = ainda não, 1 = na barriga, 2 = nasceu)
const fasePietro = () => ageM() >= PEER_MODEL.pietro.from ? 2 : ageM() >= PEER_MODEL.pietro.from - 5 ? 1 : 0;
const estelaHoje = x => Object.assign(actor('estela', x), fasePietro() === 1 ? { gravida: true, top: '#e8789c' } : {});
const GRAVIDA = ['Adivinha? Tem um bebê aqui na minha barriga! O nome dele é Pietro.', 'Sente só: ele chuta toda vez que ouve a sua voz!', 'O Pietro está quase chegando. Você vai ser a amiga mais velha!'];
// casa do Tio Petrous e da Tia Estela
PLACES.casapetrous = async function () {
  const f = fasePietro(), bebe = f === 2;
  place.actors = [actor('petrous', 40), estelaHoje(bebe ? 86 : 100)].concat(bebe ? [Object.assign(actor('pietro', 134), { peer: true })] : []);
  await say(sortear('cpet1', ['Campeã! Em casa o treino é outro: hoje é levantamento de almofada!', 'Pode entrar! Deixa o sapato aí e escolhe o seu lugar no sofá.', 'Olha a visita boa! Eu já ia ligar o liquidificador.']), { who: 'TIO PETROUS' });
  if (bebe && !S.ach.pietro) { await say('Temos novidade! Este é o Pietro, o nosso bebê. Ele estava louco para conhecer você!', { who: 'TIA ESTELA' }); grant('pietro'); }
  else if (f === 1) await say(sortear('gravida', GRAVIDA), { who: 'TIA ESTELA' });
  await comQuem([{ t: 'Tio Petrous', who: 'TIO PETROUS', ach: 'petrous', semExtras: true, a: [
    ['Fazer vitamina', jogoVitamina],
    ['Barra na porta', 'O Tio Petrous fez barra na porta da sala. A cada subida, uma careta para a Lilívia!', 'B'],
    ['Varrer a casa', 'O Tio Petrous varre contando as repetições: um, dois, três! A Lilívia comandou tudo de cima do sofá.', 'B'],
    ['Aviãozinho', 'Vuuum! O avião careca decolou da sala e pousou na cozinha.', 'A', 'h'],
    ['Colo', 'O braço é de pedra, mas o colo do Tio Petrous é de algodão.', 'C'],
    ['Omelete', 'Omelete fofinha do Tio Petrous. O segredo é bater os ovos cantando.', 'F', 'f']] },
  { t: 'Tia Estela', who: 'TIA ESTELA', ach: 'estela', semExtras: true, a: (f === 1 ? [['Ouvir a barriga', 'A Lilívia encostou o ouvido na barriga da Tia Estela. Tum! Foi um chute. O Pietro já quer jogar bola!', 'C']] : []).concat([
    ['Dançar na sala', async () => { await jogo({ theme: 'danca', rounds: 4, title: 'DANÇA NA SALA' }, { diversao: 22, carinho: 8, sono: -5 }, 'Que passos! A Tia Estela afastou o sofá e a sala virou pista de dança.', 'Uma foi para lá, a outra para cá, e as duas caíram na risada.', 'TIA ESTELA', 'estela'); }],
    ['Foto do casamento', 'A Tia Estela mostrou o quadro da parede: "Olha o Petrous de gravata! O paletó quase não fechou no braço."', 'S'],
    ['Cafuné', 'Cafuné no sofá, janela aberta e nenhuma pressa.', 'C'],
    ['Regar plantas', 'A Tia Estela deu um regador pequenininho. Cada planta ganhou água e um bom-dia.', 'S'],
    ['Descansar', 'As duas deitaram no tapete e ficaram ouvindo a chaleira chiar.', 'R']]) }
  ].concat(bebe ? [{ t: 'Pietro', who: 'PIETRO', ach: 'amigos', a: AMIGOS.pietro }] : []));
};
// vitamina: o copo do liquidificador pega as frutas; meia de treino não entra na receita!
function drawFruta(c, k, x, y) {
  x = Math.round(x); y = Math.round(y);
  if (k === 0) { R(c, x - 6, y - 2, 3, 4, '#f8d030'); R(c, x - 4, y + 1, 8, 4, '#f8d030'); R(c, x + 3, y - 2, 3, 5, '#f8d030'); R(c, x - 6, y - 4, 2, 2, '#8a6a20'); R(c, x - 3, y + 1, 6, 1, '#fff0a0'); }
  else if (k === 1) { disc(c, x, y, 5, 5, '#e02c44'); R(c, x - 3, y - 6, 7, 2, '#4a9a3a'); [[-2, -1], [2, 0], [0, 3]].forEach(([a, b]) => R(c, x + a, y + b, 1, 1, '#ffe0a0')); }
  else if (k === 2) { disc(c, x, y, 6, 6, '#f08a2a'); R(c, x - 3, y - 3, 2, 2, '#ffc070'); R(c, x, y - 7, 2, 2, '#4a9a3a'); }
  else if (k === 3) { [[-3, -2], [3, -2], [0, 2], [0, -3], [0, 6]].forEach(([a, b]) => disc(c, x + a, y + b, 3, 3, '#7a3aa8')); R(c, x, y - 8, 1, 3, '#4a7a3a'); R(c, x - 1, y - 3, 1, 1, '#c8a0e8'); }
  else { R(c, x - 3, y - 7, 6, 10, '#e8ecf4'); R(c, x - 3, y + 1, 10, 5, '#e8ecf4'); R(c, x - 3, y - 6, 6, 2, '#4a86d0'); R(c, x + 5, y + 1, 2, 5, '#4a86d0'); if ((T >> 3) & 1) { R(c, x - 6, y - 10, 1, 3, '#8ac04a'); R(c, x + 5, y - 10, 1, 3, '#8ac04a'); } }
}
async function jogoVitamina() {
  const CF = ['#fbe48a', '#f48aa0', '#f8b060', '#a878d0'], caem = [], cores = []; let x = 120, alvo = 120, n = 0, eca = -99, ult = T, ultimo = T; const META = 15;
  await partida(24, (c, r) => {
    const dt = Math.min(5, T - ultimo); ultimo = T; if (held.left) alvo -= 3 * dt; if (held.right) alvo += 3 * dt; alvo = clamp(alvo, 20, 220); x += (alvo - x) * Math.min(1, .22 * dt);
    if (T - ult > 30) { ult = T; caem.push({ x: 22 + Math.random() * 196, y: -8, v: .8 + Math.random() * .4 + n * .03, k: Math.random() < .24 ? 4 : Math.floor(Math.random() * 4) }); }
    R(c, 0, 0, W, 112, '#eaf4e4'); for (let i = 0; i < 15; i++) R(c, i * 16, 0, 1, 90, '#d8e8d0'); for (let j = 0; j < 6; j++) R(c, 0, j * 16, W, 1, '#d8e8d0'); R(c, 0, 96, W, 16, '#c89868'); R(c, 0, 96, W, 2, '#e0b888');
    retrato(c, 'petrous', 26, 110, 1.3, { prop: null, wave: false }); lili(c, 216, 109, 1.05, { pose: T - eca > 40 && n ? 'up' : undefined });
    for (let i = caem.length - 1; i >= 0; i--) { const e = caem[i]; e.y += e.v * dt; if (Math.abs(e.x - x) < 15 && e.y > 58 && e.y < 74) { caem.splice(i, 1); if (e.k === 4) { n = Math.max(0, n - 2); cores.splice(-2); eca = T; sfx('miss'); } else { n++; cores.push(CF[e.k]); tone(420 + n * 26, .09, 'triangle', .06); burst('star', 1, x, 58); } continue; } if (e.y > 104) caem.splice(i, 1); else drawFruta(c, e.k, e.x, e.y); }
    const X = Math.round(x + (T - eca < 20 ? Math.sin(T) * 3 : 0)); R(c, X - 12, 62, 24, 32, '#24243a'); R(c, X - 11, 63, 22, 30, '#dff0f8'); cores.slice(0, META).forEach((k, i) => R(c, X - 11, 91 - i * 2, 22, 2, k)); R(c, X - 9, 65, 2, 24, 'rgba(255,255,255,.7)'); R(c, X + 12, 68, 4, 2, '#24243a'); R(c, X + 14, 68, 2, 16, '#24243a'); R(c, X + 12, 82, 4, 2, '#24243a'); R(c, X - 14, 94, 28, 12, '#c8303a'); disc(c, X, 100, 3, 3, '#f4f4f8');
    { const t = n + ' de ' + META; R(c, 4, 4, Font.width(t) + 8, 12, '#fffaf0'); Font.draw(c, t, 8, 6, '#303040'); } if (T - eca < 40) Font.draw(c, 'Eca, meia!', X - (Font.width('Eca, meia!') >> 1), 46, '#4a7a2a', '#ffffff'); faixa(c, 'Pegue as frutas e fuja das meias!'); barraTempo(c, r);
  }, e => { if (e.x !== undefined) alvo = e.x; if (e.k === 'left') alvo -= 16; if (e.k === 'right') alvo += 16; if (n >= META) return true; });
  passar(10); add(Object.assign({ diversao: 12 + n, carinho: 6 }, curStage() ? { fome: Math.min(20, n * 2) } : {})); if (n >= META) grant('vitamina');
  await say(n >= META ? 'Copo cheio! A vitamina ficou tão boa que o Tio Petrous lambeu o bigode que ele nem tem.' : n > 5 ? 'Tchrrrr! Vitamina de ' + n + ' frutas, com espuminha em cima.' : 'Saiu meio copinho, mas foi feito com amor. E sem meia!', { who: 'TIO PETROUS' });
  await rewardStars('vitamina', Math.min(5, Math.round(n / 3)));
}
// academia do Tio Petrous: baixinho, careca e muito forte. A Tia Estela também dá aula, e o Pietro treina no tapete
PLACES.academia = async function () {
  const bebe = ageM() >= PEER_MODEL.pietro.from;   // o Pietro é quase dois anos mais novo: chega depois
  place.lx = 208; place.actors = [noEspelho(22), actor('petrous', 88), estelaHoje(130)].concat(bebe ? [Object.assign(actor('pietro', 168), { peer: true })] : []);
  await say(sortear('acad1', ['Olha quem chegou para treinar! Aquecimento de hoje: um abraço bem forte!', 'Bem-vinda à academia, campeã! Aqui o peso mais pesado é a saudade.', 'Lilívia na área! Pode aumentar a música, que agora o treino ficou bom!']), { who: 'TIO PETROUS' });
  if (bebe && !S.ach.pietro) { await say('Temos novidade! Este é o Pietro, o nosso bebê. Ele estava louco para conhecer você!', { who: 'TIA ESTELA' }); grant('pietro'); }
  else await say(fasePietro() === 1 ? sortear('gravida', GRAVIDA) : bebe ? sortear('acad2', ['O Pietro já estava no tapete esperando a parceira de treino.', 'Aqui o treino é em família: todo mundo junto, até o Pietro!', 'Vem, Lilívia! Hoje tem bola gigante, música e muita risada.']) : sortear('acad3', ['Vem, Lilívia! Hoje tem bola gigante, música e muita risada.', 'O tapete colorido já está esperando por você!', 'Chegou a minha aluna preferida! Vamos começar?']), { who: 'TIA ESTELA' });
  await say(sortear('espelho1', ESPELHO), { who: 'GUILHERME' });
  await comQuem([{ t: 'Tio Petrous', who: 'TIO PETROUS', ach: 'petrous', a: [
    ['Levantar peso', jogoPeso],
    ['Voar alto', 'Um, dois, três e... upa! O Tio Petrous levantou a Lilívia lá no alto, com um braço só de força e o outro de cuidado.', 'A', 'h'],
    ['Carinho na careca', 'A mãozinha passou na careca do Tio Petrous. Lisinha, lisinha! Ele fechou os olhos e riu.', 'C'],
    ['Muque', 'O Tio Petrous mostrou o muque. A Lilívia apertou com um dedinho: duro igual pedra!', 'B'],
    ['Flexão', 'O Tio Petrous fez flexão e ganhou um beijinho a cada descida. Fez trinta!', 'A'],
    ['Banana amassada', 'Lanche de campeã: banana amassada com aveia, receita do Tio Petrous.', 'F', 'f']] },
  { t: 'Tia Estela', who: 'TIA ESTELA', ach: 'estela', a: [
    ['Circuito', async () => { await jogo({ theme: 'danca', rounds: 5, title: 'CIRCUITO DA ESTELA' }, { diversao: 22, carinho: 6, sono: -6 }, 'Circuito completo! A Tia Estela marcou o tempo: recorde da academia!', 'Faltou fôlego de tanto rir. A Tia Estela disse que risada também é treino.', 'TIA ESTELA', 'estela'); }],
    ['Colo', 'No colo da Tia Estela a música ficou baixinha e o mundo ficou calmo.', 'C'],
    ['Bola gigante', 'Boing, boing! A Lilívia balançou na bola gigante, bem segura pela Tia Estela.', 'A', 'h'],
    ['Alongar', 'Estica os bracinhos, estica as perninhas... A Tia Estela alongou a Lilívia bem devagar. Que preguiça gostosa!', 'R'],
    ['Dançar', 'A Tia Estela aumentou o som e as duas rodopiaram na frente do espelho.', 'A', 'm'],
    ['Careta no espelho', 'O espelho da academia é enorme. A careta das duas também!', 'B']] }
  ].concat(bebe ? [{ t: 'Pietro', who: 'PIETRO', ach: 'amigos', a: AMIGOS.pietro }] : [], [guilhermeNoEspelho()])); place.lx = 190;
};
// casa da Dudinha, com o Tio KaDu e a Tia Carol. No Natal tem árvore para enfeitar
const ehNatal = () => hojeDela().getMonth() === 11;
const ehViradaDoAno = () => { const d = hojeDela(); return d.getMonth() === 0 && d.getDate() <= 6; };
const anoDaArvore = () => { const d = hojeDela(); return d.getFullYear() - (d.getMonth() === 0 ? 1 : 0); };
const minhasBolas = () => S && S.arvore && S.arvore.ano === anoDaArvore() && Array.isArray(S.arvore.b) ? S.arvore.b : [];
const COR_BOLA = ['#c8202c', '#f0b828', '#ffffff', '#4a9ae8', '#e878b0'];
function bolasDaArvore(c, x, y, k) { minhasBolas().forEach(([a, b, q]) => { const X = Math.round(x + a * k), Y = Math.round(y + b * k), r = Math.max(2, Math.round(k * 1.4)); disc(c, X, Y, r, r, COR_BOLA[q % 5]); R(c, X - 1, Y - 1, 1, 1, 'rgba(255,255,255,.9)'); }); }
PLACES.kadu = async function () {
  const natal = ehNatal();
  place.actors = [actor('kadu', 30), actor('carol', 78), Object.assign(actor('dudinha', 124), { peer: true })];
  await say(natal && minhasBolas().length < 10 ? 'Que bom que você veio! Falta alguém especial para terminar de enfeitar a nossa árvore.' : sortear('kadu1', ['Chegou a amiga da Dudinha! Pode entrar, que a bagunça já começou.', 'Oi, Lilívia! A Dudinha separou os blocos e está esperando por você.', 'Olha quem veio! Hoje a casa ficou completa.']), { who: pick(['TIO KADU', 'TIA CAROL']) });
  await comQuem([{ t: 'Tio KaDu', who: 'TIO KADU', ach: 'kadu', a: (natal ? [['Enfeitar a árvore', enfeitarArvore]] : []).concat([
    ['Torre de blocos', jogoTorre],
    ['Ver do alto', 'No ombro do Tio KaDu, a Lilívia quase encostou no teto. Dá para ver a casa inteira lá de cima!', 'A', 'h'],
    ['Cabaninha', 'O Tio KaDu puxou a cortina e pronto: a cabaninha mais chique da cidade.', 'B'],
    ['Careta', 'O Tio KaDu inflou as bochechas e ficou vesgo. A Lilívia riu tanto que soluçou.', 'B'],
    ['Colo', 'No colo do Tio KaDu cabem duas: a Lilívia de um lado e a Dudinha do outro.', 'C'],
    ['Lanchinho', 'O Tio KaDu montou um pratinho com frutas em formato de sorriso.', 'F', 'f']]) },
  { t: 'Tia Carol', who: 'TIA CAROL', ach: 'carol', a: [
    ['Desfile', async () => { await jogo({ theme: 'danca', rounds: 4, title: 'DESFILE NA SALA' }, { diversao: 22, carinho: 10, sono: -4 }, 'Palmas para as modelos! A cortina virou passarela e a Tia Carol filmou tudo.', 'Teve tropeço, teve risada e teve pose. O melhor desfile do ano!', 'TIA CAROL', 'carol'); }],
    ['Laço branco', 'A Tia Carol fez um laço branco para cada uma. Agora são duas amigas combinando!', 'C'],
    ['Colo', 'O colo da Tia Carol é macio e tem cheirinho de casa boa.', 'C'],
    ['Cantar', async () => { await cantar('A Tia Carol cantou baixinho, e a Dudinha fez o coro.', 'TIA CAROL'); }],
    ['Ninar', 'A Tia Carol balançou devagar, para lá e para cá. Os olhinhos foram fechando...', 'R'],
    ['Olhar a janela', 'A Tia Carol abriu a cortina e contou os passarinhos junto com a Lilívia.', 'S']] },
  { t: 'Dudinha', who: 'DUDINHA', ach: 'dudinha', a: AMIGOS.dudinha }]);
};
// torre de blocos: o bloco passa de um lado para o outro; toque para soltar em cima da torre
async function jogoTorre(emCasa) {
  const CB = ['#e84a50', '#f8c030', '#4a86d0', '#5ac07a', '#e878b0', '#8a5ac8'], A2 = 10, L0 = 58, torre = [{ x: 120, w: L0 }]; let x = 60, v = 1, n = 0, perf = -99, cai = null, ultimo = T, fim = 0, vidas = S.desafio ? 1 : 3;   // no modo calmo, três chances
  await partida(60, c => {
    const dt = Math.min(5, T - ultimo), topo = torre[torre.length - 1], sobe = Math.max(0, torre.length - 6) * A2; ultimo = T;
    if (!fim) { x += v * dt * (1 + n * .09); if (x > 186) { x = 186; v = -1; } if (x < 54) { x = 54; v = 1; } }
    R(c, 0, 0, W, 112, n > 11 ? '#2a2a5c' : n > 6 ? '#f8c8a0' : '#cfeaf8'); if (n > 11) for (let i = 0; i < 24; i++) R(c, (i * 53) % W, (i * 37) % 90, 1, 1, '#fff6c0'); else [[40, 26], [196, 40]].forEach(([a, b]) => { const y = b + sobe * .4; if (y < 100) { disc(c, a, y, 14, 5, '#ffffff'); disc(c, a + 9, y + 2, 10, 4, '#ffffff'); } });
    if (sobe < 40) R(c, 0, 100 + sobe, W, 12, '#c89868');
    torre.forEach((b, i) => { const y = 100 - (i + 1) * A2 + sobe; if (y > 112 || y < -A2) return; const k = i ? CB[(i - 1) % 6] : '#8a6a4a'; R(c, b.x - b.w / 2, y, b.w, A2 - 1, k); R(c, b.x - b.w / 2, y, b.w, 2, 'rgba(255,255,255,.4)'); R(c, b.x - b.w / 2, y + A2 - 2, b.w, 1, 'rgba(0,0,0,.2)'); });
    if (!fim) { const y = 100 - (torre.length + 1) * A2 + sobe - 5, k = CB[(torre.length - 1) % 6]; R(c, x - topo.w / 2, y, topo.w, A2 - 1, k); R(c, x - topo.w / 2, y, topo.w, 2, 'rgba(255,255,255,.4)'); }
    if (cai && cai.y < 120) { cai.y += dt * 2; R(c, cai.x - cai.w / 2, cai.y, cai.w, A2 - 1, cai.k); }
    if (sobe < 40) { lili(c, 24, 108 + sobe, 1.1, { pose: T - perf < 40 ? 'up' : undefined }); retrato(c, emCasa ? 'papaleco' : 'dudinha', 216, 108 + sobe, emCasa ? 1 : 1.2); }
    Font.draw(c, 'Altura: ' + n, 8, 6, n > 11 ? '#ffffff' : '#303040'); { const t = 'Recorde: ' + Math.max(S.torre || 0, n); Font.draw(c, t, 232 - Font.width(t), 6, n > 11 ? '#ffffff' : '#303040'); }
    if (T - perf < 40) Font.draw(c, 'PERFEITO!', 120 - (Font.width('PERFEITO!') >> 1), 20, '#e8407a', '#ffffff'); faixa(c, vidas > 1 ? 'Toque para soltar o bloco! Chances: ' + vidas : 'Toque para soltar o bloco! Última chance!');
  }, e => {
    if (e.k && e.k !== 'a') return; const b = torre[torre.length - 1], d = x - b.x, k = CB[(torre.length - 1) % 6], y = 100 - (torre.length + 1) * A2 + Math.max(0, torre.length - 6) * A2;
    if (Math.abs(d) <= 4) { torre.push({ x: b.x, w: b.w }); n++; perf = T; sfx('good'); burst('star', 3, b.x, y); }
    else { const w = b.w - Math.abs(d); if (w < 5) { sfx('miss'); cai = { x, w: b.w, y, k }; if (--vidas <= 0) { fim = 1; return true; } x = v > 0 ? 54 : 186; return; } const nx = b.x + d / 2; torre.push({ x: nx, w }); cai = { x: d > 0 ? nx + w / 2 + Math.abs(d) / 2 : nx - w / 2 - Math.abs(d) / 2, w: Math.abs(d), y, k }; n++; tone(300 + n * 24, .08, 'triangle', .06); }
    x = v > 0 ? 54 : 186;
  });
  const rec = n > (S.torre || 0) && S.torre; S.torre = Math.max(S.torre || 0, n); passar(10); add({ diversao: 12 + Math.min(18, n * 2), carinho: 6 }); if (n >= 10) grant('torre');
  if (emCasa) { await say((n >= 10 ? n + ' blocos! A torre passou da altura do Papaleco!' : n >= 4 ? 'Torre de ' + n + ' blocos! Uuuui... a Lilívia derrubou tudo e riu.' : 'Ploft! A torre deitou para descansar. Bora construir outra?') + (rec ? ' Novo recorde!' : ''), { who: 'PAPALECO' }); return; }
  await say((n >= 10 ? n + ' blocos! A torre passou da altura do Tio KaDu!' : n >= 4 ? 'Torre de ' + n + ' blocos! A Dudinha bateu palma e depois derrubou tudo.' : 'Ploft! A torre deitou para descansar. Bora construir outra?') + (rec ? ' Novo recorde!' : ''), { who: 'TIO KADU' });
  await rewardStars('torre', Math.min(5, n >> 1));
}
// árvore de Natal: cada bolinha fica onde a família colocar, até o Dia de Reis
async function enfeitarArvore() {
  const K = 2.4, X = 120, Y = 106, b = minhasBolas().slice(0, 9); let mx = 0, my = -20;
  const cabe = (a, y) => y <= -7 && y >= -37 && Math.abs(a) <= (y > -20 ? 15 : y > -30 ? 11 : 6);
  S.arvore = { ano: anoDaArvore(), b };
  await partida(75, c => {
    R(c, 0, 0, W, 112, '#ece4d6'); for (let x = 0; x < W; x += 12) R(c, x, 0, 3, 96, '#dcd2c0'); R(c, 0, 94, W, 18, '#d0cabe'); disc(c, X, Y, 48, 6, '#2f8a5c'); drawPinheiro(c, X, Y, K); bolasDaArvore(c, X, Y, K);
    lili(c, 34, 108, 1.4, { pose: 'up' }); retrato(c, 'dudinha', 204, 108, 1.5); const q = Math.round(X + mx * K), z = Math.round(Y + my * K); if ((T >> 4) & 1) { R(c, q - 5, z, 3, 1, '#ffffff'); R(c, q + 3, z, 3, 1, '#ffffff'); R(c, q, z - 5, 1, 3, '#ffffff'); R(c, q, z + 3, 1, 3, '#ffffff'); }
    faixa(c, 'Toque na árvore: faltam ' + (10 - b.length)); }, e => {
    if (e.k && e.k !== 'a') { const d = { left: [-3, 0], right: [3, 0], up: [0, -3], down: [0, 3] }[e.k]; if (d && cabe(mx + d[0], my + d[1])) { mx += d[0]; my += d[1]; } return; }
    if (e.x !== undefined) { const a = (e.x - X) / K, y = (e.y - Y) / K; if (!cabe(a, y)) return; mx = Math.round(a); my = Math.round(y); }
    b.push([mx, my, b.length]); sfx('ok'); burst('star', 2, X + mx * K, Y + my * K); if (b.length >= 10) return true;
  });
  passar(15); add({ diversao: 20, carinho: 12 }); save();
  if (b.length >= 10) { grant('arvore'); sfx('grow'); burst('star', 10, 160, 40); await playMelody([330, 330, 330, 330, 330, 330, 330, 392, 262, 294, 330], .2); await say('Ficou a árvore mais linda da cidade! E cada bolinha tem um pedacinho da Lilívia.', { who: 'TIA CAROL' }); await rewardStars('arvore', 3); }
  else await say('Já está ficando linda! As bolinhas que faltam ficam guardadas para você.', { who: 'TIA CAROL' });
}
// levantar peso: toques rápidos sobem a barra; cada carga é mais maluca que a outra
const CARGAS = ['duas nuvens de algodão', 'dois ursinhos', 'dois bolos da Voinha', 'duas melancias', 'dois sofás', 'dois elefantes'];
function drawCarga(c, n, x, y) {
  const d = (a, b, r, s, k) => disc(c, Math.round(x + a), Math.round(y + b), r, s, k), q = (a, b, w, h, k) => R(c, Math.round(x + a), Math.round(y + b), w, h, k);
  if (n === 0) { d(-5, 1, 6, 5, '#f8b8d4'); d(5, 1, 6, 5, '#f8b8d4'); d(0, -3, 7, 6, '#fcd4e6'); }
  else if (n === 1) { d(-6, -8, 3, 3, '#8a5830'); d(6, -8, 3, 3, '#8a5830'); d(0, -2, 9, 8, '#a8703c'); d(0, 1, 4, 3, '#e0b080'); q(-4, -5, 2, 2, '#201008'); q(3, -5, 2, 2, '#201008'); q(-1, -1, 2, 2, '#201008'); }
  else if (n === 2) { q(-11, 0, 22, 9, '#c8864a'); q(-11, -4, 22, 6, '#fff4e4'); q(-8, 2, 3, 3, '#fff4e4'); q(3, 2, 3, 4, '#fff4e4'); d(0, -7, 3, 3, '#e8303a'); }
  else if (n === 3) { d(0, 0, 13, 10, '#2f8a48'); [-8, -2, 4, 9].forEach(a => q(a, -7, 2, 14, '#1f6a38')); d(-5, -4, 2, 2, '#7ad08a'); }
  else if (n === 4) { q(-15, -9, 30, 12, '#c8505a'); q(-17, -4, 6, 13, '#a83a46'); q(11, -4, 6, 13, '#a83a46'); q(-11, 1, 22, 7, '#e07a82'); q(-15, 9, 3, 3, '#5a3a24'); q(12, 9, 3, 3, '#5a3a24'); }
  else { d(0, 0, 15, 12, '#9aa4b8'); d(-11, -3, 7, 8, '#b4bccc'); d(11, -3, 7, 8, '#b4bccc'); q(-2, 2, 5, 14, '#8a94a8'); q(-6, -4, 2, 3, '#24243a'); q(5, -4, 2, 3, '#24243a'); }
}
async function jogoPeso() {
  let h = 0, n = 0, festa = -99, ultimo = T; const st = curStage(), k = [1.7, 1.7, 1.6, 1.5, 1.5, 1.5, 1.5, 1.5][st], alto = alturaLili(st) / PSC[st] * k, MAX = CARGAS.length;
  await partida(20, (c, r) => {
    const dt = Math.min(6, T - ultimo); ultimo = T; h = Math.max(0, h - dt * (.28 + n * .05));
    drawInterior(c, 'academia', T); const comemora = T - festa < 40, treme = h > 60 && !comemora ? Math.round(Math.sin(T / 2)) : 0;
    retrato(c, 'petrous', 40, 107, 1.8, comemora ? { arms: 'up', prop: null } : { wave: false });
    lili(c, 128 + treme, 107, k, { pose: h > 8 || comemora ? 'up' : undefined });
    const i = Math.min(n, MAX - 1), y = Math.round(107 - Math.max(12, alto * (.35 + .72 * h / 100))) - 2; R(c, 92 + treme, y, 72, 3, '#24243a'); R(c, 92 + treme, y, 72, 2, '#e4e8f0'); if (n < MAX) { drawCarga(c, i, 88 + treme, y); drawCarga(c, i, 168 + treme, y); }
    R(c, 222, 20, 10, 78, '#24243a'); R(c, 223, 21, 8, 76, '#f4f4f8'); const a = Math.round(76 * h / 100); R(c, 223, 97 - a, 8, a, h > 66 ? '#5ac07a' : h > 33 ? '#f8c030' : '#e8606a');
    { const t = 'Carga ' + Math.min(n + 1, MAX) + ' de ' + MAX, w = Font.width(t) + 8; R(c, 6, 9, w, 12, '#fffaf0'); Font.draw(c, t, 10, 11, '#303040'); }
    faixa(c, 'Toque rápido para levantar!'); { const t = n < MAX ? 'Agora: ' + CARGAS[i] : 'Levantou tudo!'; Font.draw(c, t, (W - Font.width(t)) >> 1, 134, '#a04a6a'); } barraTempo(c, r);
  }, e => {
    if (e.k && e.k !== 'a') return; h += 14; tone(200 + h * 3, .06, 'square', .035);
    if (h >= 100) { n++; h = 0; festa = T; sfx('good'); burst('star', 7, 128, 34); if (n >= MAX) return true; }
  });
  passar(10); add({ diversao: 14 + n * 3, carinho: 6, sono: -5 });
  await say(n >= MAX ? 'Inacreditável! A Lilívia levantou até ' + CARGAS[MAX - 1] + '! O Tio Petrous pediu autógrafo.' : n ? 'Que força! A Lilívia levantou ' + CARGAS[n - 1] + '. ' + sortear('peso', ['O Tio Petrous bateu palma!', '"Essa é das minhas!", disse o Tio Petrous.', 'O Tio Petrous já quer contratar!']) : 'Hoje o peso ganhou. O Tio Petrous disse que descansar também faz parte do treino.', { who: 'TIO PETROUS' });
  if (n >= MAX) grant('elefantes'); await rewardStars('petrous', Math.min(5, n));
}
// lembranças do Biso: a cena fica em tom de foto antiga
async function lembrarBiso(who) {
  const m = sortear('biso', [
    ['O seu Biso era trabalhador e adorava ver a família reunida.', 'Ele atendia no balcão, sempre com um sorriso e uma história.'],
    ['Quando o céu escurecia, ele abria os braços e avisava: "A chuva!"', 'Todo mundo ria. E o Magal repete até hoje.'],
    ['No Bar do Zé Soldado, ninguém ficava triste perto dele.', 'Quem chegava calado saía rindo.'],
    ['Ele ajeitava os óculos, olhava bem para a gente e já vinha uma piada.', 'Você tem o mesmo jeitinho de olhar, sabia?'],
    ['Nos domingos, a mesa ficava pequena para tanta gente.', 'E ele gostava era assim: apertado, barulhento e feliz.'],
    ['O suéter azul era o preferido dele.', 'No abraço dele cabia a família inteira.'],
    ['Ele não conheceu você, Lilívia, mas ia ficar todo bobo.', 'O amor dele está em tudo o que a gente conta.'],
    ['De manhã cedo, ele abria o bar e varria a calçada.', 'Dava bom-dia para a rua inteira, um por um.']
  ]), chuva = /A chuva/.test(m[0]);
  const t0 = T; await fadeTo(1);
  overlay = c => {
    drawInterior(c, 'bar', T);
    if (chuva) for (let i = 0; i < 26; i++) R(c, (i * 37 + 11) % 240, (i * 53 + T * 2) % 112, 1, 5, 'rgba(220,235,255,.8)');
    c.save(); c.globalCompositeOperation = 'saturation'; R(c, 0, 0, W, 112, '#808080'); c.restore(); c.fillStyle = 'rgba(205,150,80,.28)'; c.fillRect(0, 0, W, 112);
    drawSized(c, 112, 108, 2.1, cc => drawPerson(cc, 0, 0, Object.assign({ t: T }, PEOPLE.biso, chuva ? { arms: 'up' } : { wave: true })));   // o Biso fica colorido, no meio da foto antiga
    [[0, 0, W, 5], [0, 107, W, 5], [0, 0, 5, 112], [W - 5, 0, 5, 112]].forEach(([x, y, w, h]) => R(c, x, y, w, h, '#fbf3e0')); R(c, 231 - Font.width('LEMBRANÇA') - 6, 9, Font.width('LEMBRANÇA') + 6, 11, '#fbf3e0'); Font.draw(c, 'LEMBRANÇA', 228 - Font.width('LEMBRANÇA'), 11, '#7a5230');
  };
  try { await fadeTo(0); await say(m[0], { who }); if (chuva) { sfx('splash'); await say('A chuva!', { who: 'BISO' }); } await say(m[1], { who }); await fadeTo(1); } finally { overlay = null; }
  await fadeTo(0); grant('biso');
}
PLACES.jhow = async function () {
  const pedro = ageM() >= PEER_MODEL.pedro.from;
  place.actors = [actor('jhow', 28), actor('marina', 66), Object.assign(actor('perola', 102), { peer: true })].concat(pedro ? [Object.assign(actor('pedro', 140), { peer: true })] : []); place.lx = 205;
  await say('Bençabençoe, Migles!', { who: 'PADRINHO JHOW' });
  await say(pedro ? 'Chegou a nossa afilhada! O Pedrinho, o bebê da casa, está no tapete com a Pérola.' : pick(['Chegou a nossa afilhada! Padrinho Jhow e Madrinha Marina estavam com saudade.', 'Que alegria! Entra, Lilívia. A Pérola já separou os brinquedos pra você.']), { who: 'MADRINHA MARINA' });
  const gente = [
    { t: 'Padrinho Jhow', who: 'PADRINHO JHOW', a: [
      ['Pedir a bênção', 'A Lilívia juntou as mãozinhas. O Padrinho sorriu: "Bençabençoe, Migles!"', 'C'],
      ['Voar alto', 'O Padrinho levantou a Lilívia bem alto: "Voa, afilhada!" A Madrinha riu de longe.', 'A', 'h'],
      ['Careta', 'O Padrinho fez a careta mais engraçada do mundo. "Bençabençoe, Migles!" e mais gargalhada.', 'B'],
      ['Cavalinho', 'Pocotó, pocotó! O Padrinho virou cavalinho e deu a volta no sofá.', 'A', 'h'],
      ['Os óculos', 'A Lilívia pegou os óculos do Padrinho. Ele fingiu que não enxergava e abraçou a almofada.', 'B'],
      ['Bater palma', 'O Padrinho puxou a música e a sala inteira bateu palma.', 'B', 'm']] },
    { t: 'Madrinha Marina', who: 'MADRINHA MARINA', ach: 'madrinha', a: [
      ['Colo da Dinda', 'A Madrinha deu um abraço apertado: "Você é o presente mais lindo que a gente ganhou."', 'C'],
      ['Cafuné', 'A Madrinha fez cafuné e a Lilívia foi fechando os olhinhos.', 'R'],
      ['Ouvir história', async () => { await contarHistoria(novaHistoria(), 'MADRINHA MARINA'); }],
      ['Cantar', async () => { await cantar('A Madrinha cantou baixinho até a Lilívia sorrir.', 'MADRINHA MARINA'); }],
      ['Lanchinho', 'A Madrinha serviu uma frutinha picadinha no pratinho colorido.', 'F', 'f'],
      ['Laço novo', 'A Madrinha colocou um laço novo e mostrou no espelho. "Olha que princesa!"', 'C']] },
    { t: 'Pérola', who: 'PÉROLA', ach: 'amigos', a: [
      ['Ver brinquedos', 'A Pérola trouxe o ursinho e a bolinha. As duas ficaram trocando brinquedos no tapete!', 'B'],
      ['Esconde-esconde', 'A Pérola se escondeu atrás do sofá com o pé de fora. Achou!', 'A'],
      ['Desenhar', 'A Pérola desenhou as duas de mãos dadas. A Lilívia carimbou o dedinho por cima.', 'S'],
      ['Dançar', 'A Pérola segurou as mãozinhas e as duas rebolaram juntas.', 'A', 'hm'],
      ['Empilhar blocos', 'A Pérola montou a torre e a Lilívia derrubou. Cabum! Riram muito.', 'B'],
      ['Abraço', 'A Pérola deu um abraço apertado: "Minha amiga Lili!"', 'C']] }
  ];
  if (pedro) gente.push({ t: 'Pedrinho', who: 'MADRINHA MARINA', ach: 'amigos', a: [
    ['Dar a mãozinha', 'A Lilívia estendeu o dedinho e o Pedrinho agarrou bem forte.', 'C'],
    ['Chocalho', 'A Lilívia balançou o chocalho e o Pedrinho seguiu com os olhos.', 'B', 'm'],
    ['Cadê? Achou!', '"Cadê o Pedrinho? Achou!" Ele riu com a boca toda.', 'B'],
    ['Ninar', async () => { await cantar('A Lilívia ajudou a ninar, com um "shhh" bem baixinho.', 'MADRINHA MARINA'); }],
    ['Beijinho', 'Um beijinho na testa do Pedrinho, bem devagar.', 'C']] });
  await comQuem(gente);
};

// ---------- Thamirez e Bruno ----------
const GENTE_DA_THAMIREZ = () => [
    { t: 'Titia Thamirez', who: 'TITIA THAMIREZ', a: [
      ['Fazer doces', doces],
      ['Colo da Titia', 'A Titia fez cafuné e sussurrou: "Você é a minha docinha favorita."', 'C'],
      ['Quadro do Marlon', 'Este é o Marlon, o poodle. Ele virou estrelinha. A Titia acendeu a velinha e a Lilívia fez carinho no vidro.', 'C'],
      ['Enfeitar bolo', async () => { if (await enfeitarBolo('TITIA THAMIREZ')) await entrega('bolo', 'bruno', 'TITIA THAMIREZ'); }],
      ['Maquiagem', 'A Titia passou o pincel sem nada no narizinho. A Lilívia se achou chiquérrima.', 'B'],
      ['Cantar', async () => { await cantar('A Titia cantou usando a colher de microfone.', 'TITIA THAMIREZ'); }],
      ['Provar fruta', 'Um moranguinho bem docinho, cortado em pedacinhos.', 'F', 'f']] },
    { t: 'Tio Bruno', who: 'TIO BRUNO', ach: 'bruno', a: [
      ['Voa, Lilívia!', 'O Tio Bruno levantou a Lilívia no ar: "Voa, Lilívia, voa!"', 'A', 'h'],
      ['Aviãozinho', 'O Tio Bruno fez aviãozinho pela sala toda. Nhééém!', 'A', 'h'],
      ['Provador oficial', 'O Tio Bruno provou a colherzinha e desmaiou de mentirinha no sofá.', 'B'],
      ['Bochecha', 'A Lilívia apertou as bochechas do Tio Bruno. "Ai, ai, ai!" Ela apertou de novo.', 'B'],
      ['Jogar bola', 'A bola foi e voltou pelo tapete várias vezes.', 'A'],
      ['Cosquinha', 'Cosquinha no pezinho! A Lilívia se torceu de rir.', 'B']] }
  ];
PLACES.thamirez = async function () {
  place.actors = [actor('thamirez', 50), actor('bruno', 112)];
  await say(pick(['Lilívia, vem fazer doces com a titia! O Tio Bruno é o provador oficial.', 'Chegou a minha confeiteirinha! O forno já está quentinho, vem!']), { who: 'TITIA THAMIREZ' });
  await comQuem(GENTE_DA_THAMIREZ());
};

// ---------- Nany e Maciel ----------
PLACES.nany = async function () {
  place.actors = [actor('nany', 50), actor('maciel', 130)];
  await say(pick(['Chegou a minha açaizeira favorita! Vamos montar o açaí? O Tio Maciel cuida das frutas.', 'Lilívia! O açaí está geladinho esperando você!', 'Acabei de chegar da aula de Direito na Unifenas! Hora do açaí!']), { who: 'TIA NANY' });
  await comQuem([
    { t: 'Tia Nany', who: 'TIA NANY', a: [
      ['Fazer açaí', async () => { if (curStage() === 0) { add({ diversao: 12, carinho: 10 }); await say('Bebezinha ainda não toma açaí: ela só olhou a Tia Nany montar a tigela.', { who: 'TIA NANY' }); return; } const feito = await cookMenu(RECIPES_N, 'TIA NANY', 'montar', 'acai', 'nany', { higiene: -8, fome: 14 }); if (feito) await entrega(feito, 'maciel', 'TIA NANY'); }],
      ['Colo da Tia', 'A Tia Nany deu um abraço de açaí: bem gostoso e meio grudento.', 'C'],
      ['Quadro do Marlon', 'Este é o Marlon, o poodle. Ele virou estrelinha. A Lilívia mandou um beijo e a Tia Nany sorriu.', 'C'],
      ['Estudar Direito', 'A Tia Nany estuda Direito na Unifenas. Abriu o caderno, explicou uma lei e a Lilívia "assinou" a página com um rabisco roxo.', 'S'],
      ['Escolher frutas', 'Banana, morango, uva... A Lilívia apontou tudo de uma vez.', 'S'],
      ['Penteado', 'A Tia Nany fez duas chuquinhas e deu um beijo em cada uma.', 'C'],
      ['Dançar', 'A Tia Nany ligou o som e as duas dançaram atrás do balcão.', 'A', 'hm'],
      ['Frutinha', 'Uma banana amassadinha, do jeitinho que ela gosta.', 'F', 'f']] },
    { t: 'Tio Maciel', who: 'TIO MACIEL', ach: 'maciel', a: [
      ['Corrida de uva', 'O Tio Maciel inventou uma corrida de colher com uma uva em cima. Ninguém derrubou... quase!', 'A'],
      ['Caretas', 'O Tio Maciel fez careta de fruta: banana-orelha, uva-olho. A Lilívia gargalhou!', 'B'],
      ['Os óculos', 'O Tio Maciel emprestou os óculos escuros. Que estrela de cinema!', 'B'],
      ['Cavalinho', 'Upa, upa! O Tio Maciel trotou pela sala inteira.', 'A', 'h'],
      ['Que fruta é?', '"Que fruta é essa?" "Uvá!" O Tio Maciel comemorou como se fosse gol.', 'S'],
      ['Toca aqui!', 'Toca aqui em cima, toca aqui embaixo... muito devagar, ele!', 'B']] }
  ]);
};

// ---------- Naná, Silas, Aninha e Malu ----------
PLACES.nana = async function () {
  const meninas = Math.random() < 0.75;   // às vezes a Aninha e a Malu estão com a mãe
  place.actors = [actor('nana', 28), actor('silas', 70)].concat(meninas ? [actor('aninha', 112), actor('malu', 148)] : []); place.lx = 205;
  await say(BORDAO['MADRINHA NANÁ'], { who: 'MADRINHA NANÁ' });   // sempre que ela vê a Lilívia
  await say(meninas ? 'Dindinha Naná chegou! A Aninha e a Malu estavam esperando a Lilívia pra brincar!' : 'Que saudade, Lilívia! Hoje a Aninha e a Malu estão com a mãe delas, então o colo é todo seu.', { who: 'MADRINHA NANÁ' });
  const gente = [
    { t: 'Madrinha Naná', who: 'MADRINHA NANÁ', ach: 'madrinha', a: [
      ['Colo da Dinda', async () => { add({ carinho: 34, diversao: 10 }); burst('heart', 6, place.lx, 70); await say('A Madrinha deu um abraço e fez cafuné nos cachinhos da Lilívia.', { who: 'MADRINHA NANÁ' }); await rewardStars('nana', 3); }],
      ['Festa do chá', 'Chazinho de mentirinha, biscoitinhos de verdade e muitos "obrigada, minha querida!"', 'B'],
      ['Ouvir história', async () => { await contarHistoria(novaHistoria(), 'MADRINHA NANÁ'); }],
      ['Cantar', async () => { await cantar(meninas ? 'A Dinda cantou e as três primas fizeram o coro.' : 'A Dinda cantou e a Lilívia fez o coro sozinha.', 'MADRINHA NANÁ'); }],
      ['Ver casas', 'A Dinda é corretora na Vital: mostrou a planta de um apartamento e a Lilívia "escolheu" o quarto dela.', 'S'],
      ['Lanchinho', 'A Dinda cortou frutinhas em forma de estrela.', 'F', 'f']] },
    { t: 'Tio Silas', who: 'TIO SILAS', a: [
      ['Pega-pega', 'A Aninha, a Malu e a Lilívia correram pela sala! O Tio Silas fingiu que não conseguia pegar ninguém.', 'A', 'h'],
      ['Gigante', 'No ombro do Tio Silas, a Lilívia ficou a mais alta da casa.', 'A', 'h'],
      ['Campanha da Vital', 'O Tio Silas é diretor de Marketing: a Lilívia virou a garota-propaganda por um minuto. Sorriso aprovado!', 'B'],
      ['Puxar a barba', 'A Lilívia puxou a barba do Tio Silas. Ele rugiu igual leão... baixinho.', 'B'],
      ['Aviãozinho', 'O Tio Silas fez um voo longo, com pouso no sofá.', 'A', 'h'],
      ['Colo do Tio', 'No colo grandão do Tio Silas cabe a Lilívia inteira e ainda sobra.', 'R']] },
    { t: 'Aninha', who: 'ANINHA', ach: 'primas', a: [
      ['Desenhar', 'Desenharam um sol, uma casa, três meninas e a Dinda de coroa. Pregaram na geladeira!', 'S'],
      ['Dançar', 'A Aninha ensinou um passinho e a Lilívia balançou o bumbum.', 'A', 'hm'],
      ['Fazer penteado', 'A Aninha colocou cinco presilhas no mesmo cacho. Ficou um luxo.', 'C'],
      ['Bolinha de sabão', 'A Aninha soprou bolinhas e a Lilívia tentou pegar todas.', 'B'],
      ['Abraço', 'A Aninha abraçou a priminha como se fosse um ursinho.', 'C']] },
    { t: 'Malu', who: 'MALU', ach: 'primas', a: [
      ['Casinha', 'A Malu era a mamãe, a Aninha era a vovó e a Lilívia era a médica da boneca. Que família!', 'B'],
      ['Massinha', 'Fizeram uma cobra, uma pizza e uma coisa que só a Lilívia sabe o que é.', 'S'],
      ['Esconde-esconde', 'A Malu contou até dez pulando o sete. Achou a Lilívia rindo atrás da cortina.', 'A'],
      ['Cantar', async () => { await cantar('A Malu cantou a música preferida dela e pediu bis.', 'MALU'); }],
      ['Boneca', 'A Malu emprestou a boneca preferida. Isso é amizade de verdade.', 'C']] }
  ];
  if (!meninas) { gente.length = 2; gente[1].a = gente[1].a.filter(x => x[0] !== 'Pega-pega'); }
  await comQuem(gente);
  place.lx = 190;
};

// ---------- pesqueiro ----------
PLACES.lago = async function () {
  place.actors = [actor('wandinho', 100)]; place.lx = 190;
  await say(pick(['Esse é o meu pesqueiro favorito, Lilívia! Água calminha, passarinho cantando e peixe pra dar e vender.', 'Shhh, fala baixinho... Os peixes têm ouvidos de elefante!']), { who: 'VOINHO WANDINHO' });
  await say('Bora, pescar?', { who: 'VOINHO WANDINHO' });
  await comPessoa({ who: 'VOINHO WANDINHO', ach: 'wandinho', a: [
    ['Pescar!', pescar],
    ['Patinhos', 'Quá, quá! A mamãe pata e os patinhos vieram comer o pãozinho da mão da Lilívia.', 'B'],
    ['Lanchinho', 'Pão com queijo, suquinho e uma fruta, comidos na beira do lago.', 'F', 'f'],
    ['Barquinho', 'O Voinho dobrou um barquinho de papel e ele navegou bem longe.', 'B'],
    ['Passarinhos', 'Ficaram quietinhos ouvindo os passarinhos. "Esse é o bem-te-vi", ensinou o Voinho.', 'S'],
    ['Pés na água', 'Pezinhos na água fresquinha. Chap, chap!', 'B', 'h']] });
};

// ---------- Tia Tê e Fábio ----------
PLACES.tia_te = async function () {
  place.actors = [actor('tia_te', 50), actor('fabio', 112)];
  await ciumeDaTe();
  await say('Oi, Lilívia! A Tia Tê está de uniforme da Grifinória hoje! Quer ouvir uma história? Tenho 100 pra escolher!', { who: 'TIA TÊ' });
  await comQuem([
    { t: 'Tia Tê', who: 'TIA TÊ', a: [
      ['Escolher uma', async () => { await escolherHistoria(); }],
      ['História surpresa', async () => { await contarHistoria(novaHistoria(), 'TIA TÊ'); }],
      ['Varinha mágica', 'A Tia Tê girou a varinha: "Wingardium Leviosa!" E o ursinho voou (na mão dela).', 'B'],
      ['Chapéu seletor', 'A Tia Tê pôs o gorro na Lilívia e fez voz grossa: "Grifinória!"', 'B', 'm'],
      ['Coruja', 'Uuh, uuh! A coruja de pelúcia entregou uma carta só pra Lilívia.', 'S'],
      ['Poção', 'Misturaram água e frutinha numa poção de coragem. Gole de herói!', 'F', 'f']] },
    { t: 'Tio Fábio', who: 'TIO FÁBIO', ach: 'fabio', a: [
      ['Fazer vozes', 'O Tio Fábio fez voz de personagem e a Lilívia riu de bater palminhas.', 'B'],
      ['Vai São Paulo!', 'O Tio Fábio levantou os braços com a camisa do tricolor: "Vai São Paulo!" A Lilívia repetiu: "Vai Paulo!"', 'B', 'hm'],
      ['Bola no pé', 'O Tio Fábio ensinou o primeiro chute. A bola andou um palmo: golaço!', 'A'],
      ['Comemorar gol', 'Gooool! O Tio Fábio correu pela sala com a Lilívia no alto.', 'A', 'h'],
      ['Colo do Tio', 'Sentados no colo, viram as figuras de um livro grandão.', 'C']] }
  ]);
};

// ---------- o Clube, que a Lilívia ama ----------
const piscinaDoClube = async function () {
  place.actors = [actor('papaleco', 28), actor('mamaleca', 72), actor('benicio', 114), actor('perola', 150)]; place.lx = 190;
  // todo mundo de roupa de praia: Mamaleca de maiô, Papaleco de regata e short
  [{ swim: 'regata', top: '#ffffff', bottom: '#2a8a8a' }, { swim: 'maio', top: '#d8306a' }, { swim: 'regata', top: '#f08a3c', bottom: '#2a6ad8' }, { swim: 'maio', top: '#8a5ac8' }].forEach((r, i) => { const a = place.actors.find(q => q.id === ['papaleco', 'mamaleca', 'benicio', 'perola'][i]); if (a) Object.assign(a, r, { shoe: '#e8a040' }); }); place.boia = false; place.escorrega = null;
  await say(nasceu('benicio') ? 'A piscina do clube! A Lilívia ama esse lugar: olhou a água e já abriu o maior sorriso. O Benício e a Pérola também vieram!' : 'A piscina do clube! A Lilívia ama esse lugar: olhou a água e já abriu o maior sorriso. A Pérola também veio!', { who: 'MAMALECA' });
  add({ diversao: 6 });
  const boia = (txt, who) => async () => { place.boia = true; comecarAnim('perto', who); sfx('splash'); passar(15); add({ diversao: 24, higiene: 6, sono: -6, carinho: 6 }); place.cena = { obj: 'piscina', t0: T }; await say(txt, { who }); place.boia = false; place.anim = null; place.cena = null; };
  await comQuem([
    { t: 'Papaleco', who: 'PAPALECO', semExtras: true, a: [
      ['Nadar de boia', boia('Boia na cintura, Papaleco segurando firme: a Lilívia bateu as perninhas e espirrou água em todo mundo!', 'PAPALECO')],
      ['Toboágua', async () => {
        place.escorrega = T; sfx('grow'); passar(10); add({ diversao: 30, carinho: 8 });
        await say(curStage() < 2 ? 'No colo do Papaleco, bem devagarinho... escorregou! Tchibum!' : 'Lá vai a Lilívia no toboágua... Uiiiii! Tchibum! "De novo!"', { who: 'PAPALECO' });
        place.escorrega = null; sfx('splash'); burst('star', 5, 150, 70);
      }],
      ['Jogar bola', 'Bola colorida pra lá e pra cá na beira da piscina.', 'A', 'h'],
      ['Voa, Lilívia!', 'Papaleco levantou a Lilívia bem alto e desceu até molhar só o pezinho.', 'A', 'h'],
      ['Bolinha amarela', async () => { place.cena = { obj: 'tenis', t0: T }; comecarAnim('perto', 'PAPALECO'); passar(10); add({ diversao: 20, carinho: 6 }); await say('Na beira da piscina, o Papaleco mostrou a raquete e rolou a bolinha amarela bem devagar para a Lilívia.', { who: 'PAPALECO' }); place.cena = null; place.anim = null; }]] },
    { t: 'Mamaleca', who: 'MAMALECA', semExtras: true, a: [
      ['Picolé', 'Picolé de fruta geladinho! Metade na boca, metade na barriga.', 'F', 'f'],
      ['Pés na água', 'Sentadas na borda, chutando água. A Mamaleca ficou toda molhada e riu muito.', 'B'],
      ['Balancinho', 'No balanço do parquinho do clube: vai e vem, vai e vem... "Mais alto!"', 'A', 'h'],
      ['Sombra fresca', 'Debaixo do guarda-sol, no colo da mamãe, um descanso gostoso com brisa.', 'R']] },
    { t: 'Benício', who: 'BENÍCIO', a: [['Corrida de boia', boia('O Benício e a Lilívia apostaram corrida de boia. Deu empate de tanta risada!', 'BENÍCIO')], ['Jogar bola', 'O Benício ensinou a jogar a bola bem alto.', 'A', 'h']] },
    { t: 'Pérola', who: 'PÉROLA', a: [['Espirrar água', 'A Pérola e a Lilívia fizeram guerra de água. Ninguém ficou seco!', 'B'], ['Picolé', 'Dividiram um picolé de uva. As duas ficaram de boca roxa!', 'F', 'f']] }
  ]);
  place.boia = false; place.escorrega = null;
};

// ---------- aulas ----------
PLACES.piscina = async function () {
  place.actors = [Object.assign(actor('debora', 60), { swim: 'maio', top: '#e84a4a', shoe: '#e0b090' })];
  await say('Bem-vinda à aula de natação, Lilívia! Aqui é a professora Débora. Vamos bater as perninhas?', { who: 'PROFESSORA DÉBORA' });
  await comPessoa({ who: 'PROFESSORA DÉBORA', a: [
    ['Nadar!', async () => {
      place.hideLili = true;
      const hits = await timing({ theme: 'natacao', rounds: 5, title: 'AULA DE NATAÇÃO' });
      place.hideLili = false;
      add({ diversao: 14 + hits * 4, higiene: 20, sono: -8, carinho: 6 }); grant('natacao'); sfx('splash');
      await lessonDone('natacao', ['Bolhinhas', 'Com boia', 'Pernadas', 'Crawl', 'Mergulho', 'Nadadora'], hits >= 4 ? 'Que braçadas lindas! A professora Débora aplaudiu.' : 'Splash, splash! Muita água espirrando e muita risada!');
      await rewardStars('natacao', 1 + hits);
    }],
    ['Bater perninhas', async () => {
      place.hideLili = true;
      const hits = await timing({ theme: 'perninha', rounds: 5, title: 'BATE PERNINHA!' });
      place.hideLili = false;
      add({ diversao: 12 + hits * 4, higiene: 12, sono: -6, carinho: 6 }); grant('natacao'); sfx('splash');
      await say(hits >= 4 ? 'Chuá, chuá, chuá! A Lilívia atravessou a piscina só na perninha. A professora comemorou!' : 'Chuá, chuá! Foi água para todo lado, e a professora saiu toda molhada.', { who: 'PROFESSORA DÉBORA' });
      await rewardStars('natacao', 1 + hits);
    }],
    ['Fazer bolhas', 'Blub, blub... A Lilívia soprou bolhinhas e se assustou com a própria bolha.', 'B'],
    ['Boiar', async () => {   // a professora vem para o lado dela e segura por baixo
      const prof = place.actors[0], x = prof.x;
      place.anim = null; prof.x = 88; prof._x = undefined; place.segura = true; sfx('splash');
      try {
        await say('Com a professora segurando, a Lilívia boiou olhando o teto.', { who: 'PROFESSORA DÉBORA' });
        await say('Estou com as mãos aqui embaixo. Pode relaxar, que eu não solto.', { who: 'PROFESSORA DÉBORA' });
      } finally { place.segura = false; prof.x = x; }
      add({ diversao: 14, carinho: 10, higiene: 8, sono: -4 }); passar(10);
    }],
    ['Pato de borracha', 'O patinho fugiu e a Lilívia nadou atrás dele.', 'B'],
    ['Chafariz', 'A professora fez um chafariz com as mãos. Banho de risada!', 'B']] });
};
PLACES.musica = async function () {
  place.actors = [actor('grazy', 60)];
  await say('Que bom te ver! Eu sou a professora Grazy. Hoje vamos fazer música juntas!', { who: 'PROFESSORA GRAZY' });
  const aula = nm => async () => {
    place.hideLili = true;
    const hits = await timing({ theme: 'musica', inst: nm, rounds: 5, title: 'AULA DE ' + nm });
    place.hideLili = false;
    add({ diversao: 14 + hits * 4, carinho: 8, sono: -4 }); grant('musica');
    await lessonDone('musica', ['Primeiros sons', 'Ritmo', 'Melodia', 'Pequena artista', 'Musicista'], hits >= 4 ? 'Que ritmo! A professora Grazy bateu palmas.' : 'Uns sons desafinados, mas muito carinho!');
    await rewardStars('musica', 1 + hits);
  };
  await comPessoa({ who: 'PROFESSORA GRAZY', ach: 'musica', a: [
    ['Piano', aula('PIANO')], ['Violão', aula('VIOLÃO')], ['Tambor', aula('TAMBOR')], ['Flauta', aula('FLAUTA')],
    ['Cantar', async () => { await cantar('A professora Grazy tocou e a Lilívia cantou "lálálá" bem alto!', 'PROFESSORA GRAZY'); }],
    ['Chocalho', 'Chic, chic, chic! A Lilívia virou a chefe do chocalho.', 'B', 'm'],
    ['Dançar', 'Música alegre e rodopio até cair sentada.', 'A', 'hm'],
    ['Estátua', 'A música parou e todo mundo virou estátua. A Lilívia riu e perdeu.', 'B']] });
};
PLACES.ingles = async function () {
  place.actors = [actor('luh', 60)];
  await say('Hello, Lilívia! I am Teacher Luh. Hoje vamos aprender palavrinhas em inglês. Ready?', { who: 'TEACHER LUH' });
  await comPessoa({ who: 'TEACHER LUH', ach: 'ingles', a: [
    ['Começar aula', async () => {
      const hits = await quizIngles(); add({ diversao: 10 + hits * 4, carinho: 6, sono: -4 });
      await lessonDone('ingles', ['Hello!', 'Primeiras palavras', 'Vocabulário', 'Conversinha', 'Bilíngue'], hits >= 4 ? 'Excellent! Teacher Luh deu um adesivo de estrela.' : 'Good try! Tem sempre a próxima aula.');
      await rewardStars('ingles', 1 + hits);
    }],
    ['Cantar "Hello"', 'Hello, hello, hello! How are you? I am fine, thank you!', 'B', 'm'],
    ['Cores', '"Red, blue, yellow!" A Lilívia apontou o vermelho e disse "réd!"', 'S'],
    ['Bichinhos', '"Dog says woof, cat says meow." A Lilívia miou pra professora.', 'S'],
    ['Contar até 3', '"One, two, three!" No three, todo mundo pulou.', 'A', 'h'],
    ['Bye bye!', 'A Lilívia deu tchauzinho: "Bye bye!" E continuou ali, claro.', 'B']] });
};

// ---------- parque ----------
const AMIGOS = {
  perola: [['Dar a mão', 'A Pérola deu a mão pra Lilívia e mostrou o parque inteiro.', 'C'], ['Caixa de areia', 'Fizeram um bolo de areia. Ninguém provou... por pouco.', 'B'], ['Correr', 'A Pérola correu devagar pra Lilívia poder alcançar.', 'A', 'h'], ['Flor', 'A Pérola achou uma florzinha e colocou no cabelo da Lilívia.', 'C']],
  livia: [['Bolinha sabão', 'A Lívia estourou uma bolha no nariz da Lilívia.', 'B'], ['Dançar', 'As duas rodaram de mãos dadas até ficar tontas.', 'A', 'h'], ['Casinha', 'A Lívia serviu sopa de folhinha num copinho.', 'B'], ['Abraço', 'A Lívia deu um abraço tão forte que as duas caíram rindo.', 'C']],
  benicio: [['Jogar bola', 'O Benício chutou e a bola passou bem no meio das perninhas.', 'A'], ['Carrinho', 'Vrum! O Benício emprestou o carrinho preferido.', 'B'], ['Pique', '"Tá com você!" E lá foi a turma correndo.', 'A', 'h'], ['Blocos', 'Montaram um castelo torto e muito bonito.', 'S']],
  henry: [['Gira-gira', 'O Henry rodou o gira-gira bem devagarinho. Wiiii!', 'A', 'h'], ['Pedrinhas', 'O Henry mostrou a coleção de pedrinhas, uma por uma.', 'S'], ['Careta', 'O Henry fez careta de macaco e a Lilívia imitou.', 'B'], ['Dividir lanche', 'O Henry dividiu o biscoitinho no meio. Quase no meio.', 'F', 'f']],
  dudinha: [['Cachinhos', 'A Lilívia esticou um cachinho da Dudinha. Boing! Voltou igual a uma molinha.', 'B'], ['Dar a mãozinha', 'A Dudinha pegou na mão da Lilívia e foi mostrar o tapete. Pelo caminho mais comprido!', 'C'], ['Boneca', 'A boneca ganhou banho, papinha e dois nomes diferentes.', 'B'], ['Cadê? Achou!', 'A Dudinha se escondeu na cortina, com os dois pezinhos de fora. "Achou!"', 'B'], ['Dançar', 'As duas rodopiaram até a saia da Dudinha virar um guarda-chuva verde.', 'A', 'm'], ['Abraço', 'Abraço de amiga, daqueles que balançam de um lado para o outro.', 'C']],
  antonela: [['Dar a mãozinha', 'A Antonela segurou o dedo da Lilívia e não quis mais soltar. Primas!', 'C'], ['Cadê? Achou!', 'A Lilívia se escondeu atrás das mãos. "Achou!" A Antonela deu uma gargalhada com o corpo todo.', 'B'], ['Cantar', 'A Lilívia cantou, e a Antonela arregalou os olhos. Primeira fã!', 'C', 'm'], ['Nariz vermelho', 'As duas usaram o nariz vermelho do Tio Edson. Uma de cada vez, com muita negociação.', 'B'], ['Bichinhos', 'A Isabella trouxe os bichinhos de pelúcia, e as primas inventaram uma fazenda.', 'S'], ['Beijinho', 'Um beijinho na testa da Antonela. Ela sorriu de olhos fechados.', 'C']],
  pietro: [['Dar a mãozinha', 'O Pietro segurou a mãozinha da Lilívia com força. Puxou ao pai!', 'C'], ['Chocalho', 'O chocalho do Pietro tem forma de pesinho. Os dois treinaram juntos!', 'B', 'm'], ['Tapete colorido', 'Deitados no tapete, os dois esticaram as perninhas ao mesmo tempo. Treino de campeões!', 'A'], ['Cadê? Achou!', 'O Pietro se escondeu atrás da toalhinha. "Achou!" Gargalhada dos dois!', 'B'], ['Beijinho', 'Um beijinho na bochecha do Pietro. Ele ficou todo contente!', 'C']],
  pedro: [['Dar a mãozinha', 'O Pedrinho agarrou o dedo da Lilívia e não soltou.', 'C'], ['Chocalho', 'A Lilívia balançou o chocalho pro Pedrinho.', 'B', 'm'], ['Cadê? Achou!', '"Achou!" O Pedrinho riu com a boca toda.', 'B'], ['Beijinho', 'Um beijinho na testa do Pedrinho.', 'C']]
};
PLACES.parque = async function () {
  const st = curStage(), tier = st < 2 ? 0 : st < 4 ? 1 : 2, am = ageM();
  const ids = ['perola', 'livia', 'benicio', 'henry', 'pedro'].filter(id => am >= PEER_MODEL[id].from);
  const XS = { 1: [90], 2: [60, 120], 3: [34, 84, 134], 4: [26, 64, 102, 140], 5: [20, 50, 80, 110, 138] }[ids.length];
  place.actors = ids.map((id, k) => Object.assign(actor(id, XS[k]), { peer: true }));
  const NM = { perola: 'Pérola', livia: 'Lívia', benicio: 'Benício', henry: 'Henry', pedro: 'Pedro' };
  const nomes = ids.map(i => NM[i]), lista = nomes.length > 1 ? nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1] : nomes[0];
  const quem = () => pick(ids.map(i => NM[i].toUpperCase()));
  const solo = ids.length === 1;
  await say(solo ? 'No parque só está a Pérola, que já tem um aninho e anda sozinha. Os outros bebês da turma ainda vão chegar.' : tier === 0 ? (st === 0 ? 'Os bebês da turma estão no tapetinho: ' + lista + '. A Pérola é a mais velha e já anda!' : 'A turma toda está engatinhando e andando no tapetinho: ' + lista + '. Todo mundo cresce junto!') : tier === 1 ? 'Lilívia chegou! ' + lista + ' chamaram: "Vamos brincar!"' : lista + ' estavam no banco, esperando a Lilívia. Os amigos cresceram juntos!', { who: quem() });
  const turma = [
    [['Tapetinho', st === 0 ? 'Os bebês deitaram no tapete macio. Chocalho de mão em mão, pezinhos no ar e muita gargalhada!' : 'Os pequenos engatinharam no tapete macio. Quem chega primeiro no ursinho? Todo mundo, ao mesmo tempo!', 'B'],
      ['Bolinha', 'A bolinha rolou de mãozinha em mãozinha. "Bá!", disse a Lilívia. A Pérola, que já anda, buscou de volta.', 'B'],
      ['Cantiga', 'A mamãe da Pérola cantou uma cantiga e os bebês balançaram a cabecinha no ritmo.', 'R', 'm']],
    [['Balanço', 'Empurraram o balanço bem devagarinho. Wiiii!', 'B'], ['Escorregador', 'Lilívia desceu no escorregador de bumbum, rindo muito! De novo, de novo!', 'A', 'h'],
      ['Casinha', 'Todo mundo arrumou a casinha e tomou chazinho de mentirinha.', 'B'], ['Pega-pega', 'Correram até ficar sem fôlego! Quem pegou quem? Ninguém sabe, todo mundo ganhou.', 'A', 'h']],
    [['Bola', 'A bola foi parar lá longe e todo mundo correu atrás, gritando "gol!".', 'A'], ['Patins', 'Todos de patins, de mãos dadas, deslizaram pela pista.', 'A', 'h'],
      ['Conversar', 'Sentaram no banco e conversaram sobre desenhos, escola e o que vão ser quando crescerem.', 'S'], ['Pega-pega', 'Pega-pega sem fim, até o sol ficar laranja.', 'A', 'h']]
  ][tier];
  let sel = 0;
  for (; ;) {
    const menu = ids.map(i => NM[i]).concat(turma.map(t => t[0]), ['Ir embora']);
    const i = await choose(menu, { cols: 2, start: sel, prompt: 'Brincar com quem?' });
    if (i < 0 || i >= menu.length - 1) break;
    sel = i;
    if (i < ids.length) await comPessoa({ who: NM[ids[i]].toUpperCase(), a: AMIGOS[ids[i]], ach: 'amigos' });
    else {
      const a = turma[i - ids.length];
      place.cena = CENA_PROPRIA.test(a[0]) ? null : Object.assign({ t0: T }, cenaDe(a[0]));
      await fazer(a, quem()); place.cena = null; grant('amigos');
    }
  }
};

// o Guilherme luta e é campeão: treino com ele, cheio de pose
async function treinoDeLuta() {
  await say(sortear('luta0', ['Eu nunca perco, sabia? Mas hoje eu deixo você tentar.', 'Repara na minha postura. Perfeita, eu sei! Agora faz igual.', 'Treinar com um campeão é um privilégio. Aproveita!']), { who: 'GUILHERME' });
  const h = await timing({ theme: 'danca', title: 'TREINO DE LUTA', rounds: 5 }); add({ diversao: 22, carinho: 6, sono: -5, fome: -4 }); passar(10);
  if (h >= 4) grant('luta');
  await say(h >= 4 ? 'O quê? Eu, no chão? Bom... só um campeão sabe reconhecer uma campeã!' : h >= 2 ? 'Boa defesa! Claro, né? Olha quem é o professor.' : 'Ganhei de novo! Mas perder para mim já é uma honra.', { who: 'GUILHERME' });
  await rewardStars('luta', Math.min(4, h));
}
// ---------- distribuidora ----------
PLACES.distrib = async function () {
  const f = faseAntonela();
  place.lx = 207; place.actors = [actor('edson', 27), actor('edicao', 67), actor('guilherme', 107), actor('nathalia', 147)].concat(f === 2 ? [par('antonela', 172)] : []);
  await say('Ho-ho-hô! Quem chegou na distribuidora? A sobrinha-neta mais linda do mundo! Bem-vinda, Lilívia!', { who: 'TIO EDSON' });
  await novidadeAntonela();
  await comQuem([
    { t: 'Tio Edson', who: 'TIO EDSON', ach: 'edson', a: [
      ['Piadas', 'O Tio Edson contou uma piada e riu sozinho. A Lilívia riu da risada dele.', 'B'],
      ['Nariz vermelho', 'O Tio Edson tirou um nariz vermelho do bolso e fez a Lilívia gargalhar até a barriguinha doer.', 'B'],
      ['Água de coco', 'Um coquinho geladinho com canudo, só pra Lilívia. Glub glub!', 'F', 'f'],
      ['Carrinho', 'O Tio Edson passeou com a Lilívia no carrinho de entregas. Bi-bi!', 'A', 'h'],
      ['Os óculos', 'A Lilívia pegou os óculos do Tio Edson e tentou usar na barriga.', 'B']] },
    { t: 'Edinho', who: 'EDINHO', ach: 'distrib', a: [
      ['Empilhar caixas', async () => { await jogo({ theme: 'danca', rounds: 5, title: 'EMPILHANDO CAIXAS' }, { diversao: 20, carinho: 8, sono: -5 }, 'Torre de caixas perfeita! O Edinho fez continência.', 'A torre balançou, mas o Guilherme segurou tudo com um dedo.', 'EDINHO', 'distrib'); }],
      ['Contar caixas', '"Uma, duas, três..." A Lilívia disse "dez!" e o Edinho aceitou.', 'S'],
      ['Esconderijo', 'Uma caixa vazia virou casa, carro e foguete.', 'B'],
      ['Continência', 'O Edinho fez continência e a Lilívia bateu a mão na testa também.', 'B'],
      ['Colo', 'No colo do Edinho, ela inspecionou o estoque inteiro.', 'C']] },
    { t: 'Guilherme', who: 'GUILHERME', ach: 'primos', a: [
      ['Força!', '"Olha como sou forte!" O Guilherme levantou três caixas de uma vez... e a Lilívia, de brinde!', 'A', 'h'],
      ['Treino de luta', treinoDeLuta],
      ['Muque', 'O Guilherme beijou o próprio muque. A Lilívia beijou o dela também.', 'B'],
      ['Aviãozinho', 'O Guilherme fez a Lilívia voar acima das prateleiras. "Só um cara forte assim consegue!"', 'A', 'h'],
      ['Os óculos', 'Com os óculos escuros do Guilherme, ela ficou linda. "Quase tanto quanto eu!", disse ele.', 'B']] },
    { t: 'Nathalia', who: 'NATHALIA', ach: f === 1 ? 'antonela' : 'primos', a: (f === 1 ? [
      ['A barriga', async () => { await say('O Edinho e a Nathalia estão esperando a Antonela! A barriga da Nathalia já está bem redondinha.', { who: 'EDINHO' }); add({ carinho: 26, diversao: 10 }); burst('heart', 6, place.lx, 70); sfx('heart'); await say('A Lilívia encostou a mãozinha na barriga e deu um beijinho. A Nathalia riu: "Ela chutou! A Antonela já ama a prima!"', { who: 'NATHALIA' }); }],
      ['Cantar pra bebê', async () => { await cantar('A Lilívia cantou bem pertinho da barriga, pra Antonela ouvir.', 'NATHALIA'); }],
      ['Sapatinho', 'A Nathalia mostrou o sapatinho da Antonela. A Lilívia achou que era pra mão.', 'B']
    ] : [
      ['Carimbar', 'A Nathalia emprestou o carimbo. Agora a caixa, o papel e a mão da Lilívia estão entregues!', 'S'],
      ['Cantar', async () => { await cantar('A Lilívia e a Nathalia cantaram, e o depósito fez eco no refrão.', 'NATHALIA'); }]
    ]).concat([
      ['Colo', 'A Nathalia deu um abraço demorado e um beijo na testa.', 'C'],
      ['Penteado', 'A Nathalia arrumou o cabelo da Lilívia com um elástico colorido.', 'C']]) }
  ].concat(f === 2 ? [{ t: 'Antonela', who: 'ANTONELA', ach: 'antonelinha', a: AMIGOS.antonela }] : []));
  place.lx = 190;
};

// ---------- Uberlândia ----------
PLACES.vovosil = async function () {
  place.actors = [actor('vovo_sil', 40), actor('vovo_ivo', 92), actor('lessi', 138)];
  await say('Minha netinha chegou! Entra, que a casa está arrumadinha e as plantas todas regadas.', { who: 'VOVÓ SIL' });
  await say('Mengoooo!', { who: 'VOVÔ IVO' });
  await comQuem([
    { t: 'Vovó Sil', who: 'VOVÓ SIL', a: [
      ['Regar plantas', regarComVovo],
      ['Plantar flor', plantarFlor],
      ['Arrumar a casa', 'A vovó varreu, a Lilívia ajudou com a pazinha e espalhou tudo de novo. As duas riram muito.', 'B'],
      ['Dobrar roupa', 'A Lilívia "dobrou" uma meia e colocou na cabeça. Serviço concluído!', 'B'],
      ['Cheirar as flores', 'A Vovó Sil mostrou flor por flor. A Lilívia cheirou todas e espirrou na última.', 'S'],
      ['Colo da vovó', 'Colo, cafuné e cheirinho no pescoço. A vovó estava morrendo de saudade.', 'C']] },
    { t: 'Vovô Ivo', who: 'VOVÔ IVO', a: [
      ['Mengoooo!', gritoMengo],
      ['Tomar água', '"Bom mesmo é tomar água porque é líquido, porque se fosse sólido a gente comia!" E a Lilívia bebeu tudinho.', 'F'],
      ['Ver as vacas', verVacas],
      ['Consertar', 'O Vovô Ivo apertou um parafuso e a Lilívia conferiu com o martelo de brinquedo. Ficou perfeito!', 'S'],
      ['Ferramentas', pegarFerramenta],
      ['Aprender novidade', 'O vovô está aprendendo uma coisa nova e ensinou a Lilívia: os dois bateram palma quando deu certo.|O vovô mostrou no mapa onde fica Uberlândia. A Lilívia apontou para o teto.', 'S'],
      ['Cavalinho', 'Pocotó, pocotó! O Vovô Ivo fez cavalinho até cansar o joelho.', 'A', 'h'],
      ['Colo do vovô', 'O vovô deu um abraço apertado e contou uma história baixinho.', 'C']] },
    { t: 'Lessi', who: 'LESSI', a: [
      ['Fazer carinho', 'A Lessi deitou de barriga para cima e a Lilívia fez carinho bem de leve.', 'C'],
      ['Jogar bolinha', 'A Lilívia jogou a bolinha meio metro. A Lessi buscou, toda orgulhosa.', 'A', 'h'],
      ['Latir junto', '"Au au!" disse a Lessi. "Au!" respondeu a Lilívia.', 'B'],
      ['Dar petisco', 'Com a mão do vovô junto, a Lilívia deu um petisco. A Lessi abanou o rabo sem parar.', 'S']] }
  ]);
};

// a fala acompanha a idade: até 6 meses não fala, depois balbucia, e só mais tarde diz palavras
const FALAS_DA_IDADE = [
  ['A Lilívia sentou na poltrona, cruzou as perninhas e perguntou: "Cuma cê tá?" O Papaleco respondeu bem sério.', 24, 'O Papaleco sentou a Lilívia na poltrona dele. Ela olhou bem para ele e sorriu. "Entendo...", disse ele, bem sério.', 'O Papaleco sentou a Lilívia na poltrona dele. Ela olhou bem e soltou um "ba-ba-bá". "Entendo...", disse ele, bem sério.'],
  ['A Lilívia repetiu: "Vai Paulo!"', 12, 'A Lilívia balançou os bracinhos.', 'A Lilívia gritou: "Babá!"'],
  ['A Lilívia apontou o vermelho e disse "réd!"', 12, 'A Lilívia olhou bem para o vermelho.', 'A Lilívia bateu a mão no vermelho: "Dá!"'],
  ['A Lilívia miou pra professora.', 12, 'A Lilívia sorriu para a professora.', 'A Lilívia soltou um "mamama" para a professora.'],
  ['"Bá!", disse a Lilívia.', 6, 'A Lilívia acompanhou a bola com os olhinhos.', ''],
  ['A Lilívia disse "dez!" e o Edinho aceitou.', 18, 'A Lilívia sorriu e o Edinho aceitou.', 'A Lilívia disse "dá!" e o Edinho aceitou.'],
  ['"Au!" respondeu a Lilívia.', 6, 'A Lilívia arregalou os olhinhos e sorriu.', ''],
  ['Lilívia pediu bis: "De novo, de novo!"', 18, 'A Lilívia abriu um sorrisão.', 'Lilívia pediu bis do jeitinho dela: "Da-da-dá!"'],
  ['"Mamãe", disse ela, bem baixinho.', 12, 'Ela abraçou a boneca e sorriu.', '"Ma-ma-ma", fez ela, bem baixinho.'],
  ['A Lilívia bateu palminhas e pediu mais: "Mais, mais!"', 18, 'A Lilívia sorriu e esticou os bracinhos.', 'A Lilívia bateu palminhas: "Ba-ba-ba!"'],
  ['a Lilívia cantou "lálálá" bem alto!', 12, 'a Lilívia mexeu os pezinhos, animada!', 'a Lilívia soltou um "ba-ba-bá" bem alto!'],
  ['A Lilívia cantou bem pertinho da barriga, pra Antonela ouvir.', 12, 'A Lilívia encostou a mãozinha na barriga, pertinho da Antonela.', 'A Lilívia balbuciou bem pertinho da barriga, pra Antonela ouvir.'],
];
function porIdade(t) {
  const m = ageM();
  FALAS_DA_IDADE.forEach(([de, min, antes, balbucio]) => { if (m < min && t.includes(de)) t = t.replace(de, m < 6 ? antes : balbucio); });
  return t;
}
// moto: criança pequena só olha e sente a buzina; passeio mesmo, só a partir dos 10 anos
async function verMoto() {
  await emCena('quintal', 'MIGUEL', async () => {
    place.moto = { x: 172 }; place.actors[0].x = 96; comecarAnim('colo', 'MIGUEL'); place.cena = null;
    await say('O Miguel pegou a Lilívia no colo e levou até a moto: "Olha, Lili! Essa é a moto do Miguel."', { who: 'MIGUEL' });
    sfx('ok'); burst('note', 4, 172, 60);
    if (ageM() < 120) await say('Bi-bi! Ela apertou a buzina e olhou o farol. Andar de moto ainda não pode: só quando crescer!', { who: 'MIGUEL' });
    else await say('Agora ela já é grande: capacete bem apertado e uma voltinha bem devagar com o Miguel!', { who: 'MIGUEL' });
    passar(10); add({ diversao: 20, carinho: 12 });
    place.moto = null;
  });
}
// muda o cenário (quintal, serra) só com quem está fazendo a ação, e depois volta
async function emCena(bg, who, fn) {
  const antes = { bg: place.bg, actors: place.actors, lx: place.lx };
  const quem = place.actors[atorDe(who)];
  await fadeTo(1); place.bg = bg; place.actors = [Object.assign({}, quem, { x: 56 })]; place.lx = 150; place.anim = null; await fadeTo(0);
  await fn();
  place.anim = null;
  await fadeTo(1); Object.assign(place, antes); await fadeTo(0);
}
const efeito = tipo => { passar(10); add(FX[tipo]); };
async function regarComVovo() {
  const who = 'VOVÓ SIL';
  await emCena('quintal', who, async () => {
    await say('"Segura firme o regador, meu amor. Só um pouquinho de água em cada planta!"', { who });
    place.anim = { tipo: 'regar', i: 0, t0: T };
    const hits = await timing({ theme: 'regar', rounds: 3, title: 'REGAR AS PLANTAS' });
    efeito('S'); add({ diversao: hits * 4 }); burst('star', 2 + hits, 150, 70);
    await say(hits === 3 ? '"Que jardineira! Nem uma gota fora do vaso." As flores até cresceram!' : hits ? 'Quase tudo na planta e um pouquinho no pé. A vovó riu e bateu palma.' : 'Foi água para todo lado! A vovó riu: "A planta toma banho na próxima."', { who });
    await rewardStars('regar', 1 + hits);
  });
}
async function plantarFlor() {
  const who = 'VOVÓ SIL';
  await emCena('quintal', who, async () => {
    const an = { tipo: 'plantar', i: 0, t0: T, fase: 0 }; place.anim = an;
    const passo = async (f, fala) => { an.fase = f; an.tf = T; sfx(f === 3 ? 'good' : 'ok'); await say(fala, { who }); };
    await passo(0, '"Primeiro a gente faz o buraquinho." A Lilívia cavou com a pazinha.');
    await passo(1, '"Agora a sementinha, bem devagar." Plim, plim, plim!');
    await passo(2, '"Um golinho de água para ela acordar." A Lilívia regou.');
    await passo(3, 'Olha só, nasceu! A vovó disse que essa flor se chama Lilívia.');
    S.flores = (S.flores || 0) + 1; efeito('S'); save();
  });
}
async function gritoMengo() {
  comecarAnim('musica', 'VOVÔ IVO');
  await say('Mengoooooo!', { who: 'VOVÔ IVO' });
  const m = ageM();
  if (m < 6) await say('A Lilívia arregalou os olhinhos e balançou os bracinhos.');
  else if (m < 12) await say('"Ba-ba-bá!" respondeu a Lilívia, com os bracinhos para cima.', { who: 'LILÍVIA' });
  else {
    place.hop = true; sfx('good'); await say(m < 24 ? 'Vai Paulooo!' : 'VAI SÃO PAULOOOO!', { who: 'LILÍVIA' }); place.hop = false;
    await say('"Ah, não! Minha neta é são-paulina?!" O Vovô Ivo caiu na risada.', { who: 'VOVÔ IVO' });
  }
  place.anim = null; efeito('B');
}
async function verVacas() {
  const who = 'VOVÔ IVO';
  await emCena('serra', who, async () => {
    place.anim = { tipo: 'perto', i: 0, t0: T };
    await say('"Olha o pé de churrasco!" O vovô apontou as vacas lá na montanha.', { who });
    const m = ageM();
    await say(m < 6 ? 'A Lilívia olhou as vacas com os olhos bem abertos.' : m < 12 ? '"Bu-bu-bu!" A Lilívia esticou o bracinho para as vacas.' : '"Muuuu!" A Lilívia apontou uma por uma.', m < 6 ? {} : { who: 'LILÍVIA' });
    efeito('S');
  });
}
async function pegarFerramenta() {
  place.anim = { tipo: 'ferramenta', i: atorDe('VOVÔ IVO'), t0: T }; sfx('miss');
  await say('NÃÃÃOOO, NÃO PODE!', { who: 'VOVÓ SIL E VOVÔ IVO' });
  await say('O Vovô Ivo trocou a ferramenta de verdade pelo martelinho de brinquedo. Ufa!', { who: 'VOVÓ SIL' });
  place.anim = null; efeito('B');
}

// ---------- Tia Simone, Maíra, Maiara e Laika ----------
PLACES.simone = async function () {
  place.actors = [actor('simone', 22), actor('maira', 66), actor('maiara', 118), actor('laika', 164)]; place.lx = 206;
  await say('Olha quem chegou em Poços! Entra, meu amor, que as meninas já estão fantasiadas te esperando.', { who: 'TIA SIMONE' });
  await comQuem([
    { t: 'Tia Simone', who: 'TIA SIMONE', a: [
      ['Kit de médico', 'A tia é instrumentadora no hospital: foi entregando os instrumentos de brinquedo na ordem certinha.', 'S'],
      ['Lavar as mãos', '"Primeiro a água, depois o sabão, até entre os dedinhos!" Mãozinhas de cirurgiã.', 'S'],
      ['Lanchinho', 'A Tia Simone fez um lanche caprichado e a Lilívia pediu mais.', 'F', 'f'],
      ['Colo da tia', 'O colo é igualzinho ao da gêmea dela. A Lilívia olhou, olhou... e se aconchegou.', 'C']] },
    { t: 'Maíra', who: 'MAÍRA', a: [
      ['Consultar a Laika', 'A Maíra é veterinária: a Lilívia "ouviu" o coração da Laika com o estetoscópio. Tum-tum!', 'S'],
      ['Costurar', 'A Maíra costurou uma capinha, e a Lilívia escolheu o pano mais colorido.', 'S'],
      ['Fantasia', 'Capuz amarelo, anteninhas que acendem e asinhas: a Lilívia virou um vaga-lume. A casa toda aplaudiu!', 'B', 'h'],
      ['Bichos de pelúcia', 'A Lilívia abraçou um sapo de pelúcia maior que ela.', 'C']] },
    { t: 'Maiara', who: 'MAIARA', a: [
      ['Vacinar o urso', 'A Maiara, veterinária, ensinou a Lilívia a dar uma vacina de mentirinha no urso. Sem chorar!', 'S'],
      ['Provar cosplay', 'Asinhas, anteninhas e uma roupinha amarela costurada na hora: a Lilívia virou um vaga-lume.', 'B'],
      ['Botões', 'A Maiara mostrou os botões grandes por cor, um de cada vez, bem de pertinho.', 'S'],
      ['Dançar', 'As duas dançaram a música de abertura de um desenho. Que dupla!', 'A', 'hm']] },
    { t: 'Laika', who: 'LAIKA', a: [
      ['Fazer carinho', 'A Laika lambeu a mãozinha da Lilívia, que caiu na gargalhada.', 'C'],
      ['Jogar bolinha', 'A Lilívia rolou a bolinha devagar e a Laika foi buscar no tempo dela.', 'A', 'h'],
      ['Dar petisco', 'Com ajuda das primas, a Lilívia deu um petisco. A Laika sentou bem educada.', 'S']] }
  ]);
  place.lx = 190;
};

// ---------- Tio Binho e Tia Carla ----------
PLACES.binho = async function () {
  place.actors = [actor('binho', 55), actor('carla', 112)]; place.lx = 185;
  await say('Vem cá, meu amor! Que saudade desse abraço.', { who: 'TIO BINHO' });
  await say('Chegou a escorpiana mais linda do zodíaco! Pode sentar que a casa é sua.', { who: 'TIA CARLA' });
  await comQuem([
    { t: 'Tio Binho', who: 'TIO BINHO', a: [
      ['Abraço apertado', 'O Tio Binho encheu a Lilívia de carinho e de beijinho na testa. Ela nem queria sair do colo.', 'C'],
      ['Robozinho', 'O robozinho acendeu as luzes e andou. A Lilívia bateu palma e quis de novo.', 'B', 'h'],
      ['Programar', 'A Lilívia apertou todas as teclas. "Primeiro programa dela!", comemorou o tio.', 'S'],
      ['Videochamada', 'Ligaram para a família: a Lilívia deu tchauzinho para a tela e tentou beijar a câmera.', 'B'],
      ['Foto no relógio', 'O Tio Binho tirou uma foto e mostrou no relógio. Ela achou que era outro bebê!', 'S']] },
    { t: 'Tia Carla', who: 'TIA CARLA', a: [
      ['Mapa astral', '"Sol em Escorpião: observadora, intensa e dona de um olhar que já diz tudo." A Lilívia encarou a tia, confirmando.', 'S'],
      ['Horóscopo do dia', '"Hoje os astros pedem colo, lanche e uma soneca." Previsão certeira!|"Mercúrio avisou: vai ter fralda." E teve mesmo.', 'B'],
      ['Ver as estrelas', 'Na janela, a Tia Carla apontou a lua e as estrelas. A Lilívia apontou o poste.', 'S'],
      ['Gargalhada', 'A Tia Carla fez uma imitação tão boa que a Lilívia riu até soluçar.', 'B', 'h'],
      ['Dançar', 'Música alta e alto astral: as duas dançaram pela sala inteira.', 'A', 'hm'],
      ['Lanchinho', 'A Tia Carla preparou frutinhas em forma de lua e estrela.', 'F', 'f']] }
  ]);
  place.lx = 190;
};

// ---------- hospital ----------
PLACES.hospital = async function () {
  place.actors = [actor('lele', 50), actor('leone', 112)];
  await say('Lilívia! A Lelê estava com saudade! Quer brincar de médica comigo? O Leone também veio ajudar.', { who: 'LELÊ' });
  if (S.sick) {
    place.mood = 'sad';
    await say('Deixa eu ver... termômetro: 38 e meio. É uma febrinha. Uma injeção vai resolver!', { who: 'LELÊ' });
    if (await choose(['Aplicar injeção', 'Ainda não'], { cols: 1 }) === 0) await injecao();
    place.mood = null;
  }
  if (consultaPendente() && postoAberto()) {
    await say('Consulta do mês! Peso, altura, cabecinha... está tudo acompanhando. Sigam a agenda: ' + (mesAtual() < 6 ? 'tummy time, mamadas e sono de barriga para cima.' : 'refeições, sono e brincadeira.'), { who: 'LELÊ' });
    S.consulta = mesAtual(); passar(30); add({ carinho: 8 }); grant('lele');
  }
  if (vacinasPendentes().length && postoAberto() && await choose(['Vacinar agora', 'Depois'], { cols: 1, prompt: 'Vacinas pendentes' }) === 0) await injecao();
  await comQuem([
    { t: 'Lelê', who: 'LELÊ', ach: 'lele', a: [
      ['Injeção', injecao],
      ['Brincar médica', async () => { await jogo({ theme: 'danca', rounds: 4, title: 'CONSULTA DO URSINHO' }, { diversao: 22, carinho: 12 }, 'Estetoscópio, termômetro e curativo: o ursinho ficou ótimo! A Lelê chamou a Lilívia de doutora.', 'O ursinho fez manha, mas no fim ficou curadinho.', 'LELÊ', 'hospital'); }],
      ['Cuidar ursinho', 'A Lilívia fez cafuné no ursinho e cobriu com uma mantinha. "Pronto, dodói passou."', 'C'],
      ['Ganhar adesivo', 'A Lelê colou um adesivo de estrelinha na camiseta da Lilívia.', 'B'],
      ['Medir altura', 'Encostada na régua... cresceu mais um pouquinho! A Lelê comemorou.', 'S'],
      ['Colo da Lelê', 'A Lelê deu colo e um beijo que cura tudo.', 'C']] },
    { t: 'Leone', who: 'LEONE', a: [
      ['Lavar as mãos', 'O Leone ensinou: "Lavar as mãos é o superpoder mais importante!" E mostrou como esfregar com espuma.', 'S'],
      ['Ouvir coração', 'Tum-tum, tum-tum. A Lilívia ouviu o próprio coração e ficou de boca aberta.', 'S', 'm'],
      ['Curativo', 'A Lilívia colou um curativo no dedo do Leone. Operação um sucesso.', 'B'],
      ['Puxar a barba', 'A Lilívia examinou a barba do Leone com muita atenção... e puxou.', 'B'],
      ['Ginástica', '"Braços pra cima!" O Leone puxou o alongamento e a Lilívia caiu sentada.', 'A', 'h']] },
    { t: 'Ambulância', who: '', a: AMBULANCIA_ACOES('ENFERMEIRA JÔ') }
  ]);
};

// o que sai da cozinha é encomenda: o entregador buzina lá fora e entra de capacete e bag (Bruno nos doces, Maciel no açaí)
async function entrega(feito, quem, who) {
  const antes = place.actors, e = quem === 'maciel' ? 'Maciel' : 'Bruno', buzina = () => { tone(620, .16, 'square', .07); tone(620, .16, 'square', .07, .24); };
  buzina(); await say('Bi-bi! Bi-bi!', { who: 'LÁ FORA' });
  await say('O Tio ' + e + ' chegou! Um pouquinho ficou para a provadora, e a encomenda de ' + feito.toLowerCase() + ' vai para a entrega.', { who });
  try {
    place.actors = antes.filter(a => a.id !== quem).concat([Object.assign(actor(quem, 150), { entrega: true, top: '#2a2a34', bottom: '#23252f', shoe: '#14141a', colar: false })]); sfx('ok');
    await say('Cheguei! Capacete na cabeça, bag nas costas. Pode colocar a encomenda que eu levo bem firme!', { who: 'TIO ' + e.toUpperCase() });
    await say('Vai devagar, ' + e + ', para não chegar tudo bagunçado.', { who });
    await say('Pode deixar! Tchau, Lilívia. Dá um toca aqui no tio!', { who: 'TIO ' + e.toUpperCase() });
    add({ diversao: 10, carinho: 10 }); burst('heart', 4, place.lx, 70);
  } finally { place.actors = antes; }
  buzina(); await say('Bi-bi! Lá se vai o Tio ' + e + ' com a entrega. A Lilívia deu tchau da porta.', { who });
}
