'use strict';
// ===== Os irmãos do Papaleco (Tio Matheus e família, Tio Agnaldo), os imprevistos divertidos e os bordões =====

// ---------- as pessoas ----------
Object.assign(PEOPLE, {
  matheus: { skin: '#d9a27e', hair: '#241a16', style: 'short', beard: 'rala', top: '#9fb5a6', gola: 'polo', bottom: '#46506a', shoe: '#4a3a30', gordo: true, nm: 'TIO MATHEUS', wave: true, sz: 1.18 },
  amalia: { skin: '#f0c6ac', hair: '#8a6440', mecha: '#c49a66', style: 'bob', top: '#eeece8', estampa: 'piedepoule', gola: 'v', bottom: '#2c2c36', shoe: '#3a2a30', glasses: '#9fb4c8', gordo: true, nm: 'TIA AMÁLIA', wave: true, sz: 0.86 },
  mary: { skin: '#eec3a6', hair: '#2a1b18', style: 'long', top: '#b0a290', estampa: 'cobra', jaqueta: '#1c1a22', ml: true, bottom: '#2a2a38', shoe: '#e8e8ec', glasses: '#5a3420', gordo: true, nm: 'MARY', wave: true, sz: 0.96 },
  luna: { custom: 'luna', nm: 'LUNA' },
  napoliana: { skin: '#c8906a', hair: '#231814', style: 'bun', top: '#8cb4e4', gola: 'quadrada', semManga: true, skirt: true, longo: true, bottom: '#8cb4e4', shoe: '#c89a70', wave: true, nm: 'TIA NAPOLIANA', sz: 0.95 },
  marcio: { skin: '#bc825c', hair: '#66666c', style: 'short', top: '#c4d6ee', gola: 'polo', bottom: '#1e1e24', bermuda: true, gordo: true, shoe: '#3a2a22', nm: 'TIO MÁRCIO', sz: 1.14 },
  leticia: { skin: '#d49a74', hair: '#1e1412', style: 'curly', top: '#d8202c', babado: true, semManga: true, skirt: true, bottom: '#d8202c', wide: true, shoe: '#e0c090', wave: true, nm: 'LETÍCIA', sz: 1.02 },
  larissa: { skin: '#dca680', hair: '#2a1a14', style: 'rabo', top: '#f8f6f0', gola: 'quadrada', semManga: true, bottom: '#eef0f6', listras: '#7a98c4', cheinha: true, shoe: '#e8e8ec', wave: true, nm: 'LARISSA', sz: 0.98 },
  anaalice: { skin: '#f0c8aa', hair: '#8a5c34', style: 'rabo', top: '#6a1c34', babado: true, skirt: true, bottom: '#dcbcb4', tutu: true, shoe: '#d8303a', wave: true, nm: 'ANA ALICE', sz: 0.95 },
  ro: { skin: '#e8bc9c', hair: '#1e1412', style: 'long', top: '#9fb2c4', gola: 'v', bottom: '#38384a', shoe: '#5a3a3a', glasses: '#4a2a2a', apron: '#f4a6c0', wave: true, nm: 'TIA RÔ', sz: 0.94 },
  ju: { skin: '#d8a882', hair: '#3a2a22', style: 'short', entradas: true, glasses: '#24242c', top: '#dfe4ee', gola: 'camisa', bottom: '#46506a', shoe: '#3a2a22', alto: true, magro: true, wave: true, nm: 'TIO JU', sz: 1.14 },
  pedrao: { skin: '#eec4a4', hair: '#241814', style: 'short', top: '#f8f8fc', semManga: true, bottom: '#f8f8fc', bermuda: true, shoe: '#c8202c', estampa: 'basquete', prop: 'bola', magro: true, puxado: true, sobAlta: true, wave: true, nm: 'PEDRÃO', sz: 1.07 },
  regiane: { skin: '#d8a078', hair: '#5a3a28', style: 'rabo', top: '#22262e', stripe: null, bottom: '#22262e', bermuda: true, meiao: '#f4f4f8', shoe: '#b8bcc8', viseira: '#a8e040', medalha: true, wave: true, nm: 'REGIANE' },
  dede: { skin: '#d8a078', hair: '#1c1410', style: 'topete', beard: 'cheia', top: '#3c4a6c', estampa: 'xadrez', gola: 'camisa', bottom: '#2a4a80', shoe: '#6a4428', oculosEscuros: '#22262e', boiadeiro: '#f0dcae', muscle: 1, nm: 'TIO DEDÊ', wave: true, sz: 0.9 },
  agnaldo: { skin: '#e6b08c', hair: '#4a3326', style: 'topete', beard: 'rala', top: '#f6f6fa', gola: 'camisa', bottom: '#232844', short: true, shoe: '#e8e8ec', cordao: true, plug: true, prop: 'copo', broad: true, nm: 'TIO AGNALDO', wave: true, sz: 1.18 }
});
Object.keys(PEOPLE).forEach(id => { ID_DE[(PEOPLE[id].nm || '').toUpperCase()] = id; }); ID_DE['PEDRINHO'] = 'pedro';
// a cachorrinha Luna: pequena, marrom clarinho (x, y = pé)
function drawLuna(c, x, y, t) {
  x = Math.round(x); y = Math.round(y); const rabo = (t >> 2) & 1, C = '#cf9c68', CL = '#e8c090', CE = '#a8764a', K = '#2a2028';
  R(c, x - 8, y - 10 - rabo, 2, 4, C); R(c, x - 9, y - 11 - rabo, 2, 2, CL);                        // rabo
  R(c, x - 6, y - 8, 10, 5, C); R(c, x - 5, y - 8, 7, 1, CL); [-6, -3, 1, 4].forEach(a => R(c, x + a, y - 3, 2, 3, a % 2 ? CE : C));
  R(c, x + 1, y - 15, 9, 8, C); R(c, x, y - 16, 3, 5, CE); R(c, x + 8, y - 16, 3, 5, CE); R(c, x + 3, y - 15, 5, 1, CL);   // cabeça e orelhas
  R(c, x + 4, y - 10, 5, 3, CL); R(c, x + 3, y - 12, 1, 2, K); R(c, x + 7, y - 12, 1, 2, K); R(c, x + 5, y - 10, 2, 1, K);
  R(c, x + 5, y - 7, 2, 1, '#f68a9a'); R(c, x + 2, y - 8, 7, 1, '#e8506a');                          // linguinha e coleira
}
const desenhaBicho = id => ({ laika: drawLaika, lessi: drawLessi, luna: drawLuna, magal: drawMagal })[id];

