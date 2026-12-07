import { BarraProgresso } from "../components/layout/BarraProgresso";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { CartaoHistoria } from "../components/ui/CartaoHistoria";
import { FaixaCabecalhoTeatro } from "../components/ui/FaixaCabecalhoTeatro";
import { CreditoNaFoto } from "../components/ui/CreditoNaFoto";
import { ImagemResponsiva } from "../components/ui/ImagemResponsiva";
import { Texto } from "../components/ui/Texto";
import { teatroOFuturoDoValdemar } from "../content/teatro-o-futuro-do-valdemar";
import { destinoCapituloTeatro } from "../content/teatro-valdemar-de-oliveira";
import type { Imagem } from "../types/content";

// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px, 29px em 20px, 35px em 24px).
const TEXTO =
  "font-public-sans text-16 leading-5.75 font-medium tracking-texto whitespace-pre-line text-ruina-100 md:text-18 md:leading-6.5";
const TITULO =
  "font-newsreader leading-none font-semibold whitespace-pre-line text-ruina-100";

// No Tablet o cartão usa as mesmas medidas do Desktop.
const MEDIDAS_CARTAO = {
  cartao: "w-54.75 gap-5 md:h-38.75 md:w-63.25 md:gap-5.5",
  titulo:
    "text-20 transition-transform duration-300 ease-out-cubic group-hover:scale-110 group-hover:text-branco md:h-12.25 md:text-28 md:group-hover:scale-107",
  botao: "group-hover:border-branco md:text-16",
};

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

export function TeatroOFuturoDoValdemar() {
  const { cabecalho, alem, reconstrucao, ressurgir, outras } =
    teatroOFuturoDoValdemar;

  return (
    <div
      id="o-futuro-do-valdemar"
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
          classeTrilha="min-h-21.5 w-78.75 pt-8.5 text-12 md:ml-1.5 md:min-h-17.5 md:w-172.75 md:pt-0 md:text-16 lg:ml-0.5 lg:min-h-24.25 lg:w-auto lg:text-18"
          classeEspaco="mt-7 flex min-h-20.75 flex-col md:mt-9 md:min-h-30 md:justify-center lg:mt-11.5 lg:min-h-44"
          classeTitulo="text-32 text-branco md:text-46 lg:text-56"
          classeSubtitulo="font-public-sans text-18 leading-6.5 font-medium tracking-texto text-branco md:text-24 md:leading-texto lg:text-28"
        />

        <section
          aria-labelledby="alem"
          className="flex flex-col gap-5.5 md:flex-row md:gap-9"
        >
          <div className="flex flex-col gap-5.5 md:flex-1">
            <div className="flex flex-col gap-2">
              <h2
                id="alem"
                className={`text-28 md:text-36 lg:text-40 ${TITULO}`}
              >
                {alem.titulo}
              </h2>
              <Foto
                imagem={alem.imagem}
                sizes="(min-width: 64rem) 442px, (min-width: 48rem) 336px, 316px"
                className="h-47.5 md:hidden"
              />
            </div>
            <p className={TEXTO}>
              <Texto valor={alem.texto} />
            </p>
          </div>
          <Foto
            imagem={alem.imagem}
            sizes="(min-width: 64rem) 442px, (min-width: 48rem) 336px, 316px"
            className="hidden md:block md:h-61 md:flex-1 lg:h-auto"
          />
        </section>

        <section
          aria-labelledby="reconstrucao"
          className="flex flex-col gap-10.5"
        >
          <div className="flex flex-col items-center gap-2">
            <h2
              id="reconstrucao"
              className={`text-center text-28 md:w-119.75 md:text-36 lg:text-40 ${TITULO}`}
            >
              {reconstrucao.titulo}
            </h2>
            <Foto
              imagem={reconstrucao.imagem}
              sizes="(min-width: 64rem) 772px, (min-width: 48rem) 672px, 316px"
              className="h-41 w-full md:h-66.75 lg:h-74.25 lg:w-193"
            />
            <p className={`self-stretch text-center ${TEXTO}`}>
              {reconstrucao.introducao}
            </p>
          </div>
          <div className="relative flex items-center gap-1.25 md:justify-center md:gap-9">
            <div className="hidden h-78.75 w-27.5 shrink-0 justify-center md:flex">
              <ImagemResponsiva
                imagem={reconstrucao.ornamento}
                sizes="87px"
                className="h-75 w-21.75"
              />
            </div>
            <blockquote className="w-48.25 font-dm-serif-display text-16 leading-5.75 tracking-texto whitespace-pre-line text-ruina-100 md:w-100 md:text-center md:text-20 md:leading-7.25 lg:w-158 lg:text-24 lg:leading-8.75">
              <Texto valor={reconstrucao.citacao} />
            </blockquote>
            <div className="absolute top-0.25 left-50.5 flex h-103.25 w-28.5 items-center justify-center md:static md:h-78.75 md:w-27.5 md:shrink-0 md:items-start">
              <ImagemResponsiva
                imagem={reconstrucao.ornamento}
                sizes="87px"
                className="h-75 w-21.75"
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="ressurgir"
          className="flex flex-col gap-7 md:flex-row lg:gap-9"
        >
          <div className="flex flex-col gap-5.5 md:flex-1">
            <h2
              id="ressurgir"
              className={`text-26 md:text-36 lg:text-40 ${TITULO}`}
            >
              {ressurgir.titulo}
            </h2>
            <p className={TEXTO}>
              <Texto valor={ressurgir.texto} />
            </p>
          </div>
          <div className="flex justify-center md:block md:w-62.25 md:shrink-0 lg:flex lg:w-97.5 lg:items-center">
            <ImagemResponsiva
              imagem={ressurgir.ilustracao.desktop}
              sizes="261px"
              className="w-65.25 md:hidden lg:block"
            />
            <ImagemResponsiva
              imagem={ressurgir.ilustracao.tablet}
              sizes="249px"
              className="hidden w-62.25 md:block lg:hidden"
            />
          </div>
        </section>

        <section
          aria-labelledby="outras-historias"
          className="relative flex h-122 flex-col gap-2.5 pt-18.5 pl-1.75 md:h-75 md:gap-7.5 md:pt-10.75 md:pl-4 lg:-mx-9.75 lg:h-97 lg:gap-6.5 lg:pt-21.75 lg:pr-13 lg:pl-6.5"
        >
          <div className="absolute inset-0">
            <ImagemResponsiva
              imagem={outras.papel.mobile}
              sizes="316px"
              className="absolute inset-0 size-full object-fill md:hidden"
            />
            <ImagemResponsiva
              imagem={outras.papel.tablet}
              sizes="696px"
              className="absolute inset-0 hidden size-full object-fill md:block lg:hidden"
            />
            <ImagemResponsiva
              imagem={outras.papel.desktop}
              sizes="998px"
              className="absolute inset-0 hidden size-full object-fill lg:block"
            />
          </div>
          <h2
            id="outras-historias"
            className="relative w-66.5 max-w-full self-center text-center font-newsreader text-28 leading-none font-semibold text-botao-historia md:w-auto md:text-36 lg:text-40"
          >
            {outras.titulo}
          </h2>
          <ul className="relative flex flex-col items-center gap-4 md:flex-row md:justify-evenly md:gap-0">
            {outras.historias.map((historia) => (
              <li key={historia.rota} className="flex">
                <CartaoHistoria
                  historia={historia}
                  botao={outras.botao}
                  classeTitulo="text-titulo-historia"
                  medidas={MEDIDAS_CARTAO}
                />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
