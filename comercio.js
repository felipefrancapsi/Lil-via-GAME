'use strict';
// ===== Comércio novo em todas as cidades: galeria (sorveteria, gelateria, suplementos e roupa de ginástica),
// quiosque de hambúrguer, cinema e a energia solar nos telhados =====

Object.assign(TIPOS_LOJA, {
  nut: ['#2a8a4a', ['Rapidinho, vou ver uma coisa de gente grande.', 'Para ela, só fruta e água, combinado?']],
  fit: ['#c84a2a', ['Preciso de uma roupa de treino.', 'Você precisa é de treino, amor.']],
  ham: ['#b8342a', ['Sentiu esse cheirinho de hambúrguer?', 'Só um lanchinho, o jantar é em casa.']],
  sor: ['#d8487a', ['Calor assim pede sorvete.', 'Uma bola só. Está bem, duas.']],
  gel: ['#5a4ab8', ['Dizem que o gelato daqui é de comer rezando.', 'Então vamos provar com muita fé.']],
  cin: ['#8a2a4a', ['Hoje tem sessão da tarde.', 'Eu levo a pipoca, você leva a bebê.']]
});
const TIPOS_NOVOS = ['nut', 'fit', 'ham', 'sor', 'gel', 'cin'];

// [loja, placa, dono, fala, duas brincadeiras: rótulo, frase, código]
const COMERCIO = {
  alf: {
    nut: ['Nutri Trevo', 'NUTRI\nTREVO', gente('SEU ADEMAR', { hair: '#6a6a70', top: '#2a8a4a', beard: 'rala' }), 'Suplemento é coisa de adulto, viu? Para a pequena eu tenho banana.', [['Subir na balança', 'O ponteiro mexeu. Ela deu um pulinho para ver mexer de novo.', 'S'], ['Empilhar potes vazios', 'Um, dois, três... e a torre caiu. Bateu palma para o barulho.', 'B']]],
    fit: ['Malha Alfa', 'MALHA\nALFA', gente('DONA SIMARA', { hair: '#3a2418', style: 'long', top: '#e8505a' }), 'Chegou roupa de treino, e até faixinha de cabelo tamanho mini!', [['Provar faixinha', 'Com a faixinha, ela fez pose de atleta.', 'C'], ['Imitar alongamento', 'Braços para cima, bumbum no chão. Alongou do jeito dela.', 'B']]],
    ham: ['Quiosque do Lago', 'QUIOSQUE\nDO LAGO', gente('SEU JOCA', { hair: '#5a5a60', top: '#c8382c', hat: '#f4f4f8', beard: 'cavanhaque' }), 'Chapa quente! Senta ali que o lanche sai cheirando.', [['Ver a chapa de longe', 'Tsss! Ela imitou o chiado, bem de longe, no colo do papai.', 'S'], ['Dividir o lanche', 'Um pedaço para cada um. O dela foi o do meio, claro.', 'C']]]
  },
  pg: {
    nut: ['Força da Roça', 'FORÇA DA\nROÇA', gente('DONA ZULMIRA', { hair: '#8a8682', style: 'bob', top: '#5a8a3a' }), 'Aqui tem de tudo, mas para criança eu recomendo é mel de fruta e brincadeira.', [['Cheirar a canela', 'Cheirou, fez careta e quis cheirar de novo.', 'S'], ['Contar os potes', 'Contou até dois várias vezes. Deu muitos dois.', 'B']]],
    fit: ['Malha da Praça', 'MALHA DA\nPRAÇA', gente('SEU WALDIR', { hair: '#3a2a22', style: 'bald', top: '#2a6ab8' }), 'Roupa boa para caminhar em volta da praça. Vinte voltas dá um quilo de orgulho.', [['Provar tênis', 'O tênis piscava. Ela ficou olhando o próprio pé.', 'C'], ['Caminhar na loja', 'Deu três voltas no manequim e pediu água.', 'B']]],
    ham: ['Lanche da Estação', 'LANCHE DA\nESTAÇÃO', gente('DONA CIDINHA', { hair: '#4a2a20', style: 'ondas', top: '#e8803a', apron: '#fff8e8' }), 'O trem não passa mais, mas o meu lanche passa a toda hora!', [['Brincar de trenzinho', 'Piuí! Ela puxou a fila: mamãe, papai e o guardanapo.', 'B'], ['Soprar a batata', 'Soprou tanto que o guardanapo voou.', 'S']]]
  },
  pc: {
    nut: ['Vida Serrana', 'VIDA\nSERRANA', gente('SEU ERNANI', { hair: '#c8c4c0', top: '#3a7a6a', glasses: '#24242c' }), 'Água da serra eu dou de graça. O resto é só para os grandes.', [['Tomar água da fonte', 'Geladinha! Tremeu os ombrinhos e pediu mais.', 'C'], ['Ver o aquário', 'Fez bico de peixe para o peixinho. Ele respondeu.', 'S']]],
    fit: ['Serra Ativa', 'SERRA\nATIVA', gente('DONA HELOÍSA', { hair: '#c89a50', style: 'bob', top: '#a8407a' }), 'Para subir morro, só com roupa leve e muita coragem.', [['Provar agasalho', 'Quentinha e fofa, parecia um pompom.', 'C'], ['Subir o degrau', 'Subiu o degrau do provador como quem sobe a serra.', 'B']]],
    ham: ['Quiosque da Serra', 'QUIOSQUE\nDA SERRA', gente('SEU ROMÃO', { hair: '#2a1a16', top: '#6a3a22', beard: 'rala', apron: '#e8e0d0' }), 'Com esse friozinho, lanche quente é remédio, uai.', [['Abraçar a caneca', 'Segurou a caneca vazia e soprou. Muito séria.', 'C'], ['Olhar o bondinho', 'Apontou lá para cima e deu tchau para quem passava.', 'S']]]
  },
  pa: {
    nut: ['Energia do Vale', 'ENERGIA\nDO VALE', gente('DONA SANDRA', { hair: '#18100c', style: 'long', top: '#48a868', skin: '#ae7446' }), 'Entrem! Para a mocinha, o melhor suplemento é colo e soneca.', [['Bater o chocalho de castanhas', 'Chac, chac! Virou instrumento na hora.', 'B'], ['Provar uva-passa', 'Catou uma por uma, com toda a calma do mundo.', 'F']]],
    fit: ['Corre Pouso', 'CORRE\nPOUSO', gente('SEU NATAN', { hair: '#24181a', top: '#e8a030', skin: '#85522f' }), 'Aqui o povo corre na beira do rio. De tênis novo corre até mais.', [['Provar faixinha', 'A faixinha escorregou para o olho. Ela correu assim mesmo.', 'C'], ['Corridinha', 'Largou antes do "já" e ganhou com folga.', 'B']]],
    ham: ['Burger do Mandu', 'BURGER DO\nMANDU', gente('DONA TECA', { hair: '#6a4028', style: 'bob', top: '#2a9a9a', apron: '#fff8e8' }), 'O molho é segredo de família. Nem o meu marido sabe!', [['Guardar o segredo', 'Pôs o dedinho na boca: "shhh". E contou para o boneco.', 'C'], ['Bater na mesinha', 'Tum-tum! Era a fome avisando.', 'B']]]
  },
  fr: {
    nut: ['Passo Firme', 'PASSO\nFIRME', gente('SEU GILMAR', { hair: '#5a3a2a', top: '#2a6a9a', glasses: '#8a5a6a' }), 'Opa! Atleta mirim ganha é um gomo de laranja.', [['Chupar a laranja', 'Fez careta de azedo e não largou mais.', 'F'], ['Quicar a bolinha', 'A bolinha fugiu. O papai foi atrás, ela ficou rindo.', 'B']]],
    fit: ['Sola Leve', 'SOLA\nLEVE', gente('DONA MAGNA', { hair: '#a84a24', style: 'ondas', top: '#f4f4f8' }), 'Calçado de Franca, minha filha: anda sozinho!', [['Provar tênis', 'Deu dois passos e olhou para ver se andava sozinho.', 'C'], ['Arrumar os cadarços', 'Puxou todos os cadarços. Agora é tudo um nó só.', 'B']]],
    ham: ['Trailer do Relógio', 'TRAILER DO\nRELÓGIO', gente('SEU BENÊ', { hair: '#b8b4b0', style: 'bald', top: '#8a3a5a', beard: 'rala', apron: '#fff8e8' }), 'Lanche em cinco minutos. Pode conferir no relógio da praça.', [['Fazer tique-taque', 'Tic, tac... até o lanche chegar.', 'S'], ['Acenar para a praça', 'Acenou para três pombas e um senhor. Todos gostaram.', 'C']]]
  },
  sp: {
    nut: ['Shape Paulista', 'SHAPE\nPAULISTA', gente('DUDA DA LOJA', { hair: '#18100c', style: 'short', top: '#24243a' }), 'Então, suplemento é só com orientação. Criança? Comida de verdade, sempre.', [['Apertar a garrafa', 'Fuuu! Saiu vento, e o cabelo da mamãe voou.', 'B'], ['Olhar as luzes', 'Luz verde, luz rosa. Ela apontava uma por uma.', 'S']]],
    fit: ['Paulista Run', 'PAULISTA\nRUN', gente('KENJI', { hair: '#18100c', top: '#3a6ad0' }), 'Domingo a avenida fecha para carro. Aí é só correr!', [['Provar viseira', 'A viseira virou bico. Ela virou passarinho.', 'C'], ['Correr no lugar', 'Os pés batiam e ela não saía do lugar. Achou o máximo.', 'B']]],
    ham: ['Burger da Esquina', 'BURGER DA\nESQUINA', gente('DONA NAIR', { hair: '#8a8682', style: 'bob', top: '#e8505a', skin: '#57341f', apron: '#f4f0e8' }), 'Esquina é comigo mesmo: trinta anos na mesma!', [['Ver o metrô passar', 'O chão tremeu de leve e ela arregalou os olhos.', 'S'], ['Mandar beijo', 'Dona Nair guardou o beijo no bolso do avental.', 'C']]]
  },
  ol: {
    nut: ['Verão Vivo', 'VERÃO\nVIVO', gente('SEU ADILSON', { hair: '#3a2418', top: '#38b8d8', skin: '#ae7446' }), 'Nesse calor, o segredo é água, água e mais água!', [['Sentir o ventilador', 'Ficou na frente do ventilador falando "aaaa".', 'C'], ['Beber aguinha', 'Gole grande! Escorreu até o umbigo.', 'F']]],
    fit: ['Sol e Treino', 'SOL E\nTREINO', gente('DONA JÉSSICA', { hair: '#c89a50', style: 'long', top: '#f8c030' }), 'Maiô, boné e chinelo: treino de Olímpia é dentro d\'água.', [['Provar viseira', 'Viseira na testa e pose de nadadora.', 'C'], ['Brincar de nadar', 'Nadou no chão da loja, de barriga, muito concentrada.', 'B']]],
    ham: ['Quiosque Splash', 'QUIOSQUE\nSPLASH', gente('SEU TONINHO', { hair: '#6a6a70', top: '#2a9ab8', hat: '#f8c030' }), 'Lanche na sombra, que o sol está de fritar ovo!', [['Sentar na boia', 'A boia fazia nheco-nheco a cada pulinho.', 'B'], ['Contar guarda-sóis', 'Um amarelo, um azul, outro "um".', 'S']]]
  },
  ub: {
    nut: ['Cerrado Nutri', 'CERRADO\nNUTRI', gente('DONA LUCIENE', { hair: '#2a1a16', style: 'bob', top: '#8ab848' }), 'Trem bão é fruta do cerrado. Suplemento fica para o papai pensar com o médico.', [['Cheirar o pequi', 'Cheirou e fez uma cara que ninguém esquece.', 'S'], ['Rolar o potinho vazio', 'Rolou, rolou, e foi parar debaixo do balcão.', 'B']]],
    fit: ['Triângulo Sports', 'TRIÂNGULO\nSPORTS', gente('SEU ROBSON', { hair: '#24181a', top: '#3aa86a', beard: 'rala' }), 'Camisa que não esquenta, que aqui o sol não brinca.', [['Provar faixinha', 'Ficou de atleta dos pés à cabeça. Quer dizer, da cabeça.', 'C'], ['Chutar a bolinha', 'Chutou, caiu sentada e comemorou o gol.', 'B']]],
    ham: ['Sanduba do Parque', 'SANDUBA\nDO PARQUE', gente('DONA NENA', { hair: '#5a3a2a', style: 'ondas', top: '#a05ac0', apron: '#fff8e8' }), 'Vem, meu bem! O pão é macio que nem travesseiro.', [['Deitar no pão', 'Fez de conta que o pão era travesseiro. Roncou e riu.', 'C'], ['Bater palma', 'Bateu palma para o lanche chegando. Ele merece.', 'B']]]
  },
  vg: {
    nut: ['Planeta Proteína', 'PLANETA\nPROTEÍNA', gente('SEU VALTINHO', { hair: '#3a2418', style: 'bald', top: '#4aa860', glasses: '#24242c' }), 'Aqui até extraterrestre pergunta ao médico antes de tomar qualquer coisa.', [['Procurar o ET', 'Olhou atrás de cada pote. Achou um adesivo dele!', 'S'], ['Fazer voz de robô', 'Bi-bi-pu! O Seu Valtinho respondeu na mesma língua.', 'B']]],
    fit: ['Órbita Fitness', 'ÓRBITA\nFITNESS', gente('DONA ESTELINHA', { hair: '#8a4028', style: 'bob', top: '#5a4ab8' }), 'Roupa levinha: parece gravidade zero!', [['Pular de astronauta', 'Pulou em câmera lenta, igualzinho na Lua.', 'B'], ['Provar capa prateada', 'Brilhava tanto que o papai pôs óculos escuros.', 'C']]],
    ham: ['Burger da Nave', 'BURGER DA\nNAVE', gente('SEU ZÉLIO', { hair: '#5a5a60', top: '#2a3a6a', hat: '#8ae8a0', beard: 'rala' }), 'O meu lanche é redondo igual disco voador. E some mais rápido!', [['Voar o guardanapo', 'O guardanapo decolou e pousou na cabeça do papai.', 'B'], ['Esperar sentada', 'Esperou quietinha por um segundo inteiro. Recorde.', 'C']]]
  }
};

