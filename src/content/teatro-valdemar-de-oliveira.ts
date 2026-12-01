import fundoApogeuDesktop from "../assets/images/teatro-cartao-apogeu-desktop.webp?responsiva";
import fundoApogeuMobile from "../assets/images/teatro-cartao-apogeu-mobile.webp?responsiva";
import fundoApogeuTablet from "../assets/images/teatro-cartao-apogeu-tablet.webp?responsiva";
import fundoCortinas from "../assets/images/teatro-cartao-cortinas.webp?responsiva";
import fundoFuturo from "../assets/images/teatro-cartao-futuro.webp?responsiva";
import fundoIncendioDesktop from "../assets/images/teatro-cartao-incendio-desktop.webp?responsiva";
import fundoIncendioMobile from "../assets/images/teatro-cartao-incendio-mobile.webp?responsiva";
import fundoIncendioTablet from "../assets/images/teatro-cartao-incendio-tablet.webp?responsiva";
import ilustracaoTeatro from "../assets/images/ilustracao-teatro-em-traco.webp?responsiva";
import papelRasgadoVozes from "../assets/textures/papel-rasgado-vozes-teatro.webp?responsiva";
import type { CapituloTeatro, ConteudoTeatro } from "../types/historias";
import { creditoEquipe } from "./creditos";
import { pendente } from "./pendente";
import { italico, negrito } from "./texto";

// O componente "Pendência de apuração" do Figma traz este texto em todas as legendas de foto do Teatro; o check-conteudo o lista até a legenda chegar.
export const legendaDoFigma = "Lorem ipsum set";

export const rotaTeatro = "/historias/teatro-valdemar-de-oliveira";

export const capituloCortinas: CapituloTeatro = {
  titulo: "Por trás das cortinas",
  texto:
    "Havia uma equipe dedicada, uma família e um sentimento de pertencimento que fez do Valdemar um espaço único.",
  botao: "Veja os bastidores",
  rota: `${rotaTeatro}/por-tras-das-cortinas`,
  fundo: {
    mobile: { arquivo: fundoCortinas, alt: "", ...creditoEquipe },
    tablet: { arquivo: fundoCortinas, alt: "", ...creditoEquipe },
    desktop: { arquivo: fundoCortinas, alt: "", ...creditoEquipe },
  },
};

export const capituloIncendio: CapituloTeatro = {
  titulo: "O primeiro incêndio:",
  texto:
    "Em 1980, um incêndio marcou o teatro. Mas também mobilizou artistas e a cidade e prol da sua recuperação.",
  botao: "Entenda essa história",
  botaoTabletMobile: "Entenda a história",
  rota: `${rotaTeatro}/o-primeiro-incendio`,
  fundo: {
    mobile: { arquivo: fundoIncendioMobile, alt: "", ...creditoEquipe },
    tablet: { arquivo: fundoIncendioTablet, alt: "", ...creditoEquipe },
    desktop: { arquivo: fundoIncendioDesktop, alt: "", ...creditoEquipe },
  },
};

export const capituloApogeu: CapituloTeatro = {
  titulo: "Do apogeu à ruína",
  tituloTabletMobile: "Do apogeu à ruína:",
  texto:
    "Entre reaberturas, novos desafios e outro incêndio, o Valdemar enfrentou um longo caminho até o abandono.",
  botao: "Veja a linha do tempo",
  botaoTabletMobile: "Entenda a história",
  rota: `${rotaTeatro}/do-apogeu-a-ruina`,
  fundo: {
    mobile: { arquivo: fundoApogeuMobile, alt: "", ...creditoEquipe },
    tablet: { arquivo: fundoApogeuTablet, alt: "", ...creditoEquipe },
    desktop: { arquivo: fundoApogeuDesktop, alt: "", ...creditoEquipe },
  },
};

export const capituloFuturo: CapituloTeatro = {
  titulo: "O futuro do Valdemar",
  texto: "Uma história que ainda não terminou",
  botao: "Explore as possibilidades",
  rota: `${rotaTeatro}/o-futuro-do-valdemar`,
  fundo: {
    mobile: { arquivo: fundoFuturo, alt: "", ...creditoEquipe },
    tablet: { arquivo: fundoFuturo, alt: "", ...creditoEquipe },
    desktop: { arquivo: fundoFuturo, alt: "", ...creditoEquipe },
  },
};

