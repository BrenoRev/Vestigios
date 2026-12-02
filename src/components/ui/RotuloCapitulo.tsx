// Glifo tipográfico do rótulo, não texto editorial.
const TRAVESSAO = "\u2014";

interface RotuloCapituloProps {
  texto: string;
  /** Tamanho e cor ficam com quem chama, porque variam por capítulo. */
  className?: string;
  /** Cor do travessão em negrito. Vazia, o travessão herda a cor do texto. */
  classeTravessao?: string;
}

export function RotuloCapitulo({
  texto,
  className = "",
  classeTravessao = "text-laranja-400",
}: RotuloCapituloProps) {
  return (
    <p
      className={`font-ibm-plex-mono leading-none whitespace-pre-wrap ${className}`}
    >
      <span aria-hidden className={`font-bold ${classeTravessao}`}>
        {TRAVESSAO}
      </span>{" "}
      {texto}
    </p>
  );
}
