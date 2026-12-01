# Fila do redesenho (Figma de 2026-12-01)

> Lida e atualizada pelo agente `implementador-figma` (ADR-023). Uma unidade por vez, na ordem; marque `[~]` ao começar e `[x]` ao terminar, com o commit. Problema que trave a unidade: `[!]` e o motivo em uma linha.

## Fontes do redesenho

- `figma/Vestigio — Deterioração do Recife.fig`: cópia local de 2026-12-01 (fora do Git). Extraia com `node scripts/fig-extrair.mjs` → `figma/extraido/` (canvas, imagens, blobs).
- `figma/prototipo/*.png`: exportações 1x dos frames (tabela abaixo). Algumas vêm com fundo transparente; a cor de fundo sai do `fig-no`.
- `figma/Vestigio — Deterioração do Recife/*.png`: componentes (Menu Navegação, Botões, Acordeon, Texto expandido, Pendência de apuração, Menu páginas internas, Selo, Filtro, Aba, Marcador).
- Ferramentas: `scripts/fig-no.mjs` (medidas e textos), `scripts/fig-svg.mjs` (vetor → SVG), `scripts/comparar-tela.mjs` (Chrome headless: Figma | site | diferença).
- Página `2:2` "📐 Prototipação". Ilustrações soltas na página `0:1`; componentes na `2:3`.

## Página principal (`/`), frame `275:3180` "Main"

| Unidade                                  | Desktop 1024                                          | Tablet 768                                          | Mobile 360                                                 |
| ---------------------------------------- | ----------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------- |
| Hero                                     | `2:57` · `Hero Section-2.png`                         | `189:688` · `Hero Section-1.png`                    | `189:694` · `Hero Section.png`                             |
| Cap. 1 "Uma cidade em deterioração"      | `189:591` · `1ª Matéria-2.png`                        | `189:754` · `1ª Matéria-1.png`                      | `217:535` · `Uma cidade em deterioração.png`               |
| Quebra poética                           | `217:685` · `Quebra poética-2.png`                    | `245:1567` · `Quebra poética-1.png`                 | `245:1579` · `Quebra poética.png`                          |
| Cap. 2 Guia de Leitura                   | `35:612` · `Guia de Leitura-2.png`                    | `234:848` · `Guia de Leitura-1.png`                 | `241:159` · `Guia de Leitura.png`                          |
| Cap. 3 "O que está por trás das ruínas?" | `245:1732` · `O que está por trás das ruínas_.png`    | `138:168` · `Frame-18.png`                          | `245:1726` · `O que está por trás das ruinas.png`          |
| Cap. 4 "Três histórias uma mesma cidade" | `247:16323` · `Três histórias uma mesma cidade-2.png` | `247:16254` · `…-1.png`                             | `247:16361` · `Três histórias uma mesma cidade.png`        |
| Cap. 5 "Quem pode mudar esse cenário?"   | `247:16541` · `Quem pode mudar esse cenário-4.png`    | `275:4178` · `…-2.png`                              | `275:4248` · `Quem pode mudar esse cenário.png`            |
| Cap. 6 "O futuro que queremos"           | `275:4858` · `Quem pode mudar esse cenário-5.png`     | `275:6806` · `…-3.png`                              | `275:7890` · `…-1.png`                                     |
| Rodapé                                   | `275:9333` · `Hero Section-3.png`                     | `278:546` · `01 • Fluxo editorial — Tablet 768.png` | `278:494` · `01 • Fluxo editorial — Mobile 360.png`        |
| Menu mobile aberto                       | —                                                     | —                                                   | `217:508` · `Menu Navegação - Mobile.png`; botão `217:348` |

Página inteira: `7:5` (Desktop), `7:4` (Tablet), `7:3` (Mobile); visão geral em `Main.png`.

## Páginas das histórias

Rotas decididas no ADR-023: `/historias/<slug>`.

