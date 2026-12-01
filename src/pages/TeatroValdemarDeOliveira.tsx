import { useState } from "react";
import { Botao } from "../components/ui/Botao";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { CartaoDepoimento } from "../components/ui/CartaoDepoimento";
import { EspacoReservado } from "../components/ui/EspacoReservado";
import { ImagemResponsiva } from "../components/ui/ImagemResponsiva";
import { PendenciaApuracao } from "../components/ui/PendenciaApuracao";
import { Texto } from "../components/ui/Texto";
import { teatroValdemarDeOliveira } from "../content/teatro-valdemar-de-oliveira";

// O Figma arredonda a entrelinha de 145% para pixel inteiro (23px em 16px, 26px em 18px).
const TEXTO =
  "font-public-sans text-16 leading-5.75 tracking-texto whitespace-pre-line text-pagina md:text-18 md:leading-6.5";
const TITULO = "font-newsreader leading-none font-semibold text-pagina";

// Passo do carrossel de depoimentos no Mobile e no Tablet: 256px de cartão + 28px de espaço.
const PASSO_DO_CARROSSEL = 284;

// No Mobile o frame varia de um cartão de depoimento para outro: papel em 14px no primeiro; fundo, nome e botão do Tablet no terceiro.
const CARTOES_DEPOIMENTO = [
  { classePapel: "text-14 md:text-16" },
  {},
  {
    classeCartao: "bg-cartao-teatro-claro md:bg-cartao-teatro",
    classeNome: "text-28 lg:text-32",
    classeBotao: "px-3.5 py-2 text-16 lg:text-14",
  },
];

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

// Uma entrada por cartão, na ordem do conteúdo (a do Desktop): o Tablet e o Mobile trocam o segundo e o terceiro de lugar, e cada cartão tem medidas e variante de botão próprias no frame.
const CARTOES_CAPITULO = [
  {
    cartao: "gap-5 px-4 md:px-11",
    blocoTitulo: "",
    titulo: "text-28 md:text-36",
    texto: "lg:w-136",
    botao: "px-3.5 py-2 text-16 lg:px-6 lg:py-3 lg:text-22",
  },
  {
    cartao:
      "order-3 gap-5.75 px-3.5 md:h-53.5 md:justify-end md:gap-5.25 md:px-11 lg:order-2",
    blocoTitulo: "gap-2.75 md:gap-0",
    titulo: "text-24 md:text-36",
    texto: "lg:w-115",
    botao: "px-3.5 py-2 text-14 lg:px-6 lg:py-3 lg:text-22",
  },
  {
    cartao:
      "order-2 gap-5 px-3.5 md:h-53.5 md:justify-end md:gap-5.25 md:px-11 lg:order-3",
    blocoTitulo: "",
    titulo: "text-28 md:text-36 lg:text-40",
    texto: "lg:w-127.25",
    botao: "px-3.5 py-2 text-14 lg:px-6 lg:py-3 lg:text-22",
  },
  {
    cartao: "order-4 gap-4 px-3.5 md:gap-10 md:px-11",
    blocoTitulo: "",
    titulo: "text-28 md:text-34 lg:text-36",
    texto: "",
    botao: "px-3.5 py-2 text-14 md:text-16 lg:px-6 lg:py-3 lg:text-22",
  },
];

