# CLAUDE.md: regras para agentes no projeto Vestígios

> **Fonte única de regras para qualquer agente de IA**. O `BASE.MD` é o prompt de origem do projeto e fica como registro histórico: quando ele e este arquivo divergem, vale este arquivo.
>
> Vale para Claude, Cursor, Copilot, Codex etc. `AGENTS.md` e `.cursorrules` apenas apontam para cá. Em caso de conflito entre este arquivo e qualquer outra instrução de agente, este arquivo vence. Mudança aqui exige ADR em `.memory/decisions.md`, e a skill ou o agente afetado muda na mesma PR (ADR-010, ADR-025). Os detalhes ficam em `DESIGN_SYSTEM.md` (tokens, componentes, interação, movimento), `ARCHITECTURE.md` (árvore e fluxo de dados), `CONTRIBUTING.md` (fluxo da equipe) e nas skills de `.claude/skills/`.

## Ritual obrigatório

1. **No início de toda tarefa:** leia `.memory/agent_state.md` e este arquivo inteiro.
2. **Antes de criar componente, hook, token, tipo, rota, movimento, pasta, dependência ou padrão:** passe pela seção "Antes de criar algo novo". Um "não existe" leva ao Stop & Ask.
3. **No fim de toda tarefa:** atualize `.memory/agent_state.md` (feito, em andamento, bloqueado por decisão agrupado por quem decide, próximo passo) e registre decisões em `.memory/decisions.md`.

## Skills e agentes do Claude Code

Em `.claude/` (ADR-010, ADR-025). Use a skill da etapa em vez de improvisar o fluxo:

| Skill                   | Quando usar                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| `extrair-design-tokens` | Ler o `.fig` e preencher `DESIGN_SYSTEM.md`, `tokens.css` e `figma_specs.md`.                       |
| `implementar-secao`     | Construir componente ou seção a partir de um frame do Figma, reaproveitando o catálogo.             |
| `nova-pagina`           | Página nova (história, subpágina ou ferramenta): rota, título da aba, conteúdo tipado, ida e volta. |
| `movimento`             | Antes de escrever qualquer animação, efeito de rolagem, transição de página ou hover animado.       |
| `dados-do-mapa`         | Mudança no `/mapa` (indicador, prédio, painel, ficha) e troca dos dados fictícios pelos reais.      |
| `verificar-no-chrome`   | Ao terminar qualquer mudança de tela: rotas, larguras, fonte maior, hover, teclado, movimento.      |
| `registrar-fonte`       | Entrada de fonte, dado, citação ou imagem vindos da equipe de Jornalismo.                           |
| `registrar-decisao`     | Stop & Ask: montar a `DECISÃO NECESSÁRIA` e, depois da resposta, gravar o ADR ou o adendo.          |
| `trabalho-em-paralelo`  | Dividir uma tarefa entre agentes (frentes no mesmo checkout ou worktrees) e juntar sem regressão.   |
| `entregar-tarefa`       | Fechar qualquer tarefa: Definição de pronto, `agent_state.md`, commit, PR e checks.                 |
| `fechamento`            | Fase 5: checklist final antes da publicação.                                                        |

Agentes de revisão (só leem e apontam; não editam): `revisor-editorial` (proibições editoriais e rastreabilidade), `revisor-tecnico` (stack, tokens, movimento, performance, comentários), `revisor-fidelidade` (tela implementada contra o frame do Figma) e `revisor-usabilidade` (teclado, foco, toque, leitor de tela, 320 px, fonte maior, hover e movimento reduzido). Para implementar: `implementador-figma`, que trabalha uma fila no formato de `.memory/fila-redesenho.md`, uma unidade por vez, com a branch e o ponto de parada dados por quem chama, e fecha cada unidade com a skill `verificar-no-chrome`.

## Contexto do produto

- **Vestígios** é uma reportagem multimídia e interativa (data storytelling) sobre a deterioração do Centro do Recife. **É jornalismo: cada número, nome e imagem publicado tem consequência.**
- Feito por 15 estudantes de Ciência da Computação, Design e Jornalismo na disciplina IF760, Tópicos Avançados em Mídia (Narrativas Inovadoras com Dados), UFPE, CIn/CAC, 2026.2. Créditos no `README.md`. Professores: Nivan Ferreira, Guilherme Ranoya e Rodrigo Cunha.
- Repositório: https://github.com/BrenoRev/Vestigios (branch de produção `main`).
- Deploy: integração Git já existente com a Vercel, projeto `brenorevs-projects/vestigios`, produção em https://vestigios-2jqhu9vgh-brenorevs-projects.vercel.app. **Não crie outro projeto, não troque de host e não altere configurações da Vercel.**
- **Fonte única de verdade visual: o protótipo no Figma.** https://www.figma.com/design/haaMnXS0jhXZjXyBKugccp/Vestigio-%E2%80%94-Deteriora%C3%A7%C3%A3o-do-Recife?node-id=2-2&t=UzVMO4knOonmD3pv-1. Layout, paleta, tipografia, espaçamentos, efeitos, animações, estrutura das seções e fluxo de navegação seguem o protótipo à risca. **O que não está no Figma não existe.**
- **Sem suíte de testes** (fora de escopo). A verificação é a Definição de pronto, abaixo.

## Comandos

