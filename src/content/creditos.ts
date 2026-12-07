/** Crédito das ilustrações e artes feitas pela equipe. */
export const creditoEquipe = {
  credito: "Equipe Vestígios",
  licenca: "Própria, uso autorizado pela equipe",
  acervo: "Vestígios",
  semLegenda: true,
} as const;

/**
 * Retratos dos entrevistados enviados pela equipe: quem fotografou e a licença ainda não foram registrados
 * (docs/fontes.md). Até o Jornalismo confirmar, a foto não tem crédito nem licença conhecidos.
 */
export const creditoFotoEntrevistado = {
  credito: "A confirmar",
  licenca: "A confirmar: uso autorizado pelo entrevistado",
  acervo: "Enviada pela equipe do Vestígios; origem a confirmar",
  semLegenda: true,
} as const;

/** Fotos das pastas do Drive da equipe: o crédito vem do nome do arquivo e a licença não foi registrada. */
export const licencaSemRegistro =
  "Sem licença registrada; uso autorizado pelo responsável em 2026-12-03";