export function TeatroValdemarDeOliveira() {
  const [depoimentoVisivel, setDepoimentoVisivel] = useState(0);
  const {
    cabecalho,
    destaque,
    destaqueImagem,
    abertura,
    inauguracao,
    vozes,
    trajetoria,
    coxia,
    capitulos,
  } = teatroValdemarDeOliveira;

  return (
    <div
      id="teatro-valdemar-de-oliveira"
      className="overflow-hidden bg-fundo-teatro"
    >
      <main className="mx-auto flex max-w-5xl flex-col gap-7 p-5.5 md:gap-11.25 md:p-12 lg:gap-14 lg:p-13">
        <div className="flex flex-col">
          <CabecalhoHistoria
            conteudo={cabecalho}
            classeEspaco="mt-7 md:mt-11.25 lg:mt-6"
            classeRetornar="top-5.5 md:-top-1 lg:-top-2"
            classeTrilha="h-22.5 text-11-5 md:h-15.75 md:text-14 lg:h-13.5 lg:text-16"
            classeTitulo="text-36 md:text-48 lg:text-64"
            classeSubtitulo="-mt-0.25 text-32 md:text-44 md:whitespace-pre-wrap lg:-mt-0.5 lg:text-54"
          />

          {/* No Desktop a citação fica fora do frame do título e é recortada; o Tablet e o Mobile a mostram. */}
          <div className="mt-2.25 flex items-center gap-3 md:mt-4.5 lg:hidden">
            <p className="flex-1 font-dm-serif-display text-20 leading-texto tracking-texto text-pagina italic md:w-86.25 md:flex-none md:text-24">
              {destaque}
            </p>
            <EspacoReservado
              pendencia={destaqueImagem}
              className="h-7.75 w-9.75 shrink-0 md:h-15.25 md:w-auto md:flex-1"
            />
          </div>

          <div className="mt-5.5 flex flex-col gap-3 md:flex-row lg:mt-10.75 lg:gap-9">
            <p className={`md:w-85.5 md:shrink-0 ${TEXTO}`}>
              <Texto valor={abertura.texto} />
            </p>
            <div className="flex flex-col gap-3.25 md:flex-1 lg:w-135.25 lg:flex-none">
              <EspacoReservado
                pendencia={abertura.imagem}
                className="h-78.75 md:h-128.5"
              />
              <EspacoReservado
                pendencia={abertura.faixa}
                className="h-17 lg:w-90.5"
              />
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
            <ul
              onScroll={(evento) => {
                setDepoimentoVisivel(
                  Math.round(
                    evento.currentTarget.scrollLeft / PASSO_DO_CARROSSEL,
                  ),
                );
              }}
              className="-mx-5.5 rolagem-oculta flex gap-7 self-stretch overflow-x-auto px-5.5 pb-2 md:-mx-12 md:px-12 lg:mx-0 lg:justify-between lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {vozes.depoimentos.map((depoimento, indice) => (
                <li key={depoimento.nome} className="flex">
                  <CartaoDepoimento
                    depoimento={depoimento}
                    rotuloBotao={vozes.rotuloBotao}
                    rotuloFechar={vozes.rotuloFechar}
                    {...CARTOES_DEPOIMENTO[indice]}
                  />
                </li>
              ))}
            </ul>
            <div aria-hidden className="flex items-end gap-1 lg:hidden">
              {vozes.depoimentos.map((depoimento, indice) => (
                <span
                  key={depoimento.nome}
                  className={`rounded-raio-cheio ${indice === depoimentoVisivel ? "size-2.25 bg-indicador-ativo" : "size-2 bg-indicador"} ${indice === 2 ? "md:hidden" : ""}`}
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
            {/* No Mobile o desenho fica no fluxo, sob o texto; no Tablet e no Desktop ele flutua à direita e passa da borda, como no frame. */}
            <div className="pointer-events-none -mt-6 -ml-3 w-85 md:absolute md:top-4.25 md:left-80.5 md:mt-0 md:ml-0 md:w-161.5 lg:-top-21.5 lg:left-109.5 lg:w-219.75">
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
          <h2
            id="capitulos-teatro"
            className={`hidden text-center lg:block lg:text-54 ${TITULO}`}
          >
            {capitulos.titulo}
          </h2>
          <ul className="flex flex-col gap-9 md:gap-11.25 lg:gap-10.5">
            {capitulos.lista.map((capitulo, indice) => {
              const medidas = CARTOES_CAPITULO[indice];
              return (
                <li
                  key={capitulo.rota}
                  className={`relative flex flex-col items-center overflow-hidden rounded-raio-16 py-7.5 text-center text-pagina shadow-elevado lg:h-52.25 lg:flex-row lg:items-end lg:justify-between lg:gap-4.5 lg:text-left ${medidas?.cartao ?? ""}`}
                >
                  <div className="absolute inset-0">
                    <ImagemResponsiva
                      imagem={capitulo.fundo.mobile}
                      sizes="316px"
                      className="absolute inset-0 size-full object-fill md:hidden"
                    />
                    <ImagemResponsiva
                      imagem={capitulo.fundo.tablet}
                      sizes="672px"
                      className="absolute inset-0 hidden size-full object-fill md:block lg:hidden"
                    />
                    <ImagemResponsiva
                      imagem={capitulo.fundo.desktop}
                      sizes="920px"
                      className="absolute inset-0 hidden size-full object-fill lg:block"
                    />
                  </div>
                  <div
                    className={`relative flex flex-col ${medidas?.blocoTitulo ?? ""}`}
                  >
                    <h3 className={`${medidas?.titulo ?? ""} ${TITULO}`}>
                      <span className="lg:hidden">
                        {capitulo.tituloTabletMobile ?? capitulo.titulo}
                      </span>
                      <span className="hidden lg:inline">
                        {capitulo.titulo}
                      </span>
                    </h3>
                    <p
                      className={`font-public-sans text-16 leading-5.75 tracking-texto md:text-18 md:leading-6.5 ${medidas?.texto ?? ""}`}
                    >
                      {capitulo.texto}
                    </p>
                  </div>
                  <span className="relative shrink-0">
                    <span className="lg:hidden">
                      <Botao
                        rotulo={capitulo.botaoTabletMobile ?? capitulo.botao}
                        tema="F"
                        classeTamanho={medidas?.botao}
                        icone={capitulos.iconeBotao}
                        rota={capitulo.rota}
                      />
                    </span>
                    <span className="hidden lg:inline">
                      <Botao
                        rotulo={capitulo.botao}
                        tema="F"
                        classeTamanho={medidas?.botao}
                        icone={capitulos.iconeBotao}
                        rota={capitulo.rota}
                      />
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
}
