import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** A curva de `--ease-out-cubic` (tokens.css), em formato que o Motion aceita. */
export const CURVA_OUT_CUBIC = [0.215, 0.61, 0.355, 1] as const;

const DURACAO = 0.6;
const PASSO_DA_CASCATA = 0.12;

interface RevelarProps {
  children: ReactNode;
  /** Posição na cascata do bloco; cada passo atrasa a entrada. */
  ordem?: number;
  /** Distância da subida, em px. */
  subida?: number;
  /** "span" para revelar trechos dentro de um parágrafo. */
  como?: "div" | "span";
  /** Espera o elemento passar da linha de leitura em vez de só tocar a tela. */
  naLinhaDeLeitura?: boolean;
  className?: string;
}

// Efeito de entrada (ADR-023, adendo dos efeitos de rolagem): só opacity e transform,
// então o espaço ocupado não muda e não há layout shift.
export function Revelar({
  children,
  ordem = 0,
  subida = 24,
  como = "div",
  naLinhaDeLeitura = false,
  className,
}: RevelarProps) {
  const reduzir = useReducedMotion();

  // O MotionConfig reduz só transform; a opacidade ainda animaria, e o conteúdo tem de aparecer direto.
  if (reduzir) {
    return como === "span" ? (
      <span className={className}>{children}</span>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  const animacao = {
    initial: { opacity: 0, y: subida },
    whileInView: { opacity: 1, y: 0 },
    viewport: naLinhaDeLeitura
      ? { once: true, amount: 0.5, margin: "0px 0px -120px 0px" }
      : { once: true, amount: 0.2 },
    transition: {
      duration: DURACAO,
      ease: CURVA_OUT_CUBIC,
      delay: ordem * PASSO_DA_CASCATA,
    },
  } as const;

  return como === "span" ? (
    <motion.span className={className} {...animacao}>
      {children}
    </motion.span>
  ) : (
    <motion.div className={className} {...animacao}>
      {children}
    </motion.div>
  );
}
