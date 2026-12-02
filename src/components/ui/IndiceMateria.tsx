import type { ConteudoIndice } from "../../types/pagina-inicial";

/** Id do índice lateral, observado pelo menu flutuante do `MenuMobile`, que aparece quando o índice sai da tela. */
export const ID_INDICE_LATERAL = "indice-lateral";

interface IndiceMateriaProps {
  conteudo: ConteudoIndice;
  /** Capítulo atual da leitura (posição em `conteudo.itens`); -1 antes do primeiro. */
  atual: number;
  onEscolher?: (alvo: string) => void;
  /** "lateral" é o índice do Desktop (degradê); "gaveta", o do menu (fundo liso). */
  variante: "lateral" | "gaveta";
  className?: string;
}

const PONTO = {
  passada: "size-1 bg-laranja-400",
  atual: "size-2.5 bg-laranja-400",
  futura: "size-1 bg-ruina-400",
};
const LINHA = {
  passada: "bg-laranja-400",
  atual: "bg-laranja-400",
  futura: "bg-ruina-400",
};
const PESO = {
  passada: "font-light",
  atual: "font-bold",
  futura: "font-normal",
};

export function IndiceMateria({
  conteudo,
  atual,
  onEscolher,
  variante,
  className = "",
}: IndiceMateriaProps) {
  const idRotulo = `indice-${variante}-rotulo`;
  // Antes do primeiro capítulo o 01 já aparece destacado, mas o aria-current só marca o capítulo que está sendo lido.
  const destacado = Math.max(atual, 0);
  const fundo =
    variante === "lateral"
      ? "bg-linear-to-b from-ruina-100 from-64% via-menu-transicao/57 via-86% to-pagina/0"
      : "bg-ruina-100";

  return (
    <nav
      id={variante === "lateral" ? ID_INDICE_LATERAL : undefined}
      aria-labelledby={idRotulo}
      className={`flex flex-col gap-4 p-4 ${fundo} ${className}`}
    >
      <p
        id={idRotulo}
        className="w-32 font-public-sans text-14 leading-apuracao font-bold tracking-rotulo text-terra-900 uppercase"
      >
        {conteudo.rotulo}
      </p>
      <ol className="flex w-31.25 flex-col">
        {conteudo.itens.map((item, indice) => {
          const estado =
            indice < destacado
              ? "passada"
              : indice === destacado
                ? "atual"
                : "futura";
          return (
            <li key={item.alvo} className="flex gap-1.5">
              <span
                aria-hidden
                className="flex w-3.5 shrink-0 flex-col items-center"
              >
                <span
                  className={`shrink-0 rounded-raio-cheio ${PONTO[estado]}`}
                />
                <span className={`largura-1-5 grow ${LINHA[estado]}`} />
                {indice === conteudo.itens.length - 1 ? (
                  <span
                    className={`size-1.5 shrink-0 rounded-raio-cheio ${LINHA[estado]}`}
                  />
                ) : null}
              </span>
              <a
                href={`#${item.alvo}`}
                aria-current={indice === atual ? "location" : undefined}
                onClick={() => {
                  onEscolher?.(item.alvo);
                }}
                className={`block w-26.25 pb-6.25 font-public-sans text-14 leading-legenda text-terra-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${PESO[estado]}`}
              >
                <span className="block">{item.numero}</span>
                {item.titulo}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
