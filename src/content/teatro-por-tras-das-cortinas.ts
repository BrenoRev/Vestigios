import fotoCortinasAbertura from "../assets/images/foto-teatro-cortinas-abertura.jpg?responsiva";
import fotoCortinasTradicao from "../assets/images/foto-teatro-cortinas-tradicao.jpg?responsiva";
import fotoCortinasColetivo from "../assets/images/foto-teatro-cortinas-coletivo.jpg?responsiva";
import fotoCortinasPassagem from "../assets/images/foto-teatro-cortinas-passagem.jpg?responsiva";
import fotoCortinasLembranca from "../assets/images/foto-teatro-cortinas-lembranca.jpg?responsiva";
import fundoProximoMobile from "../assets/images/teatro-cortinas-proximo-mobile.webp?responsiva";
import fundoProximoTablet from "../assets/images/teatro-cortinas-proximo-tablet.webp?responsiva";
import ilustracaoMascaras from "../assets/images/ilustracao-teatro-mascaras.webp?responsiva";
import ilustracaoPalco from "../assets/images/ilustracao-teatro-palco.webp?responsiva";
import type { ConteudoPorTrasDasCortinas } from "../types/historias";
import { creditoEquipe, licencaSemRegistro } from "./creditos";
import { pendente } from "./pendente";
import {
  capituloIncendio,
  legendaFotoTeatro,
} from "./teatro-valdemar-de-oliveira";
import { negrito } from "./texto";

const foto = (descricao: string) =>
  pendente(
    `${descricao} na subpágina "Por trás das cortinas" do Teatro (quadriculado no Figma), Design`,
  );

