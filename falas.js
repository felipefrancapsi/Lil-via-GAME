'use strict';
// ===== Conversas: pelo menos 15 falas de cada pessoa. Nenhuma se repete até todas aparecerem =====
// Uma fala por linha. Antes da fala pode vir uma condição: "12+|" só a partir de 12 meses,
// "-12|" só antes de 12 meses, "d|" só de dia, "n|" só de noite.
// QUEM: [artigo, nome, do que mais gosta]. SEGREDOS: aparece quando a amizade chega a 3 corações.
const QUEM = {
  'PAPALECO': ['o', 'Papaleco', 'papo'], 'MAMALECA': ['a', 'Mamaleca', 'carinho'], 'BISA': ['a', 'Bisa', 'carinho'],
  'VOINHA EDNA': ['a', 'Voinha', 'carinho'], 'VOINHO WANDINHO': ['o', 'Voinho', 'papo'], 'TIA EDILENE': ['a', 'Tia Edilene', 'papo'],
  'MAGAL': ['o', 'Magal', 'riso'], 'MIGUEL': ['o', 'Miguel', 'riso'], 'RAFA': ['a', 'Rafa', 'carinho'],
  'PADRINHO JHOW': ['o', 'Padrinho Jhow', 'riso'], 'MADRINHA MARINA': ['a', 'Madrinha Marina', 'carinho'], 'PÉROLA': ['a', 'Pérola', 'riso'], 'PEDRINHO': ['o', 'Pedrinho', 'carinho'],
  'TITIA THAMIREZ': ['a', 'Titia Thamirez', 'carinho'], 'TIO BRUNO': ['o', 'Tio Bruno', 'riso'], 'TIA NANY': ['a', 'Tia Nany', 'riso'], 'TIO MACIEL': ['o', 'Tio Maciel', 'riso'],
  'MADRINHA NANÁ': ['a', 'Dinda Naná', 'carinho'], 'TIO SILAS': ['o', 'Tio Silas', 'papo'], 'ANINHA': ['a', 'Aninha', 'carinho'], 'MALU': ['a', 'Malu', 'papo'],
  'TIA TÊ': ['a', 'Tia Tê', 'papo'], 'TIO FÁBIO': ['o', 'Tio Fábio', 'riso'], 'PROFESSORA DÉBORA': ['a', 'Professora Débora', 'riso'], 'PROFESSORA GRAZY': ['a', 'Professora Grazy', 'riso'], 'TEACHER LUH': ['a', 'Teacher Luh', 'papo'],
  'TIO EDSON': ['o', 'Tio Edson', 'riso'], 'EDINHO': ['o', 'Edinho', 'papo'], 'GUILHERME': ['o', 'Guilherme', 'riso'], 'NATHALIA': ['a', 'Nathalia', 'carinho'], 'ANTONELA': ['a', 'Antonela', 'riso'], 'TIA IRAÍDES': ['a', 'Tia Iraídes', 'carinho'], 'ISABELLA': ['a', 'Isabella', 'carinho'],
  'VOVÓ SIL': ['a', 'Vovó Sil', 'carinho'], 'VOVÔ IVO': ['o', 'Vovô Ivo', 'riso'], 'TIA SIMONE': ['a', 'Tia Simone', 'carinho'], 'MAÍRA': ['a', 'Maíra', 'papo'], 'MAIARA': ['a', 'Maiara', 'riso'],
  'TIO BINHO': ['o', 'Tio Binho', 'carinho'], 'TIA CARLA': ['a', 'Tia Carla', 'riso'], 'LELÊ': ['a', 'Lelê', 'papo'], 'LEONE': ['o', 'Leone', 'riso'],
  'TIO KADU': ['o', 'Tio KaDu', 'riso'], 'TIA CAROL': ['a', 'Tia Carol', 'carinho'], 'DUDINHA': ['a', 'Dudinha', 'riso'],
  'TIO PETROUS': ['o', 'Tio Petrous', 'riso'], 'TIA ESTELA': ['a', 'Tia Estela', 'carinho'], 'PIETRO': ['o', 'Pietro', 'riso'],
  'TIA RAYSSA': ['a', 'Tia Rayssa', 'papo'], 'TIO PHELIPE': ['o', 'Tio Phelipe', 'riso'], 'LÍVIA': ['a', 'Lívia', 'carinho'], 'BENÍCIO': ['o', 'Benício', 'riso'], 'HENRY': ['o', 'Henry', 'papo'], 'LESSI': ['a', 'Lessi', 'carinho'], 'LAIKA': ['a', 'Laika', 'riso']
};
const SEGREDOS = {
  'PAPALECO': 'Guarda um segredo? No dia em que você nasceu, eu ensaiei um monte de coisa bonita para dizer. Na hora, só consegui chorar de alegria.',
  'MAMALECA': 'Um segredo nosso: quando a casa fica quieta, eu ainda vou lá só para ver você respirar.',
  'BISA': 'Vou te contar: toda noite, no meu terço, tem uma conta que é só sua.',
  'VOINHA EDNA': 'O segredo do meu bolo? Não está na receita. É mexer a massa pensando em quem vai comer.',
  'VOINHO WANDINHO': 'Aquele peixe de dois quilos... era de um quilo. Mas não conta para ninguém, combinado?',
  'TIA EDILENE': 'Sabe o banquinho do canto? Era o preferido do Biso. Hoje ele é seu.',
  'MAGAL': 'Vou contar: quando eu grito "A chuva!", é para o Biso ouvir lá de cima.',
  'MIGUEL': 'O segredo da coxinha é da Rafa. Eu só finjo que sei!',
  'RAFA': 'Eu guardo sempre uma coxinha pequenininha. É a reserva oficial da Lilívia.',
  'PADRINHO JHOW': 'Quando me chamaram para ser seu padrinho, eu falei sim antes de terminarem a pergunta. Bençabençoe!',
  'MADRINHA MARINA': 'Eu tenho uma caixinha com lembranças suas. Já está quase sem espaço!',
  'PÉROLA': 'Você é a minha melhor amiga. Já contei até para o meu ursinho!',
  'PEDRINHO': 'O Pedrinho cochichou uma coisa que ninguém entendeu, e depois deu o brinquedo preferido dele.',
  'TITIA THAMIREZ': 'Tem um doce que eu inventei pensando em você. Ainda não tem nome. Quer escolher?',
  'TIO BRUNO': 'Provador oficial também tem segredo: eu guardo o último docinho para você.',
  'TIA NANY': 'Tem um copinho roxo que ninguém usa. É o seu, com nome e tudo.',
  'TIO MACIEL': 'Eu treino careta no espelho antes de você chegar. Não conta para a Nany!',
  'MADRINHA NANÁ': 'De todas as chaves que eu já entreguei, a mais importante é a da minha casa: essa é sua.',
  'TIO SILAS': 'Pareço bravo com essa barba, não é? Pois eu derreto quando você chega.',
  'ANINHA': 'Eu guardei um desenho nosso embaixo do travesseiro.',
  'MALU': 'Eu sou a prima mais velha, então prometo: vou cuidar de você sempre.',
  'TIA TÊ': 'Minha varinha só funciona de verdade quando tem criança rindo por perto.',
  'TIO FÁBIO': 'Tenho uma camisa do São Paulo do seu tamanho escondida no armário. Shhh!',
  'PROFESSORA DÉBORA': 'Eu também tinha medo de mergulhar. Passou quando alguém segurou a minha mão.',
  'PROFESSORA GRAZY': 'Fiz uma musiquinha com o seu nome. Ela começa com "Li" e termina num abraço.',
  'TEACHER LUH': 'My secret: a palavra mais bonita em inglês é "family".',
  'TIO EDSON': 'Eu só conto piada ruim porque a risada de vocês é muito boa.',
  'TIA IRAÍDES': 'Já montei muita festa bonita. Mas o que deixa uma festa linda mesmo é gente querida como você.',
  'ISABELLA': 'Quando eu me formar, a primeira paciente da minha clínica vai ser a sua boneca.',
  'EDINHO': 'Eu tenho uma lista de primas favoritas. Você está em primeiro!',
  'GUILHERME': 'Eu nunca perdi uma luta. Só perco a pose quando você sorri para mim. Não conta para ninguém!',
  'NATHALIA': 'Eu sonhei com você correndo na praia, com um montão de primos. Era tão bonito!',
  'ANTONELA': 'Eu durmo abraçada com a boneca que você me emprestou. Shh!',
  'VOVÓ SIL': 'Plantei uma flor no dia em que você nasceu. É aquela que eu rego primeiro.',
  'VOVÔ IVO': 'Eu falo Mengo, mas se você pedir muito... eu visto a outra camisa. Uma vez só!',
  'TIA SIMONE': 'Quando eu e a Sil éramos meninas, trocávamos de lugar e ninguém percebia!',
  'MAÍRA': 'Fiz uma capa pequenininha antes de você nascer. Eu já sabia que ia servir.',
  'MAIARA': 'Todo bicho tem uma pessoa preferida. A Laika já escolheu: é você.',
  'TIO BINHO': 'A foto que fica na tela do meu celular é sua. Troco todo mês, mas é sempre você.',
  'TIA CARLA': 'Li nas estrelas, e nem precisava: você nasceu para ser muito amada.',
  'LELÊ': 'Médica também tem coração mole. O meu bate mais rápido quando você vem.',
  'LEONE': 'Eu ganhei um curativo seu uma vez. Guardei na carteira.',
  'LÍVIA': 'A gente é amiga desde bebezinha. Isso é mais tempo que tudo!',
  'TIO KADU': 'Quando a Dudinha nasceu, eu virei o homem mais bobo da cidade. E acho ótimo!',
  'TIA CAROL': 'Eu guardo um laço de cada fase da Dudinha. Agora tem um seu na caixinha também.',
  'DUDINHA': 'Eu contei para a minha boneca que você é a minha melhor amiga. Ela concordou!',
  'TIO PETROUS': 'Eu levanto muito peso, mas quem me deixa forte de verdade é a minha família.',
  'TIA ESTELA': 'O melhor treino da minha vida é esse aqui: a família inteira junta, rindo no tapete.',
  'PIETRO': 'Eu guardei um lugar para você no meu time. Pode ser a camisa dez!',
  'TIO PHELIPE': 'Eu entendo de carro, mas o meu passeio preferido é a pé: do portão da sua casa até o da nossa.',
  'TIA RAYSSA': 'Quando a sua mãe contou que você vinha, eu chorei de alegria. O Benício já ia ter uma amiga para a vida toda.',
  'BENÍCIO': 'Quando eu fizer um gol de verdade, ele vai ser para você.',
  'HENRY': 'Essa pedrinha é a mais bonita da minha coleção. Agora é sua.',
  'LESSI': 'A Lessi trouxe a bolinha mais velha e mais babada: o maior tesouro dela. É um presente.',
  'LAIKA': 'A Laika encostou a cabeça no colo e fechou os olhos. Quando cachorro faz isso, é amor.'
};
const FALAS_TXT = {
'PAPALECO': `Oi, minha filha! Como está o seu coração hoje?
Sabe o que eu aprendi com você? Que o tempo passa rápido e o abraço passa devagar.
Posso ficar só olhando um pouquinho? Pronto. Já ganhei o dia.
Hoje pensei em você no meio do trabalho e saí sorrindo sozinho.
Quando a gente sente uma coisa grande, respira fundo e conta para alguém. Pode contar para mim.
Você tem o meu nariz e a coragem da sua mãe. Bela mistura!
Estou aprendendo uma música nova no violão. Você vai ser a primeira a ouvir.
Tem dia bom, tem dia difícil, e em todos eles eu sou seu pai.
Qual é a melhor parte do meu dia? Essa aqui, agora.
Vamos fazer um combinado: chorar pode, rir pode, e abraço nunca falta.
Eu vivo cercado de livros, mas a minha história preferida é a sua.
Sabia que bocejo pega? Olha: uaaah! Viu só?
Fiz café e esqueci na pia. A culpa é sua: você me distraiu com essa carinha.
Não precisa ser perfeita, filha. Precisa ser você.
Me ensina uma coisa? Como é que você faz para todo mundo sorrir?
Às vezes eu falo sério, às vezes eu viro bicho da cosquinha. Hoje eu ainda não decidi...
Sua mãe disse que eu estou babando. Estou mesmo.
Escrevi um livro inteiro, filha. Difícil mesmo é explicar o tanto que eu gosto de você.
Peguei o violão e saiu uma música com o seu nome no meio. Sempre sai.
Compor é assim: a gente cantarola no banho até a Mamaleca pedir para parar.
Um dia você vai ler o meu livro. Pode pular as partes difíceis.
Capacete no lugar, moto pronta... mas primeiro o meu beijo.
Um filósofo disse que tudo muda. Olho o seu tamanho e vejo que ele tinha razão.
24+|Na Filosofia eu aprendi a perguntar. Você aprendeu sozinha: é "por quê?" o dia todo.
-6|Mãozinha fechada, soninho e cheirinho de leite: que fase boa, meu Deus.
-12|Fala "papai"! Pa... pai... Tudo bem, eu espero o tempo que precisar.
36+|Me conta uma coisa boa e uma chata do seu dia. As duas interessam.
156+|Você cresceu, mas a porta do meu colo não tem limite de altura.
n|Olha que noite bonita. Amanhã tem mais um pouquinho de nós.`,
'MAMALECA': `Vem cá, meu amor. Deixa eu sentir esse cheirinho.
Senhores jurados, aqui está a prova: ela é a coisa mais linda do mundo!
Eu declaro aberta a sessão de beijos. Sem direito a recurso!
Cada pedacinho seu eu já decorei.
Hoje eu resolvi três coisas difíceis e só pensava em voltar para cá.
Quem manda nessa casa? Eu acho que sou eu, mas você sorri e eu mudo de ideia.
Você sabia que eu falava com você quando ainda morava na minha barriga?
Já separei uma roupinha linda. E uma reserva. E outra reserva.
Está tudo bem? Mãe pergunta mesmo quando já sabe a resposta.
Se alguém disser que beijo demais estraga, eu entro com processo!
Eu amo quando você olha para mim como se eu soubesse tudo.
Um dia de cada vez, uma risada de cada vez. É assim que a gente faz.
Seu pai está cantando de novo. Finge que está afinado, tá?
Tirei uma foto sua ontem. E antes de ontem. E hoje cedo...
Pode bagunçar. Depois a gente arruma, e eu nem ligo.
Você tem um jeitinho de segurar a minha mão que acaba com qualquer cansaço.
O meu lugar preferido é onde vocês dois estão.
-6|Dorme um pouquinho, filha. Eu fico aqui, contando os seus cílios.
-12|Você cresceu desde ontem ou é impressão minha?
36+|Você defendeu tão bem o seu ponto que eu quase chamei de doutora.
156+|Conselho de mãe e de advogada: leia tudo antes de assinar. E me ligue.
n|A casa está quietinha. Vem, que o meu colo está quentinho.`,
'BISA': `Deus te abençoe, minha filha. Que menina mais linda!
Senta aqui pertinho da Bisa. Aqui sempre tem lugar.
Na minha época a gente brincava com panela. Quer saber? Era ótimo!
O Biso ia ficar tão bobo com você... Ele já está, lá de cima.
Eu fiz um cafezinho. Para você, um beijo, que é mais doce.
Essa casa ficou mais bonita desde que você entrou.
Bisneta é presente que a vida dá para quem teve paciência.
Vem cá que eu quero ver essas bochechas de perto.
Já rezei por você hoje. E vou rezar de novo, que não custa nada.
Eu tenho muita história guardada. Vou te contar uma por visita.
Fala mais alto, meu bem, que a Bisa está ouvindo com o coração, mas o ouvido é velhinho.
Olha essa mãozinha na minha: quantos anos cabem aqui, não é?
Quando a família se junta, essa sala fica pequena e eu fico enorme.
Come mais um pouquinho. Na casa da Bisa ninguém sai de barriga vazia.
O segredo da vida longa? Fé, risada e um bom cochilo.
Esse seu sorriso eu já vi antes. É igualzinho ao da família toda.
Se a perna deixasse, eu dançava com você. Mas eu bato palma, serve?
12+|Pula na sala, pode pular! Só não conta para a sua mãe.
n|Já está tarde, filha. Vem rezar com a Bisa antes de dormir.`,
'VOINHA EDNA': `Minha netinha chegou! Agora o bolo já pode ir para o forno.
Sente esse cheirinho? É bolo de vó. Não tem igual.
Estou testando uma receita nova. Você é a chefe das provadoras!
Quem quer um beijo de açúcar? Ganhou dez!
Eu fiz pouquinho. Só três formas e uma panela cheia.
A Cozinha da Edna tem uma regra: aqui se entra com fome e se sai com abraço.
Olha o tamanho do meu avental. Cabe você, eu e mais um saco de farinha!
Neto é filho com cobertura de chocolate.
O Wandinho disse que vai trazer peixe. Eu já deixei o ovo separado, por garantia.
Você quer o quê? Fala que a Voinha faz. Nem precisa falar, eu já estou fazendo.
Tem farinha no meu nariz? Então vem cá, que eu passo um pouco no seu!
Eu guardei a colher de pau pequena só para você.
Quando você ri, até o fermento cresce mais rápido.
Bolo que murcha também é gostoso. Na vida é igual, filha.
Já liguei para a sua mãe hoje. Duas vezes. Queria saber de você.
Essa casa sem você fica com gosto de bolo sem sal.
Vou te contar: a sua mãe também adorava raspar a tigela.
-12|Quando nascer o dentinho, a Voinha faz um bolinho bem fofinho.
24+|Quebra o ovo na beirada, assim... Ih, caiu casca. Tudo bem, dá um croc!
n|De noite a Voinha não faz bolo. Só um pedacinho. Pequeno. Tá, dois.`,
'VOINHO WANDINHO': `Olha quem chegou! A minha parceira de pescaria!
Peixe é igual neto: a gente espera quietinho e, quando vem, é uma alegria.
Meu chapéu perguntou por você a semana inteira.
O tucunaré mandou um recado: disse que está com medo de você.
Eu assobio e o passarinho responde. Hoje ele me corrigiu, acredita?
Bom dia de pescaria é aquele em que a gente volta com história.
A Voinha acha que eu fui pescar para descansar. Fui mesmo!
Senta aqui com o Voinho. Não precisa fazer nada, só ficar junto.
Vou te ensinar a dar nó de pescador. É só enrolar, enrolar... e pedir ajuda.
Quem tem pressa não pega peixe e não vê o pôr do sol.
Eu já fui menino, sabia? Faz só uns poucos dias... contando devagar.
O peixe que eu peguei era deste tamanho! Abre mais o braço. Mais!
Se chover, a gente pesca. Se fizer sol, a gente pesca. Se tiver bolo, a gente come primeiro.
Você tem olho de pescadora: quietinho e esperto.
Guardei uma minhoca de borracha para você. É a mais charmosa da caixa.
Minha vara de pescar tem nome: Paciência. Hoje ela acordou sem nenhuma.
Quando a boia afunda, o coração pula. Quando você chega, também.
36+|Vamos apostar? Quem pegar o primeiro peixe escolhe o lanche.
n|De noite o lago fica cheio de estrela. A gente pesca luz!`,
'TIA EDILENE': `Chegou freguesa importante! Vou até passar um pano no balcão.
O de sempre? Um suquinho e um cheiro no pescoço, saindo!
Esse balcão tem muita história. Agora tem você também.
O seu Biso ficava bem ali, contando causo e fazendo todo mundo rir.
Hoje o movimento está bom, mas quando você chega eu fecho para balanço de carinho.
Quer trabalhar comigo? O salário é coxinha e abraço.
O Magal está ali desde cedo. Acho que ele já veio com o banco colado.
Aqui a gente conhece todo mundo pelo nome e pelo pedido.
Já anotei no caderninho: Lilívia deve três beijos à Tia Edilene.
Copo limpo, coração tranquilo. É o que eu sempre digo.
Essa rua inteira pergunta por você, sabia?
O Zé Soldado ajudava quem precisasse. A gente tenta continuar.
Vou te contar as novidades do bairro. Mas senta, que é bastante coisa!
Freguês bom é aquele que volta. Você já é da casa.
Se ouvir alguém gritar "A chuva!", não precisa correr. É só o Magal.
Olha a foto na parede. Todo mundo ali ia adorar esse seu sorriso.
Tia boa é aquela que tem colo e guardanapo. Eu tenho os dois!
24+|Leva esse guardanapo para a mesa dois? Que funcionária!
n|Já estou quase fechando, mas para você tem sempre a saideira de beijo.`,
'MAGAL': `A chuva! Ih, não... era só você chegando e iluminando tudo.
Eu não caí do banco. O chão é que veio me dar um abraço.
Hoje o céu está limpinho. Por via das dúvidas: a chuva!
Você viu o meu boné? Está na minha cabeça? Então achei!
Eu e esse balcão somos amigos de infância. Ele não fala muito, mas escuta bem.
Fiz um passinho novo. É igual ao velho, só que para o outro lado.
O Biso dizia "A chuva!" e todo mundo ria. A gente continua a tradição.
Pergunta para mim que dia é hoje. Não sei, mas pode perguntar!
Já fui rápido igual foguete. Hoje sou calmo igual sofá.
Quem é a menina mais simpática do bar? Acertou, é você!
A Edilene disse para eu não cantar. Então vou só pensar alto: lá, lá, lá!
Conheço uma piada ótima. O começo eu esqueci e o fim também.
Bate aqui! Opa, errei. Bate de novo que agora vai!
Se eu fosse uma música, eu seria um batuque bem alegre.
Eu vi uma nuvem com a sua cara. Mandei um beijo para ela.
Segura o meu canudinho? É uma missão muito séria.
Sabe o que falta nesse bar? Nada, agora que você chegou.
12+|Fala comigo, bem alto: "A chuva!" Isso! O Biso ia adorar!
n|De noite a chuva dorme. Shhh... A chuva!`,
'MIGUEL': `Fala, Catarrenta! A coxinha está saindo do forno. Quer dizer, da panela!
Bi-bi! Essa é a buzina da moto dizendo oi.
Hoje eu já fiz tanta entrega que a moto está pedindo férias.
Toda coxinha tem um lado certo para começar. Eu começo pelo bico. E você, Catarrenta?
A Rafa faz, eu entrego e você aprova. Equipe perfeita!
Encontrei a sua mãe na rua e buzinei tanto que ela riu.
Se um dia sentir cheirinho de fritura no ar, sou eu chegando com saudade.
O capacete salva, viu? Regra número um de quem anda de moto.
Eu sou rápido na rua, mas aqui com você eu fico sem pressa nenhuma.
Hoje um cliente pediu cem coxinhas. Eu falei: cem? Ele falou: sem catupiry!
Quer ver uma mágica? A coxinha estava aqui... nham! Sumiu.
Você tem cara de quem vai ganhar todas no videogame.
Quando a entrega é para a família, eu levo o dobro.
Já dei até nome para a moto, mas ela só atende por "Brrrum".
Catarrenta, você me deixa comer a última coxinha? Não? Justo.
Essa bagunça na cozinha? Fui eu. Mas vamos dizer que foi o vento.
Hoje aprendi a virar a coxinha no ar. A Rafa ainda não sabe que uma caiu.
120+|Capacete no lugar? Então uma voltinha bem devagar está liberada.
n|De noite a rua fica vazia e a coxinha fica mais gostosa.`,
'RAFA': `Oi, meu amor! Lavei as mãos só para apertar você.
A massa descansa, eu não! Mas com você aqui, eu paro um pouquinho.
O segredo é o recheio... e um tantinho de carinho na ponta dos dedos.
O Miguel disse que ajuda na cozinha. Ele ajuda a comer!
Olha essa coxinha torta. Ficou com cara de passarinho, não ficou?
Essa vai para a bandeja, essa vai para a festa, essa vai para você.
Tem farinha até no meu cabelo. É o meu novo penteado!
Já pensou numa coxinha do seu tamanho? Eu já pensei. Duas vezes.
Você chega e a cozinha fica até mais cheirosa.
Vou fazer uma fornada especial: formato de coração.
Aqui o termômetro da alegria é o barulhinho: croc!
Quando estou cansada, lembro dessa carinha e enrolo mais cem.
Me ajuda a escolher: coxinha redonda ou pontuda?
Tirei uma foto sua que ficou linda. Mandei para a família inteira.
O Miguel canta enquanto frita. A coxinha sai até mais rápido, para fugir dele.
Vem cá, deixa eu arrumar esse cabelinho. Pronto, princesa da coxinha!
Se a vida der massa, faça coxinha. É o meu lema.
24+|Enrola assim, na palma da mão. Olha! Já pode ser minha sócia.
n|Hoje já enrolei tudo. Agora só falta enrolar você no cobertor!`,
'PADRINHO JHOW': `Bençabençoe, Migles! Que saudade dessa afilhada!
Quem é a afilhada mais linda do mundo? Migles, é você!
Bençabençoe! Hoje eu acordei inspirado para fazer careta.
Padrinho tem três funções: abençoar, brincar e dar presente escondido.
A Marina disse para eu não bagunçar. Então, Migles, bagunça baixinho!
Meus óculos embaçaram de emoção. Ou foi o café. Vamos dizer que foi emoção.
Se precisar de qualquer coisa, me chama. Eu chego antes do "alô".
Hoje eu e a Pérola treinamos o abraço triplo. Só faltava você!
Bençabençoe, Migles! Já falei? Falo de novo, que bênção não gasta.
Eu ia contar uma piada, mas você já está rindo da minha cara. Funcionou!
Vem para o time do Padrinho: aqui ninguém fica sem colo.
Ser padrinho é o cargo mais importante que eu já tive.
Olha o tamanho desse braço! Cabe afilhada, cabe filha, cabe todo mundo.
Fiz um passinho de dança. A Marina pediu para eu nunca mais fazer.
Migles, cochicha aqui: o que a gente vai aprontar hoje?
Quando você chega, a casa ganha som de festa.
Eu falo grosso, mas viro manteiga com vocês.
36+|Migles, me ajuda: finge que eu ganhei de você no videogame!
n|Já é hora de dormir? Bençabençoe, Migles, e bons sonhos!`,
'MADRINHA MARINA': `Vem com a Dinda! O colo já estava guardando lugar.
Você é aquele tipo de saudade que aperta gostoso.
O Jhow já fez quantas caretas hoje? Perdi a conta na décima.
Arrumei a casa toda para você bagunçar. Fique à vontade!
A Pérola acordou falando no seu nome.
Tem fruta cortadinha, paninho limpo e abraço quente. Kit da Dinda!
Madrinha é mãe em dose extra. Eu levo muito a sério.
Olha esse olhar... Você está aprontando alguma coisa, não está?
Quando eu te vejo, até esqueço o que ia fazer. O que eu ia fazer?
Separei um laço que é a sua cara.
Essa sala já viu muita risada, mas a sua é a mais gostosa.
Às vezes eu olho para vocês juntas e fico toda boba.
Se quiser conversar, a Dinda escuta. Se quiser silêncio, a Dinda abraça.
Estou aprendendo a tricotar. Isso aqui é um cachecol... ou um tapete.
Prometi estar perto em todas as fases. E estou aqui, viu?
Hoje tem música? Então deixa que a Dinda canta. O Jhow só bate palma!
Conta para mim: quem te fez assim, tão querida?
60+|Você está virando uma moça linda, por dentro e por fora.
n|Luz baixinha, voz baixinha... A Dinda sabe ninar como ninguém.`,
'PÉROLA': `Lili! Vem ver o que eu achei!
Eu guardei um brinquedo para você. O outro também. Pode pegar todos!
A gente é amiga e quase irmã, sabia?
Meu pai fala "Bençabençoe, Migles" até dormindo!
Vamos fingir que o tapete é o mar? Cuidado com o tubarão!
Eu fiz um desenho nosso. Você é a de laço.
Se você cair, eu te ajudo. Se eu cair, você ri e depois me ajuda.
Hoje eu sou a professora e você é a aluna. Depois troca!
Minha boneca está dodói. Você traz o remédio de abraço?
Eu sei pular num pé só! Olha! Opa... quase.
Quer trocar de laço comigo só um pouquinho?
Eu contei até vinte e só pulei o quinze!
Vamos fazer uma festa? Eu convido o urso e você convida o coelho.
Mamãe disse que tem fruta. Vamos dividir a maior?
Quando você vai embora, eu fico na janela dando tchau até o carro sumir.
Eu tenho uma ideia! Não sei qual é, mas é muito boa!
Vamos fazer um clube secreto? A senha é "abacaxi".`,
'PEDRINHO': `Lili! Bola! Vem!
Eu sou grande! Olha: grandão!
Meu carrinho faz vruuum. O seu faz o quê?
A Pérola não me deixou contar, mas tem surpresa!
Eu comi tudo. Até o verdinho!
Quero ir no seu time!
Eu corro mais rápido que o vento. Quase!
Olha o meu dente! Está aqui, olha!
Eu tenho um dinossauro. Ele é bonzinho.
Papai fala "Migles" e eu falo também: Migles!
Você empurra e eu balanço. Depois eu empurro!
Fiz uma torre deste tamanho! Aí eu mesmo derrubei.
Segura a minha mão? É só para atravessar a sala.
Eu sei um segredo, mas esqueci.
Quando eu crescer, vou ser do tamanho do papai e do sofá!
Você conta história para mim? Eu escuto quietinho. Um pouquinho.
Vamos fazer barulho de bicho? Eu sou o leão!`,
'TITIA THAMIREZ': `Chegou o docinho mais doce da confeitaria!
Hoje o brigadeiro ficou tão brilhante que dá para ver a sua carinha nele.
O Bruno já provou cinco. Disse que foi pela ciência.
Encomenda do dia: três bolos, cem doces e um abraço da Lilívia.
Açúcar, afeto e muito granulado: essa é a minha receita de vida.
Se o chantili cair no nariz, tem que lamber. É a lei!
Fiz um bolo cor-de-rosa e pensei: é a cara dela.
Meu avental tem chocolate, morango e... acho que isso é cola colorida.
Cheguei a sonhar com um castelo de beijinho. Você era a rainha!
Enquanto o bolo assa, a gente faz fofoca. Conta tudo para a titia!
A colher de pau também é microfone, vassoura de bruxa e varinha.
Doce feito com pressa sola. Colo feito com pressa também.
Uma cliente perguntou o segredo. Falei: é a minha sobrinha que dá sorte!
Eu amo quando você entra: até a batedeira faz silêncio.
Esse bolo tem três andares. O de cima é onde mora a vaquinha de açúcar.
Vem cá, deixa a titia limpar essa bochecha. Era beijo, não era doce!
Quer saber a sobremesa de hoje? É você, com cobertura de cafuné.
24+|Hoje você decora! Pode errar, que erro com granulado vira arte.
n|À noite a confeitaria fica quietinha. Só o relógio e o cheirinho de baunilha.`,
'TIO BRUNO': `Fala, minha parceira! Trouxe a barriga para eu testar a cosquinha?
Provador oficial se apresentando! Tem alguma coisa para provar?
Eu ia começar a dieta hoje, mas a Thamirez fez bolo.
Esse sofá tem a minha forma. Se eu mudar de lugar, ele estranha!
Levantar você é o meu treino da semana. Valeu por três academias!
Quem é o tio mais forte daqui? Olha em volta... só tem eu. Ganhei!
Hoje experimentei um brigadeiro novo. Ainda estou emocionado.
Aviãozinho ou cavalinho? Pode ser os dois, mas depois eu preciso sentar.
Eu canto bem, mas só quando ninguém está ouvindo.
Bate aqui! Ai! Que força é essa, menina?
Guardei a colher da massa. Metade minha, metade sua, segredo nosso.
Sabe qual é a parte mais importante do bolo? A segunda fatia.
Abraço de tio grandão é igual cobertor: cabe todo mundo.
Joguei bola ontem. Hoje eu sinto músculos que nem conhecia.
Você ri de mim ou comigo? De qualquer jeito, está ótimo!
A Thamirez perguntou quem comeu o docinho. Eu olhei para o teto.
Vim para a sala descansar, mas acho que hoje é dia de bagunça!
36+|Me ensina esse passinho? Devagar, que o tio tem dois pés esquerdos.
n|Já é noite? Então está na hora do lanchinho da noite!`,
'TIA NANY': `Chegou a dona do açaí! Pode entrar que a casa é sua.
Estudo Direito na Unifenas e faço açaí: prova de manhã, granola à tarde.
Li tanta lei hoje que quase servi o açaí com artigo e parágrafo.
Quando eu me formar, meu primeiro contrato é: um beijo por tigela.
A Mamaleca é advogada e me ajuda a estudar. Eu pago em açaí.
Minha língua está roxa? A sua vai ficar também!
O segredo do açaí é bater bastante e provar mais ainda.
O Maciel foi buscar banana e voltou com piada.
Você sabia que açaí gelado dá um sustinho na testa? Brrr!
Tenho granola, tenho fruta e tenho uma saudade enorme de você.
Hoje a freezer está animada: fez "trrr" a manhã inteira.
Quem quer dançar comigo atrás do balcão? O açaí espera!
Fiz uma carinha de fruta: olho de uva, boca de morango. Parece o Maciel!
Tia Nany tem um estoque infinito de beijinho estalado.
Se cair açaí na roupa, a gente fala que é estampa.
Já pensei no sabor novo: açaí com risada de Lilívia.
Tem cliente que vem pelo açaí. Eu fico aqui esperando é você!
Colher na mão, sorriso no rosto. Está contratada!
Fruta boa tem cheiro bom. Cheira essa! Hummm!
Eu e a Thamirez disputamos quem mima mais você. Estou ganhando!
Hoje é dia de copo cheio e coração também.
24+|Escolhe três frutas e eu invento um nome para o seu açaí!
n|De noite eu fecho a loja, mas a cozinha do colo fica aberta.`,
'TIO MACIEL': `Olha a fruta fresquinha! Ah, é você. Melhor ainda!
Hoje a melancia me contou uma piada. Foi refrescante!
Eu corto banana na velocidade da luz. Da luz fraquinha, mas corto.
Os meus óculos escuros são para eu não ofuscar com o seu sorriso.
Quer ver uma careta nova? Essa eu inventei no banho!
Já apostei corrida com um caracol. Foi empate.
A Nany bate o açaí e eu bato papo. Cada um com o seu talento.
Que fruta você seria? Eu seria um abacaxi: coroa eu já tenho!
Toca aqui! De novo! Agora em câmera leeeenta...
Levei um susto com um kiwi hoje. Era um kiwi muito peludo.
Quem tem as bochechas de pêssego? Quem? Quem?
Se rir, ganha uva. Riu! Vou ter que comprar mais uva...
Hoje eu carreguei tanta caixa que já posso ser super-herói.
A Nany falou para eu ficar sério. Consegui por quatro segundos!
Meu cavalinho está abastecido e pronto para decolar!
Conheço um truque: a uva some aqui e aparece... na minha barriga.
Com você aqui, até limão fica doce.
36+|Adivinha: é amarela, comprida e escorrega. Banana? Não, era eu de meia!
n|Fruta de noite dorme na geladeira. Boa noite, morangos!`,
'MADRINHA NANÁ': `Minha afilhada em Poços! A cidade já ficou mais bonita.
Hoje mostrei uma casa linda, mas ela não tinha você na sala.
A sua Dinda estava contando os dias. E as horas!
O Silas arrumou a mesa e eu desarrumei. Ficou mais a nossa cara.
Quer ver a serra da janela? Ela sempre dá bom-dia para mim.
Casa boa não é a maior. É a que tem gente que a gente ama dentro.
Eu entendo de imóvel, mas o meu melhor endereço é o seu abraço.
Fiz chá. O seu é de mentirinha, com três colheres de imaginação.
As meninas deixaram um recado: "beijo na Lili!". Está entregue.
O Silas é tão alto que troca lâmpada sem escada. Eu uso ele direto!
Aqui em Poços faz friozinho. Desculpa perfeita para abraço demorado.
Se você fosse uma casa, seria aquela cheia de luz.
A Dinda viaja, trabalha, corre... e para tudo quando você chega.
Eu trouxe um presentinho. Na verdade, trouxe o pacote inteiro de beijos.
Seu quartinho aqui está sempre pronto. Com vista para a minha saudade!
Quem ensinou você a ser tão querida? Vou dizer que fui eu.
Vamos fazer pose para a foto? A Dinda conta: um, dois... já tirei!
48+|Me conta tudo! Dinda serve para isso: escutar e guardar segredo.
n|Olha as luzes de Poços lá embaixo. Parece presépio, não parece?`,
'TIO SILAS': `Olha quem veio de Alfenas! Precisamos de um tapete vermelho.
No marketing a gente chama isso de carisma. Você tem de sobra!
Eu bato a cabeça no lustre toda semana. Ele já até pede desculpa.
Do meu ombro dá para ver o futuro. E a poeira em cima da geladeira.
Pensei num slogan: "Lilívia, a alegria que você merece".
A Naná pediu para eu pegar uma coisa no alto. É a minha especialidade.
Essa barba tem personalidade própria. Hoje ela acordou rebelde.
Reunião importante hoje: pauta única, brincar com a sobrinha.
Se sorriso fosse campanha, o seu ganhava todos os prêmios.
Eu falo grosso, mas tenho medo de barata. Segredo profissional!
Quer uma dica? Sempre prove a sobremesa antes de aprovar o cardápio.
As meninas dizem que eu sou o melhor cavalo da casa. Aceitei o cargo.
Já viu alguém deste tamanho brincar de casinha? Pois então.
Fiz as contas: duas partes de bagunça para uma de soneca. Aprovado?
Todo gigante precisa de alguém pequeno para cuidar dele.
Hoje eu cozinhei. A Naná elogiou a coragem.
Sapato tamanho grande serve de barquinho, sabia?
72+|O que você acha dessa ideia? Quero a sua opinião de verdade.
n|Vou contar uma história de gigante. É autobiográfica.`,
'ANINHA': `Lili, você veio! Eu fiquei esperando no portão!
Vamos brincar de salão? Eu tenho mil presilhas!
Eu fiz um desenho e guardei a cor-de-rosa para você.
A Malu manda, mas hoje eu que escolho a brincadeira!
Olha o meu vestido rodando! Agora roda o seu!
A Dinda Naná deixou a gente comer biscoito no tapete.
Você quer ser princesa, médica ou dinossauro? Eu sou os três!
Eu sei cantar a música inteira. Só não sei o meio.
Vamos fazer uma cabana com o lençol? Cabe a gente e o urso.
Prima é amiga que já vem junto com a família.
Se você ficar triste, eu te dou o meu coelhinho. Emprestado!
O Tio Silas é tão alto que eu escalo ele!
Eu guardei metade da minha bala. A metade maior ficou... na minha boca.
Vamos correr no corredor? Shhh, sem a Malu ver!
Eu vi uma borboleta igual ao seu laço!
Quando você for embora, leva um pedacinho de mim. Pode ser o desenho.
Vamos combinar roupa igual na próxima vez?`,
'MALU': `Oi, Lili! Eu sou a mais velha, então eu cuido das duas.
Quer aprender uma brincadeira nova? Eu inventei as regras. E mudo quando perco.
Eu já sei amarrar o tênis! Quer que eu amarre o seu? E o do urso?
Hoje eu sou a diretora do teatro. Você é a estrela!
A Aninha escondeu a boneca e esqueceu onde. Ajuda a procurar?
Li um livro inteirinho. Tinha dez páginas, mas eram grandes!
Vou te contar uma história de medo. Mentira, é de gatinho.
Fiz uma lista: brincar, lanchar, brincar de novo.
Você sabia que o Tio Silas ronca igual trator?
Pode usar a minha canetinha roxa. Só você, porque você tampa direitinho.
Quem chegar por último é a mulher do... é um sapo de tênis!
Eu dou a mão para você e você dá a mão para a Aninha. Trenzinho!
Minha boneca vai fazer aniversário de novo. É a quinta vez no mês.
Quando eu for adulta, vou ter uma loja só de laços e pirulitos.
Eu te ensino a assobiar. Ffff... ainda estou treinando.
A gente podia morar tudo na mesma casa, não podia?
Shhh! Se a gente ficar quietinha, a Dinda esquece da hora de ir embora.`,
'TIA TÊ': `Lumos! Pronto, agora consigo ver esse rostinho direito.
A coruja trouxe uma carta. Dizia assim: "abraçar a Lilívia com urgência".
Dez pontos para a Grifinória só porque você sorriu!
Livro é a única coisa que a gente abre e entra.
O Fábio pediu para eu transformar o prato sujo em limpo. Mandei usar o feitiço da esponja.
Minha capa hoje está com cheiro de aventura. E de café.
Um dia você vai receber uma carta também. Eu mesma vou escrever!
Já li essa história vinte vezes e ainda torço pelo final.
Coragem não é não ter medo. É ir de mãos dadas com ele.
A minha estante está pedindo para conhecer você melhor.
Accio Lilívia! Viu? Funcionou, você já está aqui pertinho.
Hoje aprendi um feitiço novo: o abraçus demoradus.
Se a vassoura não voar, a gente varre. Bruxa prevenida vale por duas.
Quer uma poção? Essa é de laranja. O efeito é bigode.
Cada marcador nesse livro é um lugar em que eu pensei em você.
O chapéu seletor me perguntou onde você ia ficar. Eu disse: no meu colo.
Tia que lê voz de personagem é outro nível, não é?
60+|Escolhe um livro da estante e leva emprestado. Bruxa confia em bruxa.
n|De noite as histórias ficam mais mágicas. Escuta: era uma vez...`,
'TIO FÁBIO': `Vai, São Paulo! Ops, quis dizer: oi, Lilívia!
Essa camisa dá sorte. Não lavo desde... brincadeira, eu lavo sim!
A Tê fala com corujas. Eu falo com a televisão na hora do jogo.
Sei fazer voz de robô: OLÁ... LI-LÍ-VIA... QUERO... LANCHE.
Hoje o meu time ganhou. No videogame, mas ganhou!
Quer entrar para a torcida? A carteirinha é um beijinho.
Eu narro tudo: lá vem Lilívia, passou por um, passou por dois... é golaço!
Sabe qual é a posição do tio no campo? Sofá central.
A Tê me transformou em sapo ontem. Voltei só para o jantar.
Voz de monstro: BUUUU! Voz de monstro com sono: buuu...
Três cores no peito e uma sobrinha no coração.
Se a bola entrar, a gente comemora. Se não entrar, a gente abraça.
Treinei um grito de gol novo. Os vizinhos já conhecem!
Essa menina tem jeito de camisa dez.
Quer ouvir a voz do narrador de filme? "Em um mundo... onde só havia fralda..."
O Vovô Ivo e eu temos uma conversa séria sobre futebol marcada para nunca.
Hoje eu li um livro inteiro. A Tê que virou as páginas, mas eu li!
24+|Repete comigo, bem alto: vai, São Paulo! Que torcedora!
n|Jogo de noite é mais emocionante. E o pijama combina com a camisa!`,
'PROFESSORA DÉBORA': `Olha a minha nadadora! A água estava com saudade.
Primeira regra da piscina: sorrir. A segunda é não beber a piscina!
Hoje a água está tão gostosa que até o patinho entrou mais cedo.
Quem bate a perna mais forte ganha uma onda!
Respirou? Então está tudo certo. O resto a gente aprende brincando.
Cada bolhinha que você solta é um peixinho dizendo oi.
Eu ensino a nadar e você me ensina a dar risada. Troca justa!
Sempre com um adulto por perto, combinado? Água é amiga, mas pede cuidado.
Você viu a argola amarela? Ela vive fugindo da aula.
Touca na cabeça, coragem no peito. Pronta!
Já dei aula para sapo, pato e jacaré. Tudo de borracha, mas dei!
Boiar é confiar: a água segura e eu também.
Pequenas braçadas também atravessam a piscina.
Quando você entra na água, a aula vira festa.
O segredo do mergulho é a bochecha cheia. Assim, olha: hmpf!
Hoje eu trouxe a boia nova. Ela tem cara de unicórnio.
Não tem pressa: cada nadadora tem o seu tempo.
60+|Seu crawl está lindo! Agora, alonga o braço lá na frente.
-12|Água morninha e colo firme: é assim que toda nadadora começa.`,
'PROFESSORA GRAZY': `Escuta... ouviu? É o silêncio esperando a nossa música!
Hoje o tambor acordou animado. Tum, tum, tá!
Você tem ritmo até para piscar, sabia?
Dó, ré, mi... "mi" dá um abraço?
Toda música começa com alguém prestando atenção.
O piano tem oitenta e oito teclas e hoje você pode apertar todas!
Desafinou? Ótimo! Quer dizer que você cantou.
Seu nome dá música: Li, lí, via! Viu? Já é um refrão.
Bate palma, bate o pé, bate o coração. Tudo é instrumento!
A flauta é tímida: só fala quando a gente sopra com carinho.
Hoje eu trouxe uma canção nova na bolsa. Ela estava pulando lá dentro!
Tem música para acordar, para dormir e para fazer bagunça. Qual vai ser?
Eu amo quando o chocalho entra na hora errada e fica perfeito.
O violão está de corda nova. Está até se achando!
Quem canta com vontade nunca está sozinho.
Vamos fazer uma orquestra: você rege e eu obedeço!
Cada aula sua eu guardo como uma musiquinha.
48+|Fecha os olhos e adivinha o instrumento. Prontinha?
-12|Ela ouviu o som e parou para escutar. Que ouvido lindo!`,
'TEACHER LUH': `Hello, sweetie! Isso quer dizer: oi, docinho!
How are you today? Eu estou "happy" porque você chegou!
Hoje a palavra é "sun". Olha pela janela: the sun!
"Hug" quer dizer abraço. Vem cá, give me a hug!
Errar faz parte. Em inglês a gente diz: try again!
My favorite student? Shhh... it is you!
"Butterfly" é borboleta. Palavra bonita, não é? Butterfly!
One, two, three... let us go!
Se você disser "please", todas as portas se abrem. "Thank you" deixa elas abertas.
O gato fala "meow" em inglês e "miau" em português. Gato bilíngue!
"I love you" é fácil de dizer e bom de ouvir.
Today is a beautiful day. Hoje é um dia lindo!
Ganhei uma caneca que diz "best teacher". Fui eu que comprei, mas vale.
"Moon", "star", "sky": o céu inteiro cabe numa aula.
Você sabia que "smile" é sorriso? E o seu é a big smile!
Little by little: de pouquinho em pouquinho a gente aprende tudo.
Bananas in pajamas! Só porque é engraçado mesmo.
84+|Let us talk about your dreams. O que você quer conhecer no mundo?
n|Good night, sleep tight! Boa noite, durma bem apertadinho!`,
'TIO EDSON': `Ho-ho-hô! Chegou a sobrinha-neta mais linda da distribuidora!
O que o tomate foi fazer no banco? Tirar extrato! Ho-ho-hô!
O que é um pontinho amarelo no céu? Um yellowcóptero!
Meus óculos sumiram. Estão no meu rosto? Que esconderijo bom!
Por que o livro de matemática está triste? Porque tem muitos problemas!
Eu rio da piada antes de contar. Assim já garanto uma risada!
Qual é o cúmulo da força? Dobrar a esquina! Ho-ho-hô!
O Guilherme carrega caixa e eu carrego o bom humor. É mais pesado!
Tenho um nariz vermelho no bolso para emergências.
O que a parede falou para a outra? A gente se encontra no canto!
Hoje chegou uma carga de alegria. Assina aqui, com a mãozinha!
Sabe por que eu sou careca? Os fios foram passear e gostaram.
O pato falou para a pata: vem quá! Ho-ho-hô!
O Edinho disse que essa piada é velha. Velha não: é clássica!
Se fizer cosquinha em mim, o depósito treme inteiro.
Vou te promover a gerente de sorrisos. Começa agora!
Qual é o animal que não vale mais nada? O javali! Já-vali!
36+|Agora é a sua vez: me conta uma piada! Eu já estou rindo.
n|O que a lua falou para o sol? Tão grande e não deixam sair à noite!`,
'TIA IRAÍDES': `Oi, mulher! Deixa eu ver esse vestido. Aprovadíssimo!
Oi, mulher! Senta aqui e me conta as novidades.
Oi, mulher! Você cresceu ou fui eu que encolhi?
Sabe a diferença entre casa e lar? A bagunça de quem a gente ama.
O Edson queria pendurar um nariz de palhaço na sala. Eu deixei. No banheiro!
Almofada nunca é demais. Quem discorda não sentou na minha sala.
Criei três filhos nesta família. De decorar bagunça eu entendo!
Azul acalma, amarelo alegra e cor-de-rosa combina com a Lilívia.
Coloquei flores novas no vaso porque sabia que você vinha.
Um cantinho com planta e luz boa resolve qualquer sala.
Oi, mulher! Adoro mar, barco e vento no cabelo. O cabelo é que não adora!
20-26|Já escolhi a cor do quarto da Antonela umas sete vezes.
A Isabella pequena enfaixava todas as minhas almofadas. Eram pacientes!
Seu sorriso ilumina mais do que qualquer abajur da loja.
O Guilherme carrega os móveis e o Edinho confere a lista. Que equipe!
Pode mexer, viu? Aqui o mostruário é para abraçar.
Tudo o que é feito com carinho combina com tudo.
-12|Que coisinha mais fofa! Nenhuma almofada chega perto dessa bochecha.
12+|Já anda pela loja como quem é dona. Está certíssima!
60+|Me diz a verdade: esse quadro ficou torto ou fui eu?
132+|Quando você tiver a sua casinha, a primeira cortina é por minha conta.
n|À noite eu apago a luz grande e acendo só o abajur. Fica mágico.`,
'ISABELLA': `Oi, priminha! Vem cá, deixa eu examinar essa fofura.
Estou estudando para ser veterinária. Vou cuidar de bicho o dia inteiro!
Sabia que o polvo tem três corações? É muito amor para um bicho só!
Todo gato que passa na rua eu cumprimento. Alguns respondem!
Meu jaleco vive cheio de pelo. Para mim, é medalha.
Cachorro também sonha. Dá para ver as patinhas correndo!
Bicho não fala, então a gente aprende a escutar com os olhos.
Meu pai conta piada até para a tartaruga. Ela ri por dentro.
Hoje eu estudei passarinho. São tantos ossinhos que perdi a conta!
O segredo para fazer amizade com um gato é esperar ele querer.
Se eu pudesse, trazia todos para casa. A minha mãe conta as almofadas antes!
Ursinho de pelúcia também precisa de consulta. Trouxe o seu?
Um carinho atrás da orelha resolve metade dos problemas do mundo.
O Edinho e o Guilherme são meus primeiros pacientes. Dão mais trabalho que gato!
A coruja consegue olhar quase para trás sem virar o corpo. Tenta você!
-12|Você faz uns barulhinhos iguais aos de um filhotinho. Derreti!
12+|Vamos brincar de clínica? Você segura a pata e eu ponho o curativo.
60+|Quando crescer, quer ser minha ajudante? Paga-se em lambidas!
132+|Se um dia você quiser ver a rotina de uma clínica, eu levo você.
n|Os vaga-lumes acendem a barriga para conversar. Olha pela janela!`,
'EDINHO': `Continência! Chegou a comandante Lilívia!
Contei cem caixas hoje. Ou noventa e nove. Uma estava rindo de mim.
20-26|A Antonela chuta toda vez que ouve a sua voz.
Perguntei para o espelho quem é o mais organizado. Ele demorou, mas concordou.
Café, prancheta e um abraço seu: assim começa um dia bom.
Guardei plástico-bolha para você estourar. O pai já estourou metade.
O pai já contou a piada do tomate? Desculpa por isso.
20-26|Estou treinando para ser pai: já sei fazer aviãozinho sem derrubar nada.
Se uma caixa sobrar, vira foguete. Regra do depósito.
O Guilherme levanta três caixas. Eu levanto uma, mas com estilo.
Quer ver como a empilhadeira faz? Bip, bip, bip!
Hoje eu organizei tudo por cor. O pai organizou por piada.
20-26|Quando a Antonela nascer, você vai ser a professora de bagunça dela.
26+|A Antonela já sorri quando ouve a sua voz. Eu tenho que fazer careta!
26+|Dormi três horas e estou ótimo. A camisa está do avesso?
Tenho uma missão secreta: levar esse abraço até você. Cumprida!
Já conferi o estoque: beijos temos muitos, saudade também.
Senta nesse palete. É o trono oficial da distribuidora.
Meu sonho? A família toda aqui, num domingo, com muito barulho.
Anotei na prancheta: "Lilívia, entregue em perfeito estado".
Cuidado com o corredor três: ali mora um eco. Eco... eco...
A Nathalia mandou eu não carregar você correndo. Então eu carrego andando rápido!
48+|Me ajuda a pensar: que apelido combina com Antonela?
n|Portão fechado, luz apagada... Só falta você dizer boa noite.`,
'GUILHERME': `Olha como sou forte! Agora olha de novo, que eu não terminei.
Sou lindão, né? Pode falar, eu não fico com vergonha.
Olha como sou forte! Levanto essa caixa só com o dedinho.
Eu luto e eu venço. Às vezes eu venço antes de lutar!
Sabe quem ganhou a última luta? Eu! E a anterior? Eu também!
Passei no espelho agora há pouco. Que cara lindão!
Minha medalha é linda. Mas fica mais linda em mim.
Esse muque aqui tem nome: Pão. O outro é o De Queijo.
O adversário olhou para mim e pediu uma foto. Eu entendo.
Sou forte, sou lindão e ainda sou humilde. Que pacote!
Óculos escuros dentro de casa? É que o meu brilho atrapalha.
Olha como sou forte! Treinei perna hoje e só chorei um pouquinho.
Você é linda assim porque é minha prima. Puxou a mim!
Vou pôr um pôster no meu quarto. Meu, é claro!
Campeão também descansa. Eu descanso melhor que todo mundo.
Meu golpe secreto? O sorriso. Ninguém resiste!
Hoje eu fiz cem flexões. O chão agradeceu a companhia.
Eu ia contar uma história, mas ela é sobre mim. Quer ouvir assim mesmo?
12+|Repete comigo: "O Guilherme é forte!" Isso! Que menina inteligente.
60+|Bora treinar? Um dia você vai ser quase tão boa quanto eu!
132+|Quer uma dica de campeão? Acredite em você. Eu acredito muito em mim!
n|Preciso do meu sono de beleza. Se bem que já funcionou, olha só!`,
'NATHALIA': `Oi, Lili! O dia melhorou agora que você chegou.
Senta aqui do meu lado. Guardei esse lugar para você.
Você gosta de amarelinho ou de lilás? Eu nunca consigo escolher!
Meu cabelo está enorme. Dá para brincar de cabaninha embaixo dele!
Fiz uma playlist nova. Metade é música de ninar, metade é festa.
Primas são irmãs de casas diferentes, sabia?
O Edinho dobra roupa igual dobra caixa: tudo quadrado!
Posso te contar? Seu sorriso conserta qualquer dia torto.
O Guilherme gasta mais tempo no espelho do que eu. Juro!
Trouxe pão de queijo. Se você correr, ainda pega quentinho.
Que perfume é esse? Cheirinho de neném feliz!
Aqui a gente ri tanto que a barriga até dói.
A Tia Iraídes mudou as mesas de lugar outra vez. Quase sentei no chão!
Hoje eu quero sossego, conversa boa e um abraço seu. Nessa ordem ou em outra.
Vamos fazer uma lista de coisas fofas? Primeiro item: você.
Aprendi uma música nova. Só falta aprender a letra!
Quando eu te vejo, imagino um monte de coisas boas.
20-26|A Antonela mexeu bem na hora em que você chegou.
20-26|Encosta a orelha aqui. Ouviu? Ela está dizendo "oi, prima"!
20-26|Hoje eu tive vontade de comer manga com requeijão. Não me julga!
20-26|Já lavei as roupinhas dela três vezes. É tudo tão pequenininho!
20-26|Estou andando igual pinguim. Quer andar comigo? Quá, quá!
20-26|O Tio Edson já comprou um narizinho vermelho para ela. Minúsculo!
26+|A Antonela procura você pela casa inteira. Eu vi!
26+|O nome Antonela eu escolhi num dia de sol. O seu também combina com sol.
36+|A Antonela quer fazer tudo o que você faz. Capricha no exemplo!
n|De noite tudo fica mais calmo. Menos o Tio Edson!`,
'ANTONELA': `Prima! Prima! Vem ver o que eu achei!
O vovô Edson tirou uma moeda da minha orelha. Fiquei rica!
Eu sei contar até dez. Um, dois, cinco, dez!
Minha mãe disse que eu ouvia a sua voz lá de dentro da barriga.
Vamos brincar de casinha? Eu sou a mãe e você é a visita.
A tia Isabella cuidou do meu urso. Ele já está andando!
Pus o nariz vermelho no gato. Ele não achou graça.
Meu pai faz continência para mim. Eu mando nele!
Eu dormi numa caixa da distribuidora. Era um navio!
O tio Guilherme disse que é o mais forte. Mas quem abre o pote é a mamãe.
Quer um pedaço do meu bolinho? Só um pedacinho, tá?
Hoje eu escolhi a minha roupa. Tudo lilás!
A vovó Iraídes me deixou pular no sofá. Uma vez só. Foram três!
Você me ensina a fazer esse laço?
Quando eu crescer, quero ser grande igual a você.
Vamos fazer um show? Eu canto e você bate palma!
Eu guardei a figurinha mais bonita para você.
Prima, você vem amanhã também? E depois de amanhã?`,
'VOVÓ SIL': `Minha netinha! Deixa a vovó olhar bem para você.
As plantas cresceram só de saber que você vinha.
Já varri o quintal, já tirei o pó e já deixei um cantinho para bagunçar.
A Lessi está na porta desde cedo. Ela sente quando você vem!
Vó de longe abraça em dobro, para render até a próxima.
Uberlândia é longe, mas o meu pensamento chega em Alfenas num segundo.
Seu pai era arteiro igualzinho. Quer que eu conte? Não conto... conto sim!
O Vovô Ivo é Flamengo doente. Hoje cedinho ele gritou "Mengooo!" e acordou até as galinhas do vizinho!
Conversar com planta faz bem. Elas são ótimas ouvintes.
Fiz um lanchinho. Aliás, fiz três, porque não sabia qual você queria.
A minha irmã Simone tem a minha cara. Se ligar para ela, é quase eu!
Casa arrumada é boa, mas casa com neta é melhor.
Dobrei as toalhas em rolinho. Fica bonito e serve de travesseiro de boneca.
Vem ver essa folhinha nova. Nasceu hoje, igual à minha alegria.
Cada foto sua que chega no celular eu mostro para a rua inteira.
Terra na mão, sol nas costas e neta do lado. Não preciso de mais nada!
Fica mais um pouquinho? Vó sempre pede mais um pouquinho.
24+|Pega o regadorzinho verde. Aquele é o seu, ninguém mais usa.
n|De noite as flores fecham os olhinhos. Vamos falar baixinho.`,
'VOVÔ IVO': `Mengooo! Desculpa, saiu sem querer. Oi, minha neta!
Água é bom porque é líquida. Se fosse sólida, a gente comia!
Olha lá o pé de churrasco! O quê? Vaca? Também serve.
Arrumei a torneira. Agora ela pinga só quando eu olho.
Aprendi uma coisa nova hoje. Já esqueci, mas aprendi!
Você tem cara de flamenguista. É só um palpite de avô.
Cadê o meu óculos? Cadê o martelo? Cadê a Sil para achar tudo?
Avô é pai com a garantia estendida.
Fiz uma gambiarra tão boa que merece até placa.
Quem inventou a rede de descanso merecia uma estátua. Deitada!
A Lessi é a única aqui que obedece. Às vezes.
Se está torto, a gente conserta. Se está certo, a gente também mexe!
Vim de Uberlândia até aqui na sala só para ver você. É pertinho!
Quando eu era moço, carregava a caixa de ferramentas com um dedo. Mentira, com dois.
Escuta esse barulhinho... Isso é o parafuso que sobrou. Sempre sobra um!
Vaca é um bicho educado: só fala uma palavra e fala direito.
Me dá um abraço, que avô funciona melhor com bateria cheia.
12+|Não me vem com esse negócio de São Paulo! Quem te ensinou isso? Foi seu pai!
n|De noite é que o mengão joga bonito. Vem ver, mas não conta para a vó!`,
'TIA SIMONE': `Olha ela em Poços! Entra, entra, que já lavei as mãos para abraçar!
Não, eu não sou a Vovó Sil. Mas o abraço é igualzinho!
No hospital eu entrego a pinça certa. Aqui eu entrego o biscoito certo.
As meninas transformaram a sala em ateliê. Cuidado com a purpurina!
Ser gêmea é ter um espelho que responde.
Hoje eu trabalhei bastante, mas para você eu tenho energia extra.
A Laika roubou uma meia. Estamos em negociação.
Mão limpa, coração quente e lanche na mesa. Tudo em ordem!
Tem linha, botão e lantejoula até dentro do açucareiro.
A Maíra e a Maiara trocavam de roupa para me confundir. Eu fingia que caía!
Vou ligar para a Sil só para contar que você está aqui. Vai morrer de ciúme!
Cada família tem a sua bagunça. A nossa tem fantasia de raposa.
Quer um pedaço de bolo? Precisão cirúrgica: do tamanho da sua fome.
Quando a casa enche, eu fico feliz e o sofá reclama.
Eu cuido de gente e as meninas cuidam de bicho. Faltava alguém para cuidar de nós: você!
Deixa eu ver essa carinha... Diagnóstico: excesso de fofura.
Aqui ninguém fica doente de tristeza. O tratamento é riso!
48+|Quer ajudar? Me passa a colher. Colher! Isso, assistente nota dez.
n|Já é tarde, mas tia de plantão nunca dorme.`,
'MAÍRA': `Oi, Lili! Hoje eu sou maga. Amanhã talvez eu seja dragão.
Atendi um papagaio que me chamou de "querida" a consulta inteira.
Estou costurando uma capa. Ela brilha no escuro!
Eu sou a Maíra. Dica: eu sou a da capa roxa. A Maiara é a raposa.
Todo bicho fala. A gente é que precisa aprender a escutar.
Hoje um gatinho dormiu no meu colo e eu não tive coragem de levantar.
Com cola quente e coragem, tudo vira fantasia.
Abracadabra! Virou... a mesma coisa, só que mais bonita.
A Laika passou no exame: coração forte e rabo muito abanador.
Cada personagem que eu visto me ensina uma coisa.
Sabe por que coelho mexe o nariz? Está cheirando o mundo.
Desenhei um figurino para você. Tem bolso, porque bolso é essencial.
Minha irmã espalha glitter e eu espalho linha. A mamãe espalha paciência.
Um cachorro me deu a patinha hoje. Fechamos negócio!
Quando eu crescer... ah, já cresci. Então vou só continuar brincando.
Ser diferente é o melhor poder que existe.
Se achar um botão no chão, é meu. Se achar dez, também.
60+|Quer ir num evento de cosplay comigo? A gente faz a roupa juntas!
n|Magia de noite rende mais. Olha como a capa brilha!`,
'MAIARA': `Au! Quer dizer, oi! Passei o dia com cachorros.
Hoje eu sou a raposa. Quer coçar a minha orelha? É de pelúcia!
Vacinei um gato tão bravo que quem quase chorou fui eu.
Eu sou a Maiara! A Maíra é a outra, a que não tem rabo de raposa.
Meu rabo prendeu na porta de novo. Vida de raposa não é fácil.
Atendi uma tartaruga. A consulta demorou, sabe como é...
Quem tem medo de vacina? O urso tinha. Agora ele é corajoso!
Vou te ensinar o pulo da raposa: agacha, balança e... pula!
A Laika me ajuda na costura: ela segura a linha. Com os dentes.
Purpurina é igual amor: gruda e não sai mais.
Hoje eu fui de orelhinha para o trabalho. Os pacientes adoraram!
Se um bichinho está quieto, a gente chega devagar. Com gente também é assim.
Fiz um curativo num hamster. Era do tamanho de uma unha!
Eu e a Maíra dividimos tudo, menos a tesoura boa.
Som de raposa ninguém sabe direito. Eu acho que é: "tchuru"!
Quer um conselho de raposa? Curiosidade abre toca.
Na nossa casa o tapete vermelho é de retalho. Pode desfilar!
60+|Você tem jeito com bicho. Já pensou em ser veterinária?
n|Raposa é bicho da noite. Eu sou bicho da soneca.`,
'TIO BINHO': `Vem cá, meu amor! Atualizei o abraço: agora vem com mais aperto.
Sistema iniciado... carregando carinho... cem por cento!
O robozinho perguntou por você. Bip bop quer dizer saudade.
Aqui em São Paulo tem tudo, só faltava você.
Beijo na testa não precisa de senha.
Comprei um aparelho novo. Li o manual todo. Mentira, apertei tudo.
O meu relógio disse que o meu coração acelerou. Foi você entrando!
A Carla vê o futuro nas estrelas e eu vejo no celular.
Se der problema, desliga, respira e liga de novo. Serve para gente também!
Salvei as suas fotos em três lugares. Quatro, contando com o coração.
Quer ver uma luzinha que acende quando a gente bate palma? Clap!
Tio que aperta demais é tio com muita saudade acumulada.
O trânsito estava parado, mas o meu pensamento já estava aqui.
Inventei um botão que não faz nada. É ótimo de apertar!
Você é a melhor notificação do meu dia.
Já ensinei a assistente do celular a falar "Lilívia". Ela fala "Livinha".
Do prédio dá para ver mil janelas, e nenhuma tem alguém tão fofo.
60+|Me ajuda com esse aplicativo? Vocês jovens nascem sabendo!
n|Modo noturno ativado: luz baixa e colo quentinho.`,
'TIA CARLA': `Chegou a escorpiana! As estrelas avisaram, e o interfone também.
Hoje a lua está em... deixa eu ver... em clima de abraço!
Escorpião sente tudo no fundo. Por isso o seu olhar é tão forte.
Mercúrio está bagunçado, mas a minha sala está pior!
Vou imitar o seu tio procurando a chave: "Cadê? Cadê? Ah, na mão!"
Previsão de hoje: muita risada, com chance de bolo no fim da tarde.
Eu dou gargalhada no elevador. Os vizinhos já entram rindo!
Seu ascendente eu não sei, mas o seu descendente é o sofá da tia.
O universo é enorme e mesmo assim deu um jeito de juntar a gente.
Música alta é terapia. Seu pai pode confirmar!
Quando você nasceu, o céu fez pose para a foto.
O Binho pediu silêncio para a reunião. Eu dancei em silêncio!
Me dá a mão, deixa eu ler: vejo aqui... uma tia muito linda na sua vida.
Signo não manda em ninguém, mas rende uma conversa boa!
Comprei um brinco de estrela. Ele combina com o seu brilho.
Hoje eu acordei de lua. De lua cheia: cheia de graça!
Se o dia está cinza, a gente põe batom e resolve.
84+|E aí, como anda esse coração escorpiano? Conta tudo para a tia!
n|Abre a janela! Escolhe uma estrela, que hoje ela é sua.`,
'LELÊ': `Oi, minha paciente preferida! Hoje é visita ou é saudade?
Guardei um crachá pequenininho. Doutora de plantão!
Quer apertar o botão da balança comigo? Pisca um numerão verde!
Desenhei um coração na receita. Remédio: brincadeira.
O meu café esfriou, mas a saudade continua quentinha.
Me mostra essa mãozinha. Ih, está precisando de um beijo!
Ontem o ursinho espirrou. Hoje já pediu bolo.
Aqui a sala de espera tem livro, bloco e muita risada.
A lanterna mágica acende e a barriga vira um balão rosa.
Soninho em dia? Bochecha em dia? Então está tudo ótimo!
Quando crescer, te empresto o jaleco. Vai arrastar no chão!
Eu e o Leone apostamos quem faz a melhor careta. Quem ganhou?
Trouxe um balão de luva. Olha a galinha de cinco dedos!
Hoje o elevador parou em todos os andares. Passeio completo!
Coração batendo forte, olhinho brilhando: receita de hoje, brincar!
Lavei as mãos, aqueci o estetoscópio e preparei o adesivo.
Vacina é uma picadinha rápida e um escudo que dura muito.
Beber água, dormir bem e rir bastante. Pode seguir à risca!
O ursinho do consultório já fez mais consultas que muito adulto.
Está com medinho? Pode apertar o meu dedo. Eu aguento!
O Leone está ali se alongando de novo. Médico também precisa!
Cada curva do seu gráfico me deixa com um sorriso.
Nariz escorrendo é o corpo fazendo faxina.
Tenho uma gaveta só de adesivos. É a mais importante do hospital.
Mão lavada é mão poderosa. Vamos fazer espuma?
Hoje eu atendi um menino que chamou o termômetro de foguete. Adorei!
Se doer, conta. Se não doer, conta também, que eu gosto de conversar.
Prescrevo três abraços por dia, sem contraindicação.
Meu jaleco tem bolso de caneta, de lanterna e de bilhetinho.
Quem cuida também precisa de colo. Me empresta um pouquinho do seu?
-12|Dormir de barriga para cima, no berço livrinho. Muito bem, família!
60+|Legume no prato e tela só um pouquinho. Combinado de amiga?
n|Plantão da noite é mais calmo com visita assim.`,
'LEONE': `Olha a força desse aperto de mão! Já pode operar.
Soprei a luva e virou um galo. Có-có!
Vou medir o seu pé: trinta quilos de fofura. Errei a régua?
O estetoscópio virou telefone. Alô, é da barriga?
Perdi a minha caneta. Ah, está atrás da orelha!
Faz um bico de pato comigo? Quá-quá!
Treinei a noite toda um truque: sumiu o dedão!
A cadeira gira, gira... e o doutor fica tonto.
Quem achar o curativo de dinossauro ganha um rugido.
Hoje almocei correndo. Não faça isso, ouviu?
A Lelê disse que eu falo muito. Eu discordo por quarenta minutos.
Toca aqui! Mais forte! Ai, o doutor precisa de um doutor.
Plantão terminou, mas para brincar eu sempre tenho energia.
Você sabe guardar segredo? Eu tenho cosquinha no pé.
Doutor Leone na área! Trouxe o meu melhor curativo de brincadeira.
Alongar faz bem: braço para cima... ai, a minha coluna!
A Lelê é boa de consulta e eu sou bom de careta. Dupla perfeita!
Quer ouvir o seu coração? Ele está dizendo: tum-tum, brin-car!
A minha barba é antisséptica. Mentira, é só charmosa.
Tomei café, corri três quilômetros e ainda estou com sono.
Osso forte precisa de leite, sol e bagunça.
Já examinei o ursinho: diagnóstico de fofura crônica.
O segredo do hospital? A sala do lanche fica no fim do corredor.
Quem respira fundo comigo? Inspira... e solta o leão: grrr!
Hoje um avô me ensinou uma piada. Vou contar... esqueci, era boa!
Lavar as mãos é cantar parabéns duas vezes. Pode ser desafinado.
Se cair, a gente levanta, limpa e conta a história.
Você colou um curativo em mim outro dia e eu sarei na hora!
A Lelê não me deixa brincar com a cadeira de rodinhas. Injustiça!
Todo super-herói faz exame. Está escrito em algum lugar.
48+|Quer ver um raio X? Olha: a gente por dentro parece fantasia de festa!
n|De noite o corredor ecoa. Oi... oi... oi...`,
'LÍVIA': `Lili! A gente tem quase o mesmo nome! Li e Li!
Vamos rodar até ficar tonta? Um, dois e já!
Trouxe a minha corda. Você pula e eu canto!
Minha mãe fez bolo. Eu trouxe... só que comi no caminho.
Meu cabelo tem dois montinhos. O seu também pode ter!
A gente podia ser gêmea de amizade.
Olha, uma joaninha! Ela veio no meu dedo!
Vamos fazer sopa de folha? Eu sou a cozinheira e você prova.
Eu não tenho medo do escorregador grande. Só um pouquinho. Vai na frente?
Desenhei um arco-íris e faltou espaço para o roxo.
Dá a mão! Assim ninguém se perde no parque.
Eu guardei lugar para você no balanço.
Meu sapato faz luz quando eu pulo! Olha! Pulo de novo?
Você quer ser minha amiga para sempre? Já é? Então tá!
Aposto que a gente consegue dar tchau para todos os cachorros da praça!
Eu contei para a formiga que você vinha.
O céu está parecendo algodão-doce. Será que dá para lamber?`,
'TIA RAYSSA': `Oi, minha linda! Deixa eu ver esse sorriso de pertinho.
Ser mãe é assim: um olho no café e o outro na criança.
Eu ia gravar um vídeo hoje, mas fiquei só olhando vocês brincarem.
O café esfriou três vezes. Normal, né? A gente esquenta de novo.
Eu e a sua mãe temos assunto para uma semana inteira.
Amanhã eu arrumo a sala. Hoje a sala é de vocês.
Sabe o que combina com você? Tudo! Já testei.
Guardei a primeira roupinha do Benício. Era do tamanho da minha mão!
A maternidade cansa, viu? Mas aí vem um abraço e pronto.
Vem cá, me conta: quem é a criança mais estilosa de Alfenas?
Acabou o açúcar? É só chamar no muro, vizinha!
Vizinhança boa é essa: a sua risada chega aqui antes de você.
Hoje o look é confortável: tênis no pé e cabelo do jeito que acordou.
Tem dia que eu só quero silêncio. Dura cinco minutos, e eu já sinto falta da bagunça.
6+|O Benício viu a sua foto e fez um barulhinho de festa!
6+|Vocês dois nasceram na mesma turma. Já pensou na formatura?
12+|Dividir brinquedo é difícil até para gente grande. Vocês estão indo bem!
12+|Outro dia o Benício falou "Lili" dormindo. Eu juro!
36+|Vocês brigam, fazem as pazes e pedem lanche. Tudo em dois minutos.
132+|Eu piscava e vocês cresciam. Agora eu nem pisco mais.
n|Já é de noite e vocês ligados no 220. De onde vem essa pilha?`,
'TIO KADU': `Entra, entra! Aqui em casa visita não toca campainha, já ganha abraço.
A Dudinha acordou perguntando de você. E dormiu perguntando também!
Eu era sério. Aí nasceu a Dudinha e acabou a seriedade.
Essa cortina já foi castelo, já foi nave e já foi capa de herói.
Quer saber quem manda aqui em casa? Tem cachinhos e usa laço.
Montei uma torre tão alta ontem que precisei de cadeira. A Dudinha derrubou com um sopro.
Hoje eu faço o papel que você quiser: cavalo, príncipe ou sofá.
A Carol escolhe a roupa de todo mundo. Eu só pergunto: pode ser essa?
Sua risada parece aquela música que a gente não quer que acabe.
Tem frutinha cortada na geladeira. A Dudinha comeu metade, mas sobrou!
O seu pai e eu combinamos um churrasco. As meninas cuidam da sobremesa.
Sofá branco e criança em casa: a gente gosta de viver perigosamente!
Já perdi no jogo da memória três vezes hoje. Ela não me dá chance!
Guardei um bloquinho azul para você. É o que dá sorte.
Sabe o que é melhor do que uma menina bagunceira? Duas!
-12|Você cabe no meu braço direitinho. Aproveita, que passa rápido!
12+|Olha só vocês duas andando pela sala. Parece desfile!
36+|As duas cochichando no canto... Lá vem ideia!
132+|Vocês cresceram, e eu continuo sendo o cavalinho. Só que agora canso.
n|Já escureceu, mas uma última torre a gente ainda monta.`,
'TIA CAROL': `Que alegria ter você aqui! Vem cá, deixa eu ver esse rostinho.
A Dudinha separou os brinquedos preferidos para dividir com você.
Laço torto também é lindo. Aqui em casa a gente chama de estilo.
Pode subir no sofá, sim. Casa é para ser vivida!
O KaDu faz mais bagunça do que as crianças. Eu tenho provas!
Eu sempre quis uma amiguinha assim para a Dudinha.
Cada cachinho da Dudinha tem vida própria. De manhã é uma surpresa!
Combinei com a sua mãe: roupa igual para vocês duas na próxima foto!
Senta aqui pertinho. Me conta: como foi o seu dia?
Casa cheia é a minha música preferida.
Tenho uma caixa só de laços. Quer me ajudar a escolher?
Abre a cortina para mim? Assim o sol entra para brincar também.
Um dia vocês vão rir dessas fotos. Eu já rio hoje!
Se a sala está quieta demais, eu vou lá ver o que aprontaram.
Amizade boa começa assim: dividindo biscoito no tapete.
-12|Que mãozinha mais pequenininha! Dá vontade de guardar no bolso.
12+|A Dudinha quer ensinar você a dançar. Ela leva muito a sério!
36+|Vocês inventaram uma língua só de vocês duas. Eu ainda vou aprender!
132+|Eu lembro de vocês duas nesse mesmo tapete. Passou voando.
n|Vou baixar a luz e contar uma história. Quem deita no meio?`,
'DUDINHA': `Eu sou mais velha, então eu mostro primeiro. Depois é você!
Meu cabelo faz boing! Quer ver? Boing!
A gente é irmã de mentirinha. Mas é de verdade!
Vamos brincar de casinha? Eu sou a mãe, você é a mãe também!
Meu pai é o cavalo. Eu já avisei para ele.
Olha o meu vestido rodando! Roda você também!
Essa boneca está com sono. Fala baixinho... ACORDOU!
Eu fiz um bolo de bloquinho. Tem sabor azul.
Se você chorar, eu dou o meu laço. Mas só emprestado.
Eu sei contar até dez: um, dois, três, oito, dez!
A cortina é o meu esconderijo secreto. Não conta para ninguém!
Quer ser minha dupla? A gente ganha de todo mundo!
Eu guardei o biscoito maior para você. Só mordi um pouquinho.
Vamos pular no sofá? A mamãe deixa. Eu acho!
Hoje eu sou uma princesa que é bombeira. E você?
Desenhei a gente! Você é a de cabeça grande.
Amanhã você vem de novo? E depois de amanhã? E depois?`,
'TIO PETROUS': `Sou baixinho, mas o abraço é tamanho gigante!
Cabelo? Troquei tudo por músculo. Achei um bom negócio!
Bora, campeã! Só mais uma! Eu sempre falo isso umas dez vezes.
Sabe por que a minha careca brilha? É para iluminar o treino!
Descansar também é treino. Nisso você já é profissional.
Levantei cem quilos hoje. Mas pegar você no colo é bem melhor.
O segredo da força? Arroz, feijão e dormir cedo.
Primeiro a gente aquece. Depois treina. Depois ri. Ou tudo junto!
Quem termina o treino guarda os pesinhos. Regra da casa!
O pote de doce está na prateleira de cima. Peguei uma escadinha!
Aqui ninguém compete com ninguém. A gente só quer ficar mais forte que ontem.
Água! Bebeu água hoje? Bebe mais um golinho.
O seu pai prometeu vir treinar segunda-feira. Só não disse qual.
Escuta essa música: não dá vontade de fazer polichinelo?
Postura de campeã: queixo para cima e sorriso no rosto!
Economizo tanto xampu que já dá para comprar outra barra.
-12|Esse apertão no meu dedo tem nome: talento!
20+|O Pietro manda na academia como se fosse o dono. E é!
24+|Polichinelo é fácil: você vira uma estrelinha e desvira.
84+|Você já ganha de mim na corrida. No braço de ferro, ainda não!
156+|Quer treinar comigo de verdade? Primeiro a técnica, depois o peso.
n|A academia já fechou, mas para você eu acendo a luz de novo.`,
'TIA ESTELA': `Que saudade! Vem cá me dar um abraço de aquecimento.
Nosso melhor treino é aquele que a gente faz juntos.
O Petrous conta as repetições em voz alta até quando varre a casa.
Movimento é presente que a gente dá para o corpo.
Escolhi uma música nova para a aula. Quer aprovar?
Estica, respira, sorri. Pronto, já valeu o dia!
Aqui em casa tem três coisas em todo canto: brinquedo, toalha e pesinho.
Quem disse que dançar não é treino? É o meu preferido!
Eu dou aula para muita gente, mas aluna fofa assim é só você.
20+|O Pietro nasceu flamenguista. Pelo menos é o que dizem por aqui!
Sua mãe e eu combinamos uma caminhada. Vai ter mais conversa que passo!
Devagar também chega. E chega sem dor nas costas!
Coloquei a bola gigante ali só porque sabia que você vinha.
Um dia bom começa com um copo de água e um bom-dia bem alto.
Cansou? Senta aqui comigo. Pausa também faz parte.
Olha no espelho: está vendo essa menina linda? É a minha aluna!
-12|Essas perninhas não param! Já estão fazendo bicicleta.
36+|Você e o Pietro correndo juntos valem por uma aula inteira.
36+|Vamos fazer a ponte? Sua barriga vira o caminho dos carrinhos!
132+|Ser forte é bonito. Ser gentil com o próprio corpo é mais ainda.
n|Luz baixinha, música calma... Hora de alongar e descansar.`,
'PIETRO': `Meu pai levanta um carro! De brinquedo, mas levanta.
Olha o meu muque! Está vendo? É esse carocinho aqui!
Eu sei fazer cambalhota. Quase sempre dá certo!
Mengo! Vamos jogar? Eu fico no gol e você também!
A academia é o melhor lugar para brincar de esconder.
Meu pai diz "só mais uma" até para escovar os dentes.
Eu contei cem polichinelos. Foram doze, mas valeram cem!
A bola gigante é um planeta. Eu moro nela!
Minha mãe corre muito rápido. Principalmente atrás de mim!
Passei a mão na careca do papai e fiz um pedido.
Você quer ser do meu time? A gente treina hoje e ganha amanhã!
Esse tatame é lava! Só pode pisar no azul!
Vamos fazer uma corrida de costas? Eu inventei agora!
Guardei metade da minha banana para você. A metade maior!
Quando eu crescer, vou ser forte e alto. O papai vai ficar com inveja!
Sabia que dormir faz crescer? Mas hoje eu não quero crescer, não.`,
'TIO PHELIPE': `Fala, vizinha! Veio visitar ou veio bagunçar?
Ouviu esse motor? Pelo barulho eu já sei qual é o carro!
Aqui em casa a bola é de espuma. Aprendi depois do segundo vaso.
O seu pai e eu combinamos um churrasco. Falta só escolher o dia!
Quer ver uma mágica? Cadê o meu dedo? Achei! Funciona sempre.
Eu montei aquele brinquedo sem ler o manual. Sobraram três peças.
Pai que é pai sabe imitar pelo menos cinco bichos. Pode pedir!
O tapete da sala já foi mar, já foi lava e já foi campo de futebol.
Vizinha boa é assim: chega sem avisar e já ganha um abraço.
Eu ia assistir ao jogo, mas o controle sumiu. Alguém aí sabe dele?
Já contei a piada do pintinho? Ele não tinha piada, só pio!
Se a sua risada sair pela janela, a rua inteira fica feliz.
Hoje eu sou o cavalo, o avião e o garçom. Trabalho não falta!
A Rayssa pediu silêncio. A gente vai brincar baixinho... mais ou menos.
Tem uma peça de montar escondida no tapete. Meu pé sempre acha.
Carro bom é aquele que cabe cadeirinha, bola e a turma inteira.
O carro prateado do seu pai é bonito, hein? Vou ali dar uma olhada.
Mala pronta, música alta e pé na estrada: viajar é bom demais!
Põe uma música aí, que eu já começo a dançar.
Pode deixar que o portão fica aberto para você.
6+|O Benício aprendeu a bater palma e agora aplaude até o liquidificador!
12+|Vocês dois andando pela casa parecem uma escola de samba.
36+|Quem chegar por último no sofá lava a louça! Ih, fui eu.
132+|Outro dia eu carregava vocês dois no colo. Agora é a minha coluna que pede colo.
n|Já está tarde! Quem dormir primeiro ganha. Eu vou ganhar.`,
'BENÍCIO': `Lili! Vem ver o meu chute! Pum! Foi longe!
Eu sou o goleiro e o atacante também!
Meu carrinho tem turbo. É só empurrar mais forte.
Você corre e eu finjo que sou o vento!
Olha o tamanho dessa pedra! É um ovo de dinossauro!
Eu subi no trepa-trepa até quase o topo. O topo fica para amanhã.
Meu time é você e eu. Contra todo mundo!
Dá para jogar bola com melancia? Eu perguntei e disseram que não.
Cinco minutinhos! Depois mais cinco!
Eu caí, mas foi de propósito. Quase.
Vamos construir uma pista? Eu faço a curva e você faz a ponte.
Eu sei imitar moto: brrrum! E moto cansada: brrr...
Se você fizer gol, eu comemoro mais alto que você!
Hoje eu estou de tênis novo. Ele corre sozinho!
Quer dividir o meu suco? Tem dois canudinhos!
Vamos ver quem fica mais tempo sem rir? Já perdi!
Amanhã você vem de novo? E depois de amanhã?`,
'HENRY': `Oi, Lili. Achei uma pedra que parece uma nuvem.
Eu sei o nome de dez dinossauros. Quer ouvir? Senta, que é comprido.
Olha a formiga carregando uma folha. Ela é a Guilherme das formigas!
Eu trouxe biscoito. Contei: três para você e três para mim.
Se a gente ficar parado, o passarinho chega perto. Shhh...
Por que o céu é azul? Eu perguntei e meu pai foi pesquisar.
Minha coleção tem doze pedras. Agora treze. Agora catorze!
O gira-gira é uma nave. Você é a capitã!
Fiz um mapa do parque. O X é onde a gente lancha.
Eu gosto de ficar perto de você. É calminho.
Sabia que caracol leva a casa junto? Nunca esquece nada!
Vamos fazer um rio com a água da garrafinha?
Eu fiz careta de macaco no espelho e o espelho riu.
Quando chover, a gente pode procurar minhoca!
Trouxe a lupa. O seu dedo é gigante!
Eu ia correr, mas vi uma folha muito bonita.
Você pergunta e eu respondo. Se eu não souber, eu invento!`,
'LESSI': `Au au! A Lessi rodou três vezes e deitou no pé da Lilívia.
A Lessi abanou o rabo tão forte que quase saiu voando.
Fung, fung... A Lessi cheirou a Lilívia inteirinha e aprovou.
A Lessi trouxe a bolinha, soltou no chão e ficou olhando: "E aí? Joga!"
A Lessi virou a cabecinha para o lado. Ela entendeu tudinho!
Au! A Lessi avisou que o carteiro passou. Trabalho feito.
A Lessi encostou o focinho gelado na mãozinha. Que arrepio bom!
A Lessi se espreguiçou, bocejou e pediu carinho atrás da orelha.
A Lessi escondeu o osso no sofá do Vovô Ivo. Ninguém viu.
A Lessi deitou de barriga para cima. Tradução: pode coçar!
A Lessi ouviu "passear" e já está na porta. Ninguém falou "passear"!
Au au au! Em língua de cachorro: "Fica mais um pouquinho!"
A Lessi sentou bem retinha, de guarda. A Lilívia está protegida.
A Lessi correu atrás do próprio rabo e quase ganhou.
A Lessi deu a patinha sem ninguém pedir. Que educação!
A Lessi suspirou fundo, encostada na Lilívia. Que sossego.
Lambida na bochecha! A Vovó Sil já veio com o paninho.`,
'LAIKA': `Au! A Laika chegou desfilando com um lenço de fantasia.
A Laika roubou uma meia e está muito orgulhosa disso.
A Laika deitou bem em cima do tecido novo. Agora o tecido é dela.
Fung, fung! Tem cheirinho de biscoito aí? A Laika acha que tem.
A Laika deu uma voltinha e sentou, esperando o aplauso.
Au au! A Laika apresentou o ursinho dela para a Lilívia.
A Laika abanou o rabo e derrubou três carretéis de linha.
A Laika fez a cara de "nunca comi na vida". Ela comeu há dez minutos.
A Laika espirrou, se assustou com o espirro e latiu para ele.
A Laika colocou a pata no colo da Lilívia e não tirou mais.
A Laika levantou uma orelha só. É assim que ela escuta segredo.
A Laika dormiu, sonhou e mexeu as patinhas. Está correndo no sonho!
A Laika olhou a raposa da Maiara e ficou na dúvida: "Parente?"
Au! Quem é o cachorro mais comportado? A Laika disse que é ela.
A Laika trouxe um botão na boca. A Maíra estava procurando esse!
A Laika fez pose para a foto. Ela já é profissional.
A Laika encostou a cabeça e pediu cafuné. Pedido aceito!`
};
// amiguinhos que ainda são bebês não falam: brincam do jeito deles ({n} é o nome)
const FALAS_BEBE = `{n} abriu um sorriso sem dentes e bateu as perninhas.
{n} esticou a mãozinha e segurou o dedo da Lilívia.
"Gu... gu!" {n} contou uma história bem comprida.
{n} olhou, olhou, olhou... e deu uma gargalhada do nada.
{n} fez uma bolha de baba. Obra de arte!
{n} bocejou, e a Lilívia bocejou junto.
{n} tirou a meia pela terceira vez. É um talento.
{n} balançou o chocalho e se assustou com o barulho.
"Bá!" {n} apontou para o teto, que hoje está interessantíssimo.
{n} encostou a testa na testa da Lilívia. Conversa secreta!
{n} rolou para um lado e ficou todo mundo batendo palma.
{n} ofereceu o mordedor, já bem babado. Isso é amizade!
{n} franziu a testa bem séria... e era só um punzinho.
"A-gu!" Parece que concordaram em alguma coisa.
{n} descobriu o próprio pé. Que novidade incrível!
{n} espirrou e se achou muito engraçado.
{n} ficou de olho no laço da Lilívia. Quase pegou!`;
const FALAS = {};
Object.keys(FALAS_TXT).forEach(k => { FALAS[k] = FALAS_TXT[k].split('\n'); });
const FALAS_BB = FALAS_BEBE.split('\n');