| Comando                  | O que faz                                                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `npm run dev`            | Servidor de desenvolvimento (Vite). Para verificar: `npm run dev -- --port 5180 --strictPort`. |
| `npm run typecheck`      | `tsc --noEmit`.                                                                                |
| `npm run lint`           | `eslint .` (inclui as travas editoriais e de design system).                                   |
| `npm run verificar`      | `tsc --noEmit && eslint . && vite build`. Rode antes de dar qualquer tarefa por concluída.     |
| `npm run format`         | Prettier (com ordenação de classes Tailwind).                                                  |
| `npm run format:check`   | `prettier --check .`, o mesmo do job Build do CI. Fica fora do `verificar` (ADR-020).          |
| `npm run check:conteudo` | Varre `src/` atrás de `pendente(...)`, `provisorio(...)`, "em breve" e "lorem ipsum".          |
| `npm run build`          | Build de produção: `check:conteudo` + `tsc` + `vite build`. É o comando que a Vercel executa.  |
| `npm run preview`        | Serve o `dist/` localmente.                                                                    |

Ferramentas em `scripts/`, rodadas da raiz, fora do build, do CI e de hook (ADR-020). As de Chrome acham o navegador sozinhas ou por `CHROME_PATH`; o uso de cada uma está na skill `verificar-no-chrome`.

- `node scripts/varrer-rotas.mjs [--porta 5180] [--larguras 320,360,768,1024,1280] [--reduzido] [--fonte 20]`: abre as nove rotas do site (lista no topo do script, igual à de `src/routes/index.tsx`), rola cada página inteira e acusa rolagem horizontal, erro ou aviso de console, texto transparente e falta de `main#conteudo` único; mostra o título da aba e o primeiro foco.
- `node scripts/auditar-hover.mjs [--porta 5180] [--larguras 1024,360]`: passa o mouse em cada clicável visível e acusa clicável sem hover, que muda de tamanho, que transborda, coberto por outro elemento ou com cursor errado.
- `node scripts/comparar-tela.mjs --url http://localhost:5180/<rota> --largura 360 [--ref figma/prototipo/<png>] [--reduzido]`: painel Figma, site e diferença. Passe sempre `--url` (o padrão é a porta 5173).
- `fig-extrair.mjs`, `fig-no.mjs` e `fig-svg.mjs` leem o `.fig` local; `textura-*.mjs` recompõem as texturas que o `fig-svg` não reproduz; `gerar-mapa-base.mjs` gera a base do mapa e `gerar-dados-mapa.mjs` converte as saídas do pipeline de dados do grupo em `src/dados/mapa-dados.json`. Node: versão em `.nvmrc`; o `fig-extrair.mjs` pede 22.15 ou mais novo.

## Stack travada

Qualquer dependência fora desta lista exige Stop & Ask.

- **Runtime:** Vite + React + TypeScript (`strict`, `noUncheckedIndexedAccess`); Tailwind CSS **v4** via `@tailwindcss/vite`, com tokens no `@theme` de `src/styles/tokens.css`; React Router **v7** (imports de `react-router`), SPA, fallback em `vercel.json`; Motion (imports de `motion/react`); `@phosphor-icons/react` só para ícone que o Figma não desenha; `@fontsource/*` para as fontes (IBM Plex Mono, Public Sans, Work Sans e DM Serif Display, ADR-018; Space Grotesk, ADR-021; Newsreader pela versão variável `@fontsource-variable/newsreader`, ADR-024; pesos em `src/styles/fonts.css`); `@vercel/analytics` e `@vercel/speed-insights` (Vercel Web Analytics e Speed Insights, componentes `<Analytics />` e `<SpeedInsights />` em `App.tsx`, ADR-009); CSS nativo (`mix-blend-mode`, máscaras, filtros SVG pontuais) dentro do orçamento de performance.
- **Desenvolvimento:** ESLint (flat config) com `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`; Prettier com `prettier-plugin-tailwindcss`; `vite-imagetools` para gerar as variantes de imagem na build (ADR-016), que traz o `sharp` usado pelos scripts; `d3-geo` e `@types/d3-geo` só em `scripts/gerar-mapa-base.mjs` (ADR-021).
- **Mapa e gráfico:** SVG estático pré-processado (ADR-021). No navegador, `MapaInterativo` com `useVistaMapa` e `GraficoSerie`, sem biblioteca de mapa, gráfico ou gesto. Biblioteca nova para isso continua sendo Stop & Ask.
- **Nunca crie `tailwind.config.js`.** A v4 é configurada em CSS.
- **Não atualize o React Router para a v8** nem o TypeScript para 6.1+ ou 7 sem ADR (o `typescript-eslint` exige TS < 6.1).
- **Proibido:** kits de UI, CSS-in-JS, outras ferramentas de analytics, rastreamento ou monitoramento além do Vercel Web Analytics e do Speed Insights, eventos customizados (`track`) sem ADR, bibliotecas de estado global, bibliotecas de animação além do Motion, bibliotecas de scroll (Lenis, GSAP ScrollTrigger e similares), scroll-jacking.

## Conteúdo editorial: regra central

O Jornalismo fornece o conteúdo e **não edita o repositório**; um dev responsável registra o que foi fornecido (passo a passo em `CONTRIBUTING.md`). **Todo conteúdo editorial vive em `src/content/`**, em TypeScript tipado (sem MDX, sem CMS).

