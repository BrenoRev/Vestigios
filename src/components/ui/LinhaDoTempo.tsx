import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface LinhaDoTempoProps {
  anos: readonly number[];
  /** Índice, em `anos`, do ano que o mapa mostra. */
  indice: number;
  /** Precisa ser estável (o setState do pai): o laço da reprodução depende dele. */
  onMudar: (indice: number) => void;
  rotuloAno: string;
  rotuloTocar: string;
  rotuloPausar: string;
}

const PASSO_MS = 900;
const BOTAO =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center bg-terra-900 text-fundo transition-transform duration-300 ease-out-cubic hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque";

/**
 * Durante a reprodução o cursor desliza entre os anos (posição fracionária a
 * cada quadro, com `step="any"`), mas o ano mostrado e o mapa só trocam
 * quando ele chega ao ano seguinte. Parado, o controle volta a andar de ano
 * em ano. Com movimento reduzido, o cursor pula de ano em ano também tocando.
 */
export function LinhaDoTempo({
  anos,
  indice,
  onMudar,
  rotuloAno,
  rotuloTocar,
  rotuloPausar,
}: LinhaDoTempoProps) {
  const [tocando, setTocando] = useState(false);
  const [posicao, setPosicao] = useState(indice);
  // Ano de onde o laço parte; acompanha a reprodução para ela continuar do mesmo ponto se o laço reiniciar.
  const inicio = useRef(indice);
  const reduzido = useReducedMotion();
  const ultimo = anos.length - 1;

  useEffect(() => {
    if (!tocando) return;
    const de = inicio.current;
    const t0 = performance.now();
    let anoAtual = de;
    let quadro = requestAnimationFrame(function avancar(agora) {
      // O carimbo do primeiro quadro pode ser anterior a t0; sem o piso, o ano cairia para -1.
      const decorrido = Math.max(0, agora - t0);
      const bruto = Math.min(ultimo, de + decorrido / PASSO_MS);
      const ano = Math.floor(bruto);
      if (ano !== anoAtual) {
        anoAtual = ano;
        inicio.current = ano;
        onMudar(ano);
      }
      setPosicao(reduzido ? ano : bruto);
      if (bruto >= ultimo) {
        setTocando(false);
        return;
      }
      quadro = requestAnimationFrame(avancar);
    });
    return () => {
      cancelAnimationFrame(quadro);
    };
  }, [tocando, reduzido, ultimo, onMudar]);

  function alternar() {
    if (tocando) {
      setTocando(false);
      return;
    }
    const de = indice >= ultimo ? 0 : indice;
    if (de !== indice) onMudar(de);
    inicio.current = de;
    setPosicao(de);
    setTocando(true);
  }

  const ano = anos[indice] ?? anos.at(-1) ?? 0;
  const rotuloBotao = tocando ? rotuloPausar : rotuloTocar;

  return (
    <div className="flex grow items-end gap-espaco-3">
      <button
        type="button"
        aria-label={rotuloBotao}
        title={rotuloBotao}
        onClick={alternar}
        className={BOTAO}
      >
        {tocando ? (
          <PauseIcon aria-hidden size={20} weight="fill" />
        ) : (
          <PlayIcon aria-hidden size={20} weight="fill" />
        )}
      </button>
      <label className="flex grow flex-col font-ibm-plex-mono text-12 leading-apuracao text-texto-suave">
        <span className="flex items-end justify-between">
          {rotuloAno}
          <span className="text-16 font-semibold text-texto tabular-nums">
            {String(ano)}
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={ultimo}
          step={tocando ? "any" : 1}
          value={tocando ? posicao : indice}
          aria-valuetext={String(ano)}
          onChange={(evento) => {
            setTocando(false);
            onMudar(Math.round(Number(evento.target.value)));
          }}
          className="h-11 w-full cursor-pointer accent-terra-900"
        />
      </label>
    </div>
  );
}
