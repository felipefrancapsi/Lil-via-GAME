'use strict';
// ===== 50 falas por tipo de lugar. Quem já ouviu uma na padaria de uma cidade não ouve a mesma na padaria de outra =====
const FALAS_TIPO = {};
const falasDoTipo = (tipo, texto) => { FALAS_TIPO[tipo] = texto.trim().split('\n'); };
falasDoTipo('padaria', `
P Cheiro de pão saindo do forno. O meu carro estacionou sozinho.
L Pãozinho! Está quente?
M Quentinho. Sopra antes.
L Fuuu. Soprei a manteiga também.
P Vou levar só pão. E um sonho. E uma broa. Só pão.
M Você disse "só pão" há três itens.
L O sonho tem açúcar no nariz.
M O seu nariz é que tem açúcar de sonho.
P Um cafezinho para mim e um pãozinho para a chefe.
L Eu sou a chefe do pão.
P Chefe, qual pão é o mais bonito?
L O que está na minha mão.
M A moça já conhece você. Dá bom-dia para ela.
L Bom dia! Tem migalha?
P Migalha ela faz sozinha, moça. Não precisa.
M Divide o pãozinho com o papai.
L Toma. Esse pedacinho. Não, esse menor.
P Generosa na medida do possível.
L Mamãe, o pão tem casca igual árvore.
M E o miolo é fofinho igual nuvem.
L Então eu como nuvem!
P Pão de queijo à esquerda, biscoito à direita. Estou cercado.
M Escolhe um, Papaleco.
P Escolhi um. De cada.
L A rosquinha tem um buraco. Quem comeu o meio?
P Ninguém sabe. É o maior mistério da padaria.
M Não encosta o dedo no vidro, meu amor.
L Foi o dedo que encostou.
P O dedo agiu por conta própria. Acontece.
L Tchau, pão! Até amanhã!
M O padeiro acordou às três da manhã para fazer esse pão.
L Ele está com sono? Dá um travesseiro de pão.
P Travesseiro de pão: dorme e acorda comendo.
M Leva um pouco para o lanche da tarde.
L O lanche da tarde é agora?
P Agora é o lanche da manhã, parte dois.
L Eu quero aquele que parece um caracol.
M É rosquinha de canela. Cuidado, que gruda.
L Grudou. O caracol gostou de mim.
P Pão na chapa: a melhor invenção depois da filha.
L Manteiga derreteu! Virou chuva amarela.
M Limpa a boquinha. Do outro lado. Na testa também.
P Como foi parar manteiga na testa?
L Andando.
M Conta comigo os pãezinhos do saco: um, dois, três...
L Quatro! Agora três. Eu comi um.
P A conta fecha perfeitamente.
L O saco está quentinho igual bebê.
M Leva no colo, então. Com cuidado.
L Nana, pãozinho.
`);
falasDoTipo('posto', `
P Parada rápida: o carro também almoça.
L O carro está com fome?
P Está. Ele toma gasolina de canudinho.
M Nós ficamos aqui dentro, sentadinhas.
L Que cheiro forte! O almoço do carro é esquisito.
P Por isso ele não divide com ninguém.
L Moço, dá oi pro meu carro!
M O moço deu oi para o carro. Que gentil.
P Água no para-brisa? Por favor. Tem um besouro que viajou com a gente.
L Coitado! Ele queria ver a paisagem.
M Banheiro agora, antes da estrada?
L Não quero. Quero. Quero muito!
P Essa palavra "muito" muda tudo. Corre!
M Lava a mão, sacode, isso.
L Sacudi no papai.
P Refrescou. Obrigado.
L Olha, um caminhão gigante! Ele come quanto?
P Come o dia todo, e ainda repete.
M Dá tchau para o caminhoneiro.
L Ele fez fon-fon pra mim! Pra mim!
P Hoje ela não dorme mais. Ganhou uma buzina.
M Calibrar o pneu também, Papaleco.
L O pneu está com soluço?
P Tssss. Passou o soluço.
L Eu também quero ar.
M Respira fundo. Pronto, está calibrada.
L A rodinha está cansada de rodar?
P Está. Vai descansar cinco minutinhos.
M Quer uma aguinha para a viagem?
L Quero a garrafa que faz cloc.
P Tanque cheio, barriga cheia e bexiga vazia: pode seguir.
M Nessa ordem é bem melhor mesmo.
L Lava o carro! Com espuma! Comigo dentro!
P Com você dentro dá medo só em mim.
M O papai fecha os olhos no lava-rápido, sabia?
P Mentira. Eu pisco devagar.
L Aquela mangueira parece uma cobra.
P É uma cobra que dá gasolina. Não mexe com ela.
M Cinto de novo, mocinha. Clique!
L Clique! Fiz o barulho com a boca também.
P Dois cliques: segurança em dobro.
L Papai, quanto falta?
P Falta pouco. Esse pouco é meio comprido.
M Conta os carros vermelhos enquanto espera.
L Um vermelho. Dois vermelho. Esse é azul, mas eu gostei.
P Conta também. Azul honorário.
L O carro falou obrigado. Fez rum-rum.
M Ele é muito educado. Puxou a família.
L Tchau, posto! Come bem, caminhão!
P Partiu. Quem canta primeiro?
`);
falasDoTipo('roupa', `
M Vou olhar só um vestidinho.
P Eu já sentei na cadeira do marido. Conheço essa frase.
L Esse roda? Eu quero um que roda.
M Roda! Dá uma volta para eu ver.
L Rodei. A loja está rodando também.
P Segura na arara. Não, na arara de roupa.
L Arara? Cadê o passarinho?
M Vamos provar? Entra no provador comigo.
L É uma casinha com cortina!
P Estão aí dentro há quanto tempo?
L Papai, eu moro aqui agora.
M Ficou lindo. Ficou grande. Ano que vem fica perfeito.
P Ano que vem ela prova outro também.
L A manga comeu a minha mão.
M Puxa... achou a mão!
L Oi, mão! Que saudade!
P Essa camisa fica bem em mim?
M Fica bem na vitrine, amor.
L O papai está igual sofá.
P Estampa de sofá. Devolvido com honra.
L Essa moça não mexe. Está dormindo em pé?
M É manequim, filha. Moça de mentira.
L Oi, moça de mentira. Gostei do chapéu.
P Chapéu! Alguém falou em chapéu?
M Ninguém falou. Volta para a cadeira.
L Botão, botão, botão. Essa blusa tem muito botão.
P Sete botões, seis casas. A conta nunca fecha em mim.
M Esse tecido é tão macio. Passa no rosto.
L É igual orelha de coelho.
P Ela sabe como é orelha de coelho. Fico curioso.
L Posso levar a etiqueta?
M A etiqueta é o que ela mais gostou da loja.
P E é o que mais assusta o pai.
L Meia com bichinho! Um bichinho em cada pé!
M Assim eles conversam enquanto você anda.
L O pé esquerdo falou oi.
P Duas sacolas? Eu saí para comprar uma meia.
M A meia está ali. O resto é acompanhamento.
L Esconder no meio das roupas! Cadê eu?
P Sumiu! Só vejo um vestido dando risada.
L Achou nada! Procura mais!
M Cor-de-rosa ou verde?
L Arco-íris.
P Não fabricam, mas a procura é grande.
M Dobra direitinho e devolve, meu amor.
L Dobrei. Virou uma bola.
P Bola bem dobrada. Técnica da família.
L Essa roupa é para dormir ou para festa?
M Para dormir. Mas você faz festa de pijama mesmo.
L Então eu quero!
`);
falasDoTipo('musica', `
P Ninguém me segura: loja de instrumento.
M Ele entra para ver uma corda e sai com ideia de disco.
L Pim! Fui eu!
P Afinadíssimo. De primeira.
M Com um dedinho só, devagar, filha.
L O dedo quer correr.
P Escuta o grave: tuuum. Sentiu na barriga?
L A barriga cantou!
P Esse violão tem um cheirinho de madeira... Cheira aqui.
L Cheira a árvore que canta.
M Que frase bonita. Anota essa, Papaleco.
P Já anotei. Vou pedir autorização para a autora.
L Pode. Custa um picolé.
M O tambor não, que o moço está conversando. Ih, tarde.
L TUM! Ele parou de conversar.
P Entrou na hora certa da música, pelo menos.
L Esse aqui chora?
P Chora bonito. Violino é assim mesmo.
L Não chora, violino. Toma um abraço.
M Abraço leve, que ele é delicado.
P Um dó, um ré, um mi...
L Um fá, um sol, uma lua!
P Depois do sol vem a lua. Faz todo sentido.
M Dança com a mamãe enquanto o papai toca.
L De novo! Mais rápido!
P Mais rápido o meu dedo embola.
L Embola, papai! Embola!
M Chocalho combina com o passinho dela. Olha só.
L Chic, chic, chic. Eu sou uma cobra feliz.
P Microfone ligado? Um, dois, som...
L UM, DOIS, LILÍVIA!
M A rua inteira agora sabe o seu nome.
P Nasceu para o palco.
L Agora canta aquela da estrela.
P Essa eu sei de olho fechado.
L Então fecha.
M Por que você está de olho fechado também, filha?
L Pra ver a música.
P Pronto, emocionei dentro da loja.
M Toma o lencinho. Eu sempre trago.
L Esse piano tem muito dente.
P Dente branco e dente preto. Escova duas vezes ao dia.
L Vou fazer cosquinha nele.
M Que risada aguda ele tem!
P Posso levar esse pandeirinho? É para ela.
M É para ela ou para você?
P É para a família, que é composta também por mim.
L Ninguém vende barulho pequeno?
M Barulho pequeno é o triângulo. Ting.
L Ting. Gostei. Ting. Ting. Ting.
`);
falasDoTipo('lanche', `
P Hoje é dia de lanche. Amanhã é dia de salada.
M Ele diz isso toda semana.
L Batatinha! Eu vi a batatinha!
M Só um pouquinho, e o resto a gente divide.
P Divide com quem? Com o pai, né? Diz que é com o pai.
L A batata está quente. Ela tomou sol.
P O meu lanche tem três andares. Precisa de elevador.
M Precisa é de guardanapo.
L O papai abriu a boca igual jacaré!
P Nhac! Caiu o tomate. O tomate fugiu.
L Eu achei o tomate. Está na sua barba.
M Guardou para mais tarde.
L Quero suco com canudo que dobra.
P Canudo que dobra é item de luxo.
L Glu, glu, brrrrr.
M Não é para soprar, filha.
L O suco riu.
P O pão do lanche parece uma almofada.
L Vou deitar o queijo nela.
M Come um pedacinho do pão primeiro.
L Comi o queijo primeiro. Ele estava na frente.
P Cheirinho de chapa... Eu perdoaria qualquer coisa agora.
M Então perdoa a conta.
L Quero ketchup fazendo desenho.
P Desenhei uma flor. Virou um tomate com perna.
L É uma girafa!
P É uma girafa. Claro que é.
M Mastiga bem, meu amor.
L Estou mastigando até o barulho.
P Sobrou um pedaço do seu?
L Não sobrou. Ele está descansando.
M A pressa do seu pai é só na hora do lanche.
L Moça, o meu papai quer outro!
P Eu não pedi! Mas já que ela falou...
M Uma mesa, três cadeiras e quatro pacotes de guardanapo.
L Fiz um chapéu de guardanapo.
P Combinou com a maionese.
L A cebola faz chorar. Coitadinha.
P Ela é emotiva. Trabalha com isso.
M Água também, hein? Não só suco.
L A água não tem gosto de nada. Gostei.
P Ô vida boa: nós três e um lanche.
L Nós três e a batata.
P Nós quatro, desculpa.
M A batata está ficando cada vez menos conosco.
L Tchau, batatinha. Você foi muito legal.
M Limpa as mãos antes de abraçar alguém.
L Papai, abraço!
P Agora eu também tenho ketchup nas costas.
L Combinou comigo!
`);
falasDoTipo('sorvete', `
L Sorvete! Eu vi primeiro!
M Hoje pode o de fruta. Qual fruta você quer?
L A fruta rosa.
P Morango. A fruta rosa oficial.
M Esse aqui é sem açúcar, só fruta congelada. Perfeito para ela.
L Está gelado na minha língua! Ai! De novo!
P Cérebro congelou! Espera... voltou.
M Você sempre come rápido demais.
L O sorvete está chorando no meu dedo.
M Lambe rapidinho do lado!
L Do lado de cá ou de lá?
P Dos dois! É uma emergência!
L Ufa. Salvei o sorvete.
P Duas bolas: uma para mim e a outra também.
M Cadê a divisão em família?
L Papai, seu sorvete está torto.
P Está inclinado. É arquitetura.
L Caiu! O sorvete deitou no chão!
M Respira, amor. A moça vai ajudar.
P Um minuto de silêncio pela bola de flocos.
L O chão gostou?
M Uma colherzinha de cada vez.
L A colher é pequenininha igual eu.
P Com colher pequena dura mais. Ciência.
L Esse verde é de grama?
M É de limão. Prova a pontinha.
L Aaai! O limão me beliscou!
P A cara dela valeu a viagem.
L Agora o papai! Faz cara de limão!
P Iiih. Pronto. Dá para ver até a minha alma.
M Uva, manga, coco... quantas cores!
L Quero o arco-íris numa casquinha.
P A casquinha é a melhor parte. Quem discorda?
L Crec. Ninguém.
M Tem sorvete no cotovelo. Como?
L Ele escorregou de tobogã.
P Gelado para mim é chocolate. O resto é salada de frutas.
M Salada de frutas gelada, filha: a gente gosta, não é?
L A gente gosta! O papai não sabe!
P Me convenceram. Dá um pedacinho.
L Um pedacinho. Ei! Isso foi pedação!
M O tamanho da boca do seu pai engana.
L Faz fumacinha? Está frio ou quente?
P É fumaça de frio. Dragão de sorvete.
L Buuu! Eu sou dragão!
M Dragãozinho, vem limpar o queixo.
L Bigode rosa! Olha o meu bigode!
P Muito elegante, senhor Morango.
M Dia quente, sorvete e sombra. Não falta nada.
L Falta outro sorvete.
P Nisso ela puxou a mim inteirinha.
`);
falasDoTipo('gelateria', `
M Gelato é mais cremoso. E esse de fruta não leva açúcar.
L Parece massinha de modelar de comer!
P Italiano eu só sei uma palavra: mais.
L Mais!
P Viu? Ela também fala italiano.
M Repara como a moça faz a pazinha deslizar.
L Ela está passando roupa no sorvete.
P Pistache? É verde, mas é simpático.
L O verde é simpático. Oi, verde.
M Quer provar antes de escolher?
L Quero provar todos. Depois eu não escolho.
P Plano perfeito. Estou com ela.
M Uma provinha de cada um, e só.
L A provinha é uma colherzinha de boneca.
P Peguei de avelã. Perdi a pose.
L O papai fechou o olho! Ele dormiu?
M Foi o gelato. Ele fica assim.
P Mamma mia, que delícia!
L Mamma mia é a mamãe?
M Hoje pode ser. Gostei do nome.
L Mamma mia, me dá um pedaço?
P O copinho é mais seguro do que a casquinha.
M Falou quem derrubou três casquinhas.
L Uma, duas, três! Coitadas!
P São histórias antigas. Mudemos de assunto.
M De manga sem açúcar. Olha que amarelo lindo.
L É o sol geladinho.
P Comer o sol num dia quente: só aqui.
L Derreteu um pouquinho. Virou sopa.
M Sopa de manga. Pode tomar com a colher.
L Fiz uma montanha! E um buraco! Um vulcão!
P Vulcão gelado em erupção na minha camisa.
L Desculpa, camisa.
M A camisa do seu pai já está acostumada.
P Essa mancha é de morango ou de ontem?
M De ontem era açaí.
L A sua camisa é um cardápio!
P Adorei. Vou usar como elogio.
M Mesinha na sombra, vem sentar.
L A cadeira é alta. Meu pé está voando.
P Balança o pé. Gelato fica melhor balançando o pé.
L Fica mesmo! O pé prova também.
M Guardanapo, três colheres e muita calma.
L Um pra você, um pra mim, um pra mim.
P Distribuição justa, na opinião dela.
L A barriga está fria. Põe a mão.
M Está friazinha! Vamos esquentar com um abraço.
L O abraço derrete eu?
P Um pouquinho. Por dentro.
L Ciao! Falei certo?
`);
falasDoTipo('galeria', `
M Galeria é perigosa: a gente entra para atravessar e sai com sacola.
P Eu vou andando pelo meio, sem olhar para os lados.
L Papai, tem uma loja ali!
P Não vi. Estou olhando para o meio.
L Aqui dentro tem eco? Ôôô!
M Tem. E agora todo mundo sabe.
L O chão brilha! Estou vendo o meu sapato de cabeça para baixo.
P Tem outra Lilívia aí embaixo, com o sapato igual.
L Oi, Lilívia do chão!
M Anda pertinho de mim, tem muita gente.
L Posso pisar só no quadrado branco?
P Pode. No preto tem jacaré.
L Mamãe, cuidado! O jacaré!
M Obrigada por avisar. Quase!
P Vitrine é televisão sem controle remoto.
L Muda de canal, papai.
P Anda dois passos. Pronto, mudou.
M Que lindo aquele arranjo. Vou só ver o preço.
P Pelo rosto dela, já viu o preço.
L A moça da loja me deu uma balinha de papel.
M É um cartão, meu amor. Não é de comer.
L Ah. Ela me deu um cartão de não comer.
P Tem banquinho. Vou guardar o banquinho para nós.
M Ele guarda o banquinho com muita dedicação.
L O papai virou estátua de banquinho.
P Estátua que segura bolsa. Peça rara.
L Quero ir naquela loja colorida!
M Qual delas? Todas são coloridas.
L Na que tem mais cor de cor.
P Aqui dentro não chove nunca. Já pensou morar aqui?
L Eu moro na loja de brinquedo.
M E quem te faz o jantar?
L Então não moro. Visito.
P Encontrei a saída! E uma cafeteria no caminho.
M Você encontrou foi a cafeteria.
L Um espelho! Cara de susto! Cara de peixe!
P Cara de pai que já vai andando.
M Ajeita o lacinho aproveitando o espelho.
L O meu lacinho disse obrigado.
P Três lojas, duas sacolas, uma filha. Conferido.
M Segura a minha mão na saída.
L A sacola quer segurar a minha mão também.
P Deixa que eu levo. É para isso que eu vim.
L O vento da porta fez vuuush!
M Despenteou tudo. Vem cá.
L Quero passar de novo no vuuush.
P Última vez. Última mesmo. Tá, mais uma.
M Passear sem comprar nada também é gostoso.
P Repete isso, que eu vou gravar.
L Tchau, chão brilhante! Cuida da outra Lilívia!
`);
falasDoTipo('mercado_super', `
M Lista na mão: arroz, feijão, fruta e sabão.
P E o que mais aparecer pelo caminho.
L Eu vou no carrinho! Brum!
P Piloto a bordo. Saindo do corredor um.
L Curva! Curva! Uhuuu!
M Devagar com essa menina, Papaleco.
P Quem pediu curva foi ela.
L Uma maçã, duas maçã, uma bola verde.
M A bola verde é melancia. Dá três tapinhas nela.
L Toc, toc, toc. Ela disse "entra".
P Então está madura. Pode levar.
M Qual banana está melhor?
L A que está rindo.
P Todas estão rindo. Leva o cacho.
L Papai, você pôs biscoito escondido!
P Denunciado pela própria filha.
M Obrigada, minha fiscal.
L Também pus. Mas eu não escondi.
P Corredor dos doces: fechem os olhos e acelerem.
L Abri um olho.
M Eu também. Estamos em perigo.
L O peixe está deitado no gelo. Ele quer cobertor?
P Ele prefere assim, geladinho.
M Ovo vai em cima de tudo, com cuidado.
L Eu seguro o ovo no colo.
P Nunca vi tanta responsabilidade.
M Esqueci alguma coisa. Sempre esqueço alguma coisa.
L Você não esqueceu de mim.
M De você, nunca.
P Lembrei: café. Sem café eu não respondo por mim.
L Cheira bom esse pó! Atchim!
M Saúde! O café fez cosquinha.
L A fila é grande. Vamos contar gente.
P Um senhor, duas moças, um carrinho dormindo.
L O carrinho dorme de olho aberto.
M Põe as coisas na esteira, com calma.
L A comida está andando sozinha!
P Passeio de tomate. Tchau, tomate!
L Bip! Bip! Eu quero fazer bip!
M A moça deixou você passar um. Diz obrigada.
L Obrigada! Bip!
P Ela fez o bip e a máquina também. Cobrou uma vez só.
M Trouxe a sacola de pano? Trouxe!
L Eu levo a leve.
P A leve é o pão. O peso é meu, como sempre.
L Você é forte igual o carrinho.
M Chegamos para comprar cinco coisas. Quantas temos?
P Vinte e três. Mas são vinte e três coisas importantes.
L O biscoito é o mais importante.
P Um dia essa menina faz a compra toda e nós vamos no carrinho.
`);
falasDoTipo('hospital', `
M É só uma visitinha para ver se está tudo bem.
L A doutora é minha amiga?
M É. Ela cuida de criança o dia inteiro.
P Estou calmo. Calmíssimo. Quem é que está calmo? Eu.
L Papai, segura a minha mão. Você está com medo.
P Estou segurando. Obrigado, filha.
L Aqui tem cheiro de limpeza.
M Limpeza também é carinho, sabia?
L O moço está de roupa de céu.
P Azulzinha. Roupa de quem cuida.
M Fala baixinho, tem gente descansando.
L Psiu... eu estou de pantufa de voz.
P Que bonito isso. Pantufa de voz.
L A cadeira tem roda! Ela passeia?
M Passeia e leva quem precisa.
L O coração faz tum-tum. Eu ouvi na orelhinha de ferro.
P Aquilo é o estetoscópio. Fala comigo: es-te-tos...
L Tum-tum-cópio.
M Melhor do que o nome certo.
L Abri a bocona! Aaaa!
P Dá para ver o almoço daí.
M Vacina é rapidinho, e protege um tempão.
L Eu fui corajosa e chorei.
P As duas coisas juntas, filha. É assim que é.
L Ganhei adesivo! De estrelinha!
M Cola no peito, para todo mundo saber.
P E eu, não ganho adesivo? Eu desmaio fácil.
L Toma metade do meu.
M Guarda a caderneta com a gente, amor.
P Está aqui, na pasta, dentro da outra pasta.
L Posso examinar o papai?
P Estou com dor de barriga de tanto rir.
L Toma esse remédio: um beijo.
P Sarei. Atendimento excelente.
M Você respira fundo junto comigo? Puxa... solta.
L Soltei. Saiu o medo.
P Que equipe boa. Dá vontade de agradecer a todo mundo.
L Obrigada, moça de branco! Obrigada, moço da porta!
M Gente que passa a noite acordada para os outros dormirem.
L Eles estão com soninho?
P Devem estar. Vamos torcer por eles também.
M Água, sono e carinho: a receita já está valendo.
L E sopa?
M E sopa. De letrinha.
L Quero a letra da Lilívia.
P A gente procura até achar. Nem que demore três pratos.
M Já acabou. Viu como foi rápido?
L Já? Posso ir de novo no peso?
P Cresceu mais um tiquinho. Está escrito ali.
L Estou enorme!
`);
falasDoTipo('bombeiros', `
L É vermelho! É enorme! É de verdade!
P Essa é a melhor cara que ela faz no ano.
M Pergunta se pode entrar no caminhão.
L Pode? Pode? Ele falou que pode!
P Segura firme no volante, comandante.
L Uóó, uóó! Sai da frente, formiga!
M A formiga já saiu. Muito disciplinada.
L O capacete caiu no meu nariz.
P É tamanho de herói grande. O seu está encomendado.
M Essa escada vai até a Lua, olha.
L Vamos buscar a Lua?
P Hoje não. Ela está trabalhando.
L A mangueira cospe muita água!
P Cuidado para não regar a sua mãe.
M Regou. Já foi. Refrescou.
L A mamãe virou plantinha.
P Agora cresce.
L Eles descem no cano! Eu vi! Zuuum!
M É para chegar depressa quando alguém chama.
L Eu também desço depressa do sofá.
P Para você a gente dá nota dez e um travesseiro.
M Sabe o telefone dos bombeiros?
P Um, nove, três. Só quando é de verdade.
L Um, nove, três. De verdade.
M Isso mesmo. Guarda na cabecinha.
L E se o gato subir na árvore?
P Eles ajudam o gato também. E o dono do gato.
L A bota é maior que a minha perna inteira!
M Cabem duas Lilívias aí dentro.
L Cabe eu e o meu medo.
P Aqui o medo fica guardado na bota. Boa ideia.
M Eles treinam todos os dias, sabia?
L Treinam correr? Eu também treino. Olha!
P Correu até ali e voltou. Está aprovada.
L O caminhão dorme?
M Dorme de olho aberto, pronto para sair.
L Boa noite, caminhão. Se precisar, acorda.
P Obrigado por cuidarem da gente, pessoal.
L O moço bateu continência pra mim!
M Responde, filha. A mãozinha na testa.
L Bati. Doeu um pouquinho.
P Era encostar, não bater. Mas valeu o entusiasmo.
M Tira uma foto na frente da sirene.
L Uóóó! Saí na foto fazendo uóóó.
P Dá para ouvir a foto.
L Quando eu crescer vou ser bombeira e bailarina.
M Apaga o fogo e faz uma reverência.
P Eu pago ingresso.
L Tchau, heróis! Não esquece de almoçar!
M Essa foi a despedida mais mineira que eles já ouviram.
`);
falasDoTipo('delegacia', `
L Moça da polícia, eu me comportei hoje.
P Eu confirmo. Quase tudo.
M Aqui trabalha gente que cuida da cidade.
L Cuida dos carros também?
P Dos carros, das pessoas e dos semáforos teimosos.
L Posso pôr o boné?
M Pediu por favor?
L Por favor, boné.
P Boné até o queixo. Autoridade máxima.
L Parado aí, papai!
P Estou parado! Foi só um pão de queijo!
L Um? Quantos?
P Três. Ela é boa nisso.
M Está preso por gulodice. Pena: lavar a louça.
L O rádio fala: crrr, câmbio!
P Câmbio, aqui é o Papaleco, desligo.
L Câmbio! Tem picolé? Desligo.
M Mensagem urgente e muito bem passada.
L O cachorro é policial?
P É, e dos bons. Cheira tudo e não conta para ninguém.
M Só pode fazer carinho se a moça deixar.
L Ela deixou! Ele lambeu a minha mão!
P Foi uma revista completa.
L A viatura pisca azul e vermelho.
M Bonito, né? É para todo mundo abrir caminho.
L Eu quero piscar também. Pisca, pisca!
P Ela está piscando os dois olhos. Alerta geral.
M Se um dia você se perder, procura quem? Alguém de uniforme.
L E falo o meu nome: Lilívia!
M E o nome da mamãe?
L Mamaleca! E o papai é Papaleco!
P Vão achar que é trote, mas vão achar a gente.
M Faixa de pedestre: parar, olhar e dar a mão.
L Olhar pra cá, pra lá e pra cima.
P Para cima também? Vai que passa um passarinho.
L Moço, você prende o lobo mau?
M Ele disse que o lobo mau já é avô e está aposentado.
L Ah, coitado. Manda um beijo.
P Ela perdoa rápido. Não serve para juíza.
M Obrigada pelo trabalho de vocês.
L Obrigada! Toma um desenho.
P É o carro da polícia ou uma joaninha?
L É uma joaninha da polícia.
M Eles colaram o desenho no mural!
P Olha aí: já tem quadro em exposição.
L Agora eu sou famosa na polícia.
P Essa frase, fora de contexto, fica ótima.
M Vamos andando? Cinto, cadeirinha e sorriso.
L Câmbio, desligo, tchau!
P Até a próxima visita, sempre de visita.
`);
falasDoTipo('suplemento', `
P Entrei para perguntar o preço e já me sinto mais forte.
M Só de entrar? Que eficiência.
L Papai, mostra o muque!
P Olha só. Está vendo? Ali. Mais para cima.
L Achei! É uma bolinha.
M O Tio Petrous pediu para você comprar o quê?
P Não lembro. Ele falava e levantava peso ao mesmo tempo.
L Esse pote é maior que a minha cabeça!
P E a colher fica sempre lá no fundo. Mistério antigo.
M Força boa mesmo vem de feijão, sono e brincadeira.
L Eu tenho muita brincadeira.
P Então é a mais forte da casa.
L Levantei o potinho! Um, dois, ufa!
M Parabéns, atleta. Agora põe no lugar.
L Agora levanto a mamãe.
M Essa eu quero ver.
P Ela abraçou e fez força. Conta como levantamento.
L A moça tem braço de montanha.
P Ela treina bastante. O meu braço é de planície.
M O que é bom para a saúde é não faltar na caminhada.
P Ela falou comigo olhando para você.
L Papai, você correu hoje?
P Corri atrás de você. Dois quilômetros, no mínimo.
M Isso vale treino completo.
L Esse pozinho vira suco?
P Vira suco de gente grande. O seu é de laranja.
L O meu é melhor. Tem gominho.
M Água também é suplemento. Toma um golinho.
L Glup. Fiquei forte no pescoço.
P Agachamento! Desce... Alguém me ajuda a subir?
L Eu puxo! Um, dois, já!
M A equipe de resgate tem um metro de altura.
L Por que o moço faz careta quando levanta peso?
P A careta ajuda. Eu uso para abrir pote de azeitona.
L Eu sei fazer careta! Agora abro tudo.
M Abre a sua garrafinha, então.
L Nhééé... Mamãe, abre?
P Faltou um tiquinho. Está quase.
L Amanhã eu treino com banana.
M Banana é o halter mais gostoso que existe.
P Uma barrinha só. Para a pesquisa.
M Pesquisa de quê?
P De barrinha.
L Ele já comeu a pesquisa.
M Alongar antes de sair: braços para cima!
L Encostei no céu!
P Encostei na lâmpada. Cuidado.
L Um, dois, um, dois! Marchando!
M Saímos mais fortes e mais magros de carteira.
L Tchau, montanha! Tchau, moça!
`);
falasDoTipo('fitness', `
M Roupa de ginástica confortável até para não fazer ginástica.
P Essa é a minha modalidade.
L Estica! Essa calça estica até a porta!
M Não puxa tanto, meu amor, que ela volta.
L Voltou: plaft!
P Testado e aprovado pelo controle de qualidade.
L Quero um tênis que corre sozinho.
P Com você dentro todos correm sozinhos.
M Experimenta e anda um pouquinho.
L Andei, corri, pulei e dancei.
P Passou em todas as provas.
L O tênis acende luzinha! Pisa, pisa, pisa!
M Agora ela só vai andar olhando para o pé.
P Essa faixa na cabeça me deixa veloz?
M Te deixa com cara de tenista dos anos oitenta.
L O papai está com laço!
P É faixa esportiva, mocinha. Tá, é laço.
L Combina com o meu!
M Gostei dessa cor para a caminhada de domingo.
P Domingo é dia de descanso. Está na agenda.
M Mudou a agenda.
L Eu faço ginástica: mão no pé, mão na cabeça, mão no papai.
P Terminou em cosquinha. Trapaça.
M Essa meia não escorrega. Ótima para o piso de casa.
L Eu gosto de escorregar.
P Então leva uma de cada: um pé corre e o outro desliza.
L A bola é gigante! Posso sentar?
M Senta devagar, a mamãe segura.
L Boing, boing, boing! Estou no mar!
P Agora eu! Boing... Cadê o chão?
L O papai caiu de mentira e de verdade.
M Faz parte do treino.
P Alongamento: encosta a mão no joelho. Pronto.
M Era no pé.
P O joelho é vizinho do pé. Estou por perto.
L Garrafinha rosa com canudo! Dá sede bonita!
M Essa você merece. Água todo dia, combinado?
L Combinado. Glu!
P Corda de pular: um, dois... me enrolei.
L Papai virou pacote!
M Embrulhado para presente.
L Posso levar o papai?
P Já sou seu. Sem troca.
M Chapéu para o sol, tênis para o chão e protetor no nariz.
L Nariz branco! Sou uma palhacinha atleta.
P Preparar, apontar... só até o carro, hein?
L Já! Ganhei!
M Ela ganhou antes da largada.
P É uma estratégia. Vou usar na segunda-feira.
L Amanhã tem corrida de novo?
M Com essa pilha? Tem todo dia.
`);
falasDoTipo('cinema', `
L Apagou a luz. Quem apagou?
P É assim mesmo, filha. Começou a mágica.
M Se ficar com medo, é só apertar a minha mão.
L Apertei. É só para testar.
M Funcionou. Estou aqui.
P Pipoca grande. Para dividir. Comigo mesmo.
L Papai, a pipoca acabou e o filme não começou.
P Isso se chama aquecimento.
L A televisão é do tamanho da parede!
M Fala baixinho, que as pessoas estão ouvindo o filme.
L Elas também gostam de mim.
P Gostam, mas pagaram para ver o outro.
L Esse moço da tela está olhando pra mim!
M Dá tchauzinho com a mão pequenininha.
L A cadeira me engoliu!
P Senta mais na frente. Achou a menina.
L Posso sentar no colo? Lá é mais alto.
M Vem, que eu estava esperando você pedir.
P Óculos? Não, esse é o meu de verdade.
L O cheiro do cinema é de manteiga.
M Cheiro de tarde boa.
L Quero água. Quero xixi. Quero pipoca.
P Nessa ordem ou tudo junto?
M Vamos rapidinho, e o papai conta o que aconteceu.
P Aconteceu que eu dormi um pouco. Não sei de nada.
L O papai ronca junto com a música!
M Ele faz a percussão.
L Ele está triste! O bichinho está triste!
M Vai ficar tudo bem no final. Espera só.
L Ficou! Ele achou a mamãe dele!
P Entrou um cisco no meu olho. Nos dois.
L Papai está chorando de filme.
M Ele chora até em comercial de margarina.
P Era um comercial muito bem feito.
L Acabou? E amanhã, o que acontece com eles?
M Aí é você que inventa.
L Eles foram na casa da voinha e comeram bolo.
P Melhor do que o final do diretor.
L As letrinhas estão subindo! Aonde elas vão?
P São os nomes de quem fez o filme.
L Cadê o meu?
P Está ali... passou rápido. Lilívia, nos abraços.
M Acendeu a luz! Procura o laço, o casaco e o sapato.
L Achei pipoca no meu casaco.
P Não come essa! Ela comeu.
M Gostou do filme, filha?
L Gostei da parte do escuro com vocês.
P Pronto. O cisco voltou.
L Amanhã vem de novo?
M Semana que vem, quem sabe.
L Quem sabe é sim!
`);
