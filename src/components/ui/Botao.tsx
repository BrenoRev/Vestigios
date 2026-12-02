import { Link, useLocation } from "react-router";
import type { Pendente } from "../../types/content";
import { EspacoReservado } from "./EspacoReservado";

/**
 * "B-claro": instância Tema=B do rodapé com as cores trocadas para areia/100 e terra/900.
 * "A-icone": variante "Tema=A + icon".
 * Hover do Figma (Estado=Hover), igual em todos os temas: rótulo em SemiBold e sublinhado; nos temas
 * com contorno (A, F) a borda engrossa para 2px (sombra interna, ver `borda-hover-2`); nos cheios (B a E) o fundo escurece. Sem ação, não há hover.
 */
type Tema = "A" | "A-icone" | "B" | "B-claro" | "C" | "D" | "E" | "F";

type BotaoProps = {
  rotulo: string;
  tema?: Tema;
  /**
   * "tablet" fixa a variante Tamanho=Tablet em todos os breakpoints; "tablet-desktop" usa a
   * Tablet no Mobile e a Desktop a partir do Tablet, como o Figma faz em alguns usos.
   */
  tamanho?: "responsivo" | "tablet" | "tablet-desktop";
  /** Combinação de variantes por breakpoint que foge das três acima, lida do frame. */
  classeTamanho?: string;
  /** Quadrado de 30px das variantes "+ icon", quadriculado no Figma. */
  icone?: Pendente;
  /** Com `rota`: troca de página pela View Transitions API (ADR-023, adendo das transições de página). */
  transicaoDePagina?: boolean;
  /** Id do texto que diferencia botões de mesmo rótulo na página (o título do cartão, por exemplo), lido como descrição. */
  idDescricao?: string;
} & (
  | { alvo: string; rota?: never; onClick?: never; expandido?: never }
  | { rota: string; alvo?: never; onClick?: never; expandido?: never }
  | { onClick: () => void; expandido?: boolean; alvo?: never; rota?: never }
  /** Sem destino no Figma: só a aparência do botão, sem ação. */
  | { alvo?: never; rota?: never; onClick?: never; expandido?: never }
);

const TAMANHOS = {
  responsivo: "px-3.5 py-2 text-14 md:text-16 lg:px-6 lg:py-3 lg:text-22",
  tablet: "px-3.5 py-2 text-16",
  "tablet-desktop": "px-3.5 py-2 text-16 md:px-6 md:py-3 md:text-22",
};

/**
 * `foco`: o anel fica fora do botão, sobre o fundo de quem o usa; a cor segue esse fundo, e não o texto do
 * botão, para passar de 3:1 (WCAG 1.4.11). Escura nos temas usados sobre fundo claro; clara no B-claro
 * (Rodapé), no E (`rio-700`) e no F (foto escurecida dos cartões do Teatro).
 */
const ESTILOS: Record<
  Tema,
  { base: string; foco: string; hover?: string; borda?: string }
> = {
  A: {
    base: "borda-1-5 border-terra-900 text-terra-900 backdrop-blur-botao",
    foco: "focus-visible:outline-terra-900",
    borda: "hover:borda-hover-2",
  },
  "A-icone": {
    base: "borda-1-5 border-terra-900 text-terra-900 backdrop-blur-botao",
    foco: "focus-visible:outline-terra-900",
    borda: "hover:borda-hover-2",
  },
  B: {
    base: "bg-ferrugem-600 text-areia-100",
    foco: "focus-visible:outline-terra-900",
    hover: "bg-botao-b-hover",
  },
  "B-claro": {
    base: "bg-areia-100 text-terra-900",
    foco: "focus-visible:outline-areia-100",
  },
  C: {
    base: "borda-1-5 border-noite-100 bg-noite-900 text-noite-100",
    foco: "focus-visible:outline-noite-900",
    hover: "bg-botao-c-hover",
  },
  D: {
    base: "bg-ferrugem-700 text-branco",
    foco: "focus-visible:outline-terra-900",
    hover: "bg-botao-d-hover",
  },
  E: {
    base: "bg-laranja-400 text-noite-900",
    foco: "focus-visible:outline-branco",
    hover: "bg-botao-e-hover",
  },
  F: {
    base: "borda-1-5 border-branco text-branco backdrop-blur-botao",
    foco: "focus-visible:outline-branco",
    borda: "hover:borda-hover-2",
  },
};

export function Botao({
  rotulo,
  tema = "B",
  tamanho = "responsivo",
  classeTamanho,
  icone,
  transicaoDePagina = false,
  idDescricao,
  ...acao
}: BotaoProps) {
  const { pathname } = useLocation();
  const { base, foco, hover, borda } = ESTILOS[tema];
  const interativo = Boolean(acao.onClick ?? acao.rota ?? acao.alvo);
  const classes = `group relative inline-flex min-h-11 items-center justify-center gap-2.5 rounded-raio-12 font-work-sans leading-normal font-medium focus-visible:outline-2 focus-visible:outline-offset-2 ${foco} ${classeTamanho ?? TAMANHOS[tamanho]} ${base} ${interativo ? (borda ?? "") : ""}`;
  const conteudo = (
    <>
      {hover && interativo ? (
        <span
          aria-hidden
          className={`absolute inset-0 rounded-raio-12 opacity-0 transition-opacity duration-300 ease-out-cubic group-hover:opacity-100 ${hover}`}
        />
      ) : null}
      {/* A cópia invisível em SemiBold reserva a largura do hover: sem ela, o botão cresce e empurra o que está ao lado. */}
      <span className="relative inline-grid justify-items-center text-center">
        <span
          aria-hidden
          className="invisible col-start-1 row-start-1 font-semibold"
        >
          {rotulo}
        </span>
        <span
          className={`col-start-1 row-start-1 ${interativo ? "group-hover:font-semibold group-hover:underline" : ""}`}
        >
          {rotulo}
        </span>
      </span>
      {icone ? (
        <EspacoReservado pendencia={icone} className="size-7.5 shrink-0" />
      ) : null}
    </>
  );

  if (acao.onClick)
    return (
      <button
        type="button"
        onClick={acao.onClick}
        aria-expanded={acao.expandido}
        aria-describedby={idDescricao}
        className={classes}
      >
        {conteudo}
      </button>
    );

  if (acao.rota)
    return (
      <Link
        to={acao.rota}
        // A seta do `CabecalhoHistoria` lê a origem para voltar no histórico, ao ponto onde o leitor estava.
        state={{ origem: pathname }}
        viewTransition={transicaoDePagina}
        aria-describedby={idDescricao}
        className={classes}
      >
        {conteudo}
      </Link>
    );

  if (acao.alvo)
    return (
      <a
        href={`#${acao.alvo}`}
        aria-describedby={idDescricao}
        className={classes}
      >
        {conteudo}
      </a>
    );

  return <span className={classes}>{conteudo}</span>;
}
