# Metodologia

> **Esqueleto.** Conteúdo a ser escrito pela equipe de Jornalismo, com apoio de Computação para os métodos de dados. Este documento vira a página de metodologia do site. Nada aqui pode ser inventado: o que ainda não existe fica marcado `[pendente]`.

## Definição operacional de deterioração

`[pendente: equipe de Jornalismo]`

O que conta como "deterioração" nesta reportagem, com quais indicadores observáveis.

## Recortes

- **Territorial:** `[pendente]` (quais bairros ou áreas compõem o "Centro do Recife" neste trabalho, e por quê).
- **Temporal:** `[pendente]`.
- **Unidade de agregação dos mapas:** `[pendente]` (registrar também em `.memory/decisions.md`).
- **Método de classificação dos mapas:** `[pendente]`.

## Fontes

Lista completa e estatuto de cada fonte em [`fontes.md`](./fontes.md).

`[pendente]`: resumo das bases principais e de como foram obtidas.

## Tratamento dos dados

`[pendente]`: limpeza, cruzamentos e cálculos. Scripts de tratamento ficam em `scripts/` e registram a origem do arquivo bruto.

## Limitações

`[pendente]`

## O que não foi possível apurar

`[pendente]`

## Mapa dos Dados (`/mapa`)

Escrito por Computação a partir do pipeline de dados do grupo (repositório à parte, com README e `data/SOURCES.md`); a revisar pelo Jornalismo. Decisões no ADR-021 (adendo de 2026-12-02). Fontes em [`fontes.md`](./fontes.md) (`ibge-censo-*`, `pcr-*`).

### Camadas e recorte

- **A. Domicílios vagos (%)**, nos 94 bairros: domicílios particulares vagos ÷ domicílios particulares (variáveis `V0009` e `V0003` dos agregados por bairro do Censo 2022, IBGE). Data de referência: 31/07/2022.
- **B. Variação da população 2010→2022 (%)**, nos 94 bairros. 2022: agregado por bairro do IBGE (`V0001`). 2010: soma dos setores do universo de 2010, cada um atribuído ao bairro de 2023 da Prefeitura que contém o seu ponto interno. O cartão mostra também a população de 2010 e a de 2022 em números absolutos.
- **D. Vistorias de risco da Defesa Civil**, só em Recife, Santo Antônio, São José e Boa Vista: atendimentos de 2020 a 2024 de imóvel com danos ou risco com grau R3 ou R4, e desabamentos de imóvel com qualquer grau. A fonte anonimiza o número do imóvel (um registro de 2023 traz dígitos colados ao nome da rua, que o script tira); por isso o ponto é o meio da rua, e as vistorias são somadas por rua dentro do bairro. A mesma rua chega escrita de vários jeitos (com ou sem o tipo de via, com esquina): o script junta as vistorias que caem no mesmo ponto do logradouro e usa o nome mais frequente. Cada vistoria conta uma vez.
- **E. Licenciamento da Prefeitura**, só nos mesmos quatro bairros: processos de obra deferidos. Alvará de construção ou reforma, alteração durante a obra e renovação de alvará viram "alvará de obra"; habite-se e aceite-se viram "habite-se ou aceite-se" (obra concluída e regularizada; o habite-se também vale para construção nova). Cada imóvel entra na situação do seu processo mais recente, e os imóveis da mesma rua e situação viram um ponto só, no meio do trecho do logradouro dentro do bairro (o mesmo ponto das vistorias). A fonte traz a coordenada do lote, mas lote e nome da rua juntos identificam o imóvel: o lote, o número do endereço e o requerente não são publicados. Quando alvará e habite-se caem na mesma rua, os dois marcadores ficam lado a lado, 22 px para cada lado do ponto.
- **Unidade:** bairro (94, Prefeitura 2023). Os 94 bairros da Prefeitura casam um a um com os 94 bairros do IBGE no Recife.
- **Sem dado:** bairro sem o valor publicado fica "Sem dado" e nunca recebe valor imputado. Na base gerada em 2026-12-02, nenhum bairro está nessa situação.

### Classificação

