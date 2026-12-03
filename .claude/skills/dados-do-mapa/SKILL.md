---
name: dados-do-mapa
description: "Mantém o Mapa dos Dados do Vestígios (/mapa): indicador, camada de pontos, painel, cartão e atualização dos dados reais. Use quando pedirem mudança no mapa ou quando chegarem dados novos."
---

# Dados do mapa

O mapa está no ADR-021 e nos adendos dele em `.memory/decisions.md` (o de 2026-12-02 trocou os dados fictícios pelos reais). Não há frame do Figma para a tela inteira: só Marcador, Filtro e Botões vêm do protótipo, e o resto segue os adendos.

## Onde fica cada coisa

- Página: `src/pages/Mapa.tsx`, a única que importa `src/dados/`. Ela projeta os prédios das histórias com a mesma Mercator da base.
- Seção: `src/components/sections/MapaDosDados.tsx`, último bloco da página (não há lista abaixo dele). Mapa: `MapaInterativo` com `useVistaMapa` (zoom e gesto). Marcadores: `MarcadorPredio`, com cor e forma em `COR_SITUACAO`.
- Tipos em `src/types/mapa.ts`; textos e prédios das histórias (`historiasNoMapa`, `bairrosCentro`) em `src/content/mapa.ts`, inclusive as frases com valor, que são funções.
- Dados: `src/dados/mapa-base.json` (`node scripts/gerar-mapa-base.mjs <bairros.geojson> <recursos-hidricos.geojson>`) e `src/dados/mapa-dados.json` (`node scripts/gerar-dados-mapa.mjs <bairros_recife.csv> <imoveis.csv> <licencas_ruas.csv>`). Os CSVs saem do pipeline em Python do grupo (`src/fase1_bairros_recife.py`, `src/fase2_imoveis.py` e `src/fase2_licencas_por_rua.py`, com README e `data/SOURCES.md` próprios).

## Camadas

- **A. Domicílios vagos (%)** e **B. variação da população 2010→2022 (%)**, nos 94 bairros: coroplético. A usa quebras naturais (Jenks, calculadas no script); B usa quebras fixas em −10, 0 e +10, com rampa divergente. As rampas estão em `CLASSES` e foram conferidas com o validador da skill `dataviz`.
- **D. Vistorias de risco da Defesa Civil**, por rua, só no Centro: círculo de área proporcional ao número de vistorias. Nunca "este prédio".
- **E. Licenças da Prefeitura**, por rua e situação, só no Centro: quadrado branco (alvará) ou azul (habite-se ou aceite-se), no meio da rua. O lote nunca é publicado: com o nome da rua, ele identifica o imóvel.
- **Prédios das histórias:** marcador escuro que abre um cartão com `Botao` para a página. Sem logradouro registrado, a localização fica `pendente(...)` e o marcador não aparece.

## Receitas

- **Indicador novo:** id em `IdIndicador`, campo em `IndicadoresBairro`, coluna no script, classes em `CLASSES` validadas, textos em `src/content/mapa.ts`, fonte em `docs/fontes.md` e classificação em `docs/metodologia.md`. Taxa vai em coroplético; contagem, em círculo de área.
- **Camada de pontos nova:** situação em `SituacaoPonto` com cor e forma em `COR_SITUACAO` (cor nunca sozinha), item na legenda, interruptor com `Filtro` e `aria-pressed`, cartão na seção.
- **Dados atualizados:** rode o pipeline, depois os dois scripts, e confira os totais no terminal antes de commitar.
- **Painel novo sobre o mapa:** marque com `data-sobreposicao`, para o gesto não começar nele.

## Regras que não mudam

- Um dedo rola a página e dois dedos movem e aproximam o mapa. Não prenda a rolagem.
- O cartão recebe o foco ao abrir e devolve ao fechar. Marcador tem área de toque de 44 px.
- Legenda em texto também no Mobile; a cor nunca é o único sinal.
- Todo indicador mostra o ano; bairro sem dado fica "Sem dado", nunca com valor imputado.
- O SVG é `aria-hidden`: o leitor de tela só tem os marcadores, o cartão e o ranking, que abaixo do `lg` fica recolhido na legenda (risco registrado no `agent_state.md`).
- Nada de biblioteca de mapa, gráfico ou gesto (Stop & Ask).

Verificação: skill `verificar-no-chrome`, com o passo do mapa.