| Página                                                               | Desktop 1024                   | Tablet 768                          | Mobile 360                          |
| -------------------------------------------------------------------- | ------------------------------ | ----------------------------------- | ----------------------------------- |
| Casarão da Várzea `/historias/casarao-da-varzea`                     | `257:439` · `Frame-3.png`      | `257:440` · `Frame-4.png`           | `257:441` · `Frame-5.png`           |
| Igreja São José do Ribamar `/historias/igreja-sao-jose-do-ribamar`   | `275:3183` · `Frame.png`       | `275:3285` · `Frame-1.png`          | `275:3371` · `Frame-2.png`          |
| Teatro Valdemar de Oliveira `/historias/teatro-valdemar-de-oliveira` | `187:73` · `Teatro - Desk.png` | `247:12531` · `Teatro - Tablet.png` | `247:14364` · `Teatro - Mobile.png` |
| …/por-tras-das-cortinas                                              | `257:424` · `Frame-6.png`      | `267:984` · `Frame-14.png`          | `267:880` · `Frame-10.png`          |
| …/o-primeiro-incendio                                                | `267:1063` · `Frame-7.png`     | `267:1195` · `Frame-15.png`         | `267:1131` · `Frame-11.png`         |
| …/do-apogeu-a-ruina                                                  | `270:1613` · `Frame-8.png`     | `270:1705` · `Frame-16.png`         | `270:1658` · `Frame-12.png`         |
| …/o-futuro-do-valdemar                                               | `274:2177` · `Frame-9.png`     | `274:2290` · `Frame-17.png`         | `274:2232` · `Frame-13.png`         |

A Igreja do Ribamar repete a seção "Do movimento ao sumiço" no Desktop: implemente uma vez e anote para o Design.

## Fila

- [x] 1. Tokens do redesenho: cores, tipos e espaços novos dos frames acima (variáveis do `.fig` e valores soltos) em `tokens.css` e `DESIGN_SYSTEM.md`. Sem variável nova no `.fig`; 6 cores soltas, 4 tamanhos, 2 entrelinhas e 1 sombra. Espaços fora da escala saem em múltiplos do Tailwind (sem token). Valores de uso único entram com a seção.
- [x] 2. Hero e navegação (índice lateral do Desktop/Tablet, menu sanduíche do Mobile). `HeroSection` refeito (logo, título, subtítulo, quadrado do canto como `EspacoReservado`), `IndiceMateria` (variantes lateral e gaveta) e `MenuMobile` (botão fixo, gaveta com véu de 40%). A Navbar antiga saiu da `/` (fica no `/prototipo/mapa` até a unidade 15). Altura: 1024 −1px, 768 −1px, 360 0px; títulos em Newsreader ~13% mais largos que no Figma (ver notas).
- [x] 3. Cap. 1 "Uma cidade em deterioração". Seção `UmaCidadeEmDeterioracao` com o índice lateral (Desktop/Tablet), `RotuloCapitulo`, texto do Figma (substitui a 1ª Matéria antiga na `/`), "Ler Mais"/"Ler Menos" do componente Texto expandido no Tablet e Mobile (`Botao` ganhou versão `<button>` e `tamanho="tablet"`) e a ilustração da fachada espelhada, como no frame. Altura: 1024 +3px, 768 0px, 360 +5px (o Mobile mostra a 23ª linha inteira em vez de cortá-la).
- [x] 4. Quebra poética. Poema com o texto e as quebras do Figma, papel rasgado (textura WebP; no Mobile, girado 90° e exportado na vertical) e ilustração do poste. Altura 0px nos três breakpoints; no Desktop o papel sobe 20px sobre o Cap. 1, como no frame (sem recorte).
- [x] 5. Cap. 2 Guia de Leitura. Os seis capítulos refeitos com o texto do Figma (U+2028 do frame viram quebras só nos breakpoints que as têm), `CapituloGuia` como acordeão (botão "Expandir / Recolher" com a seta do `.fig`), caminho do tombamento (estrada em degradê recortada pelo vetor, WebP girado 90°, só no Desktop), foto da demolição e "Pendência de apuração" com o texto final (12px no Mobile). Altura: 1024 −3px, 768 +11px, 360 +10px; restam a foto ausente (quadriculado vira `EspacoReservado`) e o recorte da foto (ver notas).
- [x] 6. Cap. 3 "O que está por trás das ruínas?". Seção `OQueEstaPorTrasDasRuinas` em `rio/700`, com a faixa de papel rasgado do topo (WebP), o prédio em traço (WebP com alfa, transbordando à direita como no frame) e o botão "Destroço em Dados" (tema E; Tablet no Mobile, Desktop a partir do Tablet). Altura: 1024 −2px, 768 −1px, 360 0px.
- [x] 7. Cap. 4 "Três histórias uma mesma cidade". Seção `TresHistoriasUmaMesmaCidade` com as rachaduras do fundo compostas do `.fig` (máscara sobre `#e0e0e0`/`#cdcdcd` a 56%, uma WebP por breakpoint), `CartaoHistoria` (cartão inteiro é link para `/historias/<slug>`, hover troca a variante como no Figma) e carrossel com rolagem nativa e pontos no Mobile. Altura: 1024 −1px, 768 0px, 360 0px.
- [x] 8. Cap. 5 "Quem pode mudar esse cenário?". Seção `QuemPodeMudarEsseCenario` em `verde/100`, com o papel rasgado da abertura composto do `.fig` (girado, 81%, com a sombra do frame; uma WebP por breakpoint), os quatro cartões dos instrumentos, a cifra e as quatro imagens quadriculadas como `EspacoReservado`. Altura: 1024 +3px, 768 +1px, 360 +7px.
- [x] 9. Cap. 6 "O futuro que queremos para a cidade". Seção `OFuturoQueQueremos` com os cinco blocos do frame, o vaso de flores e o poste de duas luminárias em traço (WebP com alfa exportadas do vetor; o vaso transborda à direita e é cortado pela seção, como no frame) e as seis imagens quadriculadas como `EspacoReservado`. Altura: 1024 −1px, 768 0px, 360 −4px.
- [ ] 10. Rodapé.
- [ ] 11. Página do Casarão da Várzea.
- [ ] 12. Página da Igreja São José do Ribamar.
- [ ] 13. Página do Teatro Valdemar de Oliveira (abertura).
- [ ] 14. Subpáginas do Teatro (quatro).
- [ ] 15. Limpeza: remover da página inicial as seções antigas que o redesenho substituiu e componentes sem uso.

