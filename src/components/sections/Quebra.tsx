import { Fragment } from "react";
import type { ConteudoQuebra } from "../../types/pagina-inicial";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";
import { Paralaxe } from "../ui/Paralaxe";
import { Revelar } from "../ui/Revelar";

interface QuebraProps {
  conteudo: ConteudoQuebra;
}

export function Quebra({ conteudo }: QuebraProps) {
  const { estrofes, papel, papelVertical, poste } = conteudo;

  return (
    // No Desktop a seção não recorta, de propósito: o papel sobe 20px sobre o capítulo anterior.
    <section
      id="quebra-poetica"
      className="overflow-hidden bg-pagina lg:overflow-visible"
    >
      <div className="relative mx-auto max-w-5xl pt-12.5 pb-12.5 md:pt-25.5 md:pb-12 lg:pt-13.5 lg:pb-7.5">
        {/* Faixas da paralaxe medidas contra o recorte da seção: no Tablet o papel fica a 6px
            da base e o poste encosta no topo, então o papel desce no máximo 6px e o poste não sobe. */}
        <Paralaxe faixa={[-24, 24]} className="absolute inset-0 md:hidden">
          <ImagemResponsiva
            imagem={papelVertical}
            sizes="336px"
            className="absolute top-8.5 left-2.25 h-149 w-84 max-w-none"
          />
        </Paralaxe>
        <Paralaxe faixa={[-16, 6]} className="absolute inset-0 hidden md:block">
          <ImagemResponsiva
            imagem={papel}
            sizes="(min-width: 1024px) 1042px, 1071px"
            className="absolute max-w-none md:top-8.75 md:left-2 md:h-150.5 md:w-267.75 lg:-top-5 lg:-left-6.5 lg:h-146.5 lg:w-260.5"
          />
        </Paralaxe>
        <Paralaxe faixa={[0, 36]} className="absolute inset-0">
          {/* A caixa da revelação é a do poste: no Mobile ele começa no meio da seção. */}
          <Revelar className="absolute top-73.25 -left-6.75 h-84 w-25.5 md:top-0.25 md:left-2 md:h-143 md:w-43.5 lg:-top-9 lg:left-3 lg:h-140 lg:w-42.5">
            <ImagemResponsiva
              imagem={poste}
              sizes="(min-width: 1024px) 170px, (min-width: 768px) 174px, 102px"
              className="size-full max-w-none"
            />
          </Revelar>
        </Paralaxe>
        {/* No Mobile o recuo é padding e entra na largura da caixa (71 + 226px): com max-w-full, a fonte do
            navegador maior estreita o poema até a borda da tela, em vez de a tela cortar o fim dos versos. */}
        <div className="relative flex h-141.75 w-74.25 max-w-full items-center pl-17.75 md:ml-48.75 md:h-123.25 md:w-auto md:items-start md:pl-0 lg:ml-48">
          <p className="text-center font-newsreader text-16 leading-citacao font-medium tracking-titulo whitespace-pre-line text-tinta-600 md:text-left md:text-20">
            {/* Um verso por bloco, para cada um entrar quando o leitor chega nele; o <br> entre
                estrofes ocupa uma linha, como a linha em branco do texto corrido. */}
            {estrofes.map((versos, estrofe) => (
              <Fragment key={estrofe}>
                {estrofe > 0 ? <br /> : null}
                {versos.map((verso, indice) => (
                  <Revelar
                    key={indice}
                    como="span"
                    ordem={indice}
                    subida={12}
                    naLinhaDeLeitura
                    className="block"
                  >
                    {verso}
                  </Revelar>
                ))}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
