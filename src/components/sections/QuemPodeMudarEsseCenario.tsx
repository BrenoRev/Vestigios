import type {
  ConteudoQuemPodeMudar,
  ImagemPorTela,
} from "../../types/pagina-inicial";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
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

// O primeiro cartão difere dos outros de propósito: mais respiro vertical e entrelinha mais curta no título.
const CARTAO = ["py-6.5", "py-4", "py-4"];
const TITULO_DO_CARTAO = ["leading-compacto", "leading-none", "leading-none"];

interface IlustracaoProps {
  imagem: ImagemPorTela;
  /** Posição e tamanho do desenho em cada breakpoint, na ordem Mobile, Tablet e Desktop. */
  classes: readonly [string, string, string];
  sizes: readonly [string, string, string];
}

// O desenho sai da moldura (ela só reserva o espaço do frame); cada breakpoint tem o seu recorte.
function Ilustracao({ imagem, classes, sizes }: IlustracaoProps) {
  const [mobile, tablet, desktop] = classes;
  return (
    <>
      <ImagemResponsiva
        imagem={imagem.mobile}
        sizes={sizes[0]}
        className={`pointer-events-none absolute max-w-none md:hidden ${mobile}`}
      />
      <ImagemResponsiva
        imagem={imagem.tablet}
        sizes={sizes[1]}
        className={`pointer-events-none absolute hidden max-w-none md:block lg:hidden ${tablet}`}
      />
      <ImagemResponsiva
        imagem={imagem.desktop}
        sizes={sizes[2]}
        className={`pointer-events-none absolute hidden max-w-none lg:block ${desktop}`}
      />
    </>
  );
}

export function QuemPodeMudarEsseCenario({
  conteudo,
}: QuemPodeMudarEsseCenarioProps) {
  const { papel, responsabilidade, instrumentos, numeros } = conteudo;

  return (
    <section id={conteudo.alvo} className="bg-verde-100 text-verde-900">
      {/* isolate: o papel fica atrás do texto (-z-1) sem descer para trás do fundo verde da seção. */}
      <div className="relative isolate mx-auto flex max-w-5xl flex-col gap-9 overflow-hidden p-5.5 md:p-12 lg:p-13">
        <div className="flex flex-col gap-5.75 lg:flex-row">
          <header className="relative flex flex-col md:h-74.5 md:justify-end lg:h-auto lg:w-104.75 lg:shrink-0 lg:justify-start">
            {/* O papel acompanha o fim do texto: com fonte maior ou tela estreita, o rasgo desce junto e não o cobre. Em tela mais larga que o frame, ele estica até a borda e perde o excesso por cima, sem deformar o rasgo. */}
            <ImagemResponsiva
              imagem={papel.mobile}
              sizes="100vw"
              className="pointer-events-none absolute -right-5.5 -bottom-21.5 -left-5.5 -z-1 h-116 max-w-none object-cover object-bottom-left md:hidden"
            />
            <div className="relative flex flex-col md:gap-8.25 lg:gap-12">
              <div className="relative flex flex-col gap-4">
                <ImagemResponsiva
                  imagem={papel.tablet}
                  sizes="100vw"
                  className="pointer-events-none absolute -right-12 -bottom-16 -left-12 -z-1 hidden h-129.75 max-w-none object-cover object-bottom-left md:block lg:hidden"
                />
                <ImagemResponsiva
                  imagem={papel.desktop}
                  sizes="697px"
                  className="pointer-events-none absolute -bottom-19.5 -left-13 -z-1 hidden h-123 w-174 max-w-none lg:block"
                />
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
          <div className="relative h-39.5 w-full shrink-0 md:h-61.25 md:w-127.5 md:self-end lg:h-89 lg:w-119.5">
            <Ilustracao
              imagem={conteudo.ilustracaoAbertura}
              classes={[
                "-top-0.75 -left-0.75 h-41.25 w-80.5",
                "-top-5.25 -left-49.5 h-66.5 w-177",
                "top-22.5 -left-10.5 h-66.5 w-130",
              ]}
              sizes={["322px", "708px", "520px"]}
            />
          </div>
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
                <div className="relative hidden h-68.75 w-full lg:block">
                  <ImagemResponsiva
                    imagem={instrumentos.ilustracao.desktop}
                    sizes="426px"
                    className="pointer-events-none absolute -top-6.75 left-10.75 h-82.5 w-106.5 max-w-none"
                  />
                </div>
              </div>
              <ol className="flex h-75.75 flex-col justify-between md:h-72 lg:h-auto lg:flex-1">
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
            <div className="relative h-35.75 w-full md:h-64.75 lg:hidden">
              <ImagemResponsiva
                imagem={instrumentos.ilustracao.mobile}
                sizes="259px"
                className="pointer-events-none absolute -top-7.25 left-7.25 h-50 w-64.75 max-w-none md:hidden"
              />
              <ImagemResponsiva
                imagem={instrumentos.ilustracao.tablet}
                sizes="426px"
                className="pointer-events-none absolute -top-9 left-30.75 hidden h-82.5 w-106.5 max-w-none md:block"
              />
            </div>
          </div>
        </div>

        <div className="relative flex flex-col gap-6 md:gap-12 lg:gap-7.25">
          <div className="flex flex-col gap-3 md:gap-7 lg:gap-2.75">
            <h3 className={SUBTITULO}>{numeros.titulo}</h3>
            <p className={`md:max-w-127.75 lg:max-w-209 ${TEXTO}`}>
              <Texto valor={numeros.texto} />
            </p>
          </div>
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-5.5 lg:gap-12.25">
            <p className={`md:w-68.5 md:shrink-0 lg:w-122.5 ${TEXTO}`}>
              <Texto valor={numeros.fala} />
            </p>
            <div className="relative h-47.75 w-full shrink-0 md:h-45.5 md:w-105.75 lg:h-39 lg:w-115.5">
              <Ilustracao
                imagem={numeros.ilustracaoFala}
                classes={[
                  "top-2 -left-8 h-45.75 w-95",
                  "-top-5.5 left-0 h-51.25 w-105.75",
                  "-top-10.25 left-2.5 h-49.5 w-110.5",
                ]}
                sizes={["380px", "423px", "442px"]}
              />
            </div>
          </div>
          <div className="flex flex-col items-center gap-3.75">
            <p className={`text-center ${TEXTO}`}>
              <Texto valor={numeros.estimativa} />
            </p>
            <div className="relative h-13.5 w-full md:h-21.75 lg:h-47.5 lg:w-227.5">
              <Ilustracao
                imagem={numeros.ilustracaoEstimativa}
                classes={[
                  "top-0 left-0.25 h-13.5 w-78.75",
                  "top-0.5 left-21.25 h-21.5 w-125.5",
                  "top-9.5 left-30.5 h-28.5 w-166.5",
                ]}
                sizes={["315px", "502px", "666px"]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
