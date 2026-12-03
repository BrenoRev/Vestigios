import fotoCasaraoVilla from "../assets/images/foto-casarao-villa.jpg?responsiva";
import fotoCasaraoIncendio from "../assets/images/foto-casarao-incendio.jpg?responsiva";
import fotoCasaraoIlusao from "../assets/images/foto-casarao-ilusao.jpg?responsiva";
import fotoCasaraoMovimento from "../assets/images/foto-casarao-movimento.jpg?responsiva";
import fotoCasaraoMarcas from "../assets/images/foto-casarao-marcas.jpg?responsiva";
import fotoCasaraoMercado from "../assets/images/foto-casarao-mercado.jpg?responsiva";
import fotoCasaraoFuturo from "../assets/images/foto-casarao-futuro.jpg?responsiva";
import type { ConteudoCasarao } from "../types/historias";
import { licencaSemRegistro } from "./creditos";
import { pendente } from "./pendente";
import { negrito } from "./texto";

/** Texto do protótipo de 2026-12-01, transcrito literalmente: grafia e pontuação ficam como no original. */
export const casaraoDaVarzea: ConteudoCasarao = {
  cabecalho: {
    rotuloRetornar: "Voltar para a página principal",
    caminho: "Vestigios / 04 Outras histórias desta cidade ",
    atual: "/ Casarão da Várzea",
    titulo: "Casarão da Várzea:",
    subtitulo: "entre a memória e o abandono",
  },
  villa: {
    titulo: "Villa Therezinha:\num século de transformações",
    texto: [
      "Em",
      negrito(" 27 de maio de 1905"),
      ", no n° 130 da Rua Azeredo Coutinho, localizada no bairro da Várzea, acontecia a inauguração do residencial Villa Therezinha. O que ninguém presente na ocasião esperava é que, 121 anos depois, o espaço de características arquitetônicas inglesas seria ",
      negrito("reduzido a escombros"),
      " e ",
      negrito("acúmulo de lixo."),
      "\n\nConhecido como Casarão da Várzea, o imóvel teve diversas funções ao longo de sua história, ",
      negrito("como residencial, hospital e, até mesmo, ocupação política."),
    ],
    imagem: {
      arquivo: fotoCasaraoVilla,
      alt: "Fotografia antiga em preto e branco do casarão de dois andares, cercado por um muro baixo.",
      credito: "Recife de Antigamente (Facebook)",
      licenca: licencaSemRegistro,
      acervo: "Recife de Antigamente",
    },
  },
  magitot: {
    texto: [
      "Em ",
      negrito("1944"),
      ", anos após sua inauguração como Villa Therezinha, o casarão passou a abrigar o Hospital Odontológico Magitot, o primeiro hospital odontológico da América Latina.\n\nLá, eram realizados diversos atendimentos e procedimentos sociais, que aconteciam através de doações e voluntários, e que chegaram ao fim com o fechamento do Magitot, após a morte de seu fundador na década de 1960.\n\nPosteriormente, o imóvel também chegou a abrigar, em 1986, o comitê da campanha de Miguel Arraes para governador do Estado de Pernambuco.",
    ],
    imagens: [
      pendente(
        "ilustração de cima do bloco do Hospital Odontológico Magitot na página do Casarão da Várzea (quadriculado no Figma: 346 × 164 no Desktop); o Design pediu: fachada odontológica, Design",
      ),
      pendente(
        "ilustração de baixo do bloco do Hospital Odontológico Magitot na página do Casarão da Várzea (quadriculado no Figma: 346 × 164 no Desktop); o Design pediu: campanha política, Design",
      ),
    ],
  },
  incendio: {
    titulo: "Do incêndio ao abandono",
    texto:
      "Depois de anos em situação de abandono, o casarão sofreu um incêndio que comprometeu parte de sua estrutura em 1992.\n\nA tragédia não só colaborou ainda mais com a degradação do espaço, mas também comoveu diversas pessoas a se mobilizarem pela proteção do patrimônio.\n\nMais tarde, a associação de moradores do bairro decidiu abrigar uma família no local, resolvendo tanto seus problemas de moradia, como a falta de cuidado com o ambiente. Mesmo assim, após 21 anos residindo no anexo do local, a família foi retirada pela Prefeitura após a desapropriação do imóvel, e o casarão se afundou ainda mais em ruínas.",
    imagem: {
      arquivo: fotoCasaraoIncendio,
      alt: "Fachada do casarão em ruínas, vista de dentro dos escombros.",
      credito: "Jailton Jr./JC Imagem",
      licenca: licencaSemRegistro,
      acervo: "JC Imagem",
    },
  },
  ilusao: {
    titulo: "Primeira ilusão de restauração",
    texto:
      "Em 21 de maio de 2015, a edificação passou a ser reconhecida como um Imóvel Especial de Preservação (IEP), uma classificação que protege espaços importantes para a história, arquitetura e cultura de Recife.\n\nSua singularidade arquitetônica, memórias da saúde, da política e da comunidade, e sua referência territorial foram pontos essenciais para essa constatação, o que impôs à Prefeitura do Recife, proprietária do imóvel, responsabilidades por sua preservação.\n\nAlém disso, o imóvel também chegou a ser incluído no Setor de Preservação Ambiental (SPA), da Zona Especial de Preservação Histórico-Cultural da Praça da Várzea (ZEPH-07), conforme o Plano Diretor do Município do Recife (Lei nº 17.511/2008).\n\nApós o reconhecimento, um fio de esperança surgiu na população dos arredores ao pensar na possível restauração do local, mas não aconteceu como o esperado. Em setembro de 2016, a Prefeitura do Recife interditou o imóvel ao apresentar uma proposta de intervenção relacionada à feira livre do bairro, o que instigou uma mobilização popular contra a decisão.",
    imagem: {
      arquivo: fotoCasaraoIlusao,
      alt: "Fachada do casarão, com escadaria, janelas em arco e portas fechadas com tábuas.",
      credito: "Arquivo/Diario de Pernambuco",
      licenca: licencaSemRegistro,
      acervo: "Diario de Pernambuco",
    },
  },
  movimento: {
    titulo: "Movimento Salve o Casarão da Várzea",
    galeria: [
      pendente(
        "ilustração de esquerda da galeria do Movimento Salve o Casarão da Várzea (só Tablet e Desktop) na página do Casarão da Várzea (quadriculado no Figma: 110 × 315 no Desktop), Design",
      ),
      {
        arquivo: fotoCasaraoMovimento,
        alt: "Grupo de pessoas reunidas diante do casarão.",
        credito: "Movimento Salve o Casarão da Várzea (divulgação)",
        licenca: licencaSemRegistro,
        acervo: "Movimento Salve o Casarão da Várzea",
      },
      pendente(
        "ilustração de direita da galeria do Movimento Salve o Casarão da Várzea na página do Casarão da Várzea (quadriculado no Figma: 110 × 315 no Desktop), Design",
      ),
    ],
    texto:
      "Foi neste mesmo ano que surgiu o Movimento Salve o Casarão da Várzea, que reúne moradores e agentes culturais em defesa da preservação do patrimônio.\n\nO movimento busca a restauração do imóvel, o transformando em um espaço público e comunitário ao criar espaços culturais e educativos.\n\nEles chegaram a entrar em contato com a Diretoria de Preservação do Patrimônio Cultural (DPPC) e a Secretaria de Defesa Civil (SEDEC), com dúvidas sobre vistoria e laudo técnico da estrutura do imóvel, mas nunca tiveram respostas concretas.",
    imagem: pendente(
      'ilustração de ao lado de "Foi neste mesmo ano que surgiu o Movimento…" na página do Casarão da Várzea (quadriculado no Figma: 457 × 416 no Desktop); o Design pediu: placa com o nome do movimento, em tom de protesto, Design',
    ),
  },
  marcas: {
    titulo: "As marcas da deterioração",
    texto:
      "Há décadas, o local enfrenta as marcas da deterioração que foram agravadas pelo incêndio e pela ausência de intervenções para conservação.\n\nEntre os principais problemas detectados no casarão estão a degradação das portas, janelas, vigas e telhado; o acúmulo de lixo; a crescente vegetação; a falta de manutenção; e o problema de segurança estrutural do espaço.\n\nO movimento procura reverter essa situação de negligência com o imóvel, considerando até mesmo o risco à saúde pública por se tornar foco do Aedes Aegypti.",
    imagem: {
      arquivo: fotoCasaraoMarcas,
      alt: "O casarão com andaimes e tapumes vermelhos, entre árvores.",
      credito: "Antonio W. Fernandes da Silva",
      licenca: licencaSemRegistro,
      acervo: "Antonio W. Fernandes da Silva",
    },
  },
  decisao: {
    titulo: "Uma decisão judicial sem restauração",
    texto:
      "Em 2020, a Justiça determinou, através de uma ação apresentada pelo Ministério Público de Pernambuco (MPPE), que a Prefeitura realizasse a restauração do casarão, o que novamente não aconteceu.",
    proposta:
      "O Movimento Salve o Casarão da Várzea chegou a planejar uma proposta de recuperação com estúdios de rádios comunitárias, salas de estudo, museus e espaços culturais, mas suas ideias não foram para frente.\n\nEsse longo processo de deterioração do patrimônio e negligência governamental fomentou, ao longo dos anos, a luta pela sua preservação.",
    imagem: pendente(
      'ilustração de "Uma decisão judicial sem restauração" na página do Casarão da Várzea (quadriculado no Figma: 450 × 138 no Desktop), Design',
    ),
  },
  revitalizacao: {
    titulo: "Possível revitalização",
    mercado: {
      titulo: "Um Mercado Público Cultural para a Várzea",
      texto:
        "Alguns anos mais tarde, em 2024, o movimento apresentou outra proposta para ocupar o espaço: um Mercado Público Cultural.\n\nA criação deste projeto defendia o comércio popular, exposições, cursos, apresentações artísticas e horta comunitária. A ideia era articular cultura, economia, educação e sociabilidade, se tornando a discussão mais importante e atual para o futuro do casarão.\n\nA proposta começou a ser articulada entre a Prefeitura e os responsáveis pelo movimento, chegando a ser um debate na Câmara Municipal do Recife.\n\nAlém disso, o projeto promove a transformação da edificação em um antro de integração cultural, social e comercial. Em decorrência disso, em julho de 2025, a Prefeitura anunciou o isolamento da área com tapumes para realizar ações de zeladoria.",
      imagens: [
        pendente(
          'ilustração de cima de "Um Mercado Público Cultural para a Várzea" na página do Casarão da Várzea (quadriculado no Figma: 346 × 282 no Desktop), Design',
        ),
        {
          arquivo: fotoCasaraoMercado,
          alt: "O casarão ao fundo de uma praça, com barracas de comércio à frente.",
          credito: "Jailton Jr./JC Imagem",
          licenca: licencaSemRegistro,
          acervo: "JC Imagem",
        },
      ],
    },
    estudos: {
      titulo: "Estudos e projetos para o restauro",
      texto:
        "Desde lá, a atualização mais recente é que uma empresa de engenharia foi contratada para fazer estudos e projetos urbanísticos para restauro e revitalização do prédio.\n\nApesar de demonstrar um avanço no desenvolvimento do projeto, isso não significa a contratação da empresa que executará a restauração.\n\nPara além da estrutura, o casarão precisa ser compreendido dentro do contexto cultural do bairro como um todo. O imóvel está localizado próximo à Praça da Várzea, um espaço que conecta o patrimônio com toda a dinâmica cultural e social do bairro.",
      imagem: pendente(
        'ilustração de "Estudos e projetos para o restauro" na página do Casarão da Várzea (quadriculado no Figma: 346 × 338 no Desktop); o Design pediu: planejamento e estudos, Design',
      ),
    },
  },
  futuro: {
    titulo: ["O que esperar do futuro", "do Casarão?"],
    subtitulo: "O que esperar do futuro do Casarão?",
    texto:
      "Por mais que o projeto esteja seguindo, a preocupação da população com o cumprimento da revitalização é justificável.\n\nEm tempos anteriores, a Prefeitura teve diversas oportunidades para valorizar e resgatar este patrimônio tão importante para a história e memória do bairro da Várzea.\n\nNão só o casarão, mas outras edificações necessárias para manter Recife como um organismo vivo, como o Teatro Valdemar de Oliveira, sofrem com esse longo processo de deterioração.\n\nO esperado para esses espaços é que se criem, cada vez mais, políticas públicas para restaurá-los e preservá-los.\n\nO Casarão da Várzea representa uma disputa entre abandono, preservação patrimonial e direito à memória.\n\nEle está inserido em um ambiente marcado por manifestações culturais, comércios populares e iniciativas comunitárias, que aguardam por respostas do que vai ser feito com o espaço no futuro.\n\nProteger e preservar o casarão significa valorizar a identidade e a memória de um território que, anos atrás, já fez parte da memória coletiva e do ecossistema vivo que era o Recife.",
    imagens: [
      {
        arquivo: fotoCasaraoFuturo,
        alt: "Fachada do casarão vista de baixo, com vegetação à frente.",
        credito: "Hélia Scheppa/JC Imagem",
        licenca: licencaSemRegistro,
        acervo: "JC Imagem",
      },
      pendente(
        'ilustração de baixo de "O que esperar do futuro do Casarão?" na página do Casarão da Várzea (quadriculado no Figma: 346 × 369 no Desktop); o Design pediu: porta-retrato com a foto do casarão, Design',
      ),
    ],
  },
};
