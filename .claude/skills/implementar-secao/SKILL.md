---
name: implementar-secao
description: Fases 3 e 4 do Vestígios. Constrói layout base, componente de interface ou seção da reportagem a partir de um frame do Figma, fiel ao protótipo, com conteúdo vindo de src/content e dentro do orçamento de performance e acessibilidade. Use quando pedirem "implementa a seção X", "constrói o componente do frame", "fase 3", "fase 4" ou passarem um link ou node-id do Figma para virar código.
---

# Implementar seção ou componente a partir do Figma

## Antes de começar

0. Procure no catálogo de componentes do `DESIGN_SYSTEM.md` e passe pela seção "Antes de criar algo novo" do `CLAUDE.md`. Página nova segue a skill `nova-pagina`; animação, a skill `movimento`.

1. Leia `CLAUDE.md`, `.memory/agent_state.md`, `DESIGN_SYSTEM.md` e `.memory/figma_specs.md`.
2. Os tokens da Fase 2 precisam existir em `src/styles/tokens.css`. Se não existirem, pare e use `extrair-design-tokens`.
3. Identifique o frame (nome e `node-id`). Sem frame não há implementação: o que não está no Figma não existe.
4. Branch: `feat/secao-<nome-do-frame>` ou `feat/<componente>`.

## Ler o frame

- Pela cópia local (ADR-023): `node scripts/fig-extrair.mjs` uma vez; depois `node scripts/fig-no.mjs <node-id> 4` (medidas, auto-layout, cores, fontes) e `--texto` (textos), em cada breakpoint. Vetores: `node scripts/fig-svg.mjs`. Referências visuais em `figma/prototipo/` (mapa em `.memory/fila-redesenho.md`). O MCP do Figma tem cota baixa: só para conferência pontual.
- A saída do Figma é referência. Traduza para os tokens do projeto; não cole código gerado.
- Medida que não bate com nenhum token: **não crie valor arbitrário**. Use `registrar-decisao`.

## Onde cada coisa vai

| O quê                                   | Onde                                                          |
| --------------------------------------- | ------------------------------------------------------------- |
| Header, Footer, Container, Grid         | `src/components/layout/`                                      |
| Peça reutilizável do protótipo          | `src/components/ui/`                                          |
| Bloco da reportagem (um por frame)      | `src/components/sections/<NomeDoFrame>.tsx`                   |
| Página                                  | `src/pages/`, registrada em `src/routes/index.tsx`            |
| Texto, número, legenda, crédito, imagem | `src/content/<assunto>.ts`, tipado com `src/types/content.ts` |
| Hook                                    | `src/hooks/useNome.ts`                                        |

Componente recebe tudo por props. Pasta nova, dependência nova ou tipo de conteúdo novo: `registrar-decisao`.

## Conteúdo

- Texto do Figma é **final** (ADR-023): transcreva literalmente para `src/content/`, sem `provisorio(...)`. `pendente(...)` só para o que não está no Figma nem no conteúdo.
- Conteúdo confirmado entra pela skill `registrar-fonte`.
- Nunca invente número, nome, data, citação, legenda, crédito ou URL, nem como exemplo.

## Regras de implementação

- **Estilo:** só utilitários que usam tokens. Nada de `[...]` em `className` (o ESLint bloqueia).
- **Breakpoints:** só os do protótipo. Layout num tamanho que o Figma não cobre é Stop & Ask.
- **Estados:** hover, foco, ativo como no Figma. Estado ausente é Stop & Ask. Foco visível sempre.
- **Animação:** Motion (`motion/react`), só `transform` e `opacity`. Gatilho com `useInView`/`useScroll` ou `IntersectionObserver`. Scroll nativo, sem scroll-jacking. Conteúdo legível com `prefers-reduced-motion`.
- **Efeitos:** `mix-blend-mode` só em camada parada; sem `backdrop-filter` em área grande; textura como WebP/AVIF exportado, não filtro ao vivo.
- **Imagens:** tipo `Imagem` (crédito, licença, acervo obrigatórios) com o arquivo importado via `?responsiva`, renderizado com `ImagemResponsiva`. Passe `sizes` conforme a largura da imagem em cada breakpoint do frame e `primeiraDobra` só para a imagem principal da primeira tela.
- **Seção pesada:** `React.lazy` + `Suspense`.
- **Mapas e gráficos:** a técnica ainda não foi decidida. Pare e use `registrar-decisao` com as opções do CLAUDE.md. Todo gráfico precisa de alternativa em texto ou tabela.
- **Acessibilidade:** HTML semântico, ordem de títulos, `alt` descritivo vindo de `src/content`, navegação por teclado.
- **Comentários:** só o porquê técnico, sem ADR, IA, processo nem nó do Figma (seção Comentários no código do CLAUDE.md).

## Verificação

1. `npm run verificar` e `npm run format:check`, e depois a skill `verificar-no-chrome`.
2. Compare com o frame em cada breakpoint com o app rodando (`npm run dev`): `node scripts/comparar-tela.mjs --url http://localhost:5173/<rota> --largura <360|768|1024> --seletor "#<id>" --ref "figma/prototipo/<arquivo>.png" --saida figma/comparacoes/<nome>` gera o painel Figma | site | diferença. Repita com `--reduzido` para movimento reduzido.
3. Peça os agentes `revisor-fidelidade` (tela contra o frame) e `revisor-tecnico` (stack, tokens, performance, acessibilidade).
4. Feche com `entregar-tarefa`.
