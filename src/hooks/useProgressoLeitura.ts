import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useState } from "react";

interface ProgressoLeitura {
  /** Índice do capítulo que o leitor está lendo; -1 antes do primeiro. */
  atual: number;
  /** O índice lateral (Tablet e Desktop) já saiu da tela pelo topo. */
  indiceForaDaTela: boolean;
}

// O capítulo vira "atual" quando o topo dele passa desta fração da altura da tela.
const LINHA_DE_LEITURA = 0.4;

/** Progresso de leitura para o "Menu Guia" e os estados do índice, pedidos nos comentários do Design no Figma (ADR-023). */
export function useProgressoLeitura(
  alvos: readonly string[],
  idIndice: string,
): ProgressoLeitura {
  const [progresso, setProgresso] = useState<ProgressoLeitura>({
    atual: -1,
    indiceForaDaTela: false,
  });
  const { scrollY } = useScroll();

  const medir = useCallback(() => {
    const linha = window.innerHeight * LINHA_DE_LEITURA;
    let atual = -1;
    alvos.forEach((alvo, indice) => {
      const secao = document.getElementById(alvo);
      if (secao && secao.getBoundingClientRect().top <= linha) atual = indice;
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
  }, [alvos, idIndice]);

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

  return progresso;
}
