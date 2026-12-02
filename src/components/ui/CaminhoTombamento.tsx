import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { Imagem } from "../../types/content";
import type { Etapa } from "../../types/pagina-inicial";
import { EtapaTombamento, OPACIDADE_APAGADA } from "./EtapaTombamento";
import { ImagemResponsiva } from "./ImagemResponsiva";

// No Desktop as etapas alternam de coluna, e as células vazias do frame têm 158px de altura.
const POSICAO_DAS_ETAPAS = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-2 lg:row-start-4",
];

const porcento = (fracao: number) => String(fracao * 100) + "%";

interface CaminhoTombamentoProps {
  etapas: readonly Etapa[];
  /** Estrada que liga as etapas; o frame só a mostra no Desktop. */
  ilustracao: Imagem;
}

export function CaminhoTombamento({
  etapas,
  ilustracao,
}: CaminhoTombamentoProps) {
  const estrada = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  // Fração da estrada acima da linha de 60% da tela, a mesma em que cada etapa termina de acender.
  const { scrollYProgress: percorrido } = useScroll({
    target: estrada,
    offset: ["start 0.6", "end 0.6"],
  });
  // Cada camada é uma janela com overflow-hidden que desliza e um conteúdo que desliza ao
  // contrário: a imagem fica parada e só a borda entre os trechos anda, sem animar clip-path nem altura.
  const janelaPercorrida = useTransform(percorrido, (p) => porcento(p - 1));
  const imagemPercorrida = useTransform(percorrido, (p) => porcento(1 - p));
  const janelaAFrente = useTransform(percorrido, (p) => porcento(p));
  const imagemAFrente = useTransform(percorrido, (p) => porcento(-p));

  return (
    <div className="relative">
      <div
        ref={estrada}
        className="pointer-events-none absolute -top-16.25 left-33 hidden w-125.75 lg:block"
      >
        {reduzir ? (
          <ImagemResponsiva
            imagem={ilustracao}
            sizes="503px"
            className="w-full max-w-none"
          />
        ) : (
          <>
            <motion.div
              style={{ y: janelaAFrente }}
              className="overflow-hidden"
            >
              <motion.div
                style={{ y: imagemAFrente, opacity: OPACIDADE_APAGADA }}
              >
                <ImagemResponsiva
                  imagem={ilustracao}
                  sizes="503px"
                  className="w-full max-w-none"
                />
              </motion.div>
            </motion.div>
            <motion.div
              aria-hidden
              style={{ y: janelaPercorrida }}
              className="absolute inset-0 overflow-hidden"
            >
              <motion.div style={{ y: imagemPercorrida }}>
                <ImagemResponsiva
                  imagem={ilustracao}
                  sizes="503px"
                  className="w-full max-w-none"
                />
              </motion.div>
            </motion.div>
          </>
        )}
      </div>
      <ol className="relative flex flex-col gap-5 md:gap-2.5 md:p-2.5 lg:grid lg:grid-cols-2">
        {etapas.map((etapa, indice) => (
          <EtapaTombamento
            key={indice}
            numero={indice + 1}
            etapa={etapa}
            classeEntrelinha={indice === 0 ? "leading-none" : "leading-normal"}
            className={`lg:min-h-39.5 ${POSICAO_DAS_ETAPAS[indice] ?? ""}`}
          />
        ))}
      </ol>
    </div>
  );
}
