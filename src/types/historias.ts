import type { Pendente, TextoRico } from "./content";

export interface ConteudoCabecalhoHistoria {
  /** Nome acessível da seta de retorno, que no frame só tem o ícone. */
  rotuloRetornar: string;
  /** Trecho da trilha em IBM Plex Mono ExtraLight. */
  caminho: string;
  /** Trecho final da trilha, em Regular. */
  atual: string;
  titulo: string;
  subtitulo: string;
}

export interface BlocoHistoria {
  titulo: string;
  /** Parágrafos separados por linha em branco, como no frame. */
  texto: TextoRico;
  imagem: Pendente;
}

export interface ConteudoCasarao {
  cabecalho: ConteudoCabecalhoHistoria;
  villa: BlocoHistoria;
  magitot: { texto: TextoRico; imagens: readonly [Pendente, Pendente] };
  incendio: BlocoHistoria;
  ilusao: BlocoHistoria;
  movimento: {
    titulo: string;
    /** Esquerda (só Tablet e Desktop), centro e direita. */
    galeria: readonly [Pendente, Pendente, Pendente];
    texto: TextoRico;
    imagem: Pendente;
  };
  marcas: BlocoHistoria;
  decisao: BlocoHistoria & { proposta: TextoRico };
  revitalizacao: {
    titulo: string;
    mercado: Omit<BlocoHistoria, "imagem"> & {
      imagens: readonly [Pendente, Pendente];
    };
    estudos: BlocoHistoria;
  };
  futuro: {
    /** Uma entrada por linha do Tablet e do Desktop; no Mobile o título quebra pela largura. */
    titulo: readonly string[];
    /** Só no Tablet e no Desktop. */
    subtitulo: string;
    texto: TextoRico;
    imagens: readonly [Pendente, Pendente];
  };
}
