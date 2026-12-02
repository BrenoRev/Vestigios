# Decisões (ADRs)

Formato: data, contexto, decisão, alternativas descartadas, consequência. ADR novo vai no fim; ADR antigo não é apagado, é substituído por outro que o cite.

---

## ADR-001: Stack da Fase 1 e versões travadas

- **Data:** 2026-11-11
- **Contexto:** BASE.MD trava a stack (seção 1). Na data do setup, a versão mais recente do React Router é a v8 e a do TypeScript é a 7; o `typescript-eslint` 8.72 só aceita TypeScript `>=4.8.4 <6.1.0`, e o `eslint-plugin-jsx-a11y` 6.10 só aceita ESLint até a 9.
- **Decisão:** React 19.3, Vite 8.3, TypeScript ~6.0.3, Tailwind CSS 4.3 com `@tailwindcss/vite`, React Router ^7.18.5 (v7, conforme o BASE.MD), Motion 14, `@phosphor-icons/react` 2.1. Dev: ESLint ^9.39, `typescript-eslint` 8.72, `eslint-plugin-react-hooks` 7.1, `eslint-plugin-jsx-a11y` 6.10, Prettier 3.10, `prettier-plugin-tailwindcss` 0.8.
- **Alternativas descartadas:** React Router v8 (fora do travado); TypeScript 7 e ESLint 10 (quebram os pares do lint).
- **Consequência:** atualizar React Router, TypeScript ou ESLint de versão maior exige novo ADR.

## ADR-002: Dependências implícitas da stack

