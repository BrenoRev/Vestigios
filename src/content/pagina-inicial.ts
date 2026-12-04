import iconeAutorizacao from "../assets/images/icone-autorizacao.svg";
import iconeIndenizacao from "../assets/images/icone-indenizacao.svg";
import iconeProtecao from "../assets/images/icone-protecao-do-imovel.svg";
import type {
  ConteudoGuia,
  ConteudoAgradecimentos,
  ConteudoCapitulo1,
  ConteudoFuturo,
  ConteudoHero,
  ConteudoIndice,
  ConteudoLeiaTambem,
  ConteudoMateria,
  ConteudoPorTrasDasRuinas,
  ConteudoQuebra,
  ConteudoQuemPodeMudar,
} from "../types/pagina-inicial";
import fotoFuturoMoradia from "../assets/images/foto-futuro-moradia.jpg?responsiva";
import fotoFuturoOcupacao from "../assets/images/foto-futuro-ocupacao.webp?responsiva";
import fotoFuturoPreservar from "../assets/images/foto-futuro-preservar.webp?responsiva";
import fotoFuturoSemExpulsar from "../assets/images/foto-futuro-sem-expulsar.jpg?responsiva";
import ilustracaoCap5AberturaDesktop from "../assets/images/ilustracao-cap5-abertura-desktop.webp?responsiva";
import ilustracaoCap5AberturaMobile from "../assets/images/ilustracao-cap5-abertura-mobile.webp?responsiva";
import ilustracaoCap5AberturaTablet from "../assets/images/ilustracao-cap5-abertura-tablet.webp?responsiva";
import ilustracaoCap5EstimativaDesktop from "../assets/images/ilustracao-cap5-estimativa-desktop.webp?responsiva";
import ilustracaoCap5EstimativaMobile from "../assets/images/ilustracao-cap5-estimativa-mobile.webp?responsiva";
import ilustracaoCap5EstimativaTablet from "../assets/images/ilustracao-cap5-estimativa-tablet.webp?responsiva";
import ilustracaoCap5FalaDesktop from "../assets/images/ilustracao-cap5-fala-desktop.webp?responsiva";
import ilustracaoCap5FalaMobile from "../assets/images/ilustracao-cap5-fala-mobile.webp?responsiva";
import ilustracaoCap5FalaTablet from "../assets/images/ilustracao-cap5-fala-tablet.webp?responsiva";
import ilustracaoCap5InstrumentosMobile from "../assets/images/ilustracao-cap5-instrumentos-mobile.webp?responsiva";
import ilustracaoCap5Instrumentos from "../assets/images/ilustracao-cap5-instrumentos-tablet-desktop.webp?responsiva";
import ilustracaoPredioEmTraco from "../assets/images/ilustracao-predio-em-traco.webp?responsiva";
import fotoDemolicaoRuaDaGuia from "../assets/images/foto-demolicao-rua-da-guia.webp?responsiva";
import ilustracaoCaminhoDoTombamento from "../assets/images/ilustracao-caminho-do-tombamento.webp?responsiva";
import ilustracaoFachada from "../assets/images/ilustracao-fachada-em-ruina.webp?responsiva";
import ilustracaoPoste from "../assets/images/ilustracao-poste.webp?responsiva";
import ilustracaoBalaustrada from "../assets/images/ilustracao-balaustrada.webp?responsiva";
import ilustracaoPosteDesktop from "../assets/images/ilustracao-poste-agradecimentos-desktop.webp?responsiva";
import ilustracaoPosteMobile from "../assets/images/ilustracao-poste-agradecimentos-mobile.webp?responsiva";
import ilustracaoPosteTablet from "../assets/images/ilustracao-poste-agradecimentos-tablet.webp?responsiva";
import ilustracaoVasoDeFlores from "../assets/images/ilustracao-vaso-de-flores.webp?responsiva";
import rachadurasDesktop from "../assets/textures/rachaduras-desktop.webp?responsiva";
import rachadurasMobile from "../assets/textures/rachaduras-mobile.webp?responsiva";
import rachadurasTablet from "../assets/textures/rachaduras-tablet.webp?responsiva";
import papelCap5Desktop from "../assets/textures/papel-cap5-desktop.webp?responsiva";
import papelCap5Mobile from "../assets/textures/papel-cap5-mobile.webp?responsiva";
import papelCap5Tablet from "../assets/textures/papel-cap5-tablet.webp?responsiva";
import papelRasgadoVertical from "../assets/textures/papel-rasgado-vertical.webp?responsiva";
import papelRasgado from "../assets/textures/papel-rasgado.webp?responsiva";
import { creditoEquipe, licencaSemRegistro } from "./creditos";
import { pendente, provisorio } from "./pendente";
import { negrito, sublinhado } from "./texto";