// sorveterias, gelaterias e cinemas: [loja, placa, dono, fala, duas brincadeiras]
const b1 = (r, f, c = 'B') => [r, f, c];
const DOCES = {
  alf: {
    sor: ['Sorveteria Polar', '', gente('SEU GERALDINO', { hair: '#8a8682', top: '#f4f4f8', hat: '#d8487a' }), 'Hoje tem milho verde, que é o preferido da cidade!', [b1('Escolher a cor', 'Apontou o verde, o rosa e o marrom. Queria todos.'), b1('Lamber a colherzinha', 'A colherzinha voltou limpinha e gelada.', 'S')]],
    gel: ['Gelateria Bella Nina', '', gente('DONA FRANCESCA', { hair: '#5a3a2a', style: 'ondas', top: '#3a8a4a', apron: '#f4f0e8' }), 'Ciao! Gelato feito hoje cedo, com leite aqui da região.', [b1('Falar "ciao"', 'Ela disse "tchau" e ficou. Todos entenderam.', 'C'), b1('Olhar a vitrine', 'Colou o nariz no vidro gelado e riu.', 'S')]],
    cin: ['Cine Alfenas', 'CINE\nALFENAS', gente('SEU ORLANDO', { hair: '#c8c4c0', style: 'bald', top: '#8a2a4a', glasses: '#24242c' }), 'Boa tarde! A sessão de hoje é "A Vaquinha Astronauta".', [], 'A Vaquinha Astronauta', 'vaca']
  },
  pg: {
    sor: ['Sorveteria da Praça', '', gente('DONA BENEDITA', { hair: '#6a6a70', style: 'bob', top: '#e87aa8', apron: '#ffffff' }), 'Picolé de fruta do quintal. Escolhe sem pressa, minha flor.', [b1('Banco da praça', 'Sentou no banco balançando os pés.', 'C'), b1('Soprar o gelado', 'Soprou o sorvete para esfriar. Ele agradeceu.', 'S')]],
    gel: ['Gelato & Prosa', '', gente('SEU ÍTALO', { hair: '#18100c', top: '#5a4ab8', beard: 'cavanhaque' }), 'Aqui cada sabor vem com uma prosa de brinde.', [b1('Ouvir um causo', 'Ouviu tudo muito séria e bateu palma no meio.', 'C'), b1('Rodar no banquinho', 'Rodou tanto que a loja continuou rodando.')]],
    cin: ['Cine Central', 'CINE\nCENTRAL', gente('DONA AURORA', { hair: '#8a4028', style: 'ondas', top: '#3a4a7a' }), 'O projetor é antigo, mas nunca falhou. Quase nunca.', [], 'O Trenzinho da Serra', 'trem']
  },
  pc: {
    sor: ['Sorvete das Águas', '', gente('DONA ZILDA', { hair: '#c8c4c0', style: 'bob', top: '#38b8d8' }), 'Com frio ou sem frio, turista quer sorvete!', [b1('Tremer de frio', 'Brrr! Fez a careta e pediu outra colher.', 'S'), b1('Ver a fonte', 'Contou os jatos de água da praça.', 'C')]],
    gel: ['Gelateria Monte Verde', '', gente('SEU LUIGI', { hair: '#6a4028', top: '#f4f4f8', apron: '#c8302a', beard: 'rala' }), 'Pistache, figo e queijo com goiabada. Mamma mia!', [b1('Mexer as mãos', 'Imitou o Seu Luigi falando com as mãos.', 'C'), b1('Provar na colher', 'Fechou os olhos para provar, igual gente grande.', 'F')]],
    cin: ['Cine Thermas', 'CINE\nTHERMAS', gente('SEU PLÁCIDO', { hair: '#5a5a60', top: '#6a2a3a', beard: 'cavanhaque' }), 'Cobertor na poltrona é por conta da casa.', [], 'O Dragão que Tinha Soluço', 'dragao']
  },
  pa: {
    sor: ['Sorveteria Mandu', '', gente('SEU ZEZINHO', { hair: '#24181a', top: '#f8c030', skin: '#ae7446' }), 'Açaí, milho e coco. E um tiquinho de doce de leite por cima.', [b1('Bater a colher', 'Tin, tin, tin na taça. Fez orquestra.'), b1('Dividir o sorvete', 'Deu uma colherada para o papai. Na bochecha.', 'C')]],
    gel: ['Gelateria Dolce Rio', '', gente('DONA MARINA', { hair: '#c89a50', style: 'long', top: '#2a9a9a' }), 'Gelato cremoso que derrete devagarinho, igual fim de tarde.', [b1('Ver derreter', 'Acompanhou a gota até o cotovelo.', 'S'), b1('Bater palma', 'Aplaudiu o gelato antes de provar.', 'C')]],
    cin: ['Cine Catedral', 'CINE\nCATEDRAL', gente('DONA IRENE', { hair: '#3a2418', style: 'bob', top: '#a8407a', glasses: '#8a5a6a' }), 'Lugar na primeira fila para a pequena, com almofada.', [], 'A Vaquinha Astronauta', 'vaca']
  },
  fr: {
    sor: ['Sorveteria Calçadão', '', gente('DONA SUELI', { hair: '#a84a24', style: 'bob', top: '#48a868', apron: '#fff8e8' }), 'Casquinha crocante, feita na hora!', [b1('Crocar a casquinha', 'Croc! Olhou para os lados para ver quem fez o barulho.', 'F'), b1('Passear no calçadão', 'Deu a mão e andou olhando as vitrines.', 'C')]],
    gel: ['Gelateria Couro & Creme', '', gente('SEU BEPPE', { hair: '#5a5a60', style: 'bald', top: '#8a4a20', apron: '#f4f0e8' }), 'Fiz o de café especialmente. Para ela, morango, claro.', [b1('Cheirar o café', 'Cheirou e espirrou. Saúde!', 'S'), b1('Escolher o copinho', 'Escolheu o maior. Vazio. Muito esperta.')]],
    cin: ['Cine Francano', 'CINE\nFRANCANO', gente('SEU ADERBAL', { hair: '#6a6a70', top: '#2a3a6a', beard: 'rala' }), 'Pipoca quentinha e poltrona que não range. Só um pouco.', [], 'O Trenzinho da Serra', 'trem']
  },
  sp: {
    sor: ['Sorvetes Augusta', '', gente('TATI DO BALCÃO', { hair: '#24181a', style: 'long', top: '#24243a', glasses: '#e8407a' }), 'Tem sabor de tudo, até de brigadeiro com pipoca.', [b1('Olhar o movimento', 'Deu tchau para um ônibus inteiro.', 'C'), b1('Apontar sabores', 'Apontou dezessete. Levou um.')]],
    gel: ['Gelateria Paulistana', '', gente('SEU ENZO', { hair: '#3a2418', top: '#f4f4f8', apron: '#2a2a32', beard: 'cavanhaque' }), 'Fila na porta é elogio. Mas criança passa na frente.', [b1('Furar a fila educada', 'Passou sorrindo e todo mundo sorriu de volta.', 'C'), b1('Provar baunilha', 'Lambeu o queixo até onde a língua alcançou.', 'F')]],
    cin: ['Cine Paulista', 'CINE\nPAULISTA', gente('LÉO DA BILHETERIA', { hair: '#18100c', top: '#d8302a', skin: '#85522f' }), 'Sessão em tela gigante, pessoal. Bora que vai começar!', [], 'O Disco Voador Dorminhoco', 'disco']
  },
  ol: {
    sor: ['Sorveteria Tropical', '', gente('DONA LILA', { hair: '#2a1a16', style: 'ondas', top: '#f8c030', skin: '#d29a6e' }), 'Manga, caju e coco. Nesse calor, é remédio!', [b1('Abanar o leque', 'Abanou o leque com tanta força que virou vento.'), b1('Picolé de manga', 'Ficou amarela do nariz ao umbigo.', 'F')]],
    gel: ['Gelateria Sole', '', gente('SEU GIULIANO', { hair: '#c89a50', top: '#38b8d8', beard: 'rala' }), 'Sole quer dizer sol. Gelato quer dizer alívio!', [b1('Ficar na sombra', 'Achou a sombra do guarda-sol e morou ali.', 'C'), b1('Falar "gelato"', 'Saiu "lelato". Ficou sendo o nome.', 'S')]],
    cin: ['Cine Laranjais', 'CINE\nLARANJAIS', gente('DONA CÉLIA', { hair: '#c8c4c0', style: 'bob', top: '#e8803a' }), 'Aqui o ar é geladinho. Muita gente vem só por ele.', [], 'O Dragão que Tinha Soluço', 'dragao']
  },
  ub: {
    sor: ['Sorveteria Cerrado', '', gente('SEU EUCLIDES', { hair: '#8a8682', top: '#8ab848', hat: '#8a5a30' }), 'De pequi, de buriti e de cagaita. Cê aceita um?', [b1('Falar "cagaita"', 'Tentou repetir e a loja inteira riu.', 'S'), b1('Colher de pau', 'Bateu a colher no balcão: toc, toc, quem é?')]],
    gel: ['Gelateria Piazza', '', gente('DONA PAOLA', { hair: '#4a2a20', style: 'long', top: '#c8303a', apron: '#fff8e8' }), 'Gelato com doce de leite mineiro: casamento perfeito.', [b1('Jogar beijinho', 'Mandou o beijo de chef. A Dona Paola aprovou.', 'C'), b1('Sentar na cadeirinha', 'A cadeirinha era do tamanho dela. Não quis sair.', 'C')]],
    cin: ['Cine Sabiá', 'CINE\nSABIÁ', gente('SEU MARCIANO', { hair: '#5a3a2a', style: 'bald', top: '#2a6ab8' }), 'Marciano é meu nome, não é meu planeta. Vamos entrar?', [], 'O Disco Voador Dorminhoco', 'disco']
  },
  vg: {
    sor: ['Sorveteria Via Láctea', '', gente('DONA ESTELA', { hair: '#18100c', style: 'bob', top: '#3a2a7a', apron: '#d8f0ff' }), 'Tem sorvete azul, sabor céu. O ET já provou e voltou!', [b1('Olhar o sorvete azul', 'Olhou o azul, olhou para a mamãe e apontou de novo.', 'S'), b1('Fazer antena', 'Botou dois dedinhos na cabeça e fez "bip".', 'C')]],
    gel: ['Gelateria Cometa', '', gente('SEU ORION', { hair: '#8a8682', top: '#f4f4f8', apron: '#2a2a5a', glasses: '#24243a' }), 'Gelato rápido como cometa: some antes de chegar na mesa.', [b1('Seguir o cometa', 'Correu atrás do desenho do cometa na parede.'), b1('Contar as bolas', 'Contou "um, dois, um, dois" até a bola derreter.', 'C')]]
  }
};
CIDADE_LOJA.forEach((k, ci) => TIPOS_NOVOS.forEach(tipo => {
  const d = (COMERCIO[k.s] || {})[tipo] || (DOCES[k.s] || {})[tipo]; if (!d) return;   // Varginha já tem cinema no shopping
  const [nome, placa_, dono, fala, brincadeiras, filme, motivo] = d, id = tipo + '_' + k.s;
  LOJAS[id] = { tipo, ci: ci - 1, cidade: k, cor: TIPOS_LOJA[tipo][0], nome, placa: placa_, dono, fala, acoes: brincadeiras.slice(), filme, motivo };
  if (tipo === 'cin') LOJAS[id].acoes = [['Ver o filme', () => verFilme(LOJAS[id])], ['Ver o cartaz', 'Ela apontou o cartaz de "' + filme + '" e fez cara de quem já viu.', 'S'], ['Pegar o ingresso', 'Segurou o ingresso com as duas mãos até ele virar bolinha.', 'B']];
  registrarLoja(id, LOJAS[id]);
}));

