import { domAnimation, LazyMotion } from "motion/react";
import { BarraProgresso } from "../components/layout/BarraProgresso";
import { MapaDosDados } from "../components/sections/MapaDosDados";
import { CabecalhoHistoria } from "../components/ui/CabecalhoHistoria";
import { cabecalhoMapa, textosMapa } from "../content/mapa";
import { porTrasDasRuinas } from "../content/pagina-inicial";
import baseMapa from "../prototipo/mapa-base.json";
import { gerarIndicadoresMock } from "../prototipo/mapa-indicadores-mock";
import { prediosMock } from "../prototipo/mapa-mock";
import type { BaseMapa } from "../types/mapa";

const base: BaseMapa = baseMapa;
const serie = gerarIndicadoresMock(base);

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
            predios={prediosMock}
            base={base}
            serie={serie}
            textos={textosMapa}
          />
        </LazyMotion>
      </main>
    </div>
  );
}