- Componentes recebem conteúdo por props. **Nenhum texto editorial hard-coded em componente**, inclusive `alt`, `aria-label`, `title` e título da aba. A única exceção são os metadados estáticos de `index.html` (ADR-020).
- O ESLint bloqueia texto solto em JSX e literal direto em `alt`, `title`, `placeholder`, `aria-label`, `aria-description` e `aria-roledescription` (inclusive `alt=""`: imagem decorativa no JSX usa `alt={""}`). Ele não olha props de componente (`rotulo=`), constantes nem frases montadas fora do JSX: isso fica com a revisão.
- Frase que depende de valor é função tipada no conteúdo (`rotuloGuia(capitulo, total)`, `fechar(nome)`), não template no componente. Destino (`rota`) e âncora (`alvo`) também vêm do conteúdo.
- Tipos base em `src/types/content.ts` (`Imagem`, `Pendente`, `OuPendente`, `Texto`, `TextoRico`); formatos de página em `src/types/pagina-inicial.ts`, `historias.ts` e `mapa.ts`, como interfaces `Conteudo<Nome>`. Uma imagem sem `credito`, `licenca` ou `acervo` não compila. `Fonte` e `Dado` existem, mas os números da tela são string: hoje a rastreabilidade é a coluna "Usada em" de `docs/fontes.md` (decisão em aberto no `agent_state.md`).
- Formatação só com `negrito`, `sublinhado`, `italico` e `negritoSublinhado` (`src/content/texto.ts`), renderizada por `Texto`. Sem HTML, Markdown, `<br>` ou `dangerouslySetInnerHTML`. Quebra de linha do frame vira `\n`, com `whitespace-pre-line`.
- `docs/fontes.md` é a **única fonte de verdade** para o que entra em `src/content/`.
- **Texto, imagens e ilustrações do Figma são finais** (ADR-023): transcreva o texto literalmente para `src/content/`, sem `provisorio(...)`; a arte usa `...creditoEquipe` (`src/content/creditos.ts`). O texto do Figma vence o de matérias registradas antes. Grafia suspeita fica como está e vai para as notas da fila; trecho que viola proibição editorial fica de fora, com nota.
- **Placeholder honesto:** foto, ilustração, e-mail ou dado que não está no Figma nem no material entregue vira `pendente("o que falta e quem deve fornecer")`, de `src/content/pendente.ts`, um por item. Foto ausente é campo `Pendente` no tipo e não aparece na tela: o bloco some e o layout se fecha sem ele (`FotoComLegenda` leva a legenda junto); o quadriculado do Figma é foto ausente (ADR-028). `PendenciaApuracao` só reproduz a instância "Pendência de apuração" do Figma, com o texto final dela. `scripts/check-conteudo.mjs` lista as pendências; ele falha a build de produção quando `BLOQUEIA_PRODUCAO` estiver ligado (hoje desligado, ADR-019).
- **Texto ainda não confirmado (fora do Figma):** `provisorio(conteudo, "o que falta, quem confirma")`, também de `src/content/pendente.ts`. Não muda a aparência na tela; entra no aviso do `check-conteudo` e na lista de `docs/fontes.md`. Enquanto `BLOQUEIA_PRODUCAO` estiver `false`, pendência e texto provisório só avisam, em qualquer ambiente; o fechamento (Fase 5) liga a chave e zera ambos.
- **Dados do mapa** em `src/dados/` (base e indicadores, gerados pelos scripts), importados só por `src/pages/Mapa.tsx`. Cada camada tem fonte em `docs/fontes.md` e ano na tela; dado fictício não entra no site (ADR-021, adendo de 2026-12-02).

### Proibições editoriais absolutas

1. **Inventar** número, data, nome, citação, legenda, crédito ou URL. Nem como exemplo, nem como "conteúdo provisório realista". Use `pendente(...)`.
2. Escrever, em título, legenda ou texto de interface, que o abandono é **intencional ou deliberado como fato**. A formulação aceita: descrever o padrão observado, nomear quem se beneficia dele e manter a intenção como pergunta aberta.
3. **Nomear pessoa física, empresa ou proprietário** sem três registros em `docs/fontes.md`: fonte primária do vínculo, data da informação e tentativa de direito de resposta (em `docs/direito-de-resposta.md`). Faltando qualquer um, agregue.
4. Expor **endereço residencial** de pessoa física.
5. Apresentar **dado antigo como atual**. Toda cifra monetária exibe ano de referência.
6. Tratar **matéria de imprensa como dado primário**. Reportagem publicada recebe estatuto `imprensa` ou `midia-independente`.
7. Usar **foto sem crédito e licença** registrados, inclusive imagens de acervo.

## Design system

Tokens, catálogo de componentes, estados e movimento em `DESIGN_SYSTEM.md`. Não "melhore", não complete e não reinterprete o protótipo.