// ---------- a sessão de cinema: cada filme com o seu desenho ----------
function desenhoDoFilme(c, motivo, t) {
  R(c, 0, 0, 240, 112, '#14101c'); R(c, 30, 24, 180, 62, '#24243a'); R(c, 34, 27, 172, 56, { vaca: '#1c2a5a', trem: '#a8d8f8', dragao: '#f8c8a0', disco: '#2a3a7a' }[motivo]);
  c.save(); c.beginPath(); c.rect(34, 27, 172, 56); c.clip();
  const x = 40 + (t % 320) / 2;
  if (motivo === 'vaca') { for (let i = 0; i < 16; i++) R(c, 36 + (i * 47) % 168, 30 + (i * 23) % 50, 1, 1, '#fff6c0'); const y = 54 + Math.sin(t / 20) * 6; disc(c, x, y, 11, 7, '#f4f4f8'); disc(c, x - 3, y - 2, 4, 3, '#24243a'); disc(c, x + 11, y - 4, 6, 5, '#f4f4f8'); R(c, x + 12, y - 5, 2, 2, '#24243a'); disc(c, x + 11, y - 4, 9, 8, 'rgba(180,220,255,.35)'); [-6, 4].forEach(a => R(c, x + a, y + 6, 3, 5, '#f4f4f8')); disc(c, 190, 40, 9, 9, '#f8e8a0'); }
  else if (motivo === 'trem') { disc(c, 80, 96, 60, 34, '#6aaa5a'); disc(c, 180, 100, 70, 40, '#4a9a4a'); R(c, 34, 70, 172, 2, '#5a4030'); [0, 22, 44].forEach((a, i) => { R(c, x - a, 56, 19, 13, i ? '#3a6ad0' : '#d8302a'); R(c, x - a + 3, 59, 5, 5, '#d8f0ff'); disc(c, x - a + 5, 69, 3, 3, '#24243a'); disc(c, x - a + 14, 69, 3, 3, '#24243a'); }); R(c, x + 12, 48, 5, 8, '#24243a'); disc(c, x + 12 - (t % 30) / 3, 42, 5, 4, 'rgba(255,255,255,.7)'); }
  else if (motivo === 'dragao') { const y = 60 + ((t >> 4) % 5 ? 0 : -6); disc(c, 120, y, 22, 16, '#48a868'); disc(c, 142, y - 14, 12, 10, '#48a868'); R(c, 144, y - 18, 3, 3, '#24243a'); [104, 116, 128].forEach(a => R(c, a, y - 20, 5, 6, '#f8c030')); [106, 128].forEach(a => R(c, a, y + 13, 8, 7, '#3a8a54')); if (!((t >> 4) % 5)) Font.draw(c, 'HIC!', 164, 38, '#8a2a2a'); }
  else { for (let i = 0; i < 18; i++) R(c, 36 + (i * 47 + t) % 168, 30 + (i * 23) % 50, 1, 1, '#fff6c0'); const y = 54 + Math.sin(t / 30) * 4; disc(c, 120, y, 24, 8, '#c8d0dc'); disc(c, 120, y - 7, 11, 8, '#8ac8e8'); [-14, 0, 14].forEach(a => R(c, 120 + a - 2, y + 4, 4, 2, '#f8e060')); Font.draw(c, 'Z z z', 148 + (t >> 4) % 3, y - 20, '#ffffff'); }
  c.restore();
  for (let i = 0; i < 9; i++) disc(c, 14 + i * 27, 108, 13, 12, '#5a1c2c');
}
async function verFilme(l) {
  place.filme = l.motivo; const antes = place.actors; place.actors = [];
  [0, .25, .5].forEach((s, i) => tone([523, 659, 784][i], .3, 'sine', .05, s));
  await say('Luz apagada... vai começar "' + l.filme + '".', { who: 'PAPALECO' });
  await say(pick(['Ela apontou a telona e disse "ó!" umas dez vezes.', 'No meio do filme, ela levantou para ver de perto. A sala toda riu.', 'Bateu palma no final antes de todo mundo.']));
  await say(pick(['A pipoca acabou nos letreiros do começo.', 'Dormiu dois minutos e jura que viu tudo.', 'Saiu imitando o filme pela calçada inteira.']), { who: 'MAMALECA' });
  place.filme = null; place.actors = antes; add({ diversao: 22, carinho: 10 }); marcar('brinquedo'); burst('star', 5, 120, 50); sfx('good');
}

