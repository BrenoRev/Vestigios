import { useState } from "react";
import type { ConteudoTeatro } from "../../types/historias";
import {
  CartaoCapituloTeatro,
  type MedidasCartaoCapitulo,
} from "../ui/CartaoCapituloTeatro";
import { CartaoDepoimento } from "../ui/CartaoDepoimento";
import { EspacoReservado } from "../ui/EspacoReservado";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { PendenciaApuracao } from "../ui/PendenciaApuracao";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";
import { Texto } from "../ui/Texto";
import type { Imagem } from "../../types/content";

// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px).
const TEXTO =
  "font-public-sans text-16 leading-5.75 tracking-texto whitespace-pre-line text-pagina md:text-18 md:leading-6.5";
const TITULO = "font-newsreader leading-none font-semibold text-pagina";

// Passo do carrossel de depoimentos no Mobile e no Tablet: 256px de cartão + 28px de espaço. No Desktop os cartões formam uma grade de três colunas.
const PASSO_DO_CARROSSEL = 284;

const PONTOS_MARCOS = [
  "bg-ferrugem-600",
  "bg-marco-1980",
  "bg-marco-1982",
  "bg-marco-2015",
  "bg-marco-2024",
];
const ANOS_MARCOS = [
  "text-ferrugem-600",
  "text-marco-1980",
  "text-marco-1982",
  "text-marco-2015",
  "text-marco-2024",
];

// Na ordem das subpáginas em todos os tamanhos, embora o desenho do Mobile e do Tablet troque o segundo e o terceiro cartão: assim a tela segue a ordem do teclado e do leitor de tela.
const CARTOES_CAPITULO: MedidasCartaoCapitulo[] = [
  {
    cartao: "gap-5 px-4 md:px-11",
    blocoTitulo: "",
    titulo: "text-28 md:text-36",
    texto: "lg:w-136",
    botao: "px-3.5 py-2 text-16 lg:px-6 lg:py-3 lg:text-22",
  },
  {
    cartao: "gap-5.75 px-3.5 md:h-53.5 md:justify-end md:gap-5.25 md:px-11",
    blocoTitulo: "gap-2.75 md:gap-0",
    titulo: "text-24 md:text-36",
    texto: "lg:w-115",
    botao: "px-3.5 py-2 text-14 lg:px-6 lg:py-3 lg:text-22",
  },
  {
    cartao: "gap-5 px-3.5 md:h-53.5 md:justify-end md:gap-5.25 md:px-11",
    blocoTitulo: "",
    titulo: "text-28 md:text-36 lg:text-40",
    texto: "lg:w-127.25",
    botao: "px-3.5 py-2 text-14 lg:px-6 lg:py-3 lg:text-22",
  },
  {
    cartao: "gap-4 px-3.5 md:gap-10 md:px-11",
    blocoTitulo: "",
    titulo: "text-28 md:text-34 lg:text-36",
    texto: "",
    botao: "px-3.5 py-2 text-14 md:text-16 lg:px-6 lg:py-3 lg:text-22",
  },
];

interface TeatroValdemarDeOliveiraProps {
  conteudo: ConteudoTeatro;
}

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