/** Texto do Figma de 2026-12-01 (frames `187:73`, `247:12531` e `247:14364`), transcrito literalmente (ADR-023). */
export const teatroValdemarDeOliveira: ConteudoTeatro = {
  cabecalho: {
    rotuloRetornar: "Voltar para a página principal",
    caminho: "Vestigios / 04 Três histórias uma mesma cidade /",
    caminhoMobile: "Vestigios / 04 Três histórias... / \n",
    atual: " Teatro Valdemar de Oliveira",
    titulo: "Valdemar de Oliveira:",
    subtitulo: " o teatro que o fogo não apagou",
  },
  destaque: "“quase todos pisaram no palco do Valdemar”",
  destaqueImagem: pendente(
    "imagem ao lado da citação “quase todos pisaram no palco do Valdemar” na abertura do Teatro (quadriculado no Figma: 315 × 61 no Tablet, 39 × 31 no Mobile), Design",
  ),
  abertura: {
    texto: [
      "Durante décadas, o Teatro Valdemar de Oliveira foi lugar de chegada. \nCrianças entravam para assistir aos espetáculos, estudantes chegavam para aprender, atores atravessavam a coxia pela primeira vez. \nHavia a expectativa antes de a cortina abrir, o palco iluminado, os lustres, a plateia cheia. \n\nPara muita gente, entrar no Valdemar era também descobrir que o teatro podia ser uma possibilidade. Hoje, o cenário é outro. \n\nO que antes recebia artistas e plateias virou ",
      negrito("escombro"),
      " depois do incêndio que atingiu o prédio. Mas, para quem viveu o teatro, a história do Valdemar não começou a desaparecer quando o fogo chegou.\n\nA perda já vinha sendo construída antes, entre sinais de ",
      negrito("abandono, precariedade e o esvaziamento"),
      " de um espaço que, durante décadas, foi parte da formação cultural do Recife.",
    ],
    imagem: pendente(
      "foto ao lado do texto de abertura do Teatro (quadriculado no Figma: 541 × 514 no Desktop); o Design pediu: fotografia do Teatro Valdemar, Design",
    ),
    legenda: legendaDoFigma,
    faixa: pendente(
      "ilustração em faixa sob a foto de abertura do Teatro (quadriculado no Figma: 362 × 68 no Desktop); o Design pediu: ruínas, Design",
    ),
  },
  inauguracao: {
    texto: [
      "Localizado na ",
      negrito("Praça Oswaldo Cruz"),
      ", no bairro da ",
      negrito("Boa Vista"),
      ", o Teatro Valdemar de Oliveira foi inaugurado em",
      negrito(" 23 de maio de 1971"),
      ", ainda com o nome de ",
      italico("Nosso Teatro"),
      ". \n\nO espaço foi idealizado por Valdemar de Oliveira, fundador do ",
      italico("Teatro de Amadores de Pernambuco"),
      " (TAP), criado em 1941. \n\nDepois da morte de seu fundador, em 1977, o teatro recebeu o nome que carrega até hoje. Mais do que um lugar para apresentações, o Valdemar funcionou como espaço de formação. \n\nPor seus palcos passaram cursos, ensaios, montagens e grupos que ajudaram a formar diferentes gerações de artistas pernambucanos. \n\nPara alguns deles, a relação com o teatro começou ainda antes de subir ao palco.",
    ],
    imagem: pendente(
      'foto ao lado de "Localizado na Praça Oswaldo Cruz…" na página do Teatro (quadriculado no Figma: 362 × 406 no Desktop; só Tablet e Desktop); o Design pediu: fotografia de Valdemar de Oliveira, Design',
    ),
    legenda: legendaDoFigma,
  },
  vozes: {
    titulo: "Vozes que guardam a memória",
    texto: "Quem viveu o Valdemar conta o que aquele espaço representou.",
    papel: { arquivo: papelRasgadoVozes, alt: "", ...creditoEquipe },
    rotuloBotao: "Conheça sua história",
    rotuloFechar: "Fechar o depoimento",
    depoimentos: [
      {
        nome: "Marcos Alves",
        papel: "Professor e artista",
        chamada:
          '"O Valdemar foi o primeiro teatro em que entrei, ainda criança..."',
        foto: pendente(
          "retrato de Marcos Alves no cartão e no depoimento (quadriculado no Figma: 228 × 195 no cartão, 299 × 495 no depoimento do Desktop), Design",
        ),
        legendaFoto: legendaDoFigma,
        blocos: [
          {
            texto: [
              "Marcos conheceu o Valdemar ainda criança, nos anos 1990, quando ia ao espaço para assistir a espetáculos infantis. \n\nAnos depois, voltou ao mesmo lugar em outra posição: como artista. Fez um curso no teatro, integrou um grupo em que, segundo ele,",
              italico(" “quase todos pisaram no palco do Valdemar”"),
              " e chegou a ser premiado em um festival de esquetes realizado ali.",
            ],
          },
          {
            citacao: true,
            texto:
              "“O Valdemar foi o primeiro teatro em que entrei, ainda criança, para assistir a espetáculos infantis. \n\nEntão, quando subia no palco (já adulto), me sentia sendo um daqueles a que um dia eu assisti, meio como se o tempo parasse e eu juntasse tudo”",
          },
        ],
      },
      {
        nome: "Marcos Portela",
        papel: "Artista e fotógrafo",
        chamada:
          '"Subir no palco do Valdemar foi uma experiência avassaladora..."',
        foto: pendente(
          "retrato de Marcos Portela no cartão e no depoimento (quadriculado no Figma: 228 × 195 no cartão, 299 × 767 no depoimento do Desktop), Design",
        ),
        legendaFoto: legendaDoFigma,
        blocos: [
          {
            texto:
              "A lembrança mais marcante veio justamente na primeira vez em que esteve no palco.",
          },
          {
            citacao: true,
            texto:
              "“Foi na minha primeira vez no palco, eu abrindo o espetáculo, vindo da plateia. Foi louco.”",
          },
          {
            texto:
              "A experiência de Marcos resume uma das dimensões mais importantes do Valdemar: A de ser, ao mesmo tempo, lugar de espetáculo e de aprendizado. \n\nPara Marcos, pisar naquele palco significava atravessar uma fronteira, uma “transição abrupta entre o mundo real e a realidade da cena”.\n\nEm 1988, foi convidado por Rogério Costa e Geninha da Rosa Borges para participar do espetáculo “Massacre”, sem imaginar que permaneceria por tanto tempo no grupo, de onde saiu em 2016. \n\nNesse período, passou a participar não apenas como ator da companhia, mas também como diretor de um espetáculo escrito por Valdemar de Oliveira, com adaptação de Fernando de Oliveira. De 2001 a 2017, também ministrou o curso de Formação de Ator e também foi administrador do teatro.",
          },
          {
            citacao: true,
            texto: "“um misto de vulnerabilidade extrema e poder absoluto”",
          },
        ],
      },
      {
        nome: "Lívia Souza",
        papel: "Artista",
        chamada: "Uma relação com o \nteatro que começou na adolescência.",
        foto: pendente(
          "retrato de Lívia Souza no cartão e no depoimento (quadriculado no Figma: 228 × 195 no cartão, 299 × 738 no depoimento do Desktop), Design",
        ),
        legendaFoto: legendaDoFigma,
        blocos: [
          {
            texto:
              "Lívia começou a fazer teatro aos 14 anos, na escola, e voltou às artes cênicas por meio do curso noturno do Valdemar de Oliveira, com o diretor Marcos Portela. \n\nO curso terminava com uma peça com ingressos vendidos, sendo a primeira peça dela em um palco de teatro. Ela trabalha na Boa Vista e, ainda hoje, mantém sua relação com o Centro do Recife, região que também representa, para ela, uma cultura viva.",
          },
          {
            citacao: true,
            texto:
              "“Sempre foi um patrimônio mesmo, que eu sempre admirei. Já tinha visto a peça lá quando era pequena, inclusive, lembro muito bem de ter assistido a ‘A Pequena Sereia’ lá, e é um marco para mim”",
          },
          {
            texto:
              "Para aqueles que lidam com a arte, a existência desses espaços de formação faz falta. É essencial poder voltar, sentir o palco, a emoção, os aplausos. Fazer um curso de teatro dentro de um espaço próprio também proporciona outra experiência: você vive o ambiente enquanto aprende.",
          },
          {
            citacao: true,
            texto:
              "“O teatro ensina muito esse fazer coletivo, do prestar atenção no outro para que você possa existir com o outro em cena”",
          },
        ],
      },
    ],
  },
  trajetoria: {
    titulo: "Uma trajetória de palco e cidade",
    marcos: [
      { ano: "1971", rotulo: "Inauguração" },
      { ano: "1980", rotulo: "Incêndio" },
      { ano: "1982", rotulo: "Reinauguração" },
      { ano: "2015", rotulo: "Fechamento" },
      { ano: "2024", rotulo: "Novo Incêndio" },
    ],
  },
  coxia: {
    titulo: "Entre a coxia e \no banco",
    texto:
      "A importância do Valdemar é inegável, tanto para \nquem estava em cena, contracenando e dando \nvida às histórias, quanto para quem estava na \nplatéia acompanhando o desenrolar das peças. \n\nA estrutura do teatro permitia uma aproximação \nmaior entre o público e os artistas, com seus \ncanhões de luzes e cortinas esvoaçantes, era \ncomo adentrar em um mundo de pura magia. \n\nO público se recorda, claramente, de como tudo \nera íntimo e banhado de uma misticidade que fez \no teatro se tornar um símbolo na cultura pernambucana.",
    textoTabletMobile:
      "A importância do Valdemar é inegável, \ntanto para quem estava em cena, contracenando e dando vida às \nhistórias, quanto para quem estava \nna platéia acompanhando o \ndesenrolar das peças. \n\nA estrutura do teatro permitia uma aproximação maior entre o público \ne os artistas, com seus canhões de \nluzes e cortinas esvoaçantes, era como adentrar em um mundo de pura magia. \n\nO público se recorda, claramente, de como tudo era íntimo e banhado de uma misticidade que fez o teatro se tornar um símbolo na cultura pernambucana.",
    ilustracao: {
      arquivo: ilustracaoTeatro,
      alt: "Desenho em traço branco da fachada do Teatro Valdemar de Oliveira, com o letreiro do nome e as colunas da entrada.",
      ...creditoEquipe,
    },
  },
  capitulos: {
    titulo: "Conheça sua história",
    iconeBotao: pendente(
      "ícone dos botões dos cartões “Conheça sua história” do Teatro (quadriculado de 30 × 30 no componente Botões, Tema=F + icon), Design",
    ),
    lista: [capituloCortinas, capituloIncendio, capituloApogeu, capituloFuturo],
  },
};
