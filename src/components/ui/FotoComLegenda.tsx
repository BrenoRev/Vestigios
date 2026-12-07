import type { FotoLegendada } from "../../types/historias";
import { ehPendente } from "../../content/pendente";
import { ImagemResponsiva } from "./ImagemResponsiva";
import { PendenciaApuracao } from "./PendenciaApuracao";

interface FotoComLegendaProps {
  foto: FotoLegendada;
  /** Largura e espaço entre foto e legenda. */
  className: string;
  classeImagem: string;
  /** Largura da foto em cada breakpoint, para o `srcset`. */
  sizes: string;
  /** O corpo da legenda muda de foto para foto (12 ou 14px), e ela se alinha à esquerda ou à direita. */
  classeLegenda?: string;
  classeTamanhoLegenda?: string;
}

// O crédito sob as fotos das subpáginas do Teatro tem 43px de altura fixa, com o texto centrado.
export function FotoComLegenda({
  foto,
  className,
  classeImagem,
  sizes,
  classeLegenda = "self-start",
  classeTamanhoLegenda = "text-14",
}: FotoComLegendaProps) {
  // Sem a foto, a legenda ficaria solta: o bloco inteiro sai.
  if (ehPendente(foto.imagem)) return null;

  return (
    <div className={`flex shrink-0 flex-col ${className}`}>
      {/* A moldura fica com as medidas do frame e a foto se recorta dentro dela. */}
      <div className={`relative w-full ${classeImagem}`}>
        <ImagemResponsiva
          imagem={foto.imagem}
          sizes={sizes}
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      {foto.imagem.semLegenda ? null : (
        <PendenciaApuracao
          texto={foto.imagem.credito}
          classeTamanho={classeTamanhoLegenda}
          className={`flex h-10.75 items-center ${classeLegenda}`}
        />
      )}
    </div>
  );
}