export const hero: ConteudoHero = {
  fundo: pendente(
    "foto de fundo do Hero: fachada do Teatro Valdemar de Oliveira (quadriculado no Figma), com crédito e licença; Design",
  ),
  titulo: ["Recife:", "uma alma perdida", "em meio a destroços"],
  subtitulo:
    "Conheça as histórias, os dados e o futuro de uma cidade que resiste",
  seta: {
    rotulo: "Ir para o capítulo 4: Teatro Valdemar de Oliveira",
    alvo: "teatro-valdemar-de-oliveira",
  },
};

export const indice: ConteudoIndice = {
  rotulo: "navegue pela matéria",
  itens: [
    {
      numero: "01",
      titulo: "Uma cidade em deterioração",
      alvo: "uma-cidade-em-deterioracao",
    },
    { numero: "02", titulo: "Guia de leitura", alvo: "guia-de-leitura" },
    {
      numero: "03",
      titulo: "O que está por trás das ruínas?",
      alvo: "o-que-esta-por-tras-das-ruinas",
    },
    {
      numero: "04",
      titulo: "Teatro Valdemar de Oliveira",
      alvo: "teatro-valdemar-de-oliveira",
    },
    {
      numero: "05",
      titulo: "Quem pode mudar esse cenário?",
      alvo: "quem-pode-mudar-esse-cenario",
    },
    {
      numero: "06",
      titulo: "O futuro que queremos",
      alvo: "o-futuro-que-queremos",
    },
  ],
  rotuloAbrir: "Abrir o índice da matéria",
  rotuloGuia: (capitulo, total) =>
    `Abrir o índice da matéria, capítulo ${String(capitulo)} de ${String(total)}`,
  rotuloFechar: "Fechar o índice da matéria",
};

export const capitulo1: ConteudoCapitulo1 = {
  alvo: "uma-cidade-em-deterioracao",
  rotulo: "Capítulo 1",
  titulo: ["Uma cidade em", "deterioração"],
  texto:
    "Recife, capital de Pernambuco, é conhecida como a Veneza Brasileira. Cidade do frevo, dos rios e dos manguezais, terra de Lenine, Nação Zumbi e Reginaldo Rossi.\n\nMarcada por uma história de luta, cultura e beleza, a cidade carrega em seus prédios as memórias de quem passou por suas ruas e ajudou a construir sua identidade.\n\nMas, nas últimas décadas, parte desse patrimônio tem sido transformada em ruínas. O abandono e a deterioração de edifícios históricos avançam, enquanto ruas perdem movimento e espaços que antes faziam parte da vida cotidiana deixam de existir. Aos poucos, uma cidade conhecida por seu ritmo intenso parece perder parte de sua vitalidade.\n\nNesta reportagem, investigamos esse processo de deterioração por meio de dados, entrevistas e histórias que ajudam a compreender por que tantos edifícios estão sendo abandonados, quais fatores contribuem para esse cenário, quem são os órgãos responsáveis pela preservação desses espaços, quais medidas podem ser tomadas e que possibilidades existem para o futuro de uma cidade que já foi descrita como um organismo vivo e pulsante.\n\nA partir das trajetórias do Teatro Valdemar de Oliveira, do Casarão da Várzea e da Igreja São José do Ribamar, acompanhamos as marcas do tempo em suas estruturas e, principalmente, os impactos dessas transformações na vida da população recifense.",
  ilustracao: {
    arquivo: ilustracaoFachada,
    alt: "Ilustração de uma fachada antiga em ruínas, com a parede rachada.",
    ...creditoEquipe,
  },
  lerMais: "Ler Mais",
  lerMenos: "Ler Menos",
};

