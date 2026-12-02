---
name: dados-do-mapa
description: "Mantém o Mapa dos Dados do Vestígios (/mapa): indicador, prédio, painel, campo de ficha e troca dos dados fictícios pelos reais. Use quando pedirem mudança no mapa ou quando chegarem dados reais."
---

# Dados do mapa

O mapa está no ADR-021 e nos adendos dele em `.memory/decisions.md`. Não há frame do Figma para a tela inteira: só Marcador, Filtro e Selo vêm do protótipo, e o resto segue os adendos.

## Onde fica cada coisa

- Página: `src/pages/Mapa.tsx`, a única que importa `src/prototipo/` (dados fictícios, sempre com `AvisoDadosFicticios` visível).
- Seção: `src/components/sections/MapaDosDados.tsx`. Mapa: `MapaInterativo` com `useVistaMapa` (zoom e gesto). Alternativa em texto: `ListaBairros` e `CartaoPredio`. Gráfico: `GraficoSerie`.
- Tipos em `src/types/mapa.ts`; textos da interface em `src/content/mapa.ts`, inclusive as frases com valor, que são funções.
- Base geográfica: `src/prototipo/mapa-base.json`, gerada por `node scripts/gerar-mapa-prototipo.mjs`.

## Receitas

- **Indicador novo:** id no tipo, rótulo e descrição em `src/content/mapa.ts`, série por bairro nos dados. Taxa vai em coroplético por quartis; contagem vai em círculo de área.
- **Prédio novo:** entrada com `fonteIds` e situação; a cor da situação vem só de `COR_SITUACAO`. Regenere a base com o script.
- **Campo novo na ficha:** entra na mesma função que alimenta a ficha e o cartão, para os dois não divergirem.
- **Painel novo sobre o mapa:** marque com `data-sobreposicao`, para o gesto não começar nele.

## Regras que não mudam

- Um dedo rola a página e dois dedos movem e aproximam o mapa. Não prenda a rolagem.
- O cartão recebe o foco ao abrir e devolve ao fechar. Marcador tem área de toque de 44 px.
- Legenda em texto também no Mobile; a cor nunca é o único sinal.
- Nada de biblioteca de mapa, gráfico ou gesto (Stop & Ask).

## Troca dos dados fictícios

Está bloqueada por decisão: local dos dados, fonte e ano por indicador, como mostrar "sem dado", escala e créditos das bases (ver "Bloqueado por decisão" no `agent_state.md`). Não comece sem a decisão registrada.

Verificação: skill `verificar-no-chrome`, com o passo do mapa.
