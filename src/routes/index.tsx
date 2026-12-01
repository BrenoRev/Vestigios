import { createBrowserRouter, redirect } from "react-router";
import { Raiz } from "../components/layout/Raiz";
import { Inicio } from "../pages/Inicio";

// O Figma não desenha página 404; até existir uma, caminho desconhecido volta ao início.
export const router = createBrowserRouter([
  {
    Component: Raiz,
    children: [
      { path: "/", Component: Inicio },
      {
        path: "/historias/casarao-da-varzea",
        lazy: async () => {
          const { CasaraoDaVarzea } = await import("../pages/CasaraoDaVarzea");
          return { Component: CasaraoDaVarzea };
        },
      },
      {
        path: "/historias/igreja-sao-jose-do-ribamar",
        lazy: async () => {
          const { IgrejaSaoJoseDoRibamar } =
            await import("../pages/IgrejaSaoJoseDoRibamar");
          return { Component: IgrejaSaoJoseDoRibamar };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira",
        lazy: async () => {
          const { TeatroValdemarDeOliveira } =
            await import("../pages/TeatroValdemarDeOliveira");
          return { Component: TeatroValdemarDeOliveira };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/por-tras-das-cortinas",
        lazy: async () => {
          const { TeatroPorTrasDasCortinas } =
            await import("../pages/TeatroPorTrasDasCortinas");
          return { Component: TeatroPorTrasDasCortinas };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/o-primeiro-incendio",
        lazy: async () => {
          const { TeatroOPrimeiroIncendio } =
            await import("../pages/TeatroOPrimeiroIncendio");
          return { Component: TeatroOPrimeiroIncendio };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/do-apogeu-a-ruina",
        lazy: async () => {
          const { TeatroDoApogeuARuina } =
            await import("../pages/TeatroDoApogeuARuina");
          return { Component: TeatroDoApogeuARuina };
        },
      },
      {
        path: "/historias/teatro-valdemar-de-oliveira/o-futuro-do-valdemar",
        lazy: async () => {
          const { TeatroOFuturoDoValdemar } =
            await import("../pages/TeatroOFuturoDoValdemar");
          return { Component: TeatroOFuturoDoValdemar };
        },
      },
      {
        path: "/mapa",
        lazy: async () => {
          const { Mapa } = await import("../pages/Mapa");
          return { Component: Mapa };
        },
      },
      // Endereço antigo, já publicado e citado nas docs (ADR-021).
      { path: "/prototipo/mapa", loader: () => redirect("/mapa") },
      { path: "*", loader: () => redirect("/") },
    ],
  },
]);
