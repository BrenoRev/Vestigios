import { useState } from "react";
import { Botao } from "./Botao";

export interface ItemListaBairros {
  nome: string;
  /** Um valor formatado por ano, na ordem de `anos`. */
  valores: readonly string[];
  /** 0 a 1, sobre o maior valor do indicador em todos os anos e bairros. */
  proporcoes: readonly number[];
  /** Cor de cada ano, a mesma da legenda do mapa. */
  classes: readonly string[];
}

interface ListaBairrosProps {
  id: string;
  rotuloId: string;
  anos: readonly number[];
  iAno: number;
  unidade: string;
  /** Já em ordem, do maior para o menor valor no ano escolhido. */
  itens: readonly ItemListaBairros[];
  quantidadeInicial: number;
  rotuloMostrarTodos: string;
  rotuloMostrarMenos: string;
  selecionado: string | null;
  onVerNoMapa: (nome: string) => void;
}

/**
 * Alternativa em texto do coroplético e dos círculos. A série cabe em quatro
 * colunas no Mobile e em oito a partir do Tablet, sem rolagem lateral; as
 * barras partem do zero e usam a mesma escala para todos os bairros.
 */
export function ListaBairros({
  id,
  rotuloId,
  anos,
  iAno,
  unidade,
  itens,
  quantidadeInicial,
  rotuloMostrarTodos,
  rotuloMostrarMenos,
  selecionado,
  onVerNoMapa,
}: ListaBairrosProps) {
  const [todos, setTodos] = useState(false);
  const visiveis = todos ? itens : itens.slice(0, quantidadeInicial);
  const legendaValor = `${unidade} · ${String(anos[iAno])}`;

  return (
    <div className="flex flex-col items-start gap-espaco-5">
      <ol
        id={id}
        aria-labelledby={rotuloId}
        className="flex w-full flex-col divide-y divide-borda rounded-raio-2 bg-superficie px-5 font-public-sans text-texto shadow-elevado md:px-6"
      >
        {visiveis.map((item, posicao) => (
          <li
            key={item.nome}
            className={`flex flex-col gap-espaco-3 py-espaco-4 ${item.nome === selecionado ? "-mx-5 bg-papel-100 px-5 md:-mx-6 md:px-6" : ""}`}
          >
            {/* O nome cresce a partir de zero: em tela estreita, quem quebra primeiro é a unidade, sem o nome vazar do cartão. */}
            <div className="flex items-start justify-between gap-espaco-3">
              <div className="flex flex-1 items-baseline gap-espaco-2">
                <span className="w-6 shrink-0 text-right font-ibm-plex-mono text-12 text-texto-suave tabular-nums">
                  {String(posicao + 1)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onVerNoMapa(item.nome);
                  }}
                  className="min-h-11 cursor-pointer text-left font-newsreader text-20 leading-none font-semibold underline decoration-1 underline-offset-4 hover:text-ferrugem-600 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque md:text-24"
                >
                  {item.nome}
                </button>
              </div>
              <p className="text-right">
                <span className="block font-ibm-plex-mono text-20 leading-none font-semibold text-ferrugem-600 tabular-nums">
                  {item.valores[iAno]}
                </span>
                <span className="block text-12 leading-apuracao text-texto-suave">
                  {legendaValor}
                </span>
              </p>
            </div>
            <dl className="grid grid-cols-4 gap-x-espaco-3 gap-y-espaco-3 pl-8 md:grid-cols-8">
              {anos.map((a, i) => (
                <div key={a}>
                  <dt
                    className={`font-ibm-plex-mono text-12 leading-apuracao ${i === iAno ? "font-semibold text-texto" : "text-texto-suave"}`}
                  >
                    {String(a)}
                  </dt>
                  <dd>
                    <span
                      className={`block text-14 leading-apuracao tabular-nums ${i === iAno ? "font-bold" : ""}`}
                    >
                      {item.valores[i]}
                    </span>
                    <span
                      aria-hidden
                      className="mt-espaco-1 block h-1.5 bg-papel-200"
                    >
                      <span
                        style={{
                          transform: `scaleX(${String(item.proporcoes[i] ?? 0)})`,
                        }}
                        className={`block h-full origin-left ${item.classes[i] ?? ""}`}
                      />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
      {itens.length > quantidadeInicial && (
        <Botao
          rotulo={
            todos
              ? rotuloMostrarMenos
              : `${rotuloMostrarTodos} (${String(itens.length)})`
          }
          tema="E"
          tamanho="tablet"
          expandido={todos}
          onClick={() => {
            setTodos(!todos);
          }}
        />
      )}
    </div>
  );
}
