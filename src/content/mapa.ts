import type { ConteudoCabecalhoHistoria } from "../types/historias";
import type { Provisorio } from "../types/content";
import type { HistoriaNoMapa, TextosMapa } from "../types/mapa";
import { provisorio } from "./pendente";

/*
 * Rótulos do mapa. Os números vêm de src/dados/mapa-dados.json; as fontes de
 * cada camada estão em docs/fontes.md (ibge-censo-*, pcr-defesa-civil-*,
 * pcr-licenciamento, pcr-bairros-2023, pcr-logradouros-2023).
 */

/** A trilha segue a das histórias e parte do capítulo 3, onde fica o botão que abre o mapa. */
export const cabecalhoMapa: ConteudoCabecalhoHistoria = {
  rotuloRetornar: "Voltar para o capítulo 3 da página principal",
  caminho: "Vestígios / 03 O que está por trás das ruínas ",
  atual: "/ Mapa dos Dados",
  titulo: "Mapa dos Dados",
};

const plural = (n: number, um: string, varios: string) =>
  `${String(n)} ${n === 1 ? um : varios}`;

export const textosMapa: Provisorio<TextosMapa> = provisorio(
  {
    titulo: "Mapa do Recife por bairro",
    introducao:
      "Domicílios vagos e variação da população nos 94 bairros do Recife, pelos Censos de 2010 e 2022 do IBGE. No Centro, as vistorias de risco da Defesa Civil (2020 a 2024) e as licenças de obra da Prefeitura (2015 a 2026).",
    rotuloMapa:
      "Mapa do Recife por bairro, com as vistorias e as licenças do Centro",
    dicaGestos:
      "Arraste com o mouse ou com dois dedos para mover o mapa; para aproximar, use os botões, dois dedos ou Ctrl + rolagem (⌘ no Mac).",
    regraCodificacao:
      "Taxas aparecem como cor do bairro; o número de vistorias numa rua, como a área do círculo. É uma contagem bruta: ruas mais longas tendem a somar mais vistorias.",
    recorte:
      "Vistorias (2020 a 2024) e licenças (2015 a 2026) só cobrem quatro bairros: Recife, Santo Antônio, São José e Boa Vista.",
    periodo: (de, ate) => `${de} a ${ate}`,
    faixa: (de, ate) => `${de} a ${ate}`,
    metodologia: (vistorias, licencas) =>
      `Os dados do Censo descrevem o conjunto dos domicílios e moradores de cada bairro, não cada prédio: uma rua com muitas vistorias num bairro com muitos domicílios vagos não prova que os prédios vagos são os que estão em risco. As camadas juntam momentos diferentes: o Censo de 31/07/2022 (comparado ao de 2010), as vistorias encontradas de ${vistorias} nos arquivos de 2020 a 2024 e as licenças de ${licencas}.`,
    fontes:
      "Fontes: IBGE, Censos Demográficos 2010 e 2022; Prefeitura do Recife, Registro de atendimentos da Defesa Civil (2020 a 2024), Licenciamento Urbanístico, bases de bairros e logradouros de 2023 e base de recursos hídricos. Tratamento dos dados: equipe Vestígios.",
    situacoes: {
      vistoria: "Vistorias de risco por rua, 2020–2024",
      emObra: "Alvará de obra",
      reformado: "Habite-se ou aceite-se",
      historia: "Prédio das histórias",
    },
    indicadores: {
      vagos: {
        nome: "Domicílios vagos",
        unidade: "% dos domicílios particulares",
        descricao:
          "Domicílios particulares vagos na data do Censo, sobre o total de domicílios particulares do bairro.",
        referencia: "Censo 2022, IBGE (31/07/2022)",
        classificacao: "Classes por quebras naturais",
        ranking: "Maior proporção de domicílios vagos, 2022",
      },
      variacao: {
        nome: "Variação da população",
        unidade: "% de 2010 a 2022",
        descricao:
          "Diferença entre os moradores contados nos Censos de 2010 e de 2022. Os setores de 2010 foram somados nos limites de bairro de 2023.",
        referencia: "Censos 2010 e 2022, IBGE",
        classificacao: "Classes com quebras em −10%, 0 e +10%",
        ranking: "Maior variação percentual da população, 2010 a 2022",
      },
    },
    rotuloIndicadores: "Indicador",
    camadas: {
      rotulo: "Camadas do Centro",
      vistorias: "Vistorias",
      rotuloVistorias: "Vistorias de risco da Defesa Civil",
      licencas: "Licenças",
      rotuloLicencas: "Licenças de obra da Prefeitura",
    },
    verCentro: "Ver o Centro",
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
    legendaPontos: "Marcadores",
    verRanking: "Os cinco bairros de maior valor",
    verFontes: "Fontes e metodologia",
    verLegenda: "Legenda",
    legendaCirculos: "Área do círculo proporcional ao número de vistorias",
    bairrosNaClasse: "bairros",
    semDado: "Sem dado",
    fechar: (nome) => `Fechar ${nome}`,
    comPosicao: (indicador, posicao) => `${indicador} · ${posicao}`,
    valorComUnidade: (valor, unidade) => `${valor} ${unidade}`,
    posicao: (posicao, total) =>
      `${String(posicao)}º de ${String(total)} bairros`,
    bairro: {
      domicilios: (vagos, total) =>
        `${vagos} vagos de ${total} domicílios particulares em 2022`,
      populacao: (de, ate, diferenca) =>
        `${de} moradores em 2010 e ${ate} em 2022 (${diferenca} pessoas)`,
    },
    vistoria: {
      titulo: (total) =>
        `${plural(total, "vistoria", "vistorias")} nesta rua, 2020–2024`,
      graus: "Por ocorrência",
      r3: "Danos ou risco, grau R3",
      r4: "Danos ou risco, grau R4",
      desabamento: "Desabamento, qualquer grau",
      escala: "A fonte não define a escala de graus R1 a R4.",
      datas: (de, ate) => `Encontradas de ${de} a ${ate}`,
      aviso:
        "A vistoria só acontece quando alguém chama a Defesa Civil. A fonte não traz o número do imóvel: cada vistoria conta uma vez, e várias podem ser do mesmo prédio.",
      localizacao: "Localização: meio da rua, não o prédio.",
    },
    licenca: {
      lotes: (lotes) =>
        `${plural(lotes, "imóvel licenciado", "imóveis licenciados")} nesta rua`,
      titulo: "Processos de licenciamento",
      processo: (tipo, data, quantidade) =>
        quantidade > 1
          ? `${tipo} · ${data} · ${String(quantidade)} imóveis`
          : `${tipo} · ${data}`,
      aviso:
        "Alvará é uma autorização e não prova que a obra aconteceu. O habite-se também vale para construção nova. Só entram processos digitais.",
      localizacao: "Localização: meio da rua, não os imóveis.",
    },
    processos: {
      alvaraInicial: "Alvará de construção",
      renovacaoAlvara: "Renovação de alvará",
      alvaraReforma: "Alvará de construção ou reforma",
      alteracaoObra: "Alteração durante a obra",
      habiteSeSubunidade: "Habite-se de subunidade",
      habiteSePrincipal: "Habite-se da unidade principal",
      aceiteSe: "Aceite-se",
    },
    historia: {
      lerHistoria: "Ler a história",
      localizacao: (logradouro) => `Localização aproximada: ${logradouro}`,
    },
    rotuloPonto: {
      vistoria: (rua, total) =>
        `${rua}: ${plural(total, "vistoria", "vistorias")} de risco, 2020–2024`,
      licenca: (rua, situacao, lotes) =>
        `${rua}: ${situacao}, ${plural(lotes, "imóvel", "imóveis")}`,
      historia: (nome) => nome,
    },
  },
  "textos do mapa escritos pela equipe de Computação a partir das fontes; o Jornalismo revisa e confirma cada um",
);

