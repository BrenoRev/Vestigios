import type { ConteudoGuia } from "../../types/pagina-inicial";
import { CapituloGuia, type IdentificacaoCapitulo } from "../ui/CapituloGuia";
import { Estatistica } from "../ui/Estatistica";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { PendenciaApuracao } from "../ui/PendenciaApuracao";
import { Texto } from "../ui/Texto";

interface GuiaPanoramaProps {
  conteudo: ConteudoGuia["panorama"];
  capitulo: IdentificacaoCapitulo;
}

const LARGURAS_PROTEGIDOS = ["w-30.25 md:w-59", "w-25.5 md:w-50"];
const LARGURAS_FORA_DA_CONTA = ["md:w-55.5 lg:w-76.5", "md:w-55.5 lg:w-67.5"];

const TITULO =
  "font-work-sans text-18 leading-texto font-bold tracking-texto text-tinta-600 md:text-25";
const TEXTO =
  "font-public-sans text-16 leading-texto font-normal tracking-texto text-tinta-600 md:text-18";
const NUMERO = "text-36 md:text-44";
const LEGENDA = "mt-3 text-14 md:text-18";

export function GuiaPanorama({ conteudo, capitulo }: GuiaPanoramaProps) {
  const { protegidos, foraDaConta, custo } = conteudo;

  return (
    <CapituloGuia
      capitulo={capitulo}
      cabecalho={conteudo.cabecalho}
      totalNoMobile
      classeLinha="gap-5.5"
      classeConteudo="gap-4.75 md:gap-8"
      classeCorpo="gap-9"
    >
      {() => (
        <>
          <div className="flex flex-col gap-4 md:gap-6.5">
            <h4 className={TITULO}>{protegidos.titulo}</h4>
            <div className="flex gap-7 md:gap-27.25">
              {protegidos.estatisticas.map((dado, indice) => (
                <Estatistica
                  key={indice}
                  dado={dado}
                  classeNumero={NUMERO}
                  classeLegenda={LEGENDA}
                  className={LARGURAS_PROTEGIDOS[indice]}
                />
              ))}
            </div>
            <p className={TEXTO}>
              <Texto valor={protegidos.observacao} />
            </p>
          </div>

          <div className="flex flex-col gap-6.5">
            <div className="flex flex-col gap-2 md:gap-0">
              <h4 className={TITULO}>{foraDaConta.titulo}</h4>
              <p
                className={`whitespace-pre-line md:max-w-153.75 md:whitespace-normal ${TEXTO}`}
              >
                <Texto valor={foraDaConta.observacao} />
              </p>
            </div>
            <div className="flex flex-col gap-4.5 md:gap-9">
              <div className="flex flex-col gap-4 md:flex-row md:gap-26.75 lg:gap-9.75">
                {foraDaConta.estatisticas.map((dado, indice) => (
                  <Estatistica
                    key={indice}
                    dado={dado}
                    classeNumero={NUMERO}
                    classeLegenda={LEGENDA}
                    className={LARGURAS_FORA_DA_CONTA[indice]}
                  />
                ))}
              </div>
              <PendenciaApuracao
                texto={foraDaConta.apuracao}
                className="md:w-99.75"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 md:gap-7.5">
            <h4 className={TITULO}>{custo.titulo}</h4>
            <div className="flex flex-col gap-4.5 md:flex-row">
              <ImagemResponsiva
                imagem={custo.foto}
                sizes="(min-width: 1024px) 454px, (min-width: 768px) 242px, 250px"
                className="h-68.25 w-62.5 shrink-0 object-cover md:h-66 md:w-60.5 lg:h-111.75 lg:w-113.5"
              />
              <div className="flex flex-col gap-4 md:gap-6.5">
                <p className={`md:max-w-85.5 lg:whitespace-pre-line ${TEXTO}`}>
                  <Texto valor={custo.texto} />
                </p>
                <PendenciaApuracao
                  texto={custo.apuracao}
                  className="md:w-85.25 lg:w-63.5"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </CapituloGuia>
  );
}