- **A: quebras naturais (Jenks), 4 classes** (9,8%, 12,4% e 15,4%). Com o dado real, os quartis explicavam 80% da variância entre bairros (GVF 0,80) e misturavam na classe mais alta 24 bairros de 13,6% a 22,2%; as quebras naturais explicam 90% (GVF 0,90) e separam os 13 bairros acima de 15,4%. Rampa sequencial de um só matiz.
- **B: quebras fixas em −10%, 0 e +10%**, 4 classes (31, 33, 9 e 21 bairros). Os quartis punham o zero dentro de uma classe; com o zero como quebra, o matiz diz se o bairro perdeu ou ganhou moradores. Rampa divergente sem classe neutra: nenhum cinza entre os tokens fica distante o bastante do tom claro de perda e da cor da água ao mesmo tempo.
- Contagem (vistorias por rua) vira círculo de área proporcional, nunca cor de área.

### Limitações

- **Contagem bruta.** O círculo mostra o número de vistorias da rua, sem dividir pelo tamanho dela: ruas mais longas tendem a somar mais.
- **Falácia ecológica.** O Censo descreve o conjunto dos domicílios e moradores de cada bairro, não cada prédio. Uma rua com muitas vistorias num bairro com muitos domicílios vagos não prova que os prédios vagos são os que estão em risco.
- **Momentos diferentes.** Censo em 31/07/2022 (e 2010); vistorias encontradas de 11/2021 a 08/2024 nos arquivos de 2020 a 2024; licenças de 08/2015 a 06/2026.
- **Risco não é abandono.** A vistoria depende de alguém chamar a Defesa Civil; várias vistorias da mesma rua podem ser do mesmo prédio, e prédios que ninguém reportou não aparecem. Os graus R1 a R4 não são definidos no dicionário da fonte, e o cartão diz isso: confirmar a escala com a Defesa Civil. Desabamento é um tipo de ocorrência, mostrado à parte dos graus. Falta confirmar se todo atendimento filtrado foi uma vistoria no local.
- **Arquivos da Defesa Civil de 2020 e 2022.** Vêm com as colunas deslocadas e sem os acentos; o pipeline corrige isso. Em 2022, "Recife" no campo Bairro aparece em 420 vistorias de imóvel e parece o nome da cidade: as que não acham a rua no bairro Recife ficam fora do mapa (24 registros ao todo). A camada conta a menos, mas não põe ponto no bairro errado.
- **Licenciamento parcial.** Só processos 100% digitais; obras em papel, antigas ou irregulares não aparecem. Alvará é autorização e não prova que a obra aconteceu. Os nomes de rua vêm da fonte, sem acento; o script escreve por extenso o tipo de via abreviado e ajusta as maiúsculas.
- **Números pequenos.** Santo Antônio tem 447 moradores e 324 domicílios particulares: os +56,8% de 2010 a 2022 são +162 pessoas, e os 22,2% de vagos são 72 domicílios. Por isso o cartão mostra os números absolutos.
- **Atribuição de 2010.** Em cinco bairros a população de 2010 muda mais de 5% se contada pelo nome de bairro que o IBGE usava em 2010 em vez do ponto interno: Caçote (−15%), Tejipió (−10%), Coqueiral (+9%), Brasília Teimosa (−6%) e Areias (+5%). Nesses bairros a variação depende da atribuição.
- **Prédios das histórias.** O marcador fica no meio do logradouro citado na história (base de logradouros da Prefeitura), não no lote. A Igreja São José do Ribamar usa a coordenada informada pelo responsável (`coordenada-ribamar-2026`), na esquina da Rua São José do Ribamar com a Rua Coração de Maria, no bairro São José; o Jornalismo confirma a origem.

### Tratamento

`scripts/gerar-mapa-base.mjs` projeta bairros e água (Mercator, `d3-geo`) e grava os parâmetros da projeção; `scripts/gerar-dados-mapa.mjs` lê as saídas do pipeline (`outputs/bairros_recife.csv` e `data/processed/imoveis.csv`), calcula as quebras de A, agrega vistorias por rua e licenças por lote e projeta os pontos com a mesma Mercator. O pipeline está documentado no README dele (`src/fase1_bairros_recife.py`, `src/ingest_defesa_civil.py`, `src/fase2_imoveis.py`).

## Direito de resposta

Registro de quem foi procurado em [`direito-de-resposta.md`](./direito-de-resposta.md).
