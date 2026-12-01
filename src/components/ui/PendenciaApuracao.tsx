interface PendenciaApuracaoProps {
  /** Texto final do componente "Pendência de apuração" do Figma (ADR-023). */
  texto: string;
  className?: string;
  /** Corpo do texto por breakpoint (o depoimento do Teatro fica em 12px também no Tablet). */
  classeTamanho?: string;
}

export function PendenciaApuracao({
  texto,
  className = "",
  classeTamanho = "text-12 md:text-14",
}: PendenciaApuracaoProps) {
  return (
    <p
      className={`bg-papel-100 px-2 py-1 font-ibm-plex-mono leading-apuracao whitespace-pre-line text-ferrugem-700 ${classeTamanho} ${className}`}
    >
      {texto}
    </p>
  );
}
