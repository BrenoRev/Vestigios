import type { ConteudoCabecalhoHistoria } from "../types/historias";
import type { TextosMapa } from "../types/mapa";

/*
 * Rótulos de interface do mapa. Não são dados, mas também não foram
 * confirmados pelo Jornalismo nem estão no Figma (exceto "Mapa dos Dados", do
 * menu do Figma, e as situações do Marcador de prédio). Os dados do mapa são
 * fictícios e ficam em src/prototipo/ (ADR-021).
 */

/** O Figma não desenha o mapa: a trilha segue a das histórias e parte do capítulo 3, onde fica o botão "Destroço em Dados". */
export const cabecalhoMapa: ConteudoCabecalhoHistoria = {
  rotuloRetornar: "Voltar para o capítulo 3 da página principal",
  caminho: "Vestígios / 03 O que está por trás das ruínas ",
  atual: "/ Mapa dos Dados",
  titulo: "Mapa dos Dados",
};

export const textosMapa: TextosMapa = {
  aviso: "DADOS FICTÍCIOS — PROTÓTIPO",
  introducao:
    "Protótipo de interação. Os bairros e os prédios são reais. Os indicadores, a situação, as datas, os usos e os textos foram inventados para teste.",
  rotuloMapa: "Mapa do Recife com os prédios",
  situacoes: {
    abandonado: "Abandonado",
    reversao: "Reversão",
    a_confirmar: "A confirmar",
  },
  coordenadaAproximada: "Localização aproximada",
  campos: {
    situacao: "Situação",
    bairro: "Bairro",
    anoConstrucao: "Construção",
    usoOriginal: "Uso original",
    usoAtual: "Uso atual",
    anosSemUso: "Anos sem uso",
    tombamento: "Tombamento",
    proprietario: "Proprietário",
    peuc: "PEUC",
    memoria: "O que o prédio era",
  },
  valores: {
    emUso: "Em uso",
    naoTombado: "Não tombado",
    tombadoPor: "Tombado por",
    proprietario: { publico: "Público", privado: "Privado" },
    semPeuc: "Não notificado",
    peuc: {
      utilizar: "Notificado para utilizar em",
      edificar: "Notificado para edificar em",
    },
    anoReferencia: "Dados de",
  },
  listaPredios: {
    legenda: "Os mesmos prédios do mapa, em fichas",
    verNoMapa: "Ver no mapa",
  },
  indicadores: {
    taxaSemUso: {
      nome: "Imóveis sem uso por mil",
      unidade: "por mil imóveis",
      descricao: "Imóveis sem uso a cada mil imóveis do bairro.",
    },
    semUso: {
      nome: "Imóveis sem uso",
      unidade: "imóveis",
      descricao: "Total de imóveis sem uso no bairro.",
    },
    protegidos: {
      nome: "Imóveis protegidos",
      unidade: "imóveis",
      descricao:
        "Imóveis tombados ou classificados como Imóvel Especial de Preservação (IEP) no bairro.",
    },
  },
  rotuloIndicadores: "Indicador",
  regraCodificacao:
    "Taxas aparecem como cor do bairro; totais, como círculos, para bairros grandes não parecerem piores só pelo tamanho.",
  rotuloAno: "Ano",
  tocar: "Reproduzir a série",
  pausar: "Pausar a série",
  zoom: {
    aproximar: "Aproximar",
    afastar: "Afastar",
    inicio: "Ver o Recife inteiro",
  },
  dicas: {
    rolagem: "Use Ctrl + rolagem para aproximar o mapa",
    rolagemMac: "Use ⌘ + rolagem para aproximar o mapa",
    doisDedos: "Use dois dedos para mover o mapa",
  },
  dicaGestos:
    "Arraste com o mouse ou com dois dedos para mover o mapa; para aproximar, use os botões, dois dedos ou Ctrl + rolagem (⌘ no Mac).",
  siglas:
    "Nas fichas, PEUC é Parcelamento, Edificação ou Utilização Compulsórios, e IEP é Imóvel Especial de Preservação.",
  mostrarPredios: "Prédios",
  rotuloMostrarPredios: "Mostrar os prédios no mapa",
  legendaPredios: "Situação dos prédios",
  legendaClasses: "Quartis de todos os anos e bairros",
  legendaCirculos: "Área do círculo proporcional ao total",
  bairrosNaClasse: "bairros",
  fechar: (nome) => `Fechar ${nome}`,
  posicao: "Posição",
  de: "de",
  medianaRecife: "Mediana dos bairros",
  serieTitulo: "Evolução no bairro",
  ranking: "Bairros com os maiores valores",
  listaBairros: {
    legenda: "Os mesmos bairros do mapa, em lista",
    ordem: "Do maior para o menor valor em",
    mostrarTodos: "Mostrar todos os bairros",
    mostrarMenos: "Mostrar menos bairros",
  },
};
