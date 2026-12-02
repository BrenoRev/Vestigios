import { m } from "motion/react";
import type { SituacaoPredio } from "../../types/mapa";

export type EstadoMarcador = "padrao" | "selecionado";

interface MarcadorPredioProps {
  situacao: SituacaoPredio;
  estado: EstadoMarcador;
  rotulo: string;
  /**
   * Cada valor novo (acima de 0) dispara um pulso: a linha do tempo chegou ao
   * ano do abandono do prédio. Quem chama não incrementa com movimento reduzido.
   */
  pulso?: number;
  /** Recebe se o clique veio do mouse ou do toque; Enter e Espaço chegam como clique com `detail` 0. */
  onSelecionar: (porPonteiro: boolean) => void;
}

export const COR_SITUACAO: Record<SituacaoPredio, string> = {
  abandonado: "bg-dado-abandonado",
  reversao: "bg-dado-reversao",
  a_confirmar: "bg-dado-a-confirmar",
};

const ANEL_SITUACAO: Record<SituacaoPredio, string> = {
  abandonado: "border-dado-abandonado",
  reversao: "border-dado-reversao",
  a_confirmar: "border-dado-a-confirmar",
};

// Sem Figma (ADR-023, adendo das transições): anel que cresce e some, só scale e opacity.
const PULSO = { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } as const;

/**
 * Variantes Padrão e Selecionado do Figma (`2:1084`). A troca é instantânea,
 * como a do Menu: o Figma não anima o marcador. A área de toque tem os 44 px
 * do Fundamentos.
 */
export function MarcadorPredio({
  situacao,
  estado,
  rotulo,
  pulso = 0,
  onSelecionar,
}: MarcadorPredioProps) {
  const cor = COR_SITUACAO[situacao];

  return (
    <button
      type="button"
      aria-label={rotulo}
      aria-pressed={estado === "selecionado"}
      onClick={(evento) => {
        onSelecionar(evento.detail > 0);
      }}
      className="relative flex size-11 cursor-pointer items-center justify-center rounded-raio-cheio transition-transform duration-300 ease-out-cubic hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
    >
      {pulso > 0 ? (
        <m.span
          key={pulso}
          aria-hidden
          className={`pointer-events-none absolute inset-0 m-auto size-4.5 rounded-raio-cheio border-3 ${ANEL_SITUACAO[situacao]}`}
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={PULSO}
        />
      ) : null}
      {estado === "selecionado" ? (
        <span
          aria-hidden
          className={`relative size-10 rounded-raio-cheio ${cor}`}
        >
          <span className="absolute inset-1.75 rounded-raio-cheio border-3 border-branco" />
        </span>
      ) : (
        <span
          aria-hidden
          className={`size-4.5 rounded-raio-cheio border-2 border-noite-900 ${cor}`}
        />
      )}
    </button>
  );
}
