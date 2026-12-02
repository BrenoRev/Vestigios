import { motion, useScroll } from "motion/react";

/** Segue a rolagem sem mola nem atraso, por isso continua ativa com movimento reduzido. */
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
