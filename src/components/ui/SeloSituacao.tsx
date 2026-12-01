import type { SituacaoPredio } from "../../types/mapa";
import { COR_SITUACAO } from "./MarcadorPredio";

interface SeloSituacaoProps {
  situacao: SituacaoPredio;
  rotulo: string;
}

/** Caixa do Selo de estatuto da fonte (`2:1102`) com o ponto do Marcador de prédio, para a cor ligar a ficha ao mapa. */
export function SeloSituacao({ situacao, rotulo }: SeloSituacaoProps) {
  return (
    <span className="inline-flex items-center gap-espaco-2 bg-papel-200 px-espaco-2 py-espaco-1 font-public-sans text-14 leading-apuracao text-tinta-900">
      <span
        aria-hidden
        className={`size-3.5 shrink-0 rounded-raio-cheio border-2 border-noite-900 ${COR_SITUACAO[situacao]}`}
      />
      {rotulo}
    </span>
  );
}
