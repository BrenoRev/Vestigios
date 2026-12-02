import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CURVA_OUT_CUBIC } from "./Revelar";

const DURACAO = 1.2;

// Número no formato brasileiro, com prefixo e sufixo opcionais: "346.000.000", "23", "1,5", "R$ 2,3 mi".
const NUMERO = /^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(\D*)$/;

interface Partes {
  prefixo: string;
  sufixo: string;
  valor: number;
  casas: number;
  agrupado: boolean;
}

function decompor(texto: string): Partes | null {
  const encontrado = NUMERO.exec(texto);
  if (!encontrado) return null;
  const [, prefixo = "", inteiro = "", decimais = "", sufixo = ""] = encontrado;
  // Zero à esquerda ("01") é numeração, não quantidade.
  if (inteiro.length > 1 && inteiro.startsWith("0")) return null;
  const partes = {
    prefixo,
    sufixo,
    valor: Number(
      inteiro.replaceAll(".", "") + (decimais ? "." + decimais : ""),
    ),
    casas: decimais.length,
    agrupado: inteiro.includes("."),
  };
  // Só conta se, no fim, a tela mostrar exatamente o texto do conteúdo.
  return prefixo + numero(partes.valor, partes) + sufixo === texto
    ? partes
    : null;
}

function numero(valor: number, { casas, agrupado }: Partes): string {
  const [inteiro = "", decimais] = valor.toFixed(casas).split(".");
  const milhares = agrupado
    ? inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    : inteiro;
  return decimais ? milhares + "," + decimais : milhares;
}

const quantos = (texto: string, padrao: RegExp) =>
  texto.match(padrao)?.length ?? 0;

interface NumeroContadoProps {
  /** Texto do número como está no conteúdo; se não for um número, aparece como está. */
  texto: string;
}

/** Conta de 0 até o valor do conteúdo quando entra na tela (ADR-023, adendo dos efeitos de rolagem). */
export function NumeroContado({ texto }: NumeroContadoProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const emVista = useInView(ref, { once: true, amount: 0.6 });
  const reduzir = useReducedMotion();
  const partes = useMemo(() => decompor(texto), [texto]);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    if (!partes || reduzir || !emVista) return;
    const contagem = animate(0, partes.valor, {
      duration: DURACAO,
      ease: CURVA_OUT_CUBIC,
      onUpdate: (valor) => {
        setAtual(Number(valor.toFixed(partes.casas)));
      },
    });
    return () => {
      contagem.stop();
    };
  }, [partes, reduzir, emVista]);

  if (!partes || reduzir) return texto;

  const final = numero(partes.valor, partes);
  const agora = numero(atual, partes);
  // Algarismos e pontos que ainda faltam, invisíveis depois do número: a largura fica a do valor
  // final durante a contagem, e o que vem ao lado (como "anos") não se mexe.
  const reserva =
    "0".repeat(quantos(final, /\d/g) - quantos(agora, /\d/g)) +
    ".".repeat(quantos(final, /\./g) - quantos(agora, /\./g));

  return (
    <>
      <span ref={ref} aria-hidden className="tabular-nums">
        {partes.prefixo}
        {agora}
        <span className="invisible">{reserva}</span>
        {partes.sufixo}
      </span>
      <span className="sr-only">{texto}</span>
    </>
  );
}
