import { useId } from "react";
import type { Pendente } from "../../types/content";
import type { CapituloTeatro } from "../../types/historias";
import { Botao } from "./Botao";
import { ImagemResponsiva } from "./ImagemResponsiva";

/** Medidas de cada uso do cartão, lidas do frame (variam por cartão e por página). */
export interface MedidasCartaoCapitulo {
  cartao: string;
  blocoTitulo?: string;
  titulo: string;
  texto?: string;
  botao: string;
}

interface CartaoCapituloTeatroProps {
  capitulo: CapituloTeatro;
  iconeBotao: Pendente;
  medidas: MedidasCartaoCapitulo;
  /** "li" na lista da abertura; "div" no cartão que encerra cada subpágina. */
  como?: "li" | "div";
}

// Os fundos são a foto do .fig esticada ao tamanho de cada frame (modo STRETCH), por isso object-fill.
export function CartaoCapituloTeatro({
  capitulo,
  iconeBotao,
  medidas,
  como: Elemento = "li",
}: CartaoCapituloTeatroProps) {
  const idTitulo = useId();

  return (
    <Elemento
      className={`relative flex flex-col items-center overflow-hidden rounded-raio-16 py-7.5 text-center text-pagina shadow-elevado lg:h-52.25 lg:flex-row lg:items-end lg:justify-between lg:gap-4.5 lg:text-left ${medidas.cartao}`}
    >
      <div className="absolute inset-0">
        <ImagemResponsiva
          imagem={capitulo.fundo.mobile}
          sizes="316px"
          className="absolute inset-0 size-full object-fill md:hidden"
        />
        <ImagemResponsiva
          imagem={capitulo.fundo.tablet}
          sizes="696px"
          className="absolute inset-0 hidden size-full object-fill md:block lg:hidden"
        />
        <ImagemResponsiva
          imagem={capitulo.fundo.desktop}
          sizes="920px"
          className="absolute inset-0 hidden size-full object-fill lg:block"
        />
        {/* O protótipo não tem este degradê; sem ele, o texto branco fica abaixo do contraste mínimo nas partes claras
            das fotos (WCAG 1.4.3). Escurece onde fica o texto: o centro no Mobile e no Tablet, a faixa de baixo no Desktop. */}
        <span
          aria-hidden
          className="absolute inset-0 bg-radial from-preto/45 from-50% to-transparent lg:bg-linear-to-t lg:from-0% lg:via-preto/35 lg:via-55%"
        />
      </div>
      <div className={`relative flex flex-col ${medidas.blocoTitulo ?? ""}`}>
        <h3
          id={idTitulo}
          className={`font-newsreader leading-none font-semibold text-pagina ${medidas.titulo}`}
        >
          <span className="lg:hidden">
            {capitulo.tituloTabletMobile ?? capitulo.titulo}
          </span>
          <span className="hidden lg:inline">{capitulo.titulo}</span>
        </h3>
        <p
          className={`font-public-sans text-16 leading-5.75 tracking-texto md:text-18 md:leading-6.5 ${medidas.texto ?? ""}`}
        >
          {capitulo.texto}
        </p>
      </div>
      <span className="relative shrink-0">
        <span className="lg:hidden">
          <Botao
            rotulo={capitulo.botaoTabletMobile ?? capitulo.botao}
            tema="F"
            classeTamanho={medidas.botao}
            icone={iconeBotao}
            rota={capitulo.rota}
            transicaoDePagina
            idDescricao={idTitulo}
          />
        </span>
        <span className="hidden lg:inline">
          <Botao
            rotulo={capitulo.botao}
            tema="F"
            classeTamanho={medidas.botao}
            icone={iconeBotao}
            rota={capitulo.rota}
            transicaoDePagina
            idDescricao={idTitulo}
          />
        </span>
      </span>
    </Elemento>
  );
}