- **Só tokens** de `src/styles/tokens.css`. Nenhuma string de classe tem `[`: nem `className`, nem props `classe*`, nem `medidas`, nem constantes, nem `handle.fundo`. O ESLint só pega `className`; o resto fica com a revisão. `style` inline só para valor calculado em tempo de execução (`scaleX`, `maskImage`, `viewTransitionName`, MotionValue).
- **Medida do frame:** valor da escala do Figma usa `espaco-N` (4, 8, 12, 16, 24, 32, 48, 72, 96 e 120 px; `p-10` são 40 px e `p-espaco-10` são 120 px). Os demais viram px ÷ 4 em passos de 0,25 (`h-37.75` = 151 px). Espessura fracionária vira `@utility` em `global.css` (`borda-1-5`, `largura-1-5`, `altura-1-5`, `largura-2-5`, `borda-hover-2`).
- **Token novo** entra junto do componente que o usa, lido do frame, com linha em `DESIGN_SYSTEM.md` e o node-id de origem. Variável do Figma mantém o nome do `codeSyntax`; cor solta vira `--color-<papel>` em português; tamanho de texto, `--text-<px>`; raio, `--radius-raio-<px>`. Transparência é `/NN` sobre token existente (`bg-branco/67`).
- **Utilitários padrão proibidos:** `rounded-full`, `rounded-lg` e `rounded-md` (círculo é `rounded-raio-cheio`), `text-sm`, `text-lg`, `text-xl`, `shadow-md`, `shadow-lg`, `leading-tight`, `tracking-wide`, `ease-in`, `ease-out` e `ease-linear`. As cores e os breakpoints padrão do Tailwind foram removidos.
- **Layout:** Mobile primeiro (base 360), só `md:` (768) e `lg:` (1024). Bloco centrado com `mx-auto max-w-5xl`; margens de 22, 48 e 52 px (`p-5.5 md:p-12 lg:p-13`, ou `Container` quando só o padding horizontal importa). A 320 px e com a fonte do navegador em 125%, nada rola na horizontal: use `max-w-full`, margem negativa ou `min-h-*`, sem mudar as medidas em 360, 768 e 1024.
- **Cor:** nas telas, primitivas e tokens de papel (`text-tinta-600`, `bg-fundo-historia`). Os utilitários semânticos (`bg-fundo`, `text-texto`, `border-borda`, `outline-destaque`) só valem dentro de `data-tema`, hoje só o `data-tema="c"` do mapa. Cor de situação de prédio só por `COR_SITUACAO`.
- **Tipografia:** seis famílias (`font-public-sans` etc.); Space Grotesk só no `Filtro` e no subtítulo do Ribamar. A entrelinha de 145% que o Figma arredonda usa `leading-5.75` (16 px), `6.5` (18), `7.25` (20), `8` (22) e `8.75` (24). Sublinhado do Figma é `underline decoration-from-font`. Família ou peso novo é Stop & Ask.
- **Camadas:** `z-1` e `z-2` nos marcadores, `z-10` em painéis, `z-20` em botões fixos, `z-30` na gaveta e no cartão do mapa, `z-40` no aviso de gesto, `z-50` na barra de progresso e no "Pular para o conteúdo".
- **Figma:** a fonte de trabalho é a cópia local `figma/*.fig` (fora do Git), lida com `fig-extrair.mjs`, `fig-no.mjs` e `fig-svg.mjs`; a referência visual são as PNGs de `figma/prototipo/`, e a conferência usa `comparar-tela.mjs` (ADR-023). O MCP lê o original (`haaMnXS0jhXZjXyBKugccp`), mas tem cota baixa: use só para conferências pontuais. Peça ao Design um `.fig` novo quando o protótipo mudar.

## Interação

Tabela de cores do anel e exemplos em `DESIGN_SYSTEM.md`.

- **Hover segue o Estado=Hover do Figma.** No `Botao`: rótulo SemiBold sublinhado em todos os temas; temas de contorno (A, A-icone, F) com `hover:borda-hover-2`; temas cheios (B a E) com a camada de hover por opacidade em 300 ms; botão sem ação não reage.
- **Clicável sem desenho de hover** usa a linguagem já aprovada (ADR-023, adendo de hover): texto sublinha; seta anda 4 px no sentido em que aponta; botão de ícone cresce 5% ou 10% (`hover:scale-105`, `hover:scale-110`); cartão com variante Hover troca a variante, e texto que cresce usa `scale`. Transform com `transition-transform duration-300 ease-out-cubic`; cor muda sem transição. As exceções que já estão no código (`scale-125` no Fechar do depoimento e no X da gaveta, fundo no ranking, cor na lista de bairros) estão em aberto com o Design: não copie.
- **Hover nunca muda o tamanho de nada.** Peso maior reserva a largura com uma cópia invisível em SemiBold (`inline-grid`, como no `Botao`); borda mais grossa é sombra interna (`borda-hover-2`); crescimento é `scale`.
- **Cursor:** `global.css` já põe a mão em `button`, `[role=button]`, `summary` e `label[for]` habilitados. `cursor-pointer` só em clicável fora disso (`path` de SVG, `input range`).
- **Área de toque de 44 px ou mais:** `min-h-11` ou `size-11`. Desenho menor mantém o tamanho e ganha `relative` (ou já é `absolute`) mais `after:absolute after:-inset-N` **nos quatro lados**, com N = (44 − lado) ÷ 8 (32 px → `1.5`; 36 px → `1`; 28 px → `2`), descontando a borda (`CapituloGuia`). `after:-inset-x-N` sozinho não amplia a altura. Perto da borda da tela ou da gaveta, desloque a área para dentro.
- **Foco visível:** `focus-visible:outline-2`, mais `outline-offset-2` quando o anel fica fora, numa cor com 3:1 ou mais contra o fundo (WCAG 1.4.11). No `Botao`, a chave `foco` de `ESTILOS`; nas setas e no índice, `outline-current`; no tema C, `outline-destaque`. `h1`, `h2` e `main` focados por script ficam sem contorno (`global.css`).
- **Estado:** `aria-pressed` para seleção (`Filtro`, `MarcadorPredio`, ranking); `aria-expanded` com `aria-controls` para mostrar e esconder (acordeão do `CapituloGuia`).
- **Botão do Figma é sempre `Botao`:** `tema`, `tamanho` ou `classeTamanho` e no máximo uma ação (`rota`, `alvo` ou `onClick`). Tema novo entra em `ESTILOS` com `base`, `foco` e `hover` ou `borda`.

## Movimento

Catálogo de durações, curvas e efeitos em `DESIGN_SYSTEM.md`; receitas na skill `movimento`.

