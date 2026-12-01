import type { ConteudoGuia } from "../../types/pagina-inicial";
import { CapituloGuia, type IdentificacaoCapitulo } from "../ui/CapituloGuia";
import { EspacoReservado } from "../ui/EspacoReservado";
import { Texto } from "../ui/Texto";

interface GuiaPrediosHistoricosProps {
  conteudo: ConteudoGuia["prediosHistoricos"];
  capitulo: IdentificacaoCapitulo;
}

export function GuiaPrediosHistoricos({
  conteudo,
  capitulo,
}: GuiaPrediosHistoricosProps) {
  return (
    <CapituloGuia
      capitulo={capitulo}
      cabecalho={conteudo.cabecalho}
      introducaoLeve
      classeIntroducao="lg:max-w-184.75"
      classeLinha="gap-2"
      classeConteudo="gap-8"
      classeCorpo="gap-3.5 md:flex-row lg:gap-9.25"
      botaoNoMobile
    >
      {(botao) => (
        <>
          <EspacoReservado
            pendencia={conteudo.imagem}
            className="h-66 w-full shrink-0 md:h-108.5 md:w-57.75 lg:h-83"
          />
          <ul className="flex min-w-0 flex-1 flex-col gap-2 md:gap-4">
            {conteudo.conceitos.map((conceito, indice) => (
              <li key={indice} className="flex flex-col lg:px-5.75">
                <h4 className="flex min-h-11 items-center font-ibm-plex-mono text-18 leading-none font-semibold tracking-texto text-ferrugem-600 md:text-22">
                  <Texto valor={conceito.titulo} />
                </h4>
                <p className="font-public-sans text-16 leading-normal font-normal tracking-texto text-tinta-600 md:text-18 lg:max-w-122.75">
                  <Texto valor={conceito.texto} />
                </p>
              </li>
            ))}
            {botao ? <li className="md:hidden">{botao}</li> : null}
          </ul>
        </>
      )}
    </CapituloGuia>
  );
}