export function TeatroValdemarDeOliveira({
  conteudo,
}: TeatroValdemarDeOliveiraProps) {
  const [depoimentoVisivel, setDepoimentoVisivel] = useState(0);
  const {
    capitulo,
    destaque,
    destaqueImagem,
    abertura,
    inauguracao,
    vozes,
    trajetoria,
    coxia,
    capitulos,
  } = conteudo;

  return (
    <section id={capitulo.alvo} className="overflow-hidden bg-fundo-teatro">
      <div className="mx-auto flex max-w-5xl flex-col gap-7 p-5.5 md:gap-11.25 md:p-12 lg:gap-14 lg:p-13">
        <div className="flex flex-col">
          <header className="flex flex-col gap-4">
            <Revelar>
              <RotuloCapitulo
                texto={capitulo.rotulo}
                classeTravessao=""
                className="text-20 text-pagina md:text-24 lg:text-28"
              />
            </Revelar>
            <Revelar ordem={1}>
              <h2 className={TITULO}>
                <span className="block text-36 md:text-48 lg:text-56">
                  {capitulo.titulo}
                </span>
                <span className="block text-32 md:text-44 lg:text-48">
                  {capitulo.subtitulo}
                </span>
              </h2>
            </Revelar>
            <p className="font-public-sans text-16 leading-5.75 tracking-texto text-pagina md:text-18 md:leading-6.5 lg:max-w-170">
              {capitulo.texto}
            </p>
          </header>

          <div className="mt-5.5 flex items-center gap-3 md:mt-4.5 lg:mt-9">
            <p className="flex-1 font-dm-serif-display text-20 leading-texto tracking-texto text-pagina italic md:w-86.25 md:flex-none md:text-24 lg:text-32">
              {destaque}
            </p>
            <EspacoReservado
              pendencia={destaqueImagem}
              className="h-7.75 w-9.75 shrink-0 md:h-15.25 md:w-auto md:flex-1 lg:hidden"
            />
          </div>

          <div className="mt-5.5 flex flex-col gap-3 md:flex-row lg:mt-10.75 lg:gap-9">
            <p className={`md:w-85.5 md:shrink-0 ${TEXTO}`}>
              <Texto valor={abertura.texto} />
            </p>
            <div className="flex flex-col gap-3.25 md:flex-1 lg:w-135.25 lg:flex-none">
              <Foto
                imagem={abertura.imagem}
                sizes="(min-width: 64rem) 541px, (min-width: 48rem) 336px, 316px"
                className="h-78.75 md:h-128.5"
              />
              <PendenciaApuracao
                texto={abertura.legenda}
                className="flex h-11.25 items-center lg:h-10.75"
              />
              {/* A rachadura começa logo abaixo da legenda e passa da coluna; a seção recorta o que sai da página. */}
              <div className="relative h-17 md:h-0">
                <ImagemResponsiva
                  imagem={abertura.rachadura}
                  sizes="(min-width: 64rem) 265px, (min-width: 48rem) 133px, 201px"
                  className="pointer-events-none absolute top-0 left-45.75 w-50.25 max-w-none md:top-14.5 md:left-61 md:w-33.25 lg:-top-6 lg:left-97.5 lg:w-66.25"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 lg:gap-9">
          <div className="hidden w-85.5 shrink-0 flex-col items-start gap-3.25 md:flex lg:w-90.5 lg:gap-4.75">
            <EspacoReservado
              pendencia={inauguracao.imagem}
              className="h-148 w-full lg:h-101.5"
            />
            <PendenciaApuracao
              texto={inauguracao.legenda}
              className="flex h-11.25 items-center lg:h-10.75"
            />
          </div>
          <p className={`flex-1 ${TEXTO}`}>
            <Texto valor={inauguracao.texto} />
          </p>
        </div>

        <section
          aria-labelledby="vozes-teatro"
          className="relative flex flex-col gap-9"
        >
          {/* O <picture> fica num contêiner absoluto para não virar item do flex e somar um espaço vazio. */}
          <div className="pointer-events-none absolute top-44 -left-18.5 w-213.5 lg:top-39 lg:-left-17.5 lg:w-265">
            <ImagemResponsiva
              imagem={vozes.papel}
              sizes="(min-width: 1024px) 1060px, 854px"
              className="w-full"
            />
          </div>
          <header className="relative flex flex-col items-center text-center md:gap-2.5 lg:gap-3.5">
            <h2
              id="vozes-teatro"
              className={`text-36 md:text-48 lg:text-54 ${TITULO}`}
            >
              {vozes.titulo}
            </h2>
            <p className="font-public-sans text-18 leading-texto tracking-texto text-pagina md:text-20 lg:w-138 lg:text-22">
              {vozes.texto}
            </p>
          </header>

          <div className="relative flex flex-col items-center gap-1.75">
            {/* Sem barra nem setas: o snap para em cada cartão, e o scroll-padding alinha o primeiro com a margem do conteúdo.
                Pelo teclado, o Tab passa pelo botão de cada cartão e o traz inteiro para a tela (useFocoNaNavegacao). */}
            <ul
              onScroll={(evento) => {
                setDepoimentoVisivel(
                  Math.round(
                    evento.currentTarget.scrollLeft / PASSO_DO_CARROSSEL,
                  ),
                );
              }}
              className="-mx-5.5 rolagem-oculta flex snap-x snap-mandatory scroll-px-5.5 gap-7 self-stretch overflow-x-auto px-5.5 pb-2 md:-mx-12 md:scroll-px-12 md:px-12 lg:mx-0 lg:grid lg:grid-cols-3 lg:justify-items-center lg:gap-y-9 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {vozes.depoimentos.map((depoimento) => (
                <li key={depoimento.nome} className="flex snap-start">
                  <CartaoDepoimento
                    depoimento={depoimento}
                    rotuloBotao={vozes.rotuloBotao}
                    rotuloFechar={vozes.rotuloFechar}
                  />
                </li>
              ))}
            </ul>
            <div aria-hidden className="flex items-end gap-1 lg:hidden">
              {vozes.depoimentos.map((depoimento, indice) => (
                <span
                  key={depoimento.nome}
                  className={`rounded-raio-cheio ${indice === depoimentoVisivel ? "size-2.25 bg-indicador-ativo" : "size-2 bg-indicador"}`}
                />
              ))}
            </div>
          </div>

          <div className="relative flex w-56.5 flex-col gap-4.5 self-center rounded-raio-2 bg-cartao-teatro p-5 text-ruina-600 shadow-elevado md:w-147 lg:self-start">
            <h3 className="font-newsreader text-24 leading-none font-semibold lg:text-28">
              {trajetoria.titulo}
            </h3>
            <ol className="relative flex flex-col gap-10.75 pt-3.75 pl-5.75 md:w-136.5 md:flex-row md:justify-between md:gap-0 md:pt-0 md:pl-0">
              <span
                aria-hidden
                className="absolute top-0 left-9.25 h-112.25 largura-1-5 bg-linear-to-t from-ferrugem-600 via-linha-tempo-meio via-54% to-linha-tempo-fim md:top-2 md:left-0 md:altura-1-5 md:w-full md:bg-linear-to-r"
              />
              {trajetoria.marcos.map((marco, indice) => (
                <li
                  key={marco.ano}
                  className="relative flex items-start md:flex-col md:items-center md:gap-1.5"
                >
                  <span
                    aria-hidden
                    className={`mt-1.5 mr-1.75 ml-2 size-4 shrink-0 rounded-raio-cheio md:m-0 ${PONTOS_MARCOS[indice] ?? ""}`}
                  />
                  <span className="flex flex-col gap-1.25 font-ibm-plex-mono tracking-texto md:items-center md:gap-0">
                    <span
                      className={`text-18 leading-6.5 font-bold ${ANOS_MARCOS[indice] ?? ""}`}
                    >
                      {marco.ano}
                    </span>
                    <span className="text-16 leading-5.75 md:text-14 md:leading-5">
                      {marco.rotulo}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <section
            aria-labelledby="coxia-teatro"
            className="relative flex flex-col gap-7 pt-9.25 md:flex-row md:items-end md:gap-14.25"
          >
            <div className="relative flex flex-col gap-4 md:w-97 md:shrink-0 lg:w-129">
              <h3
                id="coxia-teatro"
                className={`text-36 md:text-48 md:whitespace-pre-line lg:text-54 ${TITULO}`}
              >
                {coxia.titulo}
              </h3>
              <p className={`hidden lg:block ${TEXTO}`}>
                <Texto valor={coxia.texto} />
              </p>
              <p className={`lg:hidden ${TEXTO}`}>
                <Texto valor={coxia.textoTabletMobile} />
              </p>
            </div>
            {/* No Mobile a ilustração fica no fluxo, sob o texto, e passa 12px da coluna de cada lado de propósito (margem negativa em vez de largura fixa, que vazaria da tela abaixo de 360px); no Tablet e no Desktop ela flutua à direita e passa da borda. */}
            <div className="pointer-events-none -mx-3 -mt-6 md:absolute md:top-4.25 md:left-80.5 md:mx-0 md:mt-0 md:w-161.5 lg:-top-21.5 lg:left-109.5 lg:w-219.75">
              <ImagemResponsiva
                imagem={coxia.ilustracao}
                sizes="(min-width: 1024px) 879px, (min-width: 768px) 646px, 340px"
                className="w-full"
              />
            </div>
          </section>
        </section>

        <section
          aria-labelledby="capitulos-teatro"
          className="flex flex-col gap-10.5"
        >
          {/* O título só aparece no Desktop; no Mobile e no Tablet fica para o leitor de tela, que precisa do h2 antes dos cartões (h3). */}
          <h2
            id="capitulos-teatro"
            className={`sr-only text-center lg:not-sr-only lg:text-54 ${TITULO}`}
          >
            {capitulos.titulo}
          </h2>
          <ul className="flex flex-col gap-9 md:gap-11.25 lg:gap-10.5">
            {capitulos.lista.map((capitulo, indice) => {
              const medidas = CARTOES_CAPITULO[indice];
              return medidas ? (
                <CartaoCapituloTeatro
                  key={capitulo.rota}
                  capitulo={capitulo}
                  iconeBotao={capitulos.iconeBotao}
                  medidas={medidas}
                />
              ) : null;
            })}
          </ul>
        </section>
      </div>
    </section>
  );
}