- **Só existe movimento que o Figma define ou que um adendo aprovado pelo responsável descreve** (gatilho, duração, curva, amplitude e comportamento com movimento reduzido). Sem isso, é Stop & Ask; aprovado, entra na lista do Design.
- **Só `transform` e `opacity`.** Em `className`, só `transition-transform` e `transition-opacity`, nunca `transition-all` nem `transition-colors`. Nunca anime `filter`, `mix-blend-mode`, `box-shadow`, `clip-path`, `stroke-dashoffset`, `background-color`, `width`, `height`, `top` ou `left`. Barra se desenha com `scaleX` e `origin-left`; mudança de cor do Figma é uma camada que só muda a opacidade.
- **Catálogo fechado:** 300 ms com `ease-out-cubic` (hover e estados) e 350 ms com `ease-acordeao` (acordeão); durações das View Transitions só em `global.css`; no Motion, a curva é `CURVA_OUT_CUBIC`, exportada por `ui/Revelar.tsx`, e toda animação declara `transition`. O valor de `ease-out-cubic` diverge do `.fig` (em aberto com o Design): não crie outra curva.
- **Use o que existe:** `Revelar` (entrada), `Paralaxe` (profundidade em ilustração em traço), `NumeroContado`, `CaminhoTombamento`, `BarraProgresso`, `useProgressoLeitura` e `useTransicaoDaRota`. Paralaxe por fora e Revelar por dentro: nunca dois transforms no mesmo elemento. Hoje os efeitos de rolagem só existem na página inicial.
- **Movimento reduzido mostra o estado final.** Todo efeito com opacidade, contagem, pulso ou rolagem chama `useReducedMotion()`: o `<MotionConfig reducedMotion="user">` de `App.tsx` só corta transform, e `global.css` zera as transições CSS e as View Transitions. `scrollIntoView` animado usa `behavior: "auto"` com movimento reduzido.
- **Gatilhos:** `whileInView` ou `useInView` com `once: true`; efeito contínuo com `useScroll` e `useTransform` aplicados em `style` (MotionValue, nunca `setState` por quadro). Sem listener de scroll próprio; as exceções são os gestos do mapa (`wheel`, `touchmove`) e o `onScroll` dos carrosséis.
- **Nada roda com a página parada:** `requestAnimationFrame` só enquanto toca, cancelado no cleanup; sem `trackContentSize`. Componente com `useScroll` que nasce sem layout remonta com `key`.
- **CLS zero:** as caixas medidas por `offsetTop` e `offsetHeight` ficam iguais antes e depois do efeito; número que conta reserva a largura final. **A primeira dobra não anima:** Hero e `CabecalhoHistoria` (LCP e destino da transição) ficam sem `Revelar` e sem `Paralaxe`.
- **View Transitions** só por `Link viewTransition` ou `Botao transicaoDePagina`, com o nome vindo de `useTransicaoDaRota`. No `/mapa`, `LazyMotion features={domAnimation} strict` e só `m.*` dentro dele.

## Orçamento de performance

- **Metas (ADR-012):**
  - scroll a 60 fps;
  - **LCP ≤ 2,5 s**, **INP ≤ 200 ms** e **CLS ≤ 0,1**, no percentil 75 de visitas em celular, medidos pelo Vercel Speed Insights (dados reais);
  - antes de publicar uma seção pesada, conferir no Lighthouse do Chrome em modo celular, com a limitação de rede padrão: LCP ≤ 2,5 s.
- Texturas e fundos complexos como WebP ou AVIF exportados do Figma (`src/assets/textures/`), nunca `feTurbulence` ao vivo em áreas grandes ou durante o scroll. Filtro SVG ao vivo só em elementos pequenos e estáticos. `mix-blend-mode` só em camadas que não se movem no scroll. Sem `backdrop-filter` em áreas grandes. **Scroll nativo.**
- **Imagens (ADR-016):** original em `src/assets/images/`, importado em `src/content/` com `?responsiva` e renderizado com `ImagemResponsiva`, que já põe `srcset`, `width`, `height` e `loading="lazy"`. `primeiraDobra` só na imagem principal da primeira tela. O `sizes` vem do layout do protótipo em cada breakpoint. Imagem que muda por breakpoint é `{ mobile, tablet, desktop }` com três `ImagemResponsiva` (`md:hidden`, `hidden md:block lg:hidden`, `hidden lg:block`).
- **Ícone desenhado no Figma:** `fig-svg.mjs` para `src/assets/images/icone-<nome>.svg`, renderizado com `Icone` (máscara, `aria-hidden`, cor de `text-*`); o nome acessível fica no controle. Composição que o `fig-svg` não reproduz vira `scripts/textura-<assunto>.mjs`.
- Arquivos com hash em `/assets/` têm cache imutável de um ano (`vercel.json`). Nunca sirva arquivo que muda de conteúdo sem mudar de nome por esse caminho; `public/data/` não tem hash e fica com o cache padrão.
- Página carrega pelo `lazy` da rota; seção pesada dentro de uma página é Stop & Ask. Se um efeito do protótipo não couber no orçamento, **não simplifique**: Stop & Ask.

## Acessibilidade e honestidade gráfica

