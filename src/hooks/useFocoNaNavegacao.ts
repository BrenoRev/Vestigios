import { useEffect, useRef, type MouseEvent } from "react";
import { NavigationType, useLocation, useNavigationType } from "react-router";

/** `id` do `main` de cada página, destino do link "Pular para o conteúdo". */
export const ID_CONTEUDO = "conteudo";

// Título, `main` e texto não recebem foco: o tabindex -1 dura só até o leitor sair deles, para um clique no texto não parar ali.
export function focar(elemento: HTMLElement, rolar: boolean) {
  if (!elemento.hasAttribute("tabindex") && elemento.tabIndex < 0) {
    elemento.tabIndex = -1;
    elemento.addEventListener(
      "blur",
      () => {
        elemento.removeAttribute("tabindex");
      },
      { once: true },
    );
  }
  elemento.focus({ preventScroll: !rolar });
}

// Num carrossel, o Chrome não rola um item que já aparece em parte, e o scroll-snap ainda o puxa de volta ao
// cartão anterior: o foco ficava num botão cortado. Só a rolagem lateral do carrossel muda, com o item entre
// as margens dele; a altura da página fica onde está.
function revelarNoCarrossel(elemento: Element) {
  for (let pai = elemento.parentElement; pai; pai = pai.parentElement) {
    if (pai.scrollWidth <= pai.clientWidth) continue;
    const estilo = getComputedStyle(pai);
    if (!/auto|scroll/.test(estilo.overflowX)) continue;
    const item = elemento.getBoundingClientRect();
    const recorte = pai.getBoundingClientRect();
    const antes = item.left - recorte.left - parseFloat(estilo.paddingLeft);
    const depois = item.right - recorte.right + parseFloat(estilo.paddingRight);
    if (antes < 0) pai.scrollBy({ left: antes });
    else if (depois > 0) pai.scrollBy({ left: Math.min(antes, depois) });
    return;
  }
}

function estaNaAlturaDaTela(elemento: Element) {
  const caixa = elemento.getBoundingClientRect();
  return (
    caixa.width > 0 &&
    caixa.height > 0 &&
    caixa.bottom > 0 &&
    caixa.top < window.innerHeight
  );
}

// A rolagem da volta já foi restaurada: vale o link na altura da tela, onde o leitor o seguiu. Uma
// cópia dele longe dali levaria o Tab seguinte para longe do ponto de leitura.
function linkNaTelaPara(caminho: string) {
  return [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].find(
    (link) => link.getAttribute("href") === caminho && estaNaAlturaDaTela(link),
  );
}

// Com âncora (a seta do mapa aberto direto leva ao capítulo 3), a página abre no meio: vale o título da seção.
function tituloDoDestino(hash: string) {
  const destino =
    (hash ? document.getElementById(hash.slice(1)) : null) ??
    document.querySelector("main");
  if (destino?.matches("h1, h2")) return destino;
  return destino?.querySelector<HTMLElement>("h1, h2");
}

// Sem `preventDefault`, o clique criaria uma entrada de histórico só para a âncora.
function pularParaConteudo(evento: MouseEvent<HTMLAnchorElement>) {
  const conteudo = document.getElementById(ID_CONTEUDO);
  if (!conteudo) return;
  evento.preventDefault();
  focar(conteudo, true);
}

/**
 * Numa SPA a troca de página não é anunciada e o foco cai no `body`. Depois de um link, o foco vai ao
 * título da página nova; depois de andar pelo histórico, ao link que leva à página de onde o leitor
 * saiu. Na carga inicial e nas âncoras da mesma página, fica onde está. Em qualquer página, o foco
 * de teclado num item de carrossel traz o item inteiro para a tela.
 */
export function useFocoNaNavegacao() {
  const { pathname, hash } = useLocation();
  const tipo = useNavigationType();
  const caminhoAnterior = useRef(pathname);

  useEffect(() => {
    const origem = caminhoAnterior.current;
    caminhoAnterior.current = pathname;
    if (origem === pathname) return;
    if (tipo !== NavigationType.Pop) {
      const titulo = tituloDoDestino(hash);
      if (titulo) focar(titulo, false);
      return;
    }
    // A volta restaura a rolagem da página, não a do carrossel, que remonta no começo: o cartão de origem
    // volta para dentro dele também quando a seta foi clicada e o foco não fica visível.
    const link = linkNaTelaPara(origem);
    if (!link) return;
    focar(link, false);
    revelarNoCarrossel(link);
  }, [pathname, hash, tipo]);

  // Só com o foco visível (teclado): no clique, o carrossel andaria entre o pressionar e o soltar do botão.
  useEffect(() => {
    function aoFocar(evento: FocusEvent) {
      if (
        evento.target instanceof Element &&
        evento.target.matches(":focus-visible")
      )
        revelarNoCarrossel(evento.target);
    }
    document.addEventListener("focusin", aoFocar);
    return () => {
      document.removeEventListener("focusin", aoFocar);
    };
  }, []);

  return { pularParaConteudo };
}
