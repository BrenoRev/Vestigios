---
name: nova-pagina
description: "Cria uma página nova do Vestígios (história, subpágina ou ferramenta) com rota, título da aba, conteúdo tipado e navegação de ida e volta. Use quando pedirem 'página nova', 'rota nova' ou 'nova história'."
---

# Página nova

Regras em `CLAUDE.md`, seção "Rotas, páginas e navegação". Siga uma página existente como modelo (`src/pages/CasaraoDaVarzea.tsx` para história, `src/pages/TeatroOPrimeiroIncendio.tsx` para subpágina).

1. **Frame:** sem frame do Figma não há página. Tela pedida pelo responsável sem frame segue a skill `registrar-decisao`.
2. **Slug:** português, kebab-case, sem acento. `/historias/<slug>`, `/historias/<pai>/<slug>` ou `/<ferramenta>`.
3. **Conteúdo:** `src/content/<slug>.ts` (prefixo `teatro-` nas subpáginas do Teatro), `export const camelCase: Conteudo<Nome> = { … }`, com a interface em `src/types/historias.ts`. Texto do Figma transcrito literalmente; foto que falta é `pendente(...)`, um por item. Cabeçalho do arquivo: `/** Texto do protótipo de AAAA-MM-DD, transcrito literalmente: grafia e pontuação ficam como no original. */`.
4. **Título da aba:** nova chave em `site.titulos` (`src/content/site.ts`), no formato `Página · [Pai ·] Vestígios`.
5. **Rota:** filha do `Raiz` em `src/routes/index.tsx`, com `lazy` e `handle: { titulo: titulos.<chave>, fundo: "<bg-*>" } satisfies DadosDaRota`. O `fundo` é a mesma classe do wrapper da página. Se a página substituir uma URL publicada, a antiga ganha `loader: () => redirect(nova)`.
6. **Página:** `export function Nome()` sem props em `src/pages/Nome.tsx`: wrapper com o `bg-*` do handle, `<BarraProgresso />`, `<main id="conteudo">` com `mx-auto max-w-5xl` e as margens do frame, `CabecalhoHistoria` (o único `h1`, com `destino` e `rotuloRetornar`) e uma `<section>` com `h2` por bloco. Blocos ficam no arquivo da página, montados com peças de `src/components/ui/`.
7. **Entradas:** quem leva à página usa `Botao` com `rota` e `transicaoDePagina`, ou `CartaoHistoria`. Os dois já passam `state={{ origem: pathname }}` e `viewTransition`, e é isso que faz a seta voltar ao ponto de leitura.
8. **Não faça:** `React.lazy`, `Suspense`, `document.title`, foco ou rolagem na página. O `Raiz` cuida disso.
9. **Verificação:** skill `verificar-no-chrome`, mais ida e volta pelo teclado (foco no `h1`, seta devolvendo o foco ao link de origem) e o título da aba. Acrescente a rota à lista do topo de `scripts/varrer-rotas.mjs` e de `scripts/auditar-hover.mjs`.
10. **Registro:** `ARCHITECTURE.md` se a árvore mudar, notas da fila para o Design e o Jornalismo, e `agent_state.md`.
