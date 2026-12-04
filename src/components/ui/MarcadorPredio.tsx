import type { SituacaoPonto } from "../../types/mapa";

export type EstadoMarcador = "padrao" | "selecionado";

interface MarcadorPredioProps {
  situacao: SituacaoPonto;
  estado: EstadoMarcador;
  rotulo: string;
  /** Diâmetro em px do círculo das vistorias, proporcional à raiz da contagem. */
  diametro?: number;
  /** Recebe se o clique veio do mouse ou do toque; Enter e Espaço chegam como clique com `detail` 0. */
  onSelecionar: (porPonteiro: boolean) => void;
}

/**
 * Cor e forma de cada situação. A cor sozinha não basta com pontos
 * sobrepostos: vistoria é círculo, licença é quadrado (branco no alvará,
 * azul no habite-se) e prédio das histórias é o ponto verde de anel branco,
 * maior que os outros.
 */
export const COR_SITUACAO: Record<SituacaoPonto, string> = {
  vistoria:
    "rounded-raio-cheio border-2 border-noite-900 bg-dado-abandonado/85",
  emObra: "border-2 border-noite-900 bg-branco",
  reformado: "border-2 border-noite-900 bg-dado-reversao",
  historia:
    "rounded-raio-cheio border-3 border-branco bg-verde-700 ring-1 ring-noite-900",
};

const TAMANHO: Record<SituacaoPonto, string> = {
  vistoria: "",
  emObra: "size-3.5",
  reformado: "size-3.5",
  historia: "size-6",
};

const AREA_TOQUE_PX = 44;

/**
 * A troca entre padrão e selecionado é instantânea de propósito. A área de
 * toque tem 44 px, ou o tamanho do círculo, se ele for maior. O anel de foco
 * tem duas cores (escuro por dentro, branco por fora) porque cai sobre bairros
 * claros e escuros.
 */
export function MarcadorPredio({
  situacao,
  estado,
  rotulo,
  diametro,
  onSelecionar,
}: MarcadorPredioProps) {
  const lado = Math.max(AREA_TOQUE_PX, diametro ?? 0);

  return (
    <button
      type="button"
      aria-label={rotulo}
      aria-pressed={estado === "selecionado"}
      onClick={(evento) => {
        onSelecionar(evento.detail > 0);
      }}
      style={{ width: lado, height: lado }}
      className="relative flex cursor-pointer items-center justify-center rounded-raio-cheio transition-transform duration-300 ease-out-cubic hover:scale-110 focus-visible:ring-2 focus-visible:ring-noite-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-branco"
    >
      <span
        aria-hidden
        style={diametro ? { width: diametro, height: diametro } : undefined}
        className={`${COR_SITUACAO[situacao]} ${TAMANHO[situacao]} ${estado === "selecionado" ? "outline-3 outline-offset-2 outline-noite-900" : ""}`}
      />
    </button>
  );
}
