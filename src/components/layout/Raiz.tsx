import { Outlet, ScrollRestoration } from "react-router";

// Sem isto, abrir uma história a partir do Cap. 4 (ou voltar pela seta) mantém a rolagem da página anterior.
export function Raiz() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
