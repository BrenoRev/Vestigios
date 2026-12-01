// Glifo tipográfico do rótulo, não texto editorial.
const TRAVESSAO = "\u2014";

interface RotuloCapituloProps {
  texto: string;
  /** Tamanho e cor de cada capítulo, lidos do frame. */
  className?: string;
  /** Cor do travessão em negrito: laranja na maioria dos capítulos; no Cap. 3 herda o branco do texto. */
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
