import type { ConteudoQuemPodeMudar } from "../../types/pagina-inicial";
import { EspacoReservado } from "../ui/EspacoReservado";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { NumeroContado } from "../ui/NumeroContado";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";
import { Texto } from "../ui/Texto";

interface QuemPodeMudarEsseCenarioProps {
  conteudo: ConteudoQuemPodeMudar;
}

const SUBTITULO =
  "font-newsreader text-28 leading-none font-semibold md:text-36 lg:text-40";
const TEXTO =
  "font-public-sans text-16 leading-texto font-normal tracking-texto whitespace-pre-line md:text-18";

// O primeiro cartão do frame tem 26px de respiro vertical e título com entrelinha de 69%; os outros, 16px e 100%.
const CARTAO = ["py-6.5", "py-4", "py-4", "py-4"];
const TITULO_DO_CARTAO = [
  "leading-compacto",
  "leading-none",
  "leading-none",
  "leading-none",
];

export function QuemPodeMudarEsseCenario({
  conteudo,
}: QuemPodeMudarEsseCenarioProps) {
  const { papel, responsabilidade, instrumentos, numeros } = conteudo;

  return (
    <section
      id={conteudo.alvo}
      className="relative mx-auto flex max-w-5xl flex-col gap-9 overflow-hidden bg-verde-100 p-5.5 text-verde-900 md:p-12 lg:p-13"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0">
        <ImagemResponsiva
          imagem={papel.mobile}
          sizes="360px"
          className="w-full md:hidden"
        />
        <ImagemResponsiva
          imagem={papel.tablet}
          sizes="768px"
          className="hidden w-full md:block lg:hidden"
        />
        <ImagemResponsiva
          imagem={papel.desktop}
          sizes="1024px"
          className="hidden w-full lg:block"
        />
      </div>

      <div className="relative flex flex-col gap-5.75 lg:flex-row">
        <header className="flex flex-col md:h-74.5 md:justify-end lg:h-auto lg:flex-1 lg:justify-center">
          <div className="flex flex-col md:gap-8.25 lg:gap-12">
            <div className="flex flex-col gap-4">
              <Revelar>
                <RotuloCapitulo
                  texto={conteudo.rotulo}
                  classeTravessao=""
                  className="text-22 text-verde-600 md:text-24 lg:text-28"
                />
              </Revelar>
              <Revelar ordem={1}>
                <h2 className="font-newsreader text-36 leading-none font-semibold md:text-48 lg:text-56">
                  {conteudo.titulo}
                </h2>
              </Revelar>
            </div>
            <p className="font-public-sans text-16 leading-texto font-normal tracking-texto whitespace-pre-line md:text-20 lg:text-22">
              {conteudo.introducao}
            </p>
          </div>
        </header>
        <EspacoReservado
          pendencia={conteudo.imagemAbertura}
          className="h-39.5 w-full shrink-0 rounded-raio-2 md:h-56.5 md:w-106.75 lg:h-89 lg:w-119.5"
        />
      </div>

      <div className="relative flex flex-col gap-5.5">
        <h3 className={`md:max-w-152.25 lg:max-w-none ${SUBTITULO}`}>
          {responsabilidade.titulo}
        </h3>
        <p className={`lg:text-16 ${TEXTO}`}>
          <Texto valor={responsabilidade.texto} />
        </p>
      </div>

      <div className="relative flex flex-col gap-5.5">
        <h3 className={`md:max-w-153.75 lg:max-w-none ${SUBTITULO}`}>
          {instrumentos.titulo}
        </h3>
        <div className="flex flex-col gap-6.5 md:gap-12.5 lg:flex-row">
          <div className="flex flex-col gap-7.25 lg:contents">
            <div className="flex flex-col gap-7.25 lg:w-127.75">
              <p className={`lg:text-16 ${TEXTO}`}>{instrumentos.texto}</p>
              <EspacoReservado
                pendencia={instrumentos.imagem}
                className="hidden h-68.75 w-full rounded-raio-2 lg:block"
              />
            </div>
            <ol className="flex h-97 flex-col justify-between md:h-104.5 lg:h-auto lg:flex-1">
              {instrumentos.itens.map((item, indice) => (
                <li
                  key={item.numero}
                  className={`flex gap-4 rounded-raio-16 bg-cartao-claro/60 px-8 font-ibm-plex-mono tracking-texto shadow-elevado ${CARTAO[indice] ?? ""}`}
                >
                  <span className="text-18 leading-compacto font-bold md:text-22">
                    {item.numero}
                  </span>
                  <div className="flex flex-col gap-2">
                    <span
                      className={`text-18 font-medium whitespace-pre-line md:text-22 lg:text-20 ${TITULO_DO_CARTAO[indice] ?? ""}`}
                    >
                      {item.titulo}
                    </span>
                    {item.nota ? (
                      <span className="text-14 leading-none md:text-16">
                        {item.nota}
                      </span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <EspacoReservado
            pendencia={instrumentos.imagem}
            className="h-35.75 w-full rounded-raio-2 md:h-64.75 lg:hidden"
          />
        </div>
      </div>

      <div className="relative flex flex-col gap-6 md:gap-12 lg:gap-7.25">
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-3 md:gap-7 lg:gap-2.75">
            <h3 className={SUBTITULO}>{numeros.titulo}</h3>
            <p className={`md:max-w-127.75 lg:max-w-209 ${TEXTO}`}>
              {numeros.texto}
            </p>
          </div>
          <p className="flex h-11 items-center gap-1.25 font-ibm-plex-mono leading-none font-semibold tracking-texto text-ferrugem-600">
            <span className="text-26">{numeros.moeda}</span>
            <span className="text-28 underline decoration-from-font md:text-32">
              <NumeroContado texto={numeros.valor} />
            </span>
          </p>
        </div>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-12.25">
          <p className={`md:w-62.75 lg:w-122.5 ${TEXTO}`}>
            <Texto valor={numeros.fala} />
          </p>
          <EspacoReservado
            pendencia={numeros.imagemFala}
            className="h-47.75 w-full shrink-0 rounded-raio-2 md:h-71.75 md:w-91 lg:h-39 lg:w-95.25"
          />
        </div>
        <div className="flex flex-col items-center gap-3.75">
          <p className={`text-center ${TEXTO}`}>
            <Texto valor={numeros.estimativa} />
          </p>
          <EspacoReservado
            pendencia={numeros.imagemEstimativa}
            className="h-42.5 w-full rounded-raio-2 lg:h-47.5 lg:w-227.5"
          />
        </div>
      </div>
    </section>
  );
}
