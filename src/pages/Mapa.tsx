import { domAnimation, LazyMotion } from "motion/react";
import { BarraProgresso } from "../components/layout/BarraProgresso";
import {
  MapaDosDados,
  type HistoriaProjetada,
} from "../components/sections/MapaDosDados";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import {
  bairrosCentro,
  cabecalhoMapa,
  historiasNoMapa,
  textosMapa,
} from "../content/mapa";
import { porTrasDasRuinas } from "../content/pagina-inicial";
import { ehPendente } from "../content/pendente";
import baseMapa from "../dados/mapa-base.json";
import dadosMapa from "../dados/mapa-dados.json";
import type { BaseMapa, DadosMapa } from "../types/mapa";

const base: BaseMapa = baseMapa;
const dados: DadosMapa = dadosMapa;

// A mesma projeção de scripts/gerar-mapa-base.mjs, para os poucos pontos que vêm do conteúdo.
function projetar(latitude: number, longitude: number) {
  const { k, tx, ty } = base.projecao;
  const radianos = Math.PI / 180;
  return {
    x: tx + k * longitude * radianos,
    y: ty - k * Math.log(Math.tan(Math.PI / 4 + (latitude * radianos) / 2)),
  };
}

const historias: HistoriaProjetada[] = historiasNoMapa.flatMap((h) =>
  ehPendente(h.localizacao)
    ? []
    : [
        {
          id: h.id,
          nome: h.nome,
          rota: h.rota,
          logradouro: h.localizacao.logradouro,
          ...projetar(h.localizacao.latitude, h.localizacao.longitude),
        },
      ],
);

// O azul do capítulo 3, de onde o leitor chega pelo botão "Destroço em Dados".
export function Mapa() {
  return (
    <div className="min-h-dvh bg-rio-700 text-pagina">
      <BarraProgresso />
      <main id="conteudo">
        <div className="mx-auto max-w-5xl px-5.5 pt-5.5 md:px-12 md:pt-12 lg:px-13 lg:pt-13">
          <CabecalhoHistoria
            conteudo={cabecalhoMapa}
            destino={`/#${porTrasDasRuinas.alvo}`}
            classeEspaco="mt-7 md:mt-12 lg:mt-6"
          />
        </div>
        {/* `m.*` com domAnimation: o componente motion completo pesa ~30 KB gzip a mais. */}
        <LazyMotion features={domAnimation} strict>
          <MapaDosDados
            base={base}
            dados={dados}
            historias={historias}
            bairrosCentro={bairrosCentro}
            textos={textosMapa.conteudo}
          />
        </LazyMotion>
      </main>
    </div>
  );
}
