import { useEffect } from "react";
import { Outlet, ScrollRestoration, type Location } from "react-router";
import { site } from "../../content/site";
import { useDadosDaRota } from "../../hooks/useDadosDaRota";
import {
  ID_CONTEUDO,
  useFocoNaNavegacao,
} from "../../hooks/useFocoNaNavegacao";

// Carga nova (URL digitada, link de fora, nova aba) e âncora clicada criam entradas de histórico sem
// chave, que o React Router chama todas de "default": com uma chave só, a página aberta do zero
// receberia a rolagem guardada de outra e ignoraria a âncora. O caminho com a âncora separa essas
// entradas e ainda guarda a posição para a volta e para o recarregar; as entradas criadas pelos links
// do site têm chave própria.
function chaveDaRolagem(location: Location) {
  return location.key === "default"
    ? location.pathname + location.hash
    : location.key;
}

// Sem o ScrollRestoration, abrir uma história a partir do Cap. 4 (ou voltar pela seta) mantém a rolagem da página anterior.
export function Raiz() {
  const titulo = useDadosDaRota()?.titulo ?? site.nome;
  const { pularParaConteudo } = useFocoNaNavegacao();

  useEffect(() => {
    document.title = titulo;
  }, [titulo]);

  return (
    <>
      <a
        href={`#${ID_CONTEUDO}`}
        onClick={pularParaConteudo}
        className="fixed top-espaco-4 left-espaco-4 z-50 inline-flex min-h-11 items-center rounded-raio-12 bg-laranja-400 px-3.5 py-2 font-work-sans text-16 leading-normal font-medium text-terra-900 shadow-elevado not-focus:sr-only hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra-900"
      >
        {site.pularParaConteudo}
      </a>
      <Outlet />
      <ScrollRestoration getKey={chaveDaRolagem} />
    </>
  );
}
