import type { CSSProperties } from "react";
import { useViewTransitionState } from "react-router";

/**
 * `view-transition-name` que liga o elemento que abre uma rota (cartão do
 * Cap. 4, bloco do Cap. 3) ao topo da página dessa rota (`CabecalhoHistoria`).
 * O nome sai da rota, igual dos dois lados, e só existe enquanto uma
 * transição de página envolve essa rota: dois elementos com o mesmo nome na
 * tela cancelariam a transição (ADR-023, adendo das transições de página).
 */
export function useTransicaoDaRota(
  rota: string,
  ligada = true,
): CSSProperties | undefined {
  const emTransicao = useViewTransitionState(rota);
  if (!emTransicao || !ligada) return undefined;
  return {
    viewTransitionName: `rota-${rota.split("/").filter(Boolean).join("-")}`,
  };
}
