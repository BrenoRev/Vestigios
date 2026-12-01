import { MenuMobile } from "../components/layout/MenuMobile";
import { Rodape } from "../components/layout/Rodape";
import { GuiaDeLeitura } from "../components/sections/GuiaDeLeitura";
import { HeroSection } from "../components/sections/HeroSection";
import { Materia } from "../components/sections/Materia";
import { OFuturoQueQueremos } from "../components/sections/OFuturoQueQueremos";
import { OQueEstaPorTrasDasRuinas } from "../components/sections/OQueEstaPorTrasDasRuinas";
import { Quebra } from "../components/sections/Quebra";
import { QuemPodeMudarEsseCenario } from "../components/sections/QuemPodeMudarEsseCenario";
import { TresHistoriasUmaMesmaCidade } from "../components/sections/TresHistoriasUmaMesmaCidade";
import { UmaCidadeEmDeterioracao } from "../components/sections/UmaCidadeEmDeterioracao";
import {
  casarao,
  futuro,
  responsaveis,
  ribamar,
  valdemar,
} from "../content/materias";
import {
  capitulo1,
  futuroQueQueremos,
  guia,
  hero,
  indice,
  porTrasDasRuinas,
  quebra,
  quemPodeMudar,
  tresHistorias,
} from "../content/pagina-inicial";
import { rodape } from "../content/rodape";

export function Inicio() {
  return (
    <div className="relative bg-pagina">
      <MenuMobile conteudo={indice} />
      <main>
        <HeroSection conteudo={hero} />
        <UmaCidadeEmDeterioracao conteudo={capitulo1} indice={indice} />
        <Quebra conteudo={quebra} />
        <GuiaDeLeitura conteudo={guia} />
        <OQueEstaPorTrasDasRuinas conteudo={porTrasDasRuinas} />
        <TresHistoriasUmaMesmaCidade conteudo={tresHistorias} />
        <QuemPodeMudarEsseCenario conteudo={quemPodeMudar} />
        <OFuturoQueQueremos conteudo={futuroQueQueremos} />
        <Materia conteudo={valdemar} />
        <Materia conteudo={casarao} />
        <Materia conteudo={ribamar} />
        <Materia conteudo={responsaveis} />
        <Materia conteudo={futuro} />
      </main>
      <Rodape conteudo={rodape} />
    </div>
  );
}