// ---------- as fachadas ----------
const fachadaAntes = fachadaLoja;
fachadaLoja = function (c, x, y, l) {
  if (!TIPOS_NOVOS.includes(l.tipo)) return fachadaAntes(c, x, y, l);
  const k = l.cidade;
  if (l.tipo === 'cin') {   // o cinema: fachada alta, letreiro aceso e dois cartazes
    R(c, x - 1, y - 12, 66, 45, '#24243a'); R(c, x, y - 11, 64, 43, k.parede); R(c, x + 4, y - 19, 56, 12, '#24243a'); R(c, x + 5, y - 18, 54, 10, '#8a2a4a'); Font.draw(c, 'CINEMA', x + 32 - (Font.width('CINEMA') >> 1), y - 16, '#fff6c0');
    for (let a = 2; a < 62; a += 6) R(c, x + a, y - 5, 3, 3, ((T >> 4) + a) % 2 ? '#fff6a0' : '#f8a030');
    [4, 46].forEach((a, i) => { R(c, x + a, y + 4, 14, 20, '#24243a'); R(c, x + a + 1, y + 5, 12, 18, i ? '#2a6ab8' : '#48a868'); disc(c, x + a + 7, y + 13, 4, 4, i ? '#f8c030' : '#f4f4f8'); });
    R(c, x + 22, y + 12, 20, 20, '#24243a'); R(c, x + 23, y + 13, 18, 19, '#bfe4f8'); R(c, x + 31, y + 13, 2, 19, '#8a2a4a'); return;
  }
  if (l.tipo === 'ham') {   // o quiosque: toldo, balcão, o hambúrguer no alto e uma mesinha
    R(c, x + 6, y + 14, 30, 19, '#24243a'); R(c, x + 7, y + 15, 28, 17, k.parede); R(c, x + 10, y + 17, 22, 8, '#5a3a2a'); R(c, x + 7, y + 25, 28, 2, '#f4f0e8');
    R(c, x + 2, y + 8, 38, 8, '#24243a'); for (let i = 0; i < 9; i++) R(c, x + 3 + i * 4, y + 9, 4, 6, i % 2 ? '#fff8e8' : l.cor);
    disc(c, x + 21, y + 1, 9, 5, '#24243a'); disc(c, x + 21, y + 1, 8, 4, '#e8a848'); R(c, x + 13, y + 3, 17, 2, '#48a848'); R(c, x + 13, y + 5, 17, 3, '#7a4020'); R(c, x + 14, y + 8, 15, 2, '#e8a848'); [17, 21, 25].forEach(a => R(c, x + a, y - 1, 1, 1, '#fff6c0'));
    R(c, x + 40, y + 25, 9, 2, '#8a5a30'); R(c, x + 44, y + 27, 2, 6, '#8a5a30'); return;
  }
  R(c, x + 1, y + 6, 46, 27, '#24243a'); R(c, x + 2, y + 7, 44, 25, k.parede); R(c, x, y + 2, 48, 6, '#24243a'); R(c, x + 1, y + 3, 46, 4, l.cor);
  R(c, x + 4, y + 16, 27, 14, '#24243a'); R(c, x + 5, y + 17, 25, 12, '#d8f0ff'); R(c, x + 34, y + 15, 11, 18, '#24243a'); R(c, x + 35, y + 16, 9, 17, '#5a6a8a');
  if (l.tipo === 'nut') [7, 15, 23].forEach((a, i) => { R(c, x + a, y + 20, 6, 9, ['#2a8a4a', '#f4f4f8', '#e8803a'][i]); R(c, x + a + 1, y + 18, 4, 2, '#24243a'); });
  else { R(c, x + 8, y + 20, 7, 8, '#e8407a'); R(c, x + 6, y + 20, 2, 4, '#e8407a'); R(c, x + 15, y + 20, 2, 4, '#e8407a'); R(c, x + 20, y + 24, 9, 4, '#2a6ab8'); R(c, x + 20, y + 22, 4, 2, '#2a6ab8'); R(c, x + 20, y + 28, 9, 1, '#f4f4f8'); }
};

