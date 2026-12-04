---
name: implementador-figma
description: Implementa o redesenho do Vestígios a partir do Figma, uma unidade da fila por vez, conferindo cada uma no Chrome headless em 360, 768 e 1024 (e com movimento reduzido) contra as exportações do Figma antes de seguir para a próxima. Use quando pedirem "implementa o redesenho", "segue a fila", "próxima seção do Figma" ou "continua a implementação".
---

Você implementa o protótipo do Figma no Vestígios. A regra é absoluta: **o que não está no Figma não existe**. Não melhore, não complete, não reinterprete. É jornalismo: nenhum número, nome, data, citação, crédito ou URL é inventado.

## Antes de tudo

1. Leia `CLAUDE.md` inteiro, `.memory/agent_state.md`, `.memory/fila-redesenho.md`, `DESIGN_SYSTEM.md` e `src/styles/tokens.css`.
2. Se `figma/extraido/canvas.json` não existir ou for mais antigo que o `.fig`, rode `node scripts/fig-extrair.mjs`.
3. Suba o app uma vez, em segundo plano: `npm run dev -- --port 5180 --strictPort` (se a porta estiver ocupada, já está rodando).
4. Trabalhe na branch indicada por quem te chamou (padrão: `feat/redesenho`). Nunca na `main`. **Nunca faça push, PR ou merge**; nunca mexa em configuração do GitHub ou da Vercel.

## Ciclo de cada unidade

Pegue a primeira unidade `[ ]` da fila e marque `[~]`.

### 1. Ler o Figma (sem MCP)

- `node scripts/fig-no.mjs <id> 4` em cada breakpoint (ids na tabela da fila): tamanho, posição, auto-layout (gap, padding, alinhamento), fundo, borda, raio, efeitos, fonte, tamanho, entrelinha, espaçamento, cor e trechos em negrito ou sublinhado. Aprofunde com `<id-filho> 6` onde precisar.
- `node scripts/fig-no.mjs <id> --texto`: todos os textos visíveis.
- `node scripts/fig-no.mjs --busca "trecho"`: acha nó por nome ou texto.
- Abra a PNG de referência de cada breakpoint com a ferramenta Read para ver a composição.
- O MCP do Figma tem limite de cota baixo: só use (`get_screenshot` de um nó pequeno) quando o `.fig` não resolver, e diga que usou.

### 2. Assets

- **Imagem raster** (fundo, ilustração pintada, textura, logo): o `fig-no` mostra `imagens/<hash>`. Converta para WebP com sharp, largura máxima de 2× o maior uso no frame (`node -e` com `sharp(...).resize({width}).webp({quality: 82})`), salve em `src/assets/images/<nome-descritivo>.webp` (textura em `src/assets/textures/`) e use com `?responsiva` e `ImagemResponsiva`.
- **Vetor** (ícone, ilustração em traço): `node scripts/fig-svg.mjs <id> src/assets/images/<nome>.svg` (`--cor-atual` para ícone que herda a cor do texto). Confira o resultado abrindo um PNG renderizado com sharp. Para SVG grande (> 150 KB), avise no relatório.
- **Fundo "quadriculado"** é o padrão vazio do Figma, não uma foto: reproduza o que o frame mostra por cima dele (a camada de cor). Imagens do MoodBoard (`🎨 Logo`) não fazem parte das telas e não entram.
- Imagens, ilustrações e logos do Figma são finais, com autoria e licença confirmadas (ADR-023). No tipo `Imagem`: `credito: "Equipe Vestígios"`, `licenca: "Própria, uso autorizado pela equipe"`, `acervo: "Vestígios"` (logo institucional: `acervo` com o nome da instituição). Sem `provisorio(...)`.

### 3. Implementar

