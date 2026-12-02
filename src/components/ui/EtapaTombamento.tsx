import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { Etapa } from "../../types/pagina-inicial";
import { Texto } from "./Texto";

/** Opacidade da etapa e do trecho da estrada que o leitor ainda não alcançou. */
export const OPACIDADE_APAGADA = 0.3;

interface EtapaTombamentoProps {
  numero: number;
  etapa: Etapa;
  /** Entrelinha do texto no Mobile: o frame usa 100% na primeira etapa e 150% nas demais. */
  classeEntrelinha: string;
  className?: string;
}

export function EtapaTombamento({
  numero,
  etapa,
  classeEntrelinha,
  className = "",
}: EtapaTombamentoProps) {
  const ref = useRef<HTMLLIElement>(null);
  const reduzir = useReducedMotion();
  // Acende do topo entrando a 85% da altura da tela até chegar a 60%, a linha onde termina o
  // trecho percorrido da estrada (CaminhoTombamento).
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.6"],
  });
  const opacidade = useTransform(
    scrollYProgress,
    [0, 1],
    [OPACIDADE_APAGADA, 1],
  );
  const escala = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  return (
    <motion.li
      ref={ref}
      style={reduzir ? undefined : { opacity: opacidade }}
      className={`flex flex-col gap-2 md:gap-4 ${className}`}
    >
      <div className="flex items-center gap-3">
        <motion.span
          style={reduzir ? undefined : { scale: escala }}
          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ferrugem-600 font-ibm-plex-mono text-16 leading-none font-semibold text-pagina shadow-etapa md:size-10 md:text-22"
        >
          {numero}
        </motion.span>
        <h5 className="font-ibm-plex-mono text-16 leading-none font-semibold tracking-texto text-ferrugem-600 md:text-22 md:whitespace-pre-line">
          {etapa.titulo}
        </h5>
      </div>
      <div
        className={`flex flex-col gap-4 pl-8 font-public-sans text-14 font-normal tracking-texto text-tinta-600 md:max-w-102.5 md:pl-13 md:text-18 md:leading-normal ${classeEntrelinha}`}
      >
        {etapa.paragrafos.map((paragrafo, indice) => (
          <p key={indice}>
            <Texto valor={paragrafo} />
          </p>
        ))}
      </div>
    </motion.li>
  );
}