export const primeiraMateria: ConteudoMateria = {
  alvo: "o-recife",
  rotulo: "O Recife",
  titulo: "Recife: uma alma perdida em meio a destroços",
  blocos: [
    {
      subtitulo: "Uma cidade feita de memória",
      paragrafos: [
        "Recife, capital de Pernambuco conhecida como Veneza Brasileira. Cidade do frevo, dos rios e do mangue. Terra de Lenine, Nação Zumbi e Reginaldo Rossi. Local que abriga os mais bravos Leões do Norte. A cidade do Recife é marcada por uma história de luta, cultura e beleza, que carrega em seus prédios as memórias de cada pessoa que passou por ali.",
        "Nas últimas décadas, essa terra marcada por um encanto único passou a ser transformada em ruínas por um forte processo de deterioração. Prédios foram abandonados e destruídos, ruas ficaram mais vazias e a cidade, que antes era marcada por um movimento constante, perdeu sua chama, seu brilho e sua alma.",
      ],
    },
    {
      subtitulo: "O que esta reportagem mostra",
      paragrafos: [
        "Ao longo da reportagem, você encontrará informações sobre o processo de deterioração que acontece no Recife. Reunimos dados, entrevistas e histórias que ajudam a entender por que isso está acontecendo na cidade.",
        "Pelas memórias do Teatro Valdemar de Oliveira, analisamos a degradação sofrida por sua estrutura ao longo dos anos e como isso afeta a vida da população recifense. Também contamos a história de mais dois prédios, o Casarão da Várzea e a Igreja São José do Ribamar, que mostram que a deterioração não se limita a um único lugar: ela se espalha por toda a cidade.",
        "Por fim, apresentamos os órgãos responsáveis por uma possível revitalização e o futuro que se pode esperar para uma cidade que, um dia, foi considerada um organismo vivo e pulsante.",
      ],
    },
  ],
  citacao: {
    texto: "“Agora, o quadro é de total abandono e falta de interesse.”",
    autor: "Jorge de Souza, dramaturgo e roteirista",
  },
};

export const quebra: ConteudoQuebra = {
  estrofes: [
    [
      "Recife, por quanto tempo mais você estará entre nós,",
      "contando suas memórias e histórias?",
    ],
    [
      "O Recife guarda nas paredes o que o tempo já esqueceu,",
      "nos casarões de portas fechadas, os sonhos de quem já viveu.",
    ],
    ["A cidade cresce, se apaga, vende o passado, esquece o chão."],
    ["E o que resta da velha paisagem sobrevive na recordação."],
    ["Volte, Recife! Sua ausência me aperta o coração."],
    ["Quantas gerações ainda vão te perder?", "Quantos te deixaram na mão?"],
    [
      "Recife, não deixe que o tempo leve o que não pode voltar:",
      "uma cidade sem memória desaprendeu a se amar.",
    ],
  ],
  papel: { arquivo: papelRasgado, alt: "", ...creditoEquipe },
  papelVertical: { arquivo: papelRasgadoVertical, alt: "", ...creditoEquipe },
  poste: {
    arquivo: ilustracaoPoste,
    alt: "Ilustração de um poste de iluminação antigo.",
    ...creditoEquipe,
  },
};

