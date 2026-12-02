import {
  CornersOutIcon,
  MinusIcon,
  PlusIcon,
  XIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, m } from "motion/react";
import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import type { useVistaMapa } from "../../hooks/useVistaMapa";
import type { BairroBase, BaseMapa, SituacaoPredio } from "../../types/mapa";
import { MarcadorPredio } from "./MarcadorPredio";

export interface PontoMapa {
  id: string;
  situacao: SituacaoPredio;
  rotulo: string;
  /** Contador de pulsos do marcador (ver `MarcadorPredio`). */
  pulso?: number;
}

export interface CartaoMapa {
  /** Muda quando o cartão é de outro bairro ou prédio, para ele pular de novo. */
  chave: string;
  /** Ponto do mapa (unidades do viewBox da base) ao lado do qual o cartão abre. */
  ancora: { x: number; y: number };
  rotulo: string;
  conteudo: ReactNode;
}

interface MapaInterativoProps {
  base: BaseMapa;
  controle: ReturnType<typeof useVistaMapa>;
  /** Classe de preenchimento de cada bairro, pelo nome. */
  preenchimentos: Readonly<Record<string, string>>;
  /** Raio relativo (0 a 1) do círculo de cada bairro; null desliga a camada. */
  circulos: Readonly<Record<string, number>> | null;
  bairroSelecionado: string | null;
  bairroRealcado: string | null;
  onRealcar: (nome: string | null) => void;
  dica: (nome: string) => ReactNode;
  pontos: readonly PontoMapa[];
  predioSelecionado: string | null;
  onSelecionarPredio: (id: string) => void;
  cartao: CartaoMapa | null;
  onFecharCartao: () => void;
  /** Cada valor novo leva o foco ao cartão aberto, mesmo que ele não tenha trocado. */
  pedidoFoco?: number;
  rotulo: string;
  textos: {
    aproximar: string;
    afastar: string;
    inicio: string;
    dicaRolagem: string;
    dicaDoisDedos: string;
    fechar: (nome: string) => string;
  };
  /** Painéis flutuantes (controles, legenda, ranking) sobre o mapa. */
  children?: ReactNode;
}

interface Caixa {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

const TRANSICAO = { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] } as const;
const SEM_TRANSICAO = { duration: 0 } as const;
const POP = { type: "spring", stiffness: 420, damping: 30 } as const;
/** Raio, em px na tela, do maior círculo; a legenda usa o mesmo. */
export const RAIO_MAXIMO_PX = 30;
const LARGURA_CARTAO = 340;
const AFASTAMENTO_CARTAO = 28;
const MARGEM = 16;
// O cartão só desliza na vertical enquanto a âncora continua de frente para ele.
const FOLGA_ANCORA = 24;
// Abaixo do `md`, o cartão vira uma gaveta presa à base da tela.
const LARGURA_GAVETA = 768;
// Área de toque do marcador: vizinhos mais perto que isso se cobrem.
const AREA_MARCADOR_PX = 44;
// Até aqui o dedo ainda pode estar tocando, e não arrastando.
const LIMIAR_ARRASTO_PX = 10;
const DURACAO_DICA_MS = 1800;
// Rolar a página por cima do mapa é o caminho normal até as listas: a dica não volta a cada giro.
const INTERVALO_DICA_MS = 8000;

type DicaGesto = "rolagem" | "dedos";

function naSobreposicao(alvo: EventTarget | null) {
  return (
    alvo instanceof Element && alvo.closest("[data-sobreposicao]") !== null
  );
}

const CamadaBairros = memo(function CamadaBairros({
  bairros,
  preenchimentos,
}: {
  bairros: readonly BairroBase[];
  preenchimentos: Readonly<Record<string, string>>;
}) {
  return bairros.map((bairro) => (
    <path
      key={bairro.nome}
      d={bairro.d}
      data-bairro={bairro.nome}
      vectorEffect="non-scaling-stroke"
      className={`cursor-pointer stroke-borda ${preenchimentos[bairro.nome] ?? "fill-superficie"}`}
    />
  ));
});

