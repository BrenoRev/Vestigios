# Estado do projeto

> Todo agente lê este arquivo no início e o atualiza ao fim de cada tarefa. Manter curto e atual; histórico fica no Git e em `decisions.md`.

**Fase atual:** 3 e 4, redesenho do Figma de 2026-12-01 (ADR-023), seguindo `.memory/fila-redesenho.md`.
**Última atualização:** 2026-12-01

## Feito

- Setup: Vite 8 + React 19 + TypeScript 6.0 (strict, `noUncheckedIndexedAccess`), Tailwind CSS v4 via `@tailwindcss/vite`, React Router v7, Motion, Phosphor Icons, ESLint (flat config) e Prettier. Versões e motivos em ADR-001 e ADR-002.
- Tipos de conteúdo (`src/types/content.ts`), função `pendente` (`src/content/pendente.ts`) e `BlocoPendente`. ADR-005.
- `scripts/check-conteudo.mjs`, ligado ao `npm run build`. ADR-004.
- Travas de lint contra texto editorial em componente e valor arbitrário de Tailwind. ADR-006.
- `vercel.json` com fallback da SPA; rota mínima `/` renderizando o nome do produto. ADR-007.
- Governança: `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md` (só estrutura), `README.md`, `.memory/`, `docs/` (esqueletos).
- Push da Fase 1 para `origin/main` (autorizado em 2026-11-11). About e Topics do GitHub configurados pelo responsável.
- Créditos: nomes e cursos dos 15 integrantes no README; disciplina IF760, Tópicos Avançados em Mídia.
- Verificado: `tsc --noEmit`, `eslint .`, `check-conteudo` e `vite build` passam.
- Validação de PR no GitHub Actions (`.github/workflows/validacao.yml`), jobs **Build** e **Conteúdo**. ADR-008. Primeira execução no GitHub passou (Build e Conteúdo). Ruleset "Proteção da main" ativo: mudança só entra por PR com os dois checks verdes.
- Vercel Web Analytics e Speed Insights no código (ADR-009).
- Comentários do código revisados (só o porquê) e regra registrada no CLAUDE.md.
- Imagens responsivas: `vite-imagetools` gera AVIF e WebP em 640, 960, 1280 e 1920 px na build; componente `ImagemResponsiva` (ADR-016). Larguras a revisar na Fase 2 com os breakpoints do Figma.
- Headers no `vercel.json`: cache imutável para `/assets/` e cabeçalhos básicos de segurança (ADR-015).
- `CONTRIBUTING.md` com papéis, fluxo de Git, entrada de conteúdo e dados, mapas e Definição de pronto; template de PR em `.github/` (ADR-014).
- `BASE.MD` versionado como documento de origem, sem formatação automática (ADR-013).
- Metas de performance definidas: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 no p75 em celular (ADR-012). Web Analytics e Speed Insights ativos no painel da Vercel.
- Nome do produto definido: **Vestígios**, com acento (ADR-011).
- Histórico da `main` reescrito em 2026-11-11 sem `Co-Authored-By` (force push autorizado, ruleset religado). Quem clonou antes precisa de `git fetch && git reset --hard origin/main`.
- Fase 2 (parcial): `.fig` exportado pelo Design lido sem o MCP; `DESIGN_SYSTEM.md` e `.memory/figma_specs.md` preenchidos; tokens de cor (40 primitivas, 6 temas, 5 de dado) e espaço (10) em `tokens.css`; contraste WCAG calculado. ADR-017.
- Fase 2 (decisões): as 12 decisões foram tomadas por delegação do responsável (ADR-018). `tokens.css` com famílias, raios, breakpoints `md`/`lg`, cores padrão removidas e troca de tema por `data-tema`; `fonts.css` com 16 pesos em 5 famílias; MCP lendo a cópia de trabalho do Figma. Verificado em página de teste.
- Fases 3 e 4 (página inicial): Container, Navbar, Botão (temas A a F), Logo, Texto, marcadores de pendência e as quatro seções, com tokens de tipografia e efeitos (ADR-019). Medidas de Tablet e Mobile do Guia lidas do `.fig` porque o MCP do Figma bateu no limite de chamadas.
- `.claude/` com 6 skills (extrair-design-tokens, implementar-secao, registrar-fonte, registrar-decisao, entregar-tarefa, fechamento) e 3 agentes de revisão (revisor-editorial, revisor-tecnico, revisor-fidelidade). ADR-010.

