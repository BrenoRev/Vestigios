import type { Imagem, Pendente, TextoRico } from "./content";

export interface ConteudoCabecalhoHistoria {
  /** Nome acessível da seta de retorno, que no frame só tem o ícone. */
  rotuloRetornar: string;
  /** Trecho da trilha em IBM Plex Mono ExtraLight. */
  caminho: string;
  /** Trecho final da trilha, em Regular. */
  atual: string;
  /** No Tablet e no Mobile do Ribamar a trilha inteira é ExtraLight. */
  atualRegularSoNoDesktop?: boolean;
  /** Trilha abreviada do Mobile, quando o frame a encurta (Teatro). */
  caminhoMobile?: string;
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

export interface ConteudoRibamar {
  cabecalho: ConteudoCabecalhoHistoria;
  origem: BlocoHistoria;
  significado: BlocoHistoria;
  irmandade: BlocoHistoria;
  estrutura: {
    titulo: string;
    subtitulo: string;
    introducao: string;
    texto: TextoRico;
    imagem: Pendente;
  };
  fachada: BlocoHistoria;
  rota: {
    titulo: string;
    subtitulo: string;
    /** O Mobile intercala uma imagem depois de cada parte; no Tablet e no Desktop as partes são parágrafos seguidos. */
    partes: readonly [TextoRico, TextoRico, TextoRico];
    imagens: readonly [Pendente, Pendente, Pendente];
  };
  movimento: {
    titulo: string;
    cotidiano: Omit<BlocoHistoria, "imagem"> & {
      /** A segunda só aparece no Tablet e no Desktop. */
      imagens: readonly [Pendente, Pendente];
    };
    deterioracao: BlocoHistoria;
  };
  restauracao: {
    titulo: string;
    investimento: Omit<BlocoHistoria, "imagem">;
    importancia: BlocoHistoria;
  };
  curiosa: {
    titulo: string;
    nome: Omit<BlocoHistoria, "imagem">;
    degraus: BlocoHistoria;
  };
  futuro: { titulo: string; texto: TextoRico; imagem: Pendente };
}

export interface DepoimentoTeatro {
  nome: string;
  papel: string;
  /** Trecho do cartão, que abre o depoimento completo. */
  chamada: string;
  foto: Pendente;
  /** Texto do componente "Pendência de apuração" sob a foto do depoimento. */
  legendaFoto: string;
  /** Na ordem do frame: parágrafos em Public Sans e citações em itálico. */
  blocos: readonly { citacao?: boolean; texto: TextoRico }[];
}

export interface CapituloTeatro {
  titulo: string;
  /** O Tablet e o Mobile trocam o título ou o rótulo do botão em alguns cartões. */
  tituloTabletMobile?: string;
  texto: string;
  botao: string;
  botaoTabletMobile?: string;
  rota: string;
  fundo: { mobile: Imagem; tablet: Imagem; desktop: Imagem };
}

export interface ConteudoTeatro {
  cabecalho: ConteudoCabecalhoHistoria;
  /** Citação do Tablet e do Mobile sob o título (o Desktop a recorta). */
  destaque: string;
  destaqueImagem: Pendente;
  abertura: {
    texto: TextoRico;
    imagem: Pendente;
    faixa: Pendente;
  };
  inauguracao: { texto: TextoRico; imagem: Pendente; legenda: string };
  vozes: {
    titulo: string;
    texto: string;
    papel: Imagem;
    rotuloBotao: string;
    rotuloFechar: string;
    depoimentos: readonly DepoimentoTeatro[];
  };
  trajetoria: {
    titulo: string;
    marcos: readonly { ano: string; rotulo: string }[];
  };
  coxia: {
    titulo: string;
    /** O frame quebra as linhas à mão, em pontos diferentes no Desktop e no Tablet/Mobile. */
    texto: TextoRico;
    textoTabletMobile: TextoRico;
    ilustracao: Imagem;
  };
  capitulos: {
    titulo: string;
    /** Quadrado de 30px do botão "Tema=F + icon", quadriculado no Figma. */
    iconeBotao: Pendente;
    lista: readonly CapituloTeatro[];
  };
}
