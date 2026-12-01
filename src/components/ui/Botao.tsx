/** "B-claro": instância Tema=B do rodapé com as cores trocadas para areia/100 e terra/900. */
type Tema = "A" | "B" | "B-claro" | "C" | "D" | "E" | "F";

type BotaoProps = {
  rotulo: string;
  tema?: Tema;
  /**
   * "tablet" fixa a variante Tamanho=Tablet em todos os breakpoints; "tablet-desktop" usa a
   * Tablet no Mobile e a Desktop a partir do Tablet, como o Figma faz em alguns usos.
   */
  tamanho?: "responsivo" | "tablet" | "tablet-desktop";
} & (
  | { alvo: string; onClick?: never; expandido?: never }
  | { onClick: () => void; expandido?: boolean; alvo?: never }
  /** Sem destino no Figma: só a aparência do botão, sem ação. */
  | { alvo?: never; onClick?: never; expandido?: never }
);

const TAMANHOS = {
  responsivo: "px-3.5 py-2 text-14 md:text-16 lg:px-6 lg:py-3 lg:text-22",
  tablet: "px-3.5 py-2 text-16",
  "tablet-desktop": "px-3.5 py-2 text-16 md:px-6 md:py-3 md:text-22",
};

const ESTILOS: Record<Tema, { base: string; hover?: string }> = {
  A: {
    base: "borda-1-5 border-terra-900 text-terra-900 backdrop-blur-botao",
  },
  B: { base: "bg-ferrugem-600 text-areia-100", hover: "bg-botao-b-hover" },
  "B-claro": { base: "bg-areia-100 text-terra-900" },
  C: {
    base: "borda-1-5 border-noite-100 bg-noite-900 text-noite-100",
    hover: "bg-botao-c-hover",
  },
  D: { base: "bg-ferrugem-700 text-branco", hover: "bg-botao-d-hover" },
  E: { base: "bg-laranja-400 text-noite-900", hover: "bg-botao-e-hover" },
  F: { base: "borda-1-5 border-branco text-branco backdrop-blur-botao" },
};

export function Botao({
  rotulo,
  tema = "B",
  tamanho = "responsivo",
  ...acao
}: BotaoProps) {
  const { base, hover } = ESTILOS[tema];
  const classes = `group relative inline-flex min-h-11 items-center justify-center rounded-raio-12 font-work-sans leading-normal font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${TAMANHOS[tamanho]} ${base}`;
  const conteudo = (
    <>
      {hover ? (
        <span
          aria-hidden
          className={`absolute inset-0 rounded-raio-12 opacity-0 transition-opacity duration-300 ease-out-cubic group-hover:opacity-100 ${hover}`}
        />
      ) : null}
      <span className="relative">{rotulo}</span>
    </>
  );

  if (acao.onClick)
    return (
      <button
        type="button"
        onClick={acao.onClick}
        aria-expanded={acao.expandido}
        className={classes}
      >
        {conteudo}
      </button>
    );

  if (acao.alvo)
    return (
      <a href={`#${acao.alvo}`} className={classes}>
        {conteudo}
      </a>
    );

  return <span className={classes}>{conteudo}</span>;
}
