import iconeAutorizacao from "../assets/images/icone-autorizacao.svg";
import iconeDeterioracaoFigurada from "../assets/images/icone-deterioracao-figurada.svg";
import iconeDeterioracaoMaterial from "../assets/images/icone-deterioracao-material.svg";
import iconeDono from "../assets/images/icone-dono.svg";
import iconeIndenizacao from "../assets/images/icone-indenizacao.svg";
import iconePropriedade from "../assets/images/icone-propriedade.svg";
import iconeProtecao from "../assets/images/icone-protecao-do-imovel.svg";
import type {
  ConteudoGuia,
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
import ilustracaoPredioEmTraco from "../assets/images/ilustracao-predio-em-traco.webp?responsiva";
import fotoDemolicaoRuaDaGuia from "../assets/images/foto-demolicao-rua-da-guia.webp?responsiva";
import ilustracaoCaminhoDoTombamento from "../assets/images/ilustracao-caminho-do-tombamento.webp?responsiva";
import ilustracaoFachada from "../assets/images/ilustracao-fachada-em-ruina.webp?responsiva";
import ilustracaoPoste from "../assets/images/ilustracao-poste.webp?responsiva";
import ilustracaoPosteDuplo from "../assets/images/ilustracao-poste-duplo.webp?responsiva";
import ilustracaoVasoDeFlores from "../assets/images/ilustracao-vaso-de-flores.webp?responsiva";
import rachadurasDesktop from "../assets/textures/rachaduras-desktop.webp?responsiva";
import rachadurasMobile from "../assets/textures/rachaduras-mobile.webp?responsiva";
import rachadurasTablet from "../assets/textures/rachaduras-tablet.webp?responsiva";
import papelCap5Desktop from "../assets/textures/papel-cap5-desktop.webp?responsiva";
import papelCap5Mobile from "../assets/textures/papel-cap5-mobile.webp?responsiva";
import papelCap5Tablet from "../assets/textures/papel-cap5-tablet.webp?responsiva";
import papelRasgadoFaixa from "../assets/textures/papel-rasgado-faixa.webp?responsiva";
import papelRasgadoVertical from "../assets/textures/papel-rasgado-vertical.webp?responsiva";
import papelRasgado from "../assets/textures/papel-rasgado.webp?responsiva";
import { creditoEquipe } from "./creditos";
import { pendente, provisorio } from "./pendente";
import { negrito, negritoSublinhado, sublinhado } from "./texto";

export const hero: ConteudoHero = {
  fundo: pendente(
    "foto de fundo do Hero: fachada do Teatro Valdemar de Oliveira (quadriculado no Figma), com crédito e licença; Design",
  ),
  titulo: ["Recife:", "uma alma perdida", "em meio a destroços"],
  subtitulo:
    "O Conheça as histórias, os dados e o futuro de uma cidade que resiste",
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
  texto: [
    "Recife, capital de Pernambuco, é conhecida como a Veneza Brasileira. Cidade do frevo, dos rios e dos manguezais. Terra de Lenine, Nação Zumbi e Reginaldo Rossi. Lar dos mais bravos Leões do Norte.\n\nMarcada por uma história de luta, cultura e beleza, a cidade carrega em seus prédios as memórias de quem passou por suas ruas e ajudou a construir sua identidade.\n\nMas, nas últimas décadas, parte desse patrimônio tem sido transformada em ruínas. O abandono e a deterioração de edifícios históricos avançam, enquanto ruas perdem movimento e espaços que antes faziam parte da vida cotidiana deixam de existir. Aos poucos, uma cidade conhecida por seu ritmo intenso parece perder parte de sua vitalidade.\n\nNesta reportagem, investigamos esse processo de deterioração por meio de dados, entrevistas e histórias que ajudam a compreender por que tantos edifícios estão sendo abandonados e quais fatores contribuem para esse cenário.\n\nA partir das trajetórias do ",
    negrito("Teatro Valdemar de Oliveira"),
    ", do ",
    negrito("Casarão da Várzea"),
    " e da ",
    negrito("Igreja São José do Ribamar"),
    ", acompanhamos as marcas do tempo em suas estruturas e, principalmente, os impactos dessas transformações na vida da população recifense.\n\nTambém investigamos quem são os órgãos responsáveis pela preservação desses espaços, quais medidas podem ser tomadas e que possibilidades existem para o futuro de uma cidade que já foi descrita como um organismo vivo e pulsante.",
  ],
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

  prediosHistoricos: {
    cabecalho: {
      titulo: ["O que são ", sublinhado("prédios históricos"), "?"],
      paragrafos: [
        [
          "São construções que guardam",
          negrito(" valor cultural, arquitetônico, social ou artístico"),
          " e ajudam a",
          negrito(" contar a história de uma cidade ou de um povo."),
        ],
      ],
    },
    imagem: pendente(
      "foto do capítulo 1 do guia (quadriculado no Figma: 231 × 332 no Desktop), Design",
    ),
    conceitos: [
      {
        titulo: "Memória e Identidade",
        texto:
          "Mostram como as pessoas viviam, trabalhavam e se relacionam em cada época;",
      },
      {
        titulo: "Valor arquitetônico",
        texto:
          "Carregam estilos de época, como o colonial, o neoclássico, o barroco e o eclético, que ninguém reproduz mais",
      },
      {
        titulo: "Funções na cidade",
        texto:
          "Abrigam museus, bibliotecas, teatros e órgãos públicos, atraem visitantes e servem de fonte de estudo para historiadores, arquitetos e urbanistas.",
      },
    ],
  },

  deterioracao: {
    cabecalho: {
      titulo: ["O que é ", sublinhado("deterioração"), "?"],
      paragrafos: [
        [
          "Deterioração é o processo em que algo passa de um estado íntegro para um estado pior, sofrendo ",
          negrito("danos, desgaste ou perda de qualidade."),
        ],
        "Nesta reportagem, a palavra aparece em dois sentidos:",
      ],
    },
    sentidos: [
      {
        titulo: "Material Ou Física",
        texto:
          "Desgaste, estrago ou apodrecimento de estruturas pelo uso ou pela ação do tempo, como infiltrações, rachaduras e telhados que cedem.",
        icone: iconeDeterioracaoMaterial,
      },
      {
        titulo: "Figurado",
        texto:
          "Estado de decadência de uma região, de uma instituição ou de uma sociedade, que perde vida, gente e função.",
        icone: iconeDeterioracaoFigurada,
      },
    ],
  },

  tombamento: {
    cabecalho: {
      titulo: ["O que é um ", sublinhado("tombamento"), "?"],
      paragrafos: [
        [
          "É um ato administrativo do ",
          negrito("poder público"),
          " que reconhece e ",
          negrito("protege o valor histórico"),
          ", ",
          negrito("cultural, arquitetônico, ambiental ou artístico"),
          " de um bem, móvel ou imóvel.",
        ],
      ],
    },
    mudancas: {
      titulo: ["O que muda quando um imóvel é ", negrito("tombado?")],
      efeitos: [
        {
          titulo: ["Objetiva mais ", sublinhado("proteção")],
          texto:
            "O tombamento impede a destruição, demolição, mutilação ou descaracterização do bem.",
          icone: iconeProtecao,
        },
        {
          titulo: [sublinhado("Não"), " é desapropriação!"],
          texto: [
            "O Estado ",
            negrito("não toma posse"),
            " nem se torna dono do imóvel.",
          ],
          icone: iconePropriedade,
        },
        {
          titulo: ["A ", sublinhado("propriedade"), " continua a mesma"],
          texto: [
            negrito("O dono continua sendo o proprietário"),
            ", mas assume ",
            negrito("deveres de conservação"),
            " e limites de uso.",
          ],
          icone: iconeDono,
        },
        {
          titulo: [sublinhado("Sem autorização"), ", nada acontece"],
          texto:
            "Reformas, restaurações, pinturas e modificações precisam de autorização do órgão responsável.",
          icone: iconeAutorizacao,
        },
        {
          titulo: ["Existe ", sublinhado("indenização"), "?"],
          texto: [
            "Em regra, não há indenização, ",
            negrito("pois o proprietário não perde o bem."),
            "\nA exceção é quando existe prejuízo anormal e comprovado.",
          ],
          icone: iconeIndenizacao,
        },
      ],
    },
    funcionamento: {
      titulo: [negrito("Como funciona"), " o tombamento?"],
      introducao:
        "Na esfera federal, o Decreto-Lei nº 25, de 1937, define o caminho:",
      etapas: [
        {
          titulo: "Abertura de\nProcesso",
          paragrafos: [
            [
              "O ",
              negrito("Iphan"),
              " abre o processo por conta própria ou a pedido de qualquer pessoa.",
            ],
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
            [
              "Se o dono contesta, o",
              negrito(" Conselho Consultivo"),
              " do Iphan analisa o caso.",
            ],
            "Se ele não contesta, o processo segue direto para o Conselho;",
          ],
        },
        {
          titulo: "Registro",
          paragrafos: [
            [
              "Depois da aprovação, o órgão inscreve o bem no",
              negrito(" Livro do Tombo."),
            ],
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
        "O tombamento provisório já produz os mesmos efeitos de proteção do definitivo.\nIsso significa que a proteção começa assim que o proprietário recebe a notificação, sem precisar esperar o fim da análise.",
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
        nome: "Iphan",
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
    iep: [
      "Em 1997, a Prefeitura criou os ",
      negrito("Imóveis Especiais de Preservação"),
      " (IEP): prédios de arquitetura significativa que não podem ser demolidos.",
    ],
    obrigacao: [
      "Proprietários e moradores precisam manter as características originais desses imóveis ",
      negrito("por conta própria."),
    ],
    imagem: pendente(
      "ilustração do capítulo 4 do guia (quadriculado no Figma: 837 × 268 no Desktop); o Design pediu: prédio largo e alto com danos materiais e, no chão, uma pessoa pequena com um rolo de tinta (o peso de uma só pessoa manter o imóvel), Design",
    ),
    impasse: [
      "É aqui que nasce um dos maiores impasses desta reportagem: ",
      negrito("preservar custa caro, e a "),
      negritoSublinhado("lei coloca a conta no dono."),
    ],
  },

  duracao: {
    cabecalho: {
      titulo: [sublinhado("Quanto tempo dura"), "\num tombamento?"],
      paragrafos: ["Uma dimensão do problema aparece nos números:"],
    },
    estatisticas: [
      {
        numero: "23",
        unidade: "anos",
        legenda: "Processo em tramite\nde um imóvel em São Paulo",
      },
      {
        numero: "18",
        unidade: "anos",
        legenda: "Espera de um terreiro na Bahia",
      },
    ],
    apuracao:
      "[Não encontramos um prazo médio oficial para os processos no Recife.]",
  },

  panorama: {
    cabecalho: {
      titulo: [
        sublinhado("Quantos prédios"),
        " vivem essa situação no Recife?",
      ],
      paragrafos: [],
    },
    protegidos: {
      titulo: "Prédios protegidos",
      estatisticas: [
        {
          numero: "263",
          legenda: "Imóveis Especiais de Preservação em 2022",
        },
        {
          numero: "47",
          legenda: "Bens tombados pelo Iphan em 2022",
        },
      ],
      observacao: [
        "Só nas zonas de preservação do centro histórico, a Prefeitura contou pelo menos ",
        negrito("4.191 imóveis."),
      ],
    },
    foraDaConta: {
      titulo: "E os que não estão nessa conta?",
      observacao: [
        "só no bairro de Santo Antônio, um levantamento da ONG Habitat para a Humanidade identificou\n",
        negrito("42 imóveis sem uso"),
      ],
      estatisticas: [
        {
          numero: "112",
          legenda: [
            "Prédios ",
            negrito("com mais de cinco andares"),
            " em algum estado de abandono.",
          ],
        },
        {
          numero: "136",
          legenda: [
            "Imóveis do centro com",
            negrito(" risco estrutural alto ou muito alto. "),
            "Segundo a defesa civil em 2026",
          ],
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
      texto: [
        "O edifício nº 88 da Rua da Guia, \nno Bairro do Recife, passou ",
        negrito(
          "mais de \n20 anos abandonado e dez sob monitoramento da Defesa Civil",
        ),
        ", \naté a ",
        negritoSublinhado("demolição"),
        " começar, em \njunho de 2022.",
      ],
      apuracao:
        "[Registro da demolição do edifício localizado na Rua da Guia, no Bairro do Recife.\n\nCrédito: AC Demolidora.]",
    },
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
  papel: { arquivo: papelRasgadoFaixa, alt: "", ...creditoEquipe },
  ilustracao: {
    arquivo: ilustracaoPredioEmTraco,
    alt: "Ilustração de um prédio histórico de esquina, com duas cúpulas.",
    ...creditoEquipe,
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
  imagemAbertura: pendente(
    "imagem da abertura do capítulo 5 (quadriculado no Figma: 478 × 356 no Desktop), Design",
  ),
  responsabilidade: {
    titulo: "A responsabilidade pela preservação do centro",
    texto: [
      "A responsabilidade pelo centro do Recife é dividida entre vários agentes, ",
      negrito("o Instituto do Patrimônio Histórico e Artístico (Iphan)"),
      ", de ordem federal, a ",
      negrito(
        "Fundação do Patrimônio Histórico e Artístico do Estado de Pernambuco (Fundarpe) ",
      ),
      "e a Prefeitura, de ordem estadual e municipal.\n\nEstas instituições, por via dos ",
      negrito("Imóveis Especiais de Preservaçã"),
      "o e da ",
      negrito("Defesa Civil"),
      ", decidem o que deve ser protegido e fiscalizam o estado dos prédios.",
    ],
  },
  instrumentos: {
    titulo: "Os instrumentos para combater o abandono",
    texto:
      "Para que essa proteção ocorra de maneira consolidada, a Prefeitura apresenta ferramentas previstas no Estatuto da Cidade e no Plano Diretor para cobrar os donos de imóveis vazios:",
    itens: [
      { numero: "1", titulo: "Parcelamento" },
      {
        numero: "2",
        titulo: "Edificação\n\nOu\n\nUtilização Compulsórios (PEUC)",
      },
      { numero: "3", titulo: "IPTU Progressivo" },
      {
        numero: "4",
        titulo: "Desapropiação",
        nota: "Realizado em último caso",
      },
    ],
    imagem: pendente(
      "imagem dos instrumentos do capítulo 5 (quadriculado no Figma: 511 × 275 no Desktop), Design",
    ),
  },
  numeros: {
    titulo: "Os números por trás da preservação",
    texto:
      "No entanto, esses instrumentos ainda são pouco usados, enquanto as dívidas de IPTU no centro passam de",
    moeda: "R$",
    valor: "346.000.000",
    fala: [
      "Para o pesquisador João Paulo, funcionário da Prefeitura do Recife, a comprovação do funcionamento de uma política de reabilitação é simples:\n\n",
      negrito(
        "quanto maior o alcance de políticas sociais, mais gente estará morando no centro.",
      ),
    ],
    imagemFala: pendente(
      "ilustração ao lado da fala de João Paulo (quadriculado no Figma: 381 × 156 no Desktop); o Design pediu: pessoas ganhando chaves de casas, Design",
    ),
    estimativa: [
      "A estimativa da gestão é que a população da área central passe de cerca de:\n",
      negrito("23 mil para 30 mil moradores"),
      " nos ",
      negrito("próximos cinco anos"),
      ", com habitação para várias faixas de renda, incluindo moradia de interesse social.",
    ],
    imagemEstimativa: pendente(
      "imagem da estimativa de moradores (quadriculado no Figma: 910 × 190 no Desktop), Design",
    ),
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
    imagem: pendente(
      'imagem de "Preservar é manter a cidade viva" no capítulo 6 (quadriculado no Figma: 719 × 268 no Desktop), Design',
    ),
    texto:
      "A cidade respira cultura, memória e histórias de muitas pessoas que transitam por ela.\nNos prédios, não é diferente. Dentro desses espaços existem memórias, encontros e formações culturais que também fazem parte da vida urbana.\n\nRevitalizar e preservar esses locais vai muito além de movimentar um ponto turístico.\n\nÉ manter viva uma tradição que já existia, resgatar histórias e fortalecer comunidades e identidades que também constroem a cidade.",
    vaso: {
      arquivo: ilustracaoVasoDeFlores,
      alt: "Ilustração de um vaso com um arranjo de flores.",
      ...creditoEquipe,
    },
  },
  ocupacao: {
    titulo: "Quem queremos que ocupe esses espaços?",
    imagem: pendente(
      'imagem de "Quem queremos que ocupe esses espaços?" no capítulo 6 (quadriculado no Figma: 279 × 390 no Desktop), Design',
    ),
    texto:
      "Por isso, pensar no futuro de Recife também exige pensar em quem vai ocupar esses espaços.\n\nOs planos de revitalização costumam oferecer incentivos fiscais para grandes âncoras, mas uma perspectiva viável é que a Prefeitura subsidie aluguéis e zere impostos.\n\nAssim, coletivos culturais, artistas locais, pequenos artesãos e cooperativas podem ocupar os terrenos dos prédios abandonados e a cultura pode devolver a circulação de pessoas às ruas.\n\nAo invés de focar apenas em atrair construtoras para erguer “quitinetes de luxo”, o futuro do Recife passa também pelo retrofit, reforma e modernização de estruturas existentes, como antigos prédios comerciais, transformando-os em moradia popular.",
  },
  moradia: {
    titulo: ["Moradia e reocupação: ", sublinhado("exemplos possíveis")],
    texto:
      "Movimentos de luta por moradia já demonstraram que prédios do INSS e de massas falidas podem ter estrutura suficiente para abrigar centenas de famílias de forma digna.\n\nUm dos exemplos mais recentes é o Edifício Segadas Viana, antigo prédio do INSS no bairro de Santo Antônio, ocupado desde 2021 por 120 famílias ligadas a movimentos sociais.\n\nApós um acordo entre o Governo de Pernambuco e o INSS, o Estado abriu um chamamento público para o projeto de retrofit e anunciou a destinação do imóvel à habitação de interesse social pelo programa Morar Bem PE.",
    imagem: pendente(
      'imagem de "Moradia e reocupação: exemplos possíveis" no capítulo 6 (quadriculado no Figma: 510 × 436 no Desktop), Design',
    ),
  },
  semExpulsar: {
    titulo: "Revitalizar sem expulsar",
    texto:
      "Apesar disso, revitalizar também exige cuidado com os efeitos dessas transformações.\n\nEspecialistas em retrofit para habitação social já alertam que, sem regras claras, o próprio processo pode se tornar uma nova frente da especulação imobiliária e da pressão sob os preços do entorno imediato.",
    imagem: pendente(
      'imagem de "Revitalizar sem expulsar" no capítulo 6 (quadriculado no Figma: 510 × 234 no Desktop), Design',
    ),
  },
  recife: {
    titulo: "O futuro que queremos para Recife",
    texto:
      "O futuro do Recife, portanto, não precisa significar apagar o que existe para construir algo novo.\n\nPode significar olhar para os espaços que já estão ali, reconhecer suas histórias e encontrar formas de devolvê-los à cidade.\n\nPorque revitalizar não é apenas reformar prédios.\n\nÉ decidir quem terá direito de viver, circular, trabalhar, criar e construir novas histórias dentro deles.",
    imagem: pendente(
      'imagem de "O futuro que queremos para Recife" no capítulo 6 (quadriculado no Figma: 474 × 416 no Desktop), Design',
    ),
    poste: {
      arquivo: ilustracaoPosteDuplo,
      alt: "Ilustração de um poste antigo com duas luminárias.",
      ...creditoEquipe,
    },
  },
  fecho: {
    texto:
      "“Acredito que é preciso uma campanha de engajamento real, não meramente saudosista, mas plenamente restauradora. O Valdemar tem uma história marcante e inesquecível, que precisa e deve ser resgatada para esta geração atual conhecer e reconhecer que o Valdemar de Oliveira é um marco que merece seu continuísmo como glória da história do teatro pernambucano.”",
    autor: "Jorge de Souza, dramaturgo e roteirista",
  },
};
