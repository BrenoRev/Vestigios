interface FaixaCabecalhoTeatroProps {
  /** Posição e altura da faixa em cada breakpoint. */
  className: string;
}

// Faixa atrás do cabeçalho das subpáginas do Teatro: fora do fluxo, na largura da janela, com o traço de 1px embaixo.
export function FaixaCabecalhoTeatro({ className }: FaixaCabecalhoTeatroProps) {
  return (
    <div
      aria-hidden
      className={`absolute inset-x-0 border-b border-borda-cabecalho-teatro ${className}`}
    />
  );
}