// ---------- por dentro ----------
const cenaAntes = cenaLoja;
cenaLoja = function (c, id, t) {
  const l = LOJAS[id], k = l.cidade;
  if (!TIPOS_NOVOS.includes(l.tipo)) return cenaAntes(c, id, t);
  if (l.tipo === 'cin' && place.filme) return desenhoDoFilme(c, place.filme, t);
  if (l.tipo === 'cin') {   // o saguão
    R(c, 0, 0, 240, 112, '#4a1c32'); R(c, 0, 82, 240, 30, '#8a2a3a'); for (let x = 0; x < 240; x += 16) for (let y = 86; y < 112; y += 9) R(c, x + (y % 2) * 8, y, 3, 3, '#f8c030');
    [[104, '#48a868'], [136, '#2a6ab8']].forEach(([x, m], i) => { R(c, x - 2, 26, 26, 40, '#f8c030'); R(c, x, 28, 22, 36, m); disc(c, x + 11, 42, 7, 7, i ? '#f8c030' : '#f4f4f8'); R(c, x + 4, 54, 14, 3, '#ffffff'); });
    R(c, 172, 50, 62, 34, '#24243a'); R(c, 173, 51, 60, 32, '#d8302a'); R(c, 180, 26, 46, 26, '#24243a'); R(c, 182, 28, 42, 22, '#d8f0ff'); for (let i = 0; i < 26; i++) disc(c, 186 + (i * 13) % 34, 40 + (i * 7) % 9, 3, 3, i % 3 ? '#fff6c0' : '#f8d860');
    faixaNome(c, l.nome.toUpperCase(), l.cor); return;
  }
  if (l.tipo === 'ham') {
    vista(c, k.s, 0, 0, 240, 82); R(c, 0, 82, 240, 30, '#d8d0c0'); R(c, 0, 82, 240, 2, '#a89c88');
    R(c, 142, 42, 90, 46, '#24243a'); R(c, 143, 43, 88, 44, k.parede); R(c, 150, 46, 74, 22, '#5a3a2a'); R(c, 143, 68, 88, 4, '#f4f0e8'); for (let i = 0; i < 9; i++) R(c, 142 + i * 10, 32, 10, 12, i % 2 ? '#fff8e8' : l.cor);
    [162, 196].forEach((x, i) => { disc(c, x, 60, 9, 4, '#e8a848'); R(c, x - 9, 62, 18, 2, '#48a848'); R(c, x - 9, 64, 18, 3, '#7a4020'); if ((t + i * 20) % 60 < 30) R(c, x - 2, 48 - (t % 12) / 2, 2, 5, 'rgba(255,255,255,.6)'); });
    [20, 112].forEach(x => { R(c, x, 60, 2, 34, '#8a8a94'); disc(c, x + 1, 58, 20, 7, l.cor); disc(c, x + 1, 55, 13, 5, '#fff8e8'); });
  } else {
    R(c, 0, 0, 240, 112, k.parede); R(c, 0, 82, 240, 30, '#b8a088'); for (let x = 0; x < 240; x += 20) R(c, x, 82, 1, 30, '#9a846c'); R(c, 0, 80, 240, 3, l.cor);
    if (l.tipo === 'sor' || l.tipo === 'gel') {
      const cores = l.tipo === 'gel' ? ['#f8a0b8', '#a8d878', '#8a5a3a', '#fff0c8', '#f8c848'] : ['#f8e060', '#f890b0', '#b888e0', '#f4f4f8', '#f89048'];
      R(c, 8, 54, 140, 30, '#24243a'); R(c, 9, 55, 138, 28, '#e8e4ec'); R(c, 9, 55, 138, 12, '#d8f0ff'); cores.forEach((cor, i) => { R(c, 16 + i * 26, 60, 20, 8, '#8a92a4'); disc(c, 26 + i * 26, 60, 9, l.tipo === 'gel' ? 6 : 4, cor); });
      cores.slice(0, 3).forEach((cor, i) => { const x = 36 + i * 36; for (let n = 0; n < 7; n++) R(c, x - 3 + (n >> 1), 38 + n, 8 - n, 1, '#d89848'); disc(c, x, 34, 6, 5, cor); if (l.tipo === 'sor') disc(c, x, 27, 4, 4, cores[i + 2]); });
    } else if (l.tipo === 'nut') {
      [34, 56].forEach((y, j) => { R(c, 8, y + 14, 130, 3, '#8a5a30'); for (let i = 0; i < 8; i++) { const x = 12 + i * 16, cor = ['#2a8a4a', '#f4f4f8', '#e8803a', '#3a6ad0'][(i + j) % 4]; R(c, x, y, 11, 14, '#24243a'); R(c, x + 1, y + 2, 9, 11, cor); R(c, x + 2, y + 6, 7, 3, '#fffaf0'); } });
      R(c, 152, 56, 84, 28, '#8a5a30'); R(c, 150, 52, 88, 4, '#f4f0e8'); [[164, '#f8d030'], [172, '#f8d030'], [188, '#f89030'], [198, '#e84848'], [212, '#48a848']].forEach(([x, cor]) => disc(c, x, 50, 5, 4, cor));
    } else {
      R(c, 8, 30, 118, 3, '#8a8a94'); R(c, 10, 30, 2, 52, '#8a8a94'); R(c, 122, 30, 2, 52, '#8a8a94');
      ['#e8407a', '#2a6ab8', '#3aa86a', '#24243a', '#f8c030', '#a05ac0', '#e8505a', '#38b8d8'].forEach((cor, i) => { const x = 16 + i * 13; R(c, x + 4, 33, 2, 4, '#5a5a66'); R(c, x, 37, 10, 14, cor); R(c, x - 2, 37, 2, 6, cor); R(c, x + 10, 37, 2, 6, cor); R(c, x + 2, 39, 2, 10, '#ffffff'); R(c, x + 1, 51, 3, 14, cor); R(c, x + 6, 51, 3, 14, cor); });
      [140, 162, 184].forEach((x, i) => { R(c, x, 70, 18, 6, ['#f4f4f8', '#e8407a', '#2a6ab8'][i]); R(c, x, 66, 8, 4, ['#f4f4f8', '#e8407a', '#2a6ab8'][i]); R(c, x, 76, 18, 2, '#24243a'); }); R(c, 138, 79, 68, 3, '#8a5a30');
    }
    quadro(c, k, 168, 22, 48, 22);
  }
  faixaNome(c, l.nome.toUpperCase(), l.cor);
};

