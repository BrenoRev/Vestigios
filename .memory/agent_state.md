# Estado do projeto

> Todo agente lê este arquivo no início e o atualiza ao fim de cada tarefa. Manter curto e atual; histórico fica no Git e em `decisions.md`.

**Fase atual:** 4, com o redesenho do Figma de 2026-12-01 (ADR-023) implementado por completo na branch `feat/redesenho` (fila `.memory/fila-redesenho.md`, unidades 1 a 15) e a revisão de usabilidade corrigida na branch `feat/experiencia` (sem commit). Próximo: PR, revisão e Fase 5.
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
- Fases 3 e 4 (primeira página inicial, ADR-019): Container, Navbar, Botão (temas A a F), Logo, Texto, marcadores de pendência e as quatro seções. Substituída pelo redesenho (ADR-023); a Navbar, que tinha ficado só no mapa, saiu com o mapa novo (ADR-021, adendo de 2026-12-01).
- `.claude/` com 6 skills (extrair-design-tokens, implementar-secao, registrar-fonte, registrar-decisao, entregar-tarefa, fechamento) e 3 agentes de revisão (revisor-editorial, revisor-tecnico, revisor-fidelidade). ADR-010.

- Textos oficiais do Jornalismo na página inicial (ADR-022). O redesenho trocou esse texto pelo do Figma (ADR-023, adendo); as matérias antigas ficaram sem uso em `src/content/materias.ts` e `primeiraMateria` (decisão do responsável, ver fila, unidade 15).

## Em andamento

- **Revisão de usabilidade (branch `feat/experiencia`, sem commit; adendos de 2026-12-01 do ADR-023 e do ADR-021):** correções de teclado, leitor de tela, toque, fonte do navegador maior e telas de 320 px, feitas em cinco frentes (rotas e foco; páginas e responsivo; botões, cartões, diálogo e acordeão; menu e índice; mapa) e integradas. Entraram: rolagem guardada por caminho nas cargas novas, título da aba por rota, foco no título depois de trocar de página e no link de origem na volta, "Pular para o conteúdo", fundo da página enquanto a rota `lazy` carrega, gaveta do índice com `inert` e foco no capítulo escolhido, `scroll-margin-top` de 72 px, `aria-current` só no capítulo lido, nenhuma rolagem horizontal a 320 px nem com fonte de 125%, cartões do Teatro na ordem das subpáginas, anel de foco do `Botao` pela cor do fundo, degradê nos cartões de capítulo do Teatro, foco no acordeão do Guia, Fechar do depoimento preso ao topo, áreas de toque de 44 px e, no mapa, gesto cooperativo (um dedo rola a página; dois dedos movem e aproximam), cartão com foco, marcadores sobrepostos separados e legenda da situação no Mobile.
  - Conferido no Chrome headless: `npm run verificar`, `format:check` e `check:conteudo` verdes; auditoria de hover em 1024 e 360 sem clicável que muda de tamanho, sem hover ausente e sem cursor errado novos (sobram o "Afastar" desabilitado no zoom mínimo e os marcadores sobrepostos do mapa); nove rotas em 320, 360, 768, 1024 e 1280 sem rolagem horizontal e sem erro de console; contra uma cópia do HEAD, em repouso e com movimento reduzido, Casarão, Ribamar e O futuro do Valdemar iguais pixel a pixel, a página inicial só com a sombra do "Menu Guia", e as mudanças pedidas nos cartões de capítulo do Teatro e no mapa; contra o Figma, página inicial e Casarão com os mesmos números de antes em 360, 768 e 1024.
  - Segunda rodada (refutações dos verificadores): foco da volta e do Tab traz o cartão inteiro para dentro do carrossel, carrossel de depoimentos sem região focável, Guia com foco no corpo aberto e título que não empurra o botão para fora a 320 px, "Pular para o conteúdo" com hover; no mapa, sem cartão fantasma num arrasto de dois dedos com um num controle, sem zoom ao abrir marcador pelo teclado e sem contorno de teclado no cartão aberto pelo mouse.
  - Em aberto: o Fechar do depoimento tem 42 px de área de toque no Mobile; com os capítulos do Guia abertos e fonte de 125% a 320 px, blocos do corpo passam da tela (igual ao HEAD); com o cartão do mapa aberto, o Tab passa por marcadores escondidos atrás dele (igual ao HEAD); URL digitada de novo na mesma aba volta à última posição daquela página; `handle.fundo` das rotas repete a classe de fundo de cada página. O Design confere o que entrou sem Figma (nota "Revisão de usabilidade" na fila).
