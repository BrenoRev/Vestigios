import {
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  type MotionValue,
} from "motion/react";
import { useCallback, useEffect, useState } from "react";

interface ProgressoLeitura {
  /** Índice do capítulo que o leitor está lendo; -1 antes do primeiro. */
  atual: number;
  /** O índice lateral (Tablet e Desktop) já saiu da tela pelo topo. */
  indiceForaDaTela: boolean;
  /** Quanto do capítulo atual já passou da linha de leitura, de 0 a 1. */
  fracao: MotionValue<number>;
}

// O capítulo vira "atual" quando o topo dele passa desta fração da altura da tela.
const LINHA_DE_LEITURA = 0.4;

/** Progresso de leitura para o "Menu Guia" e os estados do índice, pedidos nos comentários do Design no Figma (ADR-023). */
export function useProgressoLeitura(
  alvos: readonly string[],
  idIndice: string,
): ProgressoLeitura {
  const [progresso, setProgresso] = useState<Omit<ProgressoLeitura, "fracao">>({
    atual: -1,
    indiceForaDaTela: false,
  });
  // Muda a cada quadro de rolagem: como MotionValue, não renderiza o componente de novo.
  const fracao = useMotionValue(0);
  const { scrollY } = useScroll();

  const medir = useCallback(() => {
    const linha = window.innerHeight * LINHA_DE_LEITURA;
    const caixas = alvos.map((alvo) =>
      document.getElementById(alvo)?.getBoundingClientRect(),
    );
    let atual = -1;
    caixas.forEach((caixa, indice) => {
      if (caixa && caixa.top <= linha) atual = indice;
    });
    const indice = document.getElementById(idIndice);
    const indiceForaDaTela = indice
      ? indice.getBoundingClientRect().bottom < 0
      : false;
    setProgresso((anterior) =>
      anterior.atual === atual && anterior.indiceForaDaTela === indiceForaDaTela
        ? anterior
        : { atual, indiceForaDaTela },
    );

    // O capítulo vai do próprio topo até o topo do seguinte (Quebra e Guia ficam no meio) ou, no último, até o fim dele.
    const caixa = caixas[atual];
    if (!caixa) {
      fracao.set(0);
      return;
    }
    const fim = caixas[atual + 1]?.top ?? caixa.bottom;
    const fimDaPagina =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 1;
    const extensao = fim - caixa.top;
    fracao.set(
      fimDaPagina || extensao <= 0
        ? 1
        : Math.min(1, Math.max(0, (linha - caixa.top) / extensao)),
    );
  }, [alvos, idIndice, fracao]);

  useEffect(() => {
    // A primeira medida espera o layout do quadro seguinte (a página pode abrir no meio, com âncora).
    const quadro = requestAnimationFrame(medir);
    window.addEventListener("resize", medir);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("resize", medir);
    };
  }, [medir]);
  useMotionValueEvent(scrollY, "change", medir);

  return { ...progresso, fracao };
}
