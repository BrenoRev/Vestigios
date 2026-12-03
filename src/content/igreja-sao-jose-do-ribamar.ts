import fotoRibamarOrigem from "../assets/images/foto-ribamar-origem.jpg?responsiva";
import fotoRibamarSignificado from "../assets/images/foto-ribamar-significado.jpg?responsiva";
import fotoRibamarIrmandade from "../assets/images/foto-ribamar-irmandade.jpg?responsiva";
import fotoRibamarFachada from "../assets/images/foto-ribamar-fachada.jpg?responsiva";
import fotoRibamarMatrizPlaca from "../assets/images/foto-ribamar-matriz-placa.jpg?responsiva";
import fotoRibamarMatrizAltar from "../assets/images/foto-ribamar-matriz-altar.jpg?responsiva";
import fotoRibamarMatrizPorta from "../assets/images/foto-ribamar-matriz-porta.jpg?responsiva";
import fotoRibamarCotidianoRua from "../assets/images/foto-ribamar-cotidiano-rua.jpg?responsiva";
import fotoRibamarCotidianoFachada from "../assets/images/foto-ribamar-cotidiano-fachada.jpg?responsiva";
import fotoRibamarImportancia from "../assets/images/foto-ribamar-importancia.jpg?responsiva";
import fotoRibamarDegraus from "../assets/images/foto-ribamar-degraus.jpg?responsiva";
import fotoRibamarFuturo from "../assets/images/foto-ribamar-futuro.jpg?responsiva";
import { licencaSemRegistro } from "./creditos";
import type { ConteudoRibamar } from "../types/historias";
import { pendente } from "./pendente";
import { negrito } from "./texto";