// ---------- quem são nas conversas ----------
const NOVOS_QUEM = {
  'TIA RÔ': ['a', 'Tia Rô', 'carinho'], 'TIO JU': ['o', 'Tio Ju', 'papo'], 'PEDRÃO': ['o', 'Pedrão', 'riso'], 'TIO MATHEUS': ['o', 'Tio Matheus', 'riso'], 'TIA AMÁLIA': ['a', 'Tia Amália', 'carinho'], 'MARY': ['a', 'Mary', 'papo'], 'LUNA': ['a', 'Luna', 'carinho'], 'TIO AGNALDO': ['o', 'Tio Agnaldo', 'riso'], 'TIO DEDÊ': ['o', 'Tio Dedê', 'papo'], 'ANA ALICE': ['a', 'Ana Alice', 'carinho'], 'REGIANE': ['a', 'Regiane', 'papo'], 'TIA NAPOLIANA': ['a', 'Tia Napoliana', 'carinho'], 'TIO MÁRCIO': ['o', 'Tio Márcio', 'riso'], 'LETÍCIA': ['a', 'Letícia', 'carinho'], 'LARISSA': ['a', 'Larissa', 'riso']
};
Object.assign(QUEM, NOVOS_QUEM); FIGURAS.push(...Object.keys(NOVOS_QUEM));
LIGAR.push('TIO MATHEUS', 'TIA AMÁLIA', 'MARY', 'TIO AGNALDO', 'TIO DEDÊ', 'ANA ALICE', 'REGIANE', 'TIA NAPOLIANA', 'TIO MÁRCIO', 'LETÍCIA', 'LARISSA', 'TIA RÔ', 'TIO JU', 'PEDRÃO');
Object.assign(SEGREDOS, {
  'TIA RÔ': 'Segredo de confeiteira: antes de pôr no forno, eu penso em quem vai comer. Hoje pensei em você.',
  'TIO JU': 'Um segredo de gente alta: eu vejo tudo o que está em cima da geladeira. Inclusive os docinhos.',
  'PEDRÃO': 'Vou te contar: antes do arremesso eu respiro fundo e olho só para o aro. Funciona!',
  'TIO MATHEUS': 'Quer saber um segredo? Quando o seu pai me contou que você ia chegar, eu fingi que era um cisco no olho.',
  'TIA AMÁLIA': 'Um segredo de tia: eu guardo uma foto sua bem na frente, onde eu vejo todo dia.',
  'MARY': 'Não conta para ninguém: eu treino dancinha com a Luna de plateia.',
  'LUNA': '(A Luna trouxe o brinquedo preferido e deixou no seu colo. Esse ela não empresta para ninguém.)',
  'TIO DEDÊ': 'Um segredo de trilheiro: o lugar mais bonito que eu achei de moto, um dia eu vou te mostrar.',
  'ANA ALICE': 'Um segredo de bailarina: antes de entrar no palco eu penso em uma coisa boa. Hoje vou pensar em você.',
  'REGIANE': 'Vou te contar o meu truque de corrida: quando cansa, eu lembro de quem me espera na chegada.',
  'TIA NAPOLIANA': 'Um segredo de tia: eu rezo por você toda noite, junto com as minhas meninas.',
  'TIO MÁRCIO': 'Não espalha: eu faço cara de bravo, mas com criança eu derreto igual sorvete.',
  'LETÍCIA': 'Vou te contar: quando você crescer, o meu guarda-roupa é seu para experimentar.',
  'LARISSA': 'Segredo de prima: eu sou a melhor no esconde-esconde porque conto devagar e espio.',
  'TIO AGNALDO': 'Vou te contar: a roupa mais bonita da loja eu já separei. É para a sua primeira festa de peão.'
});
const NOVAS_FALAS = {
  'TIA RÔ': `Que alegria ter você aqui! Franca ficou mais bonita.
Chegou na hora certa: o bolo acabou de sair do forno.
Fazer bolo é o meu jeito de dar abraço.
Primeiro a farinha, depois os ovos, e o amor vai o tempo todo.
Bolo de nozes com chantili: esse é o campeão da casa.
Quer lamber a colher? Segredo nosso.
O Pedrão é o meu provador oficial. Nunca reprovou nenhum.
Vem cá deixar a tia cheirar esse cabelinho.
O Ju diz que ajuda na cozinha. Ajuda a comer.
Guardei um pedacinho para o Papaleco. Se o Pedrão não achar primeiro.
Tem cheiro de baunilha na casa inteira.
Manda um beijo para a sua mamãe. Com cobertura.
Cada ano o meu menino fica maior, e eu continuo chamando de menino.
Na escola eu sou a professora. Aqui eu sou a tia coruja.
Hoje corrigi uma pilha de provas. Mereço um pedaço de bolo.
Meus alunos iam adorar te conhecer.
Quem ensina também aprende. Com você eu aprendo a ir devagar.
Bolo e história: a melhor aula que existe.
Deus te abençoe, minha linda.
24+|Me ajuda a pôr as nozes em cima? Uma para o bolo, uma para a gente.
n|O forno já desligou. Agora é hora de soninho.`,
  'TIO JU': `Olha quem veio! Cuidado, que daqui de cima eu vejo tudo.
Quer ver o mundo do alto? Sobe aqui no meu ombro.
Aqui em casa lâmpada quem troca sou eu, sem escada.
Franca é a terra do sapato e do basquete. Os dois a gente leva a sério.
Fui ver o jogo com o Pedrão e voltei sem voz.
A Rô faz o bolo e eu faço o café. É uma sociedade justa.
Sou magro assim, mas como bolo todo dia. Ninguém entende.
O Pedrão está quase me alcançando. Quase!
Seu pai precisa vir ver um jogo no Pedrocão.
Dirigir até Alfenas é longe, mas a saudade encurta.
Deixa eu ajeitar os óculos para te ver melhor. Ah, cresceu!
Aqui tem abraço comprido, do tamanho do braço.
Se a bola for para o telhado, eu pego.
Volta sempre. A porta é alta, mas está sempre aberta.
24+|Vamos contar as cestas do Pedrão? Uma, duas, três... muitas!
n|Silêncio que o jogo acabou. Hora de apagar a luz.`,
  'PEDRÃO': `Oi, Lilívia! Chegou a minha torcedora preferida!
Aqui em casa é Franca Basquete, sempre!
Quer ver o meu arremesso? Olha só. Cesta!
Quando você nasceu eu tinha quatorze anos. Faz tempo, hein?
Hoje eu treinei muito. Agora quero bolo.
A bola é grande, mas você aprende. Eu te ensino.
Quando o time joga, eu grito o jogo inteiro.
O meu pai é alto, mas eu chego lá.
Minha mãe faz o melhor bolo de Franca. Pode confiar.
Guardei um lugar para você no ginásio.
Toca aqui! Isso, campeã!
Vou te dar um abraço de time: apertado.
Essa camisa dá sorte. Quer uma igual?
Gostei da visita. Fica mais um pouco.
24+|Bate palma comigo: Fran-ca! Fran-ca!
n|Jogador dorme cedo. Amanhã tem treino.`,
  'TIO MATHEUS': `Cadê a sobrinha do tio? Achei! Do tamanho de um saco de ração pequeno!
O meu irmão está cuidando bem de você? Se não estiver, me avisa que eu puxo a orelha.
Hoje vendi um tratador tão grande que cabia você e a Luna dentro.
Sabe o que é um tratador? É onde o bicho come sem precisar pedir. Igual casa de vó.
Aqui em casa abraço é em tamanho família.
Sou gerente lá na loja. Aqui em casa quem manda é a Amália.
A Luna está com ciúme. Vem cá, Luna, tem colo para as duas!
Seu pai e eu somos irmãos. Ele ficou com a conversa e eu fiquei com a fome.
Trabalhei o dia todo. Agora só quero sofá e sobrinha.
Posso te ensinar a vender? Primeiro um sorriso. Pronto, já aprendeu!
O churrasco sai no domingo. Traz o Papaleco, mas não deixa ele falar muito.
Quer ver o tio forte? Levanto você, a Luna e o controle da televisão.
A Mary diz que as minhas piadas são antigas. São clássicas!
Liguei para saber da fazenda de um cliente e ele só perguntou de você.
Que bochecha! Essa aí não precisa de tratador, está muito bem tratada.
Volta sempre, que a casa do tio é sua também.
24+|Me ajuda a contar os parafusos? Um, dois, três... muitos! Perfeito.
n|Fala baixo que a Luna já dormiu. E o tio está quase.`,
  'TIA AMÁLIA': `Ai, que fofura! Vem cá deixar a tia apertar!
Pode sentar aqui pertinho. No meu colo sempre cabe.
Eu pisquei e você cresceu mais um pouco. Para com isso!
Quer um lanchinho? Aqui ninguém sai sem comer.
Olha o meu óculos. Quer pôr? Ficou uma secretária!
Sou pequena de altura e grande de abraço.
O Matheus é o grandão, mas quem pega o pote lá em cima sou eu, com o banquinho.
A Mary tinha o seu tamanho outro dia mesmo. Hoje pega a minha roupa emprestada.
A Luna manda na casa. Nós só moramos aqui.
Passei um batom. Quer um beijo marcado na bochecha?
Se o seu pai não te trouxer mais vezes, eu vou buscar.
Que laço lindo! Quem escolheu? Aposto que foi a Mamaleca.
Senta que eu vou contar as novidades. É coisa de meia hora, ou três.
Essa risadinha melhora o meu dia inteiro.
Tirei uma foto sua. Aliás, tirei trinta. Alguma ficou boa!
Aqui é casa de família grande e coração maior ainda.
24+|Me ajuda a arrumar a mesa? Você leva o guardanapo e eu levo o resto.
n|Está tarde, hein? Deita aqui que a tia faz cafuné.`,
  'MARY': `Prima! Vem tirar uma foto comigo, faz biquinho!
Deixa eu te mostrar uma música. Mas balança junto, tá?
O meu pai conta a mesma piada três vezes. Ri na primeira para ajudar.
Quer usar o meu óculos? Ficou muito chique!
A Luna é a minha irmã de quatro patas.
Estou fazendo dever. Quer dizer, estava. Agora estou brincando com você.
Vou te ensinar uma dancinha. São só dois passos. Tá, um.
Posso pentear o seu cabelo? Prometo não fazer doze trancinhas. Só onze.
Quando você crescer, a gente passeia no centro e toma sorvete.
Minha mãe tirou foto da gente. De novo. E mais uma.
Eu era a neném da casa. Agora dividi o cargo com você e com a Luna.
Guardei um esmalte clarinho para a sua primeira unha pintada.
Cuidado, que a Luna gosta de roubar meia!
Se precisar de um segredo bem guardado, estou aqui.
Você ri e eu rio. Para, que eu não consigo parar!
Tem fone de ouvido? Um lado é seu, o outro é meu.
36+|Me conta: qual é a sua cor preferida hoje? Ontem era outra!
n|Era para eu estar dormindo. Shh, não conta para a minha mãe!`,
  'LUNA': `Au, au! (A Luna correu até a porta abanando o corpo inteiro.)
(A Luna cheirou o seu pé e deu um espirro bem pequenininho.)
(Ela deitou de barriga para cima, esperando carinho.)
Au! (Ela trouxe uma meia de presente. A meia é de outra pessoa.)
(A Luna lambeu a sua mãozinha, cosquinha na certa.)
(Ela deu três voltinhas e se enrolou igual um pãozinho.)
(A Luna levantou uma orelha só, prestando atenção em você.)
(Ela pegou a bolinha e saiu correndo. Devolver não estava no combinado.)
Au, au, au! (O carteiro passou. Ela avisou a rua toda.)
(A Luna sentou bem bonitinha. Deve ter cheiro de petisco por aí.)
(Ela encostou o focinho gelado na sua bochecha.)
(A Luna latiu para o espelho e depois fingiu que não foi ela.)
(Ela se esticou inteira e bocejou fazendo um barulhinho.)
(A Luna pulou no sofá e olhou para os lados: ninguém viu.)
(Ela ficou do seu lado, pequenininha e muito importante.)
(A Luna fez aquele olhar. Ninguém resiste ao olhar.)
12+|(Você chamou "Lu!" e ela veio correndo.)
n|(A Luna já está na caminha, só o rabinho dá tchau.)`,
  'TIO DEDÊ': `E aí, peoa! Veio pegar poeira com o tio?
Sou o menor dos irmãos, mas levanto qualquer um deles.
Hoje teve treino. Aperta aqui no braço, pode apertar!
Vrum, vrum! Essa é a minha moto. Só de olhar, hein?
Trilha boa é a que volta com barro até na orelha.
Festa de peão tem rodeio, modão e algodão-doce. Um dia você vai!
Ajeita o chapéu, que peoa que é peoa não perde o estilo.
Acordei cedo, trabalhei, treinei e ainda sobrou pique para brincar.
Seu pai é meu irmão. Ele fica nos livros, eu fico no mato.
O pôr do sol lá do alto da trilha é a coisa mais bonita. Depois de você.
Capacete sempre! Regra do tio, e não tem conversa.
O Agnaldo é alto, o Matheus é grande e eu sou o bonito.
Quer treinar? Vamos levantar essa garrafinha juntos. Um... dois... forte!
Aumenta o sertanejo, que a sobrinha quer dançar.
Se precisar de ajuda, chama. O tio não é de enrolar.
Já subi morro de moto que nem cabrito sobe. Cabrito de capacete!
24+|Faz o sinal comigo: dois dedos! Isso, paz e poeira.
n|De noite a moto dorme. Eu vou já, já também.`,
  'ANA ALICE': `Que bom te ver! Vem, que o ensaio vai começar.
Fica na pontinha do pé comigo. Um, dois... quase!
Sou a caçula dos irmãos. Agora tem alguém menor que eu!
O seu pai é meu maior fã. Ele bate palma até no ensaio.
Quer um coque de bailarina? Segura firme que eu prendo.
Rodopia! De novo! Agora o mundo que está rodando.
Guardei uma sapatilha bem pequenininha, para quando você quiser.
Bailarina também cai. A gente levanta e faz pose.
Calcei o tênis vermelho. Combina com tudo, até com tutu.
Pouso Alegre ficou mais alegre agora, viu?
Antes de dançar, a gente alonga. Estica o braço, igual quem pega estrela.
No palco dá um friozinho na barriga. Com você na plateia, passa.
Faz a reverência: perninha para trás e sorriso. Perfeito!
A Regiane corre, eu danço. Parada aqui ninguém fica.
Vou te mostrar um passo novo. Só não vale rir do nome em francês.
Manda um beijo para o meu maninho. Um não, dois.
24+|Me segue: braço redondo, como quem abraça uma bola grande. Isso!
n|Ensaio acabou. Agora é o balé do travesseiro: deitar bem devagar.`,
  'REGIANE': `Chegou a minha atleta preferida! Pronta para o aquecimento?
Sou personal: aqui ninguém fica sentado mais de três minutos.
Corrida boa é a que a gente termina sorrindo.
Olha essa medalha! Cada uma tem uma história.
Primeiro alonga, depois corre, depois come. A ordem é essa.
Bebeu água hoje? Quem cuida do corpo começa pela água.
Essas perninhas vão longe. Estou de olho nelas.
Acordei cedo, corri e ainda fiz o café. Quer um pouquinho de fruta?
A Ana Alice dança, eu corro. Cada uma no seu ritmo.
Devagar também chega. O importante é não parar de se divertir.
Põe o número no peito: agora é competidora oficial.
Na linha de chegada eu quero um abraço, combinado?
Vamos contar as passadas? Uma, duas, três... muitas!
Treino de hoje: três pulos, dois giros e uma gargalhada.
Que disposição! Assim você vai ganhar de mim.
Atleta também descansa. Senta aqui um minutinho.
24+|Na marca, prepara... já! Corre até o sofá que eu cronometro.
n|Atleta dorme cedo. Amanhã tem treino de risada.`,
  'TIA NAPOLIANA': `Olha quem veio! Entra, meu bem, a casa é sua.
Já vou passar um café. Para você, um suquinho.
Criei duas meninas, sei tudo de colo. Vem cá!
Que saudade dessa carinha. O tempo está voando, viu?
Pode mexer, pode olhar. Só não vale derrubar a tia de rir.
O seu pai é meu irmão. Manda ele aparecer mais!
Casa cheia é a melhor coisa que existe.
A Letícia e a Larissa estavam perguntando de você.
Senta aqui no sofá, bem pertinho.
Você comeu direitinho hoje? Conta para a tia.
Que vestido bonito! Ficou uma princesa.
Aqui sempre tem um bolinho esperando visita.
Cresceu mais um tiquinho. Daqui a pouco passa a tia.
Toda família tem uma xodó. Acho que achei a nossa.
Vem arrumar esse cabelinho, que o vento bagunçou.
Deus te abençoe, minha pequena.
24+|Me ajuda a dobrar o paninho? Ficou caprichado!
n|Já está na hora de descansar. A tia apaga a luz.`,
  'TIO MÁRCIO': `Opa! Chegou gente importante nesta casa!
Sobe aqui no meu ombro que lá de cima se vê longe.
Sou o maior da sala. E o que mais ri também.
Tem três mulheres mandando em mim. Agora são quatro.
Quer ouvir uma história? Começa assim... depois eu invento o fim.
Toca aqui! Forte! Ai, quase me derrubou.
Vou tirar um cochilo. Vigia o controle da televisão para mim.
Essa sobrinha está cada dia mais esperta.
Cadê o sorriso do tio? Achei!
Churrasco eu faço, louça eu finjo que não vejo.
Segura firme, que o avião do tio vai decolar.
Quando as meninas eram do seu tamanho, eu era o cavalinho oficial.
Olha a barriga do tio: faz tum-tum igual tambor.
A Napoliana falou para eu me comportar. Estou tentando.
Volta mais vezes, que a casa fica mais alegre.
Se quiser um esconderijo, atrás de mim cabe você inteira.
24+|Vamos jogar uma partida? Eu deixo você ganhar. Só a primeira!
n|Boa noite, pequena. O tio já está bocejando.`,
  'LETÍCIA': `Priminha! Que saudade! Vem cá me dar um cheiro.
Olha os meus cachinhos. Pode puxar de leve que eles voltam!
Escolhi um laço lindo para você. Vamos ver como fica?
Sorria para a foto! Mais uma, que essa ficou maravilhosa.
Vermelho é a minha cor. Qual é a sua?
Você está um charme. Já pode desfilar.
A Larissa diz que eu demoro para me arrumar. Ela tem razão.
Coloca uma música que a gente dança no meio da sala.
Passei um brilhinho na sua mão. É só de brincadeira.
Quando a gente sair, vou te levar para tomar sorvete.
Guardei uma pulseirinha para quando você crescer.
Que risada gostosa! Faz de novo.
Vem no meu colo que eu te mostro as fotos.
Prima pequena é a melhor coisa: ri de tudo o que eu faço.
Combinamos: hoje você é a minha modelo.
Cadê a mãozinha? Vou pintar uma estrelinha de faz de conta.
24+|Vamos brincar de loja? Você vende e eu compro tudo.
n|Está com soninho? Deita aqui no almofadão.`,
  'LARISSA': `Prima! Aposto que você não me acha no esconde-esconde!
Conta até dez. Tá bom, até três que já vale.
Quer desenhar? Eu faço o sol e você faz o resto.
Sentei no chão para ficar do seu tamanho. Agora somos duas.
Eu sou a caçula daqui. Até você chegar!
Faz uma careta. A minha é pior, olha.
Tem um biscoito escondido. Não fui eu que escondi... fui.
Vamos fazer uma cabaninha com o lençol?
Calça listrada é para parecer mais alta. Funcionou?
A Letícia tirou quarenta fotos. Eu saí piscando em todas.
Bate aqui! Essa é a nossa senha secreta.
Se a tia perguntar, a gente estava quietinha.
Você ganhou! Eu deixei. Ou não deixei, nunca saberá.
Vou te ensinar a assobiar. Primeiro faz o biquinho.
Rir de barriga vazia não vale. Come e depois ri.
Volta logo, que a brincadeira fica pela metade.
24+|Vamos montar uma torre? Quem derrubar faz cosquinha.
n|De noite a brincadeira é de sombra na parede.`,
  'TIO AGNALDO': `Chegou a cliente mais estilosa do Sul de Minas!
Bora de festa? Se não tiver festa, a gente inventa uma!
Hoje chegou coleção nova. Você é a primeira a ver.
Seu pai é meu irmão. Eu fiquei com a altura e com o bom gosto!
Coloca um modão para tocar que eu te ensino a dançar.
Olha o tamanho do tio! Daqui de cima você vê Alfenas inteira.
Camisa passada, sorriso no rosto e pé no arrasta-pé. É a minha receita.
Aqui na loja cliente sai bonito e rindo.
Quer um chapéu de peão? Ficou uma boiadeira de primeira!
Fim de semana tem festa. Já separei duas camisas e três músicas.
Para você tem desconto de cem por cento. Só não espalha!
Quando eu canto, até o manequim bate palma.
Força eu tenho de sobra: levanto caixa, cabide e sobrinha.
Festa boa é a que termina com todo mundo descalço.
O provador é ali. O espelho já falou que você está linda.
Manda um abraço apertado no seu pai. Bem apertado, para ele lembrar quem é o mais forte.
24+|Me ajuda a dobrar essa camisa? Ficou uma bolinha de pano. Perfeito!
n|A loja já fechou, mas para a sobrinha eu acendo a luz.`
};
Object.keys(NOVAS_FALAS).forEach(k => { FALAS[k] = NOVAS_FALAS[k].split('\n'); });
// mais falas com o jeitinho de cada um
const maisFalas = (who, txt) => FALAS[who].push(...txt.split('\n'));
maisFalas('TIA EDILENE', `Cadê a bonitinha da titia? Achei! Está aqui!
Cadê a bonitinha da titia? Cada dia mais bonitinha!`);
maisFalas('VOINHO WANDINHO', `Bora, pescar? Eu levo a vara e você leva a sorte.
Bora, pescar? Peixe nenhum resiste a essa carinha.
Acordei pensando numa coisa só: bora, pescar?`);
maisFalas('VOINHA EDNA', `O celular não para: é pedido de bolo chegando!
Tenho festa no sábado. São quatro bolos e quinhentos docinhos. Quase nada!
Buffet é assim: a gente faz a festa dos outros e ainda ri junto.
Separei a cobertura para os pedidos de hoje. Um dedinho dela é seu.`);
maisFalas('TIO EDSON', `(O Tio Edson esfregou as mãos.) Agora vem piada boa!
Quando eu esfrego as mãos, pode esperar: ou é piada ou é churrasco!`);
maisFalas('MIGUEL', `Eu entregava gás e água de moto. Uma vez fui entregar a água sem a água!
A Rafa pediu para eu olhar a panela. Eu olhei. Só não falou que era para desligar.
Fiz uma lista para não esquecer nada. Só esqueci onde deixei a lista.`);

