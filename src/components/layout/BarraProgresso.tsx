import { motion, useScroll } from "motion/react";

/**
 * Barra fina no topo das histórias e do mapa, que enche com a rolagem da
 * página. Sem frame no Figma (ADR-023, adendo das transições de página).
 * Acompanha a rolagem sem mola nem atraso, por isso fica também com
 * movimento reduzido.
 */
export function BarraProgresso() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-laranja-400"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
