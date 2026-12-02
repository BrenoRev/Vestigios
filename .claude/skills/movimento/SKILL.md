---
name: movimento
description: "Adiciona ou altera movimento no Vestígios (entrada, rolagem, transição de página, hover animado, contagem). Use antes de escrever qualquer animação ou quando pedirem 'anima', 'efeito', 'paralaxe' ou 'transição'."
---

# Movimento

Regras em `CLAUDE.md`, seção "Movimento"; durações e curvas em `DESIGN_SYSTEM.md`.

## Decida primeiro

1. **O Figma define o movimento?** Reproduza com `transform` e `opacity`, na duração e na curva do protótipo.
2. **Existe adendo aprovado** em `.memory/decisions.md` (hover, transições de página, efeitos de rolagem)? Use o componente que ele descreve.
3. **Nenhum dos dois?** Pare e use a skill `registrar-decisao`. Movimento sem Figma e sem adendo não entra.

## Use o que existe

- Entrada ao aparecer na tela: `Revelar` (`ordem`, `subida`, `naLinhaDeLeitura`).
- Profundidade em ilustração em traço: `Paralaxe` com uma `faixa` que caiba na folga até a borda da seção. Paralaxe por fora, Revelar por dentro.
- Número que conta: `NumeroContado`.
- Progresso: `BarraProgresso` e `useProgressoLeitura`.
- Troca de página: `Link viewTransition` ou `Botao transicaoDePagina`, com o nome vindo de `useTransicaoDaRota`; durações só em `global.css`.
- Curva no Motion: `CURVA_OUT_CUBIC` de `ui/Revelar.tsx`. Em CSS: `ease-out-cubic` (300 ms) ou `ease-acordeao` (350 ms).

## Regras que mais quebram

- Só `transform` e `opacity`; `transition-transform` ou `transition-opacity`, nunca `transition-all`.
- Movimento reduzido mostra o estado final: chame `useReducedMotion()` em todo efeito com opacidade, contagem, pulso ou rolagem.
- Efeito contínuo usa `useScroll` e `useTransform` em `style`, sem `setState` por quadro e sem listener de scroll próprio.
- `requestAnimationFrame` só enquanto toca, cancelado no cleanup.
- Sem layout shift: as caixas medidas por `offsetTop` e `offsetHeight` ficam iguais. A primeira dobra (Hero e `CabecalhoHistoria`) não anima.

## Fechar

- Verificação com a skill `verificar-no-chrome`, incluindo `--reduzido`.
- Adendo em `.memory/decisions.md` com gatilho, duração, curva, amplitude e comportamento reduzido, e "Para o Design validar" na PR.
