import type { ConteudoIndice } from "../../types/pagina-inicial";

interface IndiceMateriaProps {
  conteudo: ConteudoIndice;
  ativo: string;
  onEscolher: (alvo: string) => void;
  /** "lateral" é a variante Desktop do componente (degradê); "gaveta", a do menu Mobile (fundo liso). */
  variante: "lateral" | "gaveta";
  className?: string;
}

export function IndiceMateria({
  conteudo,
  ativo,
  onEscolher,
  variante,
  className = "",
}: IndiceMateriaProps) {
  const idRotulo = `indice-${variante}`;
  const fundo =
    variante === "lateral"
      ? "bg-linear-to-b from-ruina-100 from-64% via-menu-transicao/57 via-86% to-pagina/0"
      : "bg-ruina-100";

  return (
    <nav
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
        {conteudo.itens.map((item) => {
          const selecionado = item.alvo === ativo;
          return (
            <li key={item.alvo} className="flex gap-1.5">
              <span
                aria-hidden
                className="flex w-3.5 shrink-0 flex-col items-center"
              >
                <span
                  className={`shrink-0 rounded-raio-cheio ${selecionado ? "size-2.5 bg-laranja-400" : "size-1 bg-ruina-400"}`}
                />
                <span
                  className={`largura-1-5 grow ${selecionado ? "bg-laranja-400" : "bg-ruina-400"}`}
                />
              </span>
              <a
                href={`#${item.alvo}`}
                aria-current={selecionado ? "location" : undefined}
                onClick={() => {
                  onEscolher(item.alvo);
                }}
                className={`block w-26.25 pb-6.25 font-public-sans text-14 leading-legenda text-terra-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${selecionado ? "font-bold" : "font-normal"}`}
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