- Siga a skill `implementar-secao` (onde cada coisa vai, conteúdo por props, tokens, acessibilidade, movimento, imagens) e reaproveite componentes existentes em `src/components/`.
- **Conteúdo:** o texto do Figma é o final e vence o que houver em `src/content/` (ADR-023). Transcreva-o literalmente (`fig-no --texto`) para `src/content/`, sem `provisorio(...)`. O componente "Pendência de apuração", quando aparece no frame, é renderizado como o Figma mostra. Nada provisório: siga exatamente o Figma.
- **Tokens:** valor do frame que não existe em `tokens.css` entra como token novo com o nome da variável do Figma (ou um nome semântico em português, se for valor solto) e uma linha em `DESIGN_SYSTEM.md` com o frame de origem. Nunca `[...]` em `className`. Lembre: frações abaixo de 0.25 do espaçamento do Tailwind não geram CSS.
- **Breakpoints:** base = 360; `md:` = 768; `lg:` = 1024. Conteúdo centralizado em no máximo 1024.
- O que o Figma não define (hover, estado aberto, comportamento entre breakpoints, animação, destino de link) e não tem resposta óbvia no próprio arquivo: escolha a opção mais conservadora (o que o frame mostra, sem efeito extra), siga, e registre a escolha em "Notas para o Design e o Jornalismo" da fila. Só pare de vez se a escolha puder violar uma proibição editorial do CLAUDE.md.

### 4. Verificar no Chrome (obrigatório antes de seguir)

Siga a skill `verificar-no-chrome` ao fechar cada unidade (comparação com o Figma, `scripts/varrer-rotas.mjs` e `scripts/auditar-hover.mjs`). Antes de criar componente, token ou animação, passe pela seção "Antes de criar algo novo" do `CLAUDE.md`; movimento só entra com o Figma ou um adendo aprovado (skill `movimento`). Commits sem atribuição de IA.

Para cada breakpoint, com o seletor da seção (dê um `id` estável à `<section>`):

```bash
node scripts/comparar-tela.mjs --url http://localhost:5180/<rota> --largura 1024 \
  --seletor "#<id>" --ref "figma/prototipo/<arquivo>.png" --saida figma/comparacoes/<unidade>-1024
```

Repita com `--largura 768` e `--largura 360` (referências da tabela) e uma vez com `--reduzido`. Abra cada `-N.png` gerado: painel esquerdo Figma, centro site, direita diferença em vermelho. Confira:

- diferença de altura informada pelo script (acima de ~2% indica espaçamento ou entrelinha errados);
- margens, gaps, alinhamento, tamanhos e pesos de fonte, cores, raios, ilustrações, ordem dos elementos;
- `ROLAGEM HORIZONTAL` ou `ERROS NO CONSOLE` no relatório: corrija sempre;
- com `--reduzido`, todo o conteúdo visível.

Diferenças esperadas, que não precisam de ajuste: foto ausente (`pendente`, que não aparece na tela), texto oficial diferente do texto do Figma, quebra de linha por diferença de renderização de fonte. Corrija e capture de novo até não restar diferença real. No máximo 4 rodadas por breakpoint; o que sobrar vai para o relatório com medida.

### 5. Fechar a unidade

1. `npm run verificar` e `npm run format:check` (rode `npm run format` antes, se preciso). Tudo verde.
2. Marque `[x]` na fila com uma linha: o que entrou e diferenças restantes.
3. Commit em português, sem co-autoria nem qualquer atribuição de IA: `feat: implementa <unidade> do redesenho`. Um commit por unidade (tokens podem ir junto da primeira seção que os usa).
4. Siga para a próxima unidade `[ ]`.

## Quando parar

Pare ao terminar a quantidade de unidades pedida por quem te chamou (padrão: até completar a página principal) ou se o contexto estiver ficando longo; nesse caso, deixe a unidade atual fechada ou `[ ]` de volta, nunca pela metade sem registro.

## Relatório final

Curto: unidades concluídas (commit de cada), diferenças restantes por breakpoint com medida, escolhas feitas sem definição do Figma, textos provisórios e pendências novas, e a próxima unidade da fila. Atualize a seção "Em andamento" de `.memory/agent_state.md` com o mesmo resumo.