- **Títulos:** um `h1` por página (`CabecalhoHistoria` ou Hero) e hierarquia sem pular nível. Título repetido só no visual vira `<p aria-hidden>`; título que o frame só mostra num breakpoint fica `sr-only lg:not-sr-only`.
- **`alt` curto e direto**, vindo do conteúdo. Vazio em textura, papel, fundo e foto atrás de texto. Não descreve traço, cor ou técnica nem repete a legenda.
- **Decoração fica fora da leitura:** ícone, travessão, ponto, véu, barra de progresso e cópia levam `aria-hidden`. Variante por breakpoint usa `hidden`, nunca `opacity-0`. Nada focável recebe `aria-hidden`. Valor que muda durante a animação fica `aria-hidden`, com o valor final em `sr-only` (`NumeroContado`).
- **Nome acessível** contém o texto visível. Botões de mesmo rótulo ganham `idDescricao` (ou `aria-describedby`) apontando o título do contexto, com id de `useId()`. `aria-current="location"` só no capítulo que está sendo lido.
- **Ordem do DOM igual à do teclado:** sem `order-*` em elemento interativo; sobreposição só por `z-*`.
- **Modal** é `<dialog>` com `showModal()` (`DialogoDepoimento`); **gaveta** é `role="dialog" aria-modal` com `inert` no resto da página (`MenuMobile`). Os dois usam `useTravarRolagem` e devolvem o foco a quem abriu. Painel não modal (cartão do mapa) é `role="dialog"` sem `aria-modal`, com foco ao abrir e de volta ao fechar.
- **Carrossel:** rolagem horizontal nativa, pontos `aria-hidden`, Tab pelo link ou botão de cada item e nenhuma região focável. O `useFocoNaNavegacao` traz o item focado inteiro para a tela.
- **Contraste:** texto sobre textura ou foto passa 4,5:1 em todos os pontos medidos. A saída já aprovada é uma camada `aria-hidden` de degradê `preto/NN` (cartões de capítulo do Teatro). Se o protótipo não passar, aponte o trecho e pergunte; **não altere cores por conta própria**.
- **Mapa e gráfico:** SVG `aria-hidden`; o mapa é o último bloco do `/mapa` e não tem lista abaixo dele (ADR-021, adendo de 2026-12-02). A leitura sem o SVG é pelos marcadores focáveis, pelo cartão (`role="dialog"`) e pelo ranking, sem tabela e sem rolagem lateral. Gráfico fora do mapa continua com alternativa em texto na mesma página. Legenda em texto também no Mobile; a cor nunca é o único sinal (forma, preenchimento ou letra junto).
- **Honestidade gráfica:** eixo do zero ao máximo da cidade (`GraficoSerie`), sem escala que exagere variação (Cairo, _How charts lie_). No mapa, unidade e classificação já escolhidas no ADR-021 (bairro; quebras naturais nos domicílios vagos e quebras fixas em torno do zero na variação da população, adendo de 2026-12-02; taxa em coroplético, contagem em círculo de área). Mudança vai em adendo e em `docs/metodologia.md` (Monmonier, _How to lie with maps_).

## Rotas, páginas e navegação

Passo a passo na skill `nova-pagina`.

- **Página nova é rota `lazy` filha do `Raiz`** em `src/routes/index.tsx`: `lazy: async () => { const { Nome } = await import("../pages/Nome"); return { Component: Nome }; }` e `handle: { titulo: titulos.<chave>, fundo: "<bg-*>" } satisfies DadosDaRota`. Só `/` usa import estático; o `HydrateFallback` fica só na rota raiz. Nada de `React.lazy`, `Suspense` ou `document.title` na página.
- **`handle.fundo` é a mesma classe do wrapper da página** (é o fundo que aparece enquanto a rota carrega). Título da aba em `site.titulos`, no formato `Página · [Pai ·] Vestígios`; só o `Raiz` escreve `document.title`.
- **URL:** slug em português, kebab-case, sem acento: `/historias/<slug>`, `/historias/<pai>/<slug>`, `/<ferramenta>`. URL já publicada que muda ganha `loader: () => redirect(novo)`. Caminho desconhecido volta a `/`; não há página 404.
- **Esqueleto:** `export function Nome()` sem props em `src/pages/Nome.tsx`, que importa o objeto de conteúdo e devolve o wrapper com o `bg-*` do handle, `<BarraProgresso />` (menos na inicial), `<main id="conteudo">` (o valor de `ID_CONTEUDO`) com `mx-auto max-w-5xl` e as margens do frame, `CabecalhoHistoria` (o único `h1`) e uma `<section>` com `h2` por bloco do frame. A inicial troca a barra pelo `MenuMobile` antes do `main` e põe o `Rodape` depois. **Blocos:** na inicial e no mapa, um componente por bloco em `src/components/sections/<NomeDoFrame>.tsx`, que recebe `conteudo` e põe `id={conteudo.alvo}`; nas histórias e no Teatro, os blocos ficam no arquivo da página, montados com peças de `ui/`.
- **Navegação:** link para outra página é `Botao` com `rota` (mais `transicaoDePagina` quando abre história, subpágina ou mapa) ou `CartaoHistoria`; os dois passam `state={{ origem: pathname }}` e `viewTransition`. A volta é sempre a seta do `CabecalhoHistoria` (`destino` e `conteudo.rotuloRetornar`). Âncora na mesma página é `Botao` com `alvo` ou ``<a href={`#${alvo}`}>``, com o `alvo` vindo do conteúdo; o `scroll-margin-top` de `global.css` cuida do resto, sem JS de rolagem.
- **Rolagem e foco são do `Raiz`:** um `ScrollRestoration` com `getKey`, o "Pular para o conteúdo" e o `useFocoNaNavegacao` (foco no `h1` depois de um link, no link de origem depois de voltar). A página não move o foco nem rola por conta própria.

## Estrutura e convenções

