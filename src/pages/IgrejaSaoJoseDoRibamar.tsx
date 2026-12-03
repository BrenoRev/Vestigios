import { BarraProgresso } from "../components/layout/BarraProgresso";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { EspacoReservado } from "../components/ui/EspacoReservado";
import { ImagemResponsiva } from "../components/ui/ImagemResponsiva";
import { Texto } from "../components/ui/Texto";
import { igrejaSaoJoseDoRibamar } from "../content/igreja-sao-jose-do-ribamar";
import type { Imagem } from "../types/content";

const TITULO_BASE =
  "font-newsreader leading-none font-semibold whitespace-pre-line";
const TITULO = `${TITULO_BASE} text-pagina`;
const TAMANHO_TITULO = "text-28 md:text-36 lg:text-40";
const TITULO_SECAO =
  "font-newsreader text-36 leading-none font-semibold text-pagina md:text-48 lg:text-64";
// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px).
const TEXTO_BASE =
  "font-public-sans font-medium tracking-texto whitespace-pre-line";
const TEXTO = `${TEXTO_BASE} text-pagina`;
const TAMANHO_TEXTO = "text-16 leading-5.75 md:text-18 md:leading-6.5";

// Ordem e textos dos blocos seguem o Tablet e o Desktop em todos os tamanhos; a seção `movimento`, que o desenho repete nesses tamanhos, entra uma vez.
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
    </div>
  );
}

