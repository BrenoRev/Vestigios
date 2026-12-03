import { useEffect, useId, useRef } from "react";
import { ehPendente } from "../../content/pendente";
import { useTravarRolagem } from "../../hooks/useTravarRolagem";
import type { DepoimentoTeatro } from "../../types/historias";
import { EspacoReservado } from "./EspacoReservado";
import { ImagemResponsiva } from "./ImagemResponsiva";
import { PendenciaApuracao } from "./PendenciaApuracao";
import { Texto } from "./Texto";

interface DialogoDepoimentoProps {
  depoimento: DepoimentoTeatro;
  aberto: boolean;
  aoFechar: () => void;
  rotuloFechar: string;
}

// Abre sem transição e sem véu, de propósito, e fecha com clique fora; o <dialog> nativo dá o foco preso e o Esc.
export function DialogoDepoimento({
  depoimento,
  aberto,
  aoFechar,
  rotuloFechar,
}: DialogoDepoimentoProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();
  useTravarRolagem(aberto);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) dialogo.showModal();
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    // O <dialog> não tem preenchimento: o clique que cai nele mesmo veio do fundo, fora do cartão.
    const aoClicar = (evento: MouseEvent) => {
      if (evento.target === dialogo) dialogo.close();
    };
    dialogo.addEventListener("click", aoClicar);
    return () => {
      dialogo.removeEventListener("click", aoClicar);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={idTitulo}
      onClose={aoFechar}
      className="m-auto max-h-dvh w-80 overscroll-contain rounded-raio-14 bg-cartao-teatro p-0 text-ruina-600 backdrop:bg-transparent md:w-149 lg:w-170"
    >
      {/* Quem rola é o próprio <dialog>, quando o depoimento passa da altura da tela (Mobile): presa ao topo dele, a
          faixa mantém o fechar à vista durante a leitura. Tem altura zero para não mover o conteúdo. */}
      <div className="sticky top-0 z-10 h-0">
        <button
          type="button"
          onClick={aoFechar}
          aria-label={rotuloFechar}
          className="absolute top-3.25 right-2.25 flex size-4.5 items-center justify-center rounded-raio-cheio bg-fechar-fundo/64 transition-transform duration-300 ease-out-cubic after:absolute after:-inset-3 hover:scale-125 hover:bg-fechar-fundo focus-visible:outline-2 focus-visible:outline-fechar-traco md:top-3.75 md:right-3.75 md:size-6.5 lg:right-5.5"
        >
          <span aria-hidden className="relative size-2.5 md:size-3 lg:size-4">
            <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rotate-45 rounded-raio-1 bg-fechar-traco lg:h-0.75" />
            <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 -rotate-45 rounded-raio-1 bg-fechar-traco lg:h-0.75" />
          </span>
        </button>
      </div>

      <div className="flex flex-col items-center gap-6 px-4.5 py-5.5 md:p-7 lg:px-13 lg:py-9.25">
        <div className="flex w-full flex-col items-center gap-5">
          {/* Retrato quadrado e centralizado no topo, em todos os tamanhos de tela, antes do nome e do texto. */}
          {ehPendente(depoimento.foto) ? (
            <EspacoReservado
              pendencia={depoimento.foto}
              className="size-59.5 rounded-raio-2 md:size-72"
            />
          ) : (
            <ImagemResponsiva
              imagem={depoimento.foto}
              sizes="(min-width: 48rem) 288px, 238px"
              className="size-59.5 rounded-raio-2 object-cover md:size-72"
            />
          )}
          {depoimento.legendaFoto ? (
            <PendenciaApuracao
              texto={depoimento.legendaFoto}
              classeTamanho="text-12 lg:text-14"
            />
          ) : null}
        </div>

        <div className="flex w-full flex-col gap-6.25">
          <div className="flex flex-col gap-1.25 md:gap-0">
            <h2
              id={idTitulo}
              className="font-newsreader text-28 leading-none font-semibold md:text-32"
            >
              {depoimento.nomeCompleto ?? depoimento.nome}
            </h2>
            <p className="font-ibm-plex-mono text-14 leading-texto tracking-texto md:text-16">
              <Texto valor={depoimento.papel} />
            </p>
          </div>
          <div className="flex flex-col gap-6.5">
            {depoimento.blocos.map((bloco, indice) =>
              bloco.pergunta ? (
                <h3
                  key={indice}
                  className="font-public-sans text-16 leading-5.75 font-semibold tracking-texto lg:text-18 lg:leading-6.5"
                >
                  <Texto valor={bloco.texto} />
                </h3>
              ) : bloco.citacao ? (
                <blockquote
                  key={indice}
                  className="font-dm-serif-display text-18 leading-texto tracking-texto whitespace-pre-line italic md:text-22"
                >
                  <Texto valor={bloco.texto} />
                </blockquote>
              ) : (
                <p
                  key={indice}
                  className="font-public-sans text-16 leading-5.75 tracking-texto whitespace-pre-line lg:text-18 lg:leading-6.5"
                >
                  <Texto valor={bloco.texto} />
                </p>
              ),
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
