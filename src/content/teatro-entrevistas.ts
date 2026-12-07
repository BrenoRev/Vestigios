import fotoBetania from "../assets/images/depoimento-betania.webp?responsiva";
import fotoCaio from "../assets/images/depoimento-caio.webp?responsiva";
import fotoJorge from "../assets/images/depoimento-jorge.webp?responsiva";
import fotoLivia from "../assets/images/depoimento-livia.webp?responsiva";
import fotoMarcosPortela from "../assets/images/depoimento-marcos-portela.webp?responsiva";
import fotoVitorino from "../assets/images/depoimento-vitorino.webp?responsiva";
import fotoLorena from "../assets/images/depoimento-lorena.webp?responsiva";
import type { DepoimentoTeatro } from "../types/historias";
import { creditoFotoEntrevistado, licencaSemRegistro } from "./creditos";
import { italico } from "./texto";

/**
 * Entrevistas do documento "ENTREVISTAS - VALDEMAR DE OLIVEIRA", transcritas como estão (grafia e pontuação
 * do original; só a quebra de linha do PDF foi desfeita). Marcos Alves e Brenda ficam sem foto e por isso vêm por
 * último. Marcos Portela vem do texto que o Jornalismo enviou à parte.
 */
export const depoimentosTeatro: readonly DepoimentoTeatro[] = [
  {
    nome: "Lorena Barlavento",
    nomeCompleto: "Lorena Barlavento Gomes",
    papel: "Produtora cultural",
    chamada: "“Atuar ao lado de atores experientes foi minha maior escola.”",
    foto: {
      arquivo: fotoLorena,
      alt: "Retrato de Lorena Barlavento.",
      ...creditoFotoEntrevistado,
    },
    blocos: [
      {
        texto: [
          italico(
            "Produtora cultural e influenciadora digital, Lorena frequentou o Teatro Valdemar de Oliveira na infância pelo “Projeto Escola”. Com quase uma década participando do teatro, chegou a gravar trilhas sonoras e entrar para os elencos, dançando e atuando. Sua última peça na companhia foi “Sítio do Picapau Amarelo”, como Emília, passando por mudanças não só na sua vida artística, mas também no espaço que ela tanto amava. Nesta entrevista, ela reflete sobre as funções sociais do Valdemar e as relaciona com sua história com o teatro.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Como foi a sua chegada ao Teatro Valdemar de Oliveira? De que forma a convivência diária naquele espaço funcionou como uma escola prática de atuação para você?",
      },
      {
        texto:
          "Cheguei ao Valdemar ainda pequena, para assistir a peças de teatro. Existia o Projeto Escola, em que as peças eram vendidas para as escolas como uma aula extraclasse, e eu amava esse momento. Por coincidência, passei a morar no mesmo prédio da família Guimarães, onde Paulo André era o diretor da Cia do Sol, que produzia essas peças, e sua sobrinha cantava para gravar a trilha sonora das peças. Aos 12 anos, fui convidada a participar do grupo para gravar e isso durou longos anos. Foi aí que conheci os atores Bob Mergulhão, Paulo Pontes, Fabiana Karla, Mônica Vilarim, entre tantos outros. E, aos 21 anos (2004), passei a fazer parte dos elencos das peças, dançando e atuando. Amava estar lá. Passava o dia lá de terça a sexta e, muitas vezes, nos fins de semana. Fiz muitas amizades e dei muitas risadas. Atuar ao lado de atores experientes foi minha maior escola.",
      },
      {
        pergunta: true,
        texto:
          "O que você aprendeu nos ensaios e nas coxias sobre o fazer teatral que nenhuma aula teórica conseguiria ensinar?",
      },
      {
        texto:
          "Cada dia era um aprendizado diferente, eu conversava com todos os funcionários. Aprendi a operar luz e som, a produzir espetáculos, a importância dos figurinos, a caracterização dos personagens. Apesar da teoria ser importante, a prática vai além e traz experiências únicas.",
      },
      {
        pergunta: true,
        texto:
          "Como era a troca entre os atores e diretores veteranos com quem estava começando? Como essa passagem de bastão moldou a sua identidade como artista?",
      },
      {
        texto:
          "A convivência com os atores e técnicos era maravilhosa. Muitas risadas, e os experientes me acolheram e me ajudaram bastante a todo momento. Houve um momento até emocionante para mim: minha última peça na Cia foi “Sítio do Picapau Amarelo”, em que fiz o papel de Emília, e a atriz que fez esse papel quando eu era criança passou a fazer a Vovó. Estávamos atuando juntas. E de fato foi lindo.",
      },
      {
        pergunta: true,
        texto:
          "Em termos de criação e montagem, você sentia que o Valdemar de Oliveira era um espaço aberto para testar diferentes linguagens cênicas e experimentações artísticas?",
      },
      {
        texto:
          "O teatro era maravilhoso. Um ótimo lugar para criar, apresentar e espalhar a arte como um todo. Ali dancei, cantei, atuei, dei workshop, participei de festivais de dança. Era de fato um local multicultural.",
      },
      {
        pergunta: true,
        texto:
          "Ver o lugar onde você aprendeu o seu ofício transformar-se em um prédio em ruínas e classificado com alto risco de desabamento afeta a sua trajetória como artista? Que marca profissional essa perda deixa na cena cultural pernambucana?",
      },
      {
        texto:
          "Fiquei muito sentida quando soube do ocorrido, passou um filme na minha cabeça. Aquele espaço era muito importante para a nossa cidade. Gerava empregos, criava laços e memórias. O teatro tinha crescido, eu vi nascer a extensão do Valdemar, um miniauditório criado na parte de cima, muitas peças e festivais. Foi de fato uma grande perda para Recife e para Pernambuco.",
      },
    ],
  },
  {
    nome: "Jorge de Souza",
    papel: "Dramaturgo e roteirista",
    chamada: "“Era muito estimulante frequentar aquele templo.”",
    foto: {
      arquivo: fotoJorge,
      alt: "Retrato de Jorge de Souza.",
      ...creditoFotoEntrevistado,
    },
    blocos: [
      {
        texto: [
          italico(
            "Jorge começou a fazer teatro em meados dos anos 1980, quando morava no Bairro de São José. Conheceu o Teatro Valdemar de Oliveira através de Paulo de Góes, ex-integrante do TAP, para ver “Um Sábado em 30”. Fez cursos e oficinas no teatro “já restaurado do incêndio” (um incêndio anterior ao atual) e depois foi contratado pela Fundarpe. Nesta entrevista, Jorge aborda o descaso com o teatro e os possíveis movimentos de luta por revitalização.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Como foi a sua chegada ao Teatro Valdemar de Oliveira? De que forma a convivência diária naquele espaço funcionou para você como uma escola prática de atuação?",
      },
      {
        texto:
          "Comecei em meados da década de 80. Como morava no tradicional Bairro de São José, ia muito aos cinemas ao redor. Durante a semana, ia muito com minha mãe, D. Beta, e com Albino, meu irmão. No sábado ou domingo à tarde, com meus amiguinhos e meu irmão. Minha mente ficava fervilhando de ideias e histórias. Comecei, então, a ler peças teatrais da coleção Teatro Vivo, verdadeiros clássicos como “A Mandrágora”, “O Rei da Vela”, “Entre Quatro Paredes” e “Nossa Cidade”, além de ler as colunas de teatro e cinema nos jornais locais. A partir daí, comecei a juntar pessoas para formar um grupo e fazer teatro, sempre chamando pessoas para nos orientar. Uma delas foi Paulo de Góes, que tinha passado pelo Teatro de Amadores de Pernambuco (TAP) e falava muito de “Um Sábado em 30”. Um dia, ele nos convidou para irmos ver a peça no Valdemar e fiquei apaixonado pelo elenco.",
      },
      {
        texto:
          "Montei então duas peças: “Um Ponto de Partida”, no Santa Isabel, e “Gigi Espoleta”, que, logo após um incêndio no Valdemar, foi transferida para o Teatro do Derby. Em seguida, saí dos ensaios na Matriz de São José e passei a ensaiar no Teatro Clênio Wanderley, na Casa da Cultura de Pernambuco. Foi então que conheci Clenira Melo, que trabalhava na Diretoria de Assuntos Culturais da Fundarpe e me aproximou dos mestres do TAP. A partir disso conheci o autor de “Um Sábado em 30”, Luiz Marinho, e passei a frequentar o Valdemar, já restaurado do incêndio. Eu e meu grupo fizemos cursos e oficinas lá no teatro com Luiz de Lima, Ricardo de Aquino, José Pimentel e Reinaldo de Oliveira, entre outros.",
      },
      {
        pergunta: true,
        texto:
          "O que você aprendeu nos ensaios e nas coxias sobre o fazer teatral que nenhuma aula teórica conseguiria ensinar?",
      },
      {
        texto:
          "Confesso que era muito estimulante frequentar aquele templo e conhecer a escola que tinha Dulcinéia de Oliveira e Geninha da Rosa Borges, lado a lado nas aulas, palestras e oficinas, além de Clenira Melo. Isso para não falar de Reinaldo, Fernando e Ivanildo, mestres do humor e do drama. Por outro lado, continuei preparando meu grupo com muito do que aprendi no Valdemar. Nessa época, conheci Wilma Lessa e fui o primeiro a levar seus textos para o teatro. Meu trabalho atuante provocou uma movimentação incomum de cultura na Sala Clenio Wanderley, na Casa da Cultura de Pernambuco, e foi o que provocou minha contratação pela Fundarpe, trabalhando diretamente com Zélia Sales, Carlos Varella, Fred Salim, Edgard Franco de Sá e Clenira Melo. A vivência lado a lado com esses grandes nomes do nosso teatro me motivou a criar e fomentar o teatro.",
      },
      {
        texto:
          "Assim, conheci o mestre Firmo Neto e passei a fazer cinema com ele, conhecendo o VHS e fazendo experiências. Fazia teatro e vídeos (filmes), muitos concorrendo em mostras e festivais e sendo exibidos na TV Universitária, no Curta Pernambuco. Nessa época, comecei a tentar fazer uma série para a TV Pernambuco do clássico “Sábado em 30”.",
      },
      {
        pergunta: true,
        texto:
          "Como era a troca entre os atores e diretores veteranos com quem estava começando? Como essa passagem de bastão moldou a sua identidade como artista?",
      },
      {
        texto:
          "Conhecer, transitar e conviver com nomes de formadores respeitados e expressivos do nosso mundo cultural exige disciplina, observação e respeito. Isso só fomenta e expande nosso conhecimento e nossa prática. Sempre houve muito respeito e bom humor, com bastante generosidade vinda de mestres e mestras do fazer da cena. Eram intensos e enriquecedores sempre.",
      },
      {
        pergunta: true,
        texto:
          "Em termos de criação e montagem, você sentia que o Valdemar de Oliveira era um espaço aberto para testar diferentes linguagens cênicas e experimentações artísticas?",
      },
      {
        texto:
          "Além do teatro tradicional, o Valdemar era uma escola aberta de linguagens múltiplas, com montagens clássicas, modernas e muitas antológicas. Infantis, juvenis e adultas. “Jogos na Hora da Sesta”, “A Ceia dos Cardeais”, “Se Chovesse, Vocês Estragavam Todos”, “A Morte do Caixeiro Viajante”, “Yerma” e “A Ratoeira” eram exemplos de belas montagens clássicas e modernas, experiências enriquecedoras e inesquecíveis.",
      },
      {
        pergunta: true,
        texto:
          "Ver o lugar onde você aprendeu o seu ofício transformar-se em um prédio em ruínas e classificado com alto risco de desabamento afeta a sua trajetória como artista? Que marca profissional essa perda deixa na cena cultural pernambucana?",
      },
      {
        texto:
          "O primeiro incêndio que vi no Valdemar foi quando as peças foram transferidas para o Teatro do Derby, onde montei “Gigi Espoleta” e “Édipo Rei”, na época. Houve uma campanha muito bonita por parte de atrizes, atores e diretores, estimulando pela TV, o apoio irrestrito da sociedade em geral à recuperação do Valdemar. O respaldo do elenco da época, do próprio TAP, a meu ver, foi fundamental para o renascimento do teatro.",
      },
      {
        texto:
          "Agora, o quadro é de total abandono e falta de interesse. Acredito que é preciso uma campanha de engajamento real, não meramente saudosista, mas plenamente restauradora. O Valdemar tem uma história marcante e inesquecível, que precisa e deve ser resgatada para esta geração atual conhecer e reconhecer que o Valdemar de Oliveira é um marco que merece seu continuísmo como glória da história do teatro pernambucano.",
      },
    ],
  },
  {
    nome: "Lívia Souza",
    papel: "Artista",
    chamada: "Uma relação com o \nteatro que começou na adolescência.",
    foto: {
      arquivo: fotoLivia,
      alt: "Retrato de Lívia Souza.",
      ...creditoFotoEntrevistado,
    },
    blocos: [
      {
        texto: [
          italico(
            "Lívia começou a fazer teatro aos 14 anos, na escola, e voltou ao teatro pelo curso noturno do Valdemar de Oliveira, com o diretor Marcos Portela. Segundo ela, a primeira peça dela “num palco de um teatro” foi no Valdemar. Nesta entrevista, ela aborda a perda ao abandono do centro, a falta de educação patrimonial e o momento político.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Como foi a sua chegada ao Teatro Valdemar de Oliveira? De que forma a convivência diária naquele espaço funcionou para você como uma escola prática de atuação?",
      },
      {
        texto:
          "Eu cheguei ao Teatro Valdemar de Oliveira porque estava buscando cursos relacionados à área de teatro. Comecei a fazer teatro com 14 anos, ainda no colégio, mas acabei me afastando. Anos depois, encontrei o Valdemar de Oliveira e voltei ao teatro. Sempre foi um patrimônio que eu admirei. Já tinha visto uma peça lá quando era pequena, “A Pequena Sereia”, e é um marco para mim. Além disso, era um local que, para mim, sempre foi completamente acessível, porque era na Boa Vista: eu conseguia pegar ônibus, ficava até perto do meu trabalho. Acabei indo lá saber do curso e vi que ia ter à noite com o diretor Marcos Portela.",
      },
      {
        texto:
          "Fez toda a diferença para mim. Quando a gente que lida com arte, ou com algum hobby que seja mais do que hobby para a gente, independentemente do que for, sente falta. Foi essencial para essa minha volta ao teatro, a um teatro de fato. Era outra experiência.",
      },
      {
        pergunta: true,
        texto:
          "O que você aprendeu nos ensaios e nas coxias sobre o fazer teatral que nenhuma aula teórica conseguiria ensinar?",
      },
      {
        texto:
          "Essa parte foi essencial, porque eu fazia teatro voltado para menores de 18 anos, quando fazia na escola, e obviamente era mais composto por jogos teatrais e experiências diferentes. Mas, quando entrei nesse curso de teatro profissional mesmo, havia a entrega da questão de coxias, o rigor do fazer teatral, o uso da voz. Eu lembro muito que foi quando comecei realmente a utilizar a voz. Às vezes, a gente nem presta atenção, porque muita gente pensa que pode editar vídeo, aumentar o áudio, cortar. Uma peça é totalmente ao vivo, então você tem que estar 100% ali e projetar você mesmo para que a plateia possa entender.",
      },
      {
        texto:
          "Era até uma questão em que o diretor batia muito no meu pé, pegava muito no meu pé: “Solta essa voz, quem está na última fileira não vai te escutar! Solta essa voz, solta essa voz!” A coxia, sempre um lugar de respeito. Mesmo nos ensaios: se tem outra pessoa, se você vai entrar, se está na próxima cena e as outras pessoas estão contracenando, é lugar de respeito e silêncio total, e de prestar atenção. O teatro ensina muito esse fazer coletivo, do prestar atenção no outro para que você possa existir com o outro em cena, independentemente do papel que seja.",
      },
      {
        texto:
          "Isso fez completamente a diferença. Eu realmente digo que subi no palco quando subi no Valdemar de Oliveira. Não que o palco não possa ser qualquer lugar, mas a minha percepção de subir no palco e poder lidar com o teatro, um teatro tão importante, foi no Valdemar mesmo. E, justamente, começa com a aula teórica e depois prática até começar realmente os ensaios e aplicar tudo o que foi da teoria no ensaio de uma peça mesmo, para ser conduzida no final.",
      },
      {
        pergunta: true,
        texto:
          "Como era a troca entre os atores e diretores veteranos com quem estava começando? Como essa passagem de bastão moldou a sua identidade como artista?",
      },
      {
        texto:
          "Foi bem diferente para mim. A maioria das pessoas já tinha experiência bem maior: tinha gente que estava tirando DRT, tinha gente que já tinha DRT. E o professor era famoso por muitas peças e direções, assim como conexões familiares. Então é aquilo: ao mesmo tempo que eu me senti um peixe fora d’água no início do curso, fui aprendendo muito, principalmente a me comportar de forma profissional no teatro. Muita gente acha que lidar com artes ou processos artísticos é brincadeira, sabe?",
      },
      {
        texto:
          "Eu lidei com pessoas desde pouca experiência, como eu, até pessoas com várias experiências. Então foi um momento de aprendizado muito grande, naquele lugar que eu sempre respeitei muito. Foi bem interessante essa troca de experiência e, ao mesmo tempo, desafiadora.",
      },
      {
        pergunta: true,
        texto:
          "Em termos de criação e montagem, você sentia que o Valdemar de Oliveira era um espaço aberto para testar diferentes linguagens cênicas e experimentações artísticas?",
      },
      {
        texto:
          "Até onde eu sei, o Valdemar de Oliveira é mais conhecido por espetáculos um pouco mais tradicionais: ditos infantis, ou comédias, tipo “Cinderela”. Ele era realmente um teatro mais, entre aspas, tradicional, nesse sentido de peças mais tradicionais.",
      },
      {
        pergunta: true,
        texto:
          "Ver o lugar onde você aprendeu o seu ofício transformar-se em um prédio em ruínas e classificado com alto risco de desabamento afeta a sua trajetória como artista? Que marca profissional essa perda deixa na cena cultural pernambucana?",
      },
      {
        texto:
          "É extremamente triste e lamentável ver um lugar de aprendizado, de comunhão, de arte, de trocas de emoções, de sentimentos, de valoração do que importa mesmo para a vida, desse jeito. É bem triste. É aquele segmento da falta de investimento e da falta de valorização da cultura mesmo, um lugar que deveria ser visto até como sagrado. Se a gente parar para pensar nos teatros hoje, no que seria teatro, a gente vê uma grande redução de público e também uma grande falta de investimento. E é impossível não citar o momento que a gente está vivendo atualmente no país, com essa ascensão da extrema direita e com esses cortes, xingamentos, falta de respeito com a cultura, com os profissionais da cultura, com os locais de fazer cultura. Porque um local não é apenas o seu local físico, mas também todo mundo que passa por lá, todas as histórias que percorrem por lá. E, se a população se vê representada naquele local, é dever do poder público preservar aquele local de alguma forma.",
      },
      {
        texto:
          "Desde quando eu fazia teatro lá, aquela rua era bastante perigosa. A gente sabe que o centro da cidade, à noite, vem ficando cada vez mais abandonado também, que é outro problema: o abandono do centro da cidade. Quando eu saía, sempre saía com o pessoal e ia direto, correndo para a parada Naquela época, já era bem abandonado à noite, sabe? E, com o tempo, só foi se degradando.",
      },
      {
        texto:
          "Assim como acontece com o Teatro Valdemar de Oliveira, acontece com o Recife Antigo, acontece com a Boa Vista, acontece com locais de memória, monumentos históricos: eles não são vistos, não são valorizados, não se investe neles, não são cuidados. As pessoas sequer conhecem e não é culpa das pessoas em si, mas da educação patrimonial que falta mesmo na sociedade.",
      },
      {
        texto:
          "É muito triste ver um lugar importante para a cultura de tantos anos ser tratado como nada. Literalmente ter virado cinzas, na sua grande parte. E não só para as pessoas que passaram por ele: por exemplo, pessoas em situação de rua começaram inclusive a habitar o local. Mesmo ele sendo reduzido ao mínimo, ainda assim ele guardava vidas de diferentes pessoas que habitavam por ali, que tinham ele como casa, porque nunca tiveram uma casa própria.",
      },
      {
        texto:
          "Eu sempre penso não só nele, mas em como toda a cena artística e cultural vem sendo resistência, vem criando locais, vem criando debates, tentando reproduzir, tentando partilhar cultura, seja onde for, e tentando fazer isso de uma forma acessível. É trazer essa acessibilidade de uma outra forma, o poder público precisa trazer essa acessibilidade. Então, novamente, eu diria que é devastador a perda dos espaços culturais que fizeram e ainda fazem parte de uma boa parte da sociedade, que se via representada ali.",
      },
      {
        pergunta: true,
        texto:
          "Como era subir ao palco do Teatro Valdemar de Oliveira? Quais memórias marcantes das suas apresentações lá você guarda com mais carinho?",
      },
      {
        texto:
          "Nossa, era surreal. Acredito fielmente que todos os lugares são palcos. A gente pode transformar uma rua em um palco, uma casa em um palco, um museu em um palco, em uma experiência artística. Mas, quando eu subi realmente no Teatro Valdemar de Oliveira, conhecendo a sua dimensão e sua história do lugar, tive a noção de que estava conhecendo cada faceta daquele espaço.",
      },
      {
        texto:
          "Foi literalmente a minha primeira peça num palco de um teatro. Isso me deu mais nervoso e, ao mesmo tempo, conhecer o teatro era muito legal: poder conhecer os bastidores, a parte da coxia. Eu adorava quando a gente tinha aula em locais diferentes, não só no palco. Mas poder estar ali naquele palco, dividir com aquelas pessoas e depois me apresentar e ver, por exemplo, meus familiares indo me ver, estando lá naquele local, gostando da experiência; pessoas que nunca tinham ido ao teatro antes e foram, sabe?",
      },
      {
        texto:
          "Foi uma honra para mim ter feito parte da história do teatro, subindo e me apresentando no palco dele.",
      },
      {
        pergunta: true,
        texto:
          "Se você pudesse definir o Teatro Valdemar de Oliveira em duas imagens, uma de quando ele estava vivo e cheio de gente e outra de como ele está hoje, quais seriam?",
      },
      {
        texto:
          "O último período seria mais essa degradação do teatro. Mas eu tenho guardado, até hoje, o canhoto da minha peça. Para mim, o que representa muito é esse canhoto, porque vai ser uma experiência que sempre estará viva. Mesmo que ela tenha passado, mesmo que já tenha acabado, ela sempre estará viva, porque está sempre me construindo e fazendo parte de mim, assim como o teatro.",
      },
    ],
  },
  {
    nome: "Caio Machado",
    papel: "Jornalista e social media",
    chamada: "“Os icônicos lustres nas paredes sempre me chamavam a atenção.”",
    foto: {
      arquivo: fotoCaio,
      alt: "Retrato de Caio Machado.",
      ...creditoFotoEntrevistado,
    },
    blocos: [
      {
        texto: [
          italico(
            "Espectador do teatro na infância, a partir de passeios escolares, Caio Machado é jornalista e social media. Além disso, Machado também integra a direção musical de um grupo amador de teatro. A partir de sua entrevista, detalhes mais concretos sobre o Valdemar de Oliveira surgem através de sua análise.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Qual a importância do Teatro Valdemar de Oliveira para sua formação cultural?",
      },
      {
        texto:
          "Foi extremamente importante. Ter tido contato com teatro ainda na infância me fez criar paixão por esse universo. Não é à toa que digo que o Valdemar de Oliveira é uma das minhas primeiras lembranças de teatro. Ir para aquele ambiente era fantástico.",
      },
      {
        pergunta: true,
        texto:
          "Quando você esteve no Teatro Valdemar de Oliveira para as sessões, como percebeu a estrutura do local em termos de conforto, acústica, visibilidade e acolhimento do público?",
      },
      {
        texto:
          "Olha, acho que peguei uma fase boa do Valdemar. Não me lembro de ter reparado em grandes problemas estruturais. Para não dizer que não tinha nada, os icônicos lustres nas paredes sempre me chamavam a atenção. Não sei se pelo formato deles ou porque quase sempre faltava uma lâmpada ou outra. Os assentos eram confortáveis, e lembro de ter tido experiências tanto na parte de baixo quanto na de cima, sem grandes problemas.",
      },
      {
        texto:
          "Sobre a acústica, considero impecável. Inclusive, uma memória muito forte que tenho é a de que, em praticamente toda peça infantil que assisti lá, sempre aparecia um rapaz que não sei se era gestor do teatro ou alguém da produção do espetáculo. Só lembro que era sempre a mesma pessoa. Para controlar o volume das crianças, ele chamava a atenção da gente pelo microfone e, quando todo mundo finalmente fazia silêncio, desligava o microfone e mostrava que ainda dava para escutar perfeitamente o que ele dizia. Era justamente uma forma de provar que não precisava gritar e que, durante o espetáculo, o elenco também seria ouvido sem dificuldade, já que não estaria usando microfone.",
      },
      {
        pergunta: true,
        texto:
          "Na sua visão, qual era a importância de ter um espaço no centro do Recife que funcionava também como um polo de conhecimento e formação de público?",
      },
      {
        texto:
          "Sem sombra de dúvida, o Valdemar de Oliveira foi importantíssimo. O Recife já tem um déficit muito grande de equipamentos culturais e, quando um espaço como esse deixa de existir, a perda se torna ainda maior. O Valdemar carregava uma história muito forte, desde o TAP, e teve um papel fundamental na formação de novos artistas, mas não só nisso. Era também um espaço que mantinha a arte em circulação, aproximava o público do teatro e ajudava a criar o hábito de consumir cultura.",
      },
      {
        texto:
          "Estar no Centro do Recife tornava isso ainda mais significativo. Era um equipamento inserido numa região de grande circulação, acessível a públicos diferentes, que funcionava como um ponto de encontro entre artistas, estudantes e espectadores. Não era apenas um lugar onde se apresentavam peças, mas um espaço de troca, conhecimento e formação de público.",
      },
      {
        texto:
          "Ter um teatro ativo ali era também uma forma de manter o Centro vivo por meio da cultura. Por isso, perder um equipamento com essa história e essa função representa muito mais do que perder apenas uma sala de espetáculos.",
      },
      {
        pergunta: true,
        texto:
          "O que o Recife e Pernambuco perdem quando um equipamento cultural com esse porte e histórico deixa de funcionar? Você sente que faltam espaços com essa mesma vocação no centro da cidade hoje?",
      },
      {
        texto:
          "A perda de um espaço como o Valdemar não é só a perda física de um teatro. O Recife e Pernambuco perdem memória, continuidade e também uma possibilidade de ocupação cultural da cidade. Quando um equipamento com esse porte, essa história e essa vocação deixa de funcionar, abre-se um vazio que não é tão simples de preencher. Não basta existir outra sala de espetáculo. Existe toda uma relação construída ao longo dos anos entre aquele espaço, os artistas, as companhias e o público.",
      },
      {
        texto:
          "E sinto, sim, que hoje faltam espaços com essa mesma vocação no Centro. Principalmente equipamentos que não funcionem apenas como locais de apresentação, mas que tenham uma programação constante e consigam criar vínculo com quem produz e com quem consome cultura. No fim, quando um teatro como o Valdemar fecha, a cidade perde também um pouco da sua vida cultural cotidiana.",
      },
      {
        pergunta: true,
        texto:
          "Se você pudesse definir o Teatro Valdemar de Oliveira em duas imagens, uma de quando ele estava vivo e cheio de gente e outra de como ele está hoje, quais seriam?",
      },
      {
        texto:
          "Penso logo de cara numa imagem de muita alegria, supercolorida, com um toque a mais de vermelho, graças à estrutura do teatro. E como ele está hoje me lembra muito o fogo. Algo meio preto com marrom, em virtude dos incêndios. Triste. A fachada é uma memória muito viva dele em mim, então penso muito nela em pedaços.",
      },
    ],
  },
  {
    nome: "Betania Gonçalves",
    nomeCompleto: "Betania Gonçalves da Silva",
    papel: "Frequentadora desde a infância",
    chamada: "“O Recife é uma cidade que não preserva sua história.”",
    foto: {
      arquivo: fotoBetania,
      alt: "Retrato de Betania Gonçalves.",
      ...creditoFotoEntrevistado,
    },
    blocos: [
      {
        texto: [
          italico(
            "Betania tem 54 anos e frequentou o teatro da infância à vida adulta. Sua última ida ao Valdemar de Oliveira foi pouco antes do isolamento social da covid-19. Nesta entrevista, ela oferece uma rica leitura do ecossistema do teatro, passando por seu processo de envelhecimento.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Quais eventos costumava frequentar no Teatro Valdemar de Oliveira? Qual a importância deles para sua formação cultural?",
      },
      {
        texto:
          "Tenho 54 anos. O Valdemar de Oliveira fez parte da minha vida, da infância até a vida adulta. O teatro, para mim, tem memória de passeio em família, era o teatro das peças infantis. Tinha o vendedor de pipoca e o de bombom, foi o lugar onde meu imaginário infantil se encontrava com os personagens fantásticos das peças, que ficavam no saguão de entrada ao final de cada peça. Também foi o teatro para onde, todos os anos, a escola fazia as aulas-passeio.",
      },
      {
        texto:
          "Na adolescência, foi o teatro das produções do TAP. Minhas primeiras peças de costumes, as comédias tradicionais com piadas e referências nordestinas (às vezes machistas), e a lembrança da voz inesquecível de Renato Phaelante. Na idade adulta, dois momentos foram marcantes: o teatro era a casa de Cinderela, a Rainha do Deboche, que eventualmente teve que ir para um teatro maior devido ao sucesso; e minha última ida ao Valdemar foi para assistir à produção da turma do oitavo/nono ano da Escola Waldorf, pouco antes do isolamento social da covid-19.",
      },
      {
        texto:
          "Esse teatro, por ser privado, era uma escola de como ser sustentável sem incentivo: se manter somente pela arte e pelo aluguel do espaço. O Valdemar de Oliveira era um lugar elegante. E, pela atuação do TAP, tanto na formação de novos atores e atrizes quanto na produção prolífica de peças, ele era uma referência para o teatro em Pernambuco. Muitos jovens queriam ser do elenco do TAP.",
      },
      {
        pergunta: true,
        texto:
          "Quando você esteve no Teatro Valdemar de Oliveira para as sessões, como percebeu a estrutura do local em termos de conforto, acústica, visibilidade e acolhimento do público?",
      },
      {
        texto:
          "Tecnicamente falando, o Valdemar não era o teatro mais bem equipado da cidade, mas era suficiente para o que se propunha, com um bom palco, coxia, cortinas, ar-condicionado, bilheteria, sanitários etc. Ele tinha um diferencial: era um teatro que dispunha de uma praça na frente e de lugar para estacionar. Muitas vezes eu pedia a meus pais para chegar mais cedo e poder brincar na praça.",
      },
      {
        texto:
          "Nos últimos anos de vida do teatro, ele já mostrava que não estava mais bem cuidado. O que tinha sido um lugar de glamour e elegância estava se tornando um espaço de mofo e de descuido. Essa fase começou quando os membros do TAP foram envelhecendo sem construir um legado forte. É essa a associação que eu faço.",
      },
      {
        pergunta: true,
        texto:
          "Como era a movimentação e a vida urbana ao redor do teatro em dias de evento?",
      },
      {
        texto:
          "Tinha um restaurante que, na época, era lugar obrigatório antes ou depois das apresentações. Havia mais moradias perto do teatro. Então, o movimento dessas pessoas, tanto como frequentadoras do teatro quanto como moradoras dos arredores, dava sensação de segurança e de vida à área ao redor do teatro. Até certo tempo, ir ao Valdemar de Oliveira significava um programa completo. Não era simplesmente sair de casa, ver a peça e voltar, mas usufruir da praça, encontrar pessoas, fazer uma refeição ou um happy hour. Era um evento de socialização.",
      },
      {
        pergunta: true,
        texto:
          "O que o Recife e Pernambuco perdem quando um equipamento cultural com esse porte e histórico deixa de funcionar? Você sente que faltam espaços com essa mesma vocação no centro da cidade hoje?",
      },
      {
        texto:
          "O Recife é uma cidade que não preserva sua história. Prefere construir novidade e deixar para trás as coisas velhas.",
      },
      {
        texto:
          "A cidade perde um espaço de formação cultural, mas perde também as pessoas circulando na praça, no início da Conde da Boa Vista, onde ainda há muitas pessoas morando. Perde um equipamento localizado numa área bem servida de transporte público e perde essa referência de ter sido um espaço cultural sustentável. Isso faz falta.",
      },
      {
        pergunta: true,
        texto:
          "Se você pudesse definir o Teatro Valdemar de Oliveira em duas imagens, uma de quando ele estava vivo e cheio de gente e outra de como ele está hoje, quais seriam?",
      },
      { texto: "1. Pirulito daquele grande, enrolado, de várias cores." },
      { texto: "2. Faixa de Gaza depois do bombardeio de Israel." },
    ],
  },
  {
    nome: "Vitorino",
    papel: "Atriz e estudante de Teatro",
    chamada:
      "“A minha ideia daquele teatro era a de um teatro em deterioração.”",
    foto: {
      arquivo: fotoVitorino,
      alt: "Retrato de Vitorino.",
      credito: "Acervo pessoal de Manoa Vitorino",
      licenca: licencaSemRegistro,
      acervo: "Acervo pessoal de Manoa Vitorino",
    },
    blocos: [
      {
        texto: [
          italico(
            "Estudante do curso de Teatro da UFPE, Vitorino é atriz e tem uma relação afetiva com o Teatro Valdemar de Oliveira. Quando tinha 16/17 anos, há cerca de 15 anos atrás, ela atuou no Valdemar de Oliveira através de um grupo amador de teatro. Nesta entrevista, a atriz comenta a importância do Valdemar na sua formação artística e promove reflexões a partir de suas memórias.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Como era subir no palco do Teatro Valdemar de Oliveira? Quais memórias marcantes das suas apresentações você guarda com mais carinho?",
      },
      {
        texto:
          "A sensação de subir naquele palco era muito boa. Na época, acho que eu tinha uns 16 anos e, para mim, era muito mágico. Era um teatro que já estava meio surrado, velho de guerra, e a pauta, inclusive, era muito cara. Mas eu ficava olhando as estruturas e pensando em como ele deveria ser quando era novo. Subir no palco pela primeira vez lá foi muito incrível. A plateia cheia e eu, finalmente, me apresentando num teatro. Porque antes eu me apresentava em igreja, em palco de escola ou na rua. Mas aquilo era um teatro, sabe? Parecia mais sério.",
      },
      {
        texto:
          "Sou apaixonada por teatro e, no palco, eu ficava pensando em quantas pessoas já tinham pisado ali. Acho que os momentos que eu mais guardo com carinho, não foram no palco. Foram os de ver o teatro antes da apresentação e entrar pelo corredor lateral, que era por onde a gente entrava. A gente chegava de manhã, para ensaiar e se arrumar para a encenação da noite, e a gente subia as escadas que iam para os camarins. Faz muito tempo que eu não penso nisso: subir aquelas escadinhas, ir lá para os camarins. Para mim, essa era a parte mais legal.",
      },
      {
        texto:
          "As lâmpadas dos camarins não acendiam, a minha ideia daquele teatro era a de um teatro em deterioração. Sem querer dizer que eu nasci no Teatro Valdemar de Oliveira, mas, quinze anos atrás, ele já estava caindo aos pedaços. As coxias também eram as minhas partes preferidas: ficar indo e voltando, decorando ou passando texto, me concentrando antes de entrar em cena. A cena era massa, mas o antes era melhor, sabe? E eu ficava espiando pela brechinha da cortina para ver se o teatro estava enchendo, era massa.",
      },
      {
        pergunta: true,
        texto:
          "Como era a dinâmica nos camarins, nos ensaios e no contato com o público? O teatro tinha alguma particularidade que o diferenciava de outros palcos do Recife?",
      },
      {
        texto:
          "A dinâmica nos camarins era dividida. Acho que eram dois, mas não tenho certeza. Quando acabava, juntava todo mundo e a dinâmica era essa: a gente rindo e perturbando uns aos outros. Depois, a gente descia para ensaiar com o figurino no palco e passávamos vários ensaios lá, a tarde todinha ensaiando. E ficávamos esperando a galera da técnica para ensaiar com som, com iluminação e tal.",
      },
      {
        texto:
          "O contato com o público era no final, quando a gente ia agradecer. Recebíamos os elogios e as críticas e íamos falar com o público. Era muito massa falar com o público, eles sempre queriam esperar a gente para conversar. Sobre se tinha alguma particularidade que o diferenciava de outros palcos do Recife, acho que a energia era a de um local meio abandonado, sabe?",
      },
      {
        texto:
          "Os assentos eram ok. Tinha ar-condicionado no teatro em si, mas nos camarins, nossa… E as paredes… Eu achava ele um local beirando o abandono, digamos. Ele tinha um cheiro também, não sei se era mofo, não sei o quê. Não é nem que fosse velho, porque o Teatro de Santa Isabel é bem velho, ele era um pouco descuidado.",
      },
      {
        pergunta: true,
        texto:
          "O Valdemar de Oliveira é historicamente reconhecido como um berço de formação e profissionalização de atores em Pernambuco. De que maneira passar por esse palco impactou a sua trajetória e a da sua companhia?",
      },
      {
        texto:
          "Nossa, me apresentar no Teatro Valdemar de Oliveira impactou tudo na minha vida. Eu decidi que queria fazer teatro aos 7 anos de idade, no Teatro Deodoro, lá de Maceió. Quando voltei para Recife com minha mãe, eu já sabia que queria fazer teatro. Acabei conhecendo esse grupo, fui falar com a diretora e ela me aceitou de boa. Era diferente, porque a gente era amador, mas eu estava me apresentando em um lugar que as pessoas iam me ver, meus amigos iam me ver. Tinha uma importância, eu me sentia muito atriz. Acho que isso ajudou na minha autoestima artística. Tanto é que, quando saí desse grupo para fazer faculdade de outra coisa, eu adoeci durante um tempo. Adoeci longe do teatro, longe dos palcos.",
      },
      {
        texto:
          "Acho que o Teatro Valdemar de Oliveira é mesmo um berço de formação e de profissionalização. Mesmo eu não tendo estudado lá, foi meio que um estudo na prática. Nossa, errei tanto, eu era ruim, falava muito baixo. Me apresentar lá me moldou muito e, hoje, eu tenho uma potência vocal massa, porque ouvi bastante as pessoas dizendo: “Olha, a sua apresentação foi massa, mas você fala muito baixo”. Me formou muito o contato com o público: “Aquilo que você falou não tem nada a ver”, “Você precisa prestar mais atenção na personagem”. Era o meu primeiro contato com o teatro fora da igreja e da escola, foi muito importante. Acho que o público me formou, o teatro me formou.",
      },
      {
        texto:
          "Depois, eu voltei para o teatro e participei de outros cursos, mas devo muita coisa da minha carreira ao Teatro Valdemar de Oliveira: a ter começado lá, a ter estreado lá. Eu devo muito ao Teatro Valdemar de Oliveira. Impactou bastante a minha vida me apresentar e acredito que impactou a vida de muita gente. Aquele teatro é muito importante.",
      },
      {
        pergunta: true,
        texto:
          "Como é para você, que já viveu o teatro em seu ápice, ver aquele mesmo palco hoje consumido pelo fogo e em ruínas? Que falta esse espaço faz para os grupos locais e para as novas gerações de artistas?",
      },
      {
        texto:
          "É muito triste, sabe? Porque era um teatro muito acessível. Muita gente se apresentava lá e, realmente, foi o berço da formação. Fico pensando em quantas pessoas já passaram por lá e quantas não passaram, porque ele não existe há um tempo. É muito triste ver um teatro tão importante para a cidade do Recife desse jeito. É como o Teatro do Parque, só que o Teatro do Parque está restauradíssimo, e eu não entendo por que o Teatro Valdemar de Oliveira não está. Acho uma pena e acredito que a falta é muito grande. Muita gente não vai se apresentar lá, não vai nascer lá, não vai ser acarinhada por aquele teatro, mesmo com as dificuldades e com as coisas meio precárias. Era complicado na época, mas, mesmo assim, as coisas poderiam ter melhorado e não piorado. Acho muito triste isso.",
      },
      {
        pergunta: true,
        texto:
          "Se você pudesse definir o Teatro Valdemar de Oliveira em duas imagens, uma de quando ele estava vivo e outra de como ele está hoje, quais seriam?",
      },
      {
        texto:
          "Sei que, quando ele existia, estava vivo. Era muita coisa que acontecia ali. Lembro de passar e ver os cartazes das peças que iam se apresentar. Lembro também dos meus colegas dizendo que lotava de gente ali para ver aquelas peças nos fins de semana. Lembro do meu primeiro fim de semana me apresentando lá, para mim foi incrível. Eu me senti tão chique me apresentando no primeiro dia. Tinha gente vendendo pipoca, tinha a vida acontecendo de um jeito muito mágico.",
      },
      {
        texto:
          "Acho que a imagem seria a dele mesmo, sabe? A imagem da madeira, a imagem dos assentos, a imagem do palco e das pessoas que queriam tanto fazer o teatro acontecer. E parece que todo esse movimento não existe mais.",
      },
      {
        texto:
          "A gente falava que ia se apresentar no Teatro Valdemar de Oliveira e a galera ficava: “Hã? Onde? Tem um teatro ali na Boa Vista?”. Não sabiam nem que ali tinha um teatro, mas a galera da arte sabia. E a galera não tem mais essa opção. E num país em que a arte está sendo cada vez mais sucateada, mas, ao mesmo tempo, cada vez mais necessária, não ter um teatro é complicado.",
      },
    ],
  },
  {
    nome: "Marcos Portela",
    papel: "Artista e fotógrafo",
    chamada: "“um misto de vulnerabilidade extrema e poder absoluto”",
    foto: {
      arquivo: fotoMarcosPortela,
      alt: "Retrato de Marcos Portela.",
      credito: "Acervo pessoal de Marcos Portela",
      licenca: "Sem licença registrada; uso pedido pela equipe em 2026-12-06",
      acervo: "Acervo pessoal de Marcos Portela",
    },
    blocos: [
      {
        texto:
          "A experiência de Marcos resume uma das dimensões mais importantes do Valdemar: A de ser, ao mesmo tempo, lugar de espetáculo e de aprendizado.\n\nPara Marcos, pisar naquele palco significava atravessar uma fronteira, uma “transição abrupta entre o mundo real e a realidade da cena”.\n\nEm 1988, foi convidado por Rogério Costa e Geninha da Rosa Borges para participar do espetáculo “Massacre”, sem imaginar que permaneceria por tanto tempo no grupo, de onde saiu em 2016.\n\nNesse período, passou a participar não apenas como ator da companhia, mas também como diretor de um espetáculo escrito por Valdemar de Oliveira, com adaptação de Fernando de Oliveira. De 2001 a 2017, também ministrou o curso de Formação de Ator e também foi administrador do teatro.",
      },
      {
        citacao: true,
        texto: "“um misto de vulnerabilidade extrema e poder absoluto”",
      },
    ],
  },
  {
    nome: "Marcos Alves",
    papel: "Professor e artista",
    chamada:
      '"O Valdemar foi o primeiro teatro em que entrei, ainda criança..."',
    blocos: [
      {
        texto: [
          italico(
            "Marcos assistiu a espetáculos infantis no Valdemar na infância, nos anos 1990. Já adulto, subiu ao palco como ator de curso e de esquetes.. Integra um grupo em que, segundo ele, “quase todos pisaram no palco do Valdemar”, e ganhou prêmio em festival de esquetes de lá. A partir desta entrevista, é possível analisar uma relação de afeto e memória do entrevistado com o teatro, que possui uma tatuagem com as coordenadas geográficas do Valdemar de Oliveira.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Como era subir ao palco do Teatro Valdemar de Oliveira? Quais memórias marcantes das suas apresentações lá você guarda com mais carinho?",
      },
      {
        texto:
          "Era uma das melhores sensações. O Valdemar foi o primeiro teatro em que entrei, ainda criança, para assistir a espetáculos infantis. Então, quando subi no palco já adulto, me sentia sendo um daqueles a que um dia eu assisti, como se o tempo parasse e eu juntasse tudo. E a maior lembrança foi a do primeiro curso que fiz: na minha primeira vez no palco, eu abrindo o espetáculo, vindo da plateia. Foi louco.",
      },
      {
        pergunta: true,
        texto:
          "Como era a dinâmica nos camarins, nos ensaios e no contato com o público? O teatro tinha alguma particularidade que o diferenciava de outros palcos do Recife?",
      },
      {
        texto:
          "O camarim tinha suas limitações. Na minha época, não tinha modernidade nenhuma, então as partes deles davam uma sensação de que parou no tempo. Quanto ao público, nos dias de espetáculo, ouviam-se os burburinhos do hall de entrada, porque era tudo muito próximo. E, sim, tinha uma energia especial. A história do teatro, do TAP, tinha um peso, sabe? Como se pensasse quantas pessoas foda já pisaram nesse palco.",
      },
      {
        pergunta: true,
        texto:
          "O Valdemar de Oliveira é historicamente reconhecido como um berço de formação e profissionalização de atores em Pernambuco. De que maneira passar por esse palco impactou a sua trajetória e a da sua companhia?",
      },
      {
        texto:
          "Fiz grandes amizades, tive grandes experiências. Faço parte de um grupo em que quase todos pisaram no palco do Valdemar. Ganhei prêmio em festival de esquete de lá. Não tem como a gente falar do Valdemar e não sentir um saudosismo.",
      },
      {
        pergunta: true,
        texto:
          "Como é para você, que já viveu o teatro em seu ápice, ver aquele mesmo palco hoje consumido pelo fogo e em ruínas? Que falta esse espaço faz para os grupos locais e para as novas gerações de artistas?",
      },
      {
        texto:
          "É revoltante. Como deixam um aparelho cultural tão importante ser destruído? Por que quem estava à frente não tomou atitude? Sobre a falta, sei de muitos grupos que, hoje, são até reconhecidos, e que começaram e tiveram suas primeiras experiências artísticas lá no Valdemar. Como não ter esse teatro não impactaria as novas gerações, que não vão ter essas oportunidades?",
      },
      {
        pergunta: true,
        texto:
          "Se você pudesse definir o Teatro Valdemar de Oliveira em duas imagens, uma de quando ele estava vivo e cheio de gente e outra de como ele está hoje, quais seriam?",
      },
      {
        texto:
          "Já vi aquele teatro lotado. Na praça da frente, tinha mais gente que lugar dentro do teatro, o Teatro Valdemar de Oliveira foi assassinado. E digo mais: muitas pessoas queriam ajudar a mantê-lo vivo, mas preferiram a morte dele. Eu tenho até uma tatuagem com as coordenadas geográficas do Teatro Valdemar de Oliveira.",
      },
      {
        pergunta: true,
        texto:
          "Quando você esteve no Teatro Valdemar de Oliveira para as sessões, como percebeu a estrutura do local em termos de conforto, acústica, visibilidade e acolhimento do público?",
      },
      {
        texto:
          "Não era moderno, dava uma sensação de que era anos 80, mas era gostoso assistir a peças lá. Já nos últimos anos dele, estava bem precário.",
      },
      {
        pergunta: true,
        texto:
          "Como era a movimentação e a vida urbana ao redor do teatro em dias de evento?",
      },
      {
        texto:
          "Tinha vida. Eu pequeno, anos 90, um monte de colégio em filinhas indo assistir a teatro infantil. Já adolescente, nos dias de espetáculo, tinha bastante movimento. Diferente de hoje, que se passa ali com medo, tudo escuro, esquisito.",
      },
      {
        pergunta: true,
        texto:
          "O que o Recife perde quando um equipamento cultural com esse porte deixa de funcionar?",
      },
      {
        texto:
          "Perde muito. No mínimo, era para ser um museu do teatro pernambucano.",
      },
    ],
  },
  {
    nome: "Brenda",
    papel: "Jornalista",
    chamada: "“Quando a gente perde um pajé, perde uma biblioteca inteira.”",
    blocos: [
      {
        texto: [
          italico(
            "Brenda frequentou o teatro na infância, com a escola, e cresceu frequentando a Boa Vista, onde a família mora. A mãe fez teatro, a tia é artista visual e a avó escrevia poemas. Atualmente, ela é jornalista e trabalha no apoio administrativo do Cinema São Luiz. A partir de sua entrevista, é possível entender a dor de uma pessoa que visitou os escombros do teatro que fez sua infância.",
          ),
        ],
      },
      {
        pergunta: true,
        texto:
          "Quais eventos costumava frequentar no Teatro Valdemar de Oliveira? Qual a importância deles para sua formação cultural?",
      },
      {
        texto:
          "No Valdemar de Oliveira, eu contava muito com a minha escola, ela mobilizava os alunos. Era um grande evento, de estimular os pais a pagar o ingresso, e a gente ficava naquela ânsia. Uma ânsia de ir para aquele lugar, ver aquela estrutura, para mim, era mágica. Quando a gente é criança, tem aquela coisa do lúdico. Eu vi peças como “A Bela e a Fera”, muito do teatro infantil daqui, de montagens ligadas a Roberto Costa. Eram sempre esses contos de fadas, coisa linda. E o caminho até o teatro era empolgante.",
      },
      {
        texto:
          "A importância do Valdemar na minha formação cultural: o Valdemar se tornou um pilar para mim. Eu gosto de teatro, e tanto ele quanto o Teatro do Parque fizeram muito parte da minha vida. Por causa dele também, daquele espaço, aquelas cadeiras, tinham uns detalhes dourados. Tinha uma partezinha em cima também, que era bem disputada para sentar, um balcãozinho como tem no São Luiz. E eu lembro desse brilho, sabe?",
      },
      {
        texto:
          "Acho que aquele teatro tinha um brilho diferente. Acho que cada teatro aqui do Recife tem uma magia diferente, talvez por essa memória de criança. Eu sempre tive um apego à cultura, porque minha mãe fez teatro e minha tia é artista visual. Minha avó também gostava muito de fazer poemas. Então, sempre estive nesse meio da cultura, e hoje trabalho exatamente num espaço de cultura: o Cinema São Luiz, no apoio administrativo. Acho que meio que foi uma linha, uma base muito importante, de ser humano, do que eu sou, da minha personalidade, da forma como me expresso, de vivências, de coisas em que acredito.",
      },
      {
        pergunta: true,
        texto:
          "Quando você esteve no Teatro Valdemar de Oliveira para as sessões, como percebeu a estrutura do local em termos de conforto, acústica, visibilidade e acolhimento do público?",
      },
      {
        texto:
          "O teatro era muito lindo, quando era bem cuidado. A galera que trabalhava lá era muito receptiva, e era organizado, em várias turmas. Percebo que isso se perdeu, sabe? Esse vínculo mais forte das escolas com o teatro. É uma coisa que me preocupa muito, porque o teatro é uma expressão artística que realmente nos molda: para a leitura, para o entendimento das narrativas, às vezes para buscar entender a nossa presença no mundo.",
      },
      {
        pergunta: true,
        texto:
          "Na sua visão, qual era a importância de ter um espaço no centro do Recife que funcionava também como um polo de conhecimento e formação de público?",
      },
      {
        texto:
          "Era algo muito majestoso para uma criança vivenciar, sabe? Eu era fissurada em ir para lá. Dentro do ônibus, era uma diversão enorme, aquela coisa de passeio. Mas, quando eu chegava lá, eu via aquela estrutura e era uma briga para conseguir o melhor lugar, o mais perto do palco. E essa sensação de que a gente está num lugar que é nosso e que vai nos transportar para um lugar que a gente não espera, e que é próximo, porque o teatro tem esse sentimento.",
      },
      {
        pergunta: true,
        texto:
          "Como era a movimentação e a vida urbana ao redor do teatro em dias de evento?",
      },
      {
        texto:
          "Tinha uma praça em frente ao teatro. A gente tinha uma vida urbana até um pouco pacata. O Centro sempre teve muito fluxo também, mas ali, naquela região específica, eu achava um pouco pacato, pela lembrança que tenho, pensando na Praça Oswaldo Cruz. O Centro do Recife perdeu um pouco desse espírito que tinha. Eu estava lembrando esses dias da Rua da Imperatriz, onde a gente tinha estátuas vivas, que também são uma expressão teatral ao ar livre, e as crianças também não estão tendo o privilégio de ver isso. Era uma coisa que partia da gente, sabe? Era povo criando para o povo. E é uma coisa que me deixa indignada: como está tudo virando concreto, como está tudo virando cinza. O que aconteceu com o Valdemar?",
      },
      {
        texto:
          "Falando nisso, dá uma vontade de chorar um pouco, porque foi muita coisa boa. Me lembro dos meus colegas de turma nessas horas. Era muito divertido, muito legal. As crianças de hoje, infelizmente, não vão ter acesso a esse lugar, porque o nosso poder público falhou. É um lugar que faz muita falta. Aconteceu uma coisa similar com o Teatro do Parque: passou tantos anos fechado, e eu ficava muito angustiada quando ele estava trancado, trancado em si mesmo. Mas com o Valdemar foi muito pior.",
      },
      {
        pergunta: true,
        texto:
          "O que o Recife e Pernambuco perdem quando um equipamento cultural com esse porte e histórico deixa de funcionar? Você sente que faltam espaços com essa mesma vocação no centro da cidade hoje?",
      },
      {
        texto:
          "Aqui no Centro, espaços como o Valdemar, ainda resistem. Tem o Teatro do Parque, o Teatro de Santa Isabel, e aqui na Rua da Aurora a gente tem o Ariano Suassuna. Ainda é uma resistência. A gente tem aqui o Cinema São Luiz, tem muita coisa que ainda está sendo preservada, mas a gente precisa ficar muito atento. Trazer as crianças para esses espaços, para que elas entendam o mundo a partir da magia do teatro, é fundamental para a gente entender valores e princípios.",
      },
      {
        texto:
          "Como eu vim falando, tem espaços abandonados aqui no Centro que mereciam ser revitalizados. Ali na Rua do Príncipe, por exemplo, tem uma casona enorme. Não sei o que era, mas ali se poderia criar um espaço cultural, sabe? Falta esse olhar. E o que eu mais vejo aqui é o pessoal criticando a quantidade de ocupações que está tendo. Se o poder público nada faz com esses espaços, o que vai acontecer? Eu vi os Correios morrer. Vi pingueira, goteira… E isso aconteceu com o Valdemar. O Valdemar ficou fechado, não tinha preservação, não tinha segurança, não tinha nada, e queimaram.",
      },
      {
        texto:
          "E é isso que vai acontecer com o Centro se o povo não resistir à especulação. Porque a força motriz do Centro do Recife sempre foi o povo: os preços acessíveis, o preço popular, o comércio popular, os ambulantes. Não se faz este lugar sem o povo, não. Mas o que estão fazendo com o Centro do Recife é tentar elitizar, porque eles conseguem mais. E estão fazendo prédio e expulsando a galera, tirando as pessoas da proximidade com a sua própria comunidade, com o seu ganha-pão. Então, sim, isso é muito problemático. Muito problemático.",
      },
      {
        pergunta: true,
        texto:
          "Se você pudesse definir o Teatro Valdemar de Oliveira em duas imagens, uma de quando ele estava vivo e cheio de gente e outra de como ele está hoje, quais seriam?",
      },
      {
        texto:
          "Uma imagem que definia muito o Teatro Valdemar de Oliveira, para mim, é que ele era tipo um sol, com uma potência enorme. Acho que estou falando muito de magia, mas era uma magia reluzente. O Valdemar fazia o olho da gente brilhar de estar naquele espaço. E o que eu vejo hoje, como eu falei: destroços.",
      },
      {
        texto:
          "Uma guerra silenciosa. Uma guerra tem destroços. Acho que a guerra mais perigosa é aquela que não se anuncia, aquela que, dia após dia, vai tirando pedacinho de um patrimônio. Então, se a gente não lutar para preservar os lugares que ainda estão de pé hoje, não sabemos se amanhã os nossos filhos, os nossos netos, os nossos bisnetos vão conhecer esses lugares.",
      },
      {
        texto:
          "A importância de ter esse espaço no Centro do Recife era fundamental para entendermos o que é o Recife, o que é Pernambuco, o que é o mundo. Por que as coisas são como são, ou como podem ser de um jeito que eu nunca imaginei? O teatro traz essa construção imagética enorme, e as crianças hoje em dia estão perdendo isso.",
      },
      {
        texto:
          "Isso faz falta. As crianças hoje em dia não estão tendo a dimensão do que é criar uma história do zero. Não estou dizendo que são todas, mas uma grande maioria não quer parar para pensar, querem tudo ali em 3 minutos no TikTok. Eu me preocupo muito com essa lacuna no Recife, porque era um espaço muito rico de resistência para atores e diretores estarem presentes, para fazer a nossa cultura acontecer. É muito grave um teatro morrer dessa forma. Sabe quando tem aquela frase que diz que, quando a gente perde um pajé, perde uma biblioteca inteira? Acho que isso também cabe para os espaços culturais do Recife.",
      },
      {
        texto:
          "Eu cheguei a ir aos escombros de lá e fiquei olhando, olhando, olhando, e lembrando. Foi muito forte para mim, porque é uma tristeza imensa ver um lugar que eu frequentava quando era criança destruído pela ganância, pela especulação imobiliária. Acho que as pessoas precisam relembrar isso.",
      },
    ],
  },
];
