import type { ConteudoGuia } from "../../types/pagina-inicial";
import { CapituloGuia, type IdentificacaoCapitulo } from "../ui/CapituloGuia";
import { EspacoReservado } from "../ui/EspacoReservado";
import { FaixaDestaque } from "../ui/FaixaDestaque";
import { Texto } from "../ui/Texto";

interface GuiaProtecaoProps {
  conteudo: ConteudoGuia["protecao"];
  capitulo: IdentificacaoCapitulo;
}

export function GuiaProtecao({ conteudo, capitulo }: GuiaProtecaoProps) {
  return (
    <CapituloGuia
      capitulo={capitulo}
      cabecalho={conteudo.cabecalho}
      totalNoMobile
      classeIntroducao="lg:max-w-174.75"
      classeLinha="gap-3"
      classeConteudo="gap-4 md:gap-8"
      classeCorpo="gap-4 md:gap-8"
    >
      {() => (
        <>
          <ul className="flex flex-col gap-5.75 md:gap-9 lg:flex-row lg:justify-center">
            {conteudo.instituicoes.map((instituicao) => (
              <li
                key={instituicao.nome}
                className="flex items-start gap-3.5 md:items-center md:gap-6.25 lg:items-start lg:gap-2"
              >
                <EspacoReservado
                  pendencia={instituicao.logo}
                  className="h-17.25 w-30.5 shrink-0 md:h-23 md:w-58.75 lg:w-23.25"
                />
                <div className="flex flex-col gap-1.5">
                  <p className="font-ibm-plex-mono text-18 leading-none font-semibold tracking-texto text-ferrugem-600 underline decoration-from-font md:text-22">
                    {instituicao.esfera}
                  </p>
                  <p className="font-public-sans text-16 leading-texto font-medium tracking-texto text-tinta-600 md:text-18">
                    {instituicao.nome}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="font-public-sans text-16 leading-texto font-medium tracking-texto text-tinta-600 md:max-w-128.5 md:text-18">
            <Texto valor={conteudo.iep} />
          </p>
          <FaixaDestaque texto={conteudo.obrigacao} />
          <div className="flex flex-col items-center gap-9">
            <EspacoReservado
              pendencia={conteudo.imagem}
              className="h-38.25 w-full md:h-67"
            />
            <FaixaDestaque texto={conteudo.impasse} centralizado />
          </div>
        </>
      )}
    </CapituloGuia>
  );
}