## Notas para o Design e o Jornalismo

(O agente acrescenta aqui o que o Figma não define, divergências e textos sem confirmação.)

- **Newsreader mais larga que no Figma (todas as unidades):** o Figma aplica o eixo de tamanho óptico da Newsreader variável (mais estreita em 36–64px); o `@fontsource/newsreader` instalado é estático, então os títulos ficam ~13% mais largos e algumas linhas quebram diferente. Corrigir exige `@fontsource-variable/newsreader` (dependência nova, decisão do responsável).
- **Hero:** o subtítulo do Figma começa com "O Conheça as histórias…" (provável erro de digitação), transcrito literalmente. O quadrado de 60/48/36px no canto do Hero e o fundo são quadriculado (foto ausente): `pendente`.
- **Menu Mobile:** o botão sanduíche está `FIXED` no Figma, então fica fixo na tela; a gaveta abre da esquerda (0,25 s, curva [0, 0, 0,58, 1]) com véu preto de 40% que fecha ao clicar fora, como o overlay do protótipo; Esc também fecha. Item ativo: o Figma só mostra o 01; o ativo muda com o clique (não segue a rolagem).
- **Índice lateral (Desktop/Tablet):** no Figma ele só existe dentro do frame do Cap. 1 e não é fixo; entra estático na coluna do Cap. 1 (unidade 3).
- **Cap. 1:** a ilustração da fachada é PNG com alfa usado como máscara sobre retângulo `#3b424b` (Desktop/Tablet) e `#454c54` (Mobile); foi exportada já colorida em `#3b424b` e, no Mobile, a 95% de opacidade (dá `#454c54` sobre `#f8f8f8`). "Ler Mais" troca de estado sem animação (`INSTANT_TRANSITION` no Figma). A citação de Jorge de Souza e os subtítulos da 1ª Matéria antiga não aparecem no frame novo e saíram da `/` (o conteúdo continua em `pagina-inicial.ts` até a unidade 15).
- **Guia de Leitura:** só o 1/6 é instância do componente Acordeon com interação; os seis têm o mesmo botão, então os seis abrem e fecham (começam abertos, como nos frames). A troca do Figma é `SMART_ANIMATE` de altura (0,35 s); altura não pode ser animada (orçamento), então o corpo aparece com opacidade e a seta vira com `transform`, na mesma curva. No Mobile o 4/6, o 5/6 e o 6/6 não têm botão no frame e ficam sempre abertos; aberto, o botão do Mobile fica onde o frame o põe (fim da lista no 1/6, depois dos cartões no 2/6, antes do quadro "A proteção começa…" no 3/6). No Desktop o frame corta o texto de três mudanças do 3/6 em 380px ("demoliç", "limites de", "propriet"); o site mostra o texto inteiro com as mesmas quebras, passando da coluna. O Mobile alterna a entrelinha da primeira etapa (100%) e das demais (150%), e o espaço entre marcador e texto muda por capítulo (8, 12, 12, 12, 22, 22px): reproduzido. "tombado?" está em Work Sans SemiBold no frame e saiu em Bold (o tipo `TrechoFormatado` só tem negrito). Os ícones das mudanças e dos cartões, a imagem do 1/6, os três logos e a imagem do 4/6 são quadriculado no Figma: `EspacoReservado`.
- **Foto da Rua da Guia:** o crédito exibido no frame é "AC Demolidora"; o tipo `Imagem` leva esse crédito e acervo, com licença "uso autorizado, confirmado pelo responsável em 2026-12-01" (Jornalismo: registrar a licença em `docs/fontes.md`). O recorte do Figma varia por breakpoint (mais à direita no Tablet e no Mobile); o site usa `object-cover` centrado.
- **Textos do Figma com grafia a conferir (transcritos literalmente):** "Processo em tramite" (sem acento), "só no bairro de Santo Antônio…" (minúscula) e "Segundo a defesa civil em 2026" (o texto antigo dizia "Defesa Civil em 2025").
- **Cap. 3:** o botão "Destroço em Dados" só tem hover no Figma, sem destino; entra com a aparência e o hover do botão, sem ação nem foco (vira link quando o Design indicar o destino). O travessão do rótulo é branco neste capítulo, como no frame.
- **Cap. 4:** o rótulo do botão dos cartões é "Conheça sua História" no `.fig` (propriedade do componente nos três breakpoints e PNG do Tablet), mas as PNGs do Desktop e do Mobile mostram "Começar a leitura"; ficou o texto do `.fig` (Design: confirmar). O hover do cartão é a variante `Property 1=Hover` (fundo `#445a7c`, título branco 30px, botão com borda branca), troca sem transição como no protótipo; o cartão inteiro é o link. O desfoque de fundo de 4px dos cartões não foi aplicado (as rachaduras por trás são claras e o efeito não aparece). No Mobile o terceiro cartão não recebeu no Figma o azul dos outros (título `#1b1f24`, botão do tema A com borda `#2a2118`): reproduzido. Os pontos do carrossel acompanham a rolagem (o Figma só mostra o primeiro ativo); sem snap nem autoplay. As rotas `/historias/*` ainda não existem e caem no redirecionamento para `/` até as unidades 11 a 14.
- **Cap. 5 (Jornalismo, bloqueia o fechamento):** "R$ 346.000.000" aparece no frame sem ano de referência (regra editorial 5); a pendência já está em `docs/fontes.md` ("Informar fonte e ano de referência"). A fala de João Paulo e a estimativa de 23 a 30 mil moradores também dependem dos registros já listados lá. Transcrito como no Figma: "Desapropiação" (sic) e o negrito que para em "Preservaçã" (o "o" final fica regular no frame). O "Ou" do segundo instrumento é Regular no frame e saiu no peso dos outros (Medium), porque o tipo de texto só tem negrito.
- **Cap. 6:** a posição horizontal do vaso guardada no `.fig` não bate com a PNG (o auto-layout não foi recalculado); o site segue a PNG (vaso a 811/610/262px da borda nos três breakpoints). O vaso do Desktop é o mesmo desenho do Tablet/Mobile um pouco mais estreito (228 × 596 contra 0,41 de proporção); entra a mesma WebP esticada em cada tamanho do frame. A entrelinha do texto corrido usa 23px (16px) e 26px (18px), como o Figma arredonda os 145%; sem isso, o Mobile sobrava 17px. No Tablet o título "Moradia e reocupação: exemplos possíveis" quebra antes de "exemplos" no frame, mas caberia numa linha no navegador: largura máxima de 640px só no Tablet para manter a quebra. "Revitalizar sem expulsar": o Figma quebra o 1º parágrafo uma palavra antes ("exige / cuidado") nos três breakpoints; o site quebra pela largura da caixa (388px), sem mudar a altura. Textos transcritos como no Figma: "pensar no futuro de Recife" (sem artigo, enquanto o resto diz "do Recife") e "pressão sob os preços" (provável "sobre"). Jornalismo: "ocupado desde 2021 por 120 famílias", o programa Morar Bem PE e o chamamento público precisam de fonte em `docs/fontes.md`.
