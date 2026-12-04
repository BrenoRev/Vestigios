import fotoApogeuFechado from "../assets/images/foto-teatro-apogeu-fechado.jpg?responsiva";
import fotoApogeuArrombamentos from "../assets/images/foto-teatro-apogeu-arrombamentos.jpg?responsiva";
import fotoApogeuSegundoIncendio from "../assets/images/foto-teatro-apogeu-segundo-incendio.jpg?responsiva";
import fotoApogeuDepoimento from "../assets/images/foto-teatro-apogeu-depoimento.jpg?responsiva";
import ilustracaoRachadurasDesktop from "../assets/images/ilustracao-teatro-rachaduras-desktop.webp?responsiva";
import ilustracaoRachadurasMobile from "../assets/images/ilustracao-teatro-rachaduras-mobile.webp?responsiva";
import ilustracaoRachadurasTablet from "../assets/images/ilustracao-teatro-rachaduras-tablet.webp?responsiva";
import ilustracaoTijolos from "../assets/images/ilustracao-teatro-tijolos.webp?responsiva";
import type { ConteudoDoApogeuARuina } from "../types/historias";
import { creditoEquipe, licencaSemRegistro } from "./creditos";
import {
  capituloFuturo,
  legendaFotoTeatro,
} from "./teatro-valdemar-de-oliveira";
import { negrito } from "./texto";