// ---------- os bordões na hora da chamada de vídeo ----------
const BORDAO = { 'TIA EDILENE': 'Cadê a bonitinha da titia?', 'VOINHO WANDINHO': 'Bora, pescar?', 'MADRINHA NANÁ': 'Amoooooo...oooorrrrr' };

// ---------- conversa dentro do carro ----------
Object.assign(CAR_DEST, {
  casaamalia: [['PAPALECO', 'Vamos na casa do meu irmão: o Tio Matheus, a Tia Amália e a Mary!'], ['MAMALECA', 'E a Luna! Ela já deve estar esperando na janela.'], ['PAPALECO', 'Aviso logo: no abraço do Matheus a gente some.']],
  dede: [['PAPALECO', 'Hoje vamos encontrar o meu irmão Dedê lá na trilha.'], ['MAMALECA', 'Estrada de terra! Fecha o vidro, que vem poeira.'], ['PAPALECO', 'Se ele chamar para treinar, eu vou fingir que não ouvi.']],
  pouso: [['PAPALECO', 'Pé na estrada para Pouso Alegre: vamos ver a minha irmã caçula, a Ana Alice!'], ['MAMALECA', 'A Regiane disse que já separou o lanche. E um alongamento para o seu pai.'], ['PAPALECO', 'A Ana Alice é bailarina. Prepara as palmas!']],
  napoliana: [['PAPALECO', 'Vamos na casa da minha irmã, a Tia Napoliana!'], ['MAMALECA', 'O Márcio, a Letícia e a Larissa já estão esperando.'], ['PAPALECO', 'Lá ninguém sai sem café. É lei.']],
  agnaldo: [['PAPALECO', 'Hoje é dia de ver o meu irmão Agnaldo, lá em Paraguaçu!'], ['MAMALECA', 'É caminho de Poços. Prepara o ouvido, que vai ter sertanejo.'], ['PAPALECO', 'Ele tem uma loja de roupas. Cuidado com a minha carteira!']]
});
Object.assign(CAR_VOLTA, {
  casaamalia: [['PAPALECO', 'O meu irmão me deu um abraço que arrumou a minha coluna.'], ['MAMALECA', 'Tem pelo da Luna na sua roupa inteira, filha.'], ['PAPALECO', 'A Mary tirou tanta foto que acabou a bateria.']],
  dede: [['MAMALECA', 'O carro branco voltou marrom. Obrigada, trilha!'], ['PAPALECO', 'O Dedê me chamou para a academia. Às cinco da manhã. Cinco!'], ['PAPALECO', 'Que pôr do sol! Até eu quero uma moto. Brincadeira, amor.']],
  pouso: [['PAPALECO', 'A minha irmã cresceu, né? Outro dia era ela no colo.'], ['MAMALECA', 'A Regiane me chamou para correr. Falei que ia pensar até o ano que vem.'], ['PAPALECO', 'Você tentando ficar na ponta do pé foi a coisa mais linda.']],
  napoliana: [['MAMALECA', 'Que casa gostosa. A gente entrou para dar um oi e ficou a tarde.'], ['PAPALECO', 'A minha irmã mandou uma vasilha. Tem que devolver cheia!'], ['MAMALECA', 'As meninas fizeram um penteado em você. Que capricho!']],
  agnaldo: [['MAMALECA', 'Saí com uma sacola. Juro que era só para olhar.'], ['PAPALECO', 'Estou com um modão na cabeça e não sei cantar o resto.'], ['PAPALECO', 'O Agnaldo falou que tem festa sábado. E no outro. E no outro.']]
});
CAR_DEST.nana.push(['MAMALECA', 'Passamos por Paraguaçu: buzina para o Tio Agnaldo! Bi-bi!'], ['MAMALECA', 'Olha lá no alto da serra, filha: o Cristo de braços abertos, pertinho do bondinho!']);
Object.assign(CAR_CHEGADA, { napoliana: 'Chegamos na casa da Tia Napoliana! Já tem gente acenando na janela.', pouso: 'Chegamos em Pouso Alegre! A Ana Alice veio na ponta do pé abrir a porta.', dede: 'Chegamos na trilha! O Tio Dedê já está lá, do lado da moto e de chapéu.', casaamalia: 'Chegamos na casa do Tio Matheus! A Luna já está latindo atrás do portão.', agnaldo: 'Chegamos em Paraguaçu! Já dá para ouvir o sertanejo lá na loja do Tio Agnaldo.' });
Object.assign(PLACE_NAMES, { casaamalia: 'Casa do Tio Matheus e Tia Amália', agnaldo: 'Loja do Tio Agnaldo (Paraguaçu)', dede: 'Trilha do Tio Dedê', pouso: 'Ana Alice (Pouso Alegre)', napoliana: 'Casa da Tia Napoliana' });
DESEJOS.push(['v_casaamalia', 'ver o Tio Matheus'], ['v_agnaldo', 'ver o Tio Agnaldo'], ['v_dede', 'ver o Tio Dedê'], ['v_pouso', 'ver a Ana Alice'], ['v_napoliana', 'ver a Tia Napoliana']);
JEITOS.carinhosa.de.v_casaamalia = 2; JEITOS.artista.de.v_agnaldo = 2; JEITOS.aventureira.de.v_dede = 2; JEITOS.esportista.de.v_dede = 1; JEITOS.artista.de.v_pouso = 2; JEITOS.esportista.de.v_pouso = 2; JEITOS.carinhosa.de.v_napoliana = 2;
ACH.push(['matheus', 'Abraço de urso do Tio Matheus'], ['luna', 'Amiga da Luna'], ['agnaldo', 'Cliente VIP do Tio Agnaldo'], ['pedido', 'Ajudante da Voinha'], ['dede', 'Parceira de trilha do Tio Dedê'], ['anaalice', 'Primeira bailarina'], ['regiane', 'Corredora da família'], ['napoliana', 'Xodó da Tia Napoliana'], ['socorro', 'Salvou a cozinha da Rafa']);
(MAIS_ACOES['TIO EDSON'] = MAIS_ACOES['TIO EDSON'] || []).push(['Esfregar as mãos', 'O Tio Edson esfregou as mãos: "Agora vem coisa boa!" A Lilívia esfregou as dela igualzinho.', 'B', '']);