// ---------- a faixinha de cabelo e o tênis que dá para provar ----------
CENA_REGRAS.unshift([/faixinha/i, { roupa: 'faixa' }], [/provar tênis/i, { roupa: 'tenis' }], [/provar agasalho/i, { roupa: 'cachecol' }], [/provar capa/i, { roupa: 'capa_prata' }]);
const roupaAntes = drawRoupa;
drawRoupa = function (c, roupa, l, h, t) {
  roupaAntes(c, roupa, l, h, t);
  if (!['faixa', 'tenis'].includes(roupa)) return;
  const st = curStage(), d = DIMS[st], k = PSC[st] * (place.actors._k || 1), alt = (st < 2 ? [37, 32][st] : d.leg + d.torso + d.hh - 1) * k;
  const x = Math.round(l.x), topo = Math.round(l.y - alt), w = Math.round(alt * 0.34);
  if (roupa === 'faixa') { R(c, x - w + 1, topo + 7, w * 2 - 2, 4, '#e8407a'); R(c, x - w + 1, topo + 8, w * 2 - 2, 1, '#ffffff'); }
  if (roupa === 'tenis') [-1, 1].forEach(s => { R(c, x + s * 6 - 5, l.y - 6, 11, 6, '#3a6ad0'); R(c, x + s * 6 - 5, l.y - 2, 12, 2, '#ffffff'); R(c, x + s * 6 - 1, l.y - 5, 3, 1, (t >> 3) & 1 ? '#f8e060' : '#f068b0'); });
};