- **Redesenho do Figma concluído (branch `feat/redesenho`, PR #17, ADR-023):** o Design refez a página principal e criou páginas para Teatro (com 4 subpáginas), Casarão e Ribamar. Ferramentas sem MCP em `scripts/` (`fig-extrair`, `fig-no`, `fig-svg`, `comparar-tela`, `textura-*`); o agente `implementador-figma` seguiu a fila em `.memory/fila-redesenho.md`, que guarda, por unidade, o que entrou, a diferença de altura medida e as notas para Design e Jornalismo.
  - Commits por unidade: 1 tokens (`12f3974`), 2 Hero e navegação (`5d34632`), 3 Cap. 1 (`3fd6eda`), 4 Quebra poética (`458be23`), 5 Guia de Leitura (`5f600f5`), 6 Cap. 3 (`e0847c7`), 7 Cap. 4 (`87c05dc`), 8 Cap. 5 (`7221eae`), 9 Cap. 6 (`afc997b`), 10 Rodapé (`0fda658`), 11 Casarão da Várzea (`443d8f8`), 12 Igreja São José do Ribamar (`72c8f8f`), 13 abertura do Teatro (`ccae8b4`), 14 subpáginas do Teatro (`fb6c0c8` Por trás das cortinas, `154525e` O primeiro incêndio, `615e171` Do apogeu à ruína, `b2f03e5` quebras dos títulos, `ddfb38b` O futuro do Valdemar), 15 limpeza (`904f7fa`). Ajustes no caminho: Newsreader variável (`61e6111`, ADR-024), ícones do guia (`b7bcde8`), scripts das texturas (`0e6bfa1`), Public Sans Light (`6e10497`), IBM Plex Mono ExtraLight (`0e5ce35`), itálicos e nome do historiador no Ribamar (`d1ef5ce`).
  - Rotas: `/` e `/historias/<slug>` (Casarão, Ribamar, Teatro e as quatro subpáginas do Teatro), com `lazy` dentro do layout `Raiz`. Diferença de altura contra as PNGs: 0 a 3px na maior parte das unidades; o que sobra vem do que ficou de fora por proibição editorial (Ribamar, abertura do Teatro) ou dos nomes reais no rodapé. Painéis em `figma/comparacoes/` (fora do Git).
  - Conferência final (unidade 15): `/`, as três histórias e uma subpágina do Teatro em 360 e 1024, sem rolagem horizontal e sem erro de console; os cartões do Cap. 4 levam às três histórias.
- **Comentários do Design no Figma (2026-12-01):** os 74 comentários foram conferidos com o site em `docs/comentarios-figma.md`. Entraram os ajustes que eles pedem (adendo do ADR-023): ícones do Guia destrocados, seta do Hero para o capítulo 4, "Menu Guia" com progresso de leitura (`useProgressoLeitura`), estados do índice, acordeão com só o primeiro aberto e o crédito da foto de abertura do Teatro. "Destroço em Dados" leva ao mapa desde a branch `feat/mapa` (item abaixo).
- **Mapa em `/mapa` (branch `feat/mapa`, ADR-021, adendo de 2026-12-01):** rota final `/mapa` com `lazy` e redirecionamento de `/prototipo/mapa`; botão "Destroço em Dados" do capítulo 3 levando a ela (destino em `pagina-inicial.ts`); identidade das telas novas sem frame no Figma (fundo `rio/700`, `CabecalhoHistoria` com seta para `/#o-que-esta-por-tras-das-ruinas`, Newsreader, Public Sans e IBM Plex Mono, superfícies de dado claras no tema C); aviso "DADOS FICTÍCIOS — PROTÓTIPO" mantido e visível sem interação (`AvisoDadosFicticios`); tabelas trocadas por `ListaBairros` (10 primeiros, botão para os 94) e `CartaoPredio`; linha do tempo com o cursor deslizando na reprodução e pulando com movimento reduzido (`LinhaDoTempo`). Saíram `Navbar`, `TabelaPredios`, `navegacao` e `ItemNavegacao`; rótulos do mapa agora em `src/content/mapa.ts`; os dados continuam fictícios em `src/prototipo/`. Conferido no Chrome em 360, 768 e 1024 e com movimento reduzido (capturas `figma/comparacoes/mapa-vista-*`, fora do Git). Falta: autorização para push e PR, revisão pelos agentes e o Design validar as escolhas listadas no adendo.

## Bloqueado por decisão

Detalhes de cada ponto na seção "Notas para o Design e o Jornalismo" de `.memory/fila-redesenho.md`.

- **Fotos (Design e Jornalismo):** todas as fotos que o Figma mostra como quadriculado entram como `EspacoReservado` com `pendente(...)` (página inicial, Casarão, Ribamar e Teatro); faltam as fotos com crédito e licença. As fotos dos fundos dos cartões e cabeçalhos do Teatro vieram com nome de arquivo da web e precisam de origem confirmada.
- **E-mails da equipe (responsável):** o rodapé mostra só os nomes do README; os e-mails ficam `pendente` em `src/content/rodape.ts`.
- **Destinos de botões (Design):** "Enviar contribuição por email" (rodapé) não tem destino no Figma e entrou sem ação; rótulo dos cartões do Cap. 4 ("Conheça sua História" × "Começar a leitura"). "Destroço em Dados" leva a `/mapa` (ADR-021, adendo de 2026-12-01).
- **Grafias e trechos para o Jornalismo (bloqueia o fechamento):** textos transcritos literalmente do Figma com erro provável ("Do apogéu à ruina:", "Desapropiação", "O vestigios", "Jorge Souza" × "Jorge de Souza" etc.), a nota de apuração no texto do Ribamar, o que ficou de fora por proibição editorial (restos do Casarão no Ribamar, legenda da Rua da Guia e citação atribuída a Lorena Barlavento no Teatro) e as legendas "Lorem ipsum set" do Teatro.
- **Fontes em `docs/fontes.md` (Jornalismo, bloqueia o fechamento):** cifras sem ano ("R$ 346.000.000"), datas, nomes, falas e matérias de imprensa de todas as páginas precisam de registro com URL e data de acesso.
- **Mapa fictício (responsável e Design):** o responsável decidiu publicar o mapa em `/mapa` com o aviso de dados fictícios; falta o Design validar o visual sem frame e decidir o destino de `ui/AbaPredio.tsx` (sem uso). Os dados reais trocam `src/prototipo/` quando chegarem.
- **Conteúdo e tokens sem uso (responsável):** `src/content/materias.ts` e `primeiraMateria` ficaram como referência; 8 tokens de `tokens.css` sem uso listados na fila (unidade 15), mais `leading-mapa-ficha`, `leading-mapa-titulo` e `blur-navbar`, que o mapa novo deixou sem uso.
- **Configuração do projeto na Vercel:** confirmar que o Framework Preset é Vite, o Build Command é `npm run build`, o Output é `dist` e a versão de Node é compatível com `.nvmrc` (22). Não foi possível conferir daqui (CLI da Vercel deslogado).
- **URL de produção:** o subdomínio `vestigios.vercel.app` pertence a outro projeto da Vercel. O endereço usado nas docs (`vestigios-2jqhu9vgh-brenorevs-projects.vercel.app`) é de um deploy específico e está atrás do login da Vercel; falta um domínio de produção estável e público em Settings → Domains, e depois atualizar README, CLAUDE.md e o About.
- **Mapas e gráficos:** técnica ou biblioteca, decidida por quem for implementar os mapas.
- **Página 404:** não está no Figma.
- **Varredura de `.md` pelo Tailwind:** o v4 lê os `.md` do projeto e emite tokens citados neles; avaliar `@source not` (ver ADR-017).

## Próximo passo

1. Commit da revisão de usabilidade em `feat/experiencia` (um por frente), push com autorização do responsável, PR e revisão pelos agentes.
2. Revisar e mergear a PR #18 (comentários do Figma) e depois a PR do mapa (`feat/mapa`, que parte de `feat/redesenho`). A PR #17 (redesenho) já está na `main`.
3. Levar as notas da fila ao Design e ao Jornalismo; o Jornalismo registra as fontes e decide os trechos de fora.
4. Fase 5 (fechamento): zerar `pendente(...)` e `provisorio(...)`, ligar `BLOQUEIA_PRODUCAO` e conferir tela a tela.