export const guia: ConteudoGuia = {
  alvo: "guia-de-leitura",
  rotulo: "Capítulo 2: Guia de Leitura",
  titulo: "Conceitos importantes para entender esta reportagem",
  introducao:
    "Antes de seguir com a leitura, vale conhecer alguns conceitos que ajudam a entender o que vem pela frente.",
  expandir: "Expandir",
  recolher: "Recolher",

  tombamento: {
    cabecalho: {
      titulo: ["O que é um ", sublinhado("tombamento"), "?"],
      paragrafos: [
        "É um ato administrativo do poder público que reconhece e protege o valor histórico, cultural, arquitetônico, ambiental ou artístico de um bem, móvel ou imóvel.",
        "O tombamento não é desapropriação: o Estado não toma posse nem se torna dono do imóvel. O dono continua sendo o proprietário, mas assume deveres de conservação e limites de uso — e a conta da manutenção continua sendo dele.",
      ],
    },
    mudancas: {
      titulo: [negrito("O que mais muda quando um imóvel é tombado?")],
      efeitos: [
        {
          texto:
            "O tombamento impede a destruição, demolição, mutilação ou descaracterização do bem.",
          icone: iconeProtecao,
        },
        {
          titulo: "Sem autorização, nada acontece:",
          texto:
            "reformas, restaurações, pinturas e modificações precisam de autorização do órgão responsável.",
          icone: iconeAutorizacao,
        },
        {
          titulo: "Existe indenização?",
          texto:
            "Em regra, não há indenização, pois o proprietário não perde o bem. A exceção é quando existe prejuízo anormal e comprovado.",
          icone: iconeIndenizacao,
        },
      ],
    },
    funcionamento: {
      titulo: [negrito("Como funciona o tombamento?")],
      introducao:
        "Na esfera federal, o Decreto-Lei nº 25, de 1937, define o caminho:",
      etapas: [
        {
          titulo: "Abertura de\nprocesso",
          paragrafos: [
            "O Iphan abre o processo por conta própria ou a pedido de qualquer pessoa.",
            "A equipe técnica estuda se o bem merece proteção.",
          ],
        },
        {
          titulo: "Notificação do\nproprietário",
          paragrafos: [
            "O proprietário recebe a notificação e tem 15 dias para concordar ou contestar.",
          ],
        },
        {
          titulo: "Decisão",
          paragrafos: [
            provisorio(
              "Se o dono contesta, o Conselho Consultivo do Iphan analisa o caso. Se ele não contesta, o bem é inscrito direto no Livro do Tombo.",
              "redação do passo 3 corrigida pelo art. 9º do DL 25/1937; Jornalismo confirma",
            ),
          ],
        },
        {
          titulo: "Registro",
          paragrafos: [
            "Depois da aprovação, o órgão inscreve o bem no Livro do Tombo.",
          ],
        },
      ],
      ilustracao: {
        arquivo: ilustracaoCaminhoDoTombamento,
        alt: "Ilustração do caminho do tombamento, com um ícone para cada etapa.",
        ...creditoEquipe,
      },
    },
    destaque: {
      titulo: "A proteção começa antes da decisão final",
      texto:
        "O tombamento provisório já produz os mesmos efeitos de proteção do definitivo. Isso significa que a proteção começa assim que o proprietário recebe a notificação, sem precisar esperar o fim da análise.",
    },
  },

  protecao: {
    cabecalho: {
      titulo: [sublinhado("Quem protege"), " os prédios do Recife?"],
      paragrafos: [
        "Três esferas do poder público atuam na preservação do patrimônio da cidade:",
      ],
    },
    instituicoes: [
      {
        esfera: "Federal",
        nome: "Instituto do Patrimônio Histórico e Artístico Nacional (Iphan)",
        logo: pendente(
          "ilustração: silhueta do Brasil, para a esfera federal (o Design pediu nos comentários do Figma), Design",
        ),
      },
      {
        esfera: "Estadual",
        nome: "Fundarpe",
        logo: pendente(
          "ilustração: silhueta de Pernambuco, para a esfera estadual (o Design pediu nos comentários do Figma), Design",
        ),
      },
      {
        esfera: "Municipal",
        nome: "Prefeitura",
        logo: pendente(
          "ilustração: silhueta do Recife, para a esfera municipal (o Design pediu nos comentários do Figma), Design",
        ),
      },
    ],
    iep: "Em 1997, a Prefeitura criou os Imóveis Especiais de Preservação (IEP): prédios de arquitetura significativa que não podem ser demolidos.",
    obrigacao:
      "Proprietários e moradores precisam manter as características originais desses imóveis por conta própria.",
    imagem: pendente(
      "ilustração do capítulo 4 do guia (quadriculado no Figma: 837 × 268 no Desktop); o Design pediu: prédio largo e alto com danos materiais e, no chão, uma pessoa pequena com um rolo de tinta (o peso de uma só pessoa manter o imóvel), Design",
    ),
    impasse:
      "É aqui que nasce um dos maiores impasses desta reportagem: preservar custa caro, e a lei coloca a conta no dono.",
  },
};

