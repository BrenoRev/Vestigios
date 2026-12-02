import type { SituacaoPredio } from "../../types/mapa";
import { COR_SITUACAO } from "./MarcadorPredio";

interface LegendaSituacaoProps {
  itens: readonly { situacao: SituacaoPredio; rotulo: string }[];
}

/**
 * O Filtro do Figma não tem cor; sem esta legenda a cor do marcador não se lê.
 * No Mobile ela encolhe para caber no painel da legenda sem cobrir mais o mapa.
 */
export function LegendaSituacao({ itens }: LegendaSituacaoProps) {
  return (
    <ul className="flex flex-wrap gap-x-espaco-3 gap-y-espaco-1 font-public-sans text-12 leading-texto text-texto-suave md:gap-x-espaco-5 md:gap-y-espaco-2 md:text-15">
      {itens.map((item) => (
        <li
          key={item.situacao}
          className="flex items-center gap-espaco-1 md:gap-espaco-2"
        >
          <span
            aria-hidden
            className={`size-3.5 shrink-0 rounded-raio-cheio border-2 border-noite-900 md:size-4.5 ${COR_SITUACAO[item.situacao]}`}
          />
          {item.rotulo}
        </li>
      ))}
    </ul>
  );
}
