'use strict';
// ===== 50 falas para cada fase da vida, valem em qualquer lugar (a memória é uma só: não repete de um lugar para o outro) =====
const FALAS_FASE = {};
const falasDaFase = (etapas, texto) => etapas.forEach(e => { FALAS_FASE[e] = [etapas.join(''), texto.trim().split('\n')]; });
falasDaFase([0], `
P Chegamos! A bolsa dela é maior do que a nossa mala de viagem.
M Fralda, paninho, outra fralda... Acho que trouxe a casa inteira.
P Ela abriu um olho, conferiu o lugar e fechou. Aprovado.
M Olha como ela segura o meu dedo. Não solta mais.
P Filha, tudo isso aqui é o mundo. Vou te mostrar devagar.
M Ela está ouvindo tudo. Repara na testinha franzida.
L Ahn... guuu.
P Ela disse "guuu". Eu concordo plenamente.
M Cobre o pezinho, amor. Esse vento é fininho.
P A meia caiu de novo. Essa é a terceira do mês.
M Ninguém sabe para onde vão as meias de bebê.
P Estou andando devagar para não balançar demais.
M Você anda devagar e canta alto. Um compensa o outro.
L Angu!
P Angu? Mineirinha desde o berço.
M Ela gosta do som da sua voz, repara.
P Passa um carro, ela olha. Passa um passarinho, ela olha. Curiosa!
M Tudo é novidade. Até a luz entrando pela janela.
P Ela me deu um sorriso! Foi para mim, não foi?
M Foi para você. O próximo é meu.
P Quem é a menina mais linda daqui? Ganhou por unanimidade.
M Todo mundo quer ver a bebê. Um de cada vez, gente!
P Já ouvi "é a cara do pai" duas vezes hoje.
M E eu ouvi "ainda bem que puxou a mãe". Empate.
L Buuu... pfff.
P Ela aprendeu a fazer bolhinha. Talento natural.
M Babador a postos. Esse já está molhado.
P Um dia ela volta aqui andando e não vai acreditar que veio no colo.
M Ela não vai lembrar, mas nós vamos.
P Por isso a gente tira trinta fotos iguais.
M Essa foto ficou ótima. A dela ficou linda também.
P Será que ela está com sono ou está pensando?
M Está pensando em mamar. Conheço esse biquinho.
P O biquinho subiu. Alerta de choro em três, dois...
M Calma, pequena. A mamãe está aqui.
P Parou de chorar só de ouvir você. Que superpoder.
M Cheirinho de bebê devia ser vendido em frasco.
P Encosta a cabecinha aqui. O meu ombro é seu.
L Zzz...
P Dormiu. Agora ninguém respira.
M Fala baixo, que ela acordou às cinco.
P Às cinco, às três e à uma. Eu anotei.
M Cansados e felizes: esse é o nosso retrato.
P Ela olhou para aquela cor forte e ficou parada. Que lindo.
M Bebê adora ver contraste. Chega um pouquinho mais perto.
P Olha, filha: teto. O teto daqui é muito bom.
M Ela prefere o teto a qualquer brinquedo.
P Espirrou! Foram três espirrinhos seguidos.
M Saúde, saúde e saúde, meu amor.
P Obrigado por vir passear com a gente, filha. Ficou tudo melhor.
`);
falasDaFase([1], `
P Ela quer descer do colo. Ela sempre quer descer do colo.
M Estica o tapetinho antes, que esse chão eu não conheço.
L Ba-ba-ba-ba!
P Ela está contando uma fofoca comprida.
M E no final ela ri da própria história.
P Cuidado com tudo que está numa altura de até cinquenta centímetros.
M Ou seja, com tudo.
L Dá-dá!
P "Dá" ela já sabe. "Toma" ainda não.
M O que foi que você pôs na boca, mocinha? Abre.
P Era só a própria mão. Alarme falso.
M Está babando muito. É dentinho querendo nascer.
P Morde aqui o mordedor, filha. O meu nariz não.
L Pa... pa-pa!
P Você ouviu? Ela falou papa! Grava, grava!
M Ela estava olhando para a mamadeira, amor.
P Não importa. Vou contar do meu jeito.
L Ma-ma-ma!
M Agora sim. Essa foi para mim, e foi perfeita.
P Ela engatinhou até ali e voltou com uma folha de presente.
M A joelheira dela já gastou. É muita quilometragem.
P Filha, a fugitiva mais lenta e mais rápida que eu conheço.
M Pisquei e ela estava do outro lado.
L Ah-tá-tá!
P Explicou tudo. Ficou claríssimo.
M Dá tchauzinho! Isso! Com a mão virada para você mesma.
P Ela bateu palma na hora certa. Foi sorte, mas eu aplaudi.
M Cadê a Lilívia? Achou!
L Hahaha!
P Essa risada devia tocar no rádio.
M Ela sentou sozinha e ficou olhando a plateia.
P Sentou, balançou, balançou... e continuou sentada. Campeã.
M Ela estranhou aquele moço. Calma, a mamãe está aqui.
P É a fase de estranhar. Até o meu chapéu ela estranhou.
M Quer colo de novo? Há dois minutos queria o chão.
P Ela jogou o brinquedo no chão para ver se eu pego.
M Você pegou. Ela vai jogar outra vez.
P Sétima vez. Estou começando a achar que sou o brinquedo.
M Frutinha amassada na bolsa, colherzinha também. Estamos prontos.
P Tem banana na orelha dela. Ela nem comeu banana hoje.
M Foi ontem. A banana é que não saiu.
P Ela se segurou no banco e quase ficou em pé. Quase!
M Devagar, meu amor. Não tem pressa nenhuma.
L Brrrrr!
P Imitou a moto! Vou ter que vender a moto ou comprar outra.
M Nem uma coisa nem outra. Segura a menina.
P Cada lugar novo ela cheira, aperta e tenta morder. Turismo completo.
M Ela guardou uma migalha na mão fechada. O tesouro dela.
L Nanã!
M "Nanã" é não, é banana ou é Naná. Estamos estudando.
`);
falasDaFase([2], `
P Solta a mão dela um segundinho. Olha! Três passos!
M Ela anda como quem acabou de descer do barco.
L Anda!
P Ela anda, a gente corre atrás. Esse é o passeio.
M Caiu sentadinha, olhou em volta e levantou. Nem chorou.
L Mais!
P "Mais" é a palavra que ela mais gosta. Depois de "não".
L Não!
M Você nem ouviu a pergunta, filha.
P Quer ir embora? Quer ficar? Quer picolé?
L Não. Não. É!
M Ela segura o meu dedo e puxa. Hoje quem guia é ela.
P A nossa guia turística tem oitenta centímetros.
L Au-au!
M Era um gato, mas a gente entendeu.
P Filha, aquilo é uma pomba. Também não é au-au.
L Pom-ba!
M Falou direitinho! Fala de novo para o seu pai filmar.
L Não.
P Ela só trabalha sem câmera.
M Sapatinho no pé certo? Confere. Sapatinho no pé? Cadê o outro?
P Achei o sapato. Estava na minha mochila, ao lado de uma bolacha.
L Lacha!
M Ela ouve "bolacha" a cem metros de distância.
P Dança, filha! Dobra o joelhinho, isso!
M A dança dela é só dobrar o joelho e balançar. Já é linda.
L Qué colo.
P Andou dois minutos e pediu colo. Eu também queria.
M Dá um beijo na mamãe? Ganhei um beijo de boca aberta.
P Beijo com baba vale em dobro.
L Papai! Ó!
P Estou vendo, filha. É uma pedrinha. Linda mesmo.
M Agora são quatro pedrinhas no meu bolso.
P Ela deu tchau para a parede. Muito educada.
L Tchau, bó!
M "Bó" é vambora. Ela resolveu que já deu.
P Cadê o nariz? Isso! Cadê a orelha? Esse é o meu olho. Ai.
M Com cuidadinho, filha. O papai precisa desse olho.
L Dodói?
P Um beijinho resolve. Resolveu!
M Ela subiu o degrau sozinha e quis descer de ré. Esperta.
P De ré é mais seguro. Eu também desço assim.
L Eu!
M Ela quer fazer sozinha. Espera, amor, deixa ela tentar.
P Tentou, tentou... conseguiu! Viva!
L Êêê!
M Ela mesma bateu palma para ela. É assim que se faz.
P Uma formiga! Vamos ficar aqui meia hora, eu já sei.
L Miga!
M Boa tarde, dona formiga. A Lilívia quer falar com a senhora.
P Todo passeio com ela demora o dobro e vale o triplo.
`);
falasDaFase([5], `
L Posso ir na frente? Eu sei o caminho.
P Sabe o caminho, sabe o preço e sabe tudo. E eu só dirijo.
M Já vai fazer pergunta difícil antes de entrar?
L Pai, por que o céu é azul só de dia?
P Ótima pergunta. Amanhã eu respondo, depois de pesquisar.
L Você sempre fala isso.
M Leva o casaco. Não me olha com essa cara.
L Mãe, está trinta graus.
M Então leva na mão.
P Vamos apostar corrida até a porta?
L Você vai dizer que o joelho está doendo quando perder.
P O joelho está mesmo doendo. Coincidência.
L Eu contei quantos degraus tem. Quer saber?
P Quero. Mas tem prova depois?
M Você cresceu de novo? Essa calça era comprida na semana passada.
L Fui eu que estiquei ou a calça que encolheu?
P Lembra quando você cabia no meu braço inteiro?
L Você me conta isso toda vez, pai.
P E vou contar quando você tiver quarenta anos.
M Tirei foto sua de costas, andando na frente. Que menina grande.
L Apaga, mãe, meu cabelo está esquisito!
M Está lindo. Não apago nenhuma.
L Posso escolher o que a gente faz primeiro?
P Pode. Mas sem marcar nada com mais de três horas.
L Eu trouxe um caderninho para anotar coisas importantes.
P O que já tem anotado?
L "Papai se perdeu de novo."
M Bem observado, filha.
L Quando eu crescer, acho que vou morar perto daqui. Ou na Lua.
P Na Lua eu só visito aos domingos.
M Agradece quando te oferecerem alguma coisa, hein?
L Eu sempre agradeço. Aprendi com você.
P Ela carregou a minha sacola. Estou emocionado e um pouco velho.
L Pai, não canta alto aqui.
P Vou cantar baixinho. Baixinho para mim.
L Mãe, o papai está me fazendo passar vergonha.
M Calma que ele ainda nem começou.
L Sabia que formiga carrega muito mais peso do que ela tem?
P E eu carregando você no ombro achando que era grande coisa.
L Você ainda consegue? Duvido!
P Sobe. Ai. Consigo. Desce, por favor.
M Vocês dois parecem ter a mesma idade.
L Inventei uma charada: o que é que anda sem pé e conta história?
P Livro! Não? A sua mãe?
L É a saudade. Inventei agora.
M Essa menina é filha do pai, mesmo.
L Posso levar um amigo na próxima vez?
M Pode, se ele gostar de piada ruim.
P Ei! As minhas piadas são clássicas.
L Hoje foi um dia bom e ainda nem acabou.
`);
falasDaFase([6, 7], `
L Cheguei. Antes que perguntem: já comi, estou com casaco e o celular está carregado.
M Eu nem abri a boca!
L Ia abrir, mãe. Eu te conheço.
P Posso te dar um abraço aqui ou tem testemunha demais?
L Pode, pai. Abraço eu nunca recusei.
P Ela me passou na altura ou foi o meu salto que gastou?
M Ela ainda ri igualzinho quando era bebê.
L Vocês lembram a primeira vez que a gente veio aqui?
P Lembro de tudo. Você dormiu o passeio inteiro.
M E eu tirei trinta fotos de você dormindo.
L Eu vi as fotos. São todas iguais.
P Nenhuma é igual. Repara na mãozinha.
L Hoje quem paga sou eu. É sério.
P Vou fingir que insisti três vezes. Obrigado, filha.
M Guarda esse momento: ela pagou.
L Ai, mãe, não conta para todo mundo.
P Andei pensando em comprar outra moto.
L Nem pensar, pai. Agora sou eu que me preocupo.
M Viu como é, Papaleco?
L Coloquei uma música para a viagem. Você vai reclamar e depois vai cantar.
P Não gostei. Qual é o nome mesmo?
L Eu falei.
M Você está comendo direito? Dormindo direito?
L Estou, mãe. E você, está descansando?
M Olha ela me cuidando...
P Precisando conversar, eu estou aqui. Sem dar aula, prometo.
L A sua aula é boa, pai. Às vezes.
L Engraçado: esse lugar era enorme quando eu era pequena.
P O lugar é o mesmo. Você é que não cabe mais no carrinho.
L Ainda cabe no colo, será?
P No colo sempre cabe. A coluna é que decide.
M Ela tem o seu jeito de pensar e o meu jeito de arrumar a bolsa.
L E a pressa de ninguém. Andem, gente!
P Calma, eu estou apreciando a paisagem. E respirando.
L Um dia eu vou trazer alguém pequeno aqui também. Um dia. Calma, pai.
P Eu não falei nada. Só sentei.
M Que orgulho da mulher que você está virando.
L Foi com quem eu aprendi.
P Vocês duas vão me fazer chorar na frente dos outros.
L Pode chorar, pai. Psicólogo também chora.
M Foto os três! Dessa vez ninguém fica de olho fechado.
L O papai fechou.
P Eu estava sentindo o momento.
L Aprendi uma coisa nova hoje. Querem ouvir?
M Sempre. Desde o seu primeiro "guuu".
L Mãe, pai... obrigada por me levarem a tantos lugares.
P Obrigado por ir com a gente, filha.
L Semana que vem tem mais?
M Para você, tem sempre.
L Então está combinado.
`);
