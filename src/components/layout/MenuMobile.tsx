import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useProgressoLeitura } from "../../hooks/useProgressoLeitura";
import { useTravarRolagem } from "../../hooks/useTravarRolagem";
import type { ConteudoIndice } from "../../types/pagina-inicial";
import { ID_INDICE_LATERAL, IndiceMateria } from "../ui/IndiceMateria";

interface MenuMobileProps {
  conteudo: ConteudoIndice;
}

// Transição do protótipo: MOVE_FROM_LEFT, 0,25 s, OUT_CUBIC com a curva [0, 0, 0.58, 1].
// Comportamento descrito nos comentários do Design no Figma (ADR-023): no Mobile, sanduíche
// até o leitor passar o banner e "Menu Guia" (número do capítulo) depois; no Tablet e no
// Desktop, o "Menu Guia" flutua quando o índice lateral sai da tela.
const transicao = { duration: 0.25, ease: [0, 0, 0.58, 1] } as const;

// No quadro seguinte ao clique: a ida até a âncora acontece depois dele e, ao chegar numa seção
// que não recebe foco, o Chrome tira o foco de onde estiver.
function focarTitulo(alvo: string) {
  requestAnimationFrame(() => {
    const titulo = document.getElementById(alvo)?.querySelector("h2");
    if (!titulo) return;
    if (!titulo.hasAttribute("tabindex")) {
      titulo.tabIndex = -1;
      titulo.addEventListener(
        "blur",
        () => {
          titulo.removeAttribute("tabindex");
        },
        { once: true },
      );
    }
    titulo.focus({ preventScroll: true });
  });
}

export function MenuMobile({ conteudo }: MenuMobileProps) {
  const [aberto, setAberto] = useState(false);
  useTravarRolagem(aberto);
  const alvos = useMemo(
    () => conteudo.itens.map((item) => item.alvo),
    [conteudo],
  );
  const { atual, indiceForaDaTela, fracao } = useProgressoLeitura(
    alvos,
    ID_INDICE_LATERAL,
  );
  const botaoAbrir = useRef<HTMLButtonElement>(null);
  const botaoFechar = useRef<HTMLButtonElement>(null);
  const camada = useRef<HTMLDivElement>(null);
  const capituloEscolhido = useRef<string | null>(null);

  useEffect(() => {
    if (!aberto) return;
    const quemAbriu = botaoAbrir.current;
    // aria-modal não prende o foco: sem `inert` no resto da página (texto, rodapé e o botão
    // fixo), o Tab passa para trás do véu e rola a página.
    const inertes: Element[] = [];
    for (
      let no: HTMLElement | null = camada.current;
      no?.parentElement && no !== document.body;
      no = no.parentElement
    ) {
      for (const irmao of no.parentElement.children) {
        if (irmao !== no && !irmao.hasAttribute("inert")) {
          irmao.setAttribute("inert", "");
          inertes.push(irmao);
        }
      }
    }
    botaoFechar.current?.focus();
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      // O foco só volta depois de tirar o `inert`: elemento inerte não recebe foco.
      for (const elemento of inertes) elemento.removeAttribute("inert");
      const alvo = capituloEscolhido.current;
      capituloEscolhido.current = null;
      if (alvo) focarTitulo(alvo);
      else quemAbriu?.focus();
    };
  }, [aberto]);

  function fechar() {
    setAberto(false);
  }

  return (
    <div>
      {atual < 0 ? (
        <button
          ref={botaoAbrir}
          type="button"
          aria-label={conteudo.rotuloAbrir}
          aria-expanded={aberto}
          onClick={() => {
            setAberto(true);
          }}
          className="fixed top-4 left-5.5 z-20 flex h-10.5 w-5 flex-col justify-end gap-1.25 transition-transform duration-300 ease-out-cubic after:absolute after:-inset-x-3 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laranja-400 md:hidden"
        >
          <span className="h-0.75 w-full bg-laranja-400" />
          <span className="h-0.75 w-full bg-laranja-400" />
          <span className="h-0.75 w-full bg-laranja-400" />
        </button>
      ) : (
        <button
          ref={botaoAbrir}
          type="button"
          aria-label={conteudo.rotuloGuia(atual + 1, conteudo.itens.length)}
          aria-expanded={aberto}
          onClick={() => {
            setAberto(true);
          }}
          className={`fixed top-9.25 left-5.5 z-20 size-7 items-center justify-center rounded-raio-cheio bg-laranja-400 font-public-sans text-14 leading-legenda text-terra-900 shadow-elevado transition-transform duration-300 ease-out-cubic after:absolute after:-inset-2 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra-900 md:left-12 lg:left-13 ${indiceForaDaTela ? "flex" : "flex md:hidden"}`}
        >
          <span className="font-bold">{atual + 1}</span>
          <span>{"/" + String(conteudo.itens.length)}</span>
          {/* Progresso dentro do capítulo, sem frame no Figma (ADR-023, adendo das transições); scaleX, e não largura, pelo orçamento de performance. */}
          <span
            aria-hidden
            className="absolute top-full left-0 mt-1 h-1 w-full overflow-hidden rounded-raio-cheio bg-laranja-400"
          >
            <motion.span
              className="block size-full origin-left bg-terra-900"
              style={{ scaleX: fracao }}
            />
          </span>
        </button>
      )}
      <AnimatePresence>
        {aberto ? (
          <div ref={camada} className="fixed inset-0 z-30">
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
              className="absolute inset-y-0 left-0 w-40 overflow-y-auto overscroll-contain bg-ruina-100"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={transicao}
            >
              {/* Área de toque de 40 px deslocada para a esquerda: centrada no X, ela passa da borda da gaveta e cria rolagem lateral, também no hover, que amplia o botão em 25%. */}
              <button
                ref={botaoFechar}
                type="button"
                aria-label={conteudo.rotuloFechar}
                onClick={fechar}
                className="absolute top-4 left-34.75 size-2.5 transition-transform duration-300 ease-out-cubic after:absolute after:-inset-y-4 after:-right-1.5 after:-left-6 hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laranja-400"
              >
                <span className="absolute top-1 -left-0.25 h-0.5 w-3 rotate-45 bg-laranja-400" />
                <span className="absolute top-1 -left-0.25 h-0.5 w-3 -rotate-45 bg-laranja-400" />
              </button>
              <IndiceMateria
                conteudo={conteudo}
                atual={atual}
                onEscolher={(alvo) => {
                  capituloEscolhido.current = alvo;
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
