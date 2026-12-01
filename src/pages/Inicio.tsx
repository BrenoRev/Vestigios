import { MenuMobile } from "../components/layout/MenuMobile";
import { GuiaDeLeitura } from "../components/sections/GuiaDeLeitura";
import { HeroSection } from "../components/sections/HeroSection";
import { Materia } from "../components/sections/Materia";
import { Quebra } from "../components/sections/Quebra";
import {
  casarao,
  futuro,
  responsaveis,
  ribamar,
  valdemar,
} from "../content/materias";
import {
  guia,
  hero,
  indice,
  primeiraMateria,
  quebra,
} from "../content/pagina-inicial";

export function Inicio() {
  return (
    <div className="relative bg-pagina">
      <MenuMobile conteudo={indice} />
      <main>
        <HeroSection conteudo={hero} />
        <Materia conteudo={primeiraMateria} />
        <Quebra conteudo={quebra} />
        <GuiaDeLeitura conteudo={guia} />
        <Materia conteudo={valdemar} />
        <Materia conteudo={casarao} />
        <Materia conteudo={ribamar} />
        <Materia conteudo={responsaveis} />
        <Materia conteudo={futuro} />
      </main>
    </div>
  );
}
