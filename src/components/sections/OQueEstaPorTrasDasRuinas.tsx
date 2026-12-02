import { useTransicaoDaRota } from "../../hooks/useTransicaoDaRota";
import type { ConteudoPorTrasDasRuinas } from "../../types/pagina-inicial";
import { Botao } from "../ui/Botao";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";

interface OQueEstaPorTrasDasRuinasProps {
  conteudo: ConteudoPorTrasDasRuinas;
}

export function OQueEstaPorTrasDasRuinas({
  conteudo,
}: OQueEstaPorTrasDasRuinasProps) {
  // O bloco azul encolhe até o topo do mapa ao abrir "Destroço em Dados" e volta a ser ele com a seta do mapa.
  const estiloTransicao = useTransicaoDaRota(conteudo.rotaBotao);

  return (
    <section
      id={conteudo.alvo}
      style={estiloTransicao}
      className="relative mx-auto flex max-w-5xl flex-col items-start gap-9 overflow-hidden bg-rio-700 p-12 text-branco lg:p-13"
    >
      {/* Fora do fluxo: o <picture> viraria item do flex e ganharia o gap. */}
      <div className="pointer-events-none absolute inset-0">
        <ImagemResponsiva
          imagem={conteudo.papel}
          sizes="(min-width: 1024px) 583px, (min-width: 768px) 453px, 406px"
          className="absolute top-0 -left-3.5 h-9 w-101.5 max-w-none md:left-80.75 md:h-10 md:w-113.25 lg:-top-px lg:left-117.75 lg:h-13 lg:w-145.75"
        />
      </div>
      <header className="relative flex flex-col gap-4 md:gap-6.5 lg:gap-12.5">
        <div className="flex flex-col gap-4">
          <Revelar>
            <RotuloCapitulo
              texto={conteudo.rotulo}
              classeTravessao=""
              className="text-20 md:text-24 lg:text-28"
            />
          </Revelar>
          <Revelar ordem={1}>
            <h2 className="font-newsreader text-36 leading-none font-semibold md:text-48 lg:text-56">
              {conteudo.titulo}
            </h2>
          </Revelar>
        </div>
        <p className="font-public-sans text-20 leading-texto font-normal tracking-texto md:text-22 lg:text-24">
          {conteudo.texto}
        </p>
      </header>
      <div className="relative">
        <Botao
          rotulo={conteudo.botao}
          rota={conteudo.rotaBotao}
          tema="E"
          tamanho="tablet-desktop"
          transicaoDePagina
        />
      </div>
      <div className="relative h-61 w-full md:h-129.75 lg:h-160.25">
        <ImagemResponsiva
          imagem={conteudo.ilustracao}
          sizes="(min-width: 1024px) 1021px, (min-width: 768px) 838px, 457px"
          className="pointer-events-none absolute -top-17 left-16.5 h-83 w-114.25 max-w-none object-cover object-top md:-top-23.75 md:left-13.25 md:h-162 md:w-209.5 lg:-top-28 lg:left-4.75 lg:h-198.75 lg:w-255.25"
        />
      </div>
    </section>
  );
}
