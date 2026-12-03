import fotoFuturoAlem from "../assets/images/foto-teatro-futuro-alem.jpg?responsiva";
import fotoFuturoReconstrucao from "../assets/images/foto-teatro-futuro-reconstrucao.jpg?responsiva";
import fotoFuturoRessurgir from "../assets/images/foto-teatro-futuro-ressurgir.jpg?responsiva";
import fundoCabecalhoDesktop from "../assets/images/teatro-futuro-cabecalho-desktop.webp?responsiva";
import fundoCabecalhoMobile from "../assets/images/teatro-futuro-cabecalho-mobile.webp?responsiva";
import fundoCabecalhoTablet from "../assets/images/teatro-futuro-cabecalho-tablet.webp?responsiva";
import papelDesktop from "../assets/textures/papel-rasgado-outras-historias-desktop.webp?responsiva";
import papelMobile from "../assets/textures/papel-rasgado-outras-historias-mobile.webp?responsiva";
import papelTablet from "../assets/textures/papel-rasgado-outras-historias-tablet.webp?responsiva";
import type { ConteudoOFuturoDoValdemar } from "../types/historias";
import { creditoEquipe, licencaSemRegistro } from "./creditos";
import { pendente } from "./pendente";

const foto = (descricao: string) =>
  pendente(
    `${descricao} na subpágina "O futuro do Valdemar" do Teatro (quadriculado no Figma), Design`,
  );

/** Texto do protótipo de 2026-12-01, transcrito literalmente: grafia e pontuação ficam como no original. */
export const teatroOFuturoDoValdemar: ConteudoOFuturoDoValdemar = {
  cabecalho: {
    conteudo: {
      rotuloRetornar: "Voltar para a página do Teatro Valdemar de Oliveira",
      caminho: "... / ... / Teatro Valdemar de Oliveira ",
      atual: "/ O futuro do Valdemar: Uma história que ainda não terminou",
      titulo: "O futuro do Valdemar",
      subtitulo: "Uma história que ainda não terminou",
    },
    fundo: {
      mobile: { arquivo: fundoCabecalhoMobile, alt: "", ...creditoEquipe },
      tablet: { arquivo: fundoCabecalhoTablet, alt: "", ...creditoEquipe },
      desktop: { arquivo: fundoCabecalhoDesktop, alt: "", ...creditoEquipe },
    },
  },
  alem: {
    titulo: "Muito além de um teatro",
    texto:
      "Ao longo da reportagem, é possível perceber que o Valdemar de Oliveira foi muito mais do que apenas um teatro. \n\nMuitos o consideram escola, outros o consideram casa, mas nenhum gostaria de defini-lo pelo que se tornou: destroços.",
    imagem: {
      arquivo: fotoFuturoAlem,
      alt: "Vista aérea das ruínas do teatro, cercadas de árvores.",
      credito: "Matheus Ribeiro/Folha de Pernambuco",
      licenca: licencaSemRegistro,
      acervo: "Folha de Pernambuco",
    },
  },
  reconstrucao: {
    titulo: "Um futuro que precisa ser reconstruído",
    imagem: {
      arquivo: fotoFuturoReconstrucao,
      alt: "Interior do teatro queimado, com o teto aberto.",
      credito: "Walli Fontenele/Folha de Pernambuco",
      licenca: licencaSemRegistro,
      acervo: "Folha de Pernambuco",
    },
    introducao: "Jorge relata suas expectativas para o futuro do Valdemar:",
    citacao:
      "“Acredito que é preciso uma campanha de engajamento real, não meramente saudosista, mas plenamente restauradora. \n\nO Valdemar tem uma história marcante e inesquecível, que precisa e deve ser resgatada para esta geração atual conhecer e reconhecer que o Valdemar de Oliveira é um marco que merece seu continuísmo como glória da história do \nteatro pernambucano”.",
    imagemEsquerda: foto(
      "imagem vertical à esquerda da citação de Jorge (110 × 315; só Tablet e Desktop)",
    ),
    imagemDireita: foto(
      "imagem vertical à direita da citação de Jorge (110 × 315 no Desktop, 114 × 413 no Mobile)",
    ),
  },
  ressurgir: {
    titulo: "Ressurgir das cinzas: \na memória que permanece",
    texto:
      "Mesmo após tanto tempo, as histórias vividas nos seus palcos são um gás para os que acreditam na sua revitalização. \n\nO Valdemar de Oliveira, assim como tantos outros espaços importantes para a memória do Recife, seguem sendo deteriorados pela negligência e falta de cuidado com os patrimônios históricos e culturais. \n\nApesar de tantas situações de abandono, o Valdemar pode e deve ressurgir das cinzas que o descaso o reduziu. Lutar pela sua restauração é acreditar em um Recife que pode voltar a ser vivo novamente.",
    imagem: {
      arquivo: fotoFuturoRessurgir,
      alt: "Livro de teatro entre escombros.",
      credito: "Walli Fontenele/Folha de Pernambuco",
      licenca: licencaSemRegistro,
      acervo: "Folha de Pernambuco",
    },
  },
  outras: {
    titulo: "Conheça outras histórias",
    botao: "Começar a leitura",
    historias: [
      { titulo: "Casarão da Várzea", rota: "/historias/casarao-da-varzea" },
      {
        titulo: "Igreja São José do Ribamar",
        rota: "/historias/igreja-sao-jose-do-ribamar",
      },
    ],
    papel: {
      mobile: { arquivo: papelMobile, alt: "", ...creditoEquipe },
      tablet: { arquivo: papelTablet, alt: "", ...creditoEquipe },
      desktop: { arquivo: papelDesktop, alt: "", ...creditoEquipe },
    },
  },
};
