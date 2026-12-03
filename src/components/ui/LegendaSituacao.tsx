import type { SituacaoPonto } from "../../types/mapa";
import { COR_SITUACAO } from "./MarcadorPredio";

interface LegendaSituacaoProps {
  itens: readonly { situacao: SituacaoPonto; rotulo: string }[];
}

const AMOSTRA: Record<SituacaoPonto, string> = {
  vistoria: "size-3.5 md:size-4.5",
  emObra: "size-3 md:size-3.5",
  reformado: "size-3 md:size-3.5",
  historia: "size-3.5 md:size-4.5",
};

/**
 * O `Filtro` não tem cor; sem esta legenda a cor e a forma do marcador não se
 * leem. No Mobile ela encolhe para caber no painel da legenda.
 */
export function LegendaSituacao({ itens }: LegendaSituacaoProps) {
  return (
    <ul className="flex flex-wrap gap-x-espaco-3 gap-y-espaco-1 font-public-sans text-12 leading-texto text-texto-suave md:gap-x-espaco-5 md:gap-y-espaco-2 md:text-15">
      {itens.map((item) => (
        <li
          key={item.situacao}
          className="flex items-center gap-espaco-1 md:gap-espaco-2"
        >
          <span className="flex size-4.5 shrink-0 items-center justify-center">
            <span
              aria-hidden
              className={`${COR_SITUACAO[item.situacao]} ${AMOSTRA[item.situacao]}`}
            />
          </span>
          {item.rotulo}
        </li>
      ))}
    </ul>
  );
}
