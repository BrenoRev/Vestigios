export type EstadoFiltro = "ativo" | "inativo";

interface FiltroProps {
  rotulo: string;
  /** Nome mais completo para leitores de tela; precisa conter o `rotulo` visível (WCAG 2.5.3). */
  rotuloAcessivel?: string;
  estado: EstadoFiltro;
  onAlternar: () => void;
  /** Substitui altura, espaçamento e corpo do texto padrão. */
  classeTamanho?: string;
}

/** O ativo usa o marrom `terra/900` da página inicial de propósito; o inativo segue o tema. */
export function Filtro({
  rotulo,
  rotuloAcessivel,
  estado,
  onAlternar,
  classeTamanho = "min-h-11 px-espaco-4 py-espaco-3 text-15 leading-mapa-corpo",
}: FiltroProps) {
  const ativo = estado === "ativo";

  return (
    <button
      type="button"
      aria-label={rotuloAcessivel}
      aria-pressed={ativo}
      onClick={onAlternar}
      className={`cursor-pointer font-space-grotesk hover:underline ${classeTamanho} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque ${ativo ? "bg-terra-900 text-fundo" : "border border-borda bg-fundo text-texto"}`}
    >
      {rotulo}
    </button>
  );
}
