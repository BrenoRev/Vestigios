import type { ConteudoGuia } from "../../types/pagina-inicial";
import { CapituloGuia, type IdentificacaoCapitulo } from "../ui/CapituloGuia";
import { EspacoReservado } from "../ui/EspacoReservado";
import { EtapaTombamento } from "../ui/EtapaTombamento";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Texto } from "../ui/Texto";

interface GuiaTombamentoProps {
  conteudo: ConteudoGuia["tombamento"];
  capitulo: IdentificacaoCapitulo;
}

// No Desktop as etapas alternam de coluna, e as células vazias do frame têm 158px de altura.
const POSICAO_DAS_ETAPAS = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-2 lg:row-start-4",
];

// Peso, recuo e largura do texto de cada mudança no frame (no Desktop o texto passa da coluna de 380px).
// As três últimas têm a linha do título com 44px mesmo quando ele cabe numa linha; na quinta, o texto encosta nela.
const LINHA_DOS_EFEITOS = ["gap-2", "gap-2", "gap-2", "gap-2", "gap-0"];
const TITULO_DOS_EFEITOS = ["", "", "min-h-11", "min-h-11", "min-h-11"];

const TEXTO_DOS_EFEITOS = [
  "font-medium lg:w-105 lg:pl-13",
  "font-medium lg:w-96.75 lg:pl-11.5",
  "font-medium lg:w-103.5 lg:pl-11.5",
  "font-medium lg:w-99.75 lg:pl-11.5",
  "font-normal lg:w-105 lg:pl-13",
];

const SUBTITULO =
  "font-work-sans text-18 leading-texto font-medium tracking-texto text-tinta-600 md:text-25";

export function GuiaTombamento({ conteudo, capitulo }: GuiaTombamentoProps) {
  const { mudancas, funcionamento, destaque } = conteudo;

  return (
    <CapituloGuia
      capitulo={capitulo}
      cabecalho={conteudo.cabecalho}
      classeIntroducao="lg:max-w-174.75"
      classeLinha="gap-3"
      classeConteudo="gap-6 md:gap-10"
      classeCorpo="gap-6 md:gap-10"
      botaoNoMobile
    >
      {(botao) => (
        <>
          <h4 className={SUBTITULO}>
            <Texto valor={mudancas.titulo} />
          </h4>
          <ul className="flex flex-col gap-4 md:gap-5.75 lg:flex-row lg:flex-wrap lg:gap-x-15.75 lg:gap-y-14">
            {mudancas.efeitos.map((efeito, indice) => (
              <li
                key={indice}
                className={`flex flex-col lg:w-95 ${LINHA_DOS_EFEITOS[indice] ?? ""} ${indice === 4 ? "lg:-mt-3.75" : ""}`}
              >
                <div
                  className={`flex items-center gap-4 ${TITULO_DOS_EFEITOS[indice] ?? ""}`}
                >
                  <EspacoReservado
                    pendencia={efeito.icone}
                    className="size-6.25 shrink-0 md:size-7.5"
                  />
                  <h5 className="font-ibm-plex-mono text-18 leading-none font-semibold tracking-texto text-ferrugem-600 md:text-22">
                    <Texto valor={efeito.titulo} />
                  </h5>
                </div>
                <p
                  className={`font-public-sans text-16 leading-normal tracking-texto whitespace-pre-line text-tinta-600 md:pl-15 lg:whitespace-normal ${TEXTO_DOS_EFEITOS[indice] ?? ""}`}
                >
                  <Texto valor={efeito.texto} />
                </p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4.5 lg:gap-10">
            <div className="flex flex-col gap-3">
              <h4 className={SUBTITULO}>
                <Texto valor={funcionamento.titulo} />
              </h4>
              <p className="font-public-sans text-16 leading-texto font-normal tracking-texto text-tinta-600 md:text-18 lg:max-w-174.75">
                <Texto valor={funcionamento.introducao} />
              </p>
            </div>
            <div aria-hidden className="hidden h-3.25 lg:block" />
            <div className="relative">
              <ImagemResponsiva
                imagem={funcionamento.ilustracao}
                sizes="503px"
                className="pointer-events-none absolute -top-16.25 left-33 hidden w-125.75 max-w-none lg:block"
              />
              <ol className="relative flex flex-col gap-5 md:gap-2.5 md:p-2.5 lg:grid lg:grid-cols-2">
                {funcionamento.etapas.map((etapa, indice) => (
                  <EtapaTombamento
                    key={indice}
                    numero={indice + 1}
                    etapa={etapa}
                    classeEntrelinha={
                      indice === 0 ? "leading-none" : "leading-normal"
                    }
                    className={`lg:min-h-39.5 ${POSICAO_DAS_ETAPAS[indice] ?? ""}`}
                  />
                ))}
              </ol>
            </div>
          </div>

          {botao}

          <div className="flex justify-center pb-3 md:pb-0 lg:py-10">
            <div className="flex w-full flex-col items-center justify-center gap-3 rounded-raio-16 bg-branco/80 p-4 text-center shadow-cartao md:min-h-35.25 md:px-8 md:py-5.5 lg:min-h-0 lg:max-w-168.25">
              <h4 className="font-ibm-plex-mono text-14 leading-none font-semibold tracking-texto text-ferrugem-600 md:text-18 md:leading-compacto">
                <Texto valor={destaque.titulo} />
              </h4>
              <p className="font-public-sans text-12 leading-normal font-medium tracking-texto whitespace-pre-line text-tinta-600 md:text-16 md:whitespace-normal">
                <Texto valor={destaque.texto} />
              </p>
            </div>
          </div>
        </>
      )}
    </CapituloGuia>
  );
}
