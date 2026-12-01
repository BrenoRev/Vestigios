import type { CabecalhoSubpaginaTeatro } from "../../types/historias";
import { ImagemResponsiva } from "./ImagemResponsiva";

interface FaixaCabecalhoTeatroProps {
  fundo: CabecalhoSubpaginaTeatro["fundo"];
  /** Posição e altura da faixa em cada breakpoint, lidas do frame. */
  className: string;
}

// Faixa de foto atrás do cabeçalho das subpáginas do Teatro: fora do fluxo, na largura da janela, com o traço de 1px embaixo.
export function FaixaCabecalhoTeatro({
  fundo,
  className,
}: FaixaCabecalhoTeatroProps) {
  return (
    <div
      className={`absolute inset-x-0 border-b border-borda-cabecalho-teatro ${className}`}
    >
      <ImagemResponsiva
        imagem={fundo.mobile}
        sizes="360px"
        primeiraDobra
        className="absolute inset-0 size-full object-cover md:hidden"
      />
      <ImagemResponsiva
        imagem={fundo.tablet}
        sizes="770px"
        primeiraDobra
        className="absolute inset-0 hidden size-full object-cover md:block lg:hidden"
      />
      <ImagemResponsiva
        imagem={fundo.desktop}
        sizes="100vw"
        primeiraDobra
        className="absolute inset-0 hidden size-full object-cover lg:block"
      />
    </div>
  );
}
