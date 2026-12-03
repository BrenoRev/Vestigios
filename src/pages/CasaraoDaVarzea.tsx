import { BarraProgresso } from "../components/layout/BarraProgresso";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { EspacoReservado } from "../components/ui/EspacoReservado";
import { ImagemResponsiva } from "../components/ui/ImagemResponsiva";
import { Texto } from "../components/ui/Texto";
import { casaraoDaVarzea } from "../content/casarao-da-varzea";
import type { Imagem } from "../types/content";

const TITULO_BASE =
  "font-newsreader leading-none font-semibold whitespace-pre-line";
const TITULO = `${TITULO_BASE} text-pagina`;
const TAMANHO_TITULO = "text-28 md:text-36 lg:text-40";
const TITULO_SECAO =
  "font-newsreader text-36 leading-none font-semibold text-pagina md:text-48 lg:text-64";
// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px).
const TEXTO_BASE = "font-public-sans tracking-texto whitespace-pre-line";
const TEXTO = `${TEXTO_BASE} text-pagina`;
const TAMANHO_TEXTO = "text-16 leading-5.75 md:text-18 md:leading-6.5";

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

export function CasaraoDaVarzea() {
  const {
    cabecalho,
    villa,
    magitot,
    incendio,
    ilusao,
    movimento,
    marcas,
    decisao,
    revitalizacao,
    futuro,
  } = casaraoDaVarzea;
  const { mercado, estudos } = revitalizacao;

  return (
    <div className="bg-fundo-historia">
      <BarraProgresso />
      <main
        id="conteudo"
        className="mx-auto flex max-w-5xl flex-col gap-7 p-5.5 md:gap-12 md:p-12 lg:gap-11.5 lg:p-13"
      >
        <CabecalhoHistoria
          conteudo={cabecalho}
          classeEspaco="mt-7 md:mt-12 lg:mt-6"
        />

        <section className="flex flex-col gap-7 md:flex-row md:gap-9 lg:items-start lg:justify-between lg:gap-0">
          <div className="flex flex-col gap-7 md:flex-1 md:gap-10.5 lg:w-134 lg:flex-none lg:gap-5.5">
            <h2 className={`${TITULO} ${TAMANHO_TITULO}`}>{villa.titulo}</h2>
            <p className={`font-medium ${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={villa.texto} />
            </p>
          </div>
          <Foto
            imagem={villa.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
            className="h-62.5 md:h-auto md:flex-1 lg:h-95.5 lg:w-86.5 lg:flex-none"
          />
        </section>

        <div className="flex flex-col gap-6.5 md:flex-row md:gap-9">
          <p className={`font-normal md:flex-1 ${TEXTO} ${TAMANHO_TEXTO}`}>
            <Texto valor={magitot.texto} />
          </p>
          {/* No Mobile as fotos passam 5px da coluna de propósito; a margem negativa evita a largura fixa, que vazaria da tela abaixo de 360px. */}
          <div className="-mr-1.25 flex shrink-0 flex-col gap-4 md:mr-0 md:w-80.25 lg:w-86.5 lg:gap-4.25">
            {magitot.imagens.map((imagem) => (
              <EspacoReservado
                key={imagem.descricao}
                pendencia={imagem}
                className="h-30.75 md:h-auto md:flex-1 lg:h-41 lg:flex-none"
              />
            ))}
          </div>
        </div>

        <section className="flex flex-col gap-7 md:flex-row md:gap-10 lg:items-start lg:justify-between lg:gap-0">
          <Foto
            imagem={incendio.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 210px, 316px"
            className="order-2 h-29.25 md:order-none md:h-auto md:w-52.5 md:shrink-0 md:self-stretch lg:h-100.5 lg:w-86.5 lg:self-auto"
          />
          <div className="flex flex-col gap-5.5 md:flex-1 lg:w-134 lg:flex-none">
            <h2 className={`${TITULO} ${TAMANHO_TITULO}`}>{incendio.titulo}</h2>
            <p className={`font-medium ${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={incendio.texto} />
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-10 md:flex-row lg:items-start lg:justify-between lg:gap-0">
          {/* No Mobile a imagem passa 2px da coluna de propósito, com margem negativa pelo mesmo motivo das fotos acima. */}
          <Foto
            imagem={ilusao.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 210px, 318px"
            className="order-2 -mr-0.5 h-50 md:order-none md:mr-0 md:h-auto md:w-52.5 md:shrink-0 md:self-stretch lg:h-155.75 lg:w-86.5 lg:self-auto"
          />
          <div className="flex flex-col gap-5.5 md:flex-1 lg:w-134 lg:flex-none">
            <h2 className={`${TITULO} ${TAMANHO_TITULO}`}>{ilusao.titulo}</h2>
            <p className={`font-medium ${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={ilusao.texto} />
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-7 md:gap-12 lg:gap-11.5">
          <div className="flex flex-col gap-2.5 md:gap-espaco-2">
            <h2
              className={`text-center text-ruina-100 ${TITULO_BASE} ${TAMANHO_TITULO}`}
            >
              {movimento.titulo}
            </h2>
            <div className="flex h-78.75 gap-1 md:justify-center md:gap-9">
              <EspacoReservado
                pendencia={movimento.galeria[0]}
                className="hidden w-27.5 shrink-0 md:block"
              />
              <Foto
                imagem={movimento.galeria[1]}
                sizes="(min-width: 64rem) 628px, (min-width: 48rem) 372px, 210px"
                className="w-52.5 shrink-0 md:w-93 lg:w-157"
              />
              <EspacoReservado
                pendencia={movimento.galeria[2]}
                className="flex-1 md:w-27.5 md:flex-none"
              />
            </div>
          </div>
          <div className="flex flex-col gap-espaco-6 md:flex-row md:gap-espaco-6 lg:gap-11.5">
            <p
              className={`font-medium text-ruina-100 md:w-104.25 md:shrink-0 ${TEXTO_BASE} ${TAMANHO_TEXTO}`}
            >
              <Texto valor={movimento.texto} />
            </p>
            <EspacoReservado
              pendencia={movimento.imagem}
              className="h-57.5 md:h-auto md:flex-1"
            />
          </div>
        </section>

        <section className="flex flex-col gap-8.25 md:flex-row lg:items-start lg:justify-between lg:gap-0">
          <div className="flex flex-col gap-5.5 md:w-103.25 md:shrink-0 lg:w-134">
            <h2 className={`text-28 md:text-40 ${TITULO}`}>{marcas.titulo}</h2>
            <p className={`font-medium ${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={marcas.texto} />
            </p>
          </div>
          <Foto
            imagem={marcas.imagem}
            sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
            className="h-52 md:h-auto md:flex-1 lg:h-93.5 lg:w-86.5 lg:flex-none"
          />
        </section>

        {/* No Mobile a proposta do movimento (em 18px) vem antes do texto de 2020 e da imagem. */}
        <section className="flex flex-col gap-espaco-2 md:gap-5.5">
          {/* No Tablet o título de 72px fica numa caixa de 80px. */}
          <h2
            className={`md:w-100 md:pb-espaco-2 lg:w-134 lg:pb-0 ${TITULO} ${TAMANHO_TITULO}`}
          >
            {decisao.titulo}
          </h2>
          <div className="contents md:flex md:gap-12">
            <div className="contents md:flex md:w-82.75 md:shrink-0 md:flex-col md:gap-3.75 lg:w-112.5">
              <p
                className={`order-2 font-medium md:order-none ${TEXTO} ${TAMANHO_TEXTO}`}
              >
                <Texto valor={decisao.texto} />
              </p>
              <EspacoReservado
                pendencia={decisao.imagem}
                className="order-3 mt-3.5 h-42.25 md:order-none md:mt-0 md:h-auto md:flex-1 lg:h-34.5 lg:flex-none"
              />
            </div>
            <p
              className={`order-1 text-18 leading-6.5 font-medium md:order-none md:flex-1 ${TEXTO}`}
            >
              <Texto valor={decisao.proposta} />
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-espaco-4">
          <h2 className={TITULO_SECAO}>{revitalizacao.titulo}</h2>
          <div className="flex flex-col gap-5.5 md:flex-row md:gap-10.75 lg:items-start lg:justify-between lg:gap-0">
            <div className="flex flex-col gap-5.5 md:w-104.75 md:shrink-0 lg:w-134">
              <h3 className={`${TITULO} ${TAMANHO_TITULO}`}>
                {mercado.titulo}
              </h3>
              <p className={`font-medium ${TEXTO} ${TAMANHO_TEXTO}`}>
                <Texto valor={mercado.texto} />
              </p>
            </div>
            <div className="flex flex-col gap-3.5 md:flex-1 md:justify-end lg:w-86.5 lg:flex-none">
              <EspacoReservado
                pendencia={mercado.imagens[0]}
                className="h-41 md:h-58 lg:h-70.5"
              />
              <Foto
                imagem={mercado.imagens[1]}
                sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
                className="h-41 md:h-61.5 lg:h-75"
              />
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-6.25 md:gap-5.5">
          <h3 className={`${TITULO} ${TAMANHO_TITULO}`}>{estudos.titulo}</h3>
          <div className="flex flex-col gap-5.5 md:flex-row md:gap-11">
            <EspacoReservado
              pendencia={estudos.imagem}
              className="order-2 h-49.25 md:order-none md:h-auto md:w-86.5 md:shrink-0"
            />
            <p className={`font-medium md:flex-1 ${TEXTO} ${TAMANHO_TEXTO}`}>
              <Texto valor={estudos.texto} />
            </p>
          </div>
        </div>

        <section className="flex flex-col gap-7 md:gap-espaco-4">
          <h2 className={TITULO_SECAO}>
            {futuro.titulo.map((linha, indice) => (
              <span key={linha} className="md:block">
                {indice > 0 && " "}
                {linha}
              </span>
            ))}
          </h2>
          <div className="flex flex-col gap-5.5 md:flex-row md:gap-4.75 lg:items-start lg:justify-between lg:gap-0">
            <div className="flex flex-col gap-5.5 md:w-108 md:shrink-0 lg:w-134">
              {/* Repete o h2 logo acima: fica só na tela, fora da leitura e da lista de títulos do leitor de tela. */}
              <p
                aria-hidden
                className={`hidden md:block ${TITULO} ${TAMANHO_TITULO}`}
              >
                {futuro.subtitulo}
              </p>
              <p className={`font-medium ${TEXTO} ${TAMANHO_TEXTO}`}>
                <Texto valor={futuro.texto} />
              </p>
            </div>
            <div className="flex flex-col gap-5 md:flex-1 md:justify-between lg:w-86.5 lg:flex-none lg:self-stretch">
              <Foto
                imagem={futuro.imagens[0]}
                sizes="(min-width: 64rem) 346px, (min-width: 48rem) 336px, 316px"
                className="h-41 md:h-110.75 lg:h-86.75"
              />
              <EspacoReservado
                pendencia={futuro.imagens[1]}
                className="h-41 md:h-112.75 lg:h-92.25"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
