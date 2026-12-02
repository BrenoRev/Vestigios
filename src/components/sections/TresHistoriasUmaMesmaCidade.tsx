import { useState } from "react";
import type { ConteudoTresHistorias } from "../../types/pagina-inicial";
import { CartaoHistoria } from "../ui/CartaoHistoria";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";

interface TresHistoriasUmaMesmaCidadeProps {
  conteudo: ConteudoTresHistorias;
}

// Passo entre cartões no carrossel do Mobile: 215px de cartão + 23px de espaço.
const PASSO_DO_CARROSSEL = 238;

// No Mobile o frame não aplica ao terceiro cartão o azul dos outros: título tinta/900 e botão do tema A.
const MOBILE_TERCEIRO = {
  classeTitulo: "text-tinta-900",
  classeBotao: "border-terra-900 text-terra-900",
};

export function TresHistoriasUmaMesmaCidade({
  conteudo,
}: TresHistoriasUmaMesmaCidadeProps) {
  const [ativo, setAtivo] = useState(0);
  const { rachaduras } = conteudo;

  return (
    <section
      id={conteudo.alvo}
      className="relative mx-auto flex max-w-5xl flex-col gap-8.25 overflow-hidden bg-pagina p-5.5 text-rio-700 md:gap-9 md:p-12 lg:p-13"
    >
      <div className="pointer-events-none absolute inset-0">
        <ImagemResponsiva
          imagem={rachaduras.mobile}
          sizes="360px"
          className="size-full object-cover md:hidden"
        />
        <ImagemResponsiva
          imagem={rachaduras.tablet}
          sizes="768px"
          className="hidden size-full object-cover md:block lg:hidden"
        />
        <ImagemResponsiva
          imagem={rachaduras.desktop}
          sizes="1024px"
          className="hidden size-full object-cover lg:block"
        />
      </div>
      <header className="relative flex flex-col gap-6.5 text-center md:gap-5 lg:gap-13">
        <div className="flex flex-col gap-4">
          <Revelar>
            <RotuloCapitulo
              texto={conteudo.rotulo}
              classeTravessao=""
              className="text-22 md:text-24 lg:text-28"
            />
          </Revelar>
          <Revelar ordem={1}>
            <h2 className="font-newsreader text-36 leading-none font-semibold md:text-48 lg:text-56">
              {conteudo.titulo}
            </h2>
          </Revelar>
        </div>
        <p className="font-public-sans text-16 leading-texto font-normal tracking-texto md:text-22 lg:text-24">
          {conteudo.texto}
        </p>
      </header>
      <div className="relative flex flex-col gap-2.25">
        <ul
          onScroll={(evento) => {
            setAtivo(
              Math.round(evento.currentTarget.scrollLeft / PASSO_DO_CARROSSEL),
            );
          }}
          className="-mx-5.5 rolagem-oculta flex gap-5.75 overflow-x-auto px-5.5 pb-2 md:mx-0 md:w-172.75 md:justify-between md:gap-0 md:overflow-visible md:px-0 md:pb-0 lg:w-full lg:justify-evenly"
        >
          {conteudo.historias.map((historia, indice) => (
            <li key={historia.rota} className="flex">
              <CartaoHistoria
                historia={historia}
                botao={conteudo.botao}
                {...(indice === 2 ? MOBILE_TERCEIRO : {})}
              />
            </li>
          ))}
        </ul>
        <div
          aria-hidden
          className="flex items-center justify-center gap-1 md:hidden"
        >
          {conteudo.historias.map((historia, indice) => (
            <span
              key={historia.rota}
              className={`rounded-full ${indice === ativo ? "size-2 bg-indicador-ativo" : "size-1.5 bg-indicador"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
