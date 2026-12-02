import type { Estatistica as EstatisticaConteudo } from "../../types/pagina-inicial";
import { NumeroContado } from "./NumeroContado";
import { Texto } from "./Texto";

interface EstatisticaProps {
  dado: EstatisticaConteudo;
  /** Tamanho do número, da unidade e da legenda e espaço até a legenda, que variam por capítulo no frame. */
  classeNumero: string;
  classeUnidade?: string;
  classeLegenda: string;
  className?: string;
}

export function Estatistica({
  dado,
  classeNumero,
  classeUnidade = "",
  classeLegenda,
  className = "",
}: EstatisticaProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <p className="flex items-end gap-1.5 font-ibm-plex-mono leading-none font-semibold tracking-texto text-ferrugem-600">
        <span className={`underline decoration-from-font ${classeNumero}`}>
          <NumeroContado texto={dado.numero} />
        </span>
        {dado.unidade ? (
          <span className={classeUnidade}>{dado.unidade}</span>
        ) : null}
      </p>
      <p
        className={`font-public-sans leading-texto tracking-texto whitespace-pre-line text-tinta-600 ${classeLegenda}`}
      >
        <Texto valor={dado.legenda} />
      </p>
    </div>
  );
}
