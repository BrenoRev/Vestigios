import type { FotoLegendada } from "../../types/historias";
import { EspacoReservado } from "./EspacoReservado";
import { PendenciaApuracao } from "./PendenciaApuracao";

interface FotoComLegendaProps {
  foto: FotoLegendada;
  /** Largura e espaço entre foto e legenda, lidos do frame. */
  className: string;
  classeImagem: string;
  /** O corpo da legenda muda de instância para instância (12 ou 14px) e ela se alinha à esquerda ou à direita. */
  classeLegenda?: string;
  classeTamanhoLegenda?: string;
}

// A instância de "Pendência de apuração" sob as fotos das subpáginas do Teatro tem 43px de altura fixa, com o texto centrado.
export function FotoComLegenda({
  foto,
  className,
  classeImagem,
  classeLegenda = "self-start",
  classeTamanhoLegenda = "text-14",
}: FotoComLegendaProps) {
  return (
    <div className={`flex shrink-0 flex-col ${className}`}>
      <EspacoReservado
        pendencia={foto.imagem}
        className={`w-full ${classeImagem}`}
      />
      <PendenciaApuracao
        texto={foto.legenda}
        classeTamanho={classeTamanhoLegenda}
        className={`flex h-10.75 items-center ${classeLegenda}`}
      />
    </div>
  );
}
