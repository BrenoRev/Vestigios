import { CaretDownIcon } from "@phosphor-icons/react";
import { useEffect, useId, useMemo, useState } from "react";
import { useVistaMapa } from "../../hooks/useVistaMapa";
import type {
  BaseMapa,
  DadosMapa,
  IdIndicador,
  IndicadoresBairro,
  RuaLicenciada,
  PontoProjetado,
  RuaVistoriada,
  SituacaoPonto,
  TextosMapa,
} from "../../types/mapa";
import { Container } from "../layout/Container";
import { Botao } from "../ui/Botao";
import { Filtro } from "../ui/Filtro";
import { LegendaIndicador } from "../ui/LegendaIndicador";
import { LegendaSituacao } from "../ui/LegendaSituacao";
import {
  MapaInterativo,
  type CartaoMapa,
  type PontoMapa,
} from "../ui/MapaInterativo";
import { COR_SITUACAO } from "../ui/MarcadorPredio";
import { RankingBairros } from "../ui/RankingBairros";

export interface HistoriaProjetada extends PontoProjetado {
  id: string;
  nome: string;
  rota: string;
  logradouro: string;
}

interface MapaDosDadosProps {
  base: BaseMapa;
  dados: DadosMapa;
  historias: readonly HistoriaProjetada[];
  /** Bairros que as camadas de pontos cobrem; "Ver o Centro" enquadra a soma das caixas deles. */
  bairrosCentro: readonly string[];
  textos: TextosMapa;
}

const INDICADORES: readonly IdIndicador[] = ["vagos", "variacao"];

/**
 * vagos: rampa sequencial de um só matiz (cobre → terra), claro com 2:1 sobre o branco.
 * variacao: divergente com o zero como quebra; perda no matiz da ferrugem, ganho no azul,
 * a claridade crescendo do zero para fora nos dois braços e degraus equivalentes.
 */
const CLASSES: Record<IdIndicador, readonly { fill: string; bg: string }[]> = {
  vagos: [
    { fill: "fill-cobre-300", bg: "bg-cobre-300" },
    { fill: "fill-ferrugem-700", bg: "bg-ferrugem-700" },
    { fill: "fill-ferrugem-600", bg: "bg-ferrugem-600" },
    { fill: "fill-terra-900", bg: "bg-terra-900" },
  ],
  variacao: [
    { fill: "fill-ferrugem-700", bg: "bg-ferrugem-700" },
    { fill: "fill-salmao-300", bg: "bg-salmao-300" },
    { fill: "fill-azul-400", bg: "bg-azul-400" },
    { fill: "fill-azul-700", bg: "bg-azul-700" },
  ],
};
// O ranking flutua sobre o mapa: cinco linhas cabem sem cobrir o Centro.
const TAMANHO_RANKING = 5;
const K_MAXIMO = 14;
// Bairros pequenos do Centro encheriam a tela; até 6× ainda mostra os vizinhos.
const K_ENQUADRAMENTO = 6;
// Abaixo disso o Centro é um borrão de marcadores: ligar uma camada leva até ele.
const K_CAMADAS = 2;
// O círculo da rua com mais vistorias tem a área de toque; a área dos outros é proporcional.
const DIAMETRO_MAXIMO_PX = 44;
const AREA_TOQUE_PX = 44;
const CAIXA_PAINEL =
  "rounded-raio-2 bg-superficie p-espaco-4 font-public-sans shadow-elevado";
const PAINEL = `absolute z-10 ${CAIXA_PAINEL}`;
const TEXTO_CARTAO = "text-15 leading-texto";
// A folga de 4px em volta deixa o anel de foco aparecer dentro da área que rola.
// 6px acima e abaixo no Mobile: a linha rola, e a área de toque de 44px dos botões de 32px não pode ser cortada.
const LINHA_CONTROLES =
  "-mx-espaco-1 flex gap-espaco-3 overflow-x-auto px-espaco-1 py-1.5 md:gap-espaco-2 md:py-espaco-1 md:flex-wrap";
