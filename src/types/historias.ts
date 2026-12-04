import type { Imagem, OuPendente, Pendente, Texto, TextoRico } from "./content";
import type { Historia } from "./pagina-inicial";

export interface ConteudoCabecalhoHistoria {
  /** Nome acessível da seta de retorno, que só tem o ícone. */
  rotuloRetornar: string;
  /** Trecho da trilha em IBM Plex Mono ExtraLight. */
  caminho: string;
  /** Trecho final da trilha, em Regular. */
  atual: string;
  /** No Tablet e no Mobile do Ribamar a trilha inteira é ExtraLight. */
  atualRegularSoNoDesktop?: boolean;
  /** Trilha abreviada do Mobile (Teatro). */
  caminhoMobile?: string;
  titulo: string;
  /** O mapa não tem subtítulo. */
  subtitulo?: string;
}

export interface BlocoHistoria<TImagem extends Imagem | Pendente = Pendente> {
  titulo: string;
  /** Parágrafos separados por linha em branco. */
  texto: TextoRico;
  imagem: TImagem;
}

export interface ConteudoCasarao {
  cabecalho: ConteudoCabecalhoHistoria;
  villa: BlocoHistoria<Imagem>;
  magitot: { texto: TextoRico; imagens: readonly [Pendente, Pendente] };
  incendio: BlocoHistoria<Imagem>;
  ilusao: BlocoHistoria<Imagem>;
  movimento: {
    titulo: string;
    /** Esquerda (só Tablet e Desktop), centro e direita. */
    galeria: readonly [Pendente, Imagem, Pendente];
    texto: TextoRico;
    imagem: Pendente;
  };
  marcas: BlocoHistoria<Imagem>;
  decisao: BlocoHistoria & { proposta: TextoRico };
  revitalizacao: {
    titulo: string;
    mercado: Omit<BlocoHistoria, "imagem"> & {
      imagens: readonly [Pendente, Imagem];
    };
    estudos: BlocoHistoria;
  };
  futuro: {
    /** Uma entrada por linha do Tablet e do Desktop; no Mobile o título quebra pela largura. */
    titulo: readonly string[];
    /** Só no Tablet e no Desktop. */
    subtitulo: string;
    texto: TextoRico;
    imagens: readonly [Imagem, Pendente];
  };
}

export interface ConteudoRibamar {
  cabecalho: ConteudoCabecalhoHistoria;
  origem: BlocoHistoria<Imagem>;
  significado: BlocoHistoria<Imagem>;
  irmandade: BlocoHistoria<Imagem>;
  estrutura: {
    titulo: string;
    subtitulo: string;
    introducao: string;
    texto: TextoRico;
    imagem: Pendente;
  };
  fachada: BlocoHistoria<Imagem>;
  rota: {
    titulo: string;
    subtitulo: string;
    /** O Mobile intercala uma imagem depois de cada parte; no Tablet e no Desktop as partes são parágrafos seguidos. */
    partes: readonly [TextoRico, TextoRico, TextoRico];
    imagens: readonly [Imagem, Imagem, Imagem];
  };
  movimento: {
    titulo: string;
    cotidiano: Omit<BlocoHistoria, "imagem"> & {
      /** A segunda só aparece no Tablet e no Desktop. */
      imagens: readonly [Imagem, Imagem];
    };
    deterioracao: BlocoHistoria;
  };
  restauracao: {
    titulo: string;
    investimento: Omit<BlocoHistoria, "imagem">;
    importancia: BlocoHistoria<Imagem>;
  };
  curiosa: {
    titulo: string;
    nome: Omit<BlocoHistoria, "imagem">;
    degraus: BlocoHistoria<Imagem>;
  };
  futuro: { titulo: string; texto: TextoRico; imagem: Imagem };
}