// ---------- as casas na cidade ----------
PREDIOS.casaamalia = function (c, x, y) {
  casaBase(c, x, y, '#e6eefa', '#6a4a8a', '#a8683c');
  R(c, x + 33, y + 25, 13, 8, '#24243a'); R(c, x + 34, y + 26, 11, 7, '#8ab8e8'); R(c, x + 38, y + 28, 4, 5, '#2a2438'); for (let i = 0; i < 4; i++) R(c, x + 38 - i * 2, y + 22 + i, 3 + i * 4, 1, '#cf9c68');
  florzinhas(c, x + 3, y + 28); placa(c, x, y + 7, 'CASA DO\nTIO MATHEUS');
};
PREDIOS.agnaldo = function (c, x, y) {
  R(c, x, y + 2, 48, 31, '#24243a'); R(c, x + 1, y + 3, 46, 29, '#f4e4cc'); R(c, x + 1, y + 3, 46, 5, '#8a5a34'); toldo(c, x, y + 8, '#c8502c', '#f8ecd4');
  R(c, x + 3, y + 17, 27, 14, '#24243a'); R(c, x + 4, y + 18, 25, 12, '#fff4d0');
  [[7, '#4a86d0'], [15, '#e8607a'], [23, '#5aa86a']].forEach(([a, cor]) => { R(c, x + a, y + 21, 4, 6, cor); R(c, x + a - 1, y + 21, 6, 2, cor); R(c, x + a + 1, y + 19, 2, 2, '#e8b898'); R(c, x + a, y + 27, 1, 3, '#3a3a58'); R(c, x + a + 3, y + 27, 1, 3, '#3a3a58'); });
  R(c, x + 34, y + 18, 11, 15, '#24243a'); R(c, x + 35, y + 19, 9, 14, '#8a5a34'); R(c, x + 36, y + 21, 7, 6, '#bfe4f8');
  placa(c, x, y + 7, 'LOJA DO\nAGNALDO');
};
function drawInteriorFamilia(c, kind, t) {
  if (kind === 'napoliana') {   // a sala: cortina, televisão com montanhas, sofá e janela com grade
    R(c, 0, 0, 240, 112, '#f2e8d4'); R(c, 0, 66, 240, 46, '#d8c8a8'); for (let x = 0; x < 240; x += 24) R(c, x, 66, 1, 46, '#c4b290'); for (let y = 80; y < 112; y += 14) R(c, 0, y, 240, 1, '#c4b290'); R(c, 0, 64, 240, 3, '#a88860');
    R(c, 8, 10, 70, 40, '#20202a'); R(c, 11, 13, 64, 34, '#8fd0f4'); disc(c, 26, 46, 22, 14, '#4a8a6a'); disc(c, 58, 48, 24, 18, '#3f7a58'); R(c, 11, 47, 64, 3, '#20202a');
    R(c, 150, 12, 64, 44, '#2a2430'); for (let x = 154; x < 212; x += 9) R(c, x, 12, 2, 44, '#8a8a98'); R(c, 144, 8, 78, 3, '#8a6038'); R(c, 142, 11, 12, 46, '#d8b8a0'); R(c, 210, 11, 12, 46, '#d8b8a0');
    R(c, 84, 52, 100, 22, '#6a6668'); R(c, 76, 58, 12, 24, '#565254'); R(c, 180, 58, 12, 24, '#565254'); R(c, 88, 68, 92, 10, '#7c787a');
  } else if (kind === 'pouso') {   // a sala com a barra de balé, o espelho e as medalhas
    R(c, 0, 0, 240, 112, '#fbeaf0'); R(c, 0, 66, 240, 46, '#d8a878'); for (let x = 0; x < 240; x += 22) R(c, x, 66, 1, 46, '#c0905e'); R(c, 0, 64, 240, 3, '#8a5a38');
    R(c, 8, 14, 110, 48, '#c8a878'); R(c, 11, 17, 104, 42, '#d8f0f8'); [24, 30, 80].forEach(x => R(c, x, 20, 2, 30, '#ffffff'));
    R(c, 4, 46, 122, 3, '#8a5a38'); [10, 116].forEach(x => R(c, x, 46, 3, 20, '#8a5a38'));
    R(c, 150, 14, 76, 3, '#8a5a38'); [156, 170, 184, 198, 212].forEach((x, i) => { R(c, x + 2, 17, 3, 10, i & 1 ? '#c83a3a' : '#2a4a9a'); disc(c, x + 3, 30, 4, 4, ['#f2c230', '#c8ccd8', '#c88850'][i % 3]); });
    R(c, 164, 42, 50, 22, '#8a5a38'); R(c, 168, 36, 8, 8, '#f2c230'); R(c, 170, 44, 4, 3, '#f2c230'); R(c, 200, 34, 6, 10, '#d8303a'); R(c, 188, 38, 8, 6, '#dcbcb4');
  } else if (kind === 'dede') {   // o alto do morro, no fim de tarde
    R(c, 0, 0, 240, 24, '#8a86a8'); R(c, 0, 24, 240, 12, '#c89488'); R(c, 0, 36, 240, 22, '#f6b060'); arcoNoCeu(c, 100, 66, 50); disc(c, 150, 52, 16, 14, '#fff0a0');
    disc(c, 30, 62, 70, 14, '#4a6a58'); disc(c, 210, 62, 80, 16, '#3f5c50'); R(c, 0, 62, 240, 8, '#e8a070'); R(c, 0, 70, 240, 42, '#c87a4a'); R(c, 0, 70, 240, 3, '#8a9a48');
    for (let i = 0; i < 46; i++) { const x = (i * 37) % 240, y = 70 + (i * 13) % 14; R(c, x, y - 4, 1, 5, '#b8a048'); R(c, x + 2, y - 3, 1, 4, '#8a9a48'); }
    R(c, 12, 30, 3, 40, '#6a4428'); disc(c, 13, 28, 13, 12, '#3f7a48'); disc(c, 224, 34, 12, 14, '#3f7a48'); R(c, 223, 40, 3, 30, '#6a4428');
    drawMotoTrilha(c, 134, 92);
  } else if (kind === 'casaro') {   // a sala de Franca: tabela na parede, faixa do time, troféus e o bolo de nozes
    R(c, 0, 0, 240, 112, '#eef0f8'); R(c, 0, 66, 240, 46, '#c89a68'); for (let y = 74; y < 112; y += 9) R(c, 0, y, 240, 1, '#aa7e50'); R(c, 0, 64, 240, 3, '#8a5a38');
    placaNoAlto(c, 14, () => { R(c, 118, 1, 98, 13, '#1c3a8a'); R(c, 119, 2, 96, 11, '#ffffff'); R(c, 119, 2, 96, 1, '#c8202c'); R(c, 119, 12, 96, 1, '#c8202c'); Font.draw(c, 'FRANCA BASQUETE', 167 - (Font.width('FRANCA BASQUETE') >> 1), 4, '#1c3a8a'); });
    R(c, 190, 14, 34, 24, '#24243a'); R(c, 192, 16, 30, 20, '#ffffff'); R(c, 201, 22, 12, 10, '#c8202c'); R(c, 203, 24, 8, 6, '#ffffff'); R(c, 196, 36, 18, 3, '#f86020'); for (let i = 0; i < 5; i++) R(c, 198 + i * 4, 39, 1, 10, '#b8b8c8');
    R(c, 8, 34, 42, 3, '#8a5a38'); [14, 26, 38].forEach((x, i) => { R(c, x, 24, 8, 7, '#f2c230'); R(c, x + 3, 31, 2, 3, '#f2c230'); R(c, x - 2, 25, 2, 3, i ? '#c8a020' : '#f2c230'); });
    R(c, 14, 42, 34, 22, '#8a5a38'); R(c, 17, 45, 28, 16, '#bfe4f8'); R(c, 30, 45, 2, 16, '#ffffff');
    R(c, 8, 3, 48, 17, '#8a5a38'); R(c, 10, 5, 44, 13, '#2e6a4a'); Font.draw(c, 'ABC 123', 32 - (Font.width('ABC 123') >> 1), 8, '#ffffff');   // o quadro da professora
    R(c, 100, 52, 76, 22, '#3a5aa8'); R(c, 94, 58, 10, 22, '#2e4a8c'); R(c, 172, 58, 10, 22, '#2e4a8c'); R(c, 104, 68, 68, 10, '#4a6cc0');
    R(c, 112, 90, 46, 4, '#8a5a38'); R(c, 116, 94, 3, 16, '#6a4428'); R(c, 151, 94, 3, 16, '#6a4428');
    R(c, 122, 80, 26, 10, '#fffaf0'); for (let i = 0; i < 6; i++) disc(c, 124 + i * 4, 80, 2, 2, '#ffffff'); R(c, 123, 78, 24, 3, '#d8a860'); [127, 135, 142].forEach(x => disc(c, x, 77, 2, 1, '#9a6a34'));
  } else if (kind === 'casaamalia') {
    R(c, 0, 0, 240, 112, '#e8e4f6'); R(c, 0, 66, 240, 46, '#c8966a'); for (let y = 74; y < 112; y += 9) R(c, 0, y, 240, 1, '#aa7a50'); R(c, 0, 64, 240, 3, '#8a5a38');
    R(c, 14, 12, 44, 34, '#8a5a38'); R(c, 16, 14, 40, 30, '#bfe4f8'); R(c, 35, 14, 2, 30, '#ffffff'); R(c, 16, 28, 40, 2, '#ffffff'); [12, 52].forEach(x => R(c, x, 10, 9, 38, '#a878c0'));
    [[84, 12], [106, 8], [128, 14]].forEach(([x, y], i) => { R(c, x, y, 18, 20, '#6a4a2a'); R(c, x + 2, y + 2, 14, 16, '#f6ecd8'); disc(c, x + 9, y + 9, 4, 4, ['#d9a27e', '#f0c6ac', '#eec3a6'][i]); R(c, x + 5, y + 13, 8, 4, ['#9fb5a6', '#c49a66', '#2a1b18'][i]); });
    placaNoAlto(c, 32, () => { R(c, 160, 10, 66, 22, '#ffffff'); R(c, 162, 12, 62, 18, '#f8f0fa'); Font.draw(c, 'LAR DA LUNA', 166, 17, '#6a4a8a'); });
    R(c, 66, 50, 110, 22, '#5a78b8'); R(c, 60, 56, 10, 22, '#4a6498'); R(c, 172, 56, 10, 22, '#4a6498'); R(c, 70, 66, 102, 10, '#6e8cca');
    disc(c, 120, 100, 80, 9, '#f2d8e4'); disc(c, 120, 100, 62, 6, '#f8e8f0');
    R(c, 200, 60, 24, 6, '#cf9c68'); R(c, 204, 56, 16, 5, '#f4c4d0'); R(c, 16, 98, 14, 4, '#e8506a'); disc(c, 23, 97, 4, 2, '#8a5a38');   // caminha e potinho da Luna
  } else {
    R(c, 0, 0, 240, 112, '#f6ead6'); R(c, 0, 70, 240, 42, '#b8845a'); for (let y = 78; y < 112; y += 9) R(c, 0, y, 240, 1, '#9a6a44'); R(c, 0, 68, 240, 3, '#7a4a30');
    placaNoAlto(c, 17, () => { R(c, 70, 4, 100, 13, '#8a3a24'); R(c, 72, 6, 96, 9, '#c8502c'); Font.draw(c, 'LOJA DO AGNALDO', 120 - (Font.width('LOJA DO AGNALDO') >> 1), 7, '#fff4d8'); });
    R(c, 6, 24, 66, 3, '#7a7a88'); ['#4a86d0', '#e8607a', '#f2c230', '#5aa86a', '#c07ad8', '#e84a4a'].forEach((cor, i) => { const x = 8 + i * 11; R(c, x + 3, 27, 2, 3, '#7a7a88'); R(c, x, 30, 9, 22, cor); R(c, x - 1, 30, 11, 6, cor); R(c, x + 3, 30, 3, 3, 'rgba(255,255,255,.6)'); });
    R(c, 176, 24, 58, 46, '#c89a6a'); [32, 46, 60].forEach(y => { R(c, 176, y, 58, 2, '#9a6a44'); }); [[180, 25], [198, 25], [216, 25], [180, 39], [198, 39], [216, 39], [180, 53], [198, 53], [216, 53]].forEach(([x, y], i) => R(c, x, y, 14, 7, ['#eef4fb', '#3a5a98', '#8a3a3a', '#4a6a4a'][i % 4]));
    [[92, '#c8a060'], [118, '#7a4a30'], [144, '#20202a']].forEach(([x, cor]) => { R(c, x, 32, 18, 3, cor); R(c, x + 4, 25, 10, 7, cor); R(c, x + 4, 30, 10, 2, '#8a2a2a'); });   // chapéus
    R(c, 90, 44, 26, 30, '#8a8a98'); R(c, 92, 46, 22, 26, '#cfeaf8'); R(c, 95, 49, 2, 16, '#ffffff');   // espelho
    R(c, 134, 44, 12, 4, '#e8c8a8'); R(c, 132, 48, 16, 16, '#f2c230'); R(c, 139, 64, 2, 8, '#5a5a68');   // manequim
    const nota = ((t >> 4) % 3); c.drawImage(ICON.note, 154 + nota * 2, 44 - nota * 4);
  }
}