- Textos oficiais do Jornalismo na página inicial (ADR-022): 1ª Matéria, Quebra e Guia confirmados; novas seções Valdemar, Casarão, Ribamar, Quem pode agir e O futuro usando o componente `Materia`. Pendências de fonte em `docs/fontes.md`.

## Em andamento

- **Redesenho do Figma (branch `feat/redesenho`, ADR-023):** o Design refez a página principal e criou páginas para Teatro (com 4 subpáginas), Casarão e Ribamar. Ferramentas sem MCP em `scripts/` (`fig-extrair`, `fig-no`, `fig-svg`, `comparar-tela`); o agente `implementador-figma` segue a fila em `.memory/fila-redesenho.md`, com status por unidade e notas para Design e Jornalismo.
  - Feito (2026-12-01, commits locais, sem push): 1 tokens (`12f3974`), 2 Hero e navegação (`5d34632`), 3 Cap. 1 (`3fd6eda`), 4 Quebra poética (`458be23`), 5 Guia de Leitura (`5f600f5`), 6 Cap. 3 (`e0847c7`), 7 Cap. 4 (`87c05dc`), 8 Cap. 5 (`7221eae`), 9 Cap. 6 (`afc997b`), 10 Rodapé (`0fda658`). Newsreader variável entrou em `61e6111` (ADR-024). Texto do Figma é final e entra sem `provisorio`; ilustrações com `creditoEquipe` (`src/content/creditos.ts`); fotos ausentes (quadriculado) como `EspacoReservado` com `pendente`. Scripts das texturas compostas versionados em `scripts/textura-*.mjs` (`0e6bfa1`; reproduzem byte a byte as WebPs do Guia, do Cap. 4 e do Cap. 5).
  - Diferença de altura por unidade (1024/768/360): Guia −3/+11/+10px; Cap. 3 −2/−1/0; Cap. 4 −1/0/0; Cap. 5 +3/+1/+7; Cap. 6 −1/0/−4; Rodapé +229/+137/+246 (lista com os 15 nomes reais do README em vez de 9 modelos "Nome nome", sem e-mail, e Public Sans Light ausente). Painéis em `figma/comparacoes/05-*` a `10-*`.
  - Escolhas sem definição no Figma e textos a conferir: seção "Notas para o Design e o Jornalismo" de `.memory/fila-redesenho.md`. **Responsável decide:** nomes do rodapé (README × modelo do Figma), e-mails da equipe (`pendente` em `src/content/rodape.ts`), peso 300 da Public Sans em `fonts.css` e destino do botão "Enviar contribuição por email".
  - Feito (2026-12-01): 11 página do Casarão da Várzea (`443d8f8`, altura 1024/768/360: 0/0/−23px) e 12 página da Igreja São José do Ribamar (`72c8f8f`, 0/0/−115px contra a PNG sem a seção repetida). Rotas `/historias/casarao-da-varzea` e `/historias/igreja-sao-jose-do-ribamar` com `lazy` dentro do layout `Raiz` (com `ScrollRestoration`); cabeçalho comum `CabecalhoHistoria`; token `fundo-historia`. Painéis em `figma/comparacoes/11-*` e `12-*`.
  - **Ribamar, Jornalismo e Design decidem:** o Figma tem restos da página do Casarão (Desktop e Mobile) e textos trocados no Mobile, que ficaram de fora ou foram trocados pelo texto do Tablet/Desktop (proibição editorial 1); a seção "Do movimento ao sumiço" entrou uma vez; o texto traz uma nota de apuração ("preciso de uma fonte que a documente antes de afirmá-la") e "Rodrigo Pacheco" no lugar de Ricardo, ambos transcritos. Detalhes em `.memory/fila-redesenho.md`.
  - Feito (2026-12-01): 13 abertura do Teatro Valdemar de Oliveira (`ccae8b4`, altura 1024/768/360: 0/−14/−193px, só pelo que ficou de fora). Rota `/historias/teatro-valdemar-de-oliveira`; depoimentos em `<dialog>` (`CartaoDepoimento`, `DialogoDepoimento`, dos overlays do Figma); fundos dos cartões e papel rasgado compostos por `scripts/textura-teatro.mjs`; `Botao` ganhou `rota`, `icone` e `classeTamanho`; `CabecalhoHistoria` ganhou tamanhos por página e trilha do Mobile; trechos em itálico (`italico()`). Painéis em `figma/comparacoes/13-*`.
  - **Teatro, Jornalismo decide:** ficaram de fora a legenda da Rua da Guia colada sob a foto de abertura e o cartão que atribui a Lorena Barlavento a fala de Marcos Alves ("O Valdemar foi o primeiro teatro em que entrei, ainda criança"); as legendas "Lorem ipsum set" do componente Pendência de apuração entram como no frame e o `check-conteudo` as lista. As fotos dos fundos dos cartões têm nome de arquivo da web e precisam de origem confirmada. Detalhes em `.memory/fila-redesenho.md`.
  - Feito (2026-12-01): 14 as quatro subpáginas do Teatro (`fb6c0c8` Por trás das cortinas, `154525e` O primeiro incêndio, `615e171` Do apogeu à ruína, `b2f03e5` quebras de linha dos títulos, e o commit de O futuro do Valdemar). Altura 1024/768/360: 0/0/−1, 0/0/−1, 0/0/−1 e 0/0/0px. Componentes novos: `CartaoCapituloTeatro` (extraído da abertura), `FaixaCabecalhoTeatro`, `FotoComLegenda`; `CabecalhoHistoria` ganhou `destino`, `classeCor`, `classePosicaoX` e `classeAtual`; `CartaoHistoria` ganhou `medidas`. Tokens `borda-cabecalho-teatro`, `fundo-incendio` e `text-46`. Painéis em `figma/comparacoes/14a-*` a `14d-*`.
  - **Subpáginas do Teatro, Jornalismo e Design decidem:** o título "Do apogéu à ruina:" (acentos trocados no Figma, transcrito), "Jorge Souza" × "Jorge de Souza", as fotos dos cabeçalhos com nome de arquivo da web e as falas e números novos (lista em `.memory/fila-redesenho.md`). Nada ficou de fora por proibição editorial nas subpáginas.
  - Próximo: unidade 15 (limpeza).
