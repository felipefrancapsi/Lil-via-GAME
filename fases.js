// ===== Falas por fase da vida dela: as de cada pessoa se juntam às da idade (50 ou mais em cada fase) =====
const FASE_DE = m => m < 6 ? 0 : m < 12 ? 1 : m < 24 ? 2 : m < 48 ? 3 : 4;
const _linhas = t => t.trim().split('\n');
const FASE_FALAS = [
  // ---------- 0 a 5 meses ----------
  { geral: _linhas(`
Tão pequenininha e já manda em todo mundo.
Esse cheirinho de bebê devia vir em vidro.
Olha esses dedinhos! Cabem todos na minha mão.
Segurou o meu dedo. Agora não solto mais.
Que bochecha! Dá vontade de morder.
Ela me olhou tão séria. Estou em avaliação?
Bocejou! Até o bocejo é bonito.
Psiu, fala baixo, que o soninho vem vindo.
Cada dia ela acorda um tiquinho maior.
Esse pezinho nunca pisou no chão. Olha que macio!
Deu um sorriso de canto de boca. Ganhei o dia.
Soluçou! Calma, que já passa.
A cabecinha cheirosa encaixa certinho no meu ombro.
Olhinho aberto prestando atenção em tudo.
Por enquanto é leite, colo e soneca. Vida boa!
Ela faz um biquinho antes de chorar. Já decorei.
Essa mãozinha fechada está guardando um segredo.
Virou a cabeça quando eu falei. Reconheceu a voz!
Quanto cabelo! Ou é impressão minha?
Deixa eu olhar mais um pouquinho, só mais um.`),
    carinho: _linhas(`
Vem no meu colo, que eu balanço devagarinho.
Vou cantar baixinho até esse olhinho fechar.
Meu coração fica mole toda vez que ela suspira.
Um beijo na testa, bem de leve.
Fica quietinha aqui, no quentinho do abraço.
Você chegou e a casa ficou mais macia.
Estou com saudade antes mesmo de ir embora.
Cafuné de algodão, só com a ponta dos dedos.
Dorme tranquila, que tem muita gente cuidando.
Esse abraço é do tamanho de um travesseiro.
Quando ela encosta em mim, o relógio para.
Vou guardar esse cheirinho na memória.
Mãozinha na minha, respiração calminha.
Aqui ninguém tem pressa, só carinho.
Pode babar na minha roupa. É uma honra.
Te ver respirando já é um programa inteiro.`),
    riso: _linhas(`
Fez careta de quem chupou limão sem chupar!
Arrotou alto! Que educação!
Essa carinha é de quem aprontou na fralda.
Espirrou e levou o maior susto com o próprio espirro.
Olha a cara de chefe conferindo o serviço.
Mamou e apagou, igual gente grande depois do almoço.
Deu um pum e olhou para mim. Não fui eu!
Fiz uma careta e ela nem piscou. Plateia difícil!
Está com uma pose de velhinho na praça.
Ela boceja e eu bocejo. É contagioso!
Riu dormindo! Qual foi a piada?
Babou uma bolha. Nota dez pela forma!
Treinei três caretas novas. Quer ver?
Cadê? Achou! Ainda vou ficar famoso nisso.
Esse pezinho está pedalando uma bicicleta invisível.
Olhou vesgo para o próprio nariz!`),
    papo: _linhas(`
Vou te contar as novidades. Pode só escutar.
Sabia que você já conhece a voz de muita gente?
Quando você crescer, te conto como foi este dia.
Ela responde "aaa" e eu finjo que entendi tudo.
Hoje o assunto é soneca. Qual é a sua opinião?
O mundo é grande. Por enquanto, comece pelo móbile.
Conversa boa: eu falo e você pisca.
Olha a luz entrando pela janela. Bonita, né?
Já tem gente apostando qual vai ser a primeira palavra.
Vou apresentar as coisas: isto é um sofá.
Me disseram que bebê gosta de conversa. Então lá vai!
Estou treinando voz fininha. Soou natural?
Um dia você vai ler histórias para mim.
Cada barulho é novidade para você, né?
Seu nome é o assunto preferido daqui.
Anota aí: a gente se gosta desde o começo.`),
    crianca: _linhas(`
Posso segurar o pezinho dela?
Ela é menor que a minha boneca!
Eu lavei a mão antes de chegar perto.
Quando ela vai brincar comigo?
Olha, ela mexeu a boca!
Por que bebê dorme tanto?
Vou desenhar ela dormindo.
Posso empurrar o carrinho devagarinho?
Ela não tem dente nenhum!
Vou guardar um brinquedo para quando ela crescer.
Psiu, gente, ela está dormindo!
O cabelo dela é macio.
Eu também era pequenininho assim?
Ela segurou o meu dedo!
Posso cantar uma música para ela?
Fiz uma careta e ela só olhou.
A mão dela é muito pequena!
Eu vou ensinar ela a pintar.
Ela sabe o meu nome? Ainda não?
Que cheirinho de talco!
Ela espirrou! Saúde!
Vou ficar quietinho olhando.
Posso dar tchau para ela?
Ela bocejou desse tamanhão.
Trouxe um desenho de coração.
Bebê chora porque não sabe falar, né?
Ela olhou para o meu chocalho!
Eu prometo cuidar dela.
Posso balançar só um pouquinho?
Ela fez bolha de baba!
Meu brinquedo é grande demais para ela.
Ela gosta de mim, olha só!
Depois eu volto para ver se ela cresceu.
O pé dela cabe na minha mão.
Vou contar uma história bem curtinha.
Dorme, neném, que eu vigio.`) },
  // ---------- 6 a 11 meses ----------
  { geral: _linhas(`
Já senta que é uma beleza!
Tudo vai para a boca. Tudo mesmo.
Olha esse dentinho querendo aparecer!
Fruta nova, careta nova.
Está quase engatinhando, segura a casa!
Ela joga no chão e espera alguém pegar. De novo!
Descobriu as próprias mãos e está encantada.
Virou, rolou e foi parar do outro lado do tapete.
Balbuciou um discurso inteiro. Concordo com tudo!
Puxou o meu cabelo com uma força!
Agora estranha um pouquinho e logo sorri.
Bateu na mesa e adorou o barulho.
Está de olho em tudo o que eu seguro.
Pegou o meu dedo e levou direto na gengiva.
Essas perninhas não param um segundo.
Cuidado com o que fica no chão, hein!
Ela já procura quando escuta o próprio nome.
Papinha na bochecha é o enfeite do dia.
Olha como ela estica os bracinhos!
Cada semana aparece uma gracinha nova.`),
    carinho: _linhas(`
Estendeu os braços para mim. Derreti.
Vem cá, que eu quero esse abraço babado.
Encostou a testa na minha. Quase chorei.
Seu sorriso de dois dentes é o meu preferido.
Fica no meu colo enquanto quiser.
Dou mil beijos nessa barriguinha.
Quando você me procura com os olhos, eu já vou.
Aperto devagar, porque você é preciosa.
Se cansar de engatinhar, meu colo é o ponto de descanso.
Essa mãozinha no meu rosto vale o mês inteiro.
Te amo do tamanho do tapete e mais um pouco.
Soninho chegando? Eu seguro a manta.
Vou bater palma para cada tentativa sua.
Você aprende e eu me emociono.
Cheiro de banho novo, que delícia de abraçar.
Saudade mora aqui até a próxima visita.`),
    riso: _linhas(`
Cuspiu a papinha em mim. Crítica gastronômica!
Descobriu que gritar faz eco. Coitados dos ouvidos!
Cadê? Achou! Essa nunca perde a graça.
Roubou a minha colher e não devolve.
Fez brrr com a boca e me deu um banho.
Engatinhou de ré! Engatou a marcha errada.
Chupou o próprio pé. Que flexibilidade!
Bateu palma para si mesma. Isso é autoestima.
Careta de fruta azeda, a melhor de todas.
Tentou comer o controle remoto. Canal gostoso?
Deu uma gargalhada com um simples papel amassado.
Arrancou a meia pela quinta vez.
Olhou, sorriu e derrubou o copo de brinquedo.
Imitou a minha tosse. Atriz!
Encontrou um fiapo e está orgulhosa da descoberta.
O brinquedo era caro, ela gostou da caixa.`),
    papo: _linhas(`
Fala "mã", fala "pá"... ou fala o meu nome primeiro!
Vamos conversar: ba-ba para cá, da-da para lá.
Esta é uma banana. Amarela, olha.
Quando você andar, eu vou correr atrás.
Apontou para a janela. Quer saber o que tem lá?
O cachorro faz au-au. Agora você!
Estou te ensinando a dar tchau. Assim, ó.
Já sabe o que é "não"? Finge que não, né?
Conta para mim o que você achou da papinha.
Livro de pano é o começo de uma biblioteca.
Hoje a lição é: colher não é baqueta.
Me mostra o que você achou aí.
Um passinho de cada vez, primeiro o joelho.
Sua opinião sobre o chocalho: aprovado?
Estou anotando cada som novo seu.
Olha o passarinho! Cadê o passarinho?`),
    crianca: _linhas(`
Ela já senta! Agora dá para brincar.
Posso rolar a bola para ela?
Ela pegou o meu brinquedo!
Olha, ela está engatinhando!
Não, isso não pode pôr na boca!
Eu empilho e ela derruba. Combinado.
Ela puxou o meu cabelo!
Posso dar a fruta para ela, com ajuda?
Ela riu da minha careta!
Faz au-au igual eu.
Ela tem um dente! Um só!
Vou esconder e ela me acha.
Ela babou no meu desenho.
Bate palminha comigo!
Ela gosta da minha música.
Vem engatinhando até aqui!
Eu ensinei ela a bater na caixa.
Ela quer tudo o que é meu.
Dá tchau para mim!
Posso ler o livro dos bichos?
Ela fala "ba" toda hora.
Vou engatinhar junto.
Ela jogou o chocalho longe!
Cadê a neném? Achou!
Eu guardei as peças pequenas, viu?
Ela já me conhece!
Olha o sorriso de dois dentes.
Quando ela vai andar?
Fiz bolha de sabão para ela.
Ela tentou pegar a bolha!
A gente é amigo agora.
Ela deu um gritão de alegria.
Posso sentar do lado dela?
Vou mostrar o meu carrinho vermelho.
Ela comeu papinha de cenoura!
Ela me abraçou apertado.`) },
  // ---------- 1 ano ----------
  { geral: _linhas(`
Olha esses passinhos! Quem segura agora?
Mexe em tudo, abre tudo, fecha tudo.
Cada dia uma palavra nova.
Ela sabe muito bem o que quer.
Imita tudo o que a gente faz. Cuidado!
Subiu no sofá enquanto eu piscava.
Já aponta e a casa inteira obedece.
Dançou antes mesmo de a música começar.
"Não" virou a palavra preferida.
Andou três passos e comemorou sentando.
Carrega o sapato dos outros para todo lado.
Já procura o telefone para dar "alô".
Come sozinha e divide com o chão.
Fala pouco e entende tudo.
Guardou um tesouro no bolso: uma tampinha.
Corre torto, mas chega.
A gaveta virou o brinquedo oficial.
Ela sabe mandar beijo! Manda um!
Descobriu a escada. Olho vivo!
Está uma mocinha, e ainda cabe no colo.`),
    carinho: _linhas(`
Veio correndo me abraçar. Não tem preço.
Deu a mãozinha para andar comigo.
Quando ela deita no meu ombro, esqueço o resto.
Beijo no dodói e passa na hora.
Pode andar, que a minha mão está aqui do lado.
Trouxe um brinquedo só para me mostrar.
Você cresce rápido demais, sabia?
Fico feliz só de ouvir os seus passinhos chegando.
Um abraço de urso para a exploradora.
Se cair, eu levanto e sacudo a poeira com você.
Meu nome na sua boca ficou lindo, mesmo pela metade.
Guarda esse beijo para mim.
Senta aqui que eu conto uma historinha.
Tanta coragem nesse tamanho!
Seu colo preferido está de plantão.
Te amo até a última estrela do móbile.`),
    riso: _linhas(`
Calçou o meu chinelo e saiu desfilando.
Colocou o balde na cabeça. Moda nova!
Falou "abô" e todo mundo atendeu o telefone.
Deu comida para o ursinho e limpou a boca dele.
Escondeu o controle dentro da panela.
Fez cara de inocente com a mão no pote.
Latiu para o cachorro e ele ficou confuso.
Dançou, rodou e caiu sentada rindo.
Tentou pôr o sapato no lugar da luva.
Apontou o meu nariz e apertou: bi-bi!
Está varrendo a casa ao contrário.
Pegou os óculos e virou professora.
Correu pelada de meia só num pé.
Imitou o meu espirro com direito a careta.
Fez um discurso bravo para a cadeira.
Disse "não" e balançou a cabeça dizendo sim.`),
    papo: _linhas(`
Cadê o nariz? E a orelha? Muito bem!
Como faz o gato? Miau!
Conta para mim onde você foi hoje.
Essa é a cor azul. Repete: azu!
Vamos guardar os brinquedos cantando?
Quer me ajudar? Segura isto aqui.
Olha o carro! Bi-bi!
Você falou uma palavra nova! Fala de novo.
Um, dois e... pula!
Vamos procurar a lua lá fora?
Quando fizer dois anos, a festa vai ser grande.
Agora me explica esse desenho de risco.
A galinha faz có. E a vaca?
Pede "por favor" com os olhos e já consegue.
Vem ver a formiguinha trabalhando.
Escolhe: bola ou livro?`),
    crianca: _linhas(`
Ela anda! Vamos brincar de pique?
Cuidado para não cair!
Ela quer fazer tudo igual a mim.
Me dá a mão que eu te ensino.
Ela falou o meu nome!
Vamos montar uma torre bem alta.
Ela desmontou o meu castelo!
Empresto a bola, mas depois devolve.
Vem dançar comigo!
Ela me seguiu a casa toda.
Não pode riscar a parede, viu?
Eu chuto e você busca.
Vamos fazer comidinha de brinquedo?
Ela tomou o meu giz!
Olha como eu pulo. Agora você!
Ela deu um beijo na minha boneca.
A gente vai ser amigo para sempre.
Senta aqui na minha cabaninha.
Ela apontou tudo e eu disse os nomes.
Eu corro devagar para ela alcançar.
Vamos esconder atrás da cortina!
Ela riu tanto que caiu sentada.
Dividi o meu biscoito de brincadeira.
Ela já sabe dizer "dá".
Vou desenhar a nossa casa.
Quem faz a careta mais feia?
Ela calçou o meu tênis!
Vamos dar comida para o ursinho.
Ela bate palma para tudo.
Pega a minha mão para descer o degrau.
Fiz uma coroa de papel para ela.
Ela quer ver o mesmo livro de novo.
Vem, que eu mostro o meu esconderijo.
Ela imitou o meu miado!
Hoje ela é a minha ajudante.
Dá um abraço apertado!`) },
  // ---------- 2 e 3 anos ----------
  { geral: _linhas(`
Agora é "por quê?" o dia inteiro.
Quer fazer tudo sozinha.
Fala pelos cotovelos e eu adoro.
Olha que menina crescida!
Inventou uma música e já tem refrão.
Escolheu a própria roupa. Ficou colorida!
Conta histórias que ninguém sabe de onde vieram.
Pula com os dois pés e comemora.
Lembra de coisas que eu já esqueci.
Tem opinião sobre tudo.
A mochila vai cheia de pedrinhas e folhas.
Já sabe contar até três, depois vai para oito.
Desenhou um sol com perninhas.
Manda na brincadeira com a maior naturalidade.
Corre mais do que eu consigo acompanhar.
Fantasia no meio da semana? Claro que pode.
Reparou no meu cabelo antes de todo mundo.
Arrumou os bichinhos em fila para dar aula.
Diz "eu consigo" e consegue mesmo.
Pergunta coisas que me deixam pensando.`),
    carinho: _linhas(`
Você disse que me ama e eu fiquei sem fala.
Me deu um desenho e eu vou pendurar.
Vem, conta tudo no meu colo, que ainda cabe.
Quando sentir medo, segura a minha mão.
Tenho orgulho de como você está crescendo.
Seu abraço agora tem força de gente grande.
Você cuida dos outros de um jeito tão bonito.
Pode chorar, depois a gente respira junto.
Separei um tempo inteirinho só para você.
Você é importante demais para mim.
Quer cafuné enquanto conta o seu dia?
Gosto de você do jeitinho que é.
Um beijo para levar no bolso.
Se precisar, é só chamar o meu nome.
Dividir com os outros: que coração grande!
Fiquei com saudade das suas perguntas.`),
    riso: _linhas(`
Contou uma piada sem final e riu sozinha.
Passou batom no urso. Ficou um luxo.
"Não fui eu", disse a artista com a mão pintada.
Colocou o meu casaco e virou um fantasma.
Imitou o meu jeito de falar. Estou assim mesmo?
Deu uma bronca na boneca igualzinha às de casa.
Fez sopa de folha e quer que eu prove. Hmm!
Calçou os sapatos trocados e jura que é o certo.
Disse que o cachorro pediu biscoito. Por telefone.
Me mandou para o cantinho. Obedeci!
Fez cosquinha em mim e fugiu gargalhando.
Inventou um bicho que mia e faz muu.
Escondeu-se atrás da cortina com os pés de fora.
Cantou errado com a maior convicção.
Pediu para eu fechar os olhos e sumiu.
Careta em dupla! Um, dois, três e já!`),
    papo: _linhas(`
Qual foi a coisa mais legal de hoje?
Me conta uma história inventada.
Qual é a sua cor preferida desta semana?
Se você fosse um bicho, qual seria?
Por que o céu é azul? Boa pergunta...
Vamos contar quantas janelas tem ali.
Quem é o seu melhor amigo hoje?
O que você quer ser quando crescer? Hoje, pelo menos.
Ensina para mim a sua brincadeira.
Olha aquela nuvem. Parece o quê?
Vamos combinar: primeiro guarda, depois brinca.
Você lembra o que a gente fez da outra vez?
Sabe rimar? Gato, sapato...
Conta o que tem no seu desenho.
Quer plantar um feijão no algodão e ver crescer?
Qual música a gente canta agora?`),
    crianca: _linhas(`
Agora dá para brincar de casinha de verdade.
Eu sou a professora. Não, hoje é você!
Vamos apostar corrida até ali?
Você é a minha melhor amiga!
Quer ver a cambalhota que eu aprendi?
Vamos fazer uma cabana com lençol.
Eu empresto o meu lápis preferido.
Não vale olhar, estou escondendo!
Conta até dez e vem me achar.
Vamos fingir que o tapete é o mar.
Eu sei um segredo. É um esconderijo!
Você quer ser a dragoa ou a princesa?
Vamos pular nas poças com bota?
Fiz uma pulseira para você.
Olha o meu dente mole! Mentira, é brincadeira.
Vamos pintar com o dedo.
A gente briga e depois faz as pazes.
Você sabe pular de um pé só?
Trouxe figurinha repetida para você.
Vamos montar um quebra-cabeça.
Eu canto uma, você canta outra.
Minha boneca é irmã da sua.
Vamos procurar formiga no quintal.
Quer dividir a massinha azul?
Faz uma careta que eu faço outra.
Hoje a brincadeira é de médico.
Vamos fazer um teatro para os adultos.
Você ri engraçado!
Eu ensino a amarrar, mais ou menos.
Vamos soltar bolha de sabão.
Quando eu crescer, quero ser astronauta. E você?
Guardei o melhor brinquedo para a gente.
Quem chegar por último arruma as peças!
Vamos desenhar a nossa turma.
Deita aqui para ver as nuvens.
Amanhã a gente brinca de novo, combinado?`) },
  // ---------- 4 anos em diante ----------
  { geral: _linhas(`
Como você cresceu! Quase não te reconheci.
Já sabe escrever o próprio nome?
Está cada vez mais esperta.
Lembro de você cabendo num braço só.
Agora dá até para conversar sério.
Tem um jeito só seu de ver as coisas.
Faz perguntas de cientista.
Já ajuda a pôr a mesa como ninguém.
Essa memória guarda tudo!
Seus desenhos agora contam histórias inteiras.
Corre, pula e ainda sobra energia.
Está lendo as placas pela rua?
Sabe escolher e sabe explicar por quê.
Cada visita você chega com uma novidade.
Já tem as suas próprias piadas.
Cuida dos menores com paciência.
Aprendeu a esperar a vez. Quase sempre!
Que menina curiosa e gentil!
Está do tamanho da minha cintura, olha!
O tempo voou, e você junto.`),
    carinho: _linhas(`
Você não é mais bebê, mas o abraço continua aqui.
Admiro o seu coração.
Pode me contar qualquer coisa, viu?
Quando for difícil, a gente enfrenta junto.
Tenho orgulho de quem você está virando.
Seu bilhetinho me deixou o dia feliz.
Errar faz parte, e eu continuo do seu lado.
Gosto muito de passar tempo com você.
Você é corajosa até quando dá um friozinho.
Um abraço bem apertado, de gente grande.
Obrigado não basta: você ilumina a casa.|Obrigada não basta: você ilumina a casa.
Guardo os seus desenhos em lugar especial.
Seja sempre gentil assim, inclusive com você.
Estou aqui hoje e nas próximas brincadeiras.
Se bater saudade, manda um recado.
Você tem muita gente que te quer bem.`),
    riso: _linhas(`
Ganhou de mim no jogo e ainda comemorou dançando.
Conta aquela piada de novo, que eu finjo surpresa.
Tentou me enganar com uma aranha de plástico!
Fez uma imitação minha que foi perfeita demais.
Trava-língua: três pratos de trigo! Agora você.
Rimos tanto que ninguém lembra o motivo.
Mágica! Sumiu a minha moeda... está na sua orelha.
Você disse que é adulta e pediu colo.
Perdi na adivinha. Quero revanche!
Fez pose de foto antes de eu pegar o celular.
A sua cosquinha continua no mesmo lugar, né?
Inventou regra nova só quando estava perdendo.
Careta séria: quem rir primeiro perde.
Seu espirro continua o mais alto da sala.
Desenhou o meu retrato. Eu tenho três orelhas?
Vamos rir até a barriga doer.`),
    papo: _linhas(`
O que você aprendeu de novo esta semana?
Qual livro você está gostando?
Me explica as regras desse jogo.
Se pudesse viajar, para onde iria?
Qual é a pergunta do dia?
O que te deixou feliz hoje?
E na escola, quem sentou perto de você?
Vamos olhar as estrelas e dar nome para elas?
Quer aprender uma receita simples comigo?
O que você faria se tivesse um dia inteiro livre?
Conta o seu plano para o fim de semana.
Qual foi a coisa mais difícil que você conseguiu?
Vamos ver o álbum e lembrar de quando você era bebê?
Que música você não cansa de ouvir?
Você prefere montanha ou piscina? Por quê?
Me ensina uma palavra que você aprendeu.`),
    crianca: _linhas(`
Vamos jogar um jogo de tabuleiro?
Agora eu aceito revanche!
Você já sabe andar de bicicleta?
Vamos fazer um clube secreto.
Eu li um livro enorme. Quase enorme.
Quer trocar figurinha?
Vamos inventar uma dança nova.
Aposto que subo essa ladeira primeiro!
Você quer ver a minha coleção de pedras?
Vamos escrever uma carta para o futuro.
Eu sei fazer aviãozinho de papel que voa longe.
Fala baixo, é um plano secreto.
Vamos montar uma barraquinha de limonada de mentira.
Quem faz mais embaixadinhas?
Aprendi um truque de mágica!
Vamos brincar de detetive.
Você me ajuda na lição e eu te ajudo no desenho.
Vamos fazer um filme com o celular de brinquedo.
Eu guardo o seu segredo e você guarda o meu.
Hoje a gente constrói um foguete de caixa.
Vamos pular corda contando alto.
Você lembra da nossa cabana?
Quero ver quem fica mais tempo num pé só.
Vamos desenhar um mapa do tesouro.
Eu escondo a pista e você procura.
Vamos cantar bem alto?
Fiz um cartão para você.
Você é da minha equipe!
Vamos cuidar das plantinhas juntos.
Aprendi a assobiar. Escuta só.
Quem inventa a história mais maluca?
Vamos empilhar almofadas, com cuidado.
Trouxe um jogo que eu ganhei.
Vamos contar carros vermelhos.
Depois do lanche, revanche!
Amizade de verdade empresta o brinquedo preferido.`) }
];
// junta o que é da pessoa com o que é da idade; bichinho fica só com o dele
function falasDaIdade(who) {
  const F = FASE_FALAS[FASE_DE(ageM())], p = PEOPLE[ID_DE[who]] || {}, tipo = (QUEM[who] || [])[2] || 'papo';
  const proprias = FALAS[who] || FALAS.PAPALECO;
  if (PET(who)) return proprias;
  return proprias.concat(p.kid || idadeDoAmigo(who) !== null ? F.crianca : F.geral.concat(F[tipo]));
}