// ---------- estrada: falas da volta (as da ida ficam em CAR_DEST) ----------
const CAR_VOLTA = {
  voinha: [['MAMALECA', 'A Voinha mandou bolo para a semana inteira. Será que chega até em casa?'], ['PAPALECO', 'O Wandinho contou aquele causo do peixe de novo. O peixe cresceu mais um pouco!'], ['MAMALECA', 'A roupa ficou com cheirinho de bolo. Que delícia!']],
  bisavo: [['MAMALECA', 'A Bisa ficou na porta dando tchau até a gente virar a esquina.'], ['PAPALECO', 'Você viu como a Bisa segurou a sua mãozinha? Isso é ouro, filha.'], ['MAMALECA', 'Saímos de lá abençoados até a próxima visita.']],
  bar: [['PAPALECO', 'O Magal ainda está lá no balcão, tenho certeza: "A chuva!"'], ['MAMALECA', 'A Tia Edilene já disse que o seu banquinho está reservado.'], ['PAPALECO', 'O Biso ia gostar de ver a gente ali hoje.']],
  edilene: [['MAMALECA', 'O carro inteiro está com cheirinho de coxinha. Não estou reclamando!'], ['PAPALECO', 'O Miguel mandou uma coxinha extra para a viagem. Que viagem? São dez minutos!'], ['MAMALECA', 'A Rafa tirou tanta foto que dá para fazer um álbum.']],
  thamirez: [['MAMALECA', 'Tem granulado na sua orelha, filha. Como foi parar aí?'], ['PAPALECO', 'O Tio Bruno provou mais doce do que a Thamirez fez. Eu contei!'], ['MAMALECA', 'A Titia mandou uma caixinha. Só abre em casa, Papaleco!']],
  nany: [['PAPALECO', 'A minha língua está roxa? A sua mãe está rindo de mim.'], ['MAMALECA', 'O Maciel não para quieto! Você deu cada risada...'], ['PAPALECO', 'Açaí na camisa de novo. Vou dizer que é estampa.']],
  consultorio: [['PAPALECO', 'Obrigado por conhecer o meu cantinho, filha. Hoje ele ficou mais bonito.'], ['MAMALECA', 'Você deixou os livros em ordem... na sua ordem, né?'], ['PAPALECO', 'Amanhã vou sentar naquela poltrona e lembrar de você.']],
  jhow: [['PAPALECO', 'Estou com "Bençabençoe, Migles" na cabeça e não sai mais!'], ['MAMALECA', 'Você e a Pérola não queriam se soltar. Que coisa mais linda.'], ['PAPALECO', 'A Marina e o Jhow são família escolhida a dedo.']],
  nana: [['MAMALECA', 'Tchau, Poços! Tchau, Dinda! A serra vai ficando para trás...'], ['PAPALECO', 'O Silas bateu a cabeça no lustre quando deu tchau. Coitado do lustre!'], ['MAMALECA', 'Uma hora e meia de estrada: dá tempo de um cochilo gostoso.']],
  vovosil: [['PAPALECO', 'A minha mãe chorou um pouquinho no portão. Eu também, mas não conta.'], ['MAMALECA', 'A Lessi correu atrás do carro até a esquina!'], ['PAPALECO', 'Sete horas até Alfenas. Quem conta as vacas do lado direito?']],
  casaedson: [['PAPALECO', 'Ainda estou pensando na charada do Tio Edson. Não me conta a resposta!'], ['MAMALECA', 'A Isabella leva tanto jeito com bicho. Vai ser uma veterinária maravilhosa.'], ['PAPALECO', 'Casa cheia é bom demais. Fiquei até rouco de tanto rir.']],
  decor: [['MAMALECA', 'Eu disse que ia olhar só uma coisinha. Foram duas. Quase três.'], ['PAPALECO', 'Alguém viu onde eu guardei a carteira? Esquece, melhor assim.'], ['MAMALECA', 'A Tia Iraídes tem um bom gosto! Já montei três festas na minha cabeça.']],
  casapetrous: [['PAPALECO', 'O Petrous me desafiou na queda de braço. Vamos mudar de assunto.'], ['MAMALECA', 'A Tia Estela me passou a receita da vitamina. Falta só o liquidificador!'], ['PAPALECO', 'Casa gostosa, né? A gente entra visita e sai família.']],
  kadu: [['MAMALECA', 'A Dudinha deu tchau com as duas mãos. Que menina mais querida!'], ['PAPALECO', 'O KaDu e eu montamos uma torre. Quer dizer, tentamos.'], ['MAMALECA', 'Tem um laço branco na minha bolsa. Deve ser da Dudinha!'], ['PAPALECO', 'Visita boa é assim: a gente já sai com saudade.']],
  academia: [['PAPALECO', 'Amanhã eu não levanto nem o braço. O Tio Petrous não tem dó!'], ['MAMALECA', 'A Tia Estela me ensinou um alongamento. Preciso dormir bem hoje.'], ['PAPALECO', 'A Tia Estela disse que você nasceu para a bola gigante!'], ['MAMALECA', 'Quem treinou mais foi a sua bochecha, de tanto rir.']],
  rayssa: [['MAMALECA', 'A Tia Rayssa ficou no portão dando tchau até a gente entrar.'], ['PAPALECO', 'A Tia Rayssa filmou tudo. Já, já o vídeo chega no celular.'], ['PAPALECO', 'Dez passinhos e já estamos em casa. Que sorte ter vizinho assim!'], ['MAMALECA', 'Esquecemos a mamadeira lá? Tudo bem, é só gritar no muro!']],
  simone: [['MAMALECA', 'Tem um botão e três lantejoulas no banco do carro. Foram as meninas!'], ['PAPALECO', 'Ainda me confundo: quem era a Maíra e quem era a Maiara?'], ['MAMALECA', 'A Laika queria vir junto. Ficou com a sua meia de lembrança.']],
  binho: [['PAPALECO', 'Adeus, prédios! Rumo ao nosso céu cheio de estrelas.'], ['MAMALECA', 'A gargalhada da Tia Carla ainda está ecoando no meu ouvido.'], ['PAPALECO', 'O Binho já mandou doze fotos. E a gente nem saiu de São Paulo!']],
  tia_te: [['MAMALECA', 'Essa história da Tia Tê foi boa, hein? Eu queria mais um capítulo.'], ['PAPALECO', 'Tentei fazer Lumos no farol do carro. Acendeu! Ah, era o botão.'], ['MAMALECA', 'O Fábio te chamou de camisa dez. Olha a responsabilidade!']],
  parque: [['MAMALECA', 'Tem areia no sapato, na meia e, não sei como, na minha bolsa.'], ['PAPALECO', 'Que turma boa! Na próxima a gente leva a bola grande.'], ['MAMALECA', 'Cansou de brincar? Encosta a cabecinha e descansa.']],
  hospital: [['PAPALECO', 'Que corajosa! Hoje você merece colo em dobro.'], ['MAMALECA', 'A Lelê disse que você está ótima. O meu coração agradece.'], ['PAPALECO', 'Caderneta guardada, adesivo colado. Missão cumprida!']],
  distrib: [['PAPALECO', 'O que o tomate foi fazer no banco? Ai, não. O Tio Edson me contaminou!'], ['MAMALECA', 'A Nathalia ficou no portão dando tchau até a gente virar a esquina.'], ['PAPALECO', 'O Guilherme levantou o engradado só para a gente ver. Que exibido!']],
  clube: [['MAMALECA', 'Cabelo molhado, bochecha corada: que tarde boa no clube!'], ['PAPALECO', 'Perdi a conta de quantas vezes a gente desceu no toboágua.'], ['MAMALECA', 'Tem uma toalha faltando... Ah, está enrolada em você!']],
  piscina: [['PAPALECO', 'Cada aula você bate as perninhas mais forte. Que orgulho!'], ['MAMALECA', 'Cheirinho de piscina e cara de soneca. Eu conheço essa combinação.'], ['PAPALECO', 'A Débora disse que você já é da equipe.']],
  musica: [['MAMALECA', 'Ficou com a musiquinha na cabeça? Eu fiquei!'], ['PAPALECO', 'Tum, tum, tá! Agora o volante virou tambor. Só no sinal vermelho, viu?'], ['MAMALECA', 'A Grazy disse que você tem ouvido de artista.']],
  ingles: [['PAPALECO', 'Bye bye, Teacher Luh! Viu? Eu também aprendi.'], ['MAMALECA', 'Car, house, home... Let us go home, my love!'], ['PAPALECO', 'Como se diz "estou com fome" em inglês? Pergunta urgente.']],
  lago: [['PAPALECO', 'O carro está com cheirinho de peixe. Abre um pouquinho a janela!'], ['MAMALECA', 'O Voinho disse que o tucunaré deu uma piscadinha para você.'], ['PAPALECO', 'Hoje o peixe ganhou. Na próxima a gente traz mais minhoca.']]
};