- **Mapa com dados fictícios na `main`:** os PRs #14 e #15 levaram `/prototipo/mapa` para a produção, contra o que o ADR-021 previa. Falta o responsável decidir se a rota sai da produção.

## Bloqueado por decisão

- **Design (confirmar, não bloqueia):** lista de exceções de tipografia e de espaço em `DESIGN_SYSTEM.md`; Selo de estatuto para `imprensa`; Space Grotesk em 2 textos de componentes; destino do botão "Explorar o Mapa"; correspondência entre capítulos e temas; as 6 cores fora das variáveis.
- **Jornalismo (bloqueia o fechamento):** a frase do Hero afirma que o esvaziamento "não é acidente" (regra editorial 2); todas as cifras das telas precisam de fonte e ano em `docs/fontes.md`; rótulos da Navbar e textos das telas são só referência de layout. Detalhes em `figma_specs.md`, seção Alertas editoriais.
- **Configuração do projeto na Vercel:** confirmar que o Framework Preset é Vite, o Build Command é `npm run build`, o Output é `dist` e a versão de Node é compatível com `.nvmrc` (22). Não foi possível conferir daqui (CLI da Vercel deslogado).
- **URL de produção:** o subdomínio `vestigios.vercel.app` pertence a outro projeto da Vercel (outro site). O responsável indicou `vestigios-2jqhu9vgh-brenorevs-projects.vercel.app`, agora usado nas docs e no About. Esse é um endereço de deploy específico (não acompanha deploys novos) e está atrás do login da Vercel (Deployment Protection). Falta definir um domínio de produção estável e público em Settings → Domains, e depois atualizar README, CLAUDE.md e o About.
- **Mapas e gráficos:** técnica ou biblioteca, decidida por quem for implementar os mapas, depois de ver o protótipo.
- **Página 404:** não está no Figma.
- **Varredura de `.md` pelo Tailwind:** o v4 lê os `.md` do projeto e emite tokens citados neles; avaliar `@source not` (ver ADR-017).

## Próximo passo

0. Revisar a PR da página inicial. Depois: Design confirma os pontos do ADR-019 (capítulos 4 a 6 no Mobile, ícones, Navbar fixa, foco); Jornalismo troca cada `provisorio(...)` por texto confirmado e registra as fontes (`docs/fontes.md`); o fechamento liga `BLOQUEIA_PRODUCAO`.

1. Fase 5 (fechamento) depois que Jornalismo e Design resolverem os pontos acima.
2. Levar a lista de exceções ao Design e os alertas editoriais ao Jornalismo.
