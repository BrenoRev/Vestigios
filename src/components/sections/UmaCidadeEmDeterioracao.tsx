import { useMemo, useState } from "react";
import { useProgressoLeitura } from "../../hooks/useProgressoLeitura";
import type {
  ConteudoCapitulo1,
  ConteudoIndice,
} from "../../types/pagina-inicial";
import { Botao } from "../ui/Botao";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { ID_INDICE_LATERAL, IndiceMateria } from "../ui/IndiceMateria";
import { Paralaxe } from "../ui/Paralaxe";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";
import { Texto } from "../ui/Texto";

interface UmaCidadeEmDeterioracaoProps {
  conteudo: ConteudoCapitulo1;
  indice: ConteudoIndice;
}

export function UmaCidadeEmDeterioracao({
  conteudo,
  indice,
}: UmaCidadeEmDeterioracaoProps) {
  const alvos = useMemo(() => indice.itens.map((item) => item.alvo), [indice]);
  const { atual } = useProgressoLeitura(alvos, ID_INDICE_LATERAL);
  const [aberto, setAberto] = useState(false);

  return (
    <section
      id={conteudo.alvo}
      className="mx-auto flex max-w-5xl overflow-hidden bg-pagina"
    >
      <IndiceMateria
        conteudo={indice}
        atual={Math.max(atual, 0)}
        variante="lateral"
        className="hidden shrink-0 md:flex md:w-40 lg:h-177 lg:w-43.75"
      />
      <div className="relative min-w-0 grow p-5.5 md:pt-12 md:pr-12 md:pb-24 md:pl-7.5 lg:pb-12 lg:pl-4.5">
        {/* No Figma a ilustração é espelhada e transborda a coluna, sem máscara. */}
        {/* A seção recorta a ilustração: sobram 32px acima dela e 17px abaixo no menor caso. */}
        <Paralaxe
          faixa={[-32, 16]}
          className="pointer-events-none absolute inset-0"
        >
          <Revelar ordem={2} className="absolute inset-0">
            <ImagemResponsiva
              imagem={conteudo.ilustracao}
              sizes="(min-width: 1024px) 266px, (min-width: 768px) 199px, 175px"
              className="pointer-events-none absolute top-11.5 left-79.5 h-174 w-43.75 max-w-none -scale-x-100 opacity-95 md:top-9 md:left-99.5 md:h-193.5 md:w-49.75 md:opacity-100 lg:top-8 lg:left-144 lg:h-256.5 lg:w-66.5"
            />
          </Revelar>
        </Paralaxe>
        <div className="relative flex flex-col gap-4.5">
          <header className="flex flex-col gap-3.5">
            <Revelar>
              <RotuloCapitulo
                texto={conteudo.rotulo}
                className="text-20 text-ruina-900 md:text-24 lg:text-28 lg:text-tinta-600"
              />
            </Revelar>
            <Revelar ordem={1}>
              <h2 className="font-newsreader text-36 leading-none font-semibold text-tinta-600 md:text-48 lg:text-56">
                {conteudo.titulo.map((linha) => (
                  <span key={linha} className="block">
                    {linha}
                  </span>
                ))}
              </h2>
            </Revelar>
          </header>
          <div className="flex flex-col items-start gap-3.5 md:w-90.25 md:gap-2.5 lg:w-134.5">
            <p
              className={`font-public-sans text-16 leading-texto font-medium tracking-texto whitespace-pre-line text-tinta-600 md:text-18 ${aberto ? "" : "line-clamp-23 md:line-clamp-20 md:h-132 lg:line-clamp-none lg:h-auto"}`}
            >
              <Texto valor={conteudo.texto} />
            </p>
            <div className="lg:hidden">
              <Botao
                tema="C"
                tamanho="tablet"
                rotulo={aberto ? conteudo.lerMenos : conteudo.lerMais}
                expandido={aberto}
                onClick={() => {
                  setAberto(!aberto);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
