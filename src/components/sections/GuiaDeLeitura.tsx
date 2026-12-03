import type { ConteudoGuia } from "../../types/pagina-inicial";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";
import { GuiaProtecao } from "./GuiaProtecao";
import { GuiaTombamento } from "./GuiaTombamento";

const TOTAL_DE_CAPITULOS = 2;

interface GuiaDeLeituraProps {
  conteudo: ConteudoGuia;
}

export function GuiaDeLeitura({ conteudo }: GuiaDeLeituraProps) {
  const capitulo = (numero: number) => ({
    numero,
    total: TOTAL_DE_CAPITULOS,
    rotuloExpandir: conteudo.expandir,
    rotuloRecolher: conteudo.recolher,
  });

  return (
    <section
      id={conteudo.alvo}
      className="mx-auto flex max-w-5xl flex-col gap-15 bg-pagina p-5.5 md:p-12 lg:p-13"
    >
      <header className="flex flex-col gap-3.5 text-tinta-600">
        {/* No Mobile o rótulo quebra depois de "2:", com a segunda linha recuada sob "Capítulo". */}
        <Revelar>
          <RotuloCapitulo
            texto={conteudo.rotulo}
            className="max-w-52 pl-6 -indent-6 text-20 md:max-w-none md:pl-0 md:indent-0 md:text-24 lg:text-28"
          />
        </Revelar>
        <Revelar ordem={1}>
          <h2 className="font-newsreader text-36 leading-none font-semibold md:text-48 lg:text-56">
            {conteudo.titulo}
          </h2>
        </Revelar>
        <p className="font-public-sans text-18 leading-texto font-medium tracking-texto md:text-22">
          {conteudo.introducao}
        </p>
      </header>
      <div className="flex flex-col gap-9.25">
        <GuiaTombamento conteudo={conteudo.tombamento} capitulo={capitulo(1)} />
        <GuiaProtecao conteudo={conteudo.protecao} capitulo={capitulo(2)} />
      </div>
    </section>
  );
}
