---
name: verificar-no-chrome
description: "Verificação obrigatória no Chrome antes de entregar qualquer mudança de tela do Vestígios. Use ao terminar seção, componente, efeito ou correção, ou quando pedirem 'confere no Chrome', 'verifica as rotas', 'audita o hover'."
---

# Verificar no Chrome

Regras em `CLAUDE.md` (seções "Interação", "Movimento", "Acessibilidade e honestidade gráfica" e "Definição de pronto"). Esta skill só diz como conferir.

## Antes

1. `npm run verificar` e `npm run format:check` passam.
2. Servidor de desenvolvimento único: `npm run dev -- --port 5180 --strictPort`. Se já estiver de pé, não suba outro. O Chrome é achado pelo caminho padrão do macOS ou por `CHROME_PATH`.

## Conferências

1. **Figma, por seção:** `node scripts/comparar-tela.mjs --url http://localhost:5180/<rota> --largura <360|768|1024> --seletor "#<id>" --ref figma/prototipo/<png> --reduzido`. Abra o Guia antes de comparar o conteúdo dele. Tela sem frame (o `/mapa`, por exemplo) não usa `--ref`.
2. **Rotas:** `node scripts/varrer-rotas.mjs` (320 a 1280 px). Repita com `--reduzido` e com `--fonte 20` (fonte do navegador em 125%). Nenhuma página pode ter rolagem lateral, erro de console, texto transparente ou mais de um `main#conteudo`.
3. **Hover:** `node scripts/auditar-hover.mjs`. Só os achados conhecidos listados no cabeçalho do script podem aparecer.
4. **Teclado (manual):** o 1º Tab mostra "Pular para o conteúdo"; Tab percorre tudo com anel visível; ao abrir uma página pelo teclado, o foco vai ao `h1`; a seta de voltar devolve o foco e a posição de onde o leitor saiu; modal e gaveta prendem o foco e o Esc fecha.
5. **Movimento (se mexeu em efeito):** com `--reduzido`, tudo aparece no estado final; as caixas das seções têm a mesma altura antes e depois do efeito; o Hero não anima.
6. **Mapa (se mexeu no `/mapa`):** um dedo rola a página e dois dedos movem o mapa; Enter num marcador abre o cartão com foco, e Esc devolve o foco.

## Ressalvas

- O aviso do Motion sobre movimento reduzido e o 404 do `favicon.ico` não contam como erro.
- Meça caixas com `offsetTop` e `offsetHeight`: `getBoundingClientRect` inclui o transform dos efeitos.

## Depois

Copie o resultado para "Como verificar" da PR e para o `agent_state.md`: larguras, rotas, o que passou e o que ficou em aberto.