- **Data:** 2026-11-11
- **Contexto:** algumas peças são necessárias para a stack travada funcionar, mas não estão nominalmente listadas no BASE.MD.
- **Decisão:** instalar apenas `@vitejs/plugin-react` (React no Vite), `@eslint/js` (regras base do ESLint flat config), `@types/react`, `@types/react-dom` e `@types/node` (tipos). Os globais de Node do lint foram declarados à mão, sem o pacote `globals`.
- **Alternativas descartadas:** `globals`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-react-refresh` (não necessários).
- **Consequência:** o `npm audit` aponta uma vulnerabilidade moderada (ReDoS no `minimatch`, via `typescript-eslint`). Só afeta o lint local, não vai para o site publicado. O `audit fix --force` rebaixaria o `typescript-eslint`, por isso não foi aplicado. Reavaliar quando sair versão corrigida.

## ADR-003: `tsconfig.json` único

- **Data:** 2026-11-11
- **Contexto:** o template do Vite usa um `tsconfig.json` de "solução" (com `references`), em que `tsc --noEmit` na raiz não checa nada. A Definição de pronto exige `tsc --noEmit`.
- **Decisão:** um único `tsconfig.json` cobrindo `src/` e `vite.config.ts`, com `strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`.
- **Alternativas descartadas:** `tsc -b` com project references (outro comando, diferente do que o BASE.MD pede).
- **Consequência:** `npm run typecheck` = `tsc --noEmit` checa todo o código.

## ADR-004: Comportamento do `check-conteudo.mjs`

- **Data:** 2026-11-11
- **Contexto:** o BASE.MD pede que o script falhe a **build de produção** com qualquer `pendente(` restante e que nenhuma seção vá ao ar com placeholder ou "em breve". A Vercel executa `npm run build` tanto no preview quanto na produção.
- **Decisão:** `npm run build` roda o script antes do `tsc` e do `vite build`. O script falha (código 1) na build local e na produção da Vercel (`VERCEL_ENV=production`); no preview da Vercel (`VERCEL_ENV=preview`) só lista as pendências como aviso. Além de `pendente(`, bloqueia "em breve" e "lorem ipsum". A única exceção é `src/content/pendente.ts`, que define a função.
- **Alternativas descartadas:** falhar também no preview (impediria a equipe de revisar trabalho em andamento); varrer só `pendente(` (deixaria passar "em breve").
- **Consequência:** enquanto houver `pendente(...)` na `main`, o deploy de produção falha e a Vercel mantém no ar a última versão publicada. Trabalho com pendências deve ficar em branches (preview) até ser resolvido.

## ADR-005: Desenho dos tipos de conteúdo e da função `pendente`

- **Data:** 2026-11-11
- **Contexto:** BASE.MD seção 2 define os campos mínimos de `Fonte`, `Dado` e `Imagem` e pede uma função `pendente`.
- **Decisão:**
  - `Fonte` é uma união discriminada pelo `estatuto`: `fonte-humana` tem `url: null` (entrevista não tem URL); os demais estatutos exigem `url: string`.
  - Datas usam o tipo `DataISO` (`AAAA-MM-DD`, `AAAA-MM` ou `AAAA`).
  - `Imagem` ganhou `largura` e `altura` obrigatórias, para cumprir a regra de performance de dimensões declaradas.
  - `pendente(descricao)` retorna um marcador de dados (`Pendente`), que funciona em arquivos `.ts`. O componente `BlocoPendente` o renderiza como bloco tarjado, e `ehPendente()` faz a checagem de tipo. `OuPendente<T>` marca onde o conteúdo pode estar pendente.
- **Alternativas descartadas:** `pendente()` retornando JSX (não cabe em `src/content/*.ts` nem nos campos tipados); `url` opcional para todas as fontes (enfraqueceria a checagem).
- **Consequência:** o tipo `Fonte` tem um caso a mais que o BASE.MD, e o tipo `Imagem` dois campos a mais. Revisar se a equipe discordar.

## ADR-006: Travas de lint editoriais e de design system

- **Data:** 2026-11-11
- **Contexto:** BASE.MD proíbe texto editorial em componente e valor arbitrário fora dos tokens. A Definição de pronto confere as duas coisas.
- **Decisão:** regra nativa `no-restricted-syntax` em `src/**/*.tsx`. Ela bloqueia texto solto em JSX, strings literais como filho de JSX, strings literais em `alt`, `title`, `placeholder` e `aria-label`/`aria-description`/`aria-roledescription`, e qualquer `[` dentro de `className`. Preset `jsx-a11y` no modo `strict`; `typescript-eslint` no modo `strictTypeChecked`.
- **Alternativas descartadas:** `eslint-plugin-react` com `jsx-no-literals` (dependência fora da lista).
- **Consequência:** a trava de `className` não pega classes montadas fora de um atributo JSX; a revisão humana continua necessária. Exceção legítima exige `eslint-disable-next-line` com justificativa.

## ADR-007: Roteamento e movimento reduzido

- **Data:** 2026-11-11
- **Contexto:** SPA com React Router v7 e Motion.
- **Decisão:** `createBrowserRouter` + `RouterProvider` (data mode, que suporta rotas `lazy`), rotas em `src/routes/index.tsx`. `App` envolve tudo em `<MotionConfig reducedMotion="user">`; `global.css` desliga animações e transições CSS sob `prefers-reduced-motion: reduce`. Fallback na Vercel por `rewrites` em `vercel.json`.
- **Alternativas descartadas:** `<BrowserRouter>` declarativo; `vercel.ts` (exigiria a dependência `@vercel/config`, e o BASE.MD pede `vercel.json`).
- **Consequência:** não existe página 404 (não está no Figma); rota desconhecida cai na tela de erro padrão do React Router. Pendente de decisão.

## ADR-008: Validação de PR no GitHub Actions

- **Data:** 2026-11-11
- **Contexto:** o responsável pediu validação automática de PR no GitHub, para pegar problema de build antes do merge. A árvore de pastas está congelada; `.github/` não constava nela.
- **Decisão:** criar a pasta `.github/workflows/` (autorizada pelo pedido do responsável) com `validacao.yml`. O workflow roda em PR para a `main`, em push na `main` e por disparo manual, com dois jobs:
  - **Build:** `npm ci`, `tsc --noEmit`, `eslint .`, `prettier --check .` e `vite build`.
  - **Conteúdo:** `node scripts/check-conteudo.mjs`, em modo bloqueante, que é a mesma regra da build de produção.
  - Node a partir do `.nvmrc`, cache do npm, `permissions: contents: read`, `persist-credentials: false`, e cancelamento de execuções antigas da mesma branch. Actions oficiais na v7 (`actions/checkout`, `actions/setup-node`).
- **Alternativas descartadas:** um job único (a PR com conteúdo pendente apareceria como erro de código); hook local de pre-push com husky (dependência fora da lista); depender só do check de deploy da Vercel (ele não roda lint nem formatação, e o preview ignora pendências).
- **Consequência:** PR com `pendente(...)` fica com o job **Conteúdo** vermelho, coerente com o ADR-004 (produção não recebe pendência). Tornar os jobs obrigatórios para o merge exige ruleset na `main`, que é configuração do repositório e depende de autorização.

## ADR-009: Vercel Web Analytics e Speed Insights

- **Data:** 2026-11-11
- **Contexto:** o responsável pediu a instalação do Vercel Web Analytics e do Vercel Speed Insights. As dependências estão fora da stack travada do BASE.MD; o pedido explícito do responsável é a autorização (Stop & Ask respondido).
- **Decisão:** instalar `@vercel/analytics` ^2.0.1 e renderizar `<Analytics />` (de `@vercel/analytics/react`) uma única vez em `App.tsx`, ao lado do `RouterProvider`. Modo explícito: `development` no `vite dev` (só registra no console, nada é enviado) e `production` na build. As navegações da SPA são contadas pelo próprio script, que acompanha o histórico do navegador; não há `track()` de eventos customizados.
- **Speed Insights:** instalar `@vercel/speed-insights` ^2.1.0 e renderizar `<SpeedInsights />` (de `@vercel/speed-insights/react`) também uma única vez em `App.tsx`. Ele mede os Core Web Vitals (LCP, INP, CLS etc.) de visitantes reais e serve para acompanhar o orçamento de performance (meta de LCP). O componente não aceita `mode`: o ambiente vem de `process.env.NODE_ENV`, que o Vite substitui na build (`production`) e no dev (`development`, só console). Amostragem padrão (`sampleRate` não definido).
- **Alternativas descartadas:** `inject()` em `main.tsx` (mesmo efeito, mas fora da árvore React); `mode="auto"` (depende de `process.env.NODE_ENV` dentro da dependência; o modo explícito é mais claro); outras ferramentas de analytics (fora da plataforma de deploy já em uso).
- **Consequência:** a coleta só começa depois que o Web Analytics e o Speed Insights forem ativados no painel do projeto na Vercel. A ferramenta não usa cookies e não guarda identificadores pessoais, então não exige banner de consentimento; se a equipe quiser, a página de metodologia pode mencionar a medição de audiência (texto a cargo do Jornalismo). Evento customizado novo exige ADR. Os scripts são servidos em `/_vercel/insights/*` e `/_vercel/speed-insights/*`, rotas reservadas da Vercel que o rewrite da SPA não intercepta. O Speed Insights tem cota de dados por plano na Vercel; se a cota apertar, reduzir `sampleRate` exige ADR.

## ADR-010: Skills e agentes do Claude Code em `.claude/`

- **Data:** 2026-11-11
- **Contexto:** o responsável pediu skills e agentes para apoiar as próximas fases do plano. A pasta `.claude/` não constava na árvore congelada.
- **Decisão:** criar `.claude/skills/` com uma skill por etapa (`extrair-design-tokens`, `implementar-secao`, `registrar-fonte`, `registrar-decisao`, `entregar-tarefa`, `fechamento`) e `.claude/agents/` com três agentes de revisão que só leem e apontam (`revisor-editorial`, `revisor-tecnico`, `revisor-fidelidade`). As skills repetem o mínimo das regras e remetem ao `CLAUDE.md`, que continua sendo a fonte única. Sem `.claude/settings.json` de projeto: permissões ficam a cargo de cada pessoa.
- **Alternativas descartadas:** um agente implementador por fase (concentraria decisões que são da equipe); duplicar as regras inteiras dentro de cada skill (divergiria do `CLAUDE.md`).
- **Consequência:** quem usa Claude Code segue o mesmo fluxo por etapa. Mudança de regra continua sendo feita no `CLAUDE.md`; a skill afetada é ajustada na mesma PR. As skills dependem do MCP do Figma para ler o protótipo e têm caminho alternativo por exportações.

## ADR-011: Nome do produto com acento

- **Data:** 2026-11-11
- **Contexto:** o BASE.MD escreve "Vestigios" e o arquivo do Figma "Vestigio". O responsável definiu a grafia.
- **Decisão:** o nome do produto é **Vestígios**, com acento, em todo texto visível (título da página, `src/content/site.ts`, documentação). Identificadores técnicos continuam sem acento: repositório `BrenoRev/Vestigios`, pacote `vestigios`, URLs e nomes de branch.
- **Alternativas descartadas:** manter "Vestigios" sem acento em tudo (grafia incorreta em português).
- **Consequência:** o `BASE.MD` segue com a grafia antiga por ser o documento de origem; o `CLAUDE.md` prevalece.

## ADR-012: Metas de performance

- **Data:** 2026-11-11
- **Contexto:** o BASE.MD deixava a meta de LCP (2,5 s em 4G) para validar com a equipe. O responsável pediu que ela fosse definida. O Speed Insights já está ativo e mede os Core Web Vitals de visitantes reais.
- **Decisão:** adotar os limites "bom" dos Core Web Vitals: **LCP ≤ 2,5 s**, **INP ≤ 200 ms** e **CLS ≤ 0,1**, no percentil 75 das visitas em celular, como mostra o Speed Insights. Em laboratório, antes de publicar seção pesada, o Lighthouse do Chrome em modo celular (limitação de rede padrão) precisa dar LCP ≤ 2,5 s. Scroll a 60 fps continua como meta.
- **Alternativas descartadas:** só a meta de LCP (deixaria sem meta a resposta a interação e a estabilidade do layout, que o site com animações e imagens pesadas pode piorar); meta mais agressiva, como LCP ≤ 1,8 s (difícil com fotos e texturas de primeira dobra sem saber o protótipo).
- **Consequência:** a Fase 5 confere as três métricas no Speed Insights. Seção que estoure a meta volta para ajuste ou vira Stop & Ask, sem cortar efeito do protótipo por conta própria.

## ADR-013: `BASE.MD` versionado como documento de origem

- **Data:** 2026-11-11
- **Contexto:** o `BASE.MD` é o prompt que definiu stack, regras editoriais, orçamento de performance e fases. Estava fora do Git e fora da árvore congelada.
- **Decisão:** versionar o `BASE.MD` na raiz, como registro histórico, sem edição e sem formatação automática (entra no `.prettierignore`). As regras vivas ficam no `CLAUDE.md`, que prevalece quando os dois divergem (por exemplo, nome com acento no ADR-011 e metas no ADR-012).
- **Alternativas descartadas:** manter fora do Git (quem continuar o projeto não veria a origem das regras); formatar com Prettier (alteraria o texto original).
- **Consequência:** mudança de regra nunca é feita no `BASE.MD`; vai para o `CLAUDE.md` com ADR.

## ADR-014: Fluxo de conteúdo, `CONTRIBUTING.md` e template de PR

- **Data:** 2026-11-11
- **Contexto:** o responsável informou que ninguém do Jornalismo vai mexer no repositório: a equipe fornece o material e um dev responsável registra. Conteúdo, dados e mapas serão construídos depois, por outras pessoas, então o projeto precisa estar documentado para essa passagem.
- **Decisão:**
  - o Jornalismo fornece; o dev responsável registra, sempre em `docs/fontes.md` antes de `src/content/`, e anota na PR quem confirmou o texto final e quando;
  - `CONTRIBUTING.md` na raiz com papéis, fluxo de Git, entrada de conteúdo e de dados, requisitos de mapas e Definição de pronto, remetendo ao `CLAUDE.md` para as regras completas;
  - `.github/pull_request_template.md` com a Definição de pronto e a seção de conteúdo; a skill `entregar-tarefa` monta o corpo da PR a partir dele;
  - mapas e gráficos ficam com a pessoa que for implementá-los, que abre a decisão de técnica.
- **Alternativas descartadas:** formulário de fonte no GitHub (o Jornalismo não usa o repositório); guia dentro do README (ficaria longo demais para quem só quer conhecer o projeto).
- **Consequência:** o `CLAUDE.md` deixa de dizer que o Jornalismo edita o site. Mudança de regra continua no `CLAUDE.md`; o `CONTRIBUTING.md` é atualizado na mesma PR quando o fluxo mudar.

## ADR-015: Headers de cache e segurança na Vercel

- **Data:** 2026-11-11
- **Contexto:** o responsável pediu cache longo para os arquivos versionados e cabeçalhos básicos de segurança, configurados no repositório (não no painel da Vercel).
- **Decisão:** em `vercel.json`:
  - `/assets/*` (arquivos que o Vite gera com hash no nome): `Cache-Control: public, max-age=31536000, immutable`;
  - todas as rotas: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy` desligando câmera, microfone, geolocalização, pagamento e USB, que o site não usa.
- **Alternativas descartadas:** Content-Security-Policy (exige mapear cada origem de script, fonte, imagem e mapa ainda não definidas; reavaliar na Fase 5); `X-Frame-Options` (impediria que outros veículos incorporassem a reportagem, decisão editorial que não foi tomada); cache longo em `public/fonts/` e `public/data/` (não têm hash: uma atualização ficaria presa no cache dos visitantes).
- **Consequência:** se a geolocalização ou outro recurso bloqueado entrar no protótipo (um mapa "perto de você", por exemplo), a `Permissions-Policy` precisa ser ajustada com ADR. Arquivos em `public/` que mudem de conteúdo continuam com o cache padrão da Vercel.

## ADR-016: Imagens responsivas com `vite-imagetools`

- **Data:** 2026-11-11
- **Contexto:** o orçamento de performance exige `srcset`, mas não definia quem gera as variantes. Decisão aberta com três opções; o responsável escolheu a opção B, recomendada.
- **Decisão:**
  - `vite-imagetools` ^12.0.2 como dependência de desenvolvimento (usa `sharp`; nada vai para o navegador).
  - Import com `?responsiva` aplica o preset de `vite.config.ts`: larguras 640, 960, 1280 e 1920 px, formatos AVIF e WebP, saída `picture`. O plugin não amplia imagem menor que a largura pedida.
  - O tipo `Imagem` troca `src`, `largura` e `altura` por `arquivo` (o resultado do import), de onde saem `srcset`, largura e altura reais. Substitui a parte do ADR-005 que acrescentava `largura` e `altura` manuais.
  - Componente `ImagemResponsiva` em `src/components/ui/` monta o `<picture>` (fontes AVIF e WebP, fallback WebP, `width`, `height`, `loading="lazy"`, `decoding="async"`, `fetchPriority` alto só com `primeiraDobra`). Crédito e legenda ficam com a seção, conforme o protótipo.
  - Testado com uma imagem de 2400 px: 4 larguras em cada formato e `<picture>` renderizado corretamente.
- **Alternativas descartadas:** exportação manual do Figma em várias larguras (trabalho repetitivo e sujeito a erro); Vercel Image Optimization (não funciona no `npm run dev` e consome cota do plano).
- **Consequência:** as larguras são genéricas até haver breakpoints do Figma; revisar na Fase 2 contra os breakpoints e a largura máxima do layout. As variantes vão para `/assets/` com hash e herdam o cache imutável do ADR-015. Texturas usadas como fundo em CSS são definidas na Fase 2, quando se souber como o protótipo as aplica.

## ADR-017: Extração da Fase 2 pelo arquivo `.fig` e tokens iniciais

- **Data:** 2026-11-13
- **Contexto:** o MCP do Figma recusou a leitura do protótipo (a conta conectada não tem acesso de edição ao arquivo). O Design exportou o arquivo (`.fig`, 63 MB). A leitura revelou variáveis, estilos e telas, e também divergências entre o que o Design documentou ("Fundamentos") e o que as telas usam.
- **Decisão:**
  - ler o `.fig` decodificando o formato `fig-kiwi` com `kiwi-schema` numa pasta temporária fora do projeto (não vira dependência), e registrar o método em `.memory/figma_specs.md`;
  - guardar o export em `figma/`, ignorada pelo Git (dado bruto pesado, sem crédito de imagens);
  - criar tokens em `src/styles/tokens.css` só para o que é variável do Figma e sem ambiguidade: 40 cores primitivas e 10 espaçamentos em `@theme`; os 6 temas e as 5 cores de dado em `:root`, com os nomes do `codeSyntax` que o Design definiu (`--a1-cor-texto`);
  - **não** criar tokens de tipografia, raio, breakpoint nem movimento até o Design responder as decisões 1, 2, 3 e 6 de `figma_specs.md`;
  - não importar nenhuma imagem do arquivo (sem crédito e licença, regra editorial 7);
  - registrar as divergências e as 12 decisões abertas em `.memory/figma_specs.md`, no formato do Stop & Ask.
- **Alternativas descartadas:** esperar o acesso do MCP (travaria a fase inteira); adicionar `kiwi-schema` ao projeto (dependência fora da stack e sem necessidade em produção); criar tokens de tipografia com os valores observados nas telas (os nomes seriam inventados por nós e o Figma continuaria incoerente); zerar o tema padrão do Tailwind agora (decisão 5, ainda aberta).
- **Consequência:** os utilitários de espaço são `p-espaco-5`, `gap-espaco-4` etc.; as cores primitivas viram `bg-terra-900` etc. Os temas ainda não têm utilitários (decisão 4). O Tailwind v4 varre todos os arquivos do projeto, inclusive os `.md`: hoje as 40 cores e os 10 espaçamentos saem no CSS final porque o `DESIGN_SYSTEM.md` cita seus nomes (sem ele, `azul/700` e `papel/200` não seriam emitidas, pois nenhum tema as usa). É inofensivo, mas é um efeito colateral a conhecer; avaliar `@source not` para tirar os `.md` da varredura. A skill `extrair-design-tokens` ganhou o caminho de leitura pelo `.fig`. O MCP continua necessário para capturas de tela (`revisor-fidelidade`).

## ADR-018: Decisões da Fase 2

- **Data:** 2026-11-13
- **Contexto:** a Fase 2 deixou 12 decisões abertas em `.memory/figma_specs.md`. O responsável pediu que fossem tomadas as melhores decisões para a reportagem, e liberou a leitura do Figma pela cópia de trabalho (fileKey `deTyWOTv6xMUkI0jWhaJPP`). As recomendações registradas foram aplicadas, ajustadas pelo que o MCP mostrou. Reversíveis: cada item pode ser trocado por novo ADR se o Design discordar.
- **Decisão:**
  1. **Tipografia.** As telas são a verdade visual. Não há escala tipográfica congelada, porque o Figma varia por contexto entre Desktop e Tablet e nenhum texto das telas usa os 17 estilos. A escala nasce junto de cada componente, lida do frame pelo MCP nos três tamanhos, nomeada pela função, reaproveitada só quando o valor é idêntico em todos os usos. As cinco famílias foram instaladas e viraram token. Procedimento em `DESIGN_SYSTEM.md`.
  2. **Breakpoints e grid.** Mobile primeiro: base de 360, `md` = 768, `lg` = 1024 (coincidem com os do Tailwind); `sm`, `xl` e `2xl` removidos. Acima de 1024 o conteúdo fica centralizado na largura do Desktop (1024, conteúdo de 920, margem de 52). O grid de 1440 do texto de "Fundamentos" não foi adotado, porque não há tela nessa largura.
  3. **Espaço e raio.** Espaço: os 10 tokens `espaco-N` mais a base de 4px do Tailwind, para os valores fora da escala saírem como múltiplos (`p-2.5`), sem valor arbitrário; os valores fora da escala ficam listados para o Design. Raio: sete tokens, os documentados com o nome do Figma (`raio-1`, `raio-2`, `raio-3`, `raio-cheio`) e os observados com o nome pelo valor (`raio-12`, `raio-16`, `raio-20`). Borda de 1,5px vira utilitário próprio quando o primeiro componente precisar.
  4. **Troca de tema.** `data-tema="a1"` a `"c"` numa seção redefine `--cor-*`, e `@theme inline` liga essas variáveis aos utilitários `bg-fundo`, `text-texto`, `text-texto-suave`, `bg-superficie`, `bg-destaque`, `text-sobre-destaque` e `border-borda`. O A1 é o padrão (`:root`). O A2 não define `cor/borda`, então `border-borda` não vale em seção A2. A correspondência entre capítulos e temas fica com a implementação das seções.
  5. **Tema padrão do Tailwind.** `--color-*: initial` e `--breakpoint-*: initial`: só existem as cores e os breakpoints do Figma. Espaço, raio e tipografia padrão ficam.
  6. **Hover dos botões.** Camada sobreposta com a cor de hover, animando só `opacity`. A curva de `OUT_CUBIC` e as quatro cores de hover (literais no Figma) viram token quando o componente Botão for feito.
  7. **Estados e componentes ausentes.** Foco visível em todo elemento interativo, com contorno na cor de destaque do tema (requisito de acessibilidade, sem desenho no Figma). Demais estados: só o que está desenhado. Selo de estatuto para `imprensa`: sem selo até o Design desenhar, e dado com estatuto `imprensa` não entra em tela antes de o selo existir (regra editorial 6). "Pendência de apuração" é um componente público (dado "a apurar"), distinto do `pendente()` de desenvolvimento, que continua bloqueando a produção. O Guia de Leitura do Mobile existe, em frames separados.
  8. **Contraste do A1.** `texto-suave` sobre `superficie` (3,87:1) só em texto grande (a partir de 24px, ou 18,66px em negrito). Nenhuma cor foi alterada.
  9. **Imagens e logo.** Nenhuma foto do protótipo entra sem crédito e licença (regra editorial 7). O logo é arte do próprio projeto e entra junto do Hero e da Navbar, na Fase 3.
  10. **Fontes.** `@fontsource` (opção permitida pelo BASE.MD): IBM Plex Mono 300 a 700, Public Sans 400 a 700, Work Sans 500 a 700, Newsreader 400 a 600 e DM Serif Display 400, só o subconjunto latino, em `src/styles/fonts.css`. Licença OFL-1.1 nas cinco. Fora do carregamento: Space Grotesk (2 textos de componentes), Pacifico (base de um texto de estilo misto), Inter e Inria Serif (só em frames de exploração). Como as fontes passam a vir do bundle com hash, a pasta `public/fonts/` (só com `.gitkeep`) foi removida da árvore.
  11. **Acesso do MCP.** Resolvido pela cópia de trabalho.
  12. **Cores fora das variáveis.** As 6 cores literais das telas (`#f8f8f8`, `#474a4e`, `#6e695f`, `#6f3713`, `#f9f0e2`, `#000000`) ganham token quando o componente que as usa for implementado, com nome pelo papel, e são registradas em `DESIGN_SYSTEM.md`.
- **Alternativas descartadas:** esperar o Design corrigir o Figma antes de seguir (travaria a Fase 3; as correções continuam bem-vindas e entram por novo ADR); congelar uma escala tipográfica agora (codificaria desvios do desenho); usar o grid de 1440 (sem tela desenhada); Google Fonts por CDN (terceiro no caminho crítico); zerar também espaço e tipografia padrão do Tailwind (o espaço fora da escala exige a base de 4px).
- **Consequência:** `tokens.css` ganhou famílias, raios, breakpoints, utilitários semânticos de cor e seletores de tema; `fonts.css` carrega 16 pesos. Verificado com uma página de teste (removida): os seis temas trocam, as famílias carregam, `bg-red-500` não gera CSS e só `md` e `lg` geram media query. Fica para o Design confirmar a lista de exceções de tipografia e espaço de `DESIGN_SYSTEM.md`. Pendências editoriais do conteúdo de layout em `figma_specs.md`.

## ADR-019: Página inicial completa, conteúdo provisório do protótipo e fases 3 e 4

- **Data:** 2026-11-13
- **Contexto:** o responsável pediu a página inicial inteira como no Figma (Navbar, Hero, 1ª Matéria, Quebra e Guia de Leitura, em Desktop, Tablet e Mobile), com o texto do protótipo, componentes base e a tela pronta. O CLAUDE.md trata o texto do Figma só como referência de layout, e a build de produção falhava com qualquer `pendente()`. O MCP do Figma atingiu o limite de chamadas do plano gratuito no meio da leitura; as medidas de Tablet e Mobile do Guia saíram do `.fig` exportado.
- **Decisão:**
  1. **Texto do protótipo vira conteúdo provisório** (escolha do responsável). Fica em `src/content/pagina-inicial.ts`. Números, datas, afirmações de causa ou obrigação e a frase do Hero entram com `provisorio(conteudo, motivo)` e não têm destaque na tela (o responsável retirou o realce amarelo em 2026-11-13: a base é provisória por inteiro). Fotos, ícones e logos de órgãos não entram: viram `pendente(...)` e são desenhados como bloco tarjado (`EspacoReservado`); a foto de fundo do Hero some até haver crédito e licença. O texto explicativo do protótipo que não leva a marca também é provisório e está listado em `docs/fontes.md`. Os componentes "Pendência de apuração" do Figma ("Nada sai publicado com este componente") são `pendente(...)` renderizados no estilo do Figma (`PendenciaApuracao`).
  2. **`BLOQUEIA_PRODUCAO` em `scripts/check-conteudo.mjs`**, hoje `false`: pendência e texto provisório só avisam em qualquer ambiente, para a Vercel publicar a página. O `fechamento` liga a chave e exige zero ocorrências. O script passou a contar `provisorio(` também.
  3. **Tipos novos** em `src/types/content.ts` (`Provisorio`, `TextoRico`, `Trecho`, `Texto`) e `src/types/pagina-inicial.ts`; ajudantes em `src/content/texto.ts`. Um componente, `Texto`, renderiza qualquer texto (negrito, sublinhado, provisório).
  4. **Tokens novos** com os componentes (listados em `DESIGN_SYSTEM.md`): seis cores por papel, quatro cores de hover do botão, escala de tamanhos `text-N`, entrelinha, espaçamento entre letras, desfoques, sombras e curva. Utilitários `borda-1-5` e `rolagem-oculta` em `global.css`. Os arquivos com nome do frame ficam em `src/components/sections/`; os capítulos do Guia são `Guia*.tsx`, um por bloco do protótipo (os frames deles não têm nome no Figma).
  5. **Navbar:** posicionada sobre o Hero como no Figma, sem fixar ao rolar (o Figma não define). Os seis itens apontam para `#id`; só `o-recife` e `guia-de-leitura` existem, os demais ganham o id quando as seções forem feitas. "Selecionado" troca ao clicar, como no protótipo. O botão do Hero aponta para `#mapa-dos-dados`.
  6. **Foco visível** com `outline-current` na Navbar e no botão do Hero: a cor de destaque do A1 não passa em contraste sobre o fundo escuro (ADR-018 item 7 pedia a cor de destaque do tema).
  7. **Mobile do Guia:** os frames `35:1376` e `35:1143` só têm os capítulos 1 a 3 adaptados; os 4 a 6 estão com medidas de Desktop e posições fora da tela. Esses capítulos seguem o Tablet em coluna única. O capítulo 1 não tem imagem nem ícones no Mobile.
  8. **Divergências do Figma mantidas** (copiadas como estão, a confirmar com Design e Jornalismo): subtítulo do capítulo 6 repetido do capítulo 4, marcador "2" no lugar de "3" no Mobile, "se relacionam", "tramite", títulos de cartões com `lineHeight` 0,69 (usei `leading-none`) e "tombado?" em SemiBold (sai em Bold).
  9. **Reconciliações:** o job "Conteúdo" do CI virou aviso enquanto `BLOQUEIA_PRODUCAO` for `false` (sem isso nenhuma PR passaria com a página provisória). Esta decisão ajusta o ADR-018 item 7: a "Pendência de apuração" é renderizada a partir de `pendente(...)` (o Figma diz "nada sai publicado com este componente"), então trava a produção quando a chave for ligada. A escala tipográfica saiu por valor (`text-22`), não por função, como o ADR-018 previa; os tamanhos por breakpoint ficam no componente. O logo entra como máscara CSS (`logo.webp`, 1286 px) fora do pipeline `?responsiva`, que serve a `<img>`; a autoria dele está em `docs/fontes.md`. O botão tem os temas A a F do Figma, e só o F é usado hoje.
- **Alternativas descartadas:** só estrutura com tudo `pendente` (a produção continuaria falhando e a tela ficaria irreconhecível); texto como final, sem marcação (publicaria números sem fonte e a frase do Hero, contra as regras editoriais 1 e 2); pasta nova para os capítulos (árvore congelada).
- **Consequência:** a página existe nos três tamanhos e vai ao ar. Enquanto `BLOQUEIA_PRODUCAO` for `false`, o site publicado contém texto marcado como provisório; o fechamento da Fase 5 precisa zerar isso. `docs/fontes.md` lista o que está provisório.

## ADR-020: Projeto simples, sem novas travas, e limpeza da página inicial

- **Data:** 2026-11-13
- **Contexto:** a revisão adversarial da página inicial sugeriu gancho de pré-commit, `format:check` dentro do `verificar`, checagem de release e um aviso de provisório no texto. O responsável pediu que regras e lint fiquem leves: o projeto é simples e o deploy tem de ser rápido e sem bloqueios.
- **Decisão:** não adicionar nenhuma trava nova. Entram só correções sem atrito: metadados em `index.html` (descrição, `theme-color`, Open Graph; sem favicon, que depende do Design); rota `*` que redireciona ao início, já que o Figma não desenha página 404; remoção do componente `BlocoPendente`, que a página não usa (o ADR-005 o descrevia; `EspacoReservado` e `PendenciaApuracao` o substituem).
- **Alternativas descartadas:** husky ou `core.hooksPath` (dependência ou pasta nova e atrito no commit); `format:check` no `verificar`; script `check:release`; aviso de provisório na página (o responsável deixa o texto deixar isso claro).
- **Consequência:** o único bloqueio automático que sobra é o dos jobs Build e Conteúdo do CI, que hoje só falham em erro de código.

## ADR-021: Técnica do mapa e fonte do capítulo Mapa (só na branch `prototipo/mapa-mock`)

- **Data:** 2026-11-16
- **Contexto:** protótipo funcional do "Mapa dos Dados" com dados fictícios, numa branch que nunca vai para a `main`. Sem frame de mapa no Figma; existem os componentes Marcador de prédio (`2:1084`), Filtro (`2:1068`) e Aba de prédio (`2:1075`), os tokens `--dado-*`, o tema B e a tipografia `B · Mapa/*` em Space Grotesk, que estava fora do carregamento (ADR-018, item 10).
- **Decisão (responsável):**
  1. **SVG estático pré-processado.** `scripts/gerar-mapa-prototipo.mjs` projeta a base de bairros da Prefeitura com `d3-geo` (devDependency, só no script) e grava os `path` e as posições dos pontos em JSON. No navegador, nenhuma biblioteca de mapa; enquadramentos animados só por `transform`.
  2. **Space Grotesk via `@fontsource/space-grotesk`** (OFL-1.1), pesos 400 e 700, subconjunto latino.
- **Alternativas descartadas:** `d3-geo` + `d3-scale` no navegador (bundle e cálculo a mais para 6 pontos); MapLibre (≈230 KB gzip, WebGL, servidor de tiles externo, gesto concorrendo com o scroll); substituir Space Grotesk por família já instalada (infiel ao Figma).
- **Consequência:** pasta `src/prototipo/` e rota `/prototipo/mapa` autorizadas pelo responsável só nesta branch. Se o mapa for para a `main`, este ADR precisa ser reaberto lá (pasta, rota, dependências e local do JSON gerado).
- **Adendo (2026-11-16, adequação ao Figma, decidido por delegação do responsável):** água da base "Recursos Hídricos" da Prefeitura (≥ 2 ha); Marcador, Filtro e Aba medidos nos PNGs exportados; painel de abas e ficha em `data-tema="c"` (a Aba do Figma usa as cores do Dossiê e some sobre o tema B); estilos `B · Mapa/*` fixos em vez da escala responsiva; troca de estado do Marcador instantânea (como o Menu); foco `outline-destaque` (ADR-018, item 7); Motion via `LazyMotion` + `m`; paths com comandos relativos. Escolhas sem Figma, para o Design: layout em duas colunas no `lg`, legenda de cores, opção "Todos" exclusiva, filtro Recife/Centro com o componente Filtro, ficha (layout, Space Grotesk dentro do painel C), aviso em Plex Mono 12, Navbar `terra-900/60` sobre o tema B, marcadores sobrepostos no enquadramento Recife.
- **Adendo (2026-11-16, cores, pedido do responsável):** a página do mapa deixa o tema B (fundo `noite/900`) e segue o padrão claro da página inicial: `data-tema="c"` sobre `bg-pagina`. Bairros em `superficie` (branco) com divisa `borda` (`tinta/300`) e água em `papel/200`, porque `dado/agua` (`rio/700`) é azul-escuro. Filtro e Aba passam a ter a mesma lógica (ativo escuro `tinta/900`, inativo claro). O topo fica como estava: faixa do aviso em `laranja/400` e Navbar escura (a Navbar ganhou `posicao="fluxo"` e fica sobre uma faixa `noite/900`, para o translúcido dela ter o mesmo tom de sobre o Hero). Contradiz o Fundamentos ("B · Mapa (noite)"); levar ao Design.
- **Adendo (2026-11-16, botões, pedido do responsável):** Filtro ativo e Aba ativa trocam `tinta/900` (azul-escuro) por `terra/900`, o marrom da Navbar e da página inicial.
- **Adendo (2026-11-23, mapa interativo, pedido do responsável: "mapa maior e interativo, com visualização de dados, sem precisar de dados reais"):**
  1. **Ainda SVG pré-processado, sem biblioteca nova.** Zoom e arrasto próprios (`src/hooks/useVistaMapa.ts`), só por `transform`. A roda sozinha rola a página (sem scroll-jacking); aproxima com Ctrl/⌘ + roda (inclui a pinça do trackpad), botões +/−/início, dois dedos no toque. Com o mapa inteiro, um dedo rola a página; aproximado, um dedo move o mapa. O script passou a gravar `centro` (centroide do maior anel) e `caixa` de cada bairro; as formas não mudaram.
  2. **Indicadores fictícios por bairro** (`src/prototipo/mapa-indicadores-mock.ts`, sorteio com semente fixa, puxado para o Centro), 2012–2026 de dois em dois anos: imóveis sem uso por mil, imóveis sem uso e imóveis protegidos.
  3. **Unidade de agregação: bairro (94, Prefeitura 2023). Codificação pelo tipo de dado (Monmonier):** taxa vira coroplético; contagem vira círculo de área proporcional (raio ∝ √valor), com a legenda medida na escala do mapa na tela.
  4. **Classificação: quartis (4 classes) calculados sobre todos os anos e bairros do indicador**, fixos durante a animação, para a mesma cor significar o mesmo valor em qualquer ano. A legenda mostra as faixas e quantos bairros caem em cada uma no ano escolhido. Quartis escondem diferenças dentro da classe mais alta: avaliar quebras naturais quando houver dados reais.
  5. **Rampa sequencial** `cobre/300 → ferrugem/700 → ferrugem/600 → terra/900`, já tokens do projeto, conferida com o validador da skill dataviz (claridade monótona, degraus ≥ 0,06, matiz ≤ 40°, claro com 2:1 sobre o branco). Círculos em `dado/abandonado`. Contorno de seleção com halo branco, porque o traço escuro some na classe mais escura.
  6. **Gráfico da série** do bairro com eixo de zero ao máximo do indicador na cidade (não do bairro) e a mediana dos bairros como referência; ranking dos 10 maiores no ano; tabela com os 94 bairros e todos os anos como alternativa em texto.
  - **Sem Figma, para o Design:** layout (mapa em 2/3 e painel em 1/3 no `lg`, até `max-w-7xl`, mais largo que o `Container`), controles de indicador, ano (`input range` com play) e camada de prédios acima do mapa, botões de zoom, dica flutuante, halo da seleção, painel do bairro, ranking, legenda dos quartis e dos círculos. As abas de prédio saíram desta página: o marcador abre a ficha no painel.
- **Adendo (2026-11-23, tela cheia, pedido do responsável: "cubra a tela toda, popando os dados quando clicados"):** o mapa ocupa a viewport inteira (`h-dvh`) e a vista passou a trabalhar em pixels da tela (escala-base encaixa o quadro do mapa no menor lado). Controles (indicador, ano, prédios), legenda e ranking dos 5 maiores viram painéis flutuantes; zoom no canto inferior direito. Clicar num bairro ou prédio abre um cartão com mola (Motion, `scale` + `opacity`) ao lado do ponto, que acompanha o mapa no arrasto; abaixo de 768 px vira gaveta na base da tela. Fecha no X, no Esc ou clicando fora de um bairro. Clique no mapa não aproxima; clique no ranking ou na tabela enquadra o bairro (até 6×). A faixa "DADOS FICTÍCIOS" do topo deixou de ser fixa, porque cobria os painéis; o aviso continua no painel de controles, nos cartões e nas tabelas. Texto de introdução, dica de gestos e regra de codificação foram para baixo do mapa, junto das tabelas. Sem Figma: tudo isso vai para a lista do Design.
- **Adendo (2026-12-01, rota final e identidade das telas novas, pedido do responsável, branch `feat/mapa`):**
  1. **Rota final `/mapa`** (`src/pages/Mapa.tsx`, com `lazy` dentro do `Raiz`, como as histórias); `/prototipo/mapa` redireciona para ela, porque já foi publicado e aparece nas docs. O botão "Destroço em Dados" do capítulo 3 leva ao mapa, como o Design pede no comentário "Levar para o mapa"; o destino fica no conteúdo (`porTrasDasRuinas.rotaBotao`). Isso resolve o ponto que o adendo dos comentários do ADR-023 deixou aberto. `src/prototipo/` fica só com os dados fictícios (base, prédios e indicadores); os rótulos de interface foram para `src/content/mapa.ts`.
  2. **Aviso de dados fictícios mantido** e redesenhado (`AvisoDadosFicticios`): selo `laranja/400` com texto `noite/900` em IBM Plex Mono, as cores do botão "Destroço em Dados" (contraste 8,7:1; o texto `pagina` sobre `rio/700` tem 11,1:1 e a trilha `laranja/400`, 5,7:1), visível sem interação sob o título, no painel de controles sobre o mapa, nos cartões que abrem no mapa e no topo das duas listas. O texto de introdução ("Protótipo de interação... inventados para teste") passou para o topo da página.
  3. **Identidade sem frame no Figma** (escolhas para o Design): fundo `rio/700` do capítulo 3, de onde o leitor vem; cabeçalho das histórias (`CabecalhoHistoria`) com a seta para `/#o-que-esta-por-tras-das-ruinas`, a trilha "Vestígios / 03 O que está por trás das ruínas / Mapa dos Dados" e o título "Mapa dos Dados", sem subtítulo (o subtítulo virou opcional no componente; as histórias não mudam); margens de 22, 48 e 52 px e `max-w-5xl` nos blocos de texto; o mapa continua de borda a borda em `h-dvh`. As superfícies de dado continuam claras (tema C: mapa, painéis, cartões, lista dos bairros e fichas dos prédios), porque a rampa do coroplético e as cores de situação foram validadas sobre o branco; nenhuma cor de dado mudou. Tipografia: Newsreader SemiBold nos títulos e nos nomes (bairro, prédio, indicador da legenda), Public Sans no texto, IBM Plex Mono nos rótulos, no ano e nos números de destaque (em `ferrugem/600`, como a `Estatistica` da página inicial). Painéis, cartões e botões de zoom com `rounded-raio-2` e `shadow-elevado`; botões "Ver no mapa" e "Mostrar todos os bairros" com os temas B e E do componente Botões. Filtro e Marcador seguem o Figma (o Filtro continua em Space Grotesk). A `Navbar` antiga saiu (só o mapa a usava), com `navegacao`, `rotuloNavegacao` e o tipo `ItemNavegacao`.
  4. **Listas no lugar das tabelas**, como alternativa em texto e sem rolagem lateral em nenhum tamanho. Bairros (`ListaBairros`): `<ol>` na ordem do ano escolhido, com o valor desse ano e a série inteira num `<dl>` de 4 colunas no Mobile e 8 a partir do Tablet; cada ano tem uma barra que parte do zero, na escala do maior valor do indicador em todos os anos e bairros (o mesmo critério do gráfico do cartão), na cor da classe da legenda. Aparecem os 10 primeiros e um botão abre os 94, porque a lista aberta passa de dez mil pixels no Mobile. Prédios (`CartaoPredio`): fichas em 1, 2 ou 3 colunas, com nome, situação num selo (a caixa do Selo de estatuto da fonte com o ponto do Marcador, `SeloSituacao`, também usado na ficha do mapa), os campos da tabela e o ano dos dados. O nome do bairro e "Ver no mapa" selecionam e rolam até o mapa (sem animação com movimento reduzido), senão o cartão abriria fora da tela. `TabelaPredios` foi apagado.
  5. **Linha do tempo fluida** (`LinhaDoTempo`): na reprodução, `requestAnimationFrame` leva o cursor por posição fracionária (`step="any"`), 900 ms por ano; o ano mostrado, o `aria-valuetext` e o mapa trocam quando o cursor chega ao ano seguinte. Parado, `step=1`: arrasto e teclado andam de ano em ano. Com `prefers-reduced-motion`, o cursor pula de ano em ano também tocando. Pausar devolve o cursor ao ano mostrado; tocar no último ano recomeça de 2012. Sem biblioteca nova e sem animação de CSS.
  - Ficaram sem uso os tokens `leading-mapa-ficha`, `leading-mapa-titulo` e `blur-navbar`; `ui/AbaPredio.tsx` continua sem uso.

## ADR-022: Textos oficiais do Jornalismo substituem o preenchimento do protótipo

- **Data:** 2026-11-27
- **Contexto:** o Jornalismo entregou os textos oficiais (1ª matéria, poema, conceitos do Guia, Valdemar de Oliveira, Casarão da Várzea, Igreja São José do Ribamar, "Quem pode agir" e "O futuro"). A página inicial ainda tinha o texto de preenchimento em inglês na 1ª Matéria e `provisorio(...)` em quase todo o Guia.
- **Decisão:**
  1. `PrimeiraMateria` virou `Materia` (`src/components/sections/Materia.tsx`), com o mesmo layout, e recebe `ConteudoMateria`: blocos com subtítulo opcional e vários parágrafos, citação opcional. As cinco matérias novas reutilizam o layout da 1ª Matéria, sem componente nem pasta novos; o Figma não desenha esses capítulos, então a escolha precisa de confirmação do Design.
  2. Textos novos em `src/content/materias.ts` (Valdemar, Casarão, Ribamar, Quem pode agir, O futuro). Os ids `o-problema`, `os-responsaveis` e `o-futuro` agora existem e a Navbar chega neles; `mapa-dos-dados` continua sem seção na página inicial.
  3. Quebra e Guia perderam o `provisorio(...)` dos trechos confirmados pelo PDF oficial. Ficaram marcados só os valores monetários sem ano e fonte (R$ 346 milhões e R$ 971 mil) e a frase do Hero.
  4. **Edição editorial feita no texto original**, listada para o Jornalismo conferir: contradição de datas da Igreja (fundada em 1653 e concluída em 1735 contra pedra fundamental em 1752) resolvida pela versão documentada; trecho de aviso de IA ("preciso de uma fonte...") removido; "Rodrigo Pacheco" virou "Ricardo Pacheco"; horários de missa e frases sem fonte sobre o cotidiano da igreja, "freiras" e "pregos e martelos" na fachada saíram; nome da neta de Valdemar de Oliveira trocado por "uma representante da família fundadora" (regra editorial 3, faltam os três registros); renomeação do teatro em 1982 removida (o texto também diz que foi após a morte do fundador, em 1977); citação duplicada de Marcos Portela removida; "antro de integração" virou "espaço de integração"; ortografia ("plateia", "Pica-Pau", "meia-noite").
  5. Fontes citadas pelo Jornalismo registradas em `docs/fontes.md` (URL e data de acesso a completar).
- **Alternativas descartadas:** deixar as matérias fora do site até o Figma desenhar os capítulos (a Navbar continuaria apontando para ids inexistentes); manter `provisorio` em tudo (esconde o que já foi confirmado).
- **Consequência:** a página inicial passa a ter o texto real de ponta a ponta. A rota `/prototipo/mapa` não foi alterada e segue com dados fictícios.

## ADR-023: Redesenho do Figma pela cópia local, agente implementador e rotas das histórias

- **Data:** 2026-12-01
- **Contexto:** o Design redesenhou a página principal (capítulos 1 a 6 e rodapé) e criou páginas próprias para Teatro Valdemar de Oliveira (com quatro subpáginas), Casarão da Várzea e Igreja São José do Ribamar. O responsável exportou o `.fig` atualizado e as PNGs dos frames para `figma/` e pediu um agente que implemente, confira no Chrome em mobile e desktop e siga para a próxima parte. O plano Starter do MCP do Figma tem cota de cerca de 20 leituras por mês, pouco para dezenas de frames em três tamanhos.
- **Decisão:**
  1. **Leitura do Figma sem MCP:** `scripts/fig-extrair.mjs` decodifica o `.fig` (zip com o canvas em formato kiwi) com um leitor próprio, sem dependência nova, para `figma/extraido/` (fora do Git). `scripts/fig-no.mjs` imprime medidas, auto-layout, cores, efeitos e textos de qualquer nó; `scripts/fig-svg.mjs` converte vetores (ícones e ilustrações em traço) em SVG. O MCP fica para conferências pontuais. O original do Design (`haaMnXS0jhXZjXyBKugccp`) também é legível pelo MCP desde 2026-12-01; a cópia `deTyWOTv6xMUkI0jWhaJPP` está desatualizada.
  2. **Conferência visual:** `scripts/comparar-tela.mjs` abre o Chrome headless pelo protocolo DevTools (largura exata, inclusive 360, página inteira, movimento reduzido opcional) e monta o painel Figma | site | diferença, com diferença de altura, rolagem horizontal e erros de console. Usa `sharp`, que já vem com o `vite-imagetools`.
  3. **Agente `implementador-figma`** (`.claude/agents/`), que trabalha a fila de `.memory/fila-redesenho.md` uma unidade por vez: lê o frame, extrai assets, implementa, compara em 360, 768 e 1024 e com movimento reduzido, roda `verificar`, faz commit local e segue. Não faz push, PR ou merge. Pelo ADR-020 (sem bloqueios), o que o Figma não define recebe a opção mais conservadora e vai para a lista de notas da fila, em vez de parar o trabalho; proibição editorial continua parando.
  4. **Rotas das histórias:** `/historias/teatro-valdemar-de-oliveira` (subpáginas `/por-tras-das-cortinas`, `/o-primeiro-incendio`, `/do-apogeu-a-ruina`, `/o-futuro-do-valdemar`), `/historias/casarao-da-varzea` e `/historias/igreja-sao-jose-do-ribamar`. O Figma não define URLs; os slugs seguem os `alvo` já usados em `materias.ts` e os títulos das subpáginas. Isso substitui a premissa do ADR-022 de que as histórias ficam empilhadas na página inicial.
  5. **Assets do Figma:** imagens raster convertidas para WebP em `src/assets/images/` (texturas em `src/assets/textures/`); SVGs no mesmo lugar. Ilustrações e logos entram com crédito e licença `provisorio(...)` até o Design confirmar autoria e licença; fotos ausentes no Figma (quadriculado) e o MoodBoard não entram.
- **Alternativas descartadas:** `kiwi-schema` como dependência (o leitor próprio tem cerca de 100 linhas e evita Stop & Ask de dependência); plano Education do Figma (depende de verificação de cada estudante e não resolve o trabalho offline); colar o código gerado pelo MCP (medidas fixas e fora dos tokens).
- **Consequência:** qualquer integrante com o `.fig` em `figma/` roda o mesmo fluxo. A página principal antiga é substituída seção por seção; a limpeza dos componentes sem uso fica para a última unidade da fila.
- **Adendo (2026-12-01, pedido do responsável):** nada provisório. Texto, imagens, ilustrações e logos do Figma são finais, com autoria e licença confirmadas pelo responsável. O texto do Figma é transcrito literalmente e vence os textos registrados antes (ADR-022) onde divergirem; as matérias das histórias continuam em `src/content/` para as páginas próprias. No tipo `Imagem`: `credito` "Equipe Vestígios", `licenca` "Própria, uso autorizado pela equipe", `acervo` "Vestígios" (ou o nome da instituição, nos logos institucionais). Isso substitui o item 5 acima no que diz respeito a `provisorio(...)`.

## ADR-024: Newsreader pela versão variável

- **Data:** 2026-12-01
- **Contexto:** os títulos em Newsreader saíam cerca de 13% mais largos que no Figma, com quebras de linha diferentes. O Figma usa a fonte variável com o eixo de tamanho óptico (`opsz`) automático; o `@fontsource/newsreader` estático não tem esse eixo.
- **Decisão (autorizada pelo responsável):** trocar `@fontsource/newsreader` por `@fontsource-variable/newsreader` (`opsz.css`, família "Newsreader Variable"). O navegador aplica o tamanho óptico sozinho (`font-optical-sizing: auto`). Conferido no Hero: título igual ao Figma em 1024 e 360.
- **Alternativas descartadas:** manter a estática (títulos mais largos que o protótipo); ajustar `letter-spacing` à mão (não reproduz o desenho das letras em cada tamanho).
- **Consequência:** um arquivo woff2 variável por subconjunto no lugar de três pesos estáticos; só o subconjunto latino é baixado.
- **Adendo (2026-12-01, ícones do Guia, autorizado pelo responsável):** os ícones dos itens "O que muda quando um imóvel é tombado?" e dos dois sentidos de deterioração, vazios nos frames, usam os ícones desenhados na página "🎨 Ilustrações" (segunda versão: `251:256`, `251:292`, `251:309`, `251:262`, `251:298`, `251:270`, `251:281`), exportados com `fig-svg.mjs` para `src/assets/images/icone-*.svg`. O componente `Icone` os aplica como máscara, herdando a cor do texto (`tinta-600` nos itens do tombamento; `pagina` nos cartões de deterioração).
- **Adendo (2026-12-01, Igreja do Ribamar, decidido pelo responsável):** a frase "…preciso de uma fonte que a documente antes de afirmá-la." fica, como está no Figma. "Rodrigo Pacheco" passa a "Ricardo Pacheco", como no resto da página e em `docs/fontes.md`. Os trechos do Casarão colados na página do Ribamar ficam de fora, e no Mobile cada título usa o texto que o Desktop e o Tablet põem sob ele. Pelo mesmo critério, na abertura do Teatro saíram a legenda da Rua da Guia copiada do Guia e o cartão que atribuía a Lorena Barlavento a fala de Marcos Alves.
- **Adendo (2026-12-01, comentários do Design no Figma, pedido do responsável):** os 74 comentários do arquivo original foram conferidos com o site (`docs/comentarios-figma.md`) e entraram os ajustes que eles pedem:
  1. Ícones do Guia: "Não é desapropriação!" usa o ícone Propriedade (comentário "Sem desapropriação") e "A propriedade continua a mesma" usa o Dono; antes estavam trocados.
  2. O quadrado no canto do Hero é uma seta ("Icone: Seta") que leva ao capítulo 4 ("Levar para matéria 4"). O Figma não desenha a seta; entrou `ArrowDownIcon` do Phosphor, traço leve, na cor do texto do Hero.
  3. Menu: no Mobile, sanduíche até o leitor passar o banner e "Menu Guia" (círculo laranja com "N/6", componente `199:306`) a partir do capítulo 1; no Tablet e no Desktop, o "Menu Guia" flutua quando o índice lateral sai da tela. Os dois abrem a gaveta do índice. O capítulo atual vem da rolagem (`useProgressoLeitura`, com `useScroll` do Motion): é o último cujo topo passou de 40% da altura da tela.
  4. Índice com os estados do componente "Sess" (`245:2482`): seções passadas com ponto e linha laranja e texto Light, a atual com ponto maior e texto Bold, as futuras em cinza.
  5. Acordeão do Guia: só o primeiro capítulo começa aberto, e todos abrem e fecham nos três tamanhos.
  6. A faixa sob a foto de abertura do Teatro volta como o lugar do crédito da imagem (comentário "Creditos da imagem"), com o texto de espera "Lorem ipsum set", como as outras faixas de crédito do Teatro.
  7. As descrições dos espaços vazios dizem se ali vai foto ou ilustração e o que o Design pediu; os três "logos" do bloco "Quem protege" passam a ser as silhuetas do Brasil, de Pernambuco e do Recife.
  - O botão "Destroço em Dados" leva a `/mapa`, como o Design pede ("Levar para o mapa"), com o aviso de dados fictícios visível (ADR-021, adendo da rota final).
- **Adendo (2026-12-01, hover e fim do índice, pedido do responsável):**
  - **Botões:** o hover segue o "Estado=Hover" do componente Botões do Figma em todos os temas. O rótulo fica em SemiBold e sublinhado; nos temas com contorno (A, F), a borda vai a 2 px; nos cheios (B a E), o fundo escurece com a transição de opacidade que já existia. Botão sem ação (como "Enviar contribuição por email") não reage, para não parecer clicável.
  - **Demais clicáveis:** o Figma não desenha hover para eles. Valem as mesmas regras da linguagem dos botões, animando só `transform` (300 ms, `ease-out-cubic`):
    - textos clicáveis (itens do índice, filtros do mapa, nomes de bairro) sublinham;
    - as setas andam 4 px no sentido em que apontam (a do Hero desce, a de voltar recua);
    - os botões de ícone (sanduíche, Menu Guia, acordeão, fechar, play, zoom, marcadores) crescem de 5% a 10%.
  - **Movimento reduzido:** a regra de `global.css` zera a duração, então o estado muda sem animação.
  - **Fim do índice:** a linha do último item ("06 O futuro que queremos") termina num ponto de 6 px, na cor do estado do item, para marcar o fim da matéria.
- **Adendo (2026-12-01, transições de página e progresso de leitura, pedido do responsável):** adendo do ADR-023. O Figma não define movimento; o responsável aprovou os efeitos e as escolhas abaixo vão para a lista do Design. Só React Router v7, Motion e CSS, sem dependência nova; anima-se só `transform` e `opacity` (a View Transitions API anima os próprios pseudo-elementos).
  1. **Cartão vira história e capítulo 3 vira mapa (View Transitions API).** `<Link viewTransition>` do React Router chama `document.startViewTransition` depois de carregar a rota `lazy`, então a captura nova já tem a página, com a rolagem posta pelo `ScrollRestoration`. O nome (`view-transition-name`, inline) sai da rota, por `useTransicaoDaRota` (`src/hooks/`): `rota-historias-casarao-da-varzea`, `rota-historias-igreja-sao-jose-do-ribamar`, `rota-historias-teatro-valdemar-de-oliveira` e `rota-mapa`; as subpáginas do Teatro também ganham o seu, sem par. O nome só existe enquanto uma transição envolve a rota (`useViewTransitionState`), porque dois elementos com o mesmo nome cancelariam a transição. Pares: cartão do Cap. 4 (`CartaoHistoria`, também em "Conheça outras histórias") ↔ `<header>` do `CabecalhoHistoria` da história; `<section>` do Cap. 3 ↔ `<header>` do `CabecalhoHistoria` do mapa. O cartão só ganha nome na ida e nas voltas por POP; numa volta por PUSH (história aberta direto) a página principal abre no topo e o cabeçalho voaria até um cartão fora da tela.
  2. **Durações e curvas** (`global.css`): grupos e imagens em 450 ms com `--ease-out-cubic` (`cubic-bezier(0.215, 0.61, 0.355, 1)`, o token do protótipo); a imagem antiga some em 200 ms, para o cartão ampliado até a largura do cabeçalho não virar um borrão; as duas páginas (`root`) se cruzam em 300 ms. No mapa, "zoom saindo do capítulo": grupo e imagem nova em 600 ms, imagem antiga em 450 ms, as duas com `height: 100%` e `object-fit: contain`, para o capítulo 3 (725 px de altura no Mobile, 1094 px no Desktop) encolher inteiro dentro do topo do mapa em vez de vazar.
  3. **Volta e Teatro:** a seta do `CabecalhoHistoria` e os botões dos cartões de capítulo do Teatro (abertura e "próximo" das subpáginas, pela prop `transicaoDePagina` do `Botao`) também usam `viewTransition`; entre as páginas do Teatro só as páginas se cruzam, porque as fotos dos cartões e das faixas são diferentes.
  4. **Sem a API**, o React Router navega normalmente. **Com `prefers-reduced-motion`**, `animation: none` nos pseudo-elementos: a troca de página é instantânea (zero animações medidas).
  5. **Progresso no "Menu Guia":** `useProgressoLeitura` devolve também `fracao` (MotionValue, sem renderizar de novo a cada quadro): 0 quando o topo do capítulo passa da linha de leitura (40% da tela) e 1 quando o topo do capítulo seguinte passa dela (a Quebra conta no capítulo 1, como no "N/6"); no último, até o fim dele ou o fim da página. Trilho de 28 × 4 px em `laranja-400` sob o círculo, enchido em `terra-900` por `scaleX`.
  6. **Barra das histórias e do mapa** (`layout/BarraProgresso`): fixa no topo, 4 px, `laranja-400`, `z-50`, `aria-hidden`, `scaleX` = `scrollYProgress` do `useScroll`, origem à esquerda; nas três histórias, nas quatro subpáginas do Teatro e no mapa (fora do `LazyMotion` estrito). Segue a rolagem sem mola, por isso fica também com movimento reduzido.
  7. **Pulso no ano do abandono** (mapa): os dados não têm o ano; ele sai de `anoReferencia − anosSemUso`, e prédio com `anosSemUso` nulo (em uso) não pulsa. Como a linha do tempo anda de dois em dois anos, o marcador pulsa quando o ano mostrado avança e passa pelo do abandono (anterior < abandono ≤ novo), tocando ou arrastando; voltar no tempo não pulsa e um salto pulsa todos os alcançados. Nos dados fictícios: Teatro em 2020, Casarão (2015) em 2016, Edifício JK em 2022; Cine Art Palácio (1996, antes de 2012), Igreja do Ribamar e Cinema São Luiz nunca. Anel na cor da situação (`border-3`), `scale` de 1 a 3 e `opacity` de 1 a 0 em 800 ms, `ease-out-cubic`, com `m.span` do Motion. Com movimento reduzido, sem pulso. Dados e aviso de dados fictícios continuam como estavam.
  8. **A seta de voltar devolve o leitor ao ponto onde ele estava** (tarefa do responsável): os links que abrem história, subpágina ou mapa (`CartaoHistoria` e `Botao` com `rota`, que inclui os cartões de capítulo do Teatro e "Destroço em Dados") passam `state={{ origem: pathname }}`. Se a origem é o caminho do destino da seta (sem o hash), a seta faz `navigate(-1)`: POP, com a posição restaurada pelo `ScrollRestoration` e a transição repetida pelo React Router (o cartão volta ao seu lugar, o mapa volta a ser o capítulo 3). Sem origem (acesso direto, link externo, nova aba), o `Link` leva ao destino, no topo ou na âncora. O `href` real fica no elemento, e clique com modificador ou botão do meio não é interceptado. Medido no Chrome: página inicial → Casarão → seta volta a `scrollY` 4862 (360) e 4948 (1024), iguais aos de antes; abertura do Teatro → "Veja a linha do tempo" → seta, 4017 e 3256, iguais; subpágina aberta direto → seta, abertura do Teatro em `scrollY` 0.