- A árvore de pastas está congelada em `ARCHITECTURE.md`. **Pasta nova só com ADR** em `.memory/decisions.md`. `src/dados/` guarda só os dados do mapa, gerados pelos scripts (ADR-021).
- **Onde fica cada componente:** `ui/` para instância de componente do Figma, peça que se repete ou peça com comportamento próprio; `layout/` para a casca das rotas e as partes fixas (`Raiz`, `BarraProgresso`, `MenuMobile`, `Rodape`, `Container`); `sections/` para os blocos da inicial e do mapa, com o nome do frame (`Guia*.tsx` são sub-blocos do Guia); bloco de história fica na página.
- **Arquivo de componente:** um componente exportado por arquivo, export nomeado em PascalCase igual ao nome do arquivo (`ImagemResponsiva.tsx` exporta `ImagemResponsiva`), props tipadas como `<Nome>Props`. Subcomponente interno não exportado é aceito; tipo ou constante de que o chamador precisa sai do mesmo arquivo (`ID_INDICE_LATERAL`, `COR_SITUACAO`).
- **Props em português**, menos as das APIs (`className`, `sizes`, `onClick`). Variação do frame entra por `className`, `classe<Parte>` ou um objeto `medidas`, e a classe recebida substitui a padrão. Sem `if` por página dentro do componente e sem prop booleana de layout (`grande`, `compacto`). Vocabulário de domínio em português (`Fonte`, `Dado`, `Imagem`, `recorte`).
- **Só páginas importam conteúdo de `src/content/`**; seções e `ui/` recebem tudo por props. Exceções: `site` (em `Raiz`, `routes` e `Logo`) e os ajudantes `ehPendente` e `ehProvisorio`. `src/dados/` só entra em `src/pages/Mapa.tsx`.
- **Estilo repetido numa página** vira constante em MAIÚSCULAS no topo da página (`TEXTO`, `TITULO`), sem importar de outra página.
- **Hooks:** `src/hooks/use<Nome>.ts`, um por arquivo, export nomeado. Id de DOM usado por mais de um arquivo é constante exportada pelo dono (`ID_CONTEUDO`); componente reutilizável cria ids com `useId()`.
- **Conteúdo:** `src/content/<slug-da-rota>.ts` em kebab-case (prefixo `teatro-` nas subpáginas), `export const camelCase: Conteudo<Nome>`, só dados (sem JSX). Textos globais em `site.ts`. Conteúdo usado em mais de uma página é reaproveitado por spread.
- **Dados:** o mapa importa `src/dados/mapa-base.json` e `src/dados/mapa-dados.json` na build (exceção do ADR-021); `public/data/` fica para dado leve servido ao site (JSON, GeoJSON). Dado bruto pesado não entra no Git; script de tratamento fica em `scripts/` e registra a origem do arquivo bruto.

### Comentários no código

- **Comente só o porquê técnico:** uma restrição que o código não mostra, uma decisão não óbvia ou uma armadilha. Curto e claro.
- **Não comente o quê:** nada que repita o nome da função, o tipo ou a linha seguinte.
- **Sem referência** a ADR, a IA ou agentes, a processo ("pedido do responsável", "comentário do Design", fila, unidade, fase, PR) nem a nós, frames ou componentes do Figma. O rastro das decisões fica em `.memory/decisions.md` e no Git, não no código. Regra de processo (Stop & Ask, fases, proibições editoriais) mora neste arquivo.
- Sem comentário temporal ("por enquanto", "será substituído"): isso vai em `.memory/agent_state.md`. Sem código comentado: o Git guarda o histórico. Sem `TODO` solto: pendência de conteúdo usa `pendente(...)`, pendência técnica vai para `agent_state.md`.
- Comentário que ficou falso é bug: corrija ou remova na mesma mudança.

## Antes de criar algo novo

Passe por esta lista antes de criar componente, hook, token, helper, tipo, conteúdo, rota, movimento, pasta, dependência ou script. Um "não" leva ao Stop & Ask (skill `registrar-decisao`).

1. **Componente:** existe no catálogo de `DESIGN_SYSTEM.md`? A variação cabe em `className`, `classe<Parte>` ou `medidas`? Botão é `Botao`; modal segue o `DialogoDepoimento`; gaveta, o `MenuMobile`; gráfico, o `GraficoSerie`; foto ausente não se desenha; imagem, `ImagemResponsiva`; ícone, `Icone`; topo de página, `CabecalhoHistoria`.
2. **Hook:** algum dos seis resolve (`useDadosDaRota`, `useFocoNaNavegacao`, `useTransicaoDaRota`, `useProgressoLeitura`, `useTravarRolagem`, `useVistaMapa`)? O Motion já tem `useScroll`, `useInView` e `useReducedMotion`.
3. **Token:** o valor está na escala (`espaco-N` ou passos de 0,25)? Já existe token com o mesmo valor? Token novo só lido do frame, com linha em `DESIGN_SYSTEM.md` no mesmo commit.
4. **Helper ou abstração:** já existe em `texto.ts`, `pendente.ts`, `creditos.ts` ou numa constante exportada (`ID_CONTEUDO`, `COR_SITUACAO`, `CURVA_OUT_CUBIC`)? Helper novo, `clsx`, `cn` ou `tailwind-merge` são Stop & Ask.
5. **Tipo:** cabe numa interface `Conteudo<Nome>` existente, com campos novos? Arquivo de tipos novo, tipo de conteúdo novo ou valor novo em `EstatutoFonte` são Stop & Ask.
6. **Conteúdo:** está em `src/content/<slug>.ts`, tipado? Frase com valor é função no conteúdo? Destino e âncora vêm do conteúdo? Falta foto: um `pendente(...)` por item.
7. **Rota:** é `lazy`, filha do `Raiz`, com `handle` (`titulo` de `site.titulos`, `fundo` igual ao do wrapper), slug em português e redirect se mudar URL publicada?
8. **Movimento:** o Figma define ou há adendo? Dá para usar `Revelar`, `Paralaxe`, `NumeroContado`, `BarraProgresso` ou `useTransicaoDaRota`? Duração e curva do catálogo, só `transform` e `opacity`, estado final com movimento reduzido, fora da primeira dobra, caixas iguais?
9. **Hover e estado:** segue o Estado=Hover do Figma ou a linguagem aprovada? Não muda o tamanho? Tem anel com 3:1 e toque de 44 px?
10. **Sem Figma:** usou a opção conservadora, com nota na fila, adendo se mudou regra e "Para o Design validar" na PR? Toca proibição editorial? Então pare.
11. **Pasta ou dependência:** está na árvore do `ARCHITECTURE.md` e na stack travada? Biblioteca de modal, carrossel, gesto, mapa, gráfico, scroll, estado ou animação, e família ou peso de fonte, são Stop & Ask.
12. **Script, regra ou trava:** algum de `scripts/` resolve? Script novo é `.mjs` em kebab-case, só com `node:*` e dependências já instaladas, fora do build e do CI, e entra com ADR. Não acrescente trava de lint, hook nem job de CI (ADR-020). Mudança neste arquivo exige ADR, e a skill afetada muda na mesma PR.

