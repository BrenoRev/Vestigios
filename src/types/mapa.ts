import type { OuPendente } from "./content";

/** O que cada marcador do mapa representa; a cor e a forma vêm só de `COR_SITUACAO`. */
export type SituacaoPonto = "vistoria" | "emObra" | "reformado" | "historia";

export type NomeEnquadramento = "recife" | "centro";

/** Transformação do viewBox: ponto na tela = ponto × escala + (x, y). */
export interface Enquadramento {
  escala: number;
  x: number;
  y: number;
}

export interface BairroBase {
  nome: string;
  d: string;
  /** Centroide do maior anel do bairro. */
  centro: { x: number; y: number };
  /** [x mínimo, y mínimo, x máximo, y máximo]. */
  caixa: readonly number[];
}

export interface PontoProjetado {
  x: number;
  y: number;
}

/** Saída de scripts/gerar-mapa-base.mjs, em unidades do viewBox. */
export interface BaseMapa {
  lado: number;
  bairros: readonly BairroBase[];
  /** Corpos d'água de 2 ha ou mais, inclusive o mar. */
  agua: readonly string[];
  enquadramentos: Readonly<Record<NomeEnquadramento, Enquadramento>>;
  /** Mercator usado na projeção: x = tx + k·λ, y = ty − k·ln(tan(π/4 + φ/2)). */
  projecao: { k: number; tx: number; ty: number };
}

/** Censo 2022 e 2010 do bairro; null quando o IBGE não publica o valor (nunca imputado). */
export interface IndicadoresBairro {
  domParticulares: number | null;
  domVagos: number | null;
  /** Domicílios vagos sobre domicílios particulares, em %. */
  vagos: number | null;
  pop2010: number | null;
  pop2022: number | null;
  /** Variação da população de 2010 a 2022, em %. */
  variacao: number | null;
}

export type IdIndicador = "vagos" | "variacao";

/**
 * Vistorias de risco da Defesa Civil agregadas por rua dentro do bairro: a
 * fonte anonimiza o número do imóvel, então o ponto é o meio da rua.
 */
export interface RuaVistoriada extends PontoProjetado {
  id: string;
  rua: string;
  bairro: string;
  total: number;
  r3: number;
  r4: number;
  desabamentos: number;
  /** AAAA-MM-DD, como sai do script (o JSON não carrega o tipo DataISO). */
  primeira: string;
  ultima: string;
}

/** Processos de licenciamento de um lote, sem o número do endereço. */
/** Lotes licenciados de uma rua com a mesma situação, no meio da rua: o lote não é publicado. */
export interface RuaLicenciada extends PontoProjetado {
  id: string;
  rua: string;
  bairro: string;
  /** Situação do processo mais recente de cada lote: alvará (em obra) ou habite-se e aceite-se (reformado). */
  situacao: string;
  lotes: number;
  /** Do mais antigo ao mais recente; `tipo` é a chave de `TextosMapa.processos`. */
  processos: readonly { tipo: string; data: string }[];
}

/** Saída de scripts/gerar-dados-mapa.mjs. */
export interface DadosMapa {
  bairros: Readonly<Record<string, IndicadoresBairro>>;
  /** Limites superiores das classes de cada indicador, em ordem crescente. */
  quebras: Readonly<Record<IdIndicador, readonly number[]>>;
  vistorias: readonly RuaVistoriada[];
  licencas: readonly RuaLicenciada[];
  periodos: Readonly<
    Record<"vistorias" | "licencas", { de: string; ate: string }>
  >;
}

/** Prédio de uma das histórias: o marcador leva à página dela. */
export interface HistoriaNoMapa {
  id: string;
  nome: string;
  rota: string;
  /** Ponto do prédio: o meio do logradouro citado na história ou uma coordenada com fonte. */
  localizacao: OuPendente<{
    logradouro: string;
    latitude: number;
    longitude: number;
  }>;
  fonteIds: readonly string[];
}

interface TextoIndicador {
  nome: string;
  unidade: string;
  descricao: string;
  referencia: string;
  /** Como as classes do coroplético foram feitas. */
  classificacao: string;
  ranking: string;
}

/** Rótulos de interface do mapa. */
export interface TextosMapa {
  /** Título da seção para leitor de tela. */
  titulo: string;
  introducao: string;
  rotuloMapa: string;
  dicaGestos: string;
  regraCodificacao: string;
  recorte: string;
  periodo: (de: string, ate: string) => string;
  /** Faixa de valores de uma classe da legenda. */
  faixa: (de: string, ate: string) => string;
  /** Recebe os períodos das vistorias e das licenças, já formatados. */
  metodologia: (vistorias: string, licencas: string) => string;
  fontes: string;
  situacoes: Readonly<Record<SituacaoPonto, string>>;
  indicadores: Readonly<Record<IdIndicador, TextoIndicador>>;
  rotuloIndicadores: string;
  camadas: {
    rotulo: string;
    vistorias: string;
    rotuloVistorias: string;
    licencas: string;
    rotuloLicencas: string;
  };
  verCentro: string;
  zoom: { aproximar: string; afastar: string; inicio: string };
  /** Avisos sobre o mapa quando o gesto rola a página em vez de mexer no mapa. */
  dicas: { rolagem: string; rolagemMac: string; doisDedos: string };
  legendaPontos: string;
  /** Botão que abre o ranking abaixo do Desktop. */
  verRanking: string;
  /** Botões que abrem, no Mobile, as fontes acima do mapa e a legenda. */
  verFontes: string;
  verLegenda: string;
  legendaCirculos: string;
  bairrosNaClasse: string;
  semDado: string;
  /** Rótulo do botão que fecha o cartão. */
  fechar: (nome: string) => string;
  /** Nome do indicador seguido da posição do bairro. */
  comPosicao: (indicador: string, posicao: string) => string;
  valorComUnidade: (valor: string, unidade: string) => string;
  posicao: (posicao: number, total: number) => string;
  bairro: {
    domicilios: (vagos: string, total: string) => string;
    populacao: (de: string, ate: string, diferenca: string) => string;
  };
  vistoria: {
    titulo: (total: number) => string;
    graus: string;
    r3: string;
    r4: string;
    desabamento: string;
    escala: string;
    datas: (de: string, ate: string) => string;
    aviso: string;
    localizacao: string;
  };
  licenca: {
    lotes: (lotes: number) => string;
    titulo: string;
    processo: (tipo: string, data: string, quantidade: number) => string;
    aviso: string;
    localizacao: string;
  };
  processos: Readonly<Record<string, string>>;
  historia: {
    lerHistoria: string;
    localizacao: (logradouro: string) => string;
  };
  rotuloPonto: {
    vistoria: (rua: string, total: number) => string;
    licenca: (rua: string, situacao: string, lotes: number) => string;
    historia: (nome: string) => string;
  };
}
