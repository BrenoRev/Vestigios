import { useTransicaoDaRota } from "../../hooks/useTransicaoDaRota";
import type {
  ConteudoPorTrasDasRuinas,
  Panorama as ConteudoPanorama,
} from "../../types/pagina-inicial";
import { Botao } from "../ui/Botao";
import { Estatistica } from "../ui/Estatistica";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { PendenciaApuracao } from "../ui/PendenciaApuracao";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";
import { Texto } from "../ui/Texto";

interface OQueEstaPorTrasDasRuinasProps {
  conteudo: ConteudoPorTrasDasRuinas;
}

const LARGURAS_PROTEGIDOS = ["w-30.25 md:w-59", "w-25.5 md:w-50"];
const LARGURAS_FORA_DA_CONTA = ["md:w-55.5 lg:w-76.5", "md:w-55.5 lg:w-67.5"];

const TITULO =
  "font-work-sans text-18 leading-texto font-bold tracking-texto text-tinta-600 md:text-25";
const TEXTO =
  "font-public-sans text-16 leading-texto font-normal tracking-texto text-tinta-600 md:text-18";
const NUMERO = "text-36 md:text-44";
const LEGENDA = "mt-3 text-14 md:text-18";

export function OQueEstaPorTrasDasRuinas({
  conteudo,
}: OQueEstaPorTrasDasRuinasProps) {
  // O bloco azul encolhe até o topo do mapa ao abrir "Destroço em Dados" e volta a ser ele com a seta do mapa.
  const estiloTransicao = useTransicaoDaRota(conteudo.rotaBotao);

  return (
    <section id={conteudo.alvo}>
      <div
        style={estiloTransicao}
        className="overflow-hidden bg-rio-700 text-branco"
      >
        <div className="relative mx-auto flex max-w-5xl flex-col items-start gap-9 p-12 lg:p-13">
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
        </div>
      </div>
      <Panorama conteudo={conteudo.panorama} />
    </section>
  );
}

function Panorama({ conteudo }: { conteudo: ConteudoPanorama }) {
  const { protegidos, foraDaConta, custo } = conteudo;

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-9 p-5.5 md:p-12 lg:p-13">
      <h3 className="font-newsreader text-28 leading-subtitulo font-medium tracking-titulo text-ruina-900 md:text-36 lg:text-40">
        {conteudo.titulo}
      </h3>

      <div className="flex flex-col gap-4 md:gap-6.5">
        <h4 className={TITULO}>{protegidos.titulo}</h4>
        <div className="flex gap-7 md:gap-27.25">
          {protegidos.estatisticas.map((dado, indice) => (
            <Estatistica
              key={indice}
              dado={dado}
              classeNumero={NUMERO}
              classeLegenda={LEGENDA}
              className={LARGURAS_PROTEGIDOS[indice]}
            />
          ))}
        </div>
        <p className="font-public-sans text-14 leading-texto tracking-texto text-tinta-600 md:text-16">
          {protegidos.fonte}
        </p>
      </div>

      <div className="flex flex-col gap-6.5">
        <h4 className={TITULO}>{foraDaConta.titulo}</h4>
        <div className="flex flex-col gap-4.5 md:gap-9">
          <div className="flex flex-col gap-4 md:flex-row md:gap-26.75 lg:gap-9.75">
            {foraDaConta.estatisticas.map((dado, indice) => (
              <Estatistica
                key={indice}
                dado={dado}
                classeNumero={NUMERO}
                classeUnidade="text-18 md:text-22"
                classeLegenda={LEGENDA}
                className={LARGURAS_FORA_DA_CONTA[indice]}
              />
            ))}
          </div>
          <PendenciaApuracao
            texto={foraDaConta.apuracao}
            className="md:w-99.75"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 md:gap-7.5">
        <h4 className={TITULO}>{custo.titulo}</h4>
        <div className="flex flex-col gap-4.5 md:flex-row">
          <ImagemResponsiva
            imagem={custo.foto}
            sizes="(min-width: 1024px) 454px, (min-width: 768px) 242px, 250px"
            className="h-68.25 w-62.5 shrink-0 object-cover md:h-66 md:w-60.5 lg:h-111.75 lg:w-113.5"
          />
          <div className="flex flex-col gap-4 md:gap-6.5">
            <p className={`md:max-w-85.5 ${TEXTO}`}>
              <Texto valor={custo.texto} />
            </p>
            <PendenciaApuracao
              texto={custo.apuracao}
              className="md:w-85.25 lg:w-63.5"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