// Botões de 32px no Mobile, com a área de toque de 44px no `after`; a partir do md, o tamanho do Figma.
const FILTRO_COMPACTO =
  "relative inline-flex h-8 items-center px-espaco-3 text-14 after:absolute after:-inset-1.5 md:h-auto md:min-h-11 md:px-espaco-4 md:py-espaco-3 md:text-15 md:leading-mapa-corpo md:after:hidden";
const BOTAO_COMPACTO =
  "h-8 min-h-8 px-3 text-14 after:absolute after:-inset-1.5 md:h-auto md:min-h-11 md:px-3.5 md:py-2 md:text-16 md:after:hidden";
const NOTA = "font-ibm-plex-mono text-12 leading-apuracao text-texto-suave";
// O Mac aproxima com ⌘ + rolagem (a pinça do trackpad chega assim); o iPad com teclado também.
const MAC = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);

const inteiro = new Intl.NumberFormat("pt-BR");
const decimal = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const comSinal = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
  signDisplay: "exceptZero",
});
const inteiroComSinal = new Intl.NumberFormat("pt-BR", {
  signDisplay: "exceptZero",
});

const formatar = (id: IdIndicador, v: number) =>
  id === "variacao" ? comSinal.format(v) : decimal.format(v);

function mesAno(data: string) {
  const [ano, mes] = data.split("-");
  return mes ? `${mes}/${ano ?? ""}` : data;
}

function diaMesAno(data: string) {
  const [ano, mes, dia] = data.split("-");
  return dia && mes ? `${dia}/${mes}/${ano ?? ""}` : mesAno(data);
}

const situacaoLote = (lote: RuaLicenciada): SituacaoPonto =>
  lote.situacao === "reformado" ? "reformado" : "emObra";

const valorDe = (b: IndicadoresBairro | undefined, id: IdIndicador) =>
  b?.[id] ?? null;

function caixaDe(caixas: readonly (readonly number[])[]) {
  return [
    Math.min(...caixas.map((c) => c[0] ?? Infinity)),
    Math.min(...caixas.map((c) => c[1] ?? Infinity)),
    Math.max(...caixas.map((c) => c[2] ?? -Infinity)),
    Math.max(...caixas.map((c) => c[3] ?? -Infinity)),
  ];
}