/** Texto do protótipo de 2026-12-01, transcrito literalmente: grafia e pontuação ficam como no original. */
export const teatroDoApogeuARuina: ConteudoDoApogeuARuina = {
  cabecalho: {
    conteudo: {
      rotuloRetornar: "Voltar para a página do Teatro Valdemar de Oliveira",
      caminho: "... / ... / Teatro Valdemar de Oliveira ",
      atual: "/ Do apogeu à ruína: o desmonte do teatro",
      titulo: "Do apogeu à ruína:",
      subtitulo: "O desmonte do teatro",
    },
  },
  sinais: {
    titulo: "Os primeiros sinais de deterioração",
    texto:
      "No novo milênio, o Valdemar de Oliveira continuava a atrair mais pessoas, dedicando-se à promoção de festivais teatrais e às peças para o público infanto-juvenil. Entretanto, a esperança de um futuro estável para o teatro foi interrompida por pontuais problemas técnicos na segurança interna do espaço.\n\nO Corpo de Bombeiros, em uma de suas vistorias, apreendeu extintores de incêndio fora do prazo de validade, além de apontarem lacunas técnicas nas imediações do palco: placas para saídas de emergência desgastadas, ausência de cômodos para acessibilidade, entre outros.",
    ilustracao: {
      mobile: {
        arquivo: ilustracaoRachadurasMobile,
        alt: "Ilustração de uma parede de tijolos rachada.",
        ...creditoEquipe,
      },
      tablet: {
        arquivo: ilustracaoRachadurasTablet,
        alt: "Ilustração de uma parede de tijolos rachada.",
        ...creditoEquipe,
      },
      desktop: {
        arquivo: ilustracaoRachadurasDesktop,
        alt: "Ilustração de uma parede de tijolos rachada.",
        ...creditoEquipe,
      },
    },
  },
  fechado: {
    titulo: "Fechado para revitalização, interrompido \npela pandemia",
    texto:
      "Sem poder receber o público de maneira apropriada, o teatro fechou suas portas em 2015, alegando um processo de revitalização. Após cumprir com as exigências, o Valdemar de Oliveira reabre as portas, seguindo seu calendário normalmente. Cinco anos após essa pequena intervenção, a casa de espetáculos encara mais uma bronca: a pandemia de Covid-19, em março de 2020. \n\nCom alertas restringindo aglomerações em locais fechados, o teatro não vê outra saída e fecha suas portas novamente. Ao longo da tensa quarentena que o mundo atravessava, o Valdemar de Oliveira tentou se proteger de mais descuidos - o que não foi possível.",
    foto: {
      imagem: {
        arquivo: fotoApogeuFechado,
        alt: "Faixa pelo tombamento e restauro do teatro presa à grade da entrada.",
        credito: "Júnior Soares/Folha de Pernambuco",
        licenca: licencaSemRegistro,
        acervo: "Folha de Pernambuco",
      },
      legenda: legendaFotoTeatro,
    },
  },
  arrombamentos: {
    titulo: "Arrombamentos, \nfurtos e depredação",
    texto:
      "Segundo a Folha de Pernambuco, em 2023 – quando o teatro completava três anos do encerramento de suas atividades –, o espaço se tornava alvo de frequentes arrombamentos, roubos e depredações de todo o tipo. \n\nAlém de acumular mais problemas estruturais, o Valdemar de Oliveira sofreu desfalques na fiação, inteiramente furtada, lidando também com a destruição de bens como bebedouros, ventiladores e importantes troféus.",
    foto: {
      imagem: {
        arquivo: fotoApogeuArrombamentos,
        alt: "Poltronas destruídas e entulho no interior do teatro.",
        credito: "Júnior Soares/Folha de Pernambuco",
        licenca: licencaSemRegistro,
        acervo: "Folha de Pernambuco",
      },
      legenda: legendaFotoTeatro,
    },
  },
  entrevista: [
    "Entrevistada pela Folha, a neta de Valdemar de Oliveira, Thiana Santos, esclareceu que “",
    negrito(
      "o teatro, mantido por 22 associados, não recebia recursos de nenhum órgão público e que estava cansada de repor os materiais roubados",
    ),
    "”. \n\nThiana também acrescentou que a pouca intervenção dos associados se dava a um “desejo de ceder o teatro a alguma entidade que quisesse reformá-lo”.",
  ],
  segundoIncendio: {
    titulo: "O segundo incêndio: \nmais uma ferida na história do Valdemar",
    texto: [
      "Mesmo assim, as boas intenções não tiveram tempo de serem concretizadas. Na madrugada de ",
      negrito("7 de fevereiro de 2024, mais um incêndio atingia o teatro. "),
      "\n\nO portal G1, vinculado a Rede Globo, noticiou que o fogo atingiu várias cadeiras próximas ao palco, assim como alguns entulhos espalhados nas dependências do espaço. \n\nO Corpo de Bombeiros, que chegou ao local às cinco da manhã, não encontrou dificuldades para conter as chamas. A corporação afirmou desconhecer a origem do fogo. Os militares comunicaram também que o teatro, sem mais telhas por conta das chamas, servia de abrigo a moradores de rua. Não houveram feridos.",
    ],
    foto: {
      imagem: {
        arquivo: fotoApogeuSegundoIncendio,
        alt: "Fogo e fumaça sobre o teatro, visto do alto.",
        credito: "Redes sociais (reprodução)",
        licenca: licencaSemRegistro,
        acervo: "Redes sociais",
      },
      legenda: legendaFotoTeatro,
    },
  },
  abandono: {
    titulo: "O abandono e as promessas de revitalização",
    tituloMobile: "O abandono \ne as promessas \nde revitalização",
    ilustracaoTituloMobile: {
      arquivo: ilustracaoTijolos,
      alt: "",
      ...creditoEquipe,
    },
    texto: [
      "Desde então, o teatro segue abandonado às traças, sem receber amparo efetivo. Mesmo com promessas recentes de revitalização e tombamento por parte da ",
      negrito(
        "Fundação do Patrimônio Histórico e Artístico de Pernambuco (Fundarpe)",
      ),
      ", a deterioração do teatro conhecido por seu prestígio cênico avança cada vez mais.",
    ],
    citacao: "“Total abandono e falta de interesse”",
    depoimento: [
      "Acompanhando, mais uma vez, o ruir da sua escola artística mais querida, ",
      negrito("Jorge de Souza"),
      " não consegue conter a indignação sobre seu estado atual. \n\n“Agora, o quadro é de total abandono e falta de interesse”, reflete o dramaturgo.",
    ],
    imagem: {
      arquivo: fotoApogeuDepoimento,
      alt: "Fachada do teatro pichada, com a faixa pelo tombamento na grade.",
      credito: "Júnior Soares/Folha de Pernambuco",
      licenca: licencaSemRegistro,
      acervo: "Folha de Pernambuco",
    },
  },
  proximo: capituloFuturo,
};