const CamadaAgua = memo(function CamadaAgua({
  agua,
}: {
  agua: readonly string[];
}) {
  return agua.map((d, i) => (
    <path
      key={i}
      d={d}
      fillRule="evenodd"
      className="pointer-events-none fill-papel-200"
    />
  ));
});

/**
 * Mapa de tela cheia. Bairros, água e círculos ficam num grupo SVG que
 * escala com a vista; marcadores e o cartão ficam numa camada HTML que só se
 * desloca, para não crescerem com o zoom. Tudo muda por transform (ADR-012).
 *
 * Gesto cooperativo no toque: um dedo sempre rola a página (o mapa ocupa a
 * tela inteira e não pode prender a leitura); dois dedos são do mapa.
 */
export function MapaInterativo({
  base,
  controle,
  preenchimentos,
  circulos,
  bairroSelecionado,
  bairroRealcado,
  onRealcar,
  dica,
  pontos,
  predioSelecionado,
  onSelecionarPredio,
  cartao,
  onFecharCartao,
  pedidoFoco = 0,
  rotulo,
  textos,
  children,
}: MapaInterativoProps) {
  const {
    vista,
    tamanho,
    escala,
    noMapa,
    pontoLocal,
    emGesto,
    elemento,
    zoomEm,
    reiniciar,
    eventos,
  } = controle;
  const transicao = emGesto ? SEM_TRANSICAO : TRANSICAO;
  // Sem cursor no mapa (realce vindo do ranking), a dica não tem onde ficar.
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const refCartao = useRef<HTMLDivElement | null>(null);
  const [medidaCartao, setMedidaCartao] = useState<{
    altura: number;
    paineis: readonly Caixa[];
  }>({ altura: 0, paineis: [] });
  const refAbridor = useRef<HTMLElement | null>(null);
  const [dicaGesto, setDicaGesto] = useState<DicaGesto | null>(null);
  const ultimaDica = useRef<Record<DicaGesto, number>>({
    rolagem: -Infinity,
    dedos: -Infinity,
  });
  const temporizadorDica = useRef<number | undefined>(undefined);
  const gaveta = tamanho.w < LARGURA_GAVETA;
  const aproximado = vista.k > 1;
  const chaveCartao = cartao?.chave ?? null;
  const cartaoAberto = chaveCartao !== null;

  // O cartão que sai (AnimatePresence) desmonta depois de o novo montar: ignorar o null não apaga o novo.
  const guardarCartao = useCallback((no: HTMLDivElement | null) => {
    if (no) refCartao.current = no;
  }, []);

  const mostrarDica = useCallback((tipo: DicaGesto) => {
    const agora = performance.now();
    if (agora - ultimaDica.current[tipo] < INTERVALO_DICA_MS) return;
    ultimaDica.current[tipo] = agora;
    setDicaGesto(tipo);
    window.clearTimeout(temporizadorDica.current);
    temporizadorDica.current = window.setTimeout(() => {
      setDicaGesto(null);
    }, DURACAO_DICA_MS);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(temporizadorDica.current);
    },
    [],
  );

  useEffect(() => {
    const no = elemento.current;
    if (!no) return;
    let inicio: { x: number; y: number } | null = null;

    function aoRolar(evento: WheelEvent) {
      if (evento.ctrlKey || evento.metaKey || naSobreposicao(evento.target))
        return;
      mostrarDica("rolagem");
    }
    function aoTocar(evento: TouchEvent) {
      const [toque] = evento.touches;
      inicio =
        evento.touches.length === 1 && toque && !naSobreposicao(evento.target)
          ? { x: toque.clientX, y: toque.clientY }
          : null;
    }
    function aoArrastar(evento: TouchEvent) {
      if (evento.touches.length > 1) {
        inicio = null;
        // Com dois dedos o gesto é do mapa: sem isto, o celular também rola a página no meio dele.
        if (evento.cancelable && !naSobreposicao(evento.target))
          evento.preventDefault();
        return;
      }
      const [toque] = evento.touches;
      if (!aproximado || !inicio || !toque) return;
      const distancia = Math.hypot(
        toque.clientX - inicio.x,
        toque.clientY - inicio.y,
      );
      if (distancia < LIMIAR_ARRASTO_PX) return;
      inicio = null;
      mostrarDica("dedos");
    }

    no.addEventListener("wheel", aoRolar, { passive: true });
    no.addEventListener("touchstart", aoTocar, { passive: true });
    no.addEventListener("touchmove", aoArrastar, { passive: false });
    return () => {
      no.removeEventListener("wheel", aoRolar);
      no.removeEventListener("touchstart", aoTocar);
      no.removeEventListener("touchmove", aoArrastar);
    };
  }, [elemento, mostrarDica, aproximado]);

  useEffect(() => {
    const no = refCartao.current;
    const mapa = elemento.current;
    if (!chaveCartao || !no || !mapa) return;
    const observador = new ResizeObserver(([entrada]) => {
      if (!entrada) return;
      const origem = mapa.getBoundingClientRect();
      const paineis = [
        ...mapa.querySelectorAll(
          ":scope > [data-sobreposicao]:not([role=dialog])",
        ),
      ]
        .map((painel) => painel.getBoundingClientRect())
        .filter((caixa) => caixa.width > 0)
        .map((caixa) => ({
          x0: caixa.left - origem.left,
          y0: caixa.top - origem.top,
          x1: caixa.right - origem.left,
          y1: caixa.bottom - origem.top,
        }));
      setMedidaCartao({ altura: entrada.contentRect.height, paineis });
    });
    observador.observe(no);
    return () => {
      observador.disconnect();
    };
  }, [chaveCartao, elemento]);

  // O foco vai ao cartão quando ele abre ou quando o pai pede; quem o abriu (marcador, ranking, "Ver no mapa")
  // recebe o foco de volta quando ele fecha. O próprio mapa, focado pelo clique num bairro, não: voltar a ele
  // depois de um Esc poria o contorno do teclado em volta do mapa inteiro.
  useEffect(() => {
    if (chaveCartao === null) return;
    const ativo = document.activeElement;
    if (
      ativo instanceof HTMLElement &&
      ativo !== document.body &&
      ativo !== elemento.current &&
      !ativo.closest("[role=dialog]")
    )
      refAbridor.current = ativo;
    refCartao.current?.focus({ preventScroll: true });
  }, [chaveCartao, pedidoFoco, elemento]);

  useEffect(() => {
    if (cartaoAberto) return;
    const abridor = refAbridor.current;
    refAbridor.current = null;
    const ativo = document.activeElement;
    // Se o leitor já levou o foco para outro lugar, ele fica lá.
    const focoNoCartao =
      !ativo ||
      ativo === document.body ||
      ativo.closest("[role=dialog]") !== null;
    if (abridor?.isConnected && focoNoCartao)
      abridor.focus({ preventScroll: true });
  }, [cartaoAberto]);

  function aoMover(evento: PointerEvent<HTMLDivElement>) {
    eventos.onPointerMove(evento);
    if (evento.pointerType !== "mouse") return;
    const alvo = evento.target as Element;
    if (alvo.closest("[data-sobreposicao]")) {
      setCursor(null);
      if (bairroRealcado && !alvo.closest("[data-ranking]")) onRealcar(null);
      return;
    }
    setCursor(pontoLocal(evento.clientX, evento.clientY));
    const nome =
      alvo.closest("[data-bairro]")?.getAttribute("data-bairro") ?? null;
    if (nome !== bairroRealcado) onRealcar(nome);
  }

  // Vizinhos a menos de uma área de toque se cobrem sob o ponteiro: ao abrir o cartão, o mapa aproxima até
  // separá-los. Pelo teclado não há o que separar (o marcador com foco já passa à frente), e o zoom tiraria da
  // tela, e do Tab, os marcadores mais longe.
  function selecionarPonto(
    id: string,
    x: number,
    y: number,
    porPonteiro: boolean,
  ) {
    if (porPonteiro && id !== predioSelecionado) {
      const vizinho = Math.min(
        ...pontos
          .filter((ponto) => ponto.id !== id)
          .map((ponto) => {
            const posicao = base.pontos[ponto.id];
            if (!posicao) return Infinity;
            const outro = noMapa(posicao.x, posicao.y);
            return Math.hypot(outro.x - x, outro.y - y);
          }),
      );
      if (vizinho < AREA_MARCADOR_PX)
        zoomEm(AREA_MARCADOR_PX / Math.max(vizinho, 1), x, y);
    }
    onSelecionarPredio(id);
  }

  const contornos = [bairroRealcado, bairroSelecionado]
    .filter(
      (nome, i, lista): nome is string => !!nome && lista.indexOf(nome) === i,
    )
    .map((nome) => base.bairros.find((b) => b.nome === nome))
    .filter((b) => b !== undefined);

  const circulosOrdenados = circulos
    ? base.bairros
        .map((b) => ({ bairro: b, raio: circulos[b.nome] ?? 0 }))
        .filter((c) => c.raio > 0)
        .sort((a, b) => b.raio - a.raio)
    : [];

  let posicaoCartao = { x: 0, y: 0, origem: "0% 50%" };
  if (cartao && !gaveta) {
    const { altura, paineis } = medidaCartao;
    const ancora = noMapa(cartao.ancora.x, cartao.ancora.y);
    const cabeDireita =
      ancora.x + AFASTAMENTO_CARTAO + LARGURA_CARTAO + MARGEM <= tamanho.w;
    const x = Math.min(
      tamanho.w - LARGURA_CARTAO - MARGEM,
      Math.max(
        MARGEM,
        cabeDireita
          ? ancora.x + AFASTAMENTO_CARTAO
          : ancora.x - AFASTAMENTO_CARTAO - LARGURA_CARTAO,
      ),
    );
    const limitarY = (y: number) =>
      Math.min(tamanho.h - altura - MARGEM, Math.max(MARGEM, y));
    const cobertura = (y: number) =>
      paineis.reduce(
        (soma, p) =>
          soma +
          Math.max(0, Math.min(x + LARGURA_CARTAO, p.x1) - Math.max(x, p.x0)) *
            Math.max(0, Math.min(y + altura, p.y1) - Math.max(y, p.y0)),
        0,
      );
    const centro = limitarY(ancora.y - altura / 2);
    // Rente a um painel, acima ou abaixo dele, o cartão às vezes deixa de cobrir os controles e a legenda.
    const y = paineis
      .flatMap((p) => [p.y1 + MARGEM, p.y0 - MARGEM - altura])
      .map(limitarY)
      .filter(
        (opcao) =>
          ancora.y >= opcao + FOLGA_ANCORA &&
          ancora.y <= opcao + altura - FOLGA_ANCORA,
      )
      .reduce((melhor, opcao) => {
        const diferenca = cobertura(opcao) - cobertura(melhor);
        const maisPerto = Math.abs(opcao - centro) < Math.abs(melhor - centro);
        return diferenca < 0 || (diferenca === 0 && maisPerto) ? opcao : melhor;
      }, centro);
    posicaoCartao = { x, y, origem: cabeDireita ? "0% 50%" : "100% 50%" };
  }

  const botaoZoom =
    "flex size-11 cursor-pointer items-center justify-center border border-borda bg-superficie text-texto shadow-elevado transition-transform duration-300 ease-out-cubic hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque";
  const rotuloFechar = cartao ? textos.fechar(cartao.rotulo) : "";

  return (
    // Focável só por clique: o clique num bairro (SVG, que não recebe foco) deixava o navegador sem saber que o
    // leitor usa o mouse, e o foco no cartão aberto ganhava o contorno do teclado.
    <div
      ref={elemento}
      role="group"
      aria-label={rotulo}
      tabIndex={-1}
      {...eventos}
      onPointerMove={aoMover}
      onPointerLeave={() => {
        setCursor(null);
        onRealcar(null);
      }}
      className="relative size-full cursor-grab touch-pan-x touch-pan-y overflow-hidden bg-fundo select-none active:cursor-grabbing"
    >
      {tamanho.w > 0 && (
        <svg
          aria-hidden
          viewBox={`0 0 ${String(tamanho.w)} ${String(tamanho.h)}`}
          className="absolute inset-0 size-full"
        >
          <m.g
            initial={false}
            animate={{ x: vista.x, y: vista.y, scale: escala }}
            transition={transicao}
            style={{ transformBox: "view-box", originX: 0, originY: 0 }}
          >
            <CamadaBairros
              bairros={base.bairros}
              preenchimentos={preenchimentos}
            />
            <CamadaAgua agua={base.agua} />
            {circulosOrdenados.map(({ bairro, raio }) => (
              <g
                key={bairro.nome}
                transform={`translate(${String(bairro.centro.x)} ${String(bairro.centro.y)})`}
                className="pointer-events-none"
              >
                <m.circle
                  r={RAIO_MAXIMO_PX}
                  initial={false}
                  animate={{ scale: escala > 0 ? raio / escala : 0 }}
                  transition={transicao}
                  vectorEffect="non-scaling-stroke"
                  className="fill-dado-abandonado stroke-terra-900 opacity-80"
                />
              </g>
            ))}
            {/* Contorno com halo branco: a classe mais escura da rampa é quase
                a cor do traço, e sem o halo a seleção some nela. */}
            {contornos.map((bairro) => {
              const selecionado = bairro.nome === bairroSelecionado;
              return (
                <g key={bairro.nome} className="pointer-events-none fill-none">
                  <path
                    d={bairro.d}
                    vectorEffect="non-scaling-stroke"
                    className={`stroke-branco ${selecionado ? "stroke-6" : "stroke-4"}`}
                  />
                  <path
                    d={bairro.d}
                    vectorEffect="non-scaling-stroke"
                    className={`stroke-noite-900 ${selecionado ? "stroke-3" : "stroke-2"}`}
                  />
                </g>
              );
            })}
          </m.g>
        </svg>
      )}

      {/* Ordem do Tab: controles, marcadores e, por último, o cartão. A camada visual vem do z-index. */}
      {children}

      <div
        data-sobreposicao
        className="absolute right-espaco-3 bottom-espaco-3 z-10 flex flex-col"
      >
        <button
          type="button"
          aria-label={textos.aproximar}
          title={textos.aproximar}
          onClick={() => {
            zoomEm(1.6);
          }}
          className={`${botaoZoom} rounded-t-raio-2`}
        >
          <PlusIcon aria-hidden size={20} />
        </button>
        <button
          type="button"
          aria-label={textos.afastar}
          title={textos.afastar}
          disabled={vista.k <= 1}
          onClick={() => {
            zoomEm(1 / 1.6);
          }}
          className={`${botaoZoom} rounded-b-raio-2 border-t-0 disabled:cursor-default disabled:text-texto-suave`}
        >
          <MinusIcon aria-hidden size={20} />
        </button>
        <button
          type="button"
          aria-label={textos.inicio}
          title={textos.inicio}
          onClick={reiniciar}
          className={`${botaoZoom} mt-espaco-2 rounded-raio-2`}
        >
          <CornersOutIcon aria-hidden size={20} />
        </button>
      </div>

      {pontos.map((ponto) => {
        const posicao = base.pontos[ponto.id];
        if (!posicao) return null;
        const { x, y } = noMapa(posicao.x, posicao.y);
        const visivel = x >= 0 && x <= tamanho.w && y >= 0 && y <= tamanho.h;
        const selecionado = ponto.id === predioSelecionado;
        return (
          <m.div
            key={ponto.id}
            inert={!visivel}
            initial={false}
            animate={{ x, y }}
            transition={transicao}
            // Sob o ponteiro ou com o foco, o marcador passa à frente dos vizinhos que o cobrem.
            className={`absolute top-0 left-0 focus-within:z-2 hover:z-2 ${selecionado ? "z-1" : ""} ${visivel ? "" : "invisible"}`}
          >
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2">
              <MarcadorPredio
                situacao={ponto.situacao}
                estado={selecionado ? "selecionado" : "padrao"}
                rotulo={ponto.rotulo}
                pulso={ponto.pulso}
                onSelecionar={(porPonteiro) => {
                  selecionarPonto(ponto.id, x, y, porPonteiro);
                }}
              />
            </div>
          </m.div>
        );
      })}

      {bairroRealcado && cursor && !emGesto && (
        <div
          aria-hidden
          style={{
            transform: `translate(${String(cursor.x + 16)}px, ${String(cursor.y + 16)}px)`,
          }}
          className="pointer-events-none absolute top-0 left-0 z-20 max-w-60 rounded-raio-2 bg-superficie p-espaco-3 font-public-sans text-14 leading-apuracao text-texto shadow-elevado"
        >
          {dica(bairroRealcado)}
        </div>
      )}

      <AnimatePresence>
        {cartao && (
          <m.div
            key={cartao.chave}
            ref={guardarCartao}
            data-sobreposicao
            role="dialog"
            aria-label={cartao.rotulo}
            tabIndex={-1}
            initial={
              gaveta
                ? { opacity: 0, y: 48 }
                : {
                    opacity: 0,
                    scale: 0.85,
                    x: posicaoCartao.x,
                    y: posicaoCartao.y,
                  }
            }
            animate={
              gaveta
                ? { opacity: 1, y: 0 }
                : {
                    opacity: 1,
                    scale: 1,
                    x: posicaoCartao.x,
                    y: posicaoCartao.y,
                  }
            }
            exit={gaveta ? { opacity: 0, y: 48 } : { opacity: 0, scale: 0.92 }}
            transition={{
              ...POP,
              x: transicao,
              y: gaveta ? POP : transicao,
            }}
            style={
              gaveta ? undefined : { transformOrigin: posicaoCartao.origem }
            }
            className={`absolute z-30 overflow-y-auto rounded-raio-2 bg-superficie shadow-elevado focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque ${gaveta ? "inset-x-espaco-2 bottom-espaco-2 max-h-3/5" : "top-0 left-0 max-h-4/5 w-85"}`}
          >
            <button
              type="button"
              aria-label={rotuloFechar}
              title={rotuloFechar}
              onClick={onFecharCartao}
              className="absolute top-espaco-2 right-espaco-2 z-10 flex size-11 cursor-pointer items-center justify-center text-texto transition-transform duration-300 ease-out-cubic hover:scale-110 focus-visible:outline-2 focus-visible:outline-destaque"
            >
              <XIcon aria-hidden size={20} />
            </button>
            {cartao.conteudo}
          </m.div>
        )}
      </AnimatePresence>

      {dicaGesto && (
        <m.p
          role="status"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-none absolute inset-x-espaco-4 bottom-espaco-6 z-40 mx-auto w-fit rounded-raio-2 bg-noite-900 px-espaco-4 py-espaco-2 text-center font-public-sans text-15 leading-texto text-noite-100 shadow-elevado"
        >
          {dicaGesto === "rolagem" ? textos.dicaRolagem : textos.dicaDoisDedos}
        </m.p>
      )}
    </div>
  );
}
