import { useMatches } from "react-router";

/** O `handle` das rotas em `src/routes/index.tsx`. */
export interface DadosDaRota {
  /** Título da aba, com o texto em `src/content/site.ts`. */
  titulo: string;
  /** A classe de fundo da própria página, mostrada enquanto o código de uma rota `lazy` carrega na primeira visita. */
  fundo?: string;
}

function ehDadosDaRota(handle: unknown): handle is DadosDaRota {
  return typeof handle === "object" && handle !== null && "titulo" in handle;
}

/** Os dados da rota mais interna que os declara. */
export function useDadosDaRota(): DadosDaRota | undefined {
  return useMatches()
    .map((rota) => rota.handle)
    .filter(ehDadosDaRota)
    .at(-1);
}