export const porTrasDasRuinas: ConteudoPorTrasDasRuinas = {
  alvo: "o-que-esta-por-tras-das-ruinas",
  rotulo: "Capítulo 3:",
  titulo: "O que está por trás das ruínas?",
  texto:
    "Conheça os dados por trás da deterioração do patrimônio histórico do Recife e entenda a dimensão desse problema.",
  botao: "Destroço em Dados",
  rotaBotao: "/mapa",
  ilustracao: {
    arquivo: ilustracaoPredioEmTraco,
    alt: "Ilustração de um prédio histórico de esquina, com duas cúpulas.",
    ...creditoEquipe,
  },
  panorama: {
    titulo: "Quantos prédios vivem essa situação no Recife?",
    protegidos: {
      titulo: "Prédios protegidos",
      estatisticas: [
        {
          numero: "263",
          legenda: "Imóveis Especiais de Preservação em 2022",
        },
        {
          numero: "47",
          legenda: "bens tombados pelo Iphan em 2022",
        },
      ],
      fonte: "Fonte: Diario de Pernambuco, 26/02/2022.",
    },
    foraDaConta: {
      titulo: "E os que não estão nessa conta?",
      estatisticas: [
        {
          numero: "42",
          unidade: "(37,5%)",
          legenda:
            "Em Santo Antônio, dos 112 prédios com cinco ou mais andares analisados pela Habitat para a Humanidade Brasil (2018), 42 (37,5%) estavam vazios ou com menos da metade ocupada.",
        },
        {
          numero: "136",
          legenda:
            "Em 2025, a Defesa Civil do Recife classificou 136 imóveis do Centro com risco alto (102) ou muito alto (34).",
        },
      ],
      apuracao:
        "[Os números vêm de levantamentos com recortes diferentes e não devem ser somados.]",
    },
    custo: {
      titulo: "O que a espera custa?",
      foto: {
        arquivo: fotoDemolicaoRuaDaGuia,
        alt: "Prédio de vários andares parcialmente demolido na Rua da Guia, no Bairro do Recife, ao lado de um guindaste.",
        credito: "AC Demolidora",
        licenca: "Uso autorizado, confirmado pelo responsável em 2026-12-01",
        acervo: "AC Demolidora",
      },
      texto:
        "O edifício nº 88 da Rua da Guia, no Bairro do Recife, passou mais de 20 anos abandonado e dez sob monitoramento da Defesa Civil, até a demolição começar, em junho de 2022.",
      apuracao:
        "[Registro da demolição do edifício localizado na Rua da Guia, no Bairro do Recife.\n\nCrédito: AC Demolidora.]",
    },
  },
};

export const leiaTambem: ConteudoLeiaTambem = {
  alvo: "leia-tambem",
  rotulo: "Leia também:",
  titulo: "outras histórias desta cidade",
  botao: "Ler a história",
  historias: [
    {
      titulo: "Casarão da Várzea: entre a memória e o abandono",
      teaser:
        "Inaugurado em 1905 como Villa Therezinha, foi hospital odontológico e comitê de campanha. Hoje, reduzido a escombros, é símbolo de uma luta por preservação.",
      rota: "/historias/casarao-da-varzea",
    },
    {
      titulo: "Igreja São José do Ribamar",
      teaser: provisorio(
        "Fundada por marceneiros e carpinteiros, a igreja é de 1653 e foi concluída em 1735. Hoje, de portas fechadas desde 2019, aguarda a restauração.",
        "linha de abertura enviada pela equipe; a data de 1653 é contestada no texto da própria página da Igreja; Jornalismo confirma",
      ),
      rota: "/historias/igreja-sao-jose-do-ribamar",
    },
  ],
  rachaduras: {
    mobile: { arquivo: rachadurasMobile, alt: "", ...creditoEquipe },
    tablet: { arquivo: rachadurasTablet, alt: "", ...creditoEquipe },
    desktop: { arquivo: rachadurasDesktop, alt: "", ...creditoEquipe },
  },
};

