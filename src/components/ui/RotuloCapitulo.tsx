// Glifo tipográfico do rótulo, não texto editorial.
const TRAVESSAO = "\u2014";

interface RotuloCapituloProps {
  texto: string;
  /** Tamanho e cor de cada capítulo, lidos do frame; o travessão é sempre laranja em negrito. */
  className?: string;
}

export function RotuloCapitulo({ texto, className = "" }: RotuloCapituloProps) {
  return (
    <p
      className={`font-ibm-plex-mono leading-none whitespace-pre-wrap ${className}`}
    >
      <span aria-hidden className="font-bold text-laranja-400">
        {TRAVESSAO}
      </span>{" "}
      {texto}
    </p>
  );
}
