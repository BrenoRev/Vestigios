import { BarraProgresso } from "../components/layout/BarraProgresso";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { CartaoCapituloTeatro } from "../components/ui/CartaoCapituloTeatro";
import { CreditoNaFoto } from "../components/ui/CreditoNaFoto";
import { ImagemResponsiva } from "../components/ui/ImagemResponsiva";
import { FaixaCabecalhoTeatro } from "../components/ui/FaixaCabecalhoTeatro";
import { FotoComLegenda } from "../components/ui/FotoComLegenda";
import { Texto } from "../components/ui/Texto";
import { teatroPorTrasDasCortinas } from "../content/teatro-por-tras-das-cortinas";
import { destinoCapituloTeatro } from "../content/teatro-valdemar-de-oliveira";
import type { Imagem } from "../types/content";

// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px, 32px em 22px).
const TEXTO_BASE =
  "font-public-sans leading-5.75 font-medium tracking-texto whitespace-pre-line text-tinta-600";
const TEXTO = `text-16 md:text-18 md:leading-6.5 ${TEXTO_BASE}`;
const TITULO =
  "font-newsreader text-28 leading-none font-semibold text-tinta-600 md:text-36 lg:text-40";
const CITACAO =
  "font-dm-serif-display tracking-texto whitespace-pre-line text-terra-900";
const CARTAO_CITACAO =
  "flex flex-col items-center gap-4.5 rounded-raio-2 bg-branco/80 p-4 text-terra-900 shadow-elevado";
const AUTOR =
  "self-stretch text-right font-ibm-plex-mono text-14 leading-5 tracking-texto whitespace-pre-line";

interface FotoProps {
  imagem: Imagem;
  sizes: string;
  className: string;
}

// A moldura tem as medidas do frame e não tem tamanho próprio: a foto não estica a linha nem o texto ao lado.
function Foto({ imagem, sizes, className }: FotoProps) {
  return (
    <div className={`relative ${className}`}>
      <ImagemResponsiva
        imagem={imagem}
        sizes={sizes}
        className="absolute inset-0 size-full object-cover"
      />
      <CreditoNaFoto imagem={imagem} />
    </div>
  );
}

