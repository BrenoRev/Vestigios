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
  /** Nome do "Menu Guia": repete o "N/total" que aparece no botão, para quem usa leitor de tela ou comando de voz. */
  rotuloGuia: (capitulo: number, total: number) => string;
  rotuloFechar: string;
}

export interface ConteudoHero {
  fundo: OuPendente<Imagem>;
  /** Uma entrada por linha, como as quebras do frame. */
  titulo: readonly string[];
  subtitulo: string;
  /** Seta do canto do Hero: leva ao capítulo 4 (comentários do Design no Figma). */
  seta: { rotulo: string; alvo: string };
}

export interface ConteudoCapitulo1 {
  alvo: string;
  rotulo: string;
  /** Uma entrada por linha, como as quebras do frame. */
  titulo: readonly string[];
  /** Parágrafos separados por linha em branco, como no frame. */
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
  /** Destino do botão: o mapa, como o Design pede no comentário "Levar para o mapa". */
  rotaBotao: string;
  papel: Imagem;
  ilustracao: Imagem;
}

export interface Historia {
  /** Quebras de linha do frame com "\n". */
  titulo: string;
  /** Rota da página da história (ADR-023). */
  rota: string;
}

export interface ConteudoTresHistorias {
  alvo: string;
  rotulo: string;
  titulo: string;
  texto: string;
  botao: string;
  historias: readonly Historia[];
  rachaduras: { mobile: Imagem; tablet: Imagem; desktop: Imagem };
}

export interface Instrumento {
  numero: string;
  /** Quebras de linha do frame com "\n". */
  titulo: string;
  nota?: string;
}

export interface ConteudoQuemPodeMudar {
  alvo: string;
  rotulo: string;
  titulo: string;
  introducao: string;
  papel: { mobile: Imagem; tablet: Imagem; desktop: Imagem };
  imagemAbertura: Pendente;
  responsabilidade: { titulo: string; texto: Texto };
  instrumentos: {
    titulo: string;
    texto: string;
    itens: readonly Instrumento[];
    imagem: Pendente;
  };
  numeros: {
    titulo: string;
    texto: string;
    moeda: string;
    valor: string;
    fala: Texto;
    imagemFala: Pendente;
    estimativa: Texto;
    imagemEstimativa: Pendente;
  };
}

export interface BlocoFuturo {
  titulo: Texto;
  texto: Texto;
  imagem: Pendente;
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
}

export interface Cabecalho {
  titulo: Texto;
  /** Parágrafos separados por linha em branco, como no frame. */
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

export interface ConteudoGuia {
  alvo: string;
  rotulo: string;
  titulo: string;
  introducao: string;
  /** Nome acessível do botão "Expandir / Recolher" de cada capítulo do guia. */
  expandir: string;
  recolher: string;
  prediosHistoricos: {
    cabecalho: Cabecalho;
    imagem: Pendente;
    conceitos: readonly Conceito[];
  };
  deterioracao: {
    cabecalho: Cabecalho;
    sentidos: readonly (Conceito & { icone: string })[];
  };
  tombamento: {
    cabecalho: Cabecalho;
    mudancas: {
      titulo: Texto;
      efeitos: readonly (Conceito & { icone: string })[];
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
  duracao: {
    cabecalho: Cabecalho;
    estatisticas: readonly Estatistica[];
    /** Texto do componente "Pendência de apuração" do frame. */
    apuracao: string;
  };
  panorama: {
    cabecalho: Cabecalho;
    protegidos: {
      titulo: string;
      estatisticas: readonly Estatistica[];
      observacao: Texto;
    };
    foraDaConta: {
      titulo: string;
      observacao: Texto;
      estatisticas: readonly Estatistica[];
      apuracao: string;
    };
    custo: {
      titulo: string;
      foto: Imagem;
      /** No Desktop as quebras de linha são as do frame; nos outros tamanhos o texto corre. */
      texto: Texto;
      apuracao: string;
    };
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
  /** O Figma mostra um e-mail sob cada nome; até chegarem, o rodapé mostra só os nomes. */
  emails: Pendente;
  contribuicao: { titulo: string; descricao: string; botao: string };
}
