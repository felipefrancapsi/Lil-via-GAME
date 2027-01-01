'use strict';
// ===== mais três tipos e as falas que só existem em cada lugar (saem antes das falas do tipo) =====
falasDoTipo('loja', `
M Vamos só dar uma olhadinha.
P Essa frase já me custou uma luminária.
L Tem tanta coisa! Por onde eu começo?
M Começa com os olhos. Depois a gente conversa com as mãos.
L Moça, você mora aqui dentro?
P Ela perguntou porque moraria.
L Isso serve pra quê?
P Não sei, mas de repente eu preciso muito.
M Você precisa é de um limite.
L Achei um limite! É azul!
P Quanto custa? Ah. E o primo mais barato dele?
L A caixinha abre e fecha. Abre e fecha.
M Já sei quem vai brincar com a caixa e não com o presente.
L Embrulha com laço, por favor! Com dois!
P Presente sem laço é só um objeto.
M Ajuda a mamãe: qual é mais bonito?
L Os dois. E aquele. E eu.
P Resposta completa.
M A sacolinha é de papel. Carrega com jeitinho.
L Ela faz creck creck quando eu ando.
P Agora todo mundo sabe que fizemos compra.
L Papai, tem um igual lá em casa!
P Então economizamos. Podemos tomar um café.
L Deixa eu contar o dinheiro: um, dois, verde!
M Troco certinho: uma moeda para o cofrinho.
L O porquinho vai jantar!
P Porquinho bem alimentado, futuro garantido.
M Cuidado com os vidros, filha. Anda igual gatinha.
L Miau... passei.
P Eu passo de lado. Gato grande.
L Tem cheiro de coisa nova.
M Cheiro de coisa nova é mesmo uma delícia.
L Posso ficar no balcão? Pois não, senhor?
P Boa tarde! Quero um quilo de abraço.
L Só tem de dois quilos.
P Então levo. Pode pesar.
M Atendente do mês, sem nenhuma dúvida.
L Qual foi a coisa que você mais gostou?
M Foi ver vocês dois brincando de loja na loja.
P E eu gostei da cadeira da entrada.
L A cadeira não está à venda. Eu perguntei.
M Viemos buscar uma coisinha para a casa.
P E a coisinha achou mais três amigas.
L Elas não queriam ficar sozinhas.
P Não tive coragem de separar a família.
L Obrigada, moça! Vende bastante!
M Ela sempre deseja coisa boa para todo mundo.
P Conferindo: carteira leve, sacola cheia, filha feliz.
L E a luminária?
P Nem uma palavra sobre a luminária.
`);
falasDoTipo('estudo', `
L Quanta gente grande com mochila!
P Estudar não tem idade. A minha mochila é que já cansou.
L A minha tem um lanche e um carrinho.
M Está mais bem equipada do que muita gente.
L O que eles estão aprendendo?
P Uma coisa nova. Quando aprendem, aparece outra.
L Então nunca acaba?
P Nunca. Essa é a parte boa.
L Um, dois, três, cinco, lua!
M Quase, quase! O quatro ficou escondido.
L Ele é tímido.
L Escrevi o meu nome! Ó: uma bolinha e dois riscos.
M É a assinatura mais linda que eu já vi.
P Essa vai para a geladeira, no lugar nobre.
L Psiu! Tem gente pensando.
P Dá para ouvir o pensamento dela: está com fome.
L Por que o livro não tem figura?
M A figura desse aí quem faz é a cabeça da gente.
L A minha fez um elefante de bota.
P Eu compraria esse livro.
M Cada pergunta sua é uma janelinha que abre.
L Por que a janela abre?
P Lá vamos nós. Porque alguém girou a maçaneta.
L Por que alguém girou?
P Porque uma menina perguntou.
L Hoje eu sou a professora. Senta, papai!
P Sim, professora. Posso ir ao banheiro?
L Não. Primeiro você desenha um peixe.
P Desenhei. Ficou parecendo um sapato.
L Está certo. É um peixe-sapato. Nota dez!
M Mestre exigente e de bom coração.
L O giz faz pó de estrela.
M Sacode a mãozinha antes de encostar no vestido.
L Encostei. O vestido aprendeu também.
P Na minha época eu sentava no fundo, perto da janela.
M E hoje senta na frente, perto do lanche.
L Quando eu crescer vou aprender tudo.
P Me conta metade, que eu anoto.
M Aprender é errar com um monte de gente torcendo.
L Eu erro bem?
M Você erra lindamente, e depois acerta.
L A moça usa óculos de saber?
P Os meus são de procurar os óculos.
M Muita gente daqui vai cuidar de outras pessoas um dia.
L Eu cuido do meu urso. Já posso entrar?
P Já está matriculada, com o urso de ouvinte.
L Bateu o sinal! Triiim! Recreio!
P É a única matéria em que eu nunca fiquei de recuperação.
L Tchau, escola de gente grande! Não esquece a lição!
`);
const FALAS_SO_DAQUI = {};
const soDaqui = texto => { let id = null; texto.trim().split('\n').forEach(l => { if (l[0] === '#') { id = l.slice(1).trim(); FALAS_SO_DAQUI[id] = []; } else if (l.trim()) FALAS_SO_DAQUI[id].push(l); }); };
// ALFENAS: a família, os amigos e a cidade
soDaqui(`
#dentista
jessikinha: Oi, família! Gente grande fica aqui, criança entra correndo.
P E quem tem alma de criança?
jessikinha: Espera junto com os outros pais, Papaleco.
L Tia, eu trouxe todos os meus dentes!
jessikinha: Que bom! Esquecer dente em casa dá um trabalho danado.
M Ela escovou três vezes hoje só para vir.
L Uma vez foi no espelho. Não conta.
P Jaleco bonito esse. Cheio de bolinha!
jessikinha: É para ninguém ficar com medo de jaleco branco.
L O meu medo ficou em casa dormindo.
L Tia, por que você usa um lenço laranja?
jessikinha: Para você me achar de longe, igual a um farol.
M Filha, conta para a tia o que você comeu hoje.
L Maçã. E um segredo.
jessikinha: O segredo era de chocolate?
L Como você sabe?
jessikinha: Dente conta tudo para a dentista.
P Então eu não abro a boca por aqui.
L Papai, mostra o seu para ela também!
jessikinha: Papai não pode, que a cadeira é tamanho criança.
M Aqui até a cadeira é colorida. No meu tempo não era assim.
L No seu tempo tinha dente?
P Tinha, filha. Mas era em preto e branco.
jessikinha: Quem cuida do dente de leite recebe o dente novo com festa.
L O leite mora dentro dele?
jessikinha: Só o nome, meu amor. Mas a pergunta foi ótima.
M Escova macia, um tiquinho de pasta e paciência. Certo, Jessikinha?
jessikinha: Certíssimo. A paciência pode ser do tamanho de um bolo.
L Tem bolo?
P Ela só escutou a última palavra.
L Essa árvore da parede dá dente?
jessikinha: Dá sorriso. Precisa regar com água e escovação.
M Não esquece de dizer bom dia para a turminha.
L Bom dia, turminha! Cheguei com a boca!
P Lá vai ela. Nem olhou para trás.
M Olhou sim. Foi para ver se você estava chorando.
jessikinha: Pode deixar, que eu devolvo ela com o sorriso polido.
L Vai brilhar no escuro?
jessikinha: Quase! Só não pode usar de abajur.
L Eu sei abrir a boca do tamanho de um hipopótamo.
jessikinha: Hipopótamo também é bem-vindo, se couber na porta.
P Quem foi que inventou o fio dental?
M Alguém que tinha comido milho.
L Milho mora no meu dente às vezes.
jessikinha: Então hoje a gente faz a mudança dele.
M Eu adoro este lugar. Ela pede para vir!
P Pede para vir ao dentista. Puxou a quem?
L Puxei ao peixinho do aquário.
jessikinha: Primeira visita é só para conhecer, sem pressa nenhuma.
L Posso escolher dois adesivos?
jessikinha: Um para você e um para a testa do papai.
P Eu sabia que ia sobrar para mim.
#teatro_alf
P O teatro da nossa praça! Quantas histórias já passaram por esse palco.
L Elas ainda moram aí dentro?
M Moram atrás da cortina. Saem quando a luz apaga.
L Cortina, pode sair! Sou eu!
P Um dia quem vai subir nesse palco é você.
L Um dia é hoje? Eu já estou de sapato.
#es_alfenense
P O muro verde! Quando eu vejo essa cor, já escuto a torcida.
L Eu só escuto o passarinho.
P Ele também é Alfenense. Repara no assobio.
M Esse portão é maior que a nossa casa.
L Toc toc! Time, você está aí?
P Fundado em 1945. É muita história atrás desse portão.
L Atrás do portão tem é grama, papai.
M Daqui dá para ir a pé até o Bar do Zé Soldado.
P Jogo e depois prosa. A cidade sabia das coisas.
L Verdão! Verdão! Verde grandão!
M Ela inventou o grito da torcida inteira.
P Verde e branco: salada com arroz.
L Agora eu fiquei com fome de estádio.
#consultorio
P Este é o consultório do papai. Aqui as pessoas vêm conversar.
L Conversar o dia inteiro? Eu também sei!
P Você ia precisar aprender a parte de escutar.
L Essa poltrona é de quem?
P De quem chega. A minha é aquela, mais velhinha.
M Tem papel e lápis de cor ali para você.
L Papai, hoje eu vim ser atendida.
P Pois não. O que está sentindo?
L Saudade de sorvete.
P É um caso conhecido. Tem tratamento.
M Fala baixinho no corredor, que pode ter alguém na outra sala.
L Estou falando com a voz de algodão.
P Aqui o que a pessoa conta fica guardado.
L Guardado onde? Naquela gaveta?
P Num lugar mais seguro: no respeito.
M Achei bonito. Vai para a parede.
L Tem lencinho de papel. É pra espirro?
P Às vezes é para o espirro do coração.
L Coitado do coração. Saúde!
P Olha pela janela: dá para ver o movimento da praça.
L Tchau, moço da calçada! O meu pai trabalha aqui!
M Publicidade gratuita, Papaleco.
L Por que tem tanto livro?
P Porque gente é um assunto muito grande.
L Maior que elefante?
P Bem maior. E cada um é de um jeito.
L Eu quero apertar a campainha de novo.
M Uma vez só. Foram quatro? Conta direito.
P Recepcionista nova, muito pontual.
L Pode entrar! O papai está arrumando a gravata.
P Papai nem usa gravata.
L Está arrumando a barba, então.
M Vou regar a plantinha. Ela escuta todo mundo e está linda.
L Ela sabe um monte de segredo.
P E não conta nenhum. Ótima profissional.
L Posso carimbar? Tum! Tum! Tum!
P Essa folha agora está muito oficial.
M Vamos deixar o papai trabalhar um pouquinho.
L Ele vai sentir falta de mim?
P Vou. A cada cinquenta minutos, pontualmente.
L Deixei um desenho na mesa pra você não ficar sozinho.
P É o melhor quadro da sala.
L O que você fala pras pessoas ficarem bem?
P Na maioria das vezes eu pergunto, e espero.
L Eu espero também. Já esperou?
P Já. Foram três segundos muito bem esperados.
M Bom trabalho, amor. O jantar hoje é aquele que você gosta.
P Última consulta, então, e vou voando.
L Voando de moto?
P Devagarinho, de moto.
L Tchau, poltrona! Cuida das pessoas!
#bisavo
bisavo: Chegou a minha menina! Entra, que a porta está só encostada.
L Bisa! Trouxe abraço!
M Cuidado com o crochê, filha, que é trabalho de semanas.
bisavo: Deixa ela pegar. Linha foi feita para a mão da gente.
L Esse novelo é um gatinho redondo?
P Cheiro de café coado. Bisa, a senhora leu o meu pensamento.
bisavo: Li foi a sua cara, menino. Senta.
L Ele é menino?
P Aqui nesta casa eu sou.
M Olha o retrato do Biso, filha. Manda um beijo para ele.
L Um beijo, Biso! Estou de sapato novo!
bisavo: Ele ia achar uma lindeza esse sapato.
#voinha
voinha: Ô minha vida, que saudade! Veio comer ou veio me ver?
L As duas!
P Resposta de quem conhece a cozinha.
M Mãe, não precisava desse tanto de comida.
voinha: É só uma coisinha. Três panelas.
L Voinho, vamos brincar no quintal?
wandinho: Já estou de chinelo, te esperando desde cedo.
P E eu estou esperando desde cedo o feijão.
L Voinha, faz aquele que tem queijo dentro?
voinha: Já está no forno. Avó adivinha.
#bar
P Bar do Zé Soldado. Aqui toda conversa começa no meio.
L O moço está falando sozinho?
M Está falando com o copo. Vem cá pertinho.
P Um torresmo para mim e um suco para a moça.
L A moça sou eu!
L O Magal está dançando parado!
P É o estilo dele. Difícil de copiar.
M Cinco minutinhos, Papaleco. De relógio.
P Relógio de bar anda diferente, todo mundo sabe.
#edilene
edilene: Cadê a bonitinha da titia?
L Estou aqui! Sou eu a bonitinha!
M Que cheiro de coxinha saindo agora!
P Quantas saem por dia? Pergunto por ciência.
L Ela tem formato de gota!
P Gota de felicidade. Duas, por favor.
L O Miguel está mexendo na massa!
M Quem ajuda na cozinha come mais feliz.
#rayssa
L Benício! Eu cheguei aqui do lado!
M É só atravessar o murinho e já é visita.
P A vantagem do vizinho amigo: dá para vir de chinelo.
phelipe: Entra, gente! Estão procurando o dono da bagunça?
L Somos dois donos!
L A Pérola corre muito! Espera eu!
M Ela é um ano mais velha, filha. Mas sempre espera você.
#casapetrous
estela: Ai, que delícia, a minha princesa chegou!
L Tia Estela, olha o meu dente!
petrous: Já fez agachamento hoje, mocinha?
L Fiz! Peguei a minha bola no chão!
P Conta. E conta a minha, que peguei o controle.
L O Pietro apertou o meu dedo!
M Ele já conhece você. Fala baixinho com ele.
#academia
petrous: Chegou a família! Hoje ninguém sai sem suar.
P Já estou suando. Foi a escada.
L Tio Petrous, levanta eu!
petrous: Essa é a minha série preferida: dez Lilívias.
M Conta em voz alta, filha!
L Uma, duas, três Lilívias!
#kadu
carol: Entra, entra! A Dudinha já está na porta faz tempo.
L Dudinha! O seu laço é igual ao meu!
P Pronto. Ninguém mais separa as duas.
kadu: E o café, Papaleco? Passado agora.
P KaDu, você é um homem de palavra e de coador.
#jhow
jhow: Bençabençoe, Migles!
L Bença, padrinho! Bença, madrinha!
marina: Deus te abençoe, meu amor! Deixa eu ver como cresceu.
P Cresceu desde ontem à tarde.
M Madrinha e padrinho são pais com menos louça.
jhow: E com mais doce no armário!
#casaedson
iraides: Chegaram bem na hora do bolo!
P A gente tem um relógio próprio para isso.
L Tia Iraídes, qual flor é essa?
M Com licença, meu amor, cheira sem arrancar.
edson: E aí, família! Essa menina está um mulherão.
L Sou pequena, tio Edson! Mas eu subo na cadeira.
#casaamalia
amalia: Vem cá me dar um cheiro, Lilívia!
L Cheira bom? Passei perfume na boneca também.
matheus: Essa casa estava muito quieta. Obrigado por resolver.
P Silêncio é com a gente mesmo. A gente acaba com ele.
L A Luna quer brincar de correr?
M Com a mão aberta e devagar, primeiro o carinho.
#napoliana
napoliana: Até que enfim! Já ia mandar buscar vocês.
M A gente demora, mas vem com fome.
L Tem prima aqui! Tem duas primas!
P Somando com a nossa, três. A casa que se prepare.
marcio: Pode deixar correr. O quintal aguenta.
#tia_te
tia_te: Olha quem chegou iluminando a minha sala!
L Fui eu e a lâmpada.
fabio: Viram o jogo do São Paulo?
P Conta tudo, tio Fábio. Mas conta com café.
M Deixa os dois. Vem ver as plantas comigo, filha.
L Tia Tê, a sua planta cresceu mais do que eu!
#casa_livia
L Lívia! Abre! É a Lilívia! É quase igual!
P Lívia e Lilívia. Quem chama uma ganha duas.
M Por isso a gente nunca sabe quem respondeu.
L Ela tem uma boneca que dorme de verdade.
M Então vamos falar baixinho perto dela.
#casa_henry
L Henry, trouxe a bola! Ela veio rolando sozinha.
P Desceu a rua na frente da gente. Deu trabalho.
M Vocês dois juntos gastam a tarde inteira.
L A gente não gasta. A gente usa.
#nilson
nilson: Ô de casa nada, entra logo que a casa é sua!
L Tem três primas aqui! Bia, Lara e Milena!
fran: Estavam na janela esperando você.
M Uma arruma o laço, outra pega na mão, outra traz o brinquedo.
P Ela entrou andando e virou rainha em um minuto.
L Hoje eu sou a mais pequena de todas!
M A menorzinha, meu amor.
#thamirez
thamirez: Chegou a dona da vitrine!
L Titia, aquele doce piscou pra mim.
P Para mim também. Foram vários.
M Primeiro olhar, depois escolher um só.
L Um de cada é um só de cada.
P Essa conta está certa e eu assino embaixo.
#nany
nany: Meu amorzinho! Vem cá que a tia amassa!
L Ai! Amassou! De novo!
maciel: Açaí com banana ou banana com açaí?
P Na dúvida, os dois, na mesma tigela.
L A minha boca ficou roxa! Olha a língua!
M Ficou linda. Assustadora e linda.
#lago
P Pescar é esperar conversando baixinho.
M Ou seja, para você é metade fácil.
L Peixinho, vem! Não precisa ter medo, é só oi!
P Desse jeito ele vem e traz a família.
L Mexeu! A cordinha mexeu!
M Foi o vento. Agora foi você. Agora foi ele!
L Devolve ele pra mamãe dele, papai.
P Devolvido. Hoje o jantar é sanduíche.
#clube
M Trouxe o maiô, o chapéu e uma troca seca.
P Eu trouxe a raquete e a desculpa.
L Papai perdeu a bolinha! Está no céu!
P Foi um saque alto. Muito alto.
#piscina
debora: Oi, sereia! Pronta para bater perna?
L Já bati! Bati na parede, sem querer.
debora: Então hoje a gente mira na água.
M Que orgulho ver ela sem medo.
P E de touquinha! Parece uma azeitona feliz.
#musica
grazy: Hoje a aula começa com palma: tá, tá, tum!
L Tá, tá, tum! Tum é mais legal.
P Essa percussão é herança minha.
M E o volume também.
grazy: Ela tem um ritmo danado!
#ingles
luh: Hello, Lilívia! How are you?
L Hello! Eu sou fine e um pouco de fome!
P Ela já está pedindo lanche em dois idiomas.
luh: Cat! Dog! Bird!
L Ket! Dog! Passarinho!
M Dois de três. Vamos comemorar.
#estudio
P Silêncio no estúdio. Gravando em três, dois...
L OI!
P Ficou ótimo. Vai entrar na música.
M Cuidado com os fios, filha, passa por cima.
L Esse fone deixa o mundo pequenininho.
P Aqui dentro uma ideia vira refrão.
L Eu tenho uma ideia: lá, lá, batata.
P Anota aí, pessoal. Refrão novo.
#distrib
edson: Opa, família! Água, gelo ou prosa?
P Um pouco de cada, tio Edson, e a prosa no capricho.
L Quanta garrafinha em fila! É escola de garrafa?
M É. E ninguém conversa na fila, está vendo?
L Um caminhão! Ele vai levar tudo?
P Vai e volta. Igual a mim quando esqueço a carteira.
#decor
iraides: Olha só quem veio escolher festa!
L Quero uma festa de tudo!
M De tudo fica um pouquinho difícil de montar, filha.
iraides: Difícil nada! Balão, flor e um bolo no meio.
P Eu seguro o balão. É o meu talento.
L Solta não, papai! Ai... tchau, balão.
#dede
dede: Bora, turma! A trilha de hoje é das boas.
P Boa para subir ou boa para contar depois?
L Tio Dedê, aquela pedra parece um sofá!
dede: É o sofá da montanha. Senta e escuta o vento.
M Água, boné e passo pequeno.
L O meu passo só tem tamanho pequeno.
#saopedro
M A igreja aqui pertinho de casa. Dá para ouvir o sino da cozinha.
L Ele toca e eu já sei que é domingo.
padre: Sejam bem-vindos! A Lilívia hoje vai me ajudar?
L Vou! Eu seguro o sino!
P Padre, o senhor não sabe o que acabou de prometer.
#saofrancisco
M São Francisco conversava com os passarinhos, sabia?
L Eu também! Eles respondem piu.
P Então essa igreja é a sua cara.
#praca
P A praça da nossa Alfenas. Metade da cidade já namorou nesse banco.
M E a outra metade estava vendo.
L Eu conheço aquele moço! Conheço aquela moça! Conheço o cachorro!
P Dá vinte passos e dez bons-dias. É assim a praça daqui.
#pizzaria
pizzaiolo: A massa vai voar! Olho nela!
L Ela voou e voltou! É pizza-pássaro!
P Meia portuguesa, meia o que essa menina quiser.
L Meia queijo e meia queijo.
M Pedido anotado e muito bem pensado.
#furnas
P Isso tudo é o Lago de Furnas. Chamam de mar de Minas.
L Cadê a onda?
M Ela é mineirinha: vem quietinha, quase nem aparece.
L Achei uma! Ela falou uai!
#zoo
L Aqui tem bicho, árvore e pipoca!
P Três motivos para não ir embora cedo.
M Vamos dar a volta inteira, sem pular nenhum.
#museu
P Aqui mora a memória de Alfenas.
M Tem foto de rua que eu conheço e quase não reconheço.
L Cadê a nossa casa na foto?
P Ali onde tem uma vaca. Anos depois, chegamos nós.
#cultura
P Casa de Cultura: aqui toda parede gosta de aplauso.
L Clap, clap! Gostou, parede?
M Ela agradeceu em silêncio.
#unifenas
P Aqui na Unifenas o campus parece uma cidade.
L Tem pirâmide! Quem mora na pirâmide?
P Um faraó que faz prova na quinta-feira.
M A tia Nany estuda aqui. Vamos mandar boas energias.
L Boa prova, tia Nany! Come um lanche antes!
#campo
P Campo do América: futebol de domingo, sol e poeira boa.
L O goleiro é aquele de barriga?
P É. E pega muito, respeita.
M Aqui a torcida conhece a mãe de todos os jogadores.
L E eu conheço a torcida!
#feira
M Dia de feira livre! A sacola já veio aberta.
L Olha o tomate! Olha a couve! Olha eu!
P Promoção de gritaria, e ela ganhou.
M Essa banca tem o melhor pastel de sábado.
P De sábado e da minha vida.
#parque
L O balanço está me chamando!
P Empurro fraquinho, médio ou foguete?
L Foguete!
M Médio, Papaleco. Médio.
L A areia entrou no sapato pra passear.
#hospital
P Foi aqui que eu conheci a pessoa mais importante da cidade.
L Quem?
P Você. Estava de touquinha.
M E eu olhei para você e esqueci até o meu nome.
#futsal
L A quadra faz piu, piu com o tênis!
P É o som do futsal. Aqui a bola não descansa.
M Nem quem corre atrás dela. Água, Papaleco!
#cemiterio
P Tenho muita gente querida aqui. Vou apresentar você, filha.
L Oi, gente querida.
M Trouxemos flores frescas.
#cemiterio_fr
P Viemos visitar um pedacinho da família de Franca.
M Eles iam adorar ouvir essa vozinha.
L Então eu falo mais um pouquinho: oi!
`);
// POÇOS, PARAGUAÇU, POUSO ALEGRE
soDaqui(`
#nana
nana: Amoooooo... oooorrrrr! Vem cá, minha vida!
L Madrinha Naná! Tio Silas!
silas: Chegaram com frio? Aqui em Poços o friozinho recebe na porta.
M Recebeu e já entrou na minha blusa.
L Aninha! Malu! Cadê vocês?
P Somaram três crianças. Procurem abrigo.
#simone
simone: Entra, minha gente! A Laika já avisou que eram vocês.
L Oi, Laika! Você lembra de mim?
M Pelo rabinho, lembra muito.
maira: Lilívia, vem ver o que a gente arrumou pra você!
maiara: Vem logo, antes que ela conte!
P Duas falando juntas. Eu me sinto em casa.
#relogio
L Um relógio de flor! Que horas são na flor?
P São dez pras margaridas.
M Alguém planta os números todo dia, com muita paciência.
L O ponteiro não machuca a florzinha?
P Não. Ele passa devagar, pedindo licença.
#rio_pc
P Pauzinhos. Agora começa o meu exame de coordenação.
L Peguei! Não peguei! Peguei com a mão!
M Com a mão também vale, filha.
L O arroz está de casaquinho!
P É o sushi. O casaquinho é de alga.
#roca_pc
L Pizza no meio do mato! A vaca também come?
P A vaca fornece o queijo. É sócia.
M Que cheirinho de lenha e noite fria.
L O fogo mora dentro daquela casinha redonda!
P É o forno. Ele janta a lenha e devolve pizza.
#vital_urban
P Aqui no Urban 300 tem gente que desenha casa antes de existir.
L Desenha uma com escorregador!
M Do quarto até a cozinha, aposto.
P Aprovado pela família toda.
#vital_mall
L Essa casinha é de boneca?
M É maquete, filha. A casa grande vem depois.
L Cadê o bonequinho do papai?
P Ali, no sofá pequenininho. Está fiel.
#agnaldo
agnaldo: Ó a minha turma chegando a Paraguaçu!
P Agnaldo, viemos pela loja e ficamos pela prosa.
agnaldo: Prosa aqui é de graça e sem prazo.
L Tio Agnaldo, tem desconto pra criança?
M Ela negocia melhor do que nós dois.
#baraviao
L Papai! Tem um AVIÃO no bar!
P Pousou aí e nunca mais quis ir embora.
M Entendo o avião. O petisco é muito bom.
L Apertem os cintos! Vai decolar a batata!
P Aqui é o comandante: previsão de torresmo.
#pouso
anaalice: Lilívia! Hoje a brincadeira é lá dentro!
L Ana Alice, trouxe o meu brinquedo de viajar!
regiane: Entrem, a mesa está quase pronta.
P "Quase pronta" é a minha frase preferida em Pouso Alegre.
#tur_pouso
M A catedral daqui parece que puxa o olhar lá para cima.
L O meu olho foi e não voltou ainda.
P Pouso Alegre: aqui até a igreja parece que sorri.
#cristo_pa
L Ele está de braço aberto! Quer colo?
P Está dando colo para a cidade inteira.
M Daqui de cima dá para ver Pouso Alegre toda.
L Oi, casinhas! Eu sou o passarinho!
#fonte_pa
L A água está dançando colorida!
M Agora rosa, agora azul... ela troca de roupa toda hora.
P Uma fonte vaidosa. Combina com a sua mãe.
M Como é?
P Com a beleza da sua mãe. Foi isso que eu disse.
#mercadao_pa
P Mercadão de Pouso Alegre. Entrei com uma lista, saí com amigos.
M E com um queijo, um doce e um chapéu.
L O chapéu é pra mim ou pro queijo?
#jo_praca
L Gira, pula, sobe, desce! Cansei de brincar de ginástica.
P Eu cansei de olhar.
M Cinco minutinhos no brinquedo de gente grande, Papaleco.
#jo_pastel
P Pastel de milho: tradição de Pouso Alegre, crocante por fora.
L O milho virou casaquinho!
M Dona Fia, a senhora guarda segredo nessa massa.
P Um para provar, um para confirmar.
#jo_loja
L Um apito! Piiii! Todo mundo para!
M Ninguém compra apito para essa menina, por favor.
P E uma bola? Uma bolinha?
L Uma bola e um apito de mentira!
#pa_teatro
M O teatro de Pouso Alegre está arrumadinho para a gente.
L Arrumaram pra mim? Obrigada!
#pa_museu
P Aqui Pouso Alegre guardou as coisas de quem veio antes.
L Eles esqueceram ou guardaram?
M Guardaram de propósito, para você ver.
#pa_horto
M Uma mata inteira dentro da cidade. Que sorte.
L Escutei um macaco! Ou foi a barriga do papai.
P As duas hipóteses são boas.
#pa_santuario
M Que lugar de paz. Dá vontade de ficar um pouquinho calada.
L Eu fico calada também. Pronto, fiquei.
#pa_joao
P Praça João Pinheiro: sombra boa e banco comprido.
L Cabe a família inteira no banco!
#pc_2
L Um, dois, três brinquedos! Por qual eu começo?
M Pelo que estiver te esperando há mais tempo.
L Escorregador, cheguei! Desculpa a demora!
#pc_13
L Rodinha, rodinha! Eu também quero rodar!
P Patins, skate, patinete... e eu de sapato, graças a Deus.
M Capacete primeiro, campeã.
#jo_manduzao
P Manduzão! Dizem que o apelido é Mandu, igual ao rio daqui.
L Oi, Manduzão! Você é mandão?
P Vermelho e preto na arquibancada toda. Bonito de ver.
#es_ronaldao
P Ronaldão, a casa da Caldense! Esse muro de tijolinho é famoso.
L Quantos tijolinhos tem?
M Não pergunta isso ao seu pai, que ele começa a contar.
P Um, dois, três...
`);
// UBERLÂNDIA, SÃO PAULO
soDaqui(`
#vovosil
vovo_sil: Minha netinha chegou! Abre esse portão, Ivo!
L Vovó Sil! Vovô Ivo! Lessi!
vovo_ivo: A Lessi já estava sentindo o cheiro do carro.
P Viemos de longe e a casa já cheira a almoço.
vovo_sil: Viagem comprida pede prato fundo.
M Que bom estar aqui. Parece que o relógio descansa.
L Lessi, eu trouxe um carinho guardado!
#tur_uber
L Tem lago, tem bicho, tem árvore e tem mais árvore!
P Parque do Sabiá. O sabiá mesmo é aquele ali, cantando.
L Oi, dono do parque!
M Vamos dar a volta no lago devagarinho.
#tubal
P Praça Tubal Vilela: o coração de Uberlândia bate aqui.
L Coloquei a orelha no chão. Ele faz passinho.
M É o passinho de toda essa gente.
#mercado
P Mercado de Uberlândia: petisco, cachaça da boa e queijo.
M Você vai no queijo.
P Eu vou no queijo.
#teatro
M Esse teatro parece uma escultura gigante de concreto.
L É um navio que parou na grama!
P Arquitetos do mundo, anotem: navio na grama.
#fd_praca
L Um coreto! É uma casinha sem parede!
P É onde a banda toca e a cidade escuta.
L Tchan, tchan! A banda sou eu!
#fd_museu
M Um palácio antigo no meio da praça. Que janela linda!
L O rei está em casa?
P Saiu. Deixou o museu tomando conta.
#fd_casa
M Essa casa já viu muita exposição e muito sarau.
L O que é sarau?
P É festa de palavra, com um pouco de violão.
#fd_cafe
P Café com vista para o coreto. Nem preciso de açúcar.
L O meu leitinho também tem vista?
M Tem a mesma, e com bigode de espuma.
#fd_atelie
M Brechó: roupa que já tem história.
L Essa blusa já foi em festa?
P Foi em todas, pela quantidade de brilho.
M Esse chapéu já foi seu em outra vida, Papaleco.
#sm_ufu
P Campus da UFU. Aqui se estuda de veterinária a filosofia.
L Filosofia é a sua! É de perguntar!
P Por quê?
L Porque sim!
#sm_dica
L Posso mexer nesse? E nesse? Aqui pode tudo!
M É museu de ciência: aprender mexendo.
P O meu cabelo está arrepiado? Foi a maquininha?
L Papai virou um coqueiro!
#sm_sebo
P Sebo: livro usado, com dedicatória de desconhecido.
L Alguém deixou uma florzinha dentro desse!
M Então ele já foi muito amado.
#sm_espeto
P Espetinho na calçada, cadeira de plástico e noite boa.
L A cadeira dança quando o papai senta.
M É a cadeira pedindo socorro.
#sm_pamonha
L Ela vem de presente, embrulhada na folha!
P De sal ou de doce? Essa pergunta divide famílias.
M A nossa resolve pedindo as duas.
#ub_espirito
P Foi Lina Bo Bardi quem desenhou essa igreja, toda redonda.
L Redonda igual abraço!
M Feita de tijolo e de muita ajuda de vizinho.
#ub_rosario
M Igreja do Rosário. Aqui a festa do Congado enche a rua de tambor.
L Tum, tum, tum! O chão dança!
#ub_siqui
M Aqui o cerrado inteiro coube num parque.
L Essa árvore é torta. Ela está dançando?
P É do cerrado: cresce torta e forte, com muito estilo.
#es_sabia
P Parque do Sabiá! Esse é dos gigantes do Brasil.
L Cabe todo mundo que eu conheço?
P Cabe, e ainda sobra lugar para o sabiá.
M Olha essas colunas de concreto. Parecem costelas.
L O estádio é uma baleia!
#es_sabiazinho
L É redondo igual uma lata de biscoito!
P E hoje o biscoito é basquete, vôlei e show.
M Sabiazinho: o filhote do Parque do Sabiá.
#pc_6
L Essa árvore é a vovó das árvores!
M Um ipê gigante. Quando floresce, o chão vira tapete.
P Nessa época eu ando de meia, para não pisar na flor.
#pc_10
L Ploc, ploc! A panela está brava!
P Brava nada. Está contente em forma de pipoca.
M Seu pipoqueiro, capricha no cheirinho.
#pc_11
L Um livro morando na casinha de passarinho!
M Pega um, lê e devolve. Ou deixa outro no lugar.
P Vou sentar aqui até o próximo capítulo.
#binho
binho: Chegaram os mineiros! Trouxeram queijo?
P Trouxemos. Não íamos entrar sem a senha.
carla: Entra, Lilívia, a tia tem uma surpresa.
L É grande ou pequena? É comida?
M São Paulo inteira correndo lá fora, e aqui essa calma.
#tur_sp
L A casa está voando! Ela tem pernas vermelhas!
P É o MASP. Foi desenhado para sobrar uma praça embaixo.
M E a gente cabe direitinho na sombra dele.
L Vou passar por baixo do quadro gigante!
#ibira
M O Ibirapuera é o quintal de São Paulo.
L Que quintal grande! Quem varre?
P Boa pergunta. Deve ter uma vassoura de avião.
#mercadao
P Mercadão! Sanduíche de mortadela do tamanho da nossa filha.
L Ele é meu irmão!
M Esses vitrais são lindos. Olha para cima, não só para o lanche.
#lib_torii
L Esse portão vermelho não tem porta!
M É um torii. Quem passa por ele entra num lugar especial.
L Entrei! Saí! Entrei! Sou muito especial.
#lib_jardim
M Um jardim japonês, com ponte, pedra e silêncio.
L O peixe laranja me deu um beijo na água!
P Até o meu passo ficou mais educado.
#lib_lamen
L Macarrão comprido, comprido, comprido! Cadê o fim?
P Shhhlurp! Lá no Japão fazer barulho é elogio.
L SHHHLURP! Estou elogiando muito!
#lib_loja
L Caneta de gatinho! Borracha de sushi! Papel de estrela!
M Agora quem quer morar na loja sou eu.
P Anotem com a caneta do gatinho: a mamãe também.
#lib_feira
L Lanterninha vermelha! Uma, duas, um montão!
P Feira da Liberdade: aqui o almoço é andando.
M Um guioza para cada mão. Prático.
#luz_estacao
M A Estação da Luz parece um castelo que gosta de trem.
L Rainha Lilívia, plataforma três!
P Essa torre do relógio já viu São Paulo inteira chegar.
#luz_pina
M Pinacoteca: parede de tijolo e quadro por todo lado.
L Essa moça do quadro tem o meu cabelo.
P Chegou antes de você, só para guardar o lugar.
#luz_teatro
M Mármore, lustre, escada... Estou me sentindo de vestido longo.
P Está de vestido longo por dentro.
L Eu estou de vestido rodado por fora!
#luz_cantina
P Mamma mia! Macarrão, molho e toalha xadrez.
L O meu prato está de bigode vermelho!
M Nonna Filó faz molho com cara de domingo.
#luz_bazar
P Rua 25 de Março. Segurem a carteira e a criança. A criança primeiro.
L Tem um milhão de brilhinhos!
M Achei o que eu procurava e mais trinta coisas.
#sp_ipiranga
P Aqui pertinho, em 1822, teve um grito muito famoso.
L Aaaaah! Igual esse?
P Mais curto. Foi "Independência ou morte!".
L Independência ou bolo!
#sp_monumento
L Eles estão parados segurando o cavalo?
M É a cena da independência, feita de bronze.
L Cansa ficar parado tanto tempo. Descansa, moço!
#sp_se
M A Catedral da Sé: duas torres que parecem renda.
L Renda de pedra! A bisa sabe fazer?
P Se pedir com jeito, a bisa faz até torre.
#sp_pacaembu
P Um museu só de futebol. Podem me buscar amanhã.
M O museu fecha às cinco, amor.
L Gol! Aqui o gol não acaba nunca!
#es_morumbi
P Morumbi! Tira uma foto nossa com essas letras vermelhas.
L Xis! As letras também saíram sorrindo?
M Tio Fábio ia gostar de ver essa foto.
P Vou mandar doze. Uma para cada ângulo.
L O estádio está com três bandeiras! Tchau, bandeiras!
#pc_4
L Essa estátua está fazendo força pra não rir.
P Ninguém sabe o que é, mas todo mundo tem opinião.
M Eu acho que é um abraço.
#pc_8
L Peixe gordinho! Peixe manchado! Peixe de bigode!
M São carpas. Dizem que trazem sorte.
P Então vou ficar aqui mais um pouco.
#pc_9
L O trenzinho chegou! Ele é do meu tamanho!
P E o meu joelho não é do tamanho dele.
M Última volta. A última de verdade é a próxima.
`);
// FRANCA, VARGINHA, OLÍMPIA
soDaqui(`
#casaro
ro: Chegou a família de Minas! Ju, põe mais água no feijão!
ju: Já pus. Pus desde que o carro saiu de lá.
L Tia Rô! Tio Ju! Cadê o Pedrão?
pedrao: Aqui! Trouxe a bola, Lilívia?
P Estrada boa, abraço melhor ainda.
M Essa casa tem um jeito de segurar a gente até a noite.
#tur_franca
P Foi aqui que a tia Rô e o tio Ju se casaram.
L Tinha bolo?
M Bolo, flor e muita gente chorando bonito.
L Eu estava onde?
P Ainda estava sendo sonhada.
#relogiosol
L Esse relógio não faz tic-tac.
P É de sol. Quem trabalha nele é a sombra.
M Por isso à noite ele tira folga.
L Boa noite, relógio! Ah, não, ainda é dia.
#sapato
P Franca é a terra do sapato. Estou com vergonha do meu.
L Um sapatinho de boneca! Ele cresce?
M Não, quem cresce é o seu pé. Infelizmente.
L Cheira a couro e a cola de arte!
#pedrocao
P Pedrocão! Aqui o basquete é religião.
L Toc, toc, toc! A bola está batendo na porta do chão.
M Franca respira basquete. Escuta a torcida.
L Joga pra mim! Eu sou alta, no colo do papai!
#es_lanchao
P Lanchão, a casa da Francana, a Veterana!
L É casa de lanche?
M É Lanchão de sobrenome, filha. Mas pipoca tem.
P Muro branco, porta amarela e futebol de raiz.
#fr_museu
P Um casarão que já teve muitos moradores e agora tem memória.
L Posso morar na memória?
M Você já mora na nossa.
#fr_parque
M Parque Fernando Costa. Aqui tem exposição e festa grande.
L Hoje a festa é a gente!
#fr_zoo
M Jardim Zoobotânico: planta de um lado, bicho do outro.
L E eu no meio!
#fr_teatro
M Teatro de Franca, hoje com plateia de alta qualidade.
L Sou eu a alta qualidade?
P É você e o seu pacotinho de bolacha.
#fr_estacao
P Estação Mogiana. Por aqui passou café, gente e muita história.
L O café tomava trem?
P Tomava. Hoje sou eu que tomo o café.
#fr_fonte
L A fonte cospe luz!
M Azul, verde, rosa... Conta as cores comigo.
L Azul, verde, rosa e molhado!
#fr_capelinha
M Pequenininha e cheia de gente querida dentro.
L Ela é do meu tamanho de igreja!
#pc_3
L A cesta é lá no céu!
P Sobe no meu ombro. Agora é logo ali.
M Cesta da Lilívia! E do ombro do papai!
#tur_varginha
L Papai! Uma nave! Ela vai descer?
P É a caixa d'água mais famosa do Brasil.
L Oi, ET! Pode descer, tem bolo!
M Falou em bolo, desce até quem não está lá.
#memorial_et
P Dizem que em 1996 apareceu um visitante diferente por aqui.
L Ele estava perdido?
M Talvez só quisesse um cafezinho de Varginha.
L Então era mineiro!
#praca_et
L ET, dá a mão! Foto!
P Ele saiu melhor do que eu na foto.
M Ele não piscou, amor.
#museu_vg
P A história de Varginha vai muito além do ET.
L Mas tem ET?
M Tem café, trem, família... e um pouquinho de mistério.
#shopping
L Escada que anda! Eu só fico parada e vou!
P Finalmente um esporte para mim.
M Segura na minha mão e pula no final.
L Pulei! Shopping também é parque!
#tet_vg
P Sushi em Varginha. Será que o ET também vem?
L Vem! Ele come com três dedos!
M Então ele é melhor no pauzinho do que o seu pai.
#vg_capitolio
M O Capitólio é antigo e lindo. Olha esses detalhes dourados.
L O teto está usando brinco!
#vg_estacao
P A estação de Varginha. O café embarcava aqui para o mundo.
L Tchau, café! Manda foto!
#vg_matriz
M A Matriz do Divino. Que luz bonita entra por ali.
L A luz desceu de escorregador.
#vg_zoo
M Vários bichinhos daqui foram resgatados.
L Agora eles têm casa e têm eu.
P Os dois são ótimos.
#vg_concha
L É uma concha gigante! Cadê o mar?
P O mar é o som. Canta que ela devolve.
L Aaaa! Ela devolveu!
#vg_mercado
P Mercado de Varginha: café torrado agora há pouco.
M Dois quilos? Papaleco!
P Um é para a saudade, quando acabar o primeiro.
#es_melao
P Melão! É o estádio com nome mais gostoso do Brasil.
L Tem pedacinho pra provar?
M Arquibancada verde, vermelha, preta e azul. Que colorido!
L Parece a minha caixa de lápis!
#es_vtc
P O antigo VTC! Hoje é o centro esportivo da cidade.
L Um tobogã azul enrolado! Ele é uma cobra d'água!
M Uma descida por vez e com a mamãe esperando embaixo.
#pc_7
L Tem estrela no chão! Ela caiu?
P Desceu para ver você de perto.
M Pula de uma em uma, astronauta.
#laranjais
L Essa piscina é um banho de gigante! Quem esquentou?
P A Terra mesmo. Ela gosta de receber visita.
M Toboágua, rio que corre, piscina de onda... Olímpia não brinca.
P Brinca, sim. É só o que ela faz.
#ol_hotbeach
L Praia sem mar! Mas tem areia!
M E água morna o ano todo.
P Achei a minha espreguiçadeira. Visitem-me.
#ol_dinos
L Ele é ENORME! Ele é de verdade?
P De verdade ele foi, há milhões de anos. Esse aqui é simpático.
L Oi, dinossauro. Eu sou pequena e não tenho gosto.
M Esse de pescoço comprido só come salada.
L Rrrraaaur! Ele me respondeu!
#ol_cera
L Esse moço não pisca!
M É de cera, filha. Parece gente, mas é vela.
P Vou ficar parado do lado. Vê se alguém percebe.
L Papai, o seu nariz mexeu!
#ol_gelo
L Até a cadeira é de gelo! O bumbum espirrou!
M Casaco fechado, gorro na orelha.
P O copo é de gelo. Bebe rápido ou vira sopa de copo.
#ol_folclore
L O Saci perdeu uma perna?
P Ele nasceu pulando. É mais rápido que nós três.
M Aqui mora o Brasil que conta história no escuro.
L Cuca, hoje eu já dormi. Pode ir!
#ol_praca
M Olímpia é a capital nacional do folclore. Olha as fitas!
L Dança comigo, boi-bumbá!
P Eu faço a parte de trás do boi. Tenho experiência.
#ol_matriz
M São João Batista, padroeiro. E em junho tem festa!
L Festa de fogueira? Eu já estou de vestido!
#ol_sacra
M Cada peça dessas foi feita à mão, com muita fé.
L As mãos dele são fininhas.
#ol_santuario
M Nossa Senhora Aparecida. Trouxe um pedido ou um obrigada?
L Um obrigada. O pedido eu esqueci.
P É a melhor ordem que existe.
#ol_estacao
P A estação virou casa de cultura. Trem que não parte mais.
L Ele ficou porque gostou daqui.
#es_terezabreda
P Tereza Breda, a casa do Olímpia! Olha esse portão azul.
L É o portão do castelo do futebol!
M As duas torres parecem guardando a entrada.
L Licença, torres. Eu tenho ingresso: ó, minha mão.
#pc_5
L O cavalinho branco é meu! Anda, cavalinho!
P Volta número um: tchau! Volta número dois: tchau!
M Ele dá tchau em todas as voltas.

`);
// de que tipos cada lugar também tira falas
const TIPO_DAS_LOJAS = { pad: 'padaria', pos: 'posto', rou: 'roupa', beb: 'roupinha', cal: 'lacinho', mus: 'musica', nut: 'suplemento', fit: 'fitness', ham: 'lanche', sor: 'sorvete', gel: 'gelateria', cin: 'cinema', gal: 'galeria', sup: 'mercado_super', hosp: 'hospital', bomb: 'bombeiros', deleg: 'delegacia' };
const TIPO_DO_LUGAR = {};
Object.entries({
  visita: 'bisavo voinha casaedson casaamalia napoliana tia_te nilson nana simone vovosil binho agnaldo casaro jhow casapetrous',
  amigos: 'rayssa kadu casa_livia casa_henry pouso',
  comida: 'bar edilene pizzaria rio_pc roca_pc baraviao sm_espeto sm_pamonha lib_lamen luz_cantina fd_cafe tet_vg ol_gelo jo_pastel',
  sorvete: 'nany', padaria: 'thamirez', galeria: 'shopping', hospital: 'hospital', fitness: 'academia', musica: 'musica estudio',
  loja: 'distrib decor vital_urban vital_mall fd_atelie lib_loja luz_bazar jo_loja sapato',
  estudo: 'ingles unifenas unifal unifal_vga sm_ufu sm_dica sm_sebo',
  agua: 'lago clube piscina furnas laranjais ol_hotbeach es_vtc',
  parque: 'parque dede pg_horto pg_fazenda tur_uber ibira lib_jardim ub_siqui pa_horto fr_parque cristo_pa',
  bichos: 'zoo fr_zoo vg_zoo ol_dinos',
  igreja: 'saopedro saofrancisco tur_pouso tur_franca sp_se pa_santuario fr_capelinha ol_matriz ol_santuario ub_espirito ub_rosario vg_matriz',
  museu: 'museu museu_vg memorial_et fd_museu fd_casa luz_pina tur_sp sp_ipiranga sp_pacaembu pa_museu fr_museu ol_cera ol_folclore ol_sacra',
  praca: 'praca aviao pg_praca fonte_pa relogio praca_et tur_varginha tubal relogiosol fd_praca lib_torii jo_praca pa_joao fr_fonte ol_praca sp_monumento pc_2 pc_3 pc_4 pc_5 pc_6 pc_7 pc_8 pc_9 pc_10 pc_11 pc_13',
  teatro: 'teatro_alf cultura teatro_pg teatro luz_teatro vg_capitolio vg_concha pa_teatro fr_teatro',
  estacao: 'luz_estacao vg_estacao fr_estacao ol_estacao',
  mercado: 'feira mercadao_pa mercado mercadao lib_feira vg_mercado',
  estadio: 'es_alfenense campo futsal pedrocao jo_manduzao es_ronaldao es_melao es_lanchao es_morumbi es_terezabreda es_sabia es_sabiazinho',
  saudade: 'cemiterio cemiterio_fr'
}).forEach(([tipo, ids]) => ids.split(' ').forEach(id => { TIPO_DO_LUGAR[id] = tipo; }));
const tipoDoLugar = id => TIPO_DO_LUGAR[id] || TIPO_DAS_LOJAS[id.split('_')[0]] || null;
