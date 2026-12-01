interface PendenciaApuracaoProps {
  /** Texto final do componente "Pendência de apuração" do Figma (ADR-023). */
  texto: string;
  className?: string;
}

export function PendenciaApuracao({
  texto,
  className = "",
}: PendenciaApuracaoProps) {
  return (
    <p
      className={`bg-papel-100 px-2 py-1 font-ibm-plex-mono text-12 leading-apuracao whitespace-pre-line text-ferrugem-700 md:text-14 ${className}`}
    >
      {texto}
    </p>
  );
}