/** Bairros que as vistorias e as licenças cobrem. */
export const bairrosCentro: readonly string[] = [
  "Recife",
  "Santo Antônio",
  "São José",
  "Boa Vista",
];

/**
 * Teatro e Casarão: o logradouro vem do texto da história, e o ponto é o meio
 * desse logradouro na base de trechos de logradouro da Prefeitura (2023).
 * Igreja do Ribamar: a coordenada registrada em docs/fontes.md.
 */
export const historiasNoMapa: readonly HistoriaNoMapa[] = [
  {
    id: "teatro-valdemar-de-oliveira",
    nome: "Teatro Valdemar de Oliveira",
    rota: "/historias/teatro-valdemar-de-oliveira",
    localizacao: {
      logradouro: "Praça Oswaldo Cruz",
      latitude: -8.05533,
      longitude: -34.89156,
    },
    fonteIds: ["pcr-logradouros-2023"],
  },
  {
    id: "casarao-da-varzea",
    nome: "Casarão da Várzea",
    rota: "/historias/casarao-da-varzea",
    localizacao: {
      logradouro: "Rua Azeredo Coutinho",
      latitude: -8.04961,
      longitude: -34.96012,
    },
    fonteIds: ["pcr-logradouros-2023"],
  },
  {
    id: "igreja-sao-jose-do-ribamar",
    nome: "Igreja São José do Ribamar",
    rota: "/historias/igreja-sao-jose-do-ribamar",
    localizacao: {
      logradouro:
        "esquina da Rua São José do Ribamar com a Rua Coração de Maria, São José",
      latitude: -8.0706944,
      longitude: -34.8791944,
    },
    fonteIds: ["coordenada-ribamar-2026", "pcr-logradouros-2023"],
  },
];
