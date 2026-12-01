import fundoCabecalhoDesktop from "../assets/images/teatro-futuro-cabecalho-desktop.webp?responsiva";
import fundoCabecalhoMobile from "../assets/images/teatro-futuro-cabecalho-mobile.webp?responsiva";
import fundoCabecalhoTablet from "../assets/images/teatro-futuro-cabecalho-tablet.webp?responsiva";
import papelDesktop from "../assets/textures/papel-rasgado-outras-historias-desktop.webp?responsiva";
import papelMobile from "../assets/textures/papel-rasgado-outras-historias-mobile.webp?responsiva";
import papelTablet from "../assets/textures/papel-rasgado-outras-historias-tablet.webp?responsiva";
import type { ConteudoOFuturoDoValdemar } from "../types/historias";
import { creditoEquipe } from "./creditos";
import { pendente } from "./pendente";

const foto = (descricao: string) =>
  pendente(
    `${descricao} na subpágina "O futuro do Valdemar" do Teatro (quadriculado no Figma), Design`,
  );

/** Texto do Figma de 2026-12-01 (frames `274:2177`, `274:2290` e `274:2232`), transcrito literalmente (ADR-023). */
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
    imagem: foto('foto de "Muito além de um teatro" (442 × 244 no Desktop)'),
  },
  reconstrucao: {
    titulo: "Um futuro que precisa ser reconstruído",
    imagem: foto(
      'foto sob "Um futuro que precisa ser reconstruído" (772 × 297 no Desktop)',
    ),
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
    imagem: foto(
      'foto de "Ressurgir das cinzas: a memória que permanece" (390 × 440 no Desktop)',
    ),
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