// ---------- a memória de um pedido: ouvir a lista e escolher na ordem ----------
async function lembrarPedido(who, coisas, prompt) {
  const n = ageM() < 36 ? 2 : 3, baralho = coisas.slice().sort(() => Math.random() - .5), pedido = baralho.slice(0, n);
  await say('Anota aí: ' + pedido.slice(0, -1).join(', ') + ' e ' + pedido[n - 1] + '.', { who });
  const ops = coisas.slice(0, 6); pedido.forEach(p => { if (!ops.includes(p)) ops[ops.findIndex(o => !pedido.includes(o))] = p; });
  ops.sort(() => Math.random() - .5); let certos = 0;
  for (let k = 0; k < n; k++) {
    const i = await choose(ops, { cols: 2, prompt: prompt + ' (' + (k + 1) + ' de ' + n + ')' }); if (i < 0) break;
    if (ops[i] === pedido[k]) { certos++; sfx('good'); burst('star', 3, place.lx, 60); } else sfx('miss');
  }
  return { certos, n };
}

// ---------- o buffet e a loja de bolos da Voinha ----------
const TEMAS_BUFFET = ['um aniversário de um aninho', 'um casamento no sítio', 'um chá de bebê', 'uma festa junina', 'uma formatura', 'bodas de ouro'];
async function festaBuffet() {
  await say('Hoje o buffet tem ' + sortear('buffet', TEMAS_BUFFET) + '! Me ajuda a separar tudo?', { who: 'VOINHA EDNA' });
  const r = await lembrarPedido('VOINHA EDNA', ['Brigadeiro', 'Bolo', 'Coxinha', 'Suco', 'Beijinho', 'Balão'], 'O que vai na caixa?');
  marcar('cozinha'); add({ diversao: 18, carinho: 10, fome: 6 });
  await say(r.certos === r.n ? 'Tudo certinho! Essa festa vai ser um sucesso. Contratada!' : r.certos ? 'Quase tudo! O resto a Voinha completa. Ninguém percebe.' : 'Ih, trocamos tudo! Vai ser a festa surpresa mais surpresa do ano.', { who: 'VOINHA EDNA' });
  await rewardStars('buffet', 1 + r.certos);
}
const PEDIDOS = [['A Dona Cida', 'um bolo de chocolate'], ['O Seu Zeca', 'um bolo de cenoura'], ['A vizinha da esquina', 'um bolo de fubá'], ['A Dona Lurdes', 'um bolo de morango'], ['O pessoal da escola', 'um bolo de coco'], ['A moça da farmácia', 'um bolo de limão']];
function drawCelular(c) {
  const b = ((T >> 2) & 1) ? 2 : -2, x = 96 + b;
  R(c, x, 12, 48, 80, '#24243a'); R(c, x + 3, 19, 42, 64, '#fff4f4'); R(c, x + 18, 14, 12, 2, '#5a5a70'); R(c, x + 20, 86, 8, 3, '#5a5a70');
  R(c, x + 3, 19, 42, 13, '#d8304a'); Font.draw(c, 'PEDIDO!', x + 24 - (Font.width('PEDIDO!') >> 1), 22, '#ffffff');
  R(c, x + 14, 52, 20, 12, '#e0a060'); R(c, x + 14, 48, 20, 5, '#f088b0'); R(c, x + 22, 42, 4, 6, '#d8304a'); R(c, x + 10, 64, 28, 2, '#c8c8d8');
  R(c, x + 8, 70, 32, 9, '#4aa860'); Font.draw(c, 'ACEITAR', x + 24 - (Font.width('ACEITAR') >> 1), 71, '#ffffff');
  [[-10, 30], [-14, 44], [54, 30], [58, 44]].forEach(([a, y]) => R(c, x + a, y, 6, 2, '#f8d95e'));
}
async function pedidoChegando() {
  if (emTreino()) return;   // ela está na academia do clube
  const [cliente, bolo] = sortear('pedido', PEDIDOS);
  overlay = drawCelular;
  try { for (let k = 0; k < 3; k++) { tone(988, .1, 'square', .03); tone(1319, .14, 'square', .03, .13); await wait(500); } } finally { overlay = null; }
  await say('Trim, trim! Pedido chegando! ' + cliente + ' quer ' + bolo + ' da Cozinha da Edna.', { who: 'VOINHA EDNA' });
  const i = await choose(['Ajudar no pedido!', 'Agora não'], { cols: 1, prompt: 'A Voinha pediu ajuda' });
  if (i !== 0) { await say('Pode brincar, minha linda. Esse a Voinha tira de letra!', { who: 'VOINHA EDNA' }); return; }
  const h = await timing({ theme: 'bolo', title: 'PEDIDO DE BOLO', ings: ['flour', 'egg', 'milk', 'sweet'] });
  marcar('cozinha'); add({ diversao: 16, carinho: 10 }); burst('star', 6, place.lx, 60);
  await say(h >= 3 ? 'Bolo prontinho e cheiroso! Vai ganhar cinco estrelas.' : 'Ficou meio tortinho, mas com cobertura ninguém nota!', { who: 'VOINHA EDNA' });
  grant('pedido'); await rewardStars('pedido', 1 + h);
  if (h) { await provar({ n: 'Bolo', i: [], ic: 'sweet' }, 'VOINHA EDNA'); await entrega('bolo', 'bruno', 'VOINHA EDNA'); }
}

// ---------- as trapalhadas do Miguel (a Rafa pede socorro) ----------
function drawFumaca(c) {
  for (let i = 0; i < 26; i++) { const p = ((T * .6 + i * 17) % 90) / 90; disc(c, 40 + (i * 37) % 160 + Math.sin(T / 14 + i) * 5, Math.round(80 - p * 80), 5 + (i % 4) * 2, 4 + (i % 3) * 2, i % 2 ? 'rgba(90,90,100,.55)' : 'rgba(150,150,160,.5)'); }
}
async function fornadaQueimada() {
  overlay = drawFumaca; try { tone(220, .3, 'sawtooth', .04); await wait(1200); } finally { overlay = null; }
  await say('Miguel! Que cheiro é esse? Você esqueceu a coxinha no óleo!', { who: 'RAFA' });
  await say('Eu só fui ali rapidinho... e o rapidinho cresceu!', { who: 'MIGUEL' });
  await say('Socorro, Lilívia! Vamos fazer outra fornada antes do cliente chegar!', { who: 'RAFA' });
  const h = await timing({ theme: 'bolo', title: 'NOVA FORNADA', ings: ['flour', 'milk', 'egg', 'cookie'] });
  if (h) await provar({ n: 'Coxinha', i: [], ic: 'sweet' }, 'RAFA');
  await say(h >= 3 ? 'Salvou a fornada! Douradinha, do jeito certo.' : 'Umas ficaram tortas, mas nenhuma queimou. Vitória!', { who: 'RAFA' });
  await say('As queimadinhas eu como. É o meu castigo... quer dizer, o meu lanche!', { who: 'MIGUEL' });
  return h;
}
async function pedidoEsquecido() {
  await say('Miguel, cadê o pedido da festa das cinco horas?', { who: 'RAFA' });
  await say('Que pedido? ... Ah! AQUELE pedido! Anotei na minha cabeça. Só não sei em qual gaveta.', { who: 'MIGUEL' });
  await say('Eu vou falar uma vez só. Lilívia, grava você, que o seu primo não grava!', { who: 'RAFA' });
  const r = await lembrarPedido('RAFA', ['Frango', 'Queijo', 'Carne', 'Calabresa', 'Milho', 'Pizza'], 'Qual coxinha vai?');
  await say(r.certos === r.n ? 'Pedido completinho! A Lilívia agora é a chefe da memória da casa.' : 'Faltou coisa... o Miguel vai de moto levar o resto. De novo.', { who: 'RAFA' });
  return r.certos;
}
async function aguaSemAgua() {
  await say('Lembra quando eu entregava gás e água de moto? Cheguei no cliente, toquei a campainha, todo sorridente...', { who: 'MIGUEL' });
  await say('... e cadê a água? Ficou no depósito! Ele foi entregar água SEM a água! Kkkkk', { who: 'RAFA' });
  await say('Hoje ele emprestou o galão para a vizinha e sumiu com ele de novo. Ajuda a achar?', { who: 'RAFA' });
  await procurar('ACHE O GALÃO', 'bubble', 'Achou o galão! E desta vez ele vai CHEIO.');
  await say('Agora sim! Galão, moto e capacete. Fui! ... Voltei: esqueci o endereço.', { who: 'MIGUEL' });
  return 2;
}
async function capaceteSumido() {
  await say('Cadê o meu capacete? Procurei na geladeira, no forno, na gaveta das colheres...', { who: 'MIGUEL' });
  await decidir('Onde está o capacete?', ['Na cabeça dele', 'Na geladeira', 'Dentro do forno'], ['Na geladeira só tem massa de coxinha. Olha direito!', 'No forno? Ainda bem que não! Olha direito para o Miguel.']);
  await say('Na cabeça! Faz uma hora que ele procura com o capacete na cabeça! Kkkkk', { who: 'RAFA' });
  await say('Então era por isso que eu não estava ouvindo direito.', { who: 'MIGUEL' });
  return 2;
}
const TRAPALHADAS = [fornadaQueimada, pedidoEsquecido, aguaSemAgua, capaceteSumido];
async function trapalhada() {
  sfx('miss'); await say('Lilívia, socorro! O Miguel aprontou mais uma!', { who: 'RAFA' });
  const n = await TRAPALHADAS[sortear('trapalhada', TRAPALHADAS.map((_, i) => i))]();
  add({ diversao: 20, carinho: 10 }); burst('heart', 6, place.lx, 60); grant('socorro'); await rewardStars('socorro', 1 + n);
}

// ---------- de vez em quando acontece alguma coisa na visita ----------
const EVENTOS = { voinha: pedidoChegando, edilene: trapalhada };
async function imprevisto(chegada) {
  const f = mode === 'place' && EVENTOS[place.bg]; if (!f || place.aconteceu || Math.random() > (chegada ? .35 : .6)) return;
  place.aconteceu = true; place.anim = null; await f(); await flushAch(); save();
}

