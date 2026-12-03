import { useId, useState } from "react";
import { ehPendente } from "../../content/pendente";
import type { DepoimentoTeatro } from "../../types/historias";
import { Botao } from "./Botao";
import { DialogoDepoimento } from "./DialogoDepoimento";
import { EspacoReservado } from "./EspacoReservado";
import { ImagemResponsiva } from "./ImagemResponsiva";
import { Texto } from "./Texto";

interface CartaoDepoimentoProps {
  depoimento: DepoimentoTeatro;
  rotuloBotao: string;
  rotuloFechar: string;
  /** Fundo, corpo do nome e tamanho do botão, para quem quiser variar um cartão. */
  classeCartao?: string;
  classeNome?: string;
  classePapel?: string;
  classeBotao?: string;
}

export function CartaoDepoimento({
  depoimento,
  rotuloBotao,
  rotuloFechar,
  classeCartao = "bg-cartao-teatro",
  classeNome = "text-24 md:text-28 lg:text-32",
  classePapel = "text-16",
  classeBotao = "px-3.5 py-2 text-14 md:text-16 lg:text-14",
}: CartaoDepoimentoProps) {
  const [aberto, setAberto] = useState(false);
  const idNome = useId();

  return (
    <article
      className={`flex min-h-106.5 w-64 shrink-0 flex-col items-center justify-center gap-4.5 rounded-raio-2 p-5 text-center text-ruina-600 shadow-elevado ${classeCartao}`}
    >
      {ehPendente(depoimento.foto) ? (
        <EspacoReservado
          pendencia={depoimento.foto}
          className="h-48.75 w-57 shrink-0 rounded-raio-2"
        />
      ) : (
        <ImagemResponsiva
          imagem={depoimento.foto}
          sizes="228px"
          className="h-48.75 w-57 shrink-0 rounded-raio-2 object-cover"
        />
      )}
      <div className="flex w-full flex-col">
        <h3
          id={idNome}
          className={`min-h-5.5 font-newsreader leading-none font-semibold ${classeNome}`}
        >
          {depoimento.nome}
        </h3>
        <p
          className={`font-ibm-plex-mono leading-texto tracking-texto ${classePapel}`}
        >
          <Texto valor={depoimento.papel} />
        </p>
      </div>
      <p className="min-h-12 w-full font-dm-serif-display text-16 leading-none tracking-texto whitespace-pre-line">
        {depoimento.chamada}
      </p>
      <Botao
        rotulo={rotuloBotao}
        tema="A-icone"
        classeTamanho={classeBotao}
        idDescricao={idNome}
        onClick={() => {
          setAberto(true);
        }}
      />
      <DialogoDepoimento
        depoimento={depoimento}
        aberto={aberto}
        aoFechar={() => {
          setAberto(false);
        }}
        rotuloFechar={rotuloFechar}
      />
    </article>
  );
}