export interface DepoimentoTeatro {
  /** Nome curto, que cabe numa linha do cartão. */
  nome: string;
  /** Nome inteiro no depoimento aberto, quando o do cartão é abreviado. */
  nomeCompleto?: string;
  papel: Texto;
  /** Trecho do cartão, que abre o depoimento completo. */
  chamada: string;
  /** Retrato quadrado; sem ele, o cartão e o depoimento fecham o espaço da foto. */
  foto?: Imagem;
  /** Legenda da foto, mostrada em `PendenciaApuracao`; sem ela, a foto vai sem legenda. */
  legendaFoto?: string;
  /** Apresentação, perguntas, respostas e citações em itálico, na ordem de leitura. */
  blocos: readonly {
    citacao?: boolean;
    /** Pergunta da entrevista, em destaque sobre a resposta. */
    pergunta?: boolean;
    texto: TextoRico;
  }[];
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

/** Abertura do capítulo 4 da página principal, que é o Teatro. */
export interface CabecalhoCapituloTeatro {
  /** Id da seção, destino do índice, do Hero e da seta das subpáginas. */
  alvo: string;
  rotulo: string;
  titulo: string;
  subtitulo: string;
  texto: string;
}

export interface ConteudoTeatro {
  capitulo: CabecalhoCapituloTeatro;
  /** Frase de abertura do capítulo, sob o título. */
  destaque: string;
  destaqueImagem: Pendente;
  abertura: {
    texto: TextoRico;
    imagem: Imagem;
    /** Crédito da foto de abertura. */
    legenda: string;
    /** Rachadura abaixo da foto, que passa da coluna até a borda da página. */
    rachadura: Imagem;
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
    /** Linhas quebradas à mão, em pontos diferentes no Desktop e no Tablet/Mobile. */
    texto: TextoRico;
    textoTabletMobile: TextoRico;
    ilustracao: Imagem;
  };
  capitulos: {
    titulo: string;
    /** Ícone de 30px dos botões dos cartões de capítulo. */
    iconeBotao: Pendente;
    lista: readonly CapituloTeatro[];
  };
}

/** Foto, ou a vaga dela, com a legenda em `PendenciaApuracao` sob ela. */
export interface FotoLegendada {
  imagem: OuPendente<Imagem>;
  legenda: string;
}

/** Cabeçalho das subpáginas do Teatro: trilha e título. */
export interface CabecalhoSubpaginaTeatro {
  conteudo: ConteudoCabecalhoHistoria;
}

export interface ConteudoPorTrasDasCortinas {
  cabecalho: CabecalhoSubpaginaTeatro;
  abertura: {
    texto: TextoRico;
    /** O Mobile junta os dois parágrafos num só. */
    textoMobile: TextoRico;
    foto: FotoLegendada;
  };
  influencia: TextoRico;
  tradicao: { texto: TextoRico; foto: FotoLegendada };
  coletivo: { titulo: string; texto: TextoRico; foto: FotoLegendada };
  camarins: { citacao: TextoRico; autor: TextoRico };
  passagem: {
    titulo: string;
    texto: TextoRico;
    /** Só no Mobile; no Tablet e no Desktop o lugar é da ilustração. */
    imagem: Imagem;
    ilustracao: { tablet: Imagem; desktop: Imagem };
    lembranca: { texto: TextoRico; citacao: TextoRico; foto: FotoLegendada };
  };
  aprendizado: {
    titulo: string;
    texto: TextoRico;
    citacao: TextoRico;
    autor: TextoRico;
    foto: FotoLegendada;
  };
  magia: { titulo: string; texto: TextoRico };
  /** Cartão que leva à subpágina seguinte, com o rótulo e o recorte da foto próprios desta página. */
  proximo: CapituloTeatro;
}

export interface ConteudoOPrimeiroIncendio {
  cabecalho: CabecalhoSubpaginaTeatro;
  noite: {
    titulo: string;
    texto: TextoRico;
    /** No Desktop segue o texto como último parágrafo; no Tablet e no Mobile fica ao lado ou acima da foto. */
    nota: TextoRico;
    /** O Tablet usa o mesmo desenho do Mobile, menor. */
    ilustracao: { mobile: Imagem; desktop: Imagem };
  };
  mobilizacao: {
    titulo: string;
    texto: TextoRico;
    foto: FotoLegendada;
    citacao: TextoRico;
    autor: TextoRico;
    reinauguracao: TextoRico;
  };
  retorno: {
    titulo: string;
    /** Faixa de ramos ao lado do título (acima dele no Mobile), recortada de um jeito em cada tela. */
    ilustracaoTitulo: { mobile: Imagem; tablet: Imagem; desktop: Imagem };
    texto: TextoRico;
    foto: FotoLegendada;
  };
  cinderela: { titulo: string; texto: TextoRico };
  proximo: CapituloTeatro;
}

export interface ConteudoDoApogeuARuina {
  cabecalho: CabecalhoSubpaginaTeatro;
  sinais: {
    titulo: string;
    texto: TextoRico;
    ilustracao: { mobile: Imagem; tablet: Imagem; desktop: Imagem };
  };
  fechado: { titulo: string; texto: TextoRico; foto: FotoLegendada };
  arrombamentos: { titulo: string; texto: TextoRico; foto: FotoLegendada };
  entrevista: TextoRico;
  segundoIncendio: {
    titulo: string;
    texto: TextoRico;
    foto: FotoLegendada;
  };
  abandono: {
    titulo: string;
    /** O Mobile quebra o título à mão, ao lado de um desenho que só ele tem. */
    tituloMobile: string;
    ilustracaoTituloMobile: Imagem;
    texto: TextoRico;
    citacao: string;
    depoimento: TextoRico;
    imagem: Imagem;
  };
  proximo: CapituloTeatro;
}

export interface ConteudoOFuturoDoValdemar {
  cabecalho: CabecalhoSubpaginaTeatro;
  alem: { titulo: string; texto: TextoRico; imagem: Imagem };
  reconstrucao: {
    titulo: string;
    imagem: Imagem;
    introducao: string;
    citacao: TextoRico;
    /** O Mobile só mostra a da direita. */
    /** O mesmo ornamento dos dois lados da citação; no Mobile só o da direita. */
    ornamento: Imagem;
  };
  ressurgir: {
    titulo: string;
    texto: TextoRico;
    /** O Mobile usa o desenho do Desktop; o Tablet, um recorte mais estreito. */
    ilustracao: { tablet: Imagem; desktop: Imagem };
  };
  outras: {
    titulo: string;
    botao: string;
    historias: readonly Historia[];
    papel: { mobile: Imagem; tablet: Imagem; desktop: Imagem };
  };
}
