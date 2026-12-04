import type { ConteudoAgradecimentos } from "../../types/pagina-inicial";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Texto } from "../ui/Texto";

interface AgradecimentosProps {
  conteudo: ConteudoAgradecimentos;
}

const TEXTO =
  "font-public-sans text-16 leading-5.75 font-medium tracking-texto whitespace-pre-line text-tinta-600 md:text-18 md:leading-6.5";

export function Agradecimentos({ conteudo }: AgradecimentosProps) {
  const { poste } = conteudo;

  return (
    <section id={conteudo.alvo} className="overflow-hidden bg-ruina-100">
      <div className="relative mx-auto flex max-w-5xl flex-col gap-4 p-5.5 md:gap-5.5 md:p-12 lg:gap-8 lg:p-13">
        {/* O poste continua abaixo da seção, que o recorta; no Mobile ele fica atrás do texto. O contêiner absoluto impede que os <picture> virem itens do flex. */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <ImagemResponsiva
            imagem={poste.mobile}
            sizes="147px"
            className="absolute top-54.75 right-0 w-36.75 md:hidden"
          />
          <ImagemResponsiva
            imagem={poste.tablet}
            sizes="200px"
            className="absolute right-5.25 bottom-0 hidden w-50 md:block lg:hidden"
          />
          <ImagemResponsiva
            imagem={poste.desktop}
            sizes="198px"
            className="absolute right-0 bottom-0 hidden w-49.5 lg:block"
          />
        </div>
        <h2 className="relative text-center font-newsreader text-28 leading-none font-semibold text-tinta-600 md:text-38 lg:text-56">
          <Texto valor={conteudo.titulo} />
        </h2>
        <div className="relative flex flex-col gap-4.5 lg:w-181.75 lg:gap-6.5">
          <p className={TEXTO}>
            <Texto valor={conteudo.texto} />
          </p>
          <p className={`md:w-121.5 lg:w-auto ${TEXTO}`}>
            <Texto valor={conteudo.continuacao} />
          </p>
        </div>
      </div>
    </section>
  );
}
