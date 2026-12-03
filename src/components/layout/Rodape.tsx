import { useState } from "react";
import type { ConteudoRodape } from "../../types/pagina-inicial";
import { Botao } from "../ui/Botao";
import { DialogoContribuicao } from "../ui/DialogoContribuicao";
import { ImagemResponsiva } from "../ui/ImagemResponsiva";

interface RodapeProps {
  conteudo: ConteudoRodape;
}

const TITULO_EQUIPE =
  "font-public-sans text-18 leading-texto font-bold tracking-texto";
const NOME = "font-public-sans text-16 leading-5.75 font-bold tracking-texto";

export function Rodape({ conteudo }: RodapeProps) {
  const { docente, discente, contribuicao } = conteudo;
  const [dialogoAberto, setDialogoAberto] = useState(false);

  return (
    <footer id={conteudo.alvo} className="bg-fundo-hero">
      <div className="relative mx-auto max-w-5xl overflow-hidden">
        <ImagemResponsiva
          imagem={conteudo.textura}
          sizes="(min-width: 64rem) 1024px, 100vw"
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-4"
        />
        <div className="relative flex flex-col gap-10 px-6 py-12 md:gap-12 lg:gap-4.5 lg:px-13 lg:py-12.5">
          <div className="flex flex-col gap-12 lg:gap-10.75">
            <div className="flex flex-col items-center gap-8 lg:gap-3.75">
              <div className="flex items-center justify-center gap-10">
                <div className="flex size-34 justify-center">
                  <ImagemResponsiva
                    imagem={conteudo.logoUfpe}
                    sizes="84px"
                    className="h-34 w-21"
                  />
                </div>
                <div className="flex h-35.25 w-34 items-center justify-center">
                  <ImagemResponsiva
                    imagem={conteudo.logoVestigios}
                    sizes="135px"
                    className="h-35 w-33.75"
                  />
                </div>
              </div>
              <p className="text-center font-public-sans text-16 leading-5.75 font-light tracking-texto whitespace-pre-line text-ruina-100 lg:max-w-188.5">
                {conteudo.apresentacao}
              </p>
            </div>

            <div className="flex flex-col items-center gap-10 text-center text-texto-rodape lg:gap-8">
              <div className="flex flex-col items-center gap-4 lg:gap-3">
                <h2 className={TITULO_EQUIPE}>{docente.titulo}</h2>
                <ul className="flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-6 lg:gap-10">
                  {docente.pessoas.map((pessoa) => (
                    <li key={pessoa} className={NOME}>
                      {pessoa}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col items-center gap-5 lg:gap-4.5">
                <h2 className={TITULO_EQUIPE}>{discente.titulo}</h2>
                <div className="flex w-full flex-col items-center gap-10 md:flex-row md:items-start md:justify-center md:gap-6">
                  {discente.cursos.map(({ curso, pessoas }) => (
                    <div
                      key={curso}
                      className="flex w-full flex-col items-center gap-4 md:flex-1"
                    >
                      <h3 className={NOME}>{curso}</h3>
                      <ul className="flex flex-col items-center gap-4">
                        {pessoas.map((pessoa) => (
                          <li key={pessoa} className={NOME}>
                            {pessoa}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full flex-col items-center gap-5 rounded-raio-20 bg-superficie-rodape/41 px-6 py-8 text-center text-areia-100 lg:w-169.5 lg:px-8">
            <div className="flex flex-col gap-3">
              <h2 className="font-public-sans text-28 leading-8.75 font-bold tracking-texto">
                {contribuicao.titulo}
              </h2>
              <p className="font-public-sans text-18 leading-6.75 font-normal">
                {contribuicao.descricao}
              </p>
            </div>
            <Botao
              rotulo={contribuicao.botao}
              tema="B-claro"
              tamanho="tablet"
              onClick={() => {
                setDialogoAberto(true);
              }}
            />
            <DialogoContribuicao
              titulo={contribuicao.titulo}
              descricao={contribuicao.descricao}
              emails={contribuicao.emails}
              aberto={dialogoAberto}
              aoFechar={() => {
                setDialogoAberto(false);
              }}
              rotuloFechar={contribuicao.rotuloFechar}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
