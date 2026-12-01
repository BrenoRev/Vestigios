import { Link } from "react-router";
import iconeRetornar from "../../assets/images/icone-retornar.svg";
import type { ConteudoCabecalhoHistoria } from "../../types/historias";
import { Icone } from "./Icone";

interface CabecalhoHistoriaProps {
  conteudo: ConteudoCabecalhoHistoria;
  /** Distância entre a trilha e o título, que acompanha o espaçamento de cada frame. */
  classeEspaco: string;
}

// A seta é a instância "Retornar" do Menu Navegação, espelhada e fora do fluxo no frame; o clique leva ao topo da página principal (frame 7:3).
export function CabecalhoHistoria({
  conteudo,
  classeEspaco,
}: CabecalhoHistoriaProps) {
  return (
    <header className="relative flex flex-col">
      <Link
        to="/"
        aria-label={conteudo.rotuloRetornar}
        className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-raio-cheio text-laranja-400 focus-visible:outline-2 focus-visible:outline-laranja-400 md:-top-1 lg:-top-2 lg:-left-1"
      >
        <Icone src={iconeRetornar} className="h-3.75 w-5.5 -scale-x-100" />
      </Link>
      <p className="flex h-19.25 w-78.75 items-end font-ibm-plex-mono text-12 leading-apuracao text-laranja-400 md:h-14.25 md:w-auto md:text-16 lg:h-13.5">
        <span>
          <span className="font-extralight">{conteudo.caminho}</span>
          <span
            className={
              conteudo.atualRegularSoNoDesktop
                ? "font-extralight lg:font-normal"
                : undefined
            }
          >
            {conteudo.atual}
          </span>
        </span>
      </p>
      <h1
        className={`font-newsreader leading-none font-semibold text-pagina ${classeEspaco}`}
      >
        <span className="block text-36 md:text-48 lg:text-56">
          {conteudo.titulo}
        </span>
        {/* O Figma encolhe a linha de tamanho misto: o subtítulo sobe 2, 3 e 4px em relação à entrelinha de 100%. */}
        <span className="-mt-0.5 block text-28 md:-mt-0.75 md:text-36 lg:-mt-1 lg:text-40">
          {conteudo.subtitulo}
        </span>
      </h1>
    </header>
  );
}
