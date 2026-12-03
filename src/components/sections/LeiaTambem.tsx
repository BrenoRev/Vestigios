import type { ConteudoLeiaTambem } from "../../types/pagina-inicial";
import { CartaoLeiaTambem } from "../ui/CartaoLeiaTambem";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Revelar } from "../ui/Revelar";
import { RotuloCapitulo } from "../ui/RotuloCapitulo";

interface LeiaTambemProps {
  conteudo: ConteudoLeiaTambem;
}

// Fim do capítulo 4: as outras duas histórias saem do mesmo nível do Teatro e viram links para as suas páginas.
export function LeiaTambem({ conteudo }: LeiaTambemProps) {
  const { rachaduras } = conteudo;

  return (
    <section
      id={conteudo.alvo}
      className="relative mx-auto flex max-w-5xl flex-col gap-8.25 overflow-hidden bg-pagina p-5.5 text-rio-700 md:gap-9 md:p-12 lg:p-13"
    >
      <div className="pointer-events-none absolute inset-0">
        <ImagemResponsiva
          imagem={rachaduras.mobile}
          sizes="360px"
          className="size-full object-cover md:hidden"
        />
        <ImagemResponsiva
          imagem={rachaduras.tablet}
          sizes="768px"
          className="hidden size-full object-cover md:block lg:hidden"
        />
        <ImagemResponsiva
          imagem={rachaduras.desktop}
          sizes="1024px"
          className="hidden size-full object-cover lg:block"
        />
      </div>
      <header className="relative flex flex-col gap-4">
        <Revelar>
          <RotuloCapitulo
            texto={conteudo.rotulo}
            classeTravessao=""
            className="text-20 md:text-24 lg:text-28"
          />
        </Revelar>
        <Revelar ordem={1}>
          <h2 className="font-newsreader text-32 leading-none font-semibold md:text-44 lg:text-48">
            {conteudo.titulo}
          </h2>
        </Revelar>
      </header>
      <ul className="relative flex flex-col gap-6 md:flex-row md:gap-9">
        {conteudo.historias.map((historia) => (
          <li key={historia.rota} className="flex md:flex-1">
            <CartaoLeiaTambem historia={historia} botao={conteudo.botao} />
          </li>
        ))}
      </ul>
    </section>
  );
}