// ---------- o quiosque e o cinema no mapa; a galeria com as outras quatro lojas ----------
const GALERIA = ['sor', 'gel', 'nut', 'fit'];
const NA_GALERIA = { sor: 'Sorvete', gel: 'Gelato', nut: 'Suplementos', fit: 'Moda fitness', cin: 'Cinema' };
const LOJAS_DA_GALERIA = {};
function fachadaGaleria(c, x, y, k) {
  R(c, x - 1, y - 6, 82, 39, '#24243a'); R(c, x, y - 5, 80, 37, k.parede); R(c, x - 2, y - 11, 84, 7, '#24243a'); R(c, x - 1, y - 10, 82, 5, k.telha);
  GALERIA.forEach((tipo, i) => {
    const a = x + 1 + i * 20, cor = TIPOS_LOJA[tipo][0];
    R(c, a, y + 8, 18, 24, '#24243a'); R(c, a + 1, y + 9, 16, 23, '#d8f0ff'); for (let j = 0; j < 4; j++) R(c, a + j * 4 + 1, y + 5, 4, 5, j % 2 ? '#fff8e8' : cor);
    if (tipo === 'sor') { disc(c, a + 9, y + 18, 4, 4, '#f890b0'); for (let n = 0; n < 6; n++) R(c, a + 6 + (n >> 1), y + 22 + n, 7 - n, 1, '#d89848'); }
    else if (tipo === 'gel') { [6, 12].forEach((b, n) => disc(c, a + b, y + 19, 3, 3, n ? '#a8d878' : '#8a5a3a')); R(c, a + 4, y + 22, 10, 6, '#5a4ab8'); }
    else if (tipo === 'nut') { R(c, a + 5, y + 17, 8, 12, '#2a8a4a'); R(c, a + 6, y + 15, 6, 3, '#24243a'); R(c, a + 6, y + 21, 6, 3, '#fffaf0'); }
    else { R(c, a + 5, y + 16, 8, 10, '#e8407a'); R(c, a + 3, y + 16, 3, 5, '#e8407a'); R(c, a + 12, y + 16, 3, 5, '#e8407a'); R(c, a + 6, y + 26, 2, 5, '#2a6ab8'); R(c, a + 10, y + 26, 2, 5, '#2a6ab8'); }
  });
}
function cenaGaleria(c, k) {
  R(c, 0, 0, 240, 112, '#f0e6d4'); R(c, 0, 18, 240, 6, '#bcd8ee'); for (let x = 0; x < 240; x += 20) R(c, x, 18, 1, 6, '#8aa8c8'); R(c, 0, 24, 240, 3, k.telha);
  R(c, 0, 80, 240, 32, '#d8cab0'); for (let x = 0; x < 240; x += 24) R(c, x, 80, 1, 32, '#c0b098');
  [['SORVETE', 'sor', 80], ['GELATO', 'gel', 120], ['NUTRI', 'nut', 160], ['FIT', 'fit', 200]].forEach(([nome, tipo, x]) => {
    const cor = TIPOS_LOJA[tipo][0]; R(c, x, 40, 38, 40, '#24243a'); R(c, x + 1, 41, 36, 38, '#d8f0ff'); R(c, x + 1, 41, 36, 11, cor); Font.draw(c, nome, x + 19 - (Font.width(nome) >> 1), 43, '#ffffff');
    if (tipo === 'sor') { disc(c, x + 19, 62, 6, 6, '#f890b0'); for (let n = 0; n < 9; n++) R(c, x + 15 + (n >> 1), 67 + n, 9 - n, 1, '#d89848'); }
    else if (tipo === 'gel') { [14, 24].forEach((a, n) => disc(c, x + a, 62, 6, 5, n ? '#a8d878' : '#8a5a3a')); R(c, x + 9, 66, 20, 10, '#5a4ab8'); }
    else if (tipo === 'nut') { R(c, x + 12, 58, 14, 20, '#2a8a4a'); R(c, x + 14, 55, 10, 4, '#24243a'); R(c, x + 14, 66, 10, 5, '#fffaf0'); }
    else { R(c, x + 12, 56, 14, 14, '#e8407a'); R(c, x + 8, 56, 5, 8, '#e8407a'); R(c, x + 25, 56, 5, 8, '#e8407a'); R(c, x + 14, 70, 4, 9, '#2a6ab8'); R(c, x + 21, 70, 4, 9, '#2a6ab8'); }
  });
  faixaNome(c, 'GALERIA ' + k.nome.toUpperCase(), '#6a4a8a');
}
const GALERIA_DE = {};
const noMapaComercio = (id, x, y, dx, nome, desenho) => { TOWN.marcos.push([id, x, y]); TOWN.pontos.push({ id, x: x + 1, y: y + 1 }); MINIATURA[id] = (c, px, py) => desenho(c, px + dx, py); NOMES_MAPA[id] = nome; };
function montarGaleria(id, k, minutos, tipos = GALERIA) {
  GALERIA_DE[id] = k; LOJAS_DA_GALERIA[id] = tipos.map(t => t + '_' + k.s); PLACE_NAMES[id] = 'Galeria (' + k.nome + ')'; VIAGEM[id] = minutos; COBERTOS.push(id);
  CAR_CHEGADA[id] = 'Chegamos na galeria!'; CAR_DEST[id] = [['PAPALECO', 'Sorvete, gelato, roupa... por onde começamos?'], ['MAMALECA', 'Pelo sorvete, óbvio.']]; CAR_VOLTA[id] = [['PAPALECO', 'A carteira voltou mais leve.'], ['MAMALECA', 'E a barriga mais pesada.']];
  PLACES[id] = async function () {
    const montar = () => { place.bg = id; place.lx = 60; place.actors = [actor('papaleco', 22), actor('mamaleca', 44)]; };
    montar(); await say((tipos.length > 4 ? 'Lojas e cinema' : 'Quatro lojas') + ' debaixo do mesmo teto. A Lilívia já apontou a do sorvete.', { who: 'MAMALECA' });
    for (; ;) {
      const ids = LOJAS_DA_GALERIA[id], n = await choose(tipos.map(t => NA_GALERIA[t]).concat('Ir embora'), { cols: 2, prompt: 'Galeria: em qual loja?' });
      if (n < 0 || n >= ids.length) break;
      await fadeTo(1); place.bg = ids[n]; lugarLimpo(); marcar('v_' + ids[n]); await fadeTo(0); await PLACES[ids[n]]();
      await fadeTo(1); lugarLimpo(); montar(); await fadeTo(0);
    }
    place.lx = 190;
  };
}
TOWN.comercio.forEach(([cidade, tipo, x, y]) => {
  const i = cidade === 'ALFENAS' ? 0 : TOWN.areas.findIndex(a => a[0] === cidade) + 1, k = CIDADE_LOJA[i], id = tipo + '_' + k.s;
  if (tipo !== 'gal') { const l = LOJAS[id]; noMapaComercio(id, tipo === 'cin' ? x + 1 : x, y, tipo === 'cin' ? -8 : 8, l.placa, (c, px, py) => fachadaLoja(c, px, py, l)); return; }
  noMapaComercio(id, x + 1, y, -8, 'GALERIA', (c, px, py) => fachadaGaleria(c, px, py, k));
  // onde não coube um prédio só para o cinema, ele fica dentro da galeria
  montarGaleria(id, k, i === 0 ? 10 : TOWN.areas[i - 1][8], TOWN.comercio.some(q => q[0] === cidade && q[1] === 'cin') ? GALERIA : GALERIA.concat('cin'));
});
{ const k = CIDADE_LOJA.find(q => q.s === 'vg'); montarGaleria('gal_vg', k, VIAGEM.shopping); }
const interiorSemGaleria = drawInterior;
drawInterior = function (c, kind, t) { return GALERIA_DE[kind] ? cenaGaleria(c, GALERIA_DE[kind]) : interiorSemGaleria(c, kind, t); };

