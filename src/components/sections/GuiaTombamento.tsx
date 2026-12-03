import type { ConteudoGuia } from "../../types/pagina-inicial";
import { CaminhoTombamento } from "../ui/CaminhoTombamento";
import { CapituloGuia, type IdentificacaoCapitulo } from "../ui/CapituloGuia";
import { Icone } from "../ui/Icone";
import { Texto } from "../ui/Texto";

interface GuiaTombamentoProps {
  conteudo: ConteudoGuia["tombamento"];
  capitulo: IdentificacaoCapitulo;
}

// A segunda e a terceira mudanças têm a linha do título com 44px mesmo quando ele cabe numa linha; na terceira, o texto encosta nela.
const LINHA_DOS_EFEITOS = ["gap-2", "gap-2", "gap-0"];
const TITULO_DOS_EFEITOS = ["", "min-h-11", "min-h-11"];

// Peso, recuo e largura variam entre os itens de propósito; no Desktop o texto passa da coluna de 380px.
const TEXTO_DOS_EFEITOS = [
  "font-medium",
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
      {(botao, aberto) => (
        <>
          <h4 className={SUBTITULO}>
            <Texto valor={mudancas.titulo} />
          </h4>
          <ul className="flex flex-col gap-4 md:gap-5.75 lg:flex-row lg:flex-wrap lg:gap-x-15.75 lg:gap-y-14">
            {mudancas.efeitos.map((efeito, indice) => (
              <li
                key={indice}
                className={`flex flex-col lg:w-95 ${LINHA_DOS_EFEITOS[indice] ?? ""} ${indice === 2 ? "lg:-mt-3.75" : ""}`}
              >
                {/* Sem título, o texto vai ao lado do ícone, no lugar dele. */}
                <div
                  className={`flex gap-4 ${efeito.titulo ? `items-center ${TITULO_DOS_EFEITOS[indice] ?? ""}` : "items-start"}`}
                >
                  <Icone
                    src={efeito.icone}
                    className="size-6.25 shrink-0 text-tinta-600 md:size-7.5"
                  />
                  {efeito.titulo ? (
                    <h5 className="font-ibm-plex-mono text-18 leading-none font-semibold tracking-texto text-ferrugem-600 md:text-22">
                      <Texto valor={efeito.titulo} />
                    </h5>
                  ) : (
                    <p
                      className={`font-public-sans text-16 leading-normal tracking-texto text-tinta-600 ${TEXTO_DOS_EFEITOS[indice] ?? ""}`}
                    >
                      <Texto valor={efeito.texto} />
                    </p>
                  )}
                </div>
                {efeito.titulo ? (
                  <p
                    className={`font-public-sans text-16 leading-normal tracking-texto whitespace-pre-line text-tinta-600 md:pl-15 lg:whitespace-normal ${TEXTO_DOS_EFEITOS[indice] ?? ""}`}
                  >
                    <Texto valor={efeito.texto} />
                  </p>
                ) : null}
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
            {/* O useScroll mede a posição do caminho ao montar e, com o capítulo fechado, o caminho
                não tem layout: remontar ao abrir evita medir a página a cada quadro. */}
            <CaminhoTombamento
              key={aberto ? "aberto" : "fechado"}
              etapas={funcionamento.etapas}
              ilustracao={funcionamento.ilustracao}
            />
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
