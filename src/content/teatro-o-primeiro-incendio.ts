import fotoIncendioMobilizacao from "../assets/images/foto-teatro-incendio-mobilizacao.jpg?responsiva";
import fotoIncendioRetorno from "../assets/images/foto-teatro-incendio-retorno.jpg?responsiva";
import fundoCabecalhoDesktop from "../assets/images/teatro-incendio-cabecalho-desktop.webp?responsiva";
import fundoCabecalhoMobile from "../assets/images/teatro-incendio-cabecalho-mobile.webp?responsiva";
import fundoCabecalhoTablet from "../assets/images/teatro-incendio-cabecalho-tablet.webp?responsiva";
import fundoProximoDesktop from "../assets/images/teatro-incendio-proximo-desktop.webp?responsiva";
import fundoProximoTablet from "../assets/images/teatro-incendio-proximo-tablet.webp?responsiva";
import type { ConteudoOPrimeiroIncendio } from "../types/historias";
import { creditoEquipe, licencaSemRegistro } from "./creditos";
import { pendente } from "./pendente";
import {
  capituloApogeu,
  legendaFotoTeatro,
} from "./teatro-valdemar-de-oliveira";
import { negrito } from "./texto";

const foto = (descricao: string) =>
  pendente(
    `${descricao} na subpágina "O primeiro incêndio" do Teatro (quadriculado no Figma), Design`,
  );

/** Texto do protótipo de 2026-12-01, transcrito literalmente: grafia e pontuação ficam como no original. */
export const teatroOPrimeiroIncendio: ConteudoOPrimeiroIncendio = {
  cabecalho: {
    conteudo: {
      rotuloRetornar: "Voltar para a página do Teatro Valdemar de Oliveira",
      caminho: "... / ... / Teatro Valdemar de Oliveira /",
      atual: " O primeiro incêndio: um teatro renascendo das cinzas",
      titulo: "O primeiro incêndio",
      subtitulo: "Um teatro renascendo das cinzas",
    },
    fundo: {
      mobile: { arquivo: fundoCabecalhoMobile, alt: "", ...creditoEquipe },
      tablet: { arquivo: fundoCabecalhoTablet, alt: "", ...creditoEquipe },
      desktop: { arquivo: fundoCabecalhoDesktop, alt: "", ...creditoEquipe },
    },
  },
  noite: {
    titulo: "A noite em que o teatro foi \ntomado pelo fogo",
    texto: [
      "No dia ",
      negrito("19 de outubro de 1980"),
      ", um curto-circuito no sistema elétrico que alimentava a luz negra do palco ocasionou um incêndio de proporções catastróficas. \n\nO Diário de Pernambuco noticiou, na época, que no mesmo instante do desastre cerca de ",
      negrito("100 pessoas estavam no teatro"),
      " assistindo a peça ",
      negrito("‘Maria Minhoca'. "),
      "O público conseguiu deixar o local sem maiores complicações. ",
    ],
    nota: [
      "Em nota ao jornal, o Corpo de Bombeiros de Pernambuco comentou que ",
      negrito(
        "“o Teatro havia sido consideravelmente destruído, durante o incêndio irrompido”.",
      ),
    ],
    imagem: foto(
      'ilustração de chamas para "A noite em que o teatro foi tomado pelo fogo" (442 × 462 no Desktop, 349 × 104 no Tablet, 319 × 129 no Mobile)',
    ),
  },
  mobilizacao: {
    titulo: "A mobilização pela reconstrução",
    texto:
      "Com o incêndio e o teatro fechado por tempo indeterminado, o itinerário artístico do espaço foi realocado ao Teatro do Derby, núcleo integrado ao Quartel da Polícia Militar de Pernambuco. \n\nJorge Souza lembra da urgência de retomar a rotina de aulas e espetáculos, em que a classe artística pernambucana iniciou uma mobilização para a restauração do teatro em frangalhos. \n\nEle relata a repercussão do caso, refletindo como a comunidade teatral reagiu à tragédia.",
    foto: {
      imagem: {
        arquivo: fotoIncendioMobilizacao,
        alt: "Multidão reunida na rua ao lado de uma Kombi.",
        credito: "Walli Fontenele/Folha de Pernambuco",
        licenca: licencaSemRegistro,
        acervo: "Folha de Pernambuco",
      },
      legenda: legendaFotoTeatro,
    },
    citacao:
      "“Houve uma campanha muito bonita por parte de atrizes, atores e diretores, estimulando, pela TV, o apoio irrestrito da sociedade em geral à recuperação do Valdemar. \n\nO respaldo do elenco da época, do próprio TAP, a meu ver, foi fundamental para o renascimento do teatro”",
    autor: "— Explica o ator.",
    reinauguracao: [
      "Em 1982, após avaliações técnicas sobre a infraestrutura do terreno, o Teatro foi reinaugurado, recebendo nesta ocasião o nome de seu ilustre guardião:",
      negrito(" Valdemar de Oliveira."),
    ],
  },
  retorno: {
    titulo: "O retorno aos palcos e à \nmemória recifense",
    imagemTitulo: foto(
      'imagem em faixa ao lado do título "O retorno aos palcos e à memória recifense" (310 × 80 no Desktop)',
    ),
    texto: [
      "Durante as décadas de ",
      negrito("1990 e 2000"),
      ", o reestruturado Teatro Valdemar de Oliveira emplacou momentos importantes na memória afetiva da população recifense.\n\nCom apoio das iniciativas públicas e privadas, o espaço surpreendeu seu público com um catálogo diverso de peças e eventos de entretenimento. \n\nEntre as temporadas mais animadas, encontram-se as exibições de ",
      negrito("“O Reino Mágico de Alice”"),
      ", ",
      negrito("“Heliogábalo e Eu”"),
      ", uma reinterpretação do Auto da Compadecida e a estrondosa peça ",
      negrito("“Cinderela: A história que sua mãe não contou!”"),
      ".",
    ],
    foto: {
      imagem: {
        arquivo: fotoIncendioRetorno,
        alt: "Plateia de poltronas vermelhas diante do palco.",
        credito: "Rômulo Chico/Diario de Pernambuco",
        licenca: licencaSemRegistro,
        acervo: "Diario de Pernambuco",
      },
      legenda: legendaFotoTeatro,
    },
  },
  cinderela: {
    titulo: "Cinderela e o sucesso popular",
    texto:
      "O drama cômico, organizado pela Trupe do Barulho, tomou conta do “disse-me-disse” do povo pernambucano, tornando-se febre instantânea na vida cultural da cidade. \n\nCom sessões à meia noite, a peça agradou todos os públicos: da juventude aos mais experientes, todos adentravam o teatro na expectativa de cair na gargalhada e, de quebra, aproveitar tudo que o Valdemar de Oliveira poderia lhes ofertar.\n\nDado o sucesso da peça, foi possível compreender a importância da cultura para a sociedade pernambucana – que usou da manifestação pública para restabelecer forças a um espaço cultural simbólico, acessível e plural.",
  },
  proximo: {
    ...capituloApogeu,
    titulo: "Do apogeu à ruína:",
    botao: "Entenda a história",
    fundo: {
      ...capituloApogeu.fundo,
      tablet: { arquivo: fundoProximoTablet, alt: "", ...creditoEquipe },
      desktop: { arquivo: fundoProximoDesktop, alt: "", ...creditoEquipe },
    },
  },
};