export const quemPodeMudar: ConteudoQuemPodeMudar = {
  alvo: "quem-pode-mudar-esse-cenario",
  rotulo: "Capítulo 5:",
  titulo: "Quem pode mudar esse cenário?",
  introducao:
    "Entre responsabilidades públicas,\ninstrumentos legais e mobilização popular.",
  papel: {
    mobile: { arquivo: papelCap5Mobile, alt: "", ...creditoEquipe },
    tablet: { arquivo: papelCap5Tablet, alt: "", ...creditoEquipe },
    desktop: { arquivo: papelCap5Desktop, alt: "", ...creditoEquipe },
  },
  ilustracaoAbertura: {
    mobile: {
      arquivo: ilustracaoCap5AberturaMobile,
      alt: "Ilustração de duas sacadas antigas, com grades de ferro trabalhadas.",
      ...creditoEquipe,
    },
    tablet: {
      arquivo: ilustracaoCap5AberturaTablet,
      alt: "Ilustração de duas sacadas antigas, com grades de ferro trabalhadas.",
      ...creditoEquipe,
    },
    desktop: {
      arquivo: ilustracaoCap5AberturaDesktop,
      alt: "Ilustração de duas sacadas antigas, com grades de ferro trabalhadas.",
      ...creditoEquipe,
    },
  },
  responsabilidade: {
    titulo: "A responsabilidade pela preservação do centro",
    texto:
      "A responsabilidade pelo centro do Recife é dividida entre o Instituto do Patrimônio Histórico e Artístico Nacional (Iphan), de esfera federal, a Fundação do Patrimônio Histórico e Artístico do Estado de Pernambuco (Fundarpe), de esfera estadual, e a Prefeitura, de esfera municipal.",
  },
  instrumentos: {
    titulo: "Os instrumentos para combater o abandono",
    texto:
      "Para que essa proteção ocorra de maneira consolidada, a Prefeitura apresenta ferramentas previstas no Estatuto da Cidade e no Plano Diretor para cobrar os donos de imóveis vazios:",
    itens: [
      {
        numero: "1",
        titulo: "PEUC",
        nota: "(Parcelamento, Edificação ou Utilização Compulsórios)",
      },
      { numero: "2", titulo: "IPTU progressivo no tempo" },
      {
        numero: "3",
        titulo: "Desapropriação",
        nota: "realizada em último caso",
      },
    ],
    ilustracao: {
      mobile: {
        arquivo: ilustracaoCap5InstrumentosMobile,
        alt: "Ilustração de um documento preso por um prendedor, com uma chave antiga sobre ele.",
        ...creditoEquipe,
      },
      tablet: {
        arquivo: ilustracaoCap5Instrumentos,
        alt: "Ilustração de um documento preso por um prendedor, com uma chave antiga sobre ele.",
        ...creditoEquipe,
      },
      desktop: {
        arquivo: ilustracaoCap5Instrumentos,
        alt: "Ilustração de um documento preso por um prendedor, com uma chave antiga sobre ele.",
        ...creditoEquipe,
      },
    },
  },
  numeros: {
    titulo: "Os números por trás da preservação",
    texto: [
      "No entanto, esses instrumentos ainda são pouco usados. Levantamento da Marco Zero Conteúdo (2018) apontou ",
      negrito("R$ 346 milhões em dívidas de IPTU na RPA 1 (Centro)."),
    ],
    fala: [
      "Para o pesquisador João Paulo, funcionário da Prefeitura do Recife, a comprovação do funcionamento de uma política de reabilitação é simples: ",
      negrito(
        "quanto maior o alcance de políticas sociais, mais gente estará morando no centro.",
      ),
    ],
    ilustracaoFala: {
      mobile: {
        arquivo: ilustracaoCap5FalaMobile,
        alt: "Ilustração de pessoas coloridas erguendo chaves.",
        ...creditoEquipe,
      },
      tablet: {
        arquivo: ilustracaoCap5FalaTablet,
        alt: "Ilustração de pessoas coloridas erguendo chaves.",
        ...creditoEquipe,
      },
      desktop: {
        arquivo: ilustracaoCap5FalaDesktop,
        alt: "Ilustração de pessoas coloridas erguendo chaves.",
        ...creditoEquipe,
      },
    },
    estimativa: provisorio(
      "Segundo a revista Algomais, a previsão é que a população da área central passe de cerca de 20 mil para 26 mil moradores até 2037, com habitação para várias faixas de renda, incluindo moradia de interesse social.",
      "frase da Algomais redigida pelo dev; Jornalismo confirma",
    ),
    ilustracaoEstimativa: {
      mobile: {
        arquivo: ilustracaoCap5EstimativaMobile,
        alt: "",
        ...creditoEquipe,
      },
      tablet: {
        arquivo: ilustracaoCap5EstimativaTablet,
        alt: "",
        ...creditoEquipe,
      },
      desktop: {
        arquivo: ilustracaoCap5EstimativaDesktop,
        alt: "",
        ...creditoEquipe,
      },
    },
  },
};