// ---------- a missão de socorrer a Rafa ----------
MISSOES.splice(1, 0, { id: 'socorro', nome: 'Socorro na coxinha', de: 'RAFA', oi: 'Alô? É a Rafa! O Miguel deixou queimar tudo e ainda tem encomenda para hoje. Vem me ajudar?', passos: [
  { em: 'edilene', dica: 'Corra para a Coxinha da Rafa e do Miguel!', faz: async () => { emCenaCom(['RAFA', 'MIGUEL']); await fornadaQueimada(); place.aconteceu = true; } },
  { em: 'bar', dica: 'Leve a encomenda até o Bar do Zé Soldado.', faz: async () => {
    emCenaCom(['TIA EDILENE', 'MIGUEL']); await F('TIA EDILENE', 'Chegou a encomenda! Mas cadê as coxinhas, Miguel?'); await F('MIGUEL', 'Trouxe a caixa! A caixa está ótima. As coxinhas ficaram no balcão lá de casa.'); await F('TIA EDILENE', 'Kkkkk! Então busca, que eu cuido da bonitinha.'); await say('Três minutos depois, o Miguel voltou. Com coxinhas e sem a caixa.'); } },
  { em: 'edilene', dica: 'Volte para contar tudo à Rafa.', faz: async () => {
    emCenaCom(['RAFA', 'MIGUEL']); await F('RAFA', 'Entregue? Inteira? Sem queimar nada? Lilívia, você está contratada!'); await F('MIGUEL', 'Eu falei que a gente formava uma equipe!'); sfx('eat'); add({ fome: 20 }); grant('socorro'); place.aconteceu = true; } }] });

// ---------- Tio Matheus, Tia Amália, Mary e Luna ----------
PLACES.casaamalia = async function () {
  place.lx = 206; place.actors = [actor('matheus', 34), actor('amalia', 88), actor('mary', 136), actor('luna', 174)];
  await say(sortear('amalia1', ['Olha quem chegou! Entra, que a casa do tio é sua também!', 'É a sobrinha do tio! Abre o portão e segura a Luna!', 'Chegou a visita mais esperada da semana!']), { who: 'TIO MATHEUS' });
  await say(sortear('amalia2', ['Ai, que fofura! Vem cá, meu amor, deixa a tia apertar!', 'Que saudade dessa bochecha! Senta aqui com a tia.', 'Já pus água para o café. Hoje ninguém tem pressa.']), { who: 'TIA AMÁLIA' });
  place.ganhouTios = false; await presenteDosTios();
  await comQuem([
    { t: 'Tio Matheus', who: 'TIO MATHEUS', ach: 'matheus', semExtras: true, a: [
      ['Brincar de loja', async () => { await say('Um cliente da fazenda quer fazer um pedido. Me ajuda, sócia?', { who: 'TIO MATHEUS' }); const r = await lembrarPedido('TIO MATHEUS', ['Tratador', 'Ração', 'Balde', 'Corda', 'Botina', 'Chapéu'], 'O que ele pediu?'); marcar('brinquedo'); add({ diversao: 18, carinho: 8 }); await say(r.certos === r.n ? 'Venda fechada! Você é melhor vendedora que o tio.' : 'O cliente levou outra coisa e gostou do mesmo jeito. Coisas do comércio!', { who: 'TIO MATHEUS' }); await rewardStars('loja_matheus', 1 + r.certos); }],
      ['Abraço de urso', 'O Tio Matheus deu um abraço tão grande que a Lilívia sumiu lá dentro. Só sobrou o laço!', 'C'],
      ['Voar alto', 'Upa! Nos braços do tio ela quase triscou o teto. A Luna latiu lá de baixo.', 'A', 'h'],
      ['Cavalinho', 'O Tio Matheus virou cavalo na sala. A Luna quis montar também.', 'A', 'h'],
      ['Histórias do pai', 'O tio ia contar as artes do Papaleco quando menino. O Papaleco pediu para mudar de assunto.', 'S']] },
    { t: 'Tia Amália', who: 'TIA AMÁLIA', ach: 'matheus', semExtras: true, a: [
      ['Ver a tatuagem', verTatuagem],
      ['Colo fofinho', 'No colo da Tia Amália é macio e quentinho. Quase deu sono.', 'C'],
      ['Lanche da tia', 'A Tia Amália trouxe um lanchinho caprichado, cortado em pedacinhos.', 'F', 'f'],
      ['Cantar', async () => { await cantar('A Tia Amália cantou e a Lilívia fez o coro do "lá lá lá".', 'TIA AMÁLIA'); }],
      ['Usar o óculos', 'A tia pôs o óculos no narizinho dela. Ficou a cara de quem assina papéis importantes.', 'B'],
      ['Desenhar', 'As duas desenharam a família. A Luna ficou do tamanho da casa.', 'S']] },
    { t: 'Mary', who: 'MARY', ach: 'matheus', semExtras: true, a: [
      ['Selfie', 'Xis! Biquinho, careta e uma foto com a Luna no meio. A terceira ficou ótima.', 'B'],
      ['Dancinha', 'A Mary ensinou uma dancinha. A Lilívia criou a própria versão, muito melhor.', 'A', 'h'],
      ['Penteado', 'A Mary fez um penteado com duas presilhas e um monte de paciência.', 'C'],
      ['Ouvir música', 'Um fone para cada uma. A cabeça das duas balançou no mesmo ritmo.', 'R', 'm'],
      ['Pintar desenho', 'A Mary emprestou as canetinhas. Sobrou cor até no dedão.', 'S']] },
    { t: 'Luna', who: 'LUNA', ach: 'luna', semExtras: true, a: [
      ['Fazer carinho', 'A Luna virou a barriguinha. Carinho aqui, carinho ali, rabo a mil!', 'C'],
      ['Jogar bolinha', 'A bolinha rolou, a Luna buscou e... não devolveu. Pega!', 'A', 'h'],
      ['Dar petisco', 'A Luna sentou direitinho e ganhou o petisco da mãozinha da Lilívia.', 'B'],
      ['Imitar a Luna', '"Au, au!" A Luna virou a cabecinha, sem entender a nova cachorrinha.', 'B', 'm']] }
  ]);
  place.lx = 190;
};

// ---------- a loja do Tio Agnaldo, em Paraguaçu ----------
async function desfileNaLoja() {
  await say('Desfile na passarela! Escolhe o visual da modelo.', { who: 'TIO AGNALDO' });
  const looks = ['Boiadeira', 'Toda florida', 'Jeans e botina', 'Brilho de festa'], i = await choose(looks, { cols: 2, prompt: 'Qual visual?' });
  const h = await timing({ theme: 'danca', title: 'DESFILE NA LOJA', rounds: 4 });
  add({ diversao: 20, carinho: 8 }); burst('star', 8, place.lx, 60);
  await say('Com o visual "' + looks[Math.max(0, i)] + '", a modelo ' + (h >= 3 ? 'parou a rua. Aplausos de pé!' : 'deu uma voltinha, tropeçou no charme e riu. Aplausos!'), { who: 'TIO AGNALDO' });
  await rewardStars('desfile', 1 + h);
}
PLACES.agnaldo = async function () {
  place.lx = 186; place.actors = [actor('agnaldo', 62)];
  await say(sortear('agnaldo1', ['Chegou a cliente mais estilosa do Sul de Minas! Bem-vinda à loja do tio!', 'Olha a minha sobrinha! Aumenta o sertanejo, que hoje é festa!', 'Entra, entra! Chegou coleção nova e chegou você. Dia perfeito!']), { who: 'TIO AGNALDO' });
  await comQuem([{ t: 'Tio Agnaldo', who: 'TIO AGNALDO', ach: 'agnaldo', semExtras: true, a: [
    ['Atender cliente', async () => { await say('Cliente na loja! Presta atenção no que ela vai levar.', { who: 'TIO AGNALDO' }); const r = await lembrarPedido('TIO AGNALDO', ['Camisa', 'Calça', 'Chapéu', 'Cinto', 'Botina', 'Vestido'], 'O que separar?'); add({ diversao: 18, carinho: 8 }); await say(r.certos === r.n ? 'Venda perfeita! Vou te contratar para o sábado.' : 'Ela levou uma coisa trocada e achou chique. Moda é isso!', { who: 'TIO AGNALDO' }); await rewardStars('loja_agnaldo', 1 + r.certos); }],
    ['Desfile de moda', desfileNaLoja],
    ['Arrasta-pé', async () => { await say('Solta o modão! Dois pra lá, dois pra cá.', { who: 'TIO AGNALDO' }); await jogo({ theme: 'danca', title: 'ARRASTA-PÉ', rounds: 4 }, { diversao: 22, carinho: 10, sono: -4 }, 'Que pé de valsa! A festa agora tem rainha.', 'Pisou no pé do tio, mas o tio nem sentiu. Segue o baile!', 'TIO AGNALDO', 'arrasta'); }],
    ['Chapéu de peão', 'O chapéu engoliu a cabeça inteira. "Segura, peão!", gritou o tio.', 'B'],
    ['No ombro', 'No ombro do Tio Agnaldo ela virou a pessoa mais alta de Paraguaçu.', 'A', 'h'],
    ['Cantar modão', async () => { await cantar('O Tio Agnaldo soltou a voz e a Lilívia fez a segunda voz: "aaaa!"', 'TIO AGNALDO'); }],
    ['Voar alto', 'Ele é grande, o voo é alto! A Lilívia gargalhou lá em cima.', 'A', 'h'],
    ['Escolher roupa', 'Ela apontou para a roupa mais brilhante da arara. O tio aprovou na hora.', 'S'],
    ['Lanchinho', 'Pão de queijo quentinho atrás do balcão, o segredo da loja.', 'F', 'f']] }]);
  place.lx = 190;
};

