import type { ConteudoGuia } from "../../types/pagina-inicial";
import { CapituloGuia, type IdentificacaoCapitulo } from "../ui/CapituloGuia";
import { CartaoConceito } from "../ui/CartaoConceito";

interface GuiaDeterioracaoProps {
  conteudo: ConteudoGuia["deterioracao"];
  capitulo: IdentificacaoCapitulo;
}

export function GuiaDeterioracao({
  conteudo,
  capitulo,
}: GuiaDeterioracaoProps) {
  return (
    <CapituloGuia
      capitulo={capitulo}
      cabecalho={conteudo.cabecalho}
      classeIntroducao="lg:max-w-174.75"
      classeLinha="gap-3"
      classeConteudo="gap-4 md:gap-8"
      classeCorpo="items-start gap-4 md:gap-6.5 lg:min-h-56.75 lg:flex-row lg:items-stretch lg:gap-9.25"
      botaoNoMobile
    >
      {(botao) => (
        <>
          {conteudo.sentidos.map((sentido, indice) => (
            <CartaoConceito
              key={indice}
              conceito={sentido}
              icone={sentido.icone}
            />
          ))}
          {botao}
        </>
      )}
    </CapituloGuia>
  );
}
