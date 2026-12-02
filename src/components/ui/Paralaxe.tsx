import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

interface ParalaxeProps {
  children: ReactNode;
  /**
   * Deslocamento vertical, em px, quando o bloco entra pela base da tela e quando sai pelo topo.
   * Crescente, para a ilustração andar mais devagar que o texto; cada ponta cabe na folga entre a
   * ilustração e a borda que a recorta, para o movimento não cortar o desenho.
   */
  faixa?: readonly [number, number];
  className?: string;
}

export function Paralaxe({
  children,
  faixa = [-40, 40],
  className,
}: ParalaxeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [...faixa]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduzir ? undefined : { y }}
    >
      {children}
    </motion.div>
  );
}
