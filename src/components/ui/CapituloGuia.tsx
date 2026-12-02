import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import iconeRecolher from "../../assets/images/icone-recolher.webp";
import type { Cabecalho } from "../../types/pagina-inicial";
import { focar } from "../../hooks/useFocoNaNavegacao";
import { Texto } from "./Texto";

export interface IdentificacaoCapitulo {
  numero: number;
  total: number;
  rotuloExpandir: string;
  rotuloRecolher: string;
}

interface CapituloGuiaProps {
  capitulo: IdentificacaoCapitulo;
  cabecalho: Cabecalho;
  /** Os capítulos 1 e 5 do frame usam Public Sans Regular no parágrafo; os demais, Medium. */
  introducaoLeve?: boolean;
  /** Largura e quebras do parágrafo de abertura em cada breakpoint, lidas do frame. */
  classeIntroducao?: string;
  /** No Mobile, só o 6/6 mostra o total ("6/6") no marcador. */
  totalNoMobile?: boolean;
  /** Espaço entre o marcador e o conteúdo no Mobile, que muda de capítulo a capítulo no frame. */
  classeLinha: string;
  /** Espaço entre o cabeçalho e o corpo. */
  classeConteudo: string;
  /** Espaço entre os blocos do corpo. */
  classeCorpo: string;
  /** No Mobile, o botão aberto fica no fim do corpo (capítulos 1 a 3); nos outros, continua no título. */
  botaoNoMobile?: boolean;
  /** Recebe o botão do Mobile, para a seção o pôr onde o frame o põe, e se o capítulo está aberto. */
  children: (botaoMobile: ReactNode, aberto: boolean) => ReactNode;
}

export function CapituloGuia({
  capitulo: { numero, total, rotuloExpandir, rotuloRecolher },
  cabecalho,
  introducaoLeve = false,
  classeIntroducao = "",
  totalNoMobile = false,
  classeLinha,
  classeConteudo,
  classeCorpo,
  botaoNoMobile = false,
  children,
}: CapituloGuiaProps) {
  // Comentário do Design no Figma: só o primeiro capítulo começa aberto (ADR-023).
  const [aberto, setAberto] = useState(numero === 1);
  const idCorpo = useId();
  const idTitulo = useId();
  const refCabecalho = useRef<HTMLElement>(null);
  const refBotaoTitulo = useRef<HTMLButtonElement>(null);
  const refCorpo = useRef<HTMLDivElement>(null);
  const alternou = useRef(false);

  // Com `botaoNoMobile`, o botão troca de lugar ao alternar no Mobile: o que tinha o foco some e o foco cairia no
  // <body>. Ao abrir, o foco vai ao corpo aberto sem rolar a tela: o leitor de tela segue do começo do texto, e o
  // Espaço continua rolando a página (no botão do fim, recolheria o capítulo recém-aberto). Ao recolher pelo botão
  // do fim, o cabeçalho volta à tela, senão o leitor ficaria parado no capítulo seguinte.
  useEffect(() => {
    if (!alternou.current) return;
    alternou.current = false;
    const botaoTitulo = refBotaoTitulo.current;
    if (botaoTitulo && botaoTitulo.getClientRects().length > 0) {
      if (!aberto) refCabecalho.current?.scrollIntoView({ block: "nearest" });
      botaoTitulo.focus({ preventScroll: true });
    } else if (refCorpo.current) {
      focar(refCorpo.current, false);
    }
  }, [aberto]);

  function botao(className: string, ref?: RefObject<HTMLButtonElement | null>) {
    // Área de toque de 44px: o ::after começa dentro da borda, então sai 11px de cada lado, e não os 9 de (44 − 26) / 2.
    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={aberto}
        aria-controls={idCorpo}
        aria-label={aberto ? rotuloRecolher : rotuloExpandir}
        aria-describedby={idTitulo}
        onClick={() => {
          alternou.current = true;
          setAberto(!aberto);
        }}
        className={`relative size-6.5 shrink-0 items-center justify-center rounded-raio-12 borda-1-5 border-acordeao transition-transform duration-300 ease-out-cubic after:absolute after:-inset-2.75 hover:scale-110 ${className}`}
      >
        {/* Seta decorativa (o nome vem do aria-label); fechado, o Figma a espelha na vertical. */}
        <img
          src={iconeRecolher}
          alt={""}
          width={16}
          height={9}
          className={`h-2.25 w-4 transition-transform duration-350 ease-acordeao ${aberto ? "" : "-scale-y-100"}`}
        />
      </button>
    );
  }

  const botaoNoTitulo = aberto && botaoNoMobile ? "hidden md:flex" : "flex";
  const botaoMobile = botaoNoMobile && aberto ? botao("flex md:hidden") : null;

  return (
    <article className={`flex items-stretch md:gap-5.5 ${classeLinha}`}>
      <div
        aria-hidden
        className={`flex shrink-0 flex-col items-center gap-2 md:w-10.75 lg:w-14.25 ${totalNoMobile ? "w-10.75" : "w-6.75"}`}
      >
        <p className="flex h-7 w-full items-center justify-center bg-marcador-guia font-ibm-plex-mono leading-none text-branco">
          <span className="text-18 underline decoration-from-font">
            {numero}
          </span>
          <span
            className={`text-16 font-light md:inline ${totalNoMobile ? "inline" : "hidden"}`}
          >
            {"/" + String(total)}
          </span>
        </p>
        <div className="largura-2-5 flex-1 bg-marcador-guia" />
      </div>
      <div className={`flex min-w-0 flex-1 flex-col ${classeConteudo}`}>
        <header ref={refCabecalho} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <h3
              id={idTitulo}
              className="min-w-0 font-newsreader text-28 leading-subtitulo font-medium tracking-titulo wrap-break-word whitespace-pre-line text-ruina-900 md:text-36 md:whitespace-normal lg:text-40"
            >
              <Texto valor={cabecalho.titulo} />
            </h3>
            {botao(botaoNoTitulo, refBotaoTitulo)}
          </div>
          {cabecalho.paragrafos.length > 0 ? (
            <div
              className={`flex flex-col gap-5.75 font-public-sans text-16 leading-texto tracking-texto text-tinta-600 md:gap-6.5 md:text-18 ${introducaoLeve ? "font-normal" : "font-medium"} ${classeIntroducao}`}
            >
              {cabecalho.paragrafos.map((paragrafo, indice) => (
                <p key={indice}>
                  <Texto valor={paragrafo} />
                </p>
              ))}
            </div>
          ) : null}
        </header>
        <div
          ref={refCorpo}
          id={idCorpo}
          hidden={!aberto}
          className={`flex flex-col transition-opacity duration-350 ease-acordeao focus:outline-none starting:opacity-0 ${classeCorpo}`}
        >
          {children(botaoMobile, aberto)}
        </div>
      </div>
    </article>
  );
}
