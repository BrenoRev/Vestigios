import type { Imagem } from "../../types/content";
import { PendenciaApuracao } from "./PendenciaApuracao";

interface CreditoNaFotoProps {
  imagem: Imagem;
}

// Fica sobre o canto da foto, e não abaixo dela, para não mudar a altura que o frame dá ao bloco.
export function CreditoNaFoto({ imagem }: CreditoNaFotoProps) {
  if (imagem.semLegenda) return null;

  return (
    <PendenciaApuracao
      texto={imagem.credito}
      className="absolute bottom-0 left-0 max-w-full"
    />
  );
}