// ---------- energia solar: casas com placas no telhado e, em cada cidade, uma turma instalando ----------
const PLACAS_SOL = [], OBRAS_SOL = [];
['ALFENAS'].concat(TOWN.areas.map(a => a[0])).forEach((cidade, n) => {
  const a = TOWN.areas.find(q => q[0] === cidade), casas = TOWN.vizinhas.filter(([x, , , , tipo]) => (!tipo || tipo === 'c') && (a ? x >= a[1] && x <= a[2] : x < TOWN.fim));
  if (!casas.length) return;
  const obra = casas[casas.length >> 1]; OBRAS_SOL.push({ cidade, x: obra[0] * 16, y: obra[1] * 16 });
  casas.forEach((v, i) => { if (v !== obra && i % 3 === 1) PLACAS_SOL.push({ x: v[0] * 16, y: v[1] * 16, n: 4 }); });
});
function painelSolar(c, x, y) { R(c, x, y, 9, 8, '#24243a'); R(c, x + 1, y + 1, 7, 6, '#2a4a98'); R(c, x + 4, y + 1, 1, 6, '#8ab0e8'); R(c, x + 1, y + 3, 7, 1, '#8ab0e8'); }
function obraSolar(c, { x, y }) {
  [0, 1].forEach(i => painelSolar(c, x + 6 + i * 10, y + 3)); if ((T >> 6) % 2) painelSolar(c, x + 26, y + 3);
  for (let j = 4; j < 34; j += 5) R(c, x + 40, y + j, 7, 1, '#c8ccd8'); R(c, x + 40, y + 2, 1, 32, '#8a92a4'); R(c, x + 46, y + 2, 1, 32, '#8a92a4');
  const homem = (px, py, pele) => { R(c, px - 2, py + 5, 5, 6, '#e8803a'); R(c, px - 2, py + 11, 2, 3, '#3a3a52'); R(c, px + 1, py + 11, 2, 3, '#3a3a52'); R(c, px - 2, py, 5, 5, pele); R(c, px - 3, py - 2, 7, 3, '#f8d830'); R(c, px - 1, py + 2, 1, 1, '#24243a'); };
  const m = (T >> 4) % 2; homem(x + 31, y - 8 + m, '#ae7446'); painelSolar(c, x + 34, y - 2 + m); homem(x + 43, y + 14 - ((T >> 6) % 2) * 6, '#eabf9c');
  R(c, x - 14, y + 22, 18, 11, '#24243a'); R(c, x - 13, y + 23, 16, 8, '#f4f4f8'); R(c, x - 2, y + 24, 4, 4, '#bfe4f8'); disc(c, x - 10, y + 33, 3, 3, '#24243a'); disc(c, x, y + 33, 3, 3, '#24243a'); disc(c, x - 7, y + 27, 3, 3, '#f8c030');
}
const transitoSemSol = drawTransito;
drawTransito = function (c, left, top, frente, corte) {
  const vis = q => q.x > left - 60 && q.x < left + 290 && q.y > top - 60 && q.y < top + EX + 170;
  if (!frente) { PLACAS_SOL.forEach(q => { if (vis(q)) for (let i = 0; i < q.n; i++) painelSolar(c, q.x + 6 + i * 9, q.y + 3); }); OBRAS_SOL.forEach(q => { if (vis(q)) obraSolar(c, q); }); }
  transitoSemSol(c, left, top, frente, corte);
  if (frente && viagem && viagem.car) { const q = OBRAS_SOL.find(o => Math.abs(o.x + 24 - viagem.car.x) < 60 && Math.abs(o.y + 40 - viagem.car.y) < 40); if (q) placa(c, q.x, q.y - 22, 'ENERGIA\nDO SOL!'); }
};