export const futuroQueQueremos: ConteudoFuturo = {
  alvo: "o-futuro-que-queremos",
  rotulo: "Capítulo 6:",
  titulo: "O futuro que queremos para a cidade",
  preservar: {
    titulo: "Preservar é manter a cidade viva",
    introducao: [
      "São construções que guardam",
      negrito(" valor cultural, arquitetônico, social ou artístico"),
      " e ajudam a",
      negrito(" contar a história de uma cidade ou de um povo."),
    ],
    imagem: {
      arquivo: fotoFuturoPreservar,
      alt: "Vista aérea da praça do Marco Zero, no Bairro do Recife, cercada por prédios antigos.",
      credito: "Revista Algo Mais (reprodução)",
      licenca: licencaSemRegistro,
      acervo: "Revista Algo Mais",
    },
    texto:
      "A cidade respira cultura, memória e histórias de muitas pessoas que transitam por ela. Nos prédios, não é diferente. Dentro desses espaços existem memórias, encontros e formações culturais que também fazem parte da vida urbana.",
    vaso: {
      arquivo: ilustracaoVasoDeFlores,
      alt: "Ilustração de um vaso com um arranjo de flores.",
      ...creditoEquipe,
    },
  },
  ocupacao: {
    titulo: "Quem queremos que ocupe esses espaços?",
    imagem: {
      arquivo: fotoFuturoOcupacao,
      alt: "Pessoas na porta de um casarão aberto ao público, com grades de ferro trabalhadas.",
      credito: "Tem Artista na Boa Vista (divulgação)",
      licenca: licencaSemRegistro,
      acervo: "Tem Artista na Boa Vista",
    },
    texto:
      "Por isso, pensar no futuro de Recife também exige pensar em quem vai ocupar esses espaços.\n\nOs planos de revitalização costumam oferecer incentivos fiscais para grandes âncoras, mas uma perspectiva viável é que a Prefeitura subsidie aluguéis e zere impostos.\n\nAssim, coletivos culturais, artistas locais, pequenos artesãos e cooperativas podem ocupar os terrenos dos prédios abandonados e a cultura pode devolver a circulação de pessoas às ruas.\n\nAo invés de focar apenas em atrair construtoras para erguer “quitinetes de luxo”, o futuro do Recife passa também pelo retrofit, reforma e modernização de estruturas existentes, como antigos prédios comerciais, transformando-os em moradia popular.",
  },
  moradia: {
    titulo: ["Moradia e reocupação: ", sublinhado("exemplos possíveis")],
    texto:
      "Movimentos de luta por moradia já demonstraram que prédios do INSS e de massas falidas podem ter estrutura suficiente para abrigar centenas de famílias de forma digna.\n\nUm dos exemplos mais recentes é o Edifício Segadas Viana, antigo prédio do INSS no bairro de Santo Antônio, ocupado desde 2021 por 120 famílias ligadas a movimentos sociais.\n\nApós um acordo entre o Governo de Pernambuco e o INSS, o Estado abriu um chamamento público para o projeto de retrofit e anunciou a destinação do imóvel à habitação de interesse social pelo programa Morar Bem PE.",
    imagem: {
      arquivo: fotoFuturoMoradia,
      alt: "Vista aérea de um prédio alto e deteriorado no Centro do Recife.",
      credito: "Yedo Leonel/Secom",
      licenca: licencaSemRegistro,
      acervo: "Secretaria de Comunicação",
    },
  },
  semExpulsar: {
    titulo: "Revitalizar sem expulsar",
    texto:
      "Apesar disso, revitalizar também exige cuidado com os efeitos dessas transformações.\n\nEspecialistas em retrofit para habitação social já alertam que, sem regras claras, o próprio processo pode se tornar uma nova frente da especulação imobiliária e da pressão sob os preços do entorno imediato.",
    imagem: {
      arquivo: fotoFuturoSemExpulsar,
      alt: "Prédio branco de fachada curva no Centro do Recife.",
      credito: "Matheus Ribeiro/Folha de Pernambuco",
      licenca: licencaSemRegistro,
      acervo: "Folha de Pernambuco",
    },
  },
  recife: {
    titulo: "O futuro que queremos para Recife",
    texto:
      "O futuro do Recife, portanto, não precisa significar apagar o que existe para construir algo novo. Pode significar olhar para os espaços que já estão ali, reconhecer suas histórias e encontrar formas de devolvê-los à cidade.\n\nPorque revitalizar não é apenas reformar prédios. É decidir quem terá direito de viver, circular, trabalhar, criar e construir novas histórias dentro deles.",
    ilustracao: {
      arquivo: ilustracaoBalaustrada,
      alt: "Ilustração de um parapeito à beira do rio, com uma ponte e palmeiras na outra margem.",
      ...creditoEquipe,
    },
  },
  fecho: {
    texto:
      "“Acredito que é preciso uma campanha de engajamento real, não meramente saudosista, mas plenamente restauradora. O Valdemar tem uma história marcante e inesquecível, que precisa e deve ser resgatada para esta geração atual conhecer e reconhecer que o Valdemar de Oliveira é um marco que merece seu continuísmo como glória da história do teatro pernambucano.”",
    autor: "Jorge de Souza, dramaturgo e roteirista",
  },
};

