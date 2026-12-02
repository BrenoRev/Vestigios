import { useEffect } from "react";

/**
 * Trava a rolagem da página enquanto um modal ou gaveta está aberto. A largura da barra de
 * rolagem vira margem, para o conteúdo não pular de lado ao travar.
 */
export function useTravarRolagem(ativo: boolean) {
  useEffect(() => {
    if (!ativo) return;
    const raiz = document.documentElement;
    const barra = window.innerWidth - raiz.clientWidth;
    const anterior = {
      overflow: raiz.style.overflow,
      paddingRight: raiz.style.paddingRight,
    };
    raiz.style.overflow = "hidden";
    if (barra > 0) raiz.style.paddingRight = `${String(barra)}px`;
    return () => {
      raiz.style.overflow = anterior.overflow;
      raiz.style.paddingRight = anterior.paddingRight;
    };
  }, [ativo]);
}