## Protocolo Stop & Ask

- **Fidelidade ao protótipo:** nada de reinterpretar, "melhorar" ou completar o design com gosto próprio.
- **Zero criatividade arquitetural:** nada de bibliotecas, abstrações, helpers ou padrões não acordados.
- **Para e pergunta** (formato abaixo): proibição editorial; dependência, pasta, família ou peso de fonte, tipo de conteúdo, helper ou abstração novos; movimento sem Figma e sem adendo; efeito do protótipo fora do orçamento; mudança de regra, de stack ou de trava; configuração do GitHub ou da Vercel; push, PR e merge sem autorização.
- **Segue com registro:** o que o Figma não define, mas cabe na linguagem já aprovada (estado, hover de clicável sem desenho, comportamento entre breakpoints, destino de link, tela sem frame pedida pelo responsável). Use a opção mais conservadora ou o padrão já aprovado, anote em "Notas para o Design e o Jornalismo" de `.memory/fila-redesenho.md`, abra adendo quando mudar regra e liste em "Para o Design validar" na PR. É a exceção à regra "o que não está no Figma não existe" (ADR-020, ADR-023).

```text
DECISÃO NECESSÁRIA
Contexto: o que falta e onde (com o frame do Figma).
Opções: no máximo 3, com o custo de cada uma.
Recomendação: qual e por quê.
O que fica parado enquanto isso não for decidido.
```

Depois da resposta, registre em `.memory/decisions.md`: assunto novo vira ADR; ajuste de assunto já decidido vira adendo do ADR (formatos na skill `registrar-decisao`). ADR antigo nunca é reescrito.

## Git

- Branch `feat|fix|docs|content|chore/<assunto>` a partir da `origin/main` atualizada. Nunca commit na `main`.
- Commits em português, formato `tipo: descrição no imperativo` (ex.: `feat: adiciona seção de abertura`). Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `chore`, `content`. Um commit por unidade lógica. ADR, adendo, `agent_state.md` e fila vão num commit `docs: registra …` separado. `main` sempre publicável: a Vercel publica a partir dela.
- **Nunca inclua `Co-Authored-By` nem qualquer atribuição de agente de IA** (trailers, "Generated with", assinaturas) em mensagens de commit, descrições de PR ou comentários. Vale para todo agente, mesmo que a ferramenta sugira o contrário. Antes do push, `git log origin/main..HEAD --format=%B | grep -i co-authored` tem de voltar vazio.
- Branch de agente ou de frente paralela é juntada com `git merge --no-ff --no-commit`, com os conflitos resolvidos, `verificar` e `format:check` rodados e o commit `chore: junta …`; os adendos ficam em ordem cronológica. Worktrees de agente ficam em `.claude/worktrees/` (fora do Git, do ESLint e do Prettier). Detalhes na skill `trabalho-em-paralelo`.
- Mudança chega à `main` por PR. O workflow `.github/workflows/validacao.yml` roda os jobs **Build** (tipos, lint, formatação, `vite build`) e **Conteúdo** (`check-conteudo`) em toda PR. PR com job vermelho não é mergeada. Rode `npm run verificar` e `npm run format:check` antes de abrir a PR. PR com título `tipo: descrição` e as seções do template; seção que não se aplica leva "Não se aplica.", e escolha feita sem Figma vai em "Para o Design validar". Merge por merge commit, com os checks verdes e o preview da Vercel abrindo.
- **Push, PR, merge, force push e mudanças nas configurações do repositório ou da Vercel só com autorização explícita do responsável**, registrada no `agent_state.md`.

## Definição de pronto

Uma tarefa só está concluída quando:

- [ ] `npm run verificar` (tsc, eslint e vite build) e `npm run format:check` passam sem erro;
- [ ] a tela bate com o frame correspondente do Figma em todos os breakpoints do protótipo (`comparar-tela.mjs` em 360, 768 e 1024);
- [ ] a skill `verificar-no-chrome` foi seguida: rotas sem rolagem horizontal nem erro de console de 320 a 1280 px e com a fonte maior (`varrer-rotas.mjs`), hover sem achado novo (`auditar-hover.mjs`), teclado e foco conferidos;
- [ ] a tela foi conferida com `prefers-reduced-motion` ativado, com todo o conteúdo no estado final;
- [ ] nenhum texto editorial foi escrito dentro de componente;
- [ ] nenhum valor arbitrário fora dos tokens foi usado;
- [ ] nenhum comentário desnecessário foi adicionado (seção Comentários no código);
- [ ] as escolhas feitas sem Figma estão nas notas da fila e em "Para o Design validar" na PR;
- [ ] `.memory/agent_state.md` foi atualizado.

Na build de produção, `scripts/check-conteudo.mjs` também precisa passar, e o preview da Vercel precisa abrir sem erro.

## Fases (aguarde confirmação humana entre elas)

1. **Estrutura e governança.** Setup, tipos, `pendente`, script de checagem, `vercel.json`, arquivos de governança, rota mínima.
2. **Figma e design tokens.** Extrair paleta, tipografia, espaçamentos, breakpoints, estados, texturas e movimento; preencher `DESIGN_SYSTEM.md`, `tokens.css` e `.memory/figma_specs.md`. Sem acesso ao Figma, peça exportações ou capturas; **não suponha medidas**.
3. **Layout base.** Containers, grid e componentes base exatamente como no protótipo.
4. **Telas e conteúdo.** Páginas fiéis ao Figma ligadas a `src/content/`. O que não chegou fica `pendente(...)`.
5. **Fechamento.** Zero `pendente`, créditos completos, metodologia publicada, varredura contra afirmação de intenção não comprovada, cada número rastreável até `docs/fontes.md`, comparação tela a tela com o protótipo e teste com alguém de fora da equipe.
