import { site } from "../../content/site";

interface LogoProps {
  /** Largura e cor (`bg-*`) de cada uso, lidas do frame. */
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={site.nome}
      className={`logo block ${className}`}
    />
  );
}
