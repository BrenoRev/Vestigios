import { MenuMobile } from "../components/layout/MenuMobile";
import { Rodape } from "../components/layout/Rodape";
import { Agradecimentos } from "../components/sections/Agradecimentos";
import { GuiaDeLeitura } from "../components/sections/GuiaDeLeitura";
import { HeroSection } from "../components/sections/HeroSection";
import { LeiaTambem } from "../components/sections/LeiaTambem";
import { OFuturoQueQueremos } from "../components/sections/OFuturoQueQueremos";
import { OQueEstaPorTrasDasRuinas } from "../components/sections/OQueEstaPorTrasDasRuinas";
import { Quebra } from "../components/sections/Quebra";
import { QuemPodeMudarEsseCenario } from "../components/sections/QuemPodeMudarEsseCenario";
import { TeatroValdemarDeOliveira } from "../components/sections/TeatroValdemarDeOliveira";
import { UmaCidadeEmDeterioracao } from "../components/sections/UmaCidadeEmDeterioracao";
import {
  agradecimentos,
  capitulo1,
  futuroQueQueremos,
  guia,
  hero,
  indice,
  leiaTambem,
  porTrasDasRuinas,
  quebra,
  quemPodeMudar,
} from "../content/pagina-inicial";
import { rodape } from "../content/rodape";
import { teatroValdemarDeOliveira } from "../content/teatro-valdemar-de-oliveira";

export function Inicio() {
  return (
    <div className="relative bg-pagina">
      <MenuMobile conteudo={indice} />
      <main id="conteudo">
        <HeroSection conteudo={hero} />
        <UmaCidadeEmDeterioracao conteudo={capitulo1} indice={indice} />
        <Quebra conteudo={quebra} />
        <GuiaDeLeitura conteudo={guia} />
        <OQueEstaPorTrasDasRuinas conteudo={porTrasDasRuinas} />
        <TeatroValdemarDeOliveira conteudo={teatroValdemarDeOliveira} />
        <LeiaTambem conteudo={leiaTambem} />
        <QuemPodeMudarEsseCenario conteudo={quemPodeMudar} />
        <OFuturoQueQueremos conteudo={futuroQueQueremos} />
        <Agradecimentos conteudo={agradecimentos} />
      </main>
      <Rodape conteudo={rodape} />
    </div>
  );
}
