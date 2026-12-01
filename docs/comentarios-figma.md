# Comentários do Figma: conferência com o site

Comentários do arquivo original do Design (`haaMnXS0jhXZjXyBKugccp`), lidos pelo MCP em 1º/12/2026. São 74 no total: 73 abertos e 1 resposta, dos quais 12 já estavam resolvidos e se referem ao layout antigo. Quase todos são de annah.paixao (Design). Cada comentário foi localizado no `.fig` pela posição e comparado com o site da PR #17.

Status usado:

- **Ajustado:** o comentário pedia algo que o site não fazia; já foi corrigido.
- **Decidir:** o comentário conflita com o arquivo ou depende de outra decisão.
- **Preenchimento:** diz o que vai num espaço vazio (foto ou ilustração). Serve de guia para quem vai produzir as imagens.
- **Atendido:** o site já faz o que o comentário pede.

## Resumo dos ajustes

Os itens 1 a 7 já foram ajustados no site (PR #17, adendo do ADR-023). O item 8 depende de decisão.

| #   | Onde                                           | O que o Design pediu                                                                                                   | Situação                                               |
| --- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1   | Guia, "O que muda quando um imóvel é tombado?" | Ícone "Sem desapropriação" em "Não é desapropriação!" e ícone "Dono" em "A propriedade continua a mesma".              | Ajustado: os dois ícones estavam trocados.             |
| 2   | Hero, quadrado no canto                        | Ícone de seta que leva ao capítulo 4 ("Levar para matéria 4").                                                         | Ajustado: seta para baixo com link para o capítulo 4.  |
| 3   | Menu no Mobile                                 | Sanduíche até passar o banner; depois o "Menu Guia" com "1/6", "2/6"… conforme a rolagem, que abre o índice ao clicar. | Ajustado.                                              |
| 4   | Índice no Tablet e no Desktop                  | Quando o índice sai da tela, vira o "Menu Guia" flutuante.                                                             | Ajustado.                                              |
| 5   | Estados do índice (componente "Sess")          | Seções lidas em laranja, atual em negrito com ponto maior, futuras em cinza.                                           | Ajustado.                                              |
| 6   | Acordeão do Guia                               | Só o primeiro item começa aberto, nos três tamanhos.                                                                   | Ajustado; todos abrem e fecham nos três tamanhos.      |
| 7   | Teatro, foto de abertura                       | A faixa sob a foto é o lugar do crédito da imagem.                                                                     | Ajustado: a faixa voltou, com o crédito a preencher.   |
| 8   | Capítulo 3, botão "Destroço em Dados"          | Leva para o mapa.                                                                                                      | Feito: leva a `/mapa`, com o aviso de dados fictícios. |

As descrições das pendências também mudaram: os três "logos" do bloco "Quem protege" (Iphan, Fundarpe, Prefeitura) são as silhuetas do Brasil, de Pernambuco e do Recife, e cada espaço vazio diz se ali vai foto ou ilustração. As faixas "Lorem ipsum set" do Teatro são o lugar do crédito de cada foto.

## Decidir

- **Mapa (Capítulo 3):** o Design quer que "Destroço em Dados" leve ao mapa. Decidido pelo responsável em 2026-12-01: o botão leva a `/mapa`, que mantém os dados fictícios com o aviso "DADOS FICTÍCIOS — PROTÓTIPO" visível sem interação, até os dados reais chegarem (ADR-021, adendo da rota final). O visual do mapa não tem frame no Figma; as escolhas estão no adendo, para o Design validar.
- **Botões dos cartões do Teatro no Tablet** (`247:12531`): os três comentários estão um cartão fora do lugar. O botão de "Do apogeu à ruína:" diz "Abrir Por trás das cortinas", o de "O primeiro incêndio:" diz "Abrir Do apogeu à ruína" e o de "O futuro do Valdemar" diz "Abrir O primeiro incêndio". Deve ser sobra de antes de os cartões trocarem de ordem no Tablet. O site leva cada cartão à página do próprio título; o Design confirma.
- **Caminho do tombamento no Tablet e no Mobile** (Guia, Desktop `7:5`): "Ilustração: ajustar para o formato da tela tablet e mobile". É tarefa do Design; o site usa o que está hoje nos frames de cada tamanho e precisa ser atualizado quando a ilustração nova chegar.
- **Teatro, ilustração sem definição** (`275:3181`): "Ilustração: nao sei oq sugerir :P", com a resposta de Raphaella: "o local ta certo?". Sem ação para o site até o Design fechar.

## Página inicial

### Hero

| Comentário                                       | Elemento                     | Status              |
| ------------------------------------------------ | ---------------------------- | ------------------- |
| "Fotografia: Imagem do banner" (Desktop)         | Fundo do Hero                | Preenchimento: foto |
| "Icone: Seta" (Desktop)                          | Quadrado de 60 × 60 no canto | Ajustado (item 2)   |
| "Desenvolvimento: Levar para matéria 4" (Tablet) | Mesmo quadrado, 48 × 48      | Ajustado (item 2)   |

### Menu e índice

| Comentário                                                                                                                                                                                                                                                                                               | Elemento          | Status            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ----------------- |
| "Essa é a visão do menu sanduiche até banner ser ultrapassado… Ao atingir o capítulo 1 ele estará na sua visualização 'Guia'… mudando de '1' para '2' ao alcançar a segunda matéria… expandido se/quando o usuário clicar no ícone. Esse comportamento muda no tablet." (Mobile `7:3`, com imagem anexa) | Botão do menu     | Ajustado (item 3) |
| "Essa é a visão do menu sanduiche até o ultimo item da seção ser ultrapassado… deve ser um componente flutuante na sua visualização 'Guia'… Esse comportamento se mantem no desktop." (Tablet `7:4`, com imagem anexa)                                                                                   | Índice lateral    | Ajustado (item 4) |
| "Seções passadas", "Seção atual", "Seções futuras" (página Componentes, `245:2482`)                                                                                                                                                                                                                      | Estados do índice | Ajustado (item 5) |

### Capítulo 1, "Uma cidade em deterioração"

| Comentário                                                                                                        | Elemento         | Status   |
| ----------------------------------------------------------------------------------------------------------------- | ---------------- | -------- |
| "Erro de prototipo, o botão ao expandir o texto deve mudar seu conteúdo de 'Ler Mais' para 'Ler Menos'." (Tablet) | Botão "Ler Mais" | Atendido |

### Capítulo 2, Guia de Leitura

| Comentário                                                                                                                    | Elemento                                                              | Status                              |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------- |
| "Comportamento de Togle… O primeiro item permanece aberto, nas três quebras" (Tablet `234:848`)                               | Acordeão                                                              | Ajustado (item 6)                   |
| "Fotografia"                                                                                                                  | Imagem do item 1/6, "O que são prédios históricos?" (231 × 332)       | Preenchimento: foto                 |
| "Icone: Deterioração Material"                                                                                                | Cartão "Material ou física"                                           | Atendido                            |
| "Icone: Deterioração no sentido figurado"                                                                                     | Cartão "Figurado"                                                     | Atendido                            |
| "Icone: Segurança do imóvel"                                                                                                  | "Objetiva mais proteção"                                              | Atendido (ícone Proteção do Imóvel) |
| "Ícone: Sem Desapropiação"                                                                                                    | "Não é desapropriação!"                                               | Ajustado (item 1)                   |
| "Ícone: Dono"                                                                                                                 | "A propriedade continua a mesma"                                      | Ajustado (item 1)                   |
| "Ícone: Autorização"                                                                                                          | "Sem autorização, nada acontece"                                      | Atendido                            |
| "Ícone: Indenização"                                                                                                          | "Existe indenização?"                                                 | Atendido                            |
| "Ilustração: Silhueta do Brasil"                                                                                              | Primeiro quadro do bloco "Quem protege" (Federal, Iphan)              | Preenchimento: ilustração           |
| "Ilustração: Silhueta de pernambuco"                                                                                          | Segundo quadro (Estadual, Fundarpe)                                   | Preenchimento: ilustração           |
| "Ilustração: Silhueta de recife"                                                                                              | Terceiro quadro (Municipal, Prefeitura)                               | Preenchimento: ilustração           |
| "Ilustração: Pensei em um prédio, largo e alto com danos materiais. No chão, uma pessoa com um pequeno rolo de tinta na mão…" | Imagem de 837 × 268, sob "Proprietários e moradores precisam manter…" | Preenchimento: ilustração           |
| "Ilustração: Ajustar para o formato da tela tablet e mobile"                                                                  | Caminho do tombamento                                                 | Decidir (Design)                    |

### Capítulo 3, "O que está por trás das ruínas?"

| Comentário                                    | Elemento                  | Status           |
| --------------------------------------------- | ------------------------- | ---------------- |
| "Desenvolvimento: Levar para o mapa" (Tablet) | Botão "Destroço em Dados" | Decidir (item 8) |

### Capítulo 4, "Três histórias uma mesma cidade"

| Comentário                                | Elemento          | Status   |
| ----------------------------------------- | ----------------- | -------- |
| "Levar para a página do teatro" (Tablet)  | Cartão do Teatro  | Atendido |
| "Levar para a página do casarão" (Tablet) | Cartão do Casarão | Atendido |
| "Levar para a página da igreja" (Tablet)  | Cartão da Igreja  | Atendido |

### Capítulos 5 e 6

| Comentário                                    | Elemento                                                         | Status                    |
| --------------------------------------------- | ---------------------------------------------------------------- | ------------------------- |
| "Ilustração: Pessoas ganhando chave de casas" | Cap. 5, imagem ao lado da fala de João Paulo (381 × 156)         | Preenchimento: ilustração |
| "Fotografia"                                  | Cap. 6, imagem de "Preservar é manter a cidade viva" (719 × 268) | Preenchimento: foto       |

## Casarão da Várzea (Desktop `257:439`)

| Comentário                                                                                          | Elemento                                                                 | Status                    |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------- |
| "Fotografia do casarão"                                                                             | "Villa Therezinha: um século de transformações" (346 × 382)              | Preenchimento: foto       |
| "Ilustração da fachada odontológica"                                                                | Hospital Odontológico Magitot, imagem de cima (346 × 164)                | Preenchimento: ilustração |
| "Ilustração da campanha política"                                                                   | Hospital Odontológico Magitot, imagem de baixo (346 × 164)               | Preenchimento: ilustração |
| "Fotografia"                                                                                        | "Do incêndio ao abandono" (346 × 402)                                    | Preenchimento: foto       |
| "Fotografia"                                                                                        | "Primeira ilusão de restauração" (346 × 623)                             | Preenchimento: foto       |
| "Ilustração"                                                                                        | Galeria do Movimento, imagem da esquerda (110 × 315)                     | Preenchimento: ilustração |
| "Fotografia"                                                                                        | Galeria do Movimento, imagem do centro (628 × 315)                       | Preenchimento: foto       |
| "Ilustração"                                                                                        | Galeria do Movimento, imagem da direita (110 × 315)                      | Preenchimento: ilustração |
| "Ilustração: Pensei em uma placa com o nome do movimento, em tom de protesto e movimentação social" | Ao lado de "Foi neste mesmo ano que surgiu o Movimento…" (457 × 416)     | Preenchimento: ilustração |
| "Fotografia"                                                                                        | "As marcas da deterioração" (346 × 374)                                  | Preenchimento: foto       |
| "Ilustração"                                                                                        | "Uma decisão judicial sem restauração" (450 × 138)                       | Preenchimento: ilustração |
| "Ilustração"                                                                                        | "Um Mercado Público Cultural para a Várzea", imagem de cima (346 × 282)  | Preenchimento: ilustração |
| "Fotografia"                                                                                        | "Um Mercado Público Cultural para a Várzea", imagem de baixo (346 × 300) | Preenchimento: foto       |
| "Ilustração: planejamento e estudos"                                                                | "Estudos e projetos para o restauro" (346 × 338)                         | Preenchimento: ilustração |
| "Fotografia"                                                                                        | "O que esperar do futuro do Casarão?", imagem de cima (346 × 347)        | Preenchimento: foto       |
| "Ilustração: Porta retrato com a foto do casarão"                                                   | "O que esperar do futuro do Casarão?", imagem de baixo (346 × 369)       | Preenchimento: ilustração |

## Igreja São José do Ribamar (Desktop `275:3183`)

| Comentário                                                             | Elemento                                                            | Status                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------- |
| "Ilustração do lugar"                                                  | "A origem de um templo construído por trabalhadores" (346 × 466)    | Preenchimento: ilustração |
| "Fotografia: Fachada da igreja"                                        | Imagem junto de "O significado de Ribamar e as origens contestadas" | Preenchimento: foto       |
| "Ilustração que relacione esse descritivo das estruturas com as datas" | "A estrutura da Igreja" (457 × 338), ao lado das datas 1752 e 1778  | Preenchimento: ilustração |
| "Ilustração de ruinas"                                                 | "O processo de deterioração" (346 × 281)                            | Preenchimento: ilustração |

## Teatro Valdemar de Oliveira

### Abertura (Desktop `187:73`, Tablet `247:12531`)

| Comentário                                                                                                  | Elemento                                                          | Status                                        |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------- |
| "Fotografia: Teatro Valdemar"                                                                               | Foto de abertura (541 × 514)                                      | Preenchimento: foto                           |
| "Creditos da imagem"                                                                                        | Faixa sob a foto de abertura (541 × 88)                           | Ajustado (item 7)                             |
| "Ilustração: Ruinas"                                                                                        | Faixa de imagem sob a foto de abertura (362 × 68)                 | Preenchimento: ilustração                     |
| "Fotografia: Valdemar de Oliveira"                                                                          | Imagem ao lado de "Localizado na Praça Oswaldo Cruz…" (362 × 406) | Preenchimento: foto                           |
| "Creditos da imagem"                                                                                        | Faixa sob essa imagem (142 × 43, hoje "Lorem ipsum set")          | Preenchimento: crédito da foto                |
| "Desenvolvimento: Abrir o card, desenhado abaixo nas suas respectivas versões e correspondências." (Tablet) | Cartões de depoimento                                             | Atendido                                      |
| "Abrir a página 'Por trás das cortinas'", "'Do apogeu à ruina'" e "'O primeiro incendio'" (Tablet)          | Botões dos cartões das subpáginas                                 | Decidir (comentários um cartão fora do lugar) |
| "Ilustração: nao sei oq sugerir :P" e resposta "o local ta certo?"                                          | Área solta no frame do Teatro                                     | Decidir (Design)                              |

### Subpáginas

| Comentário                                                         | Elemento                                                     | Status                    |
| ------------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------- |
| "Ilustração: chamas" (O primeiro incêndio, Mobile `267:1131`)      | Imagem de "A noite em que o teatro foi tomado pelo fogo"     | Preenchimento: ilustração |
| "Ilustração: Deterioração" (Do apogeu à ruína, Desktop `270:1613`) | Primeira imagem (442 × 442), ao lado de "No novo milênio…"   | Preenchimento: ilustração |
| "Ilustração" (Do apogeu à ruína, Mobile `270:1658`)                | Imagem perto de "O abandono e as promessas de revitalização" | Preenchimento: ilustração |

## Comentários resolvidos (layout antigo)

Doze comentários de 9/11 foram resolvidos em 27/11 e apontam para posições do layout anterior do Guia. Pediam ilustrações (lupa e prédio, martelo de tribunal, livro, calendário, ícone de atenção, o caminho de pedra que liga as etapas do tombamento) e os ícones Proteção do Imóvel, Propriedade, Dono, Autorização e Indenização. O caminho e os ícones aparecem no redesenho. A distribuição dos ícones nesses comentários antigos confirma o item 1: Propriedade ia em "Não é desapropriação!" e Dono em "A propriedade continua a mesma".
