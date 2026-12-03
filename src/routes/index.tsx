import { createBrowserRouter, redirect } from "react-router";
import { Raiz } from "../components/layout/Raiz";
import { site } from "../content/site";
import { destinoCapituloTeatro } from "../content/teatro-valdemar-de-oliveira";
import { useDadosDaRota, type DadosDaRota } from "../hooks/useDadosDaRota";
import { Inicio } from "../pages/Inicio";

const { titulos } = site;

// Na primeira visita a uma rota `lazy`, o fundo da página segura a tela até o código dela chegar. Fica
// na rota de cima: na própria rota, o Raiz montaria antes da página e o ScrollRestoration rolaria uma
// tela vazia, sem voltar à posição do recarregar nem à âncora quando ela chegasse.
function FundoAoCarregar() {
  const fundo = useDadosDaRota()?.fundo ?? "bg-pagina";
  return <div className={`min-h-dvh ${fundo}`} />;
}

export const router = createBrowserRouter([
  {
    Component: Raiz,
    HydrateFallback: FundoAoCarregar,
    children: [
      {
        path: "/",
        Component: Inicio,
        handle: { titulo: titulos.inicio } satisfies DadosDaRota,
      },
      {
        path: "/historias/casarao-da-varzea",
        handle: {
          titulo: titulos.casaraoDaVarzea,
          fundo: "bg-fundo-historia",
        } satisfies DadosDaRota,
        lazy: async () => {
          const { CasaraoDaVarzea } = await import("../pages/CasaraoDaVarzea");
          return { Component: CasaraoDaVarzea };
        },
      },
      {
        path: "/historias/igreja-sao-jose-do-ribamar",
        handle: {
          titulo: titulos.igrejaSaoJoseDoRibamar,
          fundo: "bg-fundo-historia",
        } satisfies DadosDaRota,
        lazy: async () => {
          const { IgrejaSaoJoseDoRibamar } =
            await import("../pages/IgrejaSaoJoseDoRibamar");
          return { Component: IgrejaSaoJoseDoRibamar };
        },
      },
      // O Teatro virou o capítulo 4 da página principal; o endereço antigo, já publicado, leva até ele.
      {
        path: "/historias/teatro-valdemar-de-oliveira",
        loader: () => redirect(destinoCapituloTeatro),
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/por-tras-das-cortinas",
        handle: {
          titulo: titulos.porTrasDasCortinas,
          fundo: "bg-ruina-100",
        } satisfies DadosDaRota,
        lazy: async () => {
          const { TeatroPorTrasDasCortinas } =
            await import("../pages/TeatroPorTrasDasCortinas");
          return { Component: TeatroPorTrasDasCortinas };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/o-primeiro-incendio",
        handle: {
          titulo: titulos.oPrimeiroIncendio,
          fundo: "bg-fundo-incendio",
        } satisfies DadosDaRota,
        lazy: async () => {
          const { TeatroOPrimeiroIncendio } =
            await import("../pages/TeatroOPrimeiroIncendio");
          return { Component: TeatroOPrimeiroIncendio };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/do-apogeu-a-ruina",
        handle: {
          titulo: titulos.doApogeuARuina,
          fundo: "bg-cimento-900",
        } satisfies DadosDaRota,
        lazy: async () => {
          const { TeatroDoApogeuARuina } =
            await import("../pages/TeatroDoApogeuARuina");
          return { Component: TeatroDoApogeuARuina };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/o-futuro-do-valdemar",
        handle: {
          titulo: titulos.oFuturoDoValdemar,
          fundo: "bg-cimento-900",
        } satisfies DadosDaRota,
        lazy: async () => {
          const { TeatroOFuturoDoValdemar } =
            await import("../pages/TeatroOFuturoDoValdemar");
          return { Component: TeatroOFuturoDoValdemar };
        },
      },
      {
        path: "/mapa",
        handle: {
          titulo: titulos.mapa,
          fundo: "bg-rio-700",
        } satisfies DadosDaRota,
        lazy: async () => {
          const { Mapa } = await import("../pages/Mapa");
          return { Component: Mapa };
        },
      },
      // Endereço antigo, já publicado e citado nas docs.
      { path: "/prototipo/mapa", loader: () => redirect("/mapa") },
      { path: "*", loader: () => redirect("/") },
    ],
  },
]);
