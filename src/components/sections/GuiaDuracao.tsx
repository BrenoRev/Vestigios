import type { ConteudoGuia } from "../../types/pagina-inicial";
import { CapituloGuia, type IdentificacaoCapitulo } from "../ui/CapituloGuia";
import { Estatistica } from "../ui/Estatistica";
import { PendenciaApuracao } from "../ui/PendenciaApuracao";

interface GuiaDuracaoProps {
  conteudo: ConteudoGuia["duracao"];
  capitulo: IdentificacaoCapitulo;
}

const LARGURAS = ["md:w-59", "md:w-47.5"];

export function GuiaDuracao({ conteudo, capitulo }: GuiaDuracaoProps) {
  return (
    <CapituloGuia
      capitulo={capitulo}
      cabecalho={conteudo.cabecalho}
      introducaoLeve
      classeLinha="gap-5.5"
      classeConteudo="gap-8"
      classeCorpo="gap-6 lg:flex-row lg:items-center lg:gap-12.5"
    >
      {() => (
        <>
          <div className="flex flex-col gap-2 md:flex-row md:gap-12.5">
            {conteudo.estatisticas.map((dado, indice) => (
              <Estatistica
                key={indice}
                dado={dado}
                classeNumero="text-36 md:text-44"
                classeUnidade="text-26 md:text-36"
                classeLegenda="mt-4 text-16 md:mt-3.75 md:text-18"
                className={LARGURAS[indice]}
              />
            ))}
          </div>
          <PendenciaApuracao
            texto={conteudo.apuracao}
            className="md:w-96.5 lg:w-76.25"
          />
        </>
      )}
    </CapituloGuia>
  );
}