/** Texto do protótipo de 2026-12-01, transcrito literalmente: grafia e pontuação ficam como no original. */
export const teatroPorTrasDasCortinas: ConteudoPorTrasDasCortinas = {
  cabecalho: {
    conteudo: {
      rotuloRetornar: "Voltar para a página do Teatro Valdemar de Oliveira",
      caminho: "... / ... / Teatro Valdemar de Oliveira ",
      atual: "/ Por trás das cortinas",
      titulo: "Por trás das cortinas ",
      subtitulo: "Uma família para além dos palcos",
    },
  },
  abertura: {
    texto:
      "Nos palcos, havia vários nomes de peso, nacionais e internacionais, além de contar com uma equipe com dramaturgos famosos e produtores culturais. \n\nMas, nos bastidores, existia uma relação afetiva e familiar entre o grupo, que tinha uma identidade própria, e encontrou no teatro um sentimento de pertencimento.",
    textoMobile:
      "Nos palcos, havia vários nomes de peso, nacionais e internacionais, além de contar com uma equipe com dramaturgos famosos e produtores culturais. Mas, nos bastidores, existia uma relação afetiva e familiar entre o grupo, que tinha uma identidade própria, e encontrou no teatro um sentimento de pertencimento.",
    foto: {
      imagem: {
        arquivo: fotoCortinasAbertura,
        alt: "Coral se apresenta no palco iluminado do teatro.",
        credito: "Tripadvisor (reprodução)",
        licenca: licencaSemRegistro,
        acervo: "Tripadvisor",
      },
      legenda: legendaFotoTeatro,
    },
  },
  influencia:
    "A influência da Família Oliveira se estendia para além de administrar o grupo e o local, mas ia também para trás das cortinas, em conversas, reuniões e na construção de um laço afetivo com os membros do teatro.",
  tradicao: {
    texto: [
      "A tradição do comando do teatro e do grupo passava de geração para geração, e vários integrantes da família começaram a integrar e assumir responsabilidades artísticas e administrativas, como o filho de Valdemar de Oliveira, ",
      negrito("Reinaldo de Oliveira"),
      ".\n\nIsso criou uma dinâmica particular, porque o teatro não era só um espaço para trabalho, mas se tornou um ambiente de convivência para compartilhar conhecimento e ajudar na formação de laços afetivos. ",
    ],
    foto: {
      imagem: {
        arquivo: fotoCortinasTradicao,
        alt: "Plateia assiste a um espetáculo infantil no palco do teatro.",
        credito: "O Abelhudo (reprodução)",
        licenca: licencaSemRegistro,
        acervo: "O Abelhudo",
      },
      legenda: legendaFotoTeatro,
    },
  },
  coletivo: {
    titulo: "O trabalho coletivo e a convivência",
    texto:
      "O teatro se compreendia como um trabalho coletivo; havia auxiliares de ponto, profissionais de luz, organização de elementos da cena e entre outros. \n\nTodos trabalhavam mutuamente para oferecer o melhor espetáculo da vida de quem os assistia. Quem estava na platéia assistia as performances e se deleitava com atuações, já quem estava na coxia, convivia entre aquelas pessoas que assumiam rostos diferentes ao subir no palco.",
    foto: {
      imagem: {
        arquivo: fotoCortinasColetivo,
        alt: "Elenco de figurino reunido para uma foto.",
        credito: "Manoa Vitorino (acervo pessoal)",
        licenca: licencaSemRegistro,
        acervo: "Acervo pessoal de Manoa Vitorino",
      },
      legenda: legendaFotoTeatro,
    },
  },
  camarins: {
    citacao:
      "“A dinâmica nos camarins, como eu disse, era dividida. Quando acabava, juntava todo mundo. A dinâmica era essa: a gente ficava rindo e perturbando uns aos outros.”",
    autor: [
      "— ",
      negrito("Vitorino"),
      ", atriz de 32 anos que participou do grupo amador \nno auge de sua juventude, aos 16 anos.",
    ],
  },
  passagem: {
    titulo: "A passagem de uma geração \npara outra",
    texto:
      "Apesar disso, o contato afetivo não só ocorria fora dos palcos. O público era bastante participativo ao contemplar, aplaudir, elogiar e criticar as apresentações, e isso impactava na vida dos atores e em suas visões sobre a rotina teatral. \n\nTodas as críticas construtivas e elogios impactaram a vida profissional de diversos artistas, refletindo a importância do Valdemar como um dos maiores teatros tradicionais de Pernambuco. \n\nEssa convivência e sonho derivado de um aprendizado também passava para a próxima geração, dando continuidade a determinadas personagens ou montagens de cena. A passagem de bastão era significativa e feita com bastante respeito.",
    imagem: {
      arquivo: fotoCortinasPassagem,
      alt: "Atriz em cena, de vestido e com um leque na mão.",
      credito: "Manoa Vitorino (acervo pessoal)",
      licenca: licencaSemRegistro,
      acervo: "Acervo pessoal de Manoa Vitorino",
    },
    ilustracao: {
      tablet: {
        arquivo: ilustracaoMascaras,
        alt: "Ilustração das máscaras do teatro, a da comédia e a da tragédia.",
        ...creditoEquipe,
      },
      desktop: {
        arquivo: ilustracaoPalco,
        alt: "Ilustração de um palco de cortinas abertas, com as máscaras da comédia e da tragédia.",
        ...creditoEquipe,
      },
    },
    lembranca: {
      texto:
        'Lorena Barlavento relembra quando atuou como Emília no “Sítio do Pica Pica do Pica Pau Amarelo", com um ato simbólico e respeitoso com sua história no teatro:',
      citacao:
        "“Houve um momento até emocionante para mim: a atriz que fez o papel da Emília quando eu era criança passou a fazer a Vovó. \n\nEstávamos atuando juntas”",
      foto: {
        imagem: {
          arquivo: fotoCortinasLembranca,
          alt: "Personagens de uma peça infantil no palco.",
          credito: "Tripadvisor (reprodução)",
          licenca: licencaSemRegistro,
          acervo: "Tripadvisor",
        },
        legenda: legendaFotoTeatro,
      },
    },
  },
  aprendizado: {
    titulo: "O aprendizado que acontecia nos bastidores",
    texto:
      "Não só havia o respeito e encorajamento por trás das cortinas, os veteranos também ensinavam técnicas e auxiliavam no que podiam.",
    citacao:
      "“Cada dia era um aprendizado diferente. Eu conversava com todos os funcionários. \n\nAprendi a operar luz e som, a produzir espetáculos, a importância dos figurinos, a caracterização dos personagens… Apesar de a teoria ser importante, a prática vai além e traz experiências únicas”",
    autor: "Lorena Barlavento",
    foto: {
      imagem: foto(
        'foto de "O aprendizado que acontecia nos bastidores" (311 × 435 no Desktop)',
      ),
      legenda: legendaFotoTeatro,
    },
  },
  magia: {
    titulo: "Entre a magia do palco e a realidade dos bastidores",
    texto: [
      "Mesmo assim, nem tudo eram flores. Para a platéia, a magia nascia naquele lugar, enquanto para quem estava nas coxias, a realidade era completamente diferente. \n\nApesar de encantar o público e a classe artística em geral, é preciso lembrar das negligências sofridas pelo teatro ao longo do tempo. \n\nNos anos 80, além de enfrentar sérios embates com a censura pautada pela",
      negrito(" Ditadura Civil-Empresarial Militar (1964-1985)"),
      ", outro problema desencadearia uma crise nos palcos: ",
      negrito("um incêndio nas dependências do teatro."),
    ],
  },
  proximo: {
    ...capituloIncendio,
    botao: "Entenda a história",
    fundo: {
      ...capituloIncendio.fundo,
      mobile: { arquivo: fundoProximoMobile, alt: "", ...creditoEquipe },
      tablet: { arquivo: fundoProximoTablet, alt: "", ...creditoEquipe },
    },
  },
};
