import { BarraProgresso } from "../components/layout/BarraProgresso";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { CartaoCapituloTeatro } from "../components/ui/CartaoCapituloTeatro";
import { FaixaCabecalhoTeatro } from "../components/ui/FaixaCabecalhoTeatro";
import { FotoComLegenda } from "../components/ui/FotoComLegenda";
import { ImagemResponsiva } from "../components/ui/ImagemResponsiva";
import { Texto } from "../components/ui/Texto";
import { teatroOPrimeiroIncendio } from "../content/teatro-o-primeiro-incendio";
import {
  destinoCapituloTeatro,
  teatroValdemarDeOliveira,
} from "../content/teatro-valdemar-de-oliveira";

// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px).
const TEXTO =
  "font-public-sans text-16 leading-5.75 font-medium tracking-texto whitespace-pre-line text-ruina-100 md:text-18 md:leading-6.5";
const TITULO =
  "font-newsreader text-28 leading-none font-semibold text-ruina-100 md:text-36 lg:text-40";

export function TeatroOPrimeiroIncendio() {
  const { cabecalho, noite, mobilizacao, retorno, cinderela, proximo } =
    teatroOPrimeiroIncendio;

  return (
    <div
      id="o-primeiro-incendio"
      className="relative overflow-hidden bg-fundo-incendio"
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
          classeTrilha="min-h-21.5 w-78.75 pt-8.5 text-12 md:min-h-20.75 md:w-163 md:pt-0 md:text-16 lg:min-h-32.5 lg:w-auto lg:text-18"
          classeAtual="md:block lg:inline"
          classeEspaco="mt-7 flex min-h-20.75 flex-col md:mt-9 md:min-h-30 md:justify-center lg:mt-11.5 lg:min-h-35.75"
          classeTitulo="text-34 text-branco md:text-46 lg:text-56"
          classeSubtitulo="font-public-sans text-18 leading-6.5 font-medium tracking-texto text-branco md:text-24 md:leading-texto lg:text-28"
        />

        <section
          aria-labelledby="noite"
          className="flex flex-col gap-7 md:gap-9 lg:flex-row"
        >
          <div className="flex flex-col gap-5.5 lg:flex-1">
            <h2
              id="noite"
              className={`md:whitespace-pre-line lg:whitespace-normal ${TITULO}`}
            >
              {noite.titulo}
            </h2>
            <div className="flex flex-col lg:gap-6.5">
              <p className={TEXTO}>
                <Texto valor={noite.texto} />
              </p>
              <p className={`hidden lg:block ${TEXTO}`}>
                <Texto valor={noite.nota} />
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-7 md:flex-row md:gap-4.5 lg:hidden">
            <p className={`md:w-85.5 md:shrink-0 ${TEXTO}`}>
              <Texto valor={noite.nota} />
            </p>
            <ImagemResponsiva
              imagem={noite.ilustracao.mobile}
              sizes="(min-width: 48rem) 278px, 310px"
              className="w-77.5 max-w-full md:w-69.5 md:self-start"
            />
          </div>
          {/* O desenho passa da coluna até a borda da página, que o recorta. */}
          <div className="relative hidden lg:block lg:h-119.5 lg:flex-1">
            <ImagemResponsiva
              imagem={noite.ilustracao.desktop}
              sizes="494px"
              className="absolute top-0 left-0 w-123.5 max-w-none"
            />
          </div>
        </section>

        <section
          aria-labelledby="mobilizacao"
          className="flex flex-col gap-5.5 lg:gap-10.5"
        >
          <div className="flex flex-col gap-5.5">
            <h2 id="mobilizacao" className={TITULO}>
              {mobilizacao.titulo}
            </h2>
            <p className={TEXTO}>
              <Texto valor={mobilizacao.texto} />
            </p>
          </div>
          <div className="flex flex-col gap-5.5 md:flex-row md:gap-18.75 lg:justify-between lg:gap-0">
            <FotoComLegenda
              foto={mobilizacao.foto}
              sizes="(min-width: 64rem) 510px, (min-width: 48rem) 336px, 316px"
              className="w-77.75 max-w-full gap-3.5 lg:w-127.5"
              classeImagem="h-50.5 md:h-70.75 lg:h-63.75"
            />
            <figure className="flex flex-col items-center gap-4.5 rounded-raio-2 bg-branco/95 p-4 text-terra-900 shadow-elevado md:flex-1 md:self-start lg:w-97.25 lg:flex-none">
              <blockquote className="self-stretch font-dm-serif-display text-16 leading-5.75 tracking-texto whitespace-pre-line">
                <Texto valor={mobilizacao.citacao} />
              </blockquote>
              <figcaption className="self-stretch text-right font-ibm-plex-mono text-14 leading-5 tracking-texto">
                <Texto valor={mobilizacao.autor} />
              </figcaption>
            </figure>
          </div>
          <p className={`lg:text-center ${TEXTO}`}>
            <Texto valor={mobilizacao.reinauguracao} />
          </p>
        </section>

        <section aria-labelledby="retorno" className="flex flex-col gap-5.5">
          <div className="relative flex flex-col">
            {/* Os ramos sobem acima do título e passam da coluna; a página os recorta. */}
            <div className="relative h-20 md:hidden">
              <ImagemResponsiva
                imagem={retorno.ilustracaoTitulo.mobile}
                sizes="237px"
                className="pointer-events-none absolute -top-10.25 left-25.25 w-59.25 max-w-none"
              />
            </div>
            <ImagemResponsiva
              imagem={retorno.ilustracaoTitulo.tablet}
              sizes="347px"
              className="pointer-events-none absolute top-0 left-87.25 hidden w-86.75 md:block lg:hidden"
            />
            <ImagemResponsiva
              imagem={retorno.ilustracaoTitulo.desktop}
              sizes="508px"
              className="pointer-events-none absolute top-0 right-0 hidden w-127 lg:block"
            />
            <h2 id="retorno" className={`md:whitespace-pre-line ${TITULO}`}>
              {retorno.titulo}
            </h2>
          </div>
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <p className={`md:w-90 lg:w-145.75 ${TEXTO}`}>
              <Texto valor={retorno.texto} />
            </p>
            <FotoComLegenda
              foto={retorno.foto}
              sizes="311px"
              className="w-77.75 max-w-full gap-3.5"
              classeImagem="h-50.5 md:h-90.25 lg:h-70.75"
              classeLegenda="self-start md:self-end"
            />
          </div>
        </section>

        <section aria-labelledby="cinderela" className="flex flex-col gap-5.5">
          <h2 id="cinderela" className={TITULO}>
            {cinderela.titulo}
          </h2>
          <p className={TEXTO}>
            <Texto valor={cinderela.texto} />
          </p>
        </section>

        <CartaoCapituloTeatro
          como="div"
          capitulo={proximo}
          iconeBotao={teatroValdemarDeOliveira.capitulos.iconeBotao}
          medidas={{
            cartao:
              "gap-5 px-3.5 md:h-53.5 md:justify-end md:gap-5.25 md:px-11",
            blocoTitulo: "self-stretch lg:w-86.5 lg:self-auto",
            titulo: "text-28 md:text-36 lg:text-40",
            texto: "lg:w-128.25",
            botao: "px-3.5 py-2 text-14 lg:px-6 lg:py-3 lg:text-22",
          }}
        />
      </main>
    </div>
  );
}
