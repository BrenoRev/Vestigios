import type { ConteudoQuebra } from "../../types/pagina-inicial";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";

interface QuebraProps {
  conteudo: ConteudoQuebra;
}

export function Quebra({ conteudo }: QuebraProps) {
  const { estrofes, papel, papelVertical, poste } = conteudo;
  const texto = estrofes.map((versos) => versos.join("\n")).join("\n\n");

  return (
    // No Desktop o frame não recorta: o papel sobe 20px sobre o capítulo anterior.
    <section
      id="quebra-poetica"
      className="overflow-hidden bg-pagina lg:overflow-visible"
    >
      <div className="relative mx-auto max-w-5xl pt-12.5 pb-12.5 md:pt-25.5 md:pb-12 lg:pt-13.5 lg:pb-7.5">
        <ImagemResponsiva
          imagem={papelVertical}
          sizes="336px"
          className="absolute top-8.5 left-2.25 h-149 w-84 max-w-none md:hidden"
        />
        <ImagemResponsiva
          imagem={papel}
          sizes="(min-width: 1024px) 1042px, 1071px"
          className="absolute hidden max-w-none md:top-8.75 md:left-2 md:block md:h-150.5 md:w-267.75 lg:-top-5 lg:-left-6.5 lg:h-146.5 lg:w-260.5"
        />
        <ImagemResponsiva
          imagem={poste}
          sizes="(min-width: 1024px) 170px, (min-width: 768px) 174px, 102px"
          className="absolute top-73.25 -left-6.75 h-84 w-25.5 max-w-none md:top-0.25 md:left-2 md:h-143 md:w-43.5 lg:-top-9 lg:left-3 lg:h-140 lg:w-42.5"
        />
        {/* No Mobile o recuo é padding e entra na largura do frame (71 + 226px): com max-w-full, a fonte do
            navegador maior estreita o poema até a borda da tela, em vez de a tela cortar o fim dos versos. */}
        <div className="relative flex h-141.75 w-74.25 max-w-full items-center pl-17.75 md:ml-48.75 md:h-123.25 md:w-auto md:items-start md:pl-0 lg:ml-48">
          <p className="text-center font-newsreader text-16 leading-citacao font-medium tracking-titulo whitespace-pre-line text-tinta-600 md:text-left md:text-20">
            {texto}
          </p>
        </div>
      </div>
    </section>
  );
}