// ---------- a trilha do Tio Dedê ----------
PREDIOS.dede = function (c, x, y) {   // um morrinho de terra com a pista em volta, as rampas, o mato e a moto
  const X = x - 48, Y = y - 56, cx = X + 64, cy = Y + 40, O = '#24243a';
  // a terra: um terreno redondo, de beirada irregular
  [[62, 40, 54, 34], [32, 44, 26, 26], [92, 36, 26, 27], [50, 22, 30, 20], [80, 56, 34, 20], [36, 60, 26, 16]].forEach(([a, b, rx, ry]) => disc(c, X + a, Y + b, rx + 2, ry + 2, '#c8a070'));
  [[62, 40, 54, 34], [32, 44, 26, 26], [92, 36, 26, 27], [50, 22, 30, 20], [80, 56, 34, 20], [36, 60, 26, 16]].forEach(([a, b, rx, ry]) => disc(c, X + a, Y + b, rx, ry, '#c87a4a'));
  for (let i = 0; i < 60; i++) R(c, X + 20 + (i * 37) % 88, Y + 16 + (i * 23) % 48, 2, 1, i % 3 ? '#a85a30' : '#e09a68');
  // a pista em curva, com as marcas de pneu
  const pista = i => { const a = i / 200 * 6.283; return [cx + Math.cos(a) * (44 + Math.sin(a * 2) * 6), cy + Math.sin(a) * (23 + Math.cos(a * 3) * 4)]; };
  for (let i = 0; i < 200; i++) { const [px, py] = pista(i); disc(c, px, py, 6, 5, '#a8602e'); }
  for (let i = 0; i < 200; i += 4) { const [px, py] = pista(i); R(c, Math.round(px), Math.round(py), 2, 1, '#8a4a24'); }
  // as rampas: montinhos em cima da pista, com luz de um lado
  [[cx - 24, cy - 21], [cx + 30, cy + 17]].forEach(([a, b]) => { for (let i = 0; i < 9; i++) { R(c, Math.round(a - 13 + i * 1.4), Math.round(b + 4 - i), Math.round(26 - i * 2.8), 1, i > 6 ? '#f0b880' : '#d89060'); R(c, Math.round(a), Math.round(b + 4 - i), Math.max(0, Math.round(13 - i * 1.4)), 1, '#b06a3a'); } });
  // mato, pedras e uma árvore em volta
  [[13, 24], [16, 66], [108, 62], [110, 22], [68, 74]].forEach(([a, b]) => { disc(c, X + a, Y + b, 7, 5, '#3f7c40'); disc(c, X + a - 2, Y + b - 2, 4, 3, '#5aa052'); });
  [[26, 12], [100, 72], [10, 46]].forEach(([a, b]) => { disc(c, X + a, Y + b, 4, 3, '#8a8a94'); R(c, X + a - 2, Y + b - 2, 3, 1, '#c0c0c8'); });
  R(c, X + 102, Y - 2, 4, 14, '#6a4428'); disc(c, X + 104, Y - 8, 11, 10, '#3f7c40'); disc(c, X + 100, Y - 12, 6, 5, '#5aa052');
  // a bandeira quadriculada da largada
  R(c, X + 20, Y + 14, 1, 20, O); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) R(c, X + 21 + i * 3, Y + 14 + j * 3, 3, 3, (i + j) % 2 ? O : '#fffaf0');
  disc(c, cx, cy + 9, 16, 3, '#a85a30'); drawMotoTrilha(c, cx, cy + 10);   // a moto no meio, com a sombra
  const w = Font.width('TRILHA DO TIO DEDÊ') + 8, px = cx - (w >> 1); R(c, cx - 30, Y + 82, 2, 6, '#6a4428'); R(c, cx + 28, Y + 82, 2, 6, '#6a4428'); R(c, px, Y + 72, w, 11, O); R(c, px + 1, Y + 73, w - 2, 9, '#fffaf0'); Font.draw(c, 'TRILHA DO TIO DEDÊ', px + 4, Y + 74, '#303040');
};
function drawMotoTrilha(c, x, y) {   // moto de trilha vermelha, x = meio, y = chão
  [-11, 11].forEach(a => { disc(c, x + a, y - 5, 5, 5, '#20202a'); disc(c, x + a, y - 5, 2, 2, '#c8c8d0'); });
  R(c, x - 9, y - 12, 17, 6, '#e0302c'); R(c, x - 13, y - 14, 9, 3, '#e0302c'); R(c, x - 6, y - 14, 11, 2, '#20202a'); R(c, x + 3, y - 15, 6, 6, '#f4f4f8'); R(c, x + 8, y - 17, 2, 12, '#8a8a98'); R(c, x + 6, y - 19, 7, 2, '#20202a'); R(c, x + 10, y - 13, 7, 2, '#e0302c'); R(c, x - 4, y - 8, 8, 4, '#8a8a98');
}
async function trilhaDeMoto() {
  await say(ageM() < 120 ? 'Eu piloto e você manda pular! Toque na tela quando a pedra chegar.' : 'Capacete no lugar! Toque na tela para pular as pedras com o tio.', { who: 'TIO DEDÊ' });
  const pedras = [0, 1, 2, 3, 4].map(i => ({ x: 260 + i * 105 + Math.floor(Math.random() * 30), ok: null }));
  let t0 = performance.now(), pulo = -999, pulos = 0;
  await partida(9, (c, k) => {
    const ms = performance.now() - t0, anda = ms * .085, alt = ms - pulo < 620 ? Math.sin((ms - pulo) / 620 * Math.PI) * 30 : 0;
    R(c, 0, -EX, W, EX + 70, '#f6b060'); R(c, 0, 40, W, 30, '#f8d080'); disc(c, 190, 58, 16, 14, '#fff0a0'); disc(c, 50, 74, 80, 18, '#4a7a48'); disc(c, 180, 78, 100, 16, '#3f6c40'); R(c, 0, 74, W, 38, '#c87a4a'); R(c, 0, 74, W, 3, '#a85a30');
    for (let i = 0; i < 10; i++) R(c, ((i * 31 - anda) % 270 + 270) % 270 - 10, 98 + (i % 3) * 3, 8, 2, '#a85a30');
    pedras.forEach(p => { const x = p.x - anda; if (p.ok === null && x < 58) { p.ok = alt > 9; if (p.ok) { pulos++; sfx('good'); } else sfx('miss'); } disc(c, Math.round(x), 92, 6, 5, '#8a8a94'); R(c, Math.round(x) - 3, 88, 4, 2, '#c0c0c8'); });
    const by = 95 - Math.round(alt); drawMotoTrilha(c, 60, by);
    R(c, 55, by - 27, 10, 13, '#20202a'); disc(c, 61, by - 32, 6, 6, '#e8e8f0'); R(c, 62, by - 33, 6, 4, '#20202a'); R(c, 63, by - 24, 8, 3, '#20202a'); lili(c, 71, by - 9, .65);
    barraTempo(c, k); faixa(c, 'PULE AS PEDRAS! ' + pulos + ' de ' + pedras.length);
  }, e => { if (e.k === 'b') return true; const ms = performance.now() - t0; if (ms - pulo > 620) { pulo = ms; tone(440, .1, 'square', .03); } return false; });
  marcar('brinquedo'); add({ diversao: 24, carinho: 8, sono: -4 }); burst('star', 6, place.lx, 60);
  await say(pulos >= 4 ? 'Que pilotagem! Nem uma poeira fora do lugar. Parceira oficial!' : pulos ? 'Uns pulos e uns solavancos. Trilha é assim mesmo!' : 'Passamos por cima de tudo! O bumbum do tio que o diga.', { who: 'TIO DEDÊ' });
  grant('dede'); await rewardStars('trilha', 1 + pulos);
}
PLACES.dede = async function () {
  place.lx = 190; place.actors = [actor('dede', 70)];
  await say(sortear('dede1', ['Olha a peoa chegando! Segura o chapéu, que aqui venta.', 'Chegou a parceira de trilha do tio!', 'E aí, sobrinha! Chegou na hora do pôr do sol.']), { who: 'TIO DEDÊ' });
  await comQuem([{ t: 'Tio Dedê', who: 'TIO DEDÊ', ach: 'dede', semExtras: true, a: [
    ['Trilha de moto', trilhaDeMoto],
    ['Treinar junto', async () => { await jogo({ theme: 'danca', title: 'TREINO COM O DEDÊ', rounds: 4 }, { diversao: 18, carinho: 8, sono: -6 }, 'Que força! Já pode treinar na academia do Petrous.', 'Cansou? Faz parte. Amanhã a gente levanta a garrafinha de novo.', 'TIO DEDÊ', 'treino_dede'); }],
    ['Modão', async () => { await cantar('O Tio Dedê puxou um modão e a Lilívia bateu palma no ritmo.', 'TIO DEDÊ'); }],
    ['O capacete', 'O capacete ficou enorme. Ela olhou pela abertura e fez "vrum!" lá de dentro.', 'B', 'm'],
    ['Festa de peão', 'O tio virou touro bravo e ela segurou firme. Oito segundos de peoa!', 'A', 'h'],
    ['No cangote', 'No cangote do tio dá para ver a represa inteirinha.', 'A', 'h'],
    ['Pôr do sol', 'Os dois sentaram quietinhos vendo o céu ficar laranja. Que paz.', 'R'],
    ['Flexões', 'O tio fez flexão com ela sentada nas costas. Sobe e desce, sobe e desce!', 'B'],
    ['Lanche', 'Fruta picada e água geladinha, lanche de quem treina.', 'F', 'f']] }]);
};

// ---------- Pouso Alegre: a Ana Alice (balé) e a Regiane (corrida) ----------
PREDIOS.pouso = function (c, x, y) {
  casaBase(c, x, y, '#fbe4ec', '#8a2a4a', '#a8683c');
  R(c, x + 4, y + 26, 7, 2, '#dcbcb4'); R(c, x + 3, y + 28, 9, 2, '#fff6f2'); R(c, x + 6, y + 22, 3, 4, '#6a1c34'); R(c, x + 38, y + 25, 3, 6, '#2a4a9a'); disc(c, x + 39, y + 31, 3, 3, '#f2c230');
  placa(c, x, y + 7, 'ANA ALICE\nE REGIANE');
};
async function corridaEmFamilia() {
  await say(ageM() < 36 ? 'Eu empurro o carrinho e você torce! Toque bem rápido para a gente correr.' : 'Na marca... Toque bem rápido para correr!', { who: 'REGIANE' });
  let eu = 0, ela = 0, t0 = performance.now(), venceu = null;
  await partida(9, (c, k) => {
    const ms = performance.now() - t0; ela = Math.min(200, ms * .027); if (!venceu) { if (eu >= 200) venceu = 'eu'; else if (ela >= 200) venceu = 'ela'; }
    R(c, 0, -EX, W, EX + 112, '#bfe4f8'); R(c, 0, 40, W, 72, '#7ecf9c'); R(c, 0, 52, W, 46, '#c8785a'); [52, 74, 97].forEach(y => R(c, 0, y, W, 1, '#f4f4f0'));
    for (let i = 0; i < 6; i++) R(c, 214 + (i & 1) * 4, 52 + i * 8, 4, 4, '#ffffff'); R(c, 214, 30, 2, 22, '#6a4428'); R(c, 216, 30, 14, 9, '#e8404a');
    const passo = (x, y, p) => Object.assign({ t: T, ph: p, arms: (x >> 3) & 1 ? 'hold' : null, face: 'feliz' });
    drawSized(c, 12 + ela, 73, 1.3, cc => drawPerson(cc, 0, 0, Object.assign({}, PEOPLE.anaalice, passo(ela | 0, 0, 1))));
    drawSized(c, 12 + eu, 96, 1.3, cc => drawPerson(cc, 0, 0, Object.assign({}, PEOPLE.regiane, passo(eu | 0, 0, 3))));
    lili(c, 12 + eu + 16, 96 - ((eu >> 3) & 1), .8);
    barraTempo(c, k); faixa(c, venceu === 'eu' ? 'CHEGAMOS PRIMEIRO!' : 'CORRE! CORRE! CORRE!');
  }, e => { if (e.k === 'b') return true; eu = Math.min(200, eu + 8); tone(300 + eu, .04, 'square', .02); return eu >= 200; });
  marcar('brinquedo'); add({ diversao: 24, carinho: 8, sono: -6 }); burst('star', 6, place.lx, 60);
  const ganhou = eu >= 200 && venceu !== 'ela';
  await say(ganhou ? 'Que arrancada! Primeiro lugar com direito a medalha.' : 'Cruzamos a linha de chegada! Quem completa já é campeã.', { who: 'REGIANE' });
  grant('regiane'); await rewardStars('corrida_regiane', ganhou ? 5 : 3);
}
PLACES.pouso = async function () {
  place.lx = 190; place.actors = [actor('anaalice', 46), actor('regiane', 116)];
  await say(sortear('pouso1', ['Chegaram! Que saudade do meu maninho. E olha essa sobrinha!', 'Vem cá, deixa eu te ver! Você está enorme.', 'Bem-vinda a Pouso Alegre! Hoje tem dança na sala.']), { who: 'ANA ALICE' });
  await say(sortear('pouso2', ['Entra, que o lanche está pronto. Depois a gente aquece!', 'Visita de atleta! Já separei a água e a fruta.']), { who: 'REGIANE' });
  await comQuem([
    { t: 'Ana Alice', who: 'ANA ALICE', ach: 'anaalice', semExtras: true, a: [
      ['Aula de balé', async () => { await say('Primeira posição: calcanhar junto e nariz para o alto!', { who: 'ANA ALICE' }); await jogo({ theme: 'danca', title: 'AULA DE BALÉ', rounds: 4 }, { diversao: 22, carinho: 10, sono: -4 }, 'Bravo! Que bailarina! A plateia pediu bis.', 'A pirueta virou tombo de bumbum, com muita elegância.', 'ANA ALICE', 'bale'); }],
      ['Rodopiar', 'Ela rodou nos braços da Ana Alice até a sala virar carrossel.', 'A', 'h'],
      ['Coque', 'Um coque de bailarina com grampo e paciência. Ficou uma graça!', 'C'],
      ['Assistir ensaio', 'A Ana Alice dançou só para ela. A Lilívia bateu palma antes, durante e depois.', 'S'],
      ['Música clássica', 'Ouviram uma valsa. A Lilívia regeu a orquestra com a colher.', 'R', 'm'],
      ['Colo', 'No colo da Ana Alice, ela ganhou um beijo na ponta do nariz.', 'C']] },
    { t: 'Regiane', who: 'REGIANE', ach: 'regiane', semExtras: true, a: [
      ['Corrida!', corridaEmFamilia],
      ['Alongamento', 'Braços lá em cima, mãos no pé. A Lilívia alongou... e ficou deitada.', 'R'],
      ['Ver medalhas', 'A Regiane pôs uma medalha no pescoço dela. Pesada e brilhante!', 'S'],
      ['Pular corda', 'A corda passou bem devagar e ela pulou do jeito dela. Valeu!', 'A', 'h'],
      ['Fruta', 'Um potinho de frutas picadas, combustível de campeã.', 'F', 'f'],
      ['Água', 'Glu, glu! A Regiane brindou com as garrafinhas.', 'F', 'f']] }
  ]);
};

