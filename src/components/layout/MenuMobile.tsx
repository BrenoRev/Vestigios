import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ConteudoIndice } from "../../types/pagina-inicial";
import { IndiceMateria } from "../ui/IndiceMateria";

interface MenuMobileProps {
  conteudo: ConteudoIndice;
}

// Transição do protótipo: MOVE_FROM_LEFT, 0,25 s, OUT_CUBIC com a curva [0, 0, 0.58, 1].
const transicao = { duration: 0.25, ease: [0, 0, 0.58, 1] } as const;

export function MenuMobile({ conteudo }: MenuMobileProps) {
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(conteudo.itens[0]?.alvo ?? "");
  const botaoAbrir = useRef<HTMLButtonElement>(null);
  const botaoFechar = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    botaoFechar.current?.focus();
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
    };
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto]);

  function fechar() {
    setAberto(false);
    botaoAbrir.current?.focus();
  }

  return (
    <div className="md:hidden">
      <button
        ref={botaoAbrir}
        type="button"
        aria-label={conteudo.rotuloAbrir}
        aria-expanded={aberto}
        onClick={() => {
          setAberto(true);
        }}
        className="fixed top-4 left-5.5 z-20 flex h-10.5 w-5 flex-col justify-end gap-1.25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laranja-400"
      >
        <span className="h-0.75 w-full bg-laranja-400" />
        <span className="h-0.75 w-full bg-laranja-400" />
        <span className="h-0.75 w-full bg-laranja-400" />
      </button>
      <AnimatePresence>
        {aberto ? (
          <div className="fixed inset-0 z-30">
            <motion.div
              aria-hidden
              onClick={fechar}
              className="absolute inset-0 bg-preto/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transicao}
            />
            <motion.div
              role="dialog"
              aria-modal
              aria-label={conteudo.rotulo}
              className="absolute inset-y-0 left-0 w-40 overflow-y-auto bg-ruina-100"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={transicao}
            >
              <button
                ref={botaoFechar}
                type="button"
                aria-label={conteudo.rotuloFechar}
                onClick={fechar}
                className="absolute top-4 left-34.75 size-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laranja-400"
              >
                <span className="absolute top-1 -left-0.25 h-0.5 w-3 rotate-45 bg-laranja-400" />
                <span className="absolute top-1 -left-0.25 h-0.5 w-3 -rotate-45 bg-laranja-400" />
              </button>
              <IndiceMateria
                conteudo={conteudo}
                ativo={ativo}
                onEscolher={(alvo) => {
                  setAtivo(alvo);
                  setAberto(false);
                }}
                variante="gaveta"
                className="pt-8.75"
              />
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
