import fotoTeatroAbertura from "../assets/images/foto-teatro-abertura.jpg?responsiva";
import fundoApogeuDesktop from "../assets/images/teatro-cartao-apogeu-desktop.webp?responsiva";
import fundoApogeuMobile from "../assets/images/teatro-cartao-apogeu-mobile.webp?responsiva";
import fundoApogeuTablet from "../assets/images/teatro-cartao-apogeu-tablet.webp?responsiva";
import fundoCortinas from "../assets/images/teatro-cartao-cortinas.webp?responsiva";
import fundoFuturo from "../assets/images/teatro-cartao-futuro.webp?responsiva";
import fundoIncendioDesktop from "../assets/images/teatro-cartao-incendio-desktop.webp?responsiva";
import fundoIncendioMobile from "../assets/images/teatro-cartao-incendio-mobile.webp?responsiva";
import fundoIncendioTablet from "../assets/images/teatro-cartao-incendio-tablet.webp?responsiva";
import ilustracaoRachadura from "../assets/images/ilustracao-teatro-rachadura.webp?responsiva";
import ilustracaoTeatro from "../assets/images/ilustracao-teatro-em-traco.webp?responsiva";
import papelRasgadoVozes from "../assets/textures/papel-rasgado-vozes-teatro.webp?responsiva";
import type { CapituloTeatro, ConteudoTeatro } from "../types/historias";
import { creditoEquipe, licencaSemRegistro } from "./creditos";
import { pendente } from "./pendente";
import { depoimentosTeatro } from "./teatro-entrevistas";
import { italico, negrito } from "./texto";

/** Legenda única das fotos do Teatro, definida pelo responsável em 2026-12-03. */
export const legendaFotoTeatro = "Acervo pessoal de entrevistados";

/** Base das rotas das quatro subpáginas; o capítulo em si mora na página principal. */
export const rotaTeatro = "/historias/teatro-valdemar-de-oliveira";

/** Destino da seta das subpáginas e do endereço antigo do capítulo: o capítulo 4 da página principal. */
export const destinoCapituloTeatro = "/#teatro-valdemar-de-oliveira";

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

/** Texto do protótipo de 2026-12-01, transcrito literalmente: grafia e pontuação ficam como no original. */
export const teatroValdemarDeOliveira: ConteudoTeatro = {
  capitulo: {
    alvo: "teatro-valdemar-de-oliveira",
    rotulo: "Capítulo 4:",
    titulo: "Teatro Valdemar de Oliveira:",
    subtitulo: "o teatro que o fogo não apagou",
    texto:
      "Conheça a trajetória do Teatro Valdemar de Oliveira e reconheça o que ela revela sobre a memória e o futuro da cidade.",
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
    imagem: {
      arquivo: fotoTeatroAbertura,
      alt: "Fachada do Teatro Valdemar de Oliveira, com a coluna vermelha e cartazes de espetáculos.",
      credito: "Marcos Portela (acervo pessoal)",
      licenca: licencaSemRegistro,
      acervo: "Acervo pessoal de Marcos Portela",
    },
    legenda: legendaFotoTeatro,
    rachadura: { arquivo: ilustracaoRachadura, alt: "", ...creditoEquipe },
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
    legenda: legendaFotoTeatro,
  },
  vozes: {
    titulo: "Vozes que guardam a memória",
    texto: "Quem viveu o Valdemar conta o que aquele espaço representou.",
    papel: { arquivo: papelRasgadoVozes, alt: "", ...creditoEquipe },
    rotuloBotao: "Conheça sua história",
    rotuloFechar: "Fechar o depoimento",
    depoimentos: depoimentosTeatro,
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
      alt: "Ilustração da fachada do Teatro Valdemar de Oliveira.",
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