// ---------- a casa da Tia Napoliana ----------
PREDIOS.napoliana = function (c, x, y) {
  casaBase(c, x, y, '#eef4fb', '#3a6a9a', '#a8683c');
  florzinhas(c, x + 3, y + 28); florzinhas(c, x + 34, y + 28);
  placa(c, x, y + 7, 'CASA DA\nNAPOLIANA');
};
PLACES.napoliana = async function () {
  place.lx = 206; place.actors = [actor('napoliana', 30), actor('marcio', 80), actor('leticia', 132), actor('larissa', 172)];
  await say(sortear('napo1', ['Olha quem chegou! Entra, meu bem, a casa é sua.', 'Que alegria! Já vou passar um café.', 'Meninas, venham ver quem está no portão!']), { who: 'TIA NAPOLIANA' });
  await say(sortear('napo2', ['Priminha! Hoje você é a nossa modelo.', 'Chegou a prima! Bora brincar!']), { who: 'LETÍCIA' });
  await comQuem([
    { t: 'Tia Napoliana', who: 'TIA NAPOLIANA', ach: 'napoliana', semExtras: true, a: [
      ['Colo da tia', 'No colo da Tia Napoliana, a Lilívia ganhou cafuné e cheirinho no cabelo.', 'C'],
      ['Café da tarde', 'Mesa posta, suquinho e um bolinho. A tia cortou em pedacinhos.', 'F', 'f'],
      ['Cantar', async () => { await cantar('A Tia Napoliana cantou bem baixinho e a Lilívia acompanhou balançando.', 'TIA NAPOLIANA'); }],
      ['Descansar', 'Um sofá, uma almofada e a tia contando coisa boa. Que sossego.', 'R']] },
    { t: 'Tio Márcio', who: 'TIO MÁRCIO', ach: 'napoliana', semExtras: true, a: [
      ['No ombro', 'No ombro do Tio Márcio dá para alcançar o alto da cortina.', 'A', 'h'],
      ['Voar alto', 'Upa! O tio levantou e ela riu lá no alto.', 'A', 'h'],
      ['Tambor', 'Ela batucou na barriga do tio. Tum, tum! O tio fez o som junto.', 'B', 'm'],
      ['História', 'O tio inventou uma história com um boi que sabia andar de bicicleta.', 'S']] },
    { t: 'Letícia', who: 'LETÍCIA', ach: 'napoliana', semExtras: true, a: [
      ['Penteado', 'A Letícia prendeu dois cachinhos com laço. Ficou a coisa mais linda.', 'C'],
      ['Selfie', 'Xis! Três fotos e uma careta. A careta foi a escolhida.', 'B'],
      ['Desfile', 'As duas desfilaram da porta até o sofá, com direito a pose.', 'A', 'h'],
      ['Maquiagem', 'Um pincel limpinho passeou na bochecha. Cosquinha pura!', 'B']] },
    { t: 'Larissa', who: 'LARISSA', ach: 'napoliana', semExtras: true, a: [
      ['Esconde-esconde', () => jogoEsconde('LARISSA')],
      ['Desenhar', 'Um sol, duas nuvens e um rabisco que é o cachorro. Obra-prima.', 'S'],
      ['Cabaninha', 'O lençol virou cabana, e a sala virou floresta.', 'B'],
      ['Correr', 'Corrida em volta do sofá. Ganhou quem riu por último.', 'A', 'h']] }
  ]);
  place.lx = 190;
};

// ---------- os fregueses do bar: sem nome e sem conversa, mudam a cada visita ----------
function sortearFregueses() {
  const um = () => ({ skin: pick(['#f0cdb0', '#d8a280', '#b87a54', '#e8b48c']), hair: pick(['#2a1a14', '#8a8a94', '#5a3a2a', '#d8d4d0']), style: pick(['short', 'bald', 'topete', 'cacho']), top: pick(['#4a86d0', '#5aa86a', '#c8703c', '#8a5ac0', '#d0d4dc', '#a83a4a']), bottom: pick(['#3a4a78', '#4a4a54', '#8a7a5a']), beard: pick([null, null, 'rala', 'cheia']), hat: Math.random() < .3 ? pick(['#3a5a3a', '#5a4a3a', '#2a2a40']) : null, copo: true });
  return [um(), um(), um()];
}
function drawFregueses(c) {
  const L = place.fregueses; if (!L) return;
  const ocupado = x => (!place.hideLili && Math.abs(x - place.lx) < 30) || place.actors.some(a => Math.abs(x - a.x) < 30);
  [178, 217].filter(x => !ocupado(x)).forEach((x, i) => {
    const p = L[i], gole = ((T >> 5) + i * 3) % 8 === 0 ? 1 : 0;
    drawSized(c, x, 108, 2, cc => { drawPerson(cc, 0, 0, Object.assign({ t: T, ph: i * 2 }, p)); R(cc, 7, -20 - gole * 3, 4, 6, '#fdf3d8'); R(cc, 8, -18 - gole * 3, 2, 3, '#f2b82a'); });
  });
}

// ---------- Franca: a Tia Rô, o Tio Ju e o Pedrão ----------
// o Pedrão tinha 14 anos quando a Lilívia nasceu, e cresce junto com o calendário do jogo
const idadeDoPedrao = () => 14 + Math.floor(ageM() / 12);
async function cestaComPedrao() {
  await say('Bola na mão, olho no aro. Vamos ver quem faz mais!', { who: 'PEDRÃO' });
  await quadraDeBasquete(true);
}
async function boloDaRo() {
  await say('Hoje tem bolo de nozes. Guarda a receita e me ajuda a separar.', { who: 'TIA RÔ' });
  const r = await lembrarPedido('TIA RÔ', ['Farinha', 'Ovo', 'Leite', 'Açúcar', 'Nozes', 'Manteiga'], 'O que vai no bolo?');
  marcar('cozinha'); add({ diversao: 18, carinho: 10, fome: 8 });
  if (r.certos) await provar({ n: 'Bolo de nozes', i: [], ic: 'sweet' }, 'TIA RÔ');
  await say(r.certos === r.n ? 'Receita perfeita! O cheiro já está tomando a casa.' : r.certos ? 'Quase tudo! O resto a tia põe, e ninguém percebe.' : 'Trocamos tudo! Vai sair um bolo de surpresa.', { who: 'TIA RÔ' });
  await rewardStars('bolo_ro', 1 + r.certos);
}
PLACES.casaro = async function () {
  place.lx = 206; PEOPLE.pedrao.sz = idadeDoPedrao() < 16 ? 1.02 : 1.07;
  place.actors = [actor('ro', 36), actor('ju', 94), actor('pedrao', 150)];
  await say(sortear('ro1', ['Que surpresa boa! Entra, que tem bolo saindo do forno.', 'Chegaram de Alfenas! Que saudade dessa menina!', 'Sentem aqui. Hoje ninguém sai sem comer bolo.']), { who: 'TIA RÔ' });
  await say(sortear('pedrao1', ['Lilívia! Hoje você é do meu time.', 'Chegou a torcida! Bora jogar!', 'Eu estava te esperando com a bola!']), { who: 'PEDRÃO' });
  await comQuem([
    { t: 'Pedrão', who: 'PEDRÃO', ach: 'pedrao', semExtras: true, a: [
      ['Arremessar juntos', cestaComPedrao],
      ['Ir ao jogo', () => jogoDoFranca()],
      ['Ver o drible', 'O Pedrão passou a bola por baixo da perna. Ela acompanhou com os olhos e riu.', 'B'],
      ['Enterrada', 'O Pedrão levantou a Lilívia até a tabela: a primeira enterrada dela!', 'A', 'h'],
      ['Camisa do time', 'Ele vestiu nela uma camisa do time. Ficou um vestido. Torcedora oficial!', 'B'],
      ['Gritar Franca!', async () => { await cantar('"Fran-ca! Fran-ca!" O Pedrão puxou e a casa inteira foi atrás.', 'PEDRÃO'); }],
      ['Abraço', 'O Pedrão deu um abraço apertado. Ela encostou a cabeça e ficou.', 'C']] },
    { t: 'Tia Rô', who: 'TIA RÔ', ach: 'ro', semExtras: true, a: [
      ['Fazer bolo', boloDaRo],
      ['Hora da história', 'A professora Rô abriu um livro e fez uma voz para cada bicho. Ela nem piscou.', 'S'],
      ['Escolinha', 'A professora fez a chamada: "Lilívia?" Ela respondeu com um sorriso. Presente!', 'S'],
      ['Enfeitar o bolo', () => enfeitarBolo('TIA RÔ')],
      ['Lamber a colher', 'Um pouquinho de cobertura na ponta do dedo. Ela fez cara de festa.', 'F', 'f'],
      ['Colo da tia', 'No colo da Tia Rô, com cheirinho de bolo. Quase dormiu.', 'C'],
      ['Cantar', async () => { await cantar('A Tia Rô cantou enquanto batia a massa, e a Lilívia marcou o ritmo na mesa.', 'TIA RÔ'); }]] },
    { t: 'Tio Ju', who: 'TIO JU', ach: 'ro', semExtras: true, a: [
      ['Voar alto', 'Com o Tio Ju o voo é o mais alto de todos. Quase encostou no teto!', 'A', 'h'],
      ['No ombro', 'No ombro do Tio Ju ela ficou mais alta que o armário.', 'A', 'h'],
      ['Ver o álbum', 'Álbum do Pedrão pequeno até hoje. Ela apontou para cada bola que apareceu.', 'S'],
      ['Ver o jogo', 'No sofá, vendo o jogo. A cada cesta o tio pulava, e ela pulava junto.', 'R']] }]);
  place.lx = 190;
};
Object.assign(CAR_DEST, { casaro: [['PAPALECO', 'Vamos para Franca ver a Tia Rô, o Tio Ju e o Pedrão!'], ['MAMALECA', 'A Rô avisou que vai ter bolo. Eu já estou com fome.'], ['PAPALECO', 'O Pedrão vai querer jogar. Vou alongar no carro.']] });
Object.assign(CAR_VOLTA, { casaro: [['MAMALECA', 'Voltamos com metade de um bolo. A outra metade veio na barriga.'], ['PAPALECO', 'Perdi no basquete para o Pedrão. Deixei. Mentira, não deixei.'], ['MAMALECA', 'Você saiu de lá torcedora, filha.']] });
Object.assign(CAR_CHEGADA, { casaro: 'Chegamos em Franca! O Pedrão já está no portão, com a bola na mão.' });
Object.assign(PLACE_NAMES, { casaro: 'Tia Rô, Tio Ju e Pedrão (Franca)' });
DESEJOS.push(['v_casaro', 'ver o Pedrão']); JEITOS.esportista.de.v_casaro = 2; JEITOS.carinhosa.de.v_casaro = 1;
ACH.push(['pedrao', 'Companheira de quadra do Pedrão'], ['ro', 'Ajudante de bolo da Tia Rô']);
PREDIOS.casaro = function (c, x, y) {
  casaBase(c, x, y, '#f8f0e0', '#c8202c', '#8a5a38');
  R(c, x + 40, y + 12, 2, 21, '#8a8a98'); R(c, x + 34, y + 4, 14, 10, '#24243a'); R(c, x + 35, y + 5, 12, 8, '#ffffff'); R(c, x + 38, y + 7, 6, 4, '#c8202c'); R(c, x + 35, y + 14, 8, 1, '#f86020'); disc(c, x + 33, y + 29, 3, 3, '#e8782a'); R(c, x + 30, y + 29, 7, 1, '#8a3a10');
  florzinhas(c, x + 2, y + 28); placa(c, x, y, 'TIA RÔ\nE TIO JU');
};
