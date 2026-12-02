import { useId } from "react";
import type { SituacaoPredio } from "../../types/mapa";
import { Botao } from "./Botao";
import type { CampoFicha } from "./FichaPredio";
import { SeloSituacao } from "./SeloSituacao";

interface CartaoPredioProps {
  nome: string;
  situacao: SituacaoPredio;
  rotuloSituacao: string;
  /** Rótulo do campo "Situação", que no cartão abre a lista de campos. */
  rotuloCampoSituacao: string;
  campos: readonly CampoFicha[];
  notas: readonly string[];
  rotuloVerNoMapa: string;
  /** Contorno do cartão do prédio aberto no mapa. */
  selecionado: boolean;
  onVerNoMapa: () => void;
}

/** Alternativa em texto dos marcadores: os mesmos campos da ficha que abre no mapa. */
export function CartaoPredio({
  nome,
  situacao,
  rotuloSituacao,
  rotuloCampoSituacao,
  campos,
  notas,
  rotuloVerNoMapa,
  selecionado,
  onVerNoMapa,
}: CartaoPredioProps) {
  const idTitulo = useId();

  return (
    <article
      className={`flex h-full flex-col gap-espaco-4 rounded-raio-2 bg-superficie p-5 font-public-sans text-texto shadow-elevado ${selecionado ? "outline-3 outline-laranja-400" : ""}`}
    >
      <h3
        id={idTitulo}
        className="font-newsreader text-24 leading-none font-semibold"
      >
        {nome}
      </h3>
      <dl className="grid grid-cols-2 gap-x-espaco-4 gap-y-espaco-3 text-15 leading-texto">
        <div className="col-span-2">
          <dt className="sr-only">{rotuloCampoSituacao}</dt>
          <dd>
            <SeloSituacao situacao={situacao} rotulo={rotuloSituacao} />
          </dd>
        </div>
        {campos.map((campo) => (
          <div key={campo.rotulo}>
            <dt className="font-ibm-plex-mono text-12 leading-apuracao text-texto-suave">
              {campo.rotulo}
            </dt>
            <dd>{campo.valor}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex flex-col items-start gap-espaco-3">
        {notas.map((nota) => (
          <p
            key={nota}
            className="font-ibm-plex-mono text-12 leading-apuracao text-texto-suave"
          >
            {nota}
          </p>
        ))}
        {/* Todos os cartões repetem o rótulo: o nome do prédio, como descrição, diz qual é qual. */}
        <Botao
          rotulo={rotuloVerNoMapa}
          tema="B"
          tamanho="tablet"
          idDescricao={idTitulo}
          onClick={onVerNoMapa}
        />
      </div>
    </article>
  );
}
