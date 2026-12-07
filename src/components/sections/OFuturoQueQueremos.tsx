import type { ConteudoFuturo } from "../../types/pagina-inicial";
import { CreditoNaFoto } from "../ui/CreditoNaFoto";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Paralaxe } from "../ui/Paralaxe";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";
import { Texto } from "../ui/Texto";

interface OFuturoQueQueremosProps {
  conteudo: ConteudoFuturo;
}

const SUBTITULO =
  "font-newsreader text-28 leading-subtitulo font-medium tracking-titulo text-ruina-900 md:text-38 lg:text-40";
// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px); com dezenas de linhas, a diferença soma.
const TEXTO =
  "font-public-sans text-16 leading-5.75 font-normal tracking-texto whitespace-pre-line text-tinta-600 md:text-18 md:leading-6.5";

export function OFuturoQueQueremos({ conteudo }: OFuturoQueQueremosProps) {
  const { preservar, ocupacao, moradia, semExpulsar, recife, fecho } = conteudo;

  return (
    <section
      id={conteudo.alvo}
      className="mx-auto flex max-w-5xl flex-col gap-9 overflow-hidden bg-pagina p-5.5 md:p-12 lg:p-13"
    >
      <header className="flex flex-col gap-4">
        <Revelar>
          <RotuloCapitulo
            texto={conteudo.rotulo}
            classeTravessao=""
            className="text-20 text-verde-600 md:text-24 lg:text-28"
          />
        </Revelar>
        <Revelar ordem={1}>
          <h2 className="font-newsreader text-36 leading-none font-semibold text-verde-900 md:max-w-166 md:text-48 lg:text-56">
            {conteudo.titulo}
          </h2>
        </Revelar>
      </header>

      <div className="flex flex-col gap-3.25">
        <h3 className={SUBTITULO}>
          <Texto valor={preservar.titulo} />
        </h3>
        <p className={`lg:w-184.75 ${TEXTO}`}>
          <Texto valor={preservar.introducao} />
        </p>
        <div className="flex flex-col gap-5.5">
          <div className="relative h-40 w-full md:h-67 lg:w-179.75">
            <ImagemResponsiva
              imagem={preservar.imagem}
              sizes="(min-width: 64rem) 719px, (min-width: 48rem) 672px, 316px"
              className="absolute inset-0 size-full object-cover"
            />
            <CreditoNaFoto imagem={preservar.imagem} />
          </div>
          <div className="flex items-center justify-between">
            <p className={`flex-1 lg:w-179.75 lg:flex-none ${TEXTO}`}>
              <Texto valor={preservar.texto} />
            </p>
            <div className="relative h-71.5 w-18.75 shrink-0 md:w-27.25">
              <Paralaxe className="pointer-events-none absolute inset-0">
                <Revelar className="absolute inset-0">
                  <ImagemResponsiva
                    imagem={preservar.vaso}
                    sizes="(min-width: 64rem) 228px, (min-width: 48rem) 141px, 179px"
                    className="pointer-events-none absolute -top-18.5 -left-px h-110 w-44.75 max-w-none md:-top-7.5 md:h-86.5 md:w-35.25 lg:-top-80 lg:-left-13 lg:h-149 lg:w-57"
                  />
                </Revelar>
              </Paralaxe>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3.25">
        <h3 className={SUBTITULO}>
          <Texto valor={ocupacao.titulo} />
        </h3>
        <div className="flex flex-col gap-5.5 md:flex-row">
          <div className="relative h-52.75 w-full shrink-0 md:h-149.5 md:w-69.75 lg:h-97.5">
            <ImagemResponsiva
              imagem={ocupacao.imagem}
              sizes="(min-width: 48rem) 279px, 316px"
              className="absolute inset-0 size-full object-cover"
            />
            <CreditoNaFoto imagem={ocupacao.imagem} />
          </div>
          <p className={`md:flex-1 ${TEXTO}`}>
            <Texto valor={ocupacao.texto} />
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3.25">
        {/* No Tablet o título quebra antes de "exemplos possíveis" de propósito; sem o max-w, caberia na mesma linha. */}
        <h3 className={`md:max-w-160 lg:max-w-none ${SUBTITULO}`}>
          <Texto valor={moradia.titulo} />
        </h3>
        <div className="flex flex-col gap-5.5 md:flex-row">
          <p
            className={`max-w-77.75 md:w-77.75 lg:w-97 lg:max-w-none ${TEXTO}`}
          >
            <Texto valor={moradia.texto} />
          </p>
          <div className="relative h-36.5 w-full shrink-0 md:h-123.5 md:w-82.75 lg:h-109 lg:w-127.5">
            <ImagemResponsiva
              imagem={moradia.imagem}
              sizes="(min-width: 64rem) 510px, (min-width: 48rem) 331px, 316px"
              className="absolute inset-0 size-full object-cover"
            />
            <CreditoNaFoto imagem={moradia.imagem} />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3.25">
        <h3 className={SUBTITULO}>
          <Texto valor={semExpulsar.titulo} />
        </h3>
        <div className="flex flex-col gap-5.5 md:flex-row">
          <p className={`md:w-97 md:shrink-0 ${TEXTO}`}>
            <Texto valor={semExpulsar.texto} />
          </p>
          <div className="relative h-40.25 w-full shrink-0 md:h-58.5 md:w-63.5 lg:w-127.5">
            <ImagemResponsiva
              imagem={semExpulsar.imagem}
              sizes="(min-width: 64rem) 510px, (min-width: 48rem) 254px, 316px"
              className="absolute inset-0 size-full object-cover"
            />
            <CreditoNaFoto imagem={semExpulsar.imagem} />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3.25">
        <h3 className={SUBTITULO}>
          <Texto valor={recife.titulo} />
        </h3>
        <div className="flex flex-col gap-1.25 md:gap-0 lg:relative lg:block lg:h-104">
          <p className={`lg:mt-6.5 lg:w-72.75 ${TEXTO}`}>
            <Texto valor={recife.texto} />
          </p>
          {/* No Desktop o desenho passa da coluna e a seção o recorta na borda da página. */}
          <ImagemResponsiva
            imagem={recife.ilustracao}
            sizes="(min-width: 64rem) 759px, (min-width: 48rem) 671px, 316px"
            className="w-full lg:absolute lg:top-12.5 lg:left-78.25 lg:w-189.75 lg:max-w-none"
          />
        </div>
      </div>

      {/* O capítulo fecha no Teatro, com a fala que o capítulo 4 anuncia. */}
      <Revelar>
        <figure className="flex flex-col gap-3.25 border-t-2 border-verde-600 pt-9">
          <blockquote className="font-newsreader text-24 leading-subtitulo font-medium text-verde-900 italic md:text-28 lg:text-32">
            <Texto valor={fecho.texto} />
          </blockquote>
          <figcaption className="font-ibm-plex-mono text-14 leading-none text-tinta-600 md:text-16">
            <Texto valor={fecho.autor} />
          </figcaption>
        </figure>
      </Revelar>
    </section>
  );
}
