import type { DataISO } from "./content";

/**
 * Contrato dos dados do mapa, o mesmo para o mock e para os dados reais: a
 * troca não mexe na interface.
 */
export type SituacaoPredio = "abandonado" | "reversao" | "a_confirmar";

export interface Coordenada {
  latitude: number;
  longitude: number;
  /** true enquanto o ponto for o centro da rua ou da praça, não o lote. */
  coordenadaAproximada: boolean;
  /** De onde veio o ponto (geocodificação, levantamento, cadastro). */
  origem: string;
}

/**
 * IEP: Imóvel Especial de Preservação, a proteção municipal (Lei 16.284/1997
 * e decretos), listada no dataset de IEPs da Prefeitura.
 */
export type OrgaoPreservacao = "IPHAN" | "Fundarpe" | "Prefeitura (IEP)";

export type Tombamento =
  { tombado: false } | { tombado: true; orgao: OrgaoPreservacao };

/** Nunca o nome do proprietário: nomeá-lo exige fonte do vínculo, data e tentativa de direito de resposta registradas. */
export type TipoProprietario = "publico" | "privado";

/** Planilha de notificações do PEUC (ICPS, Prefeitura do Recife). */
export interface NotificacaoPeuc {
  obrigacao: "utilizar" | "edificar";
  dataNotificacao: DataISO;
}

export interface Predio {
  id: string;
  nome: string;
  coordenada: Coordenada;
  situacao: SituacaoPredio;
  bairro: string;
  anoConstrucao: number;
  usoOriginal: string;
  usoAtual: string;
  /** null quando o prédio está em uso. */
  anosSemUso: number | null;
  tombamento: Tombamento;
  tipoProprietario: TipoProprietario;
  /** null quando o imóvel não consta da planilha do PEUC. */
  notificacaoPeuc: NotificacaoPeuc | null;
  /** O que o prédio era: parágrafo curto. */
  memoria: string;
  /** Ano a que os atributos se referem, para dado antigo não passar por atual. */
  anoReferencia: number;
  /** Ids registrados em docs/fontes.md que sustentam os atributos. */
  fonteIds: readonly string[];
}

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

/** Saída de scripts/gerar-mapa-prototipo.mjs, em unidades do viewBox. */
export interface BaseMapa {
  lado: number;
  bairros: readonly BairroBase[];
  /** Corpos d'água de 2 ha ou mais, inclusive o mar. */
  agua: readonly string[];
  pontos: Readonly<Record<string, { x: number; y: number }>>;
  enquadramentos: Readonly<Record<NomeEnquadramento, Enquadramento>>;
}

/**
 * Contagem vira símbolo proporcional e taxa vira coroplético: pintar uma
 * contagem por área faria bairros grandes parecerem piores (Monmonier).
 */
export type TipoIndicador = "contagem" | "taxa";

export type IdIndicador = "semUso" | "taxaSemUso" | "protegidos";

export interface IndicadorBairros {
  id: IdIndicador;
  tipo: TipoIndicador;
  /** Um valor por ano de `anos`, na mesma ordem. */
  valores: Readonly<Record<string, readonly number[]>>;
}

export interface SerieIndicadores {
  anos: readonly number[];
  indicadores: readonly IndicadorBairros[];
}

/** Rótulos de interface do mapa; o conteúdo dos prédios vem em `Predio`. */
export interface TextosMapa {
  aviso: string;
  introducao: string;
  rotuloMapa: string;
  situacoes: Readonly<Record<SituacaoPredio, string>>;
  coordenadaAproximada: string;
  campos: {
    situacao: string;
    bairro: string;
    anoConstrucao: string;
    usoOriginal: string;
    usoAtual: string;
    anosSemUso: string;
    tombamento: string;
    proprietario: string;
    peuc: string;
    memoria: string;
  };
  valores: {
    emUso: string;
    naoTombado: string;
    tombadoPor: string;
    proprietario: Readonly<Record<TipoProprietario, string>>;
    semPeuc: string;
    peuc: Readonly<Record<NotificacaoPeuc["obrigacao"], string>>;
    anoReferencia: string;
  };
  listaPredios: { legenda: string; verNoMapa: string };
  indicadores: Readonly<
    Record<IdIndicador, { nome: string; unidade: string; descricao: string }>
  >;
  rotuloIndicadores: string;
  regraCodificacao: string;
  rotuloAno: string;
  tocar: string;
  pausar: string;
  zoom: { aproximar: string; afastar: string; inicio: string };
  /** Avisos sobre o mapa quando o gesto rola a página em vez de mexer no mapa. */
  dicas: { rolagem: string; rolagemMac: string; doisDedos: string };
  dicaGestos: string;
  /** PEUC e IEP por extenso, antes da primeira ficha. */
  siglas: string;
  mostrarPredios: string;
  /** Nome do botão para leitores de tela: o visível é curto, e o estado vem do aria-pressed. */
  rotuloMostrarPredios: string;
  legendaPredios: string;
  legendaClasses: string;
  legendaCirculos: string;
  bairrosNaClasse: string;
  /** Rótulo do botão que fecha o cartão do prédio ou do bairro. */
  fechar: (nome: string) => string;
  posicao: string;
  de: string;
  medianaRecife: string;
  serieTitulo: string;
  ranking: string;
  listaBairros: {
    legenda: string;
    ordem: string;
    mostrarTodos: string;
    mostrarMenos: string;
  };
}
