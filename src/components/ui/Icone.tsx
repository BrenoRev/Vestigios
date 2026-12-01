interface IconeProps {
  /** URL do SVG exportado do Figma (`scripts/fig-svg.mjs`). */
  src: string;
  /** Tamanho e cor (`text-*`) de cada uso, lidos do frame. */
  className?: string;
}

/** Ícone decorativo: o texto ao lado já diz o que ele representa. A máscara faz o desenho herdar a cor do texto. */
export function Icone({ src, className = "" }: IconeProps) {
  return (
    <span
      aria-hidden="true"
      className={`icone block bg-current ${className}`}
      style={{ maskImage: `url("${src}")` }}
    />
  );
}
