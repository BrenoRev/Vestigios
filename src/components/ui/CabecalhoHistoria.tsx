import { Link, useLocation, useNavigate } from "react-router";
import iconeRetornar from "../../assets/images/icone-retornar.svg";
import { useTransicaoDaRota } from "../../hooks/useTransicaoDaRota";
import type { ConteudoCabecalhoHistoria } from "../../types/historias";
import { Icone } from "./Icone";

interface CabecalhoHistoriaProps {
  conteudo: ConteudoCabecalhoHistoria;
  /** Distância entre a trilha e o título, que acompanha o espaçamento de cada frame. */
  classeEspaco: string;
  /** Posição da seta, altura e corpo da trilha e tamanhos do título, quando a página foge do Casarão. */
  classeRetornar?: string;
  classeTrilha?: string;
  classeTitulo?: string;
  classeSubtitulo?: string;
  /** Destino da seta: a página principal nas histórias, a abertura do Teatro nas subpáginas, o capítulo 3 no mapa. */
  destino?: string;
  /** Cor da seta e da trilha (laranja nas histórias, tinta ou página nas subpáginas do Teatro). */
  classeCor?: string;
  /** Posição horizontal da seta em relação à trilha. */
  classePosicaoX?: string;
  /** Quando o frame põe o trecho final da trilha numa linha própria (Tablet de "O primeiro incêndio"). */
  classeAtual?: string;
}

// A seta é a instância "Retornar" do Menu Navegação, espelhada e fora do fluxo no frame; nas histórias o destino é a página principal (frame 7:3).
export function CabecalhoHistoria({
  conteudo,
  classeEspaco,
  classeRetornar = "top-0 md:-top-1 lg:-top-2",
  classeTrilha = "min-h-19.25 w-78.75 pt-8.5 text-12 md:min-h-14.25 md:w-auto md:pt-0 md:text-16 lg:min-h-13.5",
  classeTitulo = "text-36 md:text-48 lg:text-56",
  // O Figma encolhe a linha de tamanho misto: o subtítulo sobe 2, 3 e 4px em relação à entrelinha de 100%.
  classeSubtitulo = "-mt-0.5 text-28 md:-mt-0.75 md:text-36 lg:-mt-1 lg:text-40",
  destino = "/",
  classeCor = "text-laranja-400",
  classePosicaoX = "left-0 lg:-left-1",
  classeAtual = "",
}: CabecalhoHistoriaProps) {
  // O cabeçalho é o topo de onde chega o cartão do Cap. 4 (histórias) ou o bloco do Cap. 3 (mapa).
  const localizacao = useLocation();
  const { pathname } = localizacao;
  const estado: unknown = localizacao.state;
  const estiloTransicao = useTransicaoDaRota(pathname);
  const navegar = useNavigate();
  // O `Link` só faz PUSH, e o ScrollRestoration só devolve a posição no POP: quando o leitor veio do próprio destino
  // da seta (a origem vem no estado dos links de `CartaoHistoria` e `Botao`), a seta volta no histórico, ao ponto onde
  // ele estava. Em acesso direto, link externo ou nova aba não há origem, e o `Link` leva ao destino. O href fica.
  const origem =
    typeof estado === "object" &&
    estado !== null &&
    "origem" in estado &&
    typeof estado.origem === "string"
      ? estado.origem
      : null;
  const voltaNoHistorico = origem === destino.replace(/#.*$/, "");

  return (
    <header style={estiloTransicao} className="relative flex flex-col">
      <Link
        to={destino}
        viewTransition
        onClick={(evento) => {
          const novaAba =
            evento.button !== 0 ||
            evento.metaKey ||
            evento.ctrlKey ||
            evento.shiftKey ||
            evento.altKey;
          if (!voltaNoHistorico || novaAba) return;
          evento.preventDefault();
          void navegar(-1);
        }}
        aria-label={conteudo.rotuloRetornar}
        // O desenho do frame tem 32px; o ::after leva a área de toque a 44px sem mudar o círculo nem o contorno de foco.
        className={`absolute flex size-8 items-center justify-center rounded-raio-cheio transition-transform duration-300 ease-out-cubic after:absolute after:-inset-1.5 hover:-translate-x-1 focus-visible:outline-2 focus-visible:outline-current ${classeCor} ${classePosicaoX} ${classeRetornar}`}
      >
        <Icone src={iconeRetornar} className="h-3.75 w-5.5 -scale-x-100" />
      </Link>
      {/* Largura e altura da trilha são as do frame em 360px. Abaixo disso, ou com a fonte do navegador maior, ela quebra na coluna
          em vez de vazar, e cresce para baixo (a altura é mínima e o respiro do topo guarda o lugar da seta) em vez de subir sobre a seta. */}
      <p
        className={`flex max-w-full items-end font-ibm-plex-mono leading-apuracao ${classeCor} ${classeTrilha}`}
      >
        <span>
          {conteudo.caminhoMobile ? (
            <>
              <span className="font-extralight whitespace-pre-wrap md:hidden">
                {conteudo.caminhoMobile}
              </span>
              <span className="hidden font-extralight md:inline">
                {conteudo.caminho}
              </span>
            </>
          ) : (
            <span className="font-extralight">{conteudo.caminho}</span>
          )}
          <span
            className={`${conteudo.atualRegularSoNoDesktop ? "font-extralight lg:font-normal" : ""} ${classeAtual}`}
          >
            {conteudo.atual}
          </span>
        </span>
      </p>
      <h1
        className={`font-newsreader leading-none font-semibold text-pagina ${classeEspaco}`}
      >
        <span className={`block ${classeTitulo}`}>{conteudo.titulo}</span>
        {conteudo.subtitulo ? (
          <span className={`block ${classeSubtitulo}`}>
            {conteudo.subtitulo}
          </span>
        ) : null}
      </h1>
    </header>
  );
}