export function TeatroPorTrasDasCortinas() {
  const {
    cabecalho,
    abertura,
    influencia,
    tradicao,
    coletivo,
    camarins,
    passagem,
    aprendizado,
    magia,
    proximo,
  } = teatroPorTrasDasCortinas;

  return (
    <div
      id="por-tras-das-cortinas"
      className="relative overflow-hidden bg-ruina-100"
    >
      <BarraProgresso />
      <FaixaCabecalhoTeatro className="top-0.25 h-66.25 md:h-60.5 lg:top-0 lg:h-81.25" />

      <main
        id="conteudo"
        className="relative mx-auto flex max-w-5xl flex-col gap-7 p-5.5 md:gap-10 md:p-9 lg:gap-11.5 lg:p-13"
      >
        <CabecalhoHistoria
          conteudo={cabecalho.conteudo}
          destino={destinoCapituloTeatro}
          classeCor="text-tinta-600"
          classePosicaoX="-left-1.75 md:-left-3.5 lg:-left-1"
          classeRetornar="top-0.25 md:-top-3.25 lg:top-5.5"
          classeTrilha="min-h-17.75 w-78.75 pt-8.5 text-12 md:min-h-13.5 md:w-auto md:pt-0 lg:min-h-21 lg:text-16"
          classeEspaco="mt-2.5 flex min-h-40.75 flex-col justify-center md:min-h-35.75 lg:mt-11.5"
          classeTitulo="text-36 text-tinta-600 md:text-48 lg:text-56"
          classeSubtitulo="font-public-sans text-20 leading-texto font-medium tracking-texto text-tinta-600 md:text-24 lg:text-22"
        />

        <div className="flex flex-col gap-5.5 md:flex-row lg:gap-5">
          <p className={`md:flex-1 lg:w-120.5 lg:flex-none ${TEXTO}`}>
            <span className="md:hidden">
              <Texto valor={abertura.textoMobile} />
            </span>
            <span className="hidden md:inline">
              <Texto valor={abertura.texto} />
            </span>
          </p>
          <FotoComLegenda
            foto={abertura.foto}
            sizes="(min-width: 64rem) 418px, 311px"
            className="w-77.75 max-w-full gap-3.5 lg:w-104.5"
            classeImagem="h-50.5 md:h-58.25 lg:h-45.25"
            classeTamanhoLegenda="text-12 lg:text-14"
          />
        </div>

        <p className={TEXTO}>
          <Texto valor={influencia} />
        </p>

        <div className="flex flex-col gap-5.5 md:flex-row lg:gap-13.75">
          {/* No Mobile a foto passa 12px da coluna de propósito; a margem negativa evita a largura fixa, que vazaria da tela abaixo de 360px. */}
          <FotoComLegenda
            foto={tradicao.foto}
            sizes="328px"
            className="-mr-3 gap-3.5 md:mr-0 md:w-82"
            classeImagem="h-67.25"
          />
          <p className={`md:flex-1 ${TEXTO}`}>
            <Texto valor={tradicao.texto} />
          </p>
        </div>

        <section
          aria-labelledby="coletivo"
          className="flex flex-col gap-5.5 md:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-col gap-5.5 md:flex-1 lg:w-134 lg:flex-none">
            <h2 id="coletivo" className={TITULO}>
              {coletivo.titulo}
            </h2>
            <p className={TEXTO}>
              <Texto valor={coletivo.texto} />
            </p>
          </div>
          <FotoComLegenda
            foto={coletivo.foto}
            sizes="311px"
            className="w-77.75 max-w-full gap-5"
            classeImagem="h-57 md:h-85 lg:h-70.75"
            classeLegenda="self-end"
            classeTamanhoLegenda="text-12 lg:text-14"
          />
        </section>

        {/* Respiro extra de propósito antes da citação, no Mobile e no Tablet. */}
        <div aria-hidden className="h-3.5 lg:hidden" />

        <figure className={CARTAO_CITACAO}>
          <blockquote
            className={`self-stretch text-18 leading-6.5 lg:text-22 lg:leading-8 ${CITACAO}`}
          >
            <Texto valor={camarins.citacao} />
          </blockquote>
          <figcaption
            className={`md:text-16 md:leading-5.75 lg:text-14 lg:leading-5 ${AUTOR}`}
          >
            <Texto valor={camarins.autor} />
          </figcaption>
        </figure>

        <section
          aria-labelledby="passagem"
          className="flex flex-col gap-5.5 lg:gap-9"
        >
          <div className="relative flex flex-col gap-5.5 md:flex-row">
            <div className="flex flex-col gap-5.5 md:w-101.75 md:shrink-0 lg:w-124.75">
              <h2 id="passagem" className={`lg:whitespace-pre-line ${TITULO}`}>
                {passagem.titulo}
              </h2>
              <p
                className={`text-16 lg:w-124 lg:text-18 lg:leading-6.5 ${TEXTO_BASE}`}
              >
                <Texto valor={passagem.texto} />
              </p>
            </div>
            <Foto
              imagem={passagem.imagem}
              sizes="316px"
              className="order-first h-52.25 md:hidden"
            />
            <div className="relative hidden md:block md:h-104.5 md:w-74.75 md:shrink-0 lg:absolute lg:top-0 lg:right-0 lg:h-full lg:w-95.25">
              <ImagemResponsiva
                imagem={passagem.ilustracao.tablet}
                sizes="303px"
                className="absolute top-21.25 left-0 w-75.75 max-w-none lg:hidden"
              />
              <ImagemResponsiva
                imagem={passagem.ilustracao.desktop}
                sizes="402px"
                className="absolute top-25.5 left-0 hidden w-100.5 max-w-none lg:block"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4.75 md:flex-row md:items-center">
            <FotoComLegenda
              foto={passagem.lembranca.foto}
              sizes="311px"
              className="w-77.75 max-w-full gap-3.5"
              classeImagem="h-72.75 md:h-87 lg:h-82"
            />
            <div className="flex flex-col gap-4 md:flex-1 lg:w-141.25 lg:flex-none lg:gap-6 lg:pt-4">
              <p className={TEXTO}>
                <Texto valor={passagem.lembranca.texto} />
              </p>
              <blockquote
                className={`text-18 leading-6.5 md:text-22 md:leading-8 ${CITACAO}`}
              >
                <Texto valor={passagem.lembranca.citacao} />
              </blockquote>
            </div>
          </div>
        </section>

        {/* Respiro extra de propósito antes do bloco seguinte. */}
        <div aria-hidden className="h-3.75" />

        <section
          aria-labelledby="aprendizado"
          className="flex flex-col gap-5.5 md:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-col gap-5.5 md:flex-1 lg:w-134 lg:flex-none">
            <h2 id="aprendizado" className={TITULO}>
              {aprendizado.titulo}
            </h2>
            <p className={TEXTO}>
              <Texto valor={aprendizado.texto} />
            </p>
            <figure className={CARTAO_CITACAO}>
              <blockquote
                className={`self-stretch text-18 leading-6.5 md:text-22 md:leading-8 ${CITACAO}`}
              >
                <Texto valor={aprendizado.citacao} />
              </blockquote>
              <figcaption className={AUTOR}>
                <Texto valor={aprendizado.autor} />
              </figcaption>
            </figure>
          </div>
          <FotoComLegenda
            foto={aprendizado.foto}
            sizes="311px"
            className="w-77.75 max-w-full gap-5 self-end md:w-64 md:self-auto lg:w-77.75"
            classeImagem="h-108.75 md:h-116.75 lg:h-108.75"
            classeLegenda="self-end"
          />
        </section>

        <section aria-labelledby="magia" className="flex flex-col gap-5.5">
          <h2 id="magia" className={TITULO}>
            {magia.titulo}
          </h2>
          <p className={TEXTO}>
            <Texto valor={magia.texto} />
          </p>
        </section>

        <CartaoCapituloTeatro
          como="div"
          capitulo={proximo}
          medidas={{
            cartao: "gap-5.75 px-11 md:h-53.5 md:justify-end md:gap-5.25",
            blocoTitulo:
              "gap-2.75 self-stretch md:gap-0 lg:w-86.5 lg:self-auto",
            titulo: "text-24 md:text-36",
            botao: "px-3.5 py-2 text-14 lg:px-6 lg:py-3 lg:text-22",
          }}
        />
      </main>
    </div>
  );
}
