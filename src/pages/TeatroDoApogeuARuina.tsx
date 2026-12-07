import { BarraProgresso } from "../components/layout/BarraProgresso";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { CartaoCapituloTeatro } from "../components/ui/CartaoCapituloTeatro";
import { CreditoNaFoto } from "../components/ui/CreditoNaFoto";
import { ImagemResponsiva } from "../components/ui/ImagemResponsiva";
import { FaixaCabecalhoTeatro } from "../components/ui/FaixaCabecalhoTeatro";
import { FotoComLegenda } from "../components/ui/FotoComLegenda";
import { Texto } from "../components/ui/Texto";
import { teatroDoApogeuARuina } from "../content/teatro-do-apogeu-a-ruina";
import { destinoCapituloTeatro } from "../content/teatro-valdemar-de-oliveira";
import type { Imagem } from "../types/content";

// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px, 29px em 20px, 35px em 24px).
const TEXTO =
  "font-public-sans text-16 leading-5.75 font-medium tracking-texto whitespace-pre-line text-ruina-100 md:text-18 md:leading-6.5";
const TITULO =
  "font-newsreader text-28 leading-none font-semibold text-ruina-100 md:text-36 lg:text-40";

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

export function TeatroDoApogeuARuina() {
  const {
    cabecalho,
    sinais,
    fechado,
    arrombamentos,
    entrevista,
    segundoIncendio,
    abandono,
    proximo,
  } = teatroDoApogeuARuina;

  return (
    <div
      id="do-apogeu-a-ruina"
      className="relative overflow-hidden bg-cimento-900"
    >
      <BarraProgresso />
      <FaixaCabecalhoTeatro className="top-0 h-54.75 md:h-66.75 lg:h-92.75" />

      <main
        id="conteudo"
        className="relative mx-auto flex max-w-5xl flex-col gap-7 p-5.5 md:gap-9 md:p-9 lg:gap-11.5 lg:p-13"
      >
        <CabecalhoHistoria
          conteudo={cabecalho.conteudo}
          destino={destinoCapituloTeatro}
          classeCor="text-ruina-100 lg:text-branco"
          classePosicaoX="-left-1.75 md:-left-3.5 lg:-left-1"
          classeRetornar="top-0.25 md:-top-3.25 lg:top-5.5"
          classeTrilha="min-h-21.5 w-78.75 pt-8.5 text-12 md:min-h-17.5 md:w-172.75 md:pt-0 md:text-16 lg:min-h-24.25 lg:w-auto lg:text-18"
          classeEspaco="mt-7 flex min-h-20.75 flex-col md:mt-9 md:min-h-30 md:justify-center lg:mt-11.5 lg:min-h-44"
          classeTitulo="text-34 text-branco md:text-46 lg:text-56"
          classeSubtitulo="font-public-sans text-18 leading-6.5 font-medium tracking-texto text-branco md:text-24 md:leading-texto lg:text-28"
        />

        <section
          aria-labelledby="sinais"
          className="flex flex-col gap-9 md:flex-row"
        >
          <div className="flex flex-col gap-5.5 md:flex-1">
            <h2 id="sinais" className={TITULO}>
              {sinais.titulo}
            </h2>
            <p className={TEXTO}>
              <Texto valor={sinais.texto} />
            </p>
          </div>
          {/* As rachaduras passam da coluna; a página recorta o que sai da tela. */}
          <div className="relative h-53.5 md:h-auto md:w-76.25 md:shrink-0 lg:flex lg:h-110.5 lg:w-110.5 lg:items-center lg:self-start">
            <ImagemResponsiva
              imagem={sinais.ilustracao.mobile}
              sizes="308px"
              className="absolute -top-6.5 left-1 w-77 max-w-none md:hidden"
            />
            <ImagemResponsiva
              imagem={sinais.ilustracao.tablet}
              sizes="341px"
              className="absolute top-9.75 left-0 hidden w-85.25 max-w-none md:block lg:hidden"
            />
            <ImagemResponsiva
              imagem={sinais.ilustracao.desktop}
              sizes="442px"
              className="hidden w-full lg:block"
            />
          </div>
        </section>

        <section aria-labelledby="fechado" className="flex flex-col gap-5.5">
          <h2 id="fechado" className={`lg:whitespace-pre-line ${TITULO}`}>
            {fechado.titulo}
          </h2>
          <div className="flex flex-col gap-5.5 md:flex-row md:items-center md:justify-between md:gap-0">
            <p className={`md:w-109 md:shrink-0 ${TEXTO}`}>
              <Texto valor={fechado.texto} />
            </p>
            {/* No Tablet a legenda fica invisível de propósito: no desenho, a borda do conteúdo corta a foto e leva a legenda junto. */}
            <FotoComLegenda
              foto={fechado.foto}
              sizes="(min-width: 64rem) 446px, (min-width: 48rem) 336px, 316px"
              className="w-full gap-3.5 md:w-65 lg:w-111.5"
              classeImagem="h-81.5"
              classeLegenda="self-end md:invisible lg:visible"
            />
          </div>
        </section>

        <section
          aria-labelledby="arrombamentos"
          className="flex flex-col gap-5 md:flex-row md:justify-between md:gap-0"
        >
          <div className="flex flex-col gap-7.75 md:w-95.5 lg:w-145.75">
            <h2
              id="arrombamentos"
              className={`whitespace-pre-line lg:whitespace-normal ${TITULO}`}
            >
              {arrombamentos.titulo}
            </h2>
            <p className={TEXTO}>
              <Texto valor={arrombamentos.texto} />
            </p>
          </div>
          <FotoComLegenda
            foto={arrombamentos.foto}
            sizes="311px"
            className="w-77.75 max-w-full gap-3.5 self-end md:self-auto"
            classeImagem="h-53 md:h-95.25 lg:h-72.25"
            classeLegenda="self-end"
          />
        </section>

        <p className={TEXTO}>
          <Texto valor={entrevista} />
        </p>

        <section
          aria-labelledby="segundo-incendio"
          className="flex flex-col gap-5.5"
        >
          <h2 id="segundo-incendio" className={`whitespace-pre-line ${TITULO}`}>
            {segundoIncendio.titulo}
          </h2>
          <p className={TEXTO}>
            <Texto valor={segundoIncendio.texto} />
          </p>
        </section>

        <FotoComLegenda
          foto={segundoIncendio.foto}
          sizes="(min-width: 64rem) 920px, (min-width: 48rem) 672px, 316px"
          className="w-full items-center gap-3.5"
          classeImagem="h-60.5 md:h-122.5"
          classeLegenda="self-center"
        />

        <section aria-labelledby="abandono" className="flex flex-col gap-5.5">
          <div className="flex items-center gap-3">
            <h2 id="abandono" className={TITULO}>
              <span className="whitespace-pre-line md:hidden">
                {abandono.tituloMobile}
              </span>
              <span className="hidden md:inline">{abandono.titulo}</span>
            </h2>
            <div className="relative h-21 w-28.75 shrink-0 md:hidden">
              <ImagemResponsiva
                imagem={abandono.ilustracaoTituloMobile}
                sizes="105px"
                className="absolute top-6.5 left-2.75 w-26.25"
              />
            </div>
          </div>
          <p className={TEXTO}>
            <Texto valor={abandono.texto} />
          </p>
          <div className="flex flex-col gap-6.5">
            <p className="font-dm-serif-display text-20 leading-7.25 tracking-texto text-ruina-100 md:text-24 md:leading-8.75">
              {abandono.citacao}
            </p>
            <div className="flex flex-col gap-5.75 md:flex-row">
              <Foto
                imagem={abandono.imagem}
                sizes="(min-width: 64rem) 275px, (min-width: 48rem) 336px, 316px"
                className="order-last h-48.75 md:order-first md:h-63.25 md:w-68.75 md:shrink-0"
              />
              <p className={`md:w-92 ${TEXTO}`}>
                <Texto valor={abandono.depoimento} />
              </p>
            </div>
          </div>
        </section>

        <CartaoCapituloTeatro
          como="div"
          capitulo={proximo}
          medidas={{
            cartao:
              "gap-4 px-11 md:h-52.25 md:justify-between md:gap-4.5 lg:gap-4.5",
            // No Mobile o bloco passa 27px do recuo do cartão de cada lado de propósito; a margem negativa evita a largura fixa, que o cartão cortaria abaixo de 360px ou com a fonte maior.
            blocoTitulo: "-mx-6.75 self-stretch md:mx-0 md:w-86.5 md:self-auto",
            titulo: "text-28 md:text-34 lg:text-36",
            botao:
              "px-3.5 py-2 text-14 whitespace-nowrap md:text-16 lg:px-6 lg:py-3 lg:text-22",
          }}
        />
      </main>
    </div>
  );
}
