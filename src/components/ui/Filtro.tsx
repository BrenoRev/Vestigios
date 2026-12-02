export type EstadoFiltro = "ativo" | "inativo";

interface FiltroProps {
  rotulo: string;
  /** Nome mais completo para leitores de tela; precisa conter o `rotulo` visível (WCAG 2.5.3). */
  rotuloAcessivel?: string;
  estado: EstadoFiltro;
  onAlternar: () => void;
}

/**
 * Variantes Ativo e Inativo do Figma (`2:1068`). O ativo usa o marrom
 * `terra/900` a pedido do responsável (ADR-021); o inativo segue o tema.
 */
export function Filtro({
  rotulo,
  rotuloAcessivel,
  estado,
  onAlternar,
}: FiltroProps) {
  const ativo = estado === "ativo";

  return (
    <button
      type="button"
      aria-label={rotuloAcessivel}
      aria-pressed={ativo}
      onClick={onAlternar}
      className={`min-h-11 cursor-pointer px-espaco-4 py-espaco-3 font-space-grotesk text-15 leading-mapa-corpo hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque ${ativo ? "bg-terra-900 text-fundo" : "border border-borda bg-fundo text-texto"}`}
    >
      {rotulo}
    </button>
  );
}
