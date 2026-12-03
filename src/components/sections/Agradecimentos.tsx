import type { ConteudoAgradecimentos } from "../../types/pagina-inicial";
import { Texto } from "../ui/Texto";

interface AgradecimentosProps {
  conteudo: ConteudoAgradecimentos;
}

const TEXTO =
  "font-public-sans text-16 leading-5.75 font-normal tracking-texto whitespace-pre-line text-tinta-600 md:text-18 md:leading-6.5";

export function Agradecimentos({ conteudo }: AgradecimentosProps) {
  return (
    <section
      id={conteudo.alvo}
      className="mx-auto flex max-w-5xl flex-col gap-3.25 bg-pagina p-5.5 md:p-12 lg:p-13"
    >
      <h2 className="font-newsreader text-28 leading-subtitulo font-medium tracking-titulo text-ruina-900 md:text-38 lg:text-40">
        <Texto valor={conteudo.titulo} />
      </h2>
      <p className={`lg:w-184.75 ${TEXTO}`}>
        <Texto valor={conteudo.texto} />
      </p>
    </section>
  );
}