export function IgrejaSaoJoseDoRibamar() {
  const {
    cabecalho,
    origem,
    significado,
    irmandade,
    estrutura,
    fachada,
    rota,
    movimento,
    restauracao,
    curiosa,
    futuro,
  } = igrejaSaoJoseDoRibamar;
  const { cotidiano, deterioracao } = movimento;
  const { investimento, importancia } = restauracao;
  const { nome, degraus } = curiosa;

  return (
    <div className="bg-fundo-historia">
      <BarraProgresso />
      <main
        id="conteudo"
        className="mx-auto flex max-w-5xl flex-col gap-9 p-5.5 md:gap-12 md:p-12 lg:gap-14 lg:p-13"
      >
        <CabecalhoHistoria
          conteudo={cabecalho}
          classeEspaco="mt-9 md:mt-12 lg:mt-6"
        />

        <section className="flex flex-col gap-7 md:flex-row md:gap-9 lg:items-start lg:justify-between lg:gap-0">
          <div className="flex flex-col gap-7 md:flex-1 md:gap-10.5 lg:w-134 lg:flex-none lg:gap-5.5">
            <h2 className={`${TITULO} ${TAMANHO_TITULO}`}>{origem.titulo}</h2>
            <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={origem.texto} />
            </p>
          </div>
          <Foto
            imagem={origem.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
            className="h-62.5 md:h-auto md:flex-1 lg:h-116.5 lg:w-86.5 lg:flex-none"
          />
        </section>

        <section className="flex flex-col gap-7 md:flex-row md:gap-10 lg:items-start lg:justify-between lg:gap-0">
          <div className="flex flex-col gap-5.5 md:flex-1 lg:w-134 lg:flex-none">
            <h2 className={`${TITULO} ${TAMANHO_TITULO}`}>
              {significado.titulo}
            </h2>
            <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={significado.texto} />
            </p>
          </div>
          <Foto
            imagem={significado.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
            className="h-73.25 md:h-auto md:w-52.5 md:shrink-0 lg:h-90.5 lg:w-86.5"
          />
        </section>

        <section className="flex flex-col gap-10 md:flex-row lg:items-start lg:justify-between lg:gap-0">
          {/* No Mobile a foto passa 2px da coluna de propósito; a margem negativa evita a largura fixa, que vazaria da tela abaixo de 360px. */}
          <Foto
            imagem={irmandade.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
            className="order-2 -mr-0.5 h-50 md:order-none md:mr-0 md:h-auto md:w-52.5 md:shrink-0 md:self-stretch lg:h-155.75 lg:w-86.5 lg:self-auto"
          />
          <div className="flex flex-col gap-5.5 md:flex-1 lg:w-134 lg:flex-none">
            <h2 className={`${TITULO} ${TAMANHO_TITULO}`}>
              {irmandade.titulo}
            </h2>
            <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={irmandade.texto} />
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-espaco-4 text-ruina-100 lg:gap-9">
          <div className="flex flex-col items-center gap-espaco-4 text-center lg:gap-7.75">
            <hgroup>
              <h2 className={`text-ruina-100 ${TITULO_BASE} ${TAMANHO_TITULO}`}>
                {estrutura.titulo}
              </h2>
              <p className="font-space-grotesk text-18 leading-none font-bold md:text-24 lg:text-28">
                {estrutura.subtitulo}
              </p>
            </hgroup>
            <p className={`text-ruina-100 ${TEXTO_BASE} ${TAMANHO_TEXTO}`}>
              {estrutura.introducao}
            </p>
          </div>
          <div className="flex flex-col gap-5.75 md:flex-row lg:gap-11.5">
            <p
              className={`order-2 w-78 max-w-full self-end text-ruina-100 md:order-none md:shrink-0 md:self-auto lg:w-104.25 ${TEXTO_BASE} ${TAMANHO_TEXTO}`}
            >
              <Texto valor={estrutura.texto} />
            </p>
            <EspacoReservado
              pendencia={estrutura.imagem}
              className="h-72.25 md:h-auto md:flex-1"
            />
          </div>
        </section>

        <section className="flex flex-col gap-8.25 md:flex-row lg:items-start lg:justify-between lg:gap-0">
          <div className="flex flex-col gap-5.5 md:w-103.25 md:shrink-0 lg:w-134">
            <h2 className={`text-28 md:text-40 ${TITULO}`}>{fachada.titulo}</h2>
            <p className={`text-16 leading-5.75 ${TEXTO}`}>
              <Texto valor={fachada.texto} />
            </p>
          </div>
          <Foto
            imagem={fachada.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
            className="h-52 md:h-auto md:flex-1 lg:h-93.5 lg:w-86.5 lg:flex-none"
          />
        </section>

        <section className="flex flex-col gap-espaco-4">
          <h2 className={TITULO_SECAO}>{rota.titulo}</h2>
          <div className="flex flex-col md:flex-row md:gap-10.75 lg:justify-between lg:gap-0">
            <div className="flex flex-col gap-5.5 md:w-104.75 md:shrink-0 lg:w-134">
              <h3
                className={`md:w-167.5 lg:w-229.75 ${TITULO} ${TAMANHO_TITULO}`}
              >
                {rota.subtitulo}
              </h3>
              <div className="flex flex-col gap-5.5 md:gap-6.5">
                {rota.partes.map((parte, indice) => (
                  <div key={indice} className="contents">
                    <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
                      <Texto valor={parte} />
                    </p>
                    <Foto
                      imagem={rota.imagens[indice] ?? rota.imagens[0]}
                      sizes="316px"
                      className="h-41 md:hidden"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden md:flex md:flex-1 md:flex-col md:justify-end md:gap-3.5 lg:w-86.5 lg:flex-none lg:gap-5">
              <Foto
                imagem={rota.imagens[0]}
                sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
                className="md:h-63 lg:h-50.25"
              />
              <Foto
                imagem={rota.imagens[1]}
                sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
                className="md:h-63 lg:h-53.5"
              />
              <Foto
                imagem={rota.imagens[2]}
                sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
                className="md:h-67 lg:h-53.5"
              />
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5.5 md:gap-9 lg:gap-14">
          <div className="flex flex-col gap-5.5 md:gap-9 lg:gap-espaco-4">
            <h2 className={TITULO_SECAO}>{movimento.titulo}</h2>
            <div className="flex flex-col gap-5.5 md:flex-row md:items-end md:justify-end md:gap-4.75 lg:justify-between lg:gap-0">
              <div className="flex flex-col gap-5.5 md:w-108 lg:w-134">
                <h3 className={`${TITULO} ${TAMANHO_TITULO}`}>
                  {cotidiano.titulo}
                </h3>
                <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
                  <Texto valor={cotidiano.texto} />
                </p>
              </div>
              <div className="flex flex-col md:w-52.5 md:gap-11.25 lg:w-86.5 lg:gap-5">
                <Foto
                  imagem={cotidiano.imagens[0]}
                  sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
                  className="h-41 md:h-82 lg:h-66.25"
                />
                <Foto
                  imagem={cotidiano.imagens[1]}
                  sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
                  className="hidden md:block md:h-82 lg:h-70.25"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5.5 lg:flex-row lg:items-end lg:justify-between">
            <div className="contents lg:-ml-px lg:flex lg:w-138.25 lg:flex-col lg:gap-5.5">
              {/* No Tablet o título de 36px fica numa caixa de 40px. */}
              <h3 className={`md:pb-1 lg:pb-0 ${TITULO} ${TAMANHO_TITULO}`}>
                {deterioracao.titulo}
              </h3>
              <div className="flex flex-col gap-5.5 md:flex-row md:items-end lg:contents">
                <p
                  className={`md:w-109.75 md:shrink-0 lg:w-auto ${TEXTO} ${TAMANHO_TEXTO}`}
                >
                  <Texto valor={deterioracao.texto} />
                </p>
                <EspacoReservado
                  pendencia={deterioracao.imagem}
                  className="h-41 md:h-162.5 md:w-52.5 md:shrink-0 lg:hidden"
                />
              </div>
            </div>
            <EspacoReservado
              pendencia={deterioracao.imagem}
              className="hidden lg:block lg:h-70.25 lg:w-86.5"
            />
          </div>
        </section>

        <section className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-espaco-4">
          <h2 className={TITULO_SECAO}>{restauracao.titulo}</h2>
          <div className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-10">
            <div className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-5.5">
              <h3
                className={`md:w-109.5 lg:w-auto ${TITULO} ${TAMANHO_TITULO}`}
              >
                {investimento.titulo}
              </h3>
              <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
                <Texto valor={investimento.texto} />
              </p>
            </div>
            <div className="flex flex-col gap-5.5 md:gap-6">
              <h3 className={`text-28 md:text-36 lg:w-128.25 ${TITULO}`}>
                {importancia.titulo}
              </h3>
              <div className="flex flex-col gap-5.5 md:flex-row md:gap-9">
                <p
                  className={`md:flex-1 lg:w-129.75 lg:flex-none ${TEXTO} ${TAMANHO_TEXTO}`}
                >
                  <Texto valor={importancia.texto} />
                </p>
                <Foto
                  imagem={importancia.imagem}
                  sizes="(min-width: 64rem) 365px, (min-width: 48rem) 336px, 316px"
                  className="h-41 md:h-auto md:w-87 md:shrink-0 lg:h-83 lg:w-91.25 lg:self-start"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-espaco-4">
          <h2 className={TITULO_SECAO}>{curiosa.titulo}</h2>
          <div className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-10">
            <div className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-5.5">
              <h3 className={`${TITULO} ${TAMANHO_TITULO}`}>{nome.titulo}</h3>
              <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
                <Texto valor={nome.texto} />
              </p>
            </div>
            <div className="flex flex-col gap-5.5 md:gap-6">
              <h3 className={`text-28 md:text-36 lg:w-128.25 ${TITULO}`}>
                {degraus.titulo}
              </h3>
              <div className="flex flex-col gap-5.5 md:flex-row md:gap-9">
                <p
                  className={`md:flex-1 lg:w-129.75 lg:flex-none ${TEXTO} ${TAMANHO_TEXTO}`}
                >
                  <Texto valor={degraus.texto} />
                </p>
                <Foto
                  imagem={degraus.imagem}
                  sizes="(min-width: 64rem) 365px, (min-width: 48rem) 336px, 316px"
                  className="h-41 md:h-auto md:w-87 md:shrink-0 lg:w-91.25"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-espaco-4">
          <h2 className={`text-center ${TITULO_SECAO}`}>{futuro.titulo}</h2>
          <div className="flex flex-col gap-5.5 md:gap-5.75 lg:gap-5.5">
            <p className={`${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={futuro.texto} />
            </p>
            <Foto
              imagem={futuro.imagem}
              sizes="(min-width: 64rem) 920px, (min-width: 48rem) 672px, 316px"
              className="h-66.25 lg:h-108.25"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
