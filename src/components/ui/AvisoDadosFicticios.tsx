interface AvisoDadosFicticiosProps {
  texto: string;
  className?: string;
}

/**
 * Sem frame no Figma. Laranja e tinta do botão "Destroço em Dados" (tema E),
 * que passam em contraste tanto sobre o azul da página quanto sobre os painéis
 * claros do mapa: o aviso precisa ser lido sem interação onde houver dado.
 */
export function AvisoDadosFicticios({
  texto,
  className = "",
}: AvisoDadosFicticiosProps) {
  return (
    <p
      className={`inline-block bg-laranja-400 px-espaco-2 py-espaco-1 font-ibm-plex-mono text-12 leading-apuracao font-medium text-noite-900 ${className}`}
    >
      {texto}
    </p>
  );
}