// ---------- falas fixas do jogo que ganham versões diferentes ----------
// chave: a frase original; valor: outras formas de dizer. Também saem sem repetir.
const VARIACOES = {
  'Um abraço bem apertado! Lilívia suspirou de felicidade.': ['Colo! A Lilívia encaixou a cabecinha no ombro e ficou ali.', 'Abraço demorado, daqueles que consertam o dia.', 'A Lilívia agarrou a sua blusa e não quis mais soltar.', 'Coração com coração: tum-tum, tum-tum.', 'Um cheirinho no pescoço e um sorriso de volta.', 'O mundo lá fora pode esperar. Agora é hora de colo.'],
  'Dentinhos limpos! Lilívia mostrou o sorrisão.': ['Escova pra cá, escova pra lá: os dentinhos estão brilhando!', 'Enxágua e... pronto! Bafinho de menta.', 'Um por um, todos os dentinhos ganharam faxina.', 'A espuma virou bigode. A Lilívia adorou o novo visual!', 'Os bichinhos da cárie foram embora chorando.'],
  'Que banho gostoso! Lilívia está cheirosinha e limpinha.': ['Splash! Metade da água ficou no chão, mas ela está limpinha.', 'O patinho também tomou banho e pediu bis.', 'Toalha quentinha, cabelo molhado e cheirinho de sabonete.', 'Dedinhos enrugados, coração feliz. Banho aprovado!', 'Lavou atrás da orelha, entre os dedinhos e até a sujeirinha escondida.'],
  'Hora do banho! A água está morninha.': ['Testei a água com o cotovelo: está perfeita!', 'Patinho, sabonete e toalha: tudo pronto para o banho!', 'Chuá, chuá! A banheira está chamando.'],
  'Hora do banho de espuma!': ['Hoje a espuma vai fazer até castelo!', 'Quem quer barba de espuma? Pro banho!', 'Shampoo, patinho e muita bagunça: hora do banho!'],
  'Lilívia já está cheirosinha, não precisa de banho agora!': ['De novo? Ela ainda está com cheirinho do último banho!', 'Limpinha, limpinha! O banho pode ficar para mais tarde.'],
  'Fez cocô? Então vai direto para o banho! A água está morninha.': ['Operação emergência: do bumbum direto para a banheira!', 'Isso aqui lencinho não resolve. Banho já!'],
  'Eita! Que cheirinho... A Lilívia chorou e levantou as perninhas. Hora de trocar!': ['Fung, fung... Alguém aqui fez uma surpresinha!', 'O nariz do Papaleco nunca erra: tem cocô nessa fralda!', 'Perninhas para o alto, que lá vem fralda nova!'],
  'Roupinha trocada! Lilívia gira pra mostrar o vestido novo.': ['Roupa limpinha! Agora sim, pronta para aprontar.', 'Desfile na sala: a Lilívia mostrou o look completo.', 'Trocou, ajeitou o laço e deu uma voltinha.'],
  'Lilívia brinca de Teletubbies! Oh-oh! Abraço em todo mundo!': ['Os Teletubbies apareceram para dizer oi! Oh-oh!', 'Quatro amigos coloridos e um abraço bem grandão no meio.', 'Tchau, tchau, Teletubbies! Ih, eles voltaram. Mais um abraço!', 'Rolaram na graminha de faz de conta até cansar.'],
  'Lilívia faz a Minnie e o Mickey darem tchauzinho!': ['A Minnie perdeu o laço e a Lilívia ajudou a achar.', 'O Mickey convidou todo mundo para um piquenique no tapete.', 'A Minnie e o Mickey dançaram, e a Lilívia foi o par dos dois.', 'Hoje a Minnie é a professora e o Mickey esqueceu a lição.'],
  'Lilívia empilhou os blocos coloridos... um, dois, três, quatro... Uuuui, a torre caiu! Vamos de novo?': ['Um castelo de blocos com porta para o ursinho entrar!', 'Azul em cima do amarelo, vermelho em cima do azul... Cabum! Que delícia derrubar.', 'Hoje os blocos viraram ponte, e o carrinho passou por baixo.', 'A torre ficou mais alta que o joelho! Recorde da casa.'],
  'Música! Lilívia começou a dançar!': ['Aumenta o som que ela quer dançar!', 'O tapete da sala virou pista de dança.', 'Ela ouviu a primeira nota e já balançou.'],
  'Lilívia rebolou, girou e riu muito!': ['Passinho para um lado, tombo para o outro. Foi lindo!', 'Inventou uma dança nova. Ainda não tem nome.'],
  'Que dancinha linda! Todo mundo bateu palmas!': ['Show completo! O Papaleco pediu autógrafo.', 'Que ritmo! A plateia, que era o sofá, ficou de pé.'],
  'Comeu tudinho e ficou satisfeita.': ['Raspou o potinho e ainda olhou para ver se tinha mais.', 'Barriga cheia, coração contente!', 'Nham! Agora a visita pode continuar.'],
  'Fralda trocada ali mesmo, com lencinho e pomadinha. Passou o choro!': ['Troca-relâmpago! Ninguém nem percebeu.', 'A bolsa da mamãe tem tudo. Fralda nova e pronto!'],
  'Ainda não tem dentinhos pra escovar. Só gengivinha!': ['Por enquanto é só limpar a gengiva com o paninho.', 'Dentinho ainda não apareceu. Olha essa gengivinha!'],
  'De volta ao lar! Lilívia se divertiu muito no passeio.': ['Pé cansado, coração cheio: que passeio bom!', 'Voltou contando tudo o que viu pelo caminho.', 'Casa! O melhor de sair é ter para onde voltar.'],
  'Bebezinha ainda não toma açaí: ela só olhou a Tia Nany montar a tigela.': ['Açaí ainda não pode! Mas olhar a Tia Nany trabalhar é de graça.'],
  'A Lilívia ainda é bebezinha: cheirou, fez carinha de curiosa e ganhou a mamadeira.': ['Isso é para quando crescer! Por enquanto, um leitinho morninho.', 'Cheirou, arregalou os olhos e preferiu a mamadeira.', 'Comidinha ainda não, mas a mamadeira desceu que foi uma beleza.'],
  // chegadas
  'Lilívia chegou em casa! O Papaleco e a Mamaleca abriram os braços.': ['Toc, toc! Quem é? É a dona da casa!', 'A porta abriu e o abraço já estava pronto.', 'Chegou! O Papaleco correu e a Mamaleca chegou primeiro.', 'Casa cheia de novo. Assim que é bom!'],
  'Bem-vinda ao meu consultório, filha! Duas poltronas: uma é minha e hoje a outra é sua.': ['Pode entrar, doutora Lilívia. A sua poltrona está esperando.', 'Hoje não tem hora marcada: o horário é todo nosso.', 'Que bom te ver aqui! Os livros estavam perguntando por você.', 'Entra devagarinho... Aqui até o silêncio conversa com a gente.'],
  'Lilívia! Que bom que você veio! Vem cozinhar com a vovó? Hoje a Cozinha da Edna está de portas abertas!': ['Olha quem chegou! O forno está ligado e o avental pequeno está lavado.', 'Ouvi a buzina e já pus a forma na mesa. Entra, minha linda!', 'Wandinho, larga essa vara! A nossa neta chegou!', 'Chegou na hora certa: o bolo acabou de crescer.'],
  'Seja bem-vinda ao Bar do Zé Soldado, Lilívia! Aqui o seu Biso trabalhava, sabia? Hoje a Tia Edilene toca o balcão.': ['Abre caminho, gente! Chegou a freguesa mais querida do bar!', 'Olha ela! Magal, tira o cotovelo do balcão, que temos visita!', 'Entra, meu bem. O seu lugar é aquele ali, onde o Biso ficava.', 'Hoje o bar está em festa: a Lilívia chegou!'],
  'Brrum! O Miguel e a Rafa estão fazendo as coxinhas do dia, as melhores da cidade!': ['Chegou na hora boa! A panela está quente e a massa está no ponto.', 'Rafa, olha quem veio! Separa a coxinha mais bonita!', 'Sentiu o cheirinho lá da esquina, foi?', 'Hoje tem encomenda grande e uma ajudante especial!'],
  'Dindinha Naná chegou! A Aninha e a Malu estavam esperando a Lilívia pra brincar!': ['Chegaram! As meninas ouviram o carro e já desceram correndo.', 'A Aninha fez um cartaz de boas-vindas e a Malu corrigiu as letras.', 'Meninas, a Lili chegou! Ih, já estão todas no tapete.'],
  'Que saudade, Lilívia! Hoje a Aninha e a Malu estão com a mãe delas, então o colo é todo seu.': ['As primas estão com a mãe delas hoje, mas deixaram beijo e um desenho.', 'Casa mais quietinha hoje: as meninas estão com a mãe. Vem com a Dinda!'],
  'Oi, Lilívia! A Tia Tê está de uniforme da Grifinória hoje! Quer ouvir uma história? Tenho 100 pra escolher!': ['Alohomora! Pronto, a porta abriu. Entra, bruxinha!', 'A coruja avisou que você vinha. Já separei três livros!', 'Fábio, abaixa a televisão! A Lilívia chegou!', 'Cem histórias e uma ouvinte especial. Qual vai ser hoje?'],
  'O Alfenas Tênis Clube! A Lilívia ama esse lugar: olhou a piscina e já abriu o maior sorriso. O Benício e a Pérola também vieram!': ['Sol, piscina e a turma toda: o Benício já está de boia e a Pérola de óculos!', 'Protetor passado! O Benício e a Pérola já estão chamando da borda.', 'Dia de Alfenas Tênis Clube! Até o picolé está animado.', 'A Lilívia viu a água azul e já começou a balançar as perninhas.'],
  'Bem-vinda à aula de natação, Lilívia! Aqui é a professora Débora. Vamos bater as perninhas?': ['Olha quem trouxe a touca mais linda! Vamos para a água?', 'A piscina está quentinha e o patinho já entrou. Só falta você!', 'Hoje a aula tem argola, bolha e muita risada.', 'Mais um dia de nadadora! Pronta?'],
  'Que bom te ver! Eu sou a professora Grazy. Hoje vamos fazer música juntas!': ['Chegou a nossa artista! Os instrumentos estavam afinando para você.', 'Entra no ritmo: um pé, outro pé... tchá!', 'Hoje eu trouxe uma música que combina com o seu sorriso.', 'Escolhe um instrumento, que hoje quem começa é você!'],
  'Hello, Lilívia! I am Teacher Luh. Hoje vamos aprender palavrinhas em inglês. Ready?': ['Good to see you! Que bom ver você! Let us play!', 'Welcome back! Hoje tem palavra nova e jogo.', 'Hi, hi, hi! Quem está pronta diz: "I am!"', 'Look who is here! A minha aluna preferida!'],
  'Ho-ho-hô! Quem chegou na distribuidora? A sobrinha-neta mais linda do mundo! Bem-vinda, Lilívia!': ['Ho-ho-hô! Para tudo! Descarrega o carinho primeiro!', 'Chegou entrega especial: uma Lilívia, frágil, manusear com beijo!', 'Edinho, Guilherme, Nathalia! Venham ver quem chegou! Ho-ho-hô!', 'Eu estava aqui rindo sozinho. Agora tenho companhia!'],
  'Minha netinha chegou! Entra, que a casa está arrumadinha e as plantas todas regadas.': ['Sete horas de estrada! Vem, que o colo da vovó descansa qualquer viagem.', 'Ivo, abre o portão! A nossa neta chegou!', 'Já fiz lanche, já arrumei a cama e já chorei de alegria.', 'A Lessi latiu e eu soube na hora: é a Lilívia!'],
  'Olha quem chegou em Poços! Entra, meu amor, que as meninas já estão fantasiadas te esperando.': ['Cuidado com o alfinete no tapete! Entra, meu amor!', 'Maíra! Maiara! Solta a cola quente, que a Lilívia chegou!', 'A Laika está na janela desde cedo esperando por você.', 'Que visita boa! Hoje a casa está com cheiro de bolo e tecido novo.'],
  'Vem cá, meu amor! Que saudade desse abraço.': ['Subiu de elevador? Então merece um abraço de boas-vindas!', 'Olha quem chegou em São Paulo! Vem, que o tio estava contando os dias.', 'O interfone tocou e o meu coração também!'],
  'Chegou a escorpiana mais linda do zodíaco! Pode sentar que a casa é sua.': ['Eu senti! Uma vibração no ar... e o cheirinho de fralda limpa.', 'As estrelas disseram "visita boa" e eu já pus música!', 'Entra dançando, que aqui a energia é alta!'],
  'Lilívia! A Lelê estava com saudade! Quer brincar de médica comigo? O Leone também veio ajudar.': ['Olha quem veio! Leone, pega os adesivos bons!', 'Que carinha boa! Hoje é consulta ou é passeio?', 'Já aqueci o estetoscópio, para não dar frio na barriga.', 'Entra, querida! O ursinho está na sala de espera.'],
  'Ai, que alegria! A minha bisneta mais linda chegou! Olha o Biso ali no quadro, sorrindo pra você.': ['Deus seja louvado, olha quem veio! Entra, minha flor.', 'Eu estava rezando e a campainha tocou. Era você!', 'Chega mais perto da Bisa, que eu quero esse beijo.', 'As panelas já estavam sentindo a sua falta!'],
  'Bençabençoe, Migles!': ['Bençabençoe, Migles! Entra, afilhada!', 'Migles! Bençabençoe! Que saudade!', 'Bençabençoe, bençabençoe, Migles!', 'Olha a Migles aí! Bençabençoe!'],
  'Mengoooo!': ['Mengooo! Ah, é a minha neta! Mengo duas vezes!', 'É gol? Não, é melhor: é a Lilívia!', 'Uma vez Flamengo... oi, meu amor!'],
  // carro
  'Chegamos!': ['Prontinho, chegamos!', 'Freio de mão puxado: chegamos!']
};
// quando a mesma ação é repetida, o texto muda. {o} = "o Tio Bruno", {O} = "O Tio Bruno"
Object.assign(VARIACOES, {
  'O Leone ensinou: "Lavar as mãos é o superpoder mais importante!" E mostrou como esfregar com espuma.': ['Fizeram bolhas enormes e a Lilívia tentou pegar todas.', 'Esfrega a palma, esfrega os dedinhos... e o Leone cantou desafinado.', 'A torneira fez chuá e ela bateu a mão na água. Molhou o doutor!'],
  'Tum-tum, tum-tum. A Lilívia ouviu o próprio coração e ficou de boca aberta.': ['O Leone colocou o aparelho nela: tum-tum! Ela procurou de onde vinha.', 'Primeiro o coração do Leone, depois o dela. O dela é mais apressadinho!', 'Ela falou dentro do estetoscópio: "bá!". O Leone quase caiu para trás.'],
  'A Lilívia colou um curativo no dedo do Leone. Operação um sucesso.': ['Desta vez o curativo foi parar no nariz do Leone. Ficou ótimo.', 'Ela colou três curativos no mesmo braço. Paciente muito bem cuidado!', 'O curativo grudou na mãozinha dela e ninguém conseguia tirar. Que risada!'],
  'A Lilívia examinou a barba do Leone com muita atenção... e puxou.': ['Ela passou a mão na barba e fez careta: pinica!', 'O Leone escondeu o rosto e apareceu de novo. A barba fez cosquinha.', 'Ela achou um fiapo de algodão na barba e guardou como tesouro.'],
  '"Braços pra cima!" O Leone puxou o alongamento e a Lilívia caiu sentada.': ['"Toca o pé!" Ela tocou o pé do Leone. Também vale.', 'Um, dois, três... o Leone contou e ela só bateu palmas.', 'O Leone fez um polichinelo e ela gargalhou até soluçar.'],
  'A Lilívia fez cafuné no ursinho e cobriu com uma mantinha. "Pronto, dodói passou."': ['Ela deu a mamadeira de brinquedo para o ursinho. Alta liberada!', 'O ursinho ganhou um curativo na orelha e um cheirinho.', 'Ninou o ursinho na maca até ele "dormir". Silêncio no consultório!'],
  'A Lelê colou um adesivo de estrelinha na camiseta da Lilívia.': ['Hoje o adesivo é de foguete. Ela já quer mostrar para todo mundo.', 'A Lelê colou um adesivo na testa e a Lilívia colou outro na Lelê.', 'Adesivo de gatinho! Ela olhou, descolou e colou na mamãe.'],
  'Encostada na régua... cresceu mais um pouquinho! A Lelê comemorou.': ['Ela ficou na ponta do pé para parecer maior. A Lelê viu tudo!', 'A girafa da parede marcou: mais um dedinho de altura!', 'Na hora de medir, ela resolveu sentar. Vamos de novo!'],
  'A Lelê deu colo e um beijo que cura tudo.': ['No colo da Lelê, ela brincou com o crachá como se fosse um tesouro.', 'A Lelê girou devagarinho com ela no colo. Parecia um carrossel.', 'Deitou a cabeça no ombro da Lelê e ficou quietinha, só olhando.']
});
const DE_NOVO = {
  C: ['Mais um! {O} abraçou de novo, e a Lilívia se derreteu.', 'Carinho não tem limite: {o} fez tudo outra vez, mais devagar.', '{O} caprichou no dengo, e a Lilívia fechou os olhinhos.', 'De novo? Claro! {O} nem esperou pedir.', 'A Lilívia se aninhou e {o} ficou quietinho, só aproveitando.|A Lilívia se aninhou e {o} ficou quietinha, só aproveitando.', 'Um beijinho aqui, outro ali... {O} perdeu a conta.', 'A Lilívia encostou o rostinho e {o} suspirou de amor.', 'Esse carinho já é uma tradição entre a Lilívia e {o}.'],
  B: ['Outra rodada! Dessa vez {o} inventou um jeito novo de brincar.', '{O} fez tudo mais engraçado, e a Lilívia riu até soluçar.', 'De novo! {O} errou de propósito só para ouvir a risada.', 'A Lilívia já sabia o que vinha e riu antes da hora.', '{O} fez suspense... mais suspense... e a risada explodiu!', 'A brincadeira mudou de regra no meio. Ninguém reclamou!', 'Agora foi a Lilívia que comandou, e {o} obedeceu.', 'A gargalhada foi tão alta que o vizinho riu também.'],
  A: ['Mais uma vez, e mais rápido! {O} quase perdeu o fôlego.', '{O} pediu um minutinho de descanso. A Lilívia deu cinco segundos.', 'De novo, com ainda mais bagunça! O tapete saiu do lugar.', 'Um, dois, três e... já! {O} e a Lilívia não pararam mais.', 'Energia ela tem de sobra! {O} é que precisou sentar.', 'Dessa vez foi recorde! {O} comemorou de braços para cima.', 'Bochecha vermelha, cabelo em pé: isso é que é brincar!', '{O} disse "só mais uma". Foram três.'],
  F: ['Mais um pouquinho! {O} adora ver a Lilívia comer bem.', 'Repetiu o prato! {O} ficou todo orgulhoso.|Repetiu o prato! {O} ficou toda orgulhosa.', 'Nham! Sobrou só a colher, bem limpinha.', '{O} fez aviãozinho com a colher. Pouso perfeito!', 'Um tantinho na boca, um tantinho na roupa. Tudo certo!', '{O} perguntou se estava bom. O pratinho vazio respondeu.'],
  S: ['Agora a Lilívia já sabia uma parte e quis mostrar.', '{O} ensinou de novo, com calma, e hoje saiu melhor ainda.', 'Olhinhos atentos: a Lilívia não perdeu nenhum detalhe.', '{O} descobriu um jeito novo de explicar. Funcionou!', 'A Lilívia prestou tanta atenção que até franziu a testa.', '{O} falou: "Essa menina aprende rápido!"', 'Cada vez que repetem, a Lilívia repara numa coisa diferente.', 'Aprender com {o} é brincar com outro nome.'],
  R: ['Silêncio gostoso... {O} diminuiu a voz e o mundo também.', 'A Lilívia respirou fundo e relaxou de vez.', '{O} embalou de levinho, como se o tempo não existisse.', 'Olhinhos pesados... Que descanso bom.', 'Paz: é isso que {o} e a Lilívia têm quando ficam juntos.|Paz: é isso que {o} e a Lilívia têm quando ficam juntas.', 'Um suspiro comprido, e o corpinho ficou molinho.']
};
