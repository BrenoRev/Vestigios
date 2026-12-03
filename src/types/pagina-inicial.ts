import type { Imagem, OuPendente, Pendente, Texto, TextoRico } from "./content";

export interface ItemIndice {
  numero: string;
  titulo: string;
  /** Id da seção de destino. */
  alvo: string;
}

export interface ConteudoIndice {
  rotulo: string;
  itens: readonly ItemIndice[];
  rotuloAbrir: string;
  /** Nome acessível do botão do menu guia: repete o "N/total" visível, para quem usa leitor de tela ou comando de voz. */
  rotuloGuia: (capitulo: number, total: number) => string;
  rotuloFechar: string;
}

export interface ConteudoHero {
  fundo: OuPendente<Imagem>;
  /** Uma entrada por linha. */
  titulo: readonly string[];
  subtitulo: string;
  /** Seta do canto do Hero, que pula para o capítulo 4. */
  seta: { rotulo: string; alvo: string };
}

export interface ConteudoCapitulo1 {
  alvo: string;
  rotulo: string;
  /** Uma entrada por linha. */
  titulo: readonly string[];
  /** Parágrafos separados por linha em branco. */
  texto: TextoRico;
  ilustracao: Imagem;
  lerMais: string;
  lerMenos: string;
}

export interface BlocoMateria {
  subtitulo?: Texto;
  paragrafos: readonly Texto[];
}

export interface ConteudoMateria {
  alvo: string;
  rotulo: string;
  titulo: Texto;
  blocos: readonly BlocoMateria[];
  citacao?: { texto: Texto; autor: Texto };
}

export type Estrofes = readonly (readonly string[])[];

export interface ConteudoQuebra {
  estrofes: Estrofes;
  papel: Imagem;
  /** O Mobile usa o mesmo papel girado 90°, exportado já na vertical. */
  papelVertical: Imagem;
  poste: Imagem;
}

export interface ConteudoPorTrasDasRuinas {
  alvo: string;
  rotulo: string;
  titulo: string;
  texto: string;
  botao: string;
  rotaBotao: string;
  ilustracao: Imagem;
  panorama: Panorama;
}

export interface Historia {
  /** Quebras de linha com "\n". */
  titulo: string;
  rota: string;
}

/** Cartão do "Leia também": título, uma linha de abertura e o botão. */
export interface HistoriaLeiaTambem {
  titulo: string;
  teaser: Texto;
  rota: string;
}

export interface ConteudoLeiaTambem {
  alvo: string;
  rotulo: string;
  titulo: string;
  botao: string;
  historias: readonly HistoriaLeiaTambem[];
  rachaduras: { mobile: Imagem; tablet: Imagem; desktop: Imagem };
}

export interface Instrumento {
  numero: string;
  /** Quebras de linha com "\n". */
  titulo: string;
  nota?: string;
}

/** Uma imagem por breakpoint, quando o desenho muda de recorte ou de tamanho. */
export interface ImagemPorTela {
  mobile: Imagem;
  tablet: Imagem;
  desktop: Imagem;
}

export interface ConteudoQuemPodeMudar {
  alvo: string;
  rotulo: string;
  titulo: string;
  introducao: string;
  papel: ImagemPorTela;
  ilustracaoAbertura: ImagemPorTela;
  responsabilidade: { titulo: string; texto: Texto };
  instrumentos: {
    titulo: string;
    texto: string;
    itens: readonly Instrumento[];
    ilustracao: ImagemPorTela;
  };
  numeros: {
    titulo: string;
    texto: Texto;
    fala: Texto;
    ilustracaoFala: ImagemPorTela;
    estimativa: Texto;
    ilustracaoEstimativa: ImagemPorTela;
  };
}

export interface BlocoFuturo {
  titulo: Texto;
  texto: Texto;
  imagem: Imagem;
}

export interface ConteudoFuturo {
  alvo: string;
  rotulo: string;
  titulo: string;
  preservar: BlocoFuturo & { introducao: Texto; vaso: Imagem };
  ocupacao: BlocoFuturo;
  moradia: BlocoFuturo;
  semExpulsar: BlocoFuturo;
  recife: BlocoFuturo & { poste: Imagem };
  /** Fecho do capítulo, que retoma o Valdemar com a fala de Jorge. */
  fecho: { texto: Texto; autor: Texto };
}

/** Bloco de agradecimentos no fim da página inicial, antes do rodapé. */
export interface ConteudoAgradecimentos {
  alvo: string;
  titulo: Texto;
  /** Parágrafos separados por linha em branco. */
  texto: Texto;
}

export interface Cabecalho {
  titulo: Texto;
  paragrafos: readonly Texto[];
}

export interface Conceito {
  titulo: Texto;
  texto: Texto;
}

export interface Estatistica {
  numero: string;
  unidade?: string;
  legenda: Texto;
}

export interface Etapa {
  titulo: string;
  paragrafos: readonly Texto[];
}

export interface Instituicao {
  esfera: string;
  nome: string;
  logo: Pendente;
}

export interface Panorama {
  titulo: string;
  protegidos: {
    titulo: string;
    estatisticas: readonly Estatistica[];
    fonte: string;
  };
  foraDaConta: {
    titulo: string;
    estatisticas: readonly Estatistica[];
    apuracao: string;
  };
  custo: {
    titulo: string;
    foto: Imagem;
    texto: Texto;
    apuracao: string;
  };
}

/** Mudança do tombamento: o título é opcional quando o texto já abre com ela. */
export interface EfeitoTombamento {
  titulo?: Texto;
  texto: Texto;
  icone: string;
}

export interface ConteudoGuia {
  alvo: string;
  rotulo: string;
  titulo: string;
  introducao: string;
  /** Nome acessível do botão que abre ou fecha cada capítulo do guia. */
  expandir: string;
  recolher: string;
  tombamento: {
    cabecalho: Cabecalho;
    mudancas: {
      titulo: Texto;
      efeitos: readonly EfeitoTombamento[];
    };
    funcionamento: {
      titulo: Texto;
      introducao: Texto;
      etapas: readonly Etapa[];
      ilustracao: Imagem;
    };
    destaque: Conceito;
  };
  protecao: {
    cabecalho: Cabecalho;
    instituicoes: readonly Instituicao[];
    iep: Texto;
    obrigacao: Texto;
    imagem: Pendente;
    impasse: Texto;
  };
}

export interface CursoRodape {
  curso: string;
  pessoas: readonly string[];
}

export interface ConteudoRodape {
  alvo: string;
  logoUfpe: Imagem;
  logoVestigios: Imagem;
  apresentacao: string;
  textura: Imagem;
  docente: { titulo: string; pessoas: readonly string[] };
  discente: { titulo: string; cursos: readonly CursoRodape[] };
  contribuicao: {
    titulo: string;
    descricao: string;
    botao: string;
    /** Endereços listados no diálogo que o botão abre. */
    emails: readonly string[];
    rotuloFechar: string;
  };
}