export const agradecimentos: ConteudoAgradecimentos = {
  alvo: "agradecimentos",
  titulo: "Agradecimentos",
  texto: [
    "Vestígios nasceu do desejo de olhar para o Centro do Recife e escutar o que seus prédios ainda têm a dizer.\n\nA equipe do Vestígios agradece a todos que colaboraram para que essa produção fosse realizada. Fazemos um agradecimento especial a todas as nossas fontes entrevistadas: ",
    negrito(
      "João Paulo, Vitorino, Lorena Barlavento, Jorge de Souza, Marcos Alves, Lívia Souza, Caio Machado, Betania Gonçalves e Brenda.",
    ),
  ],
  continuacao: [
    "Agradecemos também à plataforma ",
    negrito("Vendo Teatro"),
    ", de onde tiramos os relatos coletados sobre o Teatro Valdemar de Oliveira. E por último, agradecemos a você que está acompanhando nosso projeto.\n\nO Vestígios surge para tornar a deterioração do Recife em passado, trazendo fontes, memórias e dados que ajudam a população a compreender a causa, as consequências e quem pode agir nesse processo. Isso não seria possível sem a sua atenção.\n\nObrigado! ",
    negrito("Preservar a memória da cidade é um trabalho coletivo."),
  ],
  poste: {
    mobile: { arquivo: ilustracaoPosteMobile, alt: "", ...creditoEquipe },
    tablet: { arquivo: ilustracaoPosteTablet, alt: "", ...creditoEquipe },
    desktop: { arquivo: ilustracaoPosteDesktop, alt: "", ...creditoEquipe },
  },
};