export function MapaDosDados({
  base,
  dados,
  historias,
  bairrosCentro,
  textos,
}: MapaDosDadosProps) {
  const [indicadorId, setIndicadorId] = useState<IdIndicador>("vagos");
  const [bairroSelecionado, setBairroSelecionado] = useState<string | null>(
    null,
  );
  const [bairroRealcado, setBairroRealcado] = useState<string | null>(null);
  const [mostrarVistorias, setMostrarVistorias] = useState(false);
  const [mostrarLicencas, setMostrarLicencas] = useState(false);
  const [pontoSelecionado, setPontoSelecionado] = useState<string | null>(null);
  const idTitulo = useId();
  const idRanking = useId();
  const [rankingAberto, setRankingAberto] = useState(false);
  const idFontes = useId();
  const [fontesAbertas, setFontesAbertas] = useState(false);
  const idLegenda = useId();
  const [legendaAberta, setLegendaAberta] = useState(false);

  const controle = useVistaMapa({
    lado: base.lado,
    kMaximo: K_MAXIMO,
    onToque: (alvo) => {
      const nome =
        alvo?.closest("[data-bairro]")?.getAttribute("data-bairro") ?? null;
      if (nome) selecionarBairro(nome, false);
      else fecharCartao();
    },
  });

  const textoIndicador = textos.indicadores[indicadorId];
  const quebras = dados.quebras[indicadorId];
  const classes = CLASSES[indicadorId];
  const classeDe = (v: number) => quebras.filter((q) => v > q).length;

  const caixaCentro = useMemo(
    () =>
      caixaDe(
        base.bairros
          .filter((b) => bairrosCentro.includes(b.nome))
          .map((b) => b.caixa),
      ),
    [base, bairrosCentro],
  );

  const ordenados = useMemo(
    () =>
      base.bairros
        .map((b) => [b.nome, valorDe(dados.bairros[b.nome], indicadorId)])
        .filter((par): par is [string, number] => par[1] !== null)
        .sort(([, a], [, b]) => b - a),
    [base, dados, indicadorId],
  );
  const semDado = base.bairros.length - ordenados.length;
  const posicaoDe = (nome: string) =>
    ordenados.findIndex(([n]) => n === nome) + 1;

  const preenchimentos = useMemo(() => {
    const resultado: Record<string, string> = {};
    for (const [nome, v] of ordenados)
      resultado[nome] =
        CLASSES[indicadorId][quebras.filter((q) => v > q).length]?.fill ?? "";
    return resultado;
  }, [ordenados, indicadorId, quebras]);

  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key !== "Escape") return;
      setBairroSelecionado(null);
      setPontoSelecionado(null);
    }
    window.addEventListener("keydown", aoTeclar);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  function fecharCartao() {
    setBairroSelecionado(null);
    setPontoSelecionado(null);
  }

  function selecionarBairro(nome: string, enquadrar = true) {
    setPontoSelecionado(null);
    if (nome === bairroSelecionado && !enquadrar) {
      setBairroSelecionado(null);
      return;
    }
    setBairroSelecionado(nome);
    const bairro = base.bairros.find((b) => b.nome === nome);
    if (bairro && enquadrar)
      controle.enquadrar(bairro.caixa, 0.45, K_ENQUADRAMENTO);
  }

  function selecionarPonto(id: string) {
    setBairroSelecionado(null);
    setPontoSelecionado(id === pontoSelecionado ? null : id);
  }

  function verCentro() {
    controle.enquadrar(caixaCentro, 0.85, K_ENQUADRAMENTO);
  }

  function alternarCamada(
    ligada: boolean,
    mudar: (nova: boolean) => void,
    prefixo: string,
  ) {
    mudar(!ligada);
    if (ligada && pontoSelecionado?.startsWith(prefixo))
      setPontoSelecionado(null);
    if (!ligada && controle.vista.k < K_CAMADAS) verCentro();
  }

  const maiorTotal = Math.max(1, ...dados.vistorias.map((v) => v.total));
  const diametroDe = (total: number) =>
    DIAMETRO_MAXIMO_PX * Math.sqrt(total / maiorTotal);

  // Alvará e habite-se da mesma rua caem no mesmo ponto: cada um vai meia área de toque para um lado.
  const lugaresComAsDuas = new Set(
    dados.licencas
      .filter((l) =>
        dados.licencas.some(
          (o) => o.x === l.x && o.y === l.y && o.situacao !== l.situacao,
        ),
      )
      .map((l) => `${String(l.x)},${String(l.y)}`),
  );
  const deslocamentoLicenca = (l: RuaLicenciada) =>
    lugaresComAsDuas.has(`${String(l.x)},${String(l.y)}`)
      ? (situacaoLote(l) === "emObra" ? -1 : 1) * (AREA_TOQUE_PX / 2)
      : 0;

  const pontos: PontoMapa[] = [
    ...(mostrarVistorias
      ? dados.vistorias.map((v) => ({
          id: v.id,
          situacao: "vistoria" as const,
          rotulo: textos.rotuloPonto.vistoria(v.rua, v.total),
          x: v.x,
          y: v.y,
          diametro: diametroDe(v.total),
        }))
      : []),
    ...(mostrarLicencas
      ? dados.licencas.map((l) => ({
          id: l.id,
          situacao: situacaoLote(l),
          rotulo: textos.rotuloPonto.licenca(
            l.rua,
            textos.situacoes[situacaoLote(l)],
            l.lotes,
          ),
          x: l.x,
          y: l.y,
          deslocamento: deslocamentoLicenca(l),
        }))
      : []),
    ...historias.map((h) => ({
      id: h.id,
      situacao: "historia" as const,
      rotulo: textos.rotuloPonto.historia(h.nome),
      x: h.x,
      y: h.y,
    })),
  ];

  const classesLegenda = classes.map((c, i) => {
    const naClasse = ordenados
      .map(([, v]) => v)
      .filter((v) => classeDe(v) === i);
    const de = Math.min(...naClasse);
    const ate = Math.max(...naClasse);
    return {
      rotulo: naClasse.length
        ? textos.faixa(formatar(indicadorId, de), formatar(indicadorId, ate))
        : "",
      classe: c.bg,
      quantidade: naClasse.length,
    };
  });

  const circulosLegenda = [maiorTotal, Math.round(maiorTotal / 4), 1].map(
    (total) => ({
      rotulo: inteiro.format(total),
      raio: Math.sqrt(total / maiorTotal),
    }),
  );

  const maiorDoRanking = Math.max(0, ordenados[0]?.[1] ?? 0);
  const ranking = ordenados.slice(0, TAMANHO_RANKING).map(([nome, v]) => ({
    nome,
    valor: formatar(indicadorId, v),
    proporcao: maiorDoRanking > 0 ? Math.max(0, v) / maiorDoRanking : 0,
    classe: classes[classeDe(v)]?.bg ?? "",
  }));

  const itensLegenda: { situacao: SituacaoPonto; rotulo: string }[] = [
    { situacao: "historia", rotulo: textos.situacoes.historia },
    ...(mostrarVistorias
      ? [{ situacao: "vistoria" as const, rotulo: textos.situacoes.vistoria }]
      : []),
    ...(mostrarLicencas
      ? (["emObra", "reformado"] as const).map((situacao) => ({
          situacao,
          rotulo: textos.situacoes[situacao],
        }))
      : []),
  ];

  const bairro = base.bairros.find((b) => b.nome === bairroSelecionado);
  const vistoria = dados.vistorias.find((v) => v.id === pontoSelecionado);
  const lote = dados.licencas.find((l) => l.id === pontoSelecionado);
  const historia = historias.find((h) => h.id === pontoSelecionado);

  let cartao: CartaoMapa | null = null;
  if (bairro) {
    const indicadores = dados.bairros[bairro.nome];
    const valor = valorDe(indicadores, indicadorId);
    cartao = {
      chave: `bairro-${bairro.nome}`,
      ancora: bairro.centro,
      rotulo: bairro.nome,
      conteudo: (
        <div className="p-espaco-5 font-public-sans">
          <h2 className="pr-espaco-6 font-newsreader text-28 leading-none font-semibold">
            {bairro.nome}
          </h2>
          <p className="mt-espaco-2 text-14 leading-apuracao text-texto-suave">
            {valor === null
              ? textoIndicador.nome
              : textos.comPosicao(
                  textoIndicador.nome,
                  textos.posicao(posicaoDe(bairro.nome), ordenados.length),
                )}
          </p>
          <p className={`mt-espaco-3 ${TEXTO_CARTAO}`}>
            <span className="font-ibm-plex-mono text-40 leading-none font-semibold text-ferrugem-600 tabular-nums">
              {valor === null ? textos.semDado : formatar(indicadorId, valor)}
            </span>{" "}
            {valor === null ? null : textoIndicador.unidade}
          </p>
          <IndicadoresCartao
            indicadorId={indicadorId}
            indicadores={indicadores}
            textos={textos}
          />
          <p className={`mt-espaco-3 ${TEXTO_CARTAO}`}>
            {textoIndicador.descricao}
          </p>
          <p className={`mt-espaco-2 ${NOTA}`}>{textoIndicador.referencia}</p>
        </div>
      ),
    };
  } else if (vistoria) {
    cartao = {
      chave: vistoria.id,
      ancora: vistoria,
      rotulo: vistoria.rua,
      conteudo: <CartaoVistoria vistoria={vistoria} textos={textos} />,
    };
  } else if (lote) {
    cartao = {
      chave: lote.id,
      ancora: lote,
      rotulo: lote.rua,
      conteudo: <CartaoLote lote={lote} textos={textos} />,
    };
  } else if (historia) {
    cartao = {
      chave: historia.id,
      ancora: historia,
      rotulo: historia.nome,
      conteudo: (
        <div className="flex flex-col items-start gap-espaco-3 p-espaco-5 font-public-sans">
          <h2 className="pr-espaco-6 font-newsreader text-28 leading-none font-semibold">
            {historia.nome}
          </h2>
          <p className={NOTA}>
            {textos.historia.localizacao(historia.logradouro)}
          </p>
          <Botao
            rotulo={textos.historia.lerHistoria}
            tema="B"
            tamanho="tablet"
            rota={historia.rota}
            transicaoDePagina
          />
        </div>
      ),
    };
  }

  const periodoVistorias = textos.periodo(
    mesAno(dados.periodos.vistorias.de),
    mesAno(dados.periodos.vistorias.ate),
  );
  const periodoLicencas = textos.periodo(
    mesAno(dados.periodos.licencas.de),
    mesAno(dados.periodos.licencas.ate),
  );

  return (
    <section id="mapa-dos-dados" aria-labelledby={idTitulo}>
      <h2 id={idTitulo} className="sr-only">
        {textos.titulo}
      </h2>
      <Container className="flex flex-col items-start gap-espaco-4 pt-espaco-6 pb-espaco-7 md:pt-espaco-7 md:pb-espaco-8">
        <p className="max-w-2xl font-public-sans text-16 leading-5.75 font-medium tracking-texto md:text-18 md:leading-6.5">
          {textos.introducao}
        </p>
        <p className="max-w-2xl font-public-sans text-14 leading-texto tracking-texto md:text-16">
          {textos.dicaGestos}
        </p>
        <div className="md:hidden">
          <BotaoRecolher
            rotulo={textos.verFontes}
            aberto={fontesAbertas}
            controla={idFontes}
            onAlternar={() => {
              setFontesAbertas(!fontesAbertas);
            }}
          />
        </div>
        <div
          id={idFontes}
          className={`${fontesAbertas ? "flex" : "hidden"} flex-col gap-espaco-4 md:flex`}
        >
          <p className="max-w-2xl font-ibm-plex-mono text-12 leading-apuracao md:text-14">
            {textos.regraCodificacao}
          </p>
          <p className="max-w-2xl font-ibm-plex-mono text-12 leading-apuracao md:text-14">
            {textos.metodologia(periodoVistorias, periodoLicencas)}
          </p>
          <p className="max-w-2xl font-ibm-plex-mono text-12 leading-apuracao md:text-14">
            {textos.fontes}
          </p>
        </div>
      </Container>
      {/* Painéis e mapa ficam claros: as rampas do coroplético foram validadas sobre o branco. */}
      <div data-tema="c" className="h-dvh w-full text-texto">
        <MapaInterativo
          base={base}
          controle={controle}
          preenchimentos={preenchimentos}
          bairroSelecionado={bairroSelecionado}
          bairroRealcado={bairroRealcado}
          onRealcar={setBairroRealcado}
          dica={(nome) => {
            const v = valorDe(dados.bairros[nome], indicadorId);
            return (
              <>
                <strong className="block font-newsreader text-18 leading-none font-semibold">
                  {nome}
                </strong>
                <span className="block">
                  {v === null
                    ? textos.semDado
                    : textos.valorComUnidade(
                        formatar(indicadorId, v),
                        textoIndicador.unidade,
                      )}
                </span>
                {v === null ? null : (
                  <span className="block text-texto-suave">
                    {textos.posicao(posicaoDe(nome), ordenados.length)}
                  </span>
                )}
              </>
            );
          }}
          pontos={pontos}
          pontoSelecionado={pontoSelecionado}
          onSelecionarPonto={selecionarPonto}
          cartao={cartao}
          onFecharCartao={fecharCartao}
          rotulo={textos.rotuloMapa}
          textos={{
            ...textos.zoom,
            dicaRolagem: MAC ? textos.dicas.rolagemMac : textos.dicas.rolagem,
            dicaDoisDedos: textos.dicas.doisDedos,
            fechar: textos.fechar,
          }}
        >
          <div
            data-sobreposicao
            className={`${PAINEL} top-espaco-3 right-espaco-3 left-espaco-3 md:right-auto md:w-md`}
          >
            {/* Sem min-w-0, o fieldset cresce até caber os filtros e vaza do painel a 320px. No Mobile cada linha rola
                na horizontal, para os controles não cobrirem o mapa. */}
            <fieldset className="min-w-0">
              <legend className="sr-only">{textos.rotuloIndicadores}</legend>
              <div className={LINHA_CONTROLES}>
                {INDICADORES.map((id) => (
                  <div key={id} className="shrink-0">
                    <Filtro
                      classeTamanho={FILTRO_COMPACTO}
                      rotulo={textos.indicadores[id].nome}
                      estado={id === indicadorId ? "ativo" : "inativo"}
                      onAlternar={() => {
                        setIndicadorId(id);
                      }}
                    />
                  </div>
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0 md:mt-espaco-1">
              <legend className="sr-only">{textos.camadas.rotulo}</legend>
              <div className={`${LINHA_CONTROLES} items-center`}>
                <div className="shrink-0">
                  <Filtro
                    classeTamanho={FILTRO_COMPACTO}
                    rotulo={textos.camadas.vistorias}
                    rotuloAcessivel={textos.camadas.rotuloVistorias}
                    estado={mostrarVistorias ? "ativo" : "inativo"}
                    onAlternar={() => {
                      alternarCamada(
                        mostrarVistorias,
                        setMostrarVistorias,
                        "vistoria-",
                      );
                    }}
                  />
                </div>
                <div className="shrink-0">
                  <Filtro
                    classeTamanho={FILTRO_COMPACTO}
                    rotulo={textos.camadas.licencas}
                    rotuloAcessivel={textos.camadas.rotuloLicencas}
                    estado={mostrarLicencas ? "ativo" : "inativo"}
                    onAlternar={() => {
                      alternarCamada(
                        mostrarLicencas,
                        setMostrarLicencas,
                        "licenca-",
                      );
                    }}
                  />
                </div>
                <div className="shrink-0">
                  <Botao
                    rotulo={textos.verCentro}
                    tema="A"
                    classeTamanho={BOTAO_COMPACTO}
                    onClick={verCentro}
                  />
                </div>
              </div>
            </fieldset>
            <p className={`mt-espaco-2 hidden md:block ${NOTA}`}>
              {textos.recorte}
            </p>
          </div>

          {/* No Mobile, a moldura termina antes da coluna dos botões de zoom (44px e duas margens de 12px): a 320px a
              legenda encolhe em vez de passar por baixo deles. Só o painel recebe o ponteiro. */}
          <div
            data-sobreposicao
            className="pointer-events-none absolute right-17 bottom-espaco-3 left-espaco-3 z-10 max-w-xs md:right-auto"
          >
            <div
              className={`${CAIXA_PAINEL} pointer-events-auto w-fit max-w-full`}
            >
              <div className="flex items-center justify-between gap-espaco-3">
                <p className="font-newsreader text-20 leading-none font-semibold">
                  {textoIndicador.nome}
                </p>
                <div className="-my-espaco-2 md:hidden">
                  <BotaoRecolher
                    rotulo={textos.verLegenda}
                    aberto={legendaAberta}
                    controla={idLegenda}
                    onAlternar={() => {
                      setLegendaAberta(!legendaAberta);
                    }}
                  />
                </div>
              </div>
              {/* No Mobile a legenda começa recolhida, para o mapa aparecer; a partir do md fica sempre aberta. */}
              <div
                id={idLegenda}
                className={legendaAberta ? "" : "hidden md:block"}
              >
                <p className={`mt-espaco-1 ${NOTA}`}>
                  {textoIndicador.referencia}
                </p>
                <p className={`mt-espaco-1 md:hidden ${NOTA}`}>
                  {textos.recorte}
                </p>
                <div className="mt-espaco-2">
                  <LegendaIndicador
                    titulo={textoIndicador.classificacao}
                    sufixoQuantidade={textos.bairrosNaClasse}
                    total={base.bairros.length}
                    classes={[
                      ...classesLegenda,
                      ...(semDado > 0
                        ? [
                            {
                              rotulo: textos.semDado,
                              classe: "bg-superficie border border-borda",
                              quantidade: semDado,
                            },
                          ]
                        : []),
                    ]}
                  />
                </div>
                {/* Forma e cor dos marcadores (WCAG 1.4.1): a legenda fica também no Mobile. */}
                <div className="mt-espaco-2 text-14 leading-apuracao md:mt-espaco-3">
                  <p className="sr-only text-texto-suave md:not-sr-only">
                    {textos.legendaPontos}
                  </p>
                  {/* No Mobile a lista quebra na largura que a legenda já tem, em vez de alargar o painel. */}
                  <div className="contain-inline-size md:mt-espaco-1 md:contain-none">
                    <LegendaSituacao itens={itensLegenda} />
                  </div>
                  {mostrarVistorias && (
                    <p className="mt-espaco-1 font-public-sans text-12 leading-texto text-texto-suave md:hidden">
                      {textos.legendaCirculos}
                    </p>
                  )}
                  {mostrarVistorias && (
                    <div className="mt-espaco-2 hidden md:block">
                      <LegendaIndicador
                        titulo={textos.legendaCirculos}
                        sufixoQuantidade={textos.bairrosNaClasse}
                        total={0}
                        circulos={circulosLegenda}
                        raioMaximoPx={DIAMETRO_MAXIMO_PX / 2}
                      />
                    </div>
                  )}
                </div>
                {/* Abaixo do lg o ranking não cabe como painel próprio: fica recolhido na legenda, para o leitor de
                  tela e o teclado chegarem aos valores sem o mapa. */}
                <div className="mt-espaco-2 lg:hidden">
                  <BotaoRecolher
                    rotulo={textos.verRanking}
                    aberto={rankingAberto}
                    controla={idRanking}
                    onAlternar={() => {
                      setRankingAberto(!rankingAberto);
                    }}
                  />
                  <div id={idRanking} hidden={!rankingAberto}>
                    <RankingBairros
                      titulo={textoIndicador.ranking}
                      itens={ranking}
                      selecionado={bairroSelecionado}
                      onSelecionar={selecionarBairro}
                      onRealcar={setBairroRealcado}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            data-sobreposicao
            data-ranking
            className={`${PAINEL} top-espaco-3 right-espaco-3 hidden w-72 lg:block`}
          >
            <RankingBairros
              titulo={textoIndicador.ranking}
              itens={ranking}
              selecionado={bairroSelecionado}
              onSelecionar={selecionarBairro}
              onRealcar={setBairroRealcado}
            />
          </div>
        </MapaInterativo>
      </div>
    </section>
  );
}

/** Mostra e esconde um bloco (`aria-expanded` e `aria-controls`), sem animação. */
function BotaoRecolher({
  rotulo,
  aberto,
  controla,
  onAlternar,
}: {
  rotulo: string;
  aberto: boolean;
  controla: string;
  onAlternar: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={aberto}
      aria-controls={controla}
      onClick={onAlternar}
      className="flex min-h-11 items-center gap-espaco-2 font-public-sans text-14 leading-apuracao font-semibold decoration-from-font hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
    >
      <CaretDownIcon
        aria-hidden
        size={14}
        className={aberto ? "rotate-180" : ""}
      />
      {rotulo}
    </button>
  );
}

function IndicadoresCartao({
  indicadorId,
  indicadores,
  textos,
}: {
  indicadorId: IdIndicador;
  indicadores: IndicadoresBairro | undefined;
  textos: TextosMapa;
}) {
  if (!indicadores) return null;
  const { domParticulares, domVagos, pop2010, pop2022 } = indicadores;
  if (indicadorId === "vagos")
    return domVagos === null || domParticulares === null ? null : (
      <p className={`mt-espaco-3 ${TEXTO_CARTAO}`}>
        {textos.bairro.domicilios(
          inteiro.format(domVagos),
          inteiro.format(domParticulares),
        )}
      </p>
    );
  // Em bairros pequenos a taxa engana sozinha: os números absolutos ficam ao lado.
  return pop2010 === null || pop2022 === null ? null : (
    <p className={`mt-espaco-3 ${TEXTO_CARTAO}`}>
      {textos.bairro.populacao(
        inteiro.format(pop2010),
        inteiro.format(pop2022),
        inteiroComSinal.format(pop2022 - pop2010),
      )}
    </p>
  );
}

function CartaoVistoria({
  vistoria,
  textos,
}: {
  vistoria: RuaVistoriada;
  textos: TextosMapa;
}) {
  const graus = [
    { rotulo: textos.vistoria.r3, total: vistoria.r3 },
    { rotulo: textos.vistoria.r4, total: vistoria.r4 },
    { rotulo: textos.vistoria.desabamento, total: vistoria.desabamentos },
  ].filter((g) => g.total > 0);
  return (
    <div className="p-espaco-5 font-public-sans">
      <h2 className="pr-espaco-6 font-newsreader text-28 leading-none font-semibold">
        {vistoria.rua}
      </h2>
      <p className="mt-espaco-2 text-14 leading-apuracao text-texto-suave">
        {vistoria.bairro}
      </p>
      <p className="mt-espaco-3 font-ibm-plex-mono text-18 leading-6.5 font-semibold text-ferrugem-600">
        {textos.vistoria.titulo(vistoria.total)}
      </p>
      <h3 className={`mt-espaco-3 ${NOTA}`}>{textos.vistoria.graus}</h3>
      <dl className={`mt-espaco-1 ${TEXTO_CARTAO}`}>
        {graus.map((g) => (
          <div key={g.rotulo} className="flex justify-between gap-espaco-3">
            <dt>{g.rotulo}</dt>
            <dd className="tabular-nums">{inteiro.format(g.total)}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-espaco-1 ${NOTA}`}>{textos.vistoria.escala}</p>
      <p className={`mt-espaco-3 ${NOTA}`}>
        {textos.vistoria.datas(
          mesAno(vistoria.primeira),
          mesAno(vistoria.ultima),
        )}
      </p>
      <p className={`mt-espaco-3 ${TEXTO_CARTAO}`}>{textos.vistoria.aviso}</p>
      <p className={`mt-espaco-2 ${NOTA}`}>{textos.vistoria.localizacao}</p>
    </div>
  );
}

// Subunidades de um mesmo prédio recebem o mesmo processo no mesmo dia: uma linha com a contagem.
function agruparProcessos(processos: RuaLicenciada["processos"]) {
  const grupos = new Map<
    string,
    { tipo: string; data: string; quantidade: number }
  >();
  for (const p of processos) {
    const chave = `${p.tipo}|${p.data}`;
    const grupo = grupos.get(chave) ?? { ...p, quantidade: 0 };
    grupo.quantidade++;
    grupos.set(chave, grupo);
  }
  return [...grupos.values()];
}

function CartaoLote({
  lote,
  textos,
}: {
  lote: RuaLicenciada;
  textos: TextosMapa;
}) {
  const situacao = situacaoLote(lote);
  return (
    <div className="p-espaco-5 font-public-sans">
      <h2 className="pr-espaco-6 font-newsreader text-28 leading-none font-semibold">
        {lote.rua}
      </h2>
      <p className="mt-espaco-2 text-14 leading-apuracao text-texto-suave">
        {lote.bairro}
      </p>
      <p className="mt-espaco-3 inline-flex items-center gap-espaco-2 bg-papel-200 px-espaco-2 py-espaco-1 text-14 leading-apuracao text-tinta-900">
        <span aria-hidden className={`size-3.5 ${COR_SITUACAO[situacao]}`} />
        {textos.situacoes[situacao]}
      </p>
      <p className="mt-espaco-3 font-ibm-plex-mono text-18 leading-6.5 font-semibold text-ferrugem-600">
        {textos.licenca.lotes(lote.lotes)}
      </p>
      <h3 className={`mt-espaco-4 ${NOTA}`}>{textos.licenca.titulo}</h3>
      <ul className={`mt-espaco-1 ${TEXTO_CARTAO}`}>
        {agruparProcessos(lote.processos).map((p) => (
          <li key={`${p.tipo}-${p.data}`}>
            {textos.licenca.processo(
              textos.processos[p.tipo] ?? p.tipo,
              diaMesAno(p.data),
              p.quantidade,
            )}
          </li>
        ))}
      </ul>
      <p className={`mt-espaco-3 ${TEXTO_CARTAO}`}>{textos.licenca.aviso}</p>
      <p className={`mt-espaco-2 ${NOTA}`}>{textos.licenca.localizacao}</p>
    </div>
  );
}
