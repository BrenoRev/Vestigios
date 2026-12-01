import type { Etapa } from "../../types/pagina-inicial";
import { Texto } from "./Texto";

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
  return (
    <li className={`flex flex-col gap-2 md:gap-4 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ferrugem-600 font-ibm-plex-mono text-16 leading-none font-semibold text-pagina shadow-etapa md:size-10 md:text-22">
          {numero}
        </span>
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
    </li>
  );
}