/** Texto do protótipo de 2026-12-01, transcrito literalmente: grafia e pontuação ficam como no original. */
export const igrejaSaoJoseDoRibamar: ConteudoRibamar = {
  cabecalho: {
    rotuloRetornar: "Voltar para a página principal",
    caminho: "Vestigios / 04 Outras histórias desta cidade /",
    atual: " Igreja São José do Ribamar",
    atualRegularSoNoDesktop: true,
    titulo: "Um templo abandonado:",
    subtitulo: "a história da Igreja São José do Ribamar",
  },
  origem: {
    titulo: "A origem de um templo construído por trabalhadores",
    texto:
      "A Igreja de São José do Ribamar foi, primariamente, fundada por marceneiros e carpinteiros em 1653 – tendo estes se articulado com instituições paroquiais, que por sua vez criaram a Irmandade dos Marceneiros, Carpinteiros e Pedreiros –, foi concluída apenas em 1735. Em 1752 a irmandade pediu à Câmara do Recife o registro de um terreno junto à cacimba do Cajueiro para fundar o templo em honra de São José, padroeiro dos artífices.\n\nO bispo de Olinda autorizou a obra no mesmo ano e exigiu cinco degraus acima da rua, para proteger a igreja das cheias do rio. A pedra fundamental foi lançada em 29 de junho de 1752, e a imagem do santo entrou no templo em 1754, na presença do governador Correia de Sá.",
    imagem: {
      arquivo: fotoRibamarOrigem,
      alt: "Pintura antiga de uma rua do Recife, com casario e torres de igreja.",
      credito: "Marcelo Mac Cord",
      licenca: licencaSemRegistro,
      acervo: "Marcelo Mac Cord",
    },
  },
  significado: {
    titulo: "O significado de Ribamar e as origens contestadas",
    texto:
      'O nome "Ribamar" indica um lugar à beira-mar, e a igreja ficava de fato à margem do Capibaribe. Hoje ela está a cerca de 200 metros da água, por causa dos aterros dos séculos XIX e XX.\n\nA tradição que liga o templo a uma capela de 1653, no fim do período holandês, é contestada. O pesquisador Ricardo Pacheco, em seu livro "Um templo e seus tempos: a igreja de São José do Ribamar do Recife", considera que essa data foi gravada na fachada só no início do século XX, para associar o prédio ao período holandês.',
    imagem: {
      arquivo: fotoRibamarSignificado,
      alt: "Fachada branca da Igreja de São José do Ribamar, vista da rua.",
      credito: "Fundaj",
      licenca: licencaSemRegistro,
      acervo: "Fundação Joaquim Nabuco",
    },
  },
  irmandade: {
    titulo: "Da irmandade à matriz paroquial",
    texto:
      "Como características de sua atuação eclesiástica, no ano de 1837, a irmandade anunciava procissões do padroeiro que percorriam as ruas dos bairros de Santo Antônio e do Recife.\n\nEm 1754, a procissão que levou a imagem de São José ao novo templo saiu da Congregação, e o governador relatou ter jantado na Madre de Deus no mesmo dia. Em 1844 a igreja passou a ocupar posição de destaque na hierarquia paroquial.\n\nA lei provincial nº 133 criou a freguesia de São José do Recife e determinou que sua matriz seria a igreja de São José, o que desmembrou a região do centro da cidade. Em 1864 foi concluída uma nova Igreja Matriz da paróquia, e a velha igreja voltou à administração da irmandade. Se você tem em mente uma relação específica com as matrizes do Corpo Santo ou do Pilar, preciso de uma fonte que a documente antes de afirmá-la.",
    imagem: {
      arquivo: fotoRibamarIrmandade,
      alt: "Altar-mor dourado no interior da igreja.",
      credito: "Tripadvisor (reprodução)",
      licenca: licencaSemRegistro,
      acervo: "Tripadvisor",
    },
  },
  estrutura: {
    titulo: "A estrutura da Igreja",
    subtitulo: "As diferentes etapas de construção",
    introducao:
      "Quanto à arquitetura, o prédio reúne camadas de diferentes épocas:",
    texto:
      "Sobre o arco da capela-mor estão as datas 1752 e 1778, que marcam duas etapas de obra.\n\n\nA estrutura original, a volumetria e a disposição dos altares são características da arquitetura religiosa do século XVIII.\n\n\nOs altares laterais foram sendo construídos pelas irmandades ao longo do século XIX, e em 1896 a igreja reabriu depois de três anos de reformas internas.",
    imagem: pendente(
      'ilustração de "A estrutura da Igreja" na página da Igreja São José do Ribamar (quadriculado no Figma: 457 × 338 no Desktop); o Design pediu: que relacione o descritivo das estruturas com as datas 1752 e 1778, Design',
    ),
  },
  fachada: {
    titulo: "A fachada e os símbolos de São José",
    texto: [
      "Nesse mesmo ano foi autorizada a planta da torre sineira, e em 1902 a fachada recebeu relevos decorativos com ",
      negrito("cajado, ramo de açucena, esquadro e compasso"),
      ", símbolos de São José que também remetem à maçonaria.\n\nO IPHAN tombou o edifício em 1980, com inscrições nos Livros Histórico e das Belas Artes.\n\nSegundo a Folha de Pernambuco, a igreja e seu entorno passarão por requalificação em parceria com o Iphan, com obras previstas para 2026.",
    ],
    imagem: {
      arquivo: fotoRibamarFachada,
      alt: "Frontão da igreja, com ornamentos e uma cruz no alto.",
      credito: "Tripadvisor (reprodução)",
      licenca: licencaSemRegistro,
      acervo: "Tripadvisor",
    },
  },
  rota: {
    titulo: "A rota católica",
    subtitulo: "Afinal, a Igreja do Ribamar é a matriz de São José?",
    partes: [
      'Entornada por diversas matrizes, integrando uma espécie de "rota católica" entre os bairros de São Pedro, Santo Antônio e São José, a própria existência da Igreja de São José do Ribamar desperta uma recorrente dúvida na mente de fiéis: afinal de contas, a capela é ou não é a matriz de São José?',
      "Segundo o artigo 'Dimensões do Pertencimento numa Irmandade de Artífices', do pesquisador Itacir Marques da Luz, em 1844, quando foi criada a freguesia de São José do Recife, a própria Igreja de São José do Ribamar foi designada sua matriz.\n\nA designação era provisória: o bispo aceitava que ela exercesse a função enquanto não se edificasse, em lugar próprio, uma nova matriz.\n\nEssa nova Igreja Matriz da paróquia foi concluída em 1864, e a velha igreja voltou à administração da Irmandade de São José do Ribamar.",
      "Ou seja, a Matriz de São José nasceu para substituí-la nessa função, e a partir daí o Ribamar seguiu como templo da irmandade, e não como filial paroquial.\n\nRicardo Pacheco também aponta que, a partir de meados do século XX, a comunidade religiosa passou a descuidar da igreja, em razão do esvaziamento das irmandades.",
    ],
    imagens: [
      {
        arquivo: fotoRibamarMatrizPlaca,
        alt: "Placa com o nome da Igreja de São José do Ribamar na parede.",
        credito: "Tripadvisor (reprodução)",
        licenca: licencaSemRegistro,
        acervo: "Tripadvisor",
      },
      {
        arquivo: fotoRibamarMatrizAltar,
        alt: "Altar lateral com a imagem de uma santa.",
        credito: "Tripadvisor (reprodução)",
        licenca: licencaSemRegistro,
        acervo: "Tripadvisor",
      },
      {
        arquivo: fotoRibamarMatrizPorta,
        alt: "Porta azul da igreja, com a madeira desgastada.",
        credito: "Jessica Oliveira da Silva (acervo pessoal)",
        licenca: licencaSemRegistro,
        acervo: "Acervo pessoal de Jessica Oliveira da Silva",
      },
    ],
  },
  movimento: {
    titulo: "Do movimento ao sumiço",
    cotidiano: {
      titulo: "A igreja e a vida cotidiana do bairro",
      texto:
        "O cotidiano da Igreja de São José do Ribamar refletia os ânimos de um centro urbano em transformação. O templo mantinha sua dinâmica de fé integrada à vida dos comerciantes e moradores locais. Ao longo da semana, as missas diárias ocorriam habitualmente em horários fixos, com celebrações matutinas por volta das 7h ou 8h e encontros vespertinos. As celebrações acabavam atraindo tanto trabalhadores da zona comercial antes do expediente quanto fiéis idosos residentes da região.\n\nAs atividades religiosas realizadas na Igreja costumavam guiar os momentos marcantes da comunidade frequentadora. Aos finais de semana, o espaço ganhava nova vida com a realização de batismos, especialmente aos domingos pela manhã, e de casamentos ao fim da tarde ou início da noite. Os fiéis que frequentavam a igreja formavam um público diverso: de herdeiros de antigas famílias do bairro até feirantes e trabalhadores do entorno do Mercado de São José, além de devotos de São José que vêm de outros pontos da Região Metropolitana do Recife para pagar promessas, quaisquer cidadão ou cidadã católico ansiava professar sua fé na Igreja, principalmente no período da grande festa anual do padroeiro em 19 de março.",
      imagens: [
        {
          arquivo: fotoRibamarCotidianoRua,
          alt: "Rua em frente à igreja, com tapumes e motos estacionadas.",
          credito: "Jessica Oliveira da Silva (acervo pessoal)",
          licenca: licencaSemRegistro,
          acervo: "Acervo pessoal de Jessica Oliveira da Silva",
        },
        {
          arquivo: fotoRibamarCotidianoFachada,
          alt: "Fachada da igreja com placas de obra à frente.",
          credito: "Jessica Oliveira da Silva (acervo pessoal)",
          licenca: licencaSemRegistro,
          acervo: "Acervo pessoal de Jessica Oliveira da Silva",
        },
      ],
    },
    deterioracao: {
      titulo: "O processo de deterioração",
      texto:
        "A deterioração da Igreja de São José do Ribamar ocorreu por uma combinação de descaso administrativo, umidade do solo e intervenções inadequadas ao longo do tempo.\n\nConforme apontam análises historiográficas e de conservação do patrimônio, como os estudos detalhados pelo historiador Ricardo Pacheco e especialistas em restauro —, o templo sofreu grave degradação física impulsionada por fatores estruturais. Erguida em uma antiga área de manguezal, a edificação enfrenta crônica saturação e salinização por capilaridade.\n\nA degradação acelerou-se drasticamente após o rompimento não tratado de uma das tesouras da cobertura de madeira.\n\nSem reparo imediato ao longo dos anos, a sobrecarga sobre a estrutura causou a ruína parcial do telhado, infiltrações contínuas, danos graves aos forros e piso de assoalho, além do comprometimento de alvenarias e elementos artísticos, resultando na interdição parcial do templo até a viabilização de obras de restauro e consolidação estrutural.",
      imagem: pendente(
        'ilustração de "O processo de deterioração" na página da Igreja São José do Ribamar (quadriculado no Figma: 346 × 281 no Desktop); o Design pediu: ruínas, Design',
      ),
    },
  },
  restauracao: {
    titulo: "Início da restauração",
    investimento: {
      titulo: "O investimento e as intervenções previstas",
      texto:
        "A igreja recebeu investimento de, aproximadamente, 971 mil reais para sua restauração, iniciada na primeira metade de 2026 pelo Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN).\n\nAlém da restauração da cobertura do edifício, a ideia é que ela também passe por uma repaginada em seus ladrilhos, esquadrias, forros, assoalhos e escadaria. As visitações foram interrompidas em 2019, e desde então, a igreja permanece de portas fechadas.",
    },
    importancia: {
      titulo: "A importância histórica e cultural da igreja",
      texto:
        "A igreja São José do Ribamar não era apenas um ponto de encontro de fiéis, mas também era um local que habitava freiras e integrantes da paróquia. Em entrevista para a Folha de Pernambuco, em 7 de janeiro de 2021, o responsável pela Igreja Frei Hélio Ferreira disse que o local é importante para o resgate histórico da cidade do Recife, mostrando como vai além da religiosidade e representa um símbolo cultural da cidade.\n\nAs obras estavam previstas para começarem em 2020, mas em decorrência da pandemia da Covid-19, foi adiada para o ano seguinte. Em 2025, recebeu um novo investimento maior, no entanto, em 2026, foram ainda mais amplificadas.",
      imagem: {
        arquivo: fotoRibamarImportancia,
        alt: "Interior da igreja com andaimes de restauração.",
        credito: "Iphan (divulgação)",
        licenca: licencaSemRegistro,
        acervo: "Iphan",
      },
    },
  },
  curiosa: {
    titulo: "Uma igreja curiosa",
    nome: {
      titulo: "O nome, a fachada e os trabalhadores",
      texto:
        "Existem várias curiosidades a respeito da Igreja, como o significado do seu nome que vem de Beira-Mar, pois foi construída nas proximidades do Rio Capibaribe.\n\nTambém há uma data misteriosa na fachada que se tornou símbolo de fofoca, no entanto, sem outras comprovações. Sua estrutura também inclui materiais que lembram que a igreja foi construída, inicialmente, por trabalhadores.\n\nSão José do Ribamar leva esse significado por ter sido construída pelos carpinteiros e trabalhadores que tinham São José como seu padroeiro e queriam retribuir com sua fé. Por isso, sua fachada é uma homenagem a eles e aos seus esforços, através dos pregos, martelos e madeira que os representam.",
    },
    degraus: {
      titulo: "Os cinco degraus e a construção prolongada",
      texto:
        "Outra curiosidade é que a igreja levou anos para ser construída. Devido à falta de recursos financeiros, a obra foi avançando lentamente até finalmente ser concluída no final do século XVIII.\n\nO governador da época, D. Tomás, arrecadou recursos e fez um leilão para dar andamento a obra. Sua construção também tem uma curiosidade: os cincos degraus da Igreja não são por acaso, eles foram construídos para evitar que a água do rio subisse e invadisse a igreja, já que antigamente a construção ficava bastante próxima do rio.",
      imagem: {
        arquivo: fotoRibamarDegraus,
        alt: "Portas da igreja atrás de tapumes de obra.",
        credito: "Jessica Oliveira da Silva (acervo pessoal)",
        licenca: licencaSemRegistro,
        acervo: "Acervo pessoal de Jessica Oliveira da Silva",
      },
    },
  },
  futuro: {
    titulo: "Um futuro para a igreja",
    texto:
      "Existem várias histórias que rondam esse lugar, principalmente a sua importância na fé e na cultura. Não é apenas a religiosidade que o ronda, mas a força do povo trabalhador que ajudou a erguê-la e a representação de várias gerações que passaram ali.\n\nA história sobre a Igreja São José do Ribamar representa os trabalhadores que fizeram parte de sua construção, os esforços para erguê-la e sua importância na paisagem do rio Capibaribe.\n\nAlém disso, também representa a importância de preservar essa memória e pedaço histórico que faz parte de Recife ser o que é.",
    imagem: {
      arquivo: fotoRibamarFuturo,
      alt: "Fachada da igreja com placas de obra do Governo Federal e da Prefeitura.",
      credito: "Jessica Oliveira da Silva (acervo pessoal)",
      licenca: licencaSemRegistro,
      acervo: "Acervo pessoal de Jessica Oliveira da Silva",
    },
  },
};
