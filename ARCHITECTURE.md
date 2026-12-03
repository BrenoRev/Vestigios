# Arquitetura

> **Árvore congelada.** Pasta nova só com autorização registrada em `.memory/decisions.md`. Regras de uso de cada pasta em `CLAUDE.md`.

```text
├── .claude/
│   ├── agents/            # agentes de revisão: editorial, técnico e fidelidade (ADR-010)
│   └── skills/            # uma skill por etapa do plano (ADR-010)
├── .github/
│   ├── pull_request_template.md  # corpo padrão de PR com a Definição de pronto
│   └── workflows/
│       └── validacao.yml  # validação de PR: tipos, lint, formatação, build e conteúdo (ADR-008)
├── .memory/
│   ├── agent_state.md     # estado vivo do projeto; lido e atualizado por todo agente
│   ├── decisions.md       # ADRs
│   └── figma_specs.md     # medidas, telas, estados e padrões extraídos do Figma
├── docs/
│   ├── direito-de-resposta.md
│   ├── fontes.md          # única fonte de verdade para src/content/
│   └── metodologia.md     # vira a página de metodologia do site
├── public/
│   └── data/              # dados tratados e leves servidos ao site (JSON, GeoJSON)
├── scripts/
│   ├── check-conteudo.mjs # avisa de pendências e texto provisório; bloqueia a produção quando ligado (ADR-019)
│   ├── gerar-mapa-base.mjs   # bairros e água do Recife projetados em SVG (ADR-021)
│   └── gerar-dados-mapa.mjs  # indicadores e pontos do mapa a partir do pipeline do grupo (ADR-021)
├── src/
│   ├── assets/
│   │   ├── images/        # fotos; crédito e licença registrados em src/content
│   │   └── textures/      # texturas e fundos exportados do Figma em WebP/AVIF
│   ├── components/
│   │   ├── layout/        # Header, Footer, Container, Grid
│   │   ├── sections/      # seções da reportagem, uma por bloco do protótipo
│   │   └── ui/            # componentes reutilizáveis do protótipo
│   ├── content/           # textos, dados, fontes e créditos em TS tipado
│   ├── dados/             # base e indicadores do mapa em JSON, gerados por scripts (ADR-021)
│   ├── hooks/
│   ├── pages/             # páginas conforme o protótipo
│   ├── routes/
│   ├── styles/
│   │   ├── fonts.css      # @fontsource: famílias e pesos usados (ADR-018)
│   │   ├── global.css
│   │   └── tokens.css     # @theme do Tailwind v4
│   ├── types/
│   │   └── content.ts
│   ├── App.tsx
│   └── main.tsx
├── .cursorrules
├── .nvmrc
├── AGENTS.md
├── ARCHITECTURE.md
├── BASE.MD                # prompt de origem do projeto; não é editado (ADR-013)
├── CLAUDE.md
├── CONTRIBUTING.md        # guia para quem continua o desenvolvimento (ADR-014)
├── DESIGN_SYSTEM.md
├── README.md
└── vercel.json            # fallback de rotas da SPA e headers de cache e segurança
```

## Arquivos além da árvore

Não são pastas novas; são arquivos de configuração das ferramentas da stack, de conteúdo e de tipos.

| Arquivo                                  | Papel                                                                                           |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `package.json`, `package-lock.json`      | Dependências e scripts.                                                                         |
| `tsconfig.json`                          | TypeScript (configuração única: ver ADR-002).                                                   |
| `vite.config.ts`                         | Vite com os plugins de React e Tailwind v4.                                                     |
| `eslint.config.js`                       | ESLint flat config, com as travas editoriais e de design system.                                |
| `.prettierrc.json`, `.prettierignore`    | Prettier.                                                                                       |
| `.gitignore`                             | Git.                                                                                            |
| `index.html`                             | Ponto de entrada do Vite.                                                                       |
| `src/content/pendente.ts`                | Função `pendente()` e guarda `ehPendente()`.                                                    |
| `src/content/site.ts`                    | Nome do produto.                                                                                |
| `src/components/ui/ImagemResponsiva.tsx` | Renderiza uma `Imagem` como `<picture>` com `srcset` em AVIF e WebP (ADR-016).                  |
| `src/types/imagens.d.ts`                 | Tipo dos imports de imagem com `?responsiva`.                                                   |
| `src/types/pagina-inicial.ts`            | Formato do conteúdo da página inicial (ADR-019, refeito no redesenho, ADR-023).                 |
| `src/types/historias.ts`                 | Formato do conteúdo das páginas das histórias (ADR-023).                                        |
| `src/content/pagina-inicial.ts`          | Hero, índice e os seis capítulos da página inicial, com o texto do Figma.                       |
| `src/content/rodape.ts`                  | Rodapé (créditos da equipe e contribuição).                                                     |
| `src/content/creditos.ts`                | Crédito e licença das ilustrações e logos do Figma (ADR-023).                                   |
| `src/content/casarao-da-varzea.ts` etc.  | Uma página de história por arquivo: Casarão, Ribamar, Teatro e suas subpáginas.                 |
| `src/content/materias.ts`                | Matérias da página inicial antiga (ADR-022); sem uso desde o redesenho, decisão do responsável. |
| `src/content/texto.ts`                   | Ajudantes `negrito`, `sublinhado` e `negritoSublinhado` para texto corrido.                     |
| `src/pages/Inicio.tsx`                   | Página inicial (monta as seções com o conteúdo de `src/content`).                               |
| `src/pages/<Historia>.tsx`               | Uma página por história, carregada com `lazy` em `/historias/<slug>` (ADR-023).                 |
| `src/routes/index.tsx`                   | Definição das rotas (React Router v7, `createBrowserRouter`).                                   |

`src/assets/images/logo.webp` é o logo do projeto (máscara do componente `Logo`).

A pasta `figma/` (export local do protótipo, 63 MB) não é versionada: está no `.gitignore` e não faz parte da árvore acima (ADR-017).

## Fluxo de dados

```text
docs/fontes.md ──(equipe de Jornalismo confirma)──> src/content/*.ts ──props──> src/components/** ──> src/pages/** ──> src/routes
                                                         │
                                                         └── pendente(...) ──> aviso no check-conteudo (bloqueio da produção desligado, ADR-019)
```

- Componentes não importam texto editorial de lugar nenhum além das props; páginas e seções importam de `src/content/` e repassam.
- Estilo: utilitários do Tailwind que consomem os tokens de `src/styles/tokens.css`.
- Rotas: SPA com `createBrowserRouter`; em produção, `vercel.json` reescreve qualquer caminho para `index.html`.
