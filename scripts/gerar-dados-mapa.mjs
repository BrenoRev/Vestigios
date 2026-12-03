/*
 * Gera src/dados/mapa-dados.json: os indicadores dos 94 bairros, as vistorias
 * da Defesa Civil e as licenças da Prefeitura por rua, com os pontos
 * já projetados no viewBox de src/dados/mapa-base.json.
 *
 * Entradas, saídas do pipeline do grupo (repositório à parte, com README e
 * data/SOURCES.md):
 * - outputs/bairros_recife.csv, de src/fase1_bairros_recife.py: Censo 2022 e
 *   2010 do IBGE (agregados por bairro de 2022 e universo por setor de 2010).
 * - data/processed/imoveis.csv, de src/fase2_imoveis.py: "Registro de
 *   atendimentos da Defesa Civil" 2020 a 2024 e "Licenciamento Urbanístico",
 *   ambos de dados.recife.pe.gov.br, geocodificados.
 * - outputs/licencas_ruas.csv, de src/fase2_licencas_por_rua.py: o meio do
 *   logradouro de cada lote licenciado, na base de logradouros da Prefeitura.
 *   O lote em si não é publicado: com o nome da rua, ele identifica o imóvel.
 *
 * Uso: node scripts/gerar-dados-mapa.mjs caminho/bairros_recife.csv caminho/imoveis.csv caminho/licencas_ruas.csv
 */
import { readFileSync, writeFileSync } from "node:fs";

// Quebras da variação fixas e simétricas em torno do zero: o sinal da variação muda
// a cor de lado, e as classes não dependem de quantos bairros caem em cada uma.
const QUEBRAS_VARIACAO = [-10, 0, 10];
const CLASSES_VAGOS = 4;

const PROCESSOS = {
  "ALVARA DE CONSTRUCAO INICIAL": "alvaraInicial",
  "RENOVACAO DE ALVARA DE CONSTRUCAO": "renovacaoAlvara",
  "ALVARA CONSTRUCAO/REFORMA": "alvaraReforma",
  "ALVARA CONST./ALTERACAO DURANTE A OBRA": "alteracaoObra",
  "HABITE-SE DE SUBUNIDADE": "habiteSeSubunidade",
  "HABITE-SE UNIDADE PRINCIPAL": "habiteSePrincipal",
  "ACEITE-SE": "aceiteSe",
};

const TIPOS_DE_VIA = {
  AV: "Avenida",
  R: "Rua",
  RUA: "Rua",
  TRV: "Travessa",
  TV: "Travessa",
  PCA: "Praça",
  PC: "Praça",
  PRACA: "Praça",
  PRC: "Praça",
  CAIS: "Cais",
  C: "Cais",
  LG: "Largo",
};
// Títulos e cargos abreviados no meio do nome ("AV GOV AGAMENON MAGALHAES").
const ABREVIACOES = {
  GOV: "Governador",
  ENG: "Engenheiro",
  VIG: "Vigario",
  DR: "Doutor",
  GEN: "General",
  PROF: "Professor",
  MAL: "Marechal",
  PRES: "Presidente",
  PE: "Padre",
};
const MINUSCULAS = new Set(["da", "das", "de", "do", "dos", "e"]);

const [origemBairros, origemImoveis, origemRuasLicencas] =
  process.argv.slice(2);
if (!origemBairros || !origemImoveis) {
  console.error("Informe bairros_recife.csv e imoveis.csv.");
  process.exit(1);
}

function lerCsv(caminho) {
  const bruto = readFileSync(caminho, "utf8");
  const texto = bruto.charCodeAt(0) === 0xfeff ? bruto.slice(1) : bruto;
  const linhas = [];
  let campo = "";
  let linha = [];
  let aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') {
        campo += '"';
        i++;
      } else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === ",") {
      linha.push(campo);
      campo = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      linha.push(campo);
      linhas.push(linha);
      linha = [];
      campo = "";
    } else campo += c;
  }
  if (campo || linha.length) linhas.push([...linha, campo]);
  const [cabecalho, ...dados] = linhas.filter((l) => l.some((v) => v !== ""));
  return dados.map((l) =>
    Object.fromEntries(cabecalho.map((nome, i) => [nome, l[i] ?? ""])),
  );
}

const base = JSON.parse(
  readFileSync(new URL("../src/dados/mapa-base.json", import.meta.url), "utf8"),
);
const { k, tx, ty } = base.projecao;
const arredonda = (n, casas = 1) => Number(n.toFixed(casas));

function projetar(latitude, longitude) {
  const radianos = Math.PI / 180;
  return {
    x: arredonda(tx + k * longitude * radianos),
    y: arredonda(
      ty - k * Math.log(Math.tan(Math.PI / 4 + (latitude * radianos) / 2)),
    ),
  };
}

const numero = (texto) => (texto === "" ? null : Number(texto));

// Quebras naturais de Jenks: as classes minimizam a variância dentro de cada uma.
function jenks(valores, classes) {
  const v = [...valores].sort((a, b) => a - b);
  const n = v.length;
  const limites = Array.from({ length: n + 1 }, () =>
    Array(classes + 1).fill(0),
  );
  const custo = Array.from({ length: n + 1 }, () =>
    Array(classes + 1).fill(Infinity),
  );
  for (let j = 1; j <= classes; j++) {
    limites[1][j] = 1;
    custo[1][j] = 0;
  }
  for (let l = 2; l <= n; l++) {
    let soma = 0;
    let somaQuadrados = 0;
    let variancia = 0;
    for (let m = 1; m <= l; m++) {
      const i = l - m + 1;
      const valor = v[i - 1];
      soma += valor;
      somaQuadrados += valor * valor;
      variancia = somaQuadrados - (soma * soma) / m;
      if (i > 1)
        for (let j = 2; j <= classes; j++)
          if (custo[l][j] >= variancia + custo[i - 1][j - 1]) {
            limites[l][j] = i;
            custo[l][j] = variancia + custo[i - 1][j - 1];
          }
    }
    limites[l][1] = 1;
    custo[l][1] = variancia;
  }
  const quebras = [];
  let fim = n;
  for (let j = classes; j > 1; j--) {
    const inicio = limites[fim][j];
    quebras.unshift(v[inicio - 2]);
    fim = inicio - 1;
  }
  return quebras;
}

// --- Bairros ------------------------------------------------------------------
const nomesBase = new Set(base.bairros.map((b) => b.nome));
const bairros = {};
for (const linha of lerCsv(origemBairros)) {
  if (!nomesBase.has(linha.bairro))
    throw new Error(`"${linha.bairro}" não está na base do mapa.`);
  const domParticulares = numero(linha.dom_particulares);
  const domVagos = numero(linha.dom_vagos);
  const pop2010 = numero(linha.populacao_2010);
  const pop2022 = numero(linha.populacao_2022);
  bairros[linha.bairro] = {
    domParticulares,
    domVagos,
    vagos:
      domParticulares && domVagos !== null
        ? arredonda((100 * domVagos) / domParticulares, 2)
        : null,
    pop2010,
    pop2022,
    variacao:
      pop2010 && pop2022 !== null
        ? arredonda(100 * (pop2022 / pop2010 - 1), 2)
        : null,
  };
}
const semBairro = [...nomesBase].filter((nome) => !bairros[nome]);
if (semBairro.length) console.warn(`Sem dado: ${semBairro.join(", ")}`);

const vagos = Object.values(bairros)
  .map((b) => b.vagos)
  .filter((v) => v !== null);

// --- Pontos -------------------------------------------------------------------
const imoveis = lerCsv(origemImoveis);
const comLocal = imoveis.filter((i) => i.lat !== "" && i.lon !== "");

function titulo(texto) {
  return texto
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((palavra, i) =>
      i > 0 && MINUSCULAS.has(palavra)
        ? palavra
        : palavra.charAt(0).toUpperCase() + palavra.slice(1),
    )
    .join(" ");
}

// Só o logradouro: o número identificaria o endereço, e quadra e lote ("Q-A L-01") são do cadastro.
function logradouro(endereco) {
  const [rua = ""] = endereco.split(",");
  const limpo = rua
    .replace(/\s+Q-\S*\s+L-\S*$/i, "")
    .trim()
    .replace(/^(\S+)\s/, (tudo, tipo) => {
      const nome = TIPOS_DE_VIA[tipo.toUpperCase().replace(".", "")];
      return nome ? `${nome} ` : tudo;
    })
    .replace(
      /\b([A-Z]+)\.?(?=\s)/gi,
      (tudo, palavra) => ABREVIACOES[palavra.toUpperCase()] ?? tudo,
    );
  return titulo(limpo);
}

// A fonte anonimiza o número do imóvel, mas há registros com dígitos ou
// pontuação colados ao nome da rua ("Avenida Sul59", "Avenida Dantas Barreto.").
const nomeDaRua = (endereco) =>
  titulo(endereco.replace(/(\D)\d+$/, "$1").replace(/[.,;\s]+$/, ""));

// A mesma rua chega escrita de vários jeitos ("Gervasio Pires", "Rua Gervasio
// Pires", "Rua Imperial Esq. Praca Sergio Loreto"); o geocodificador põe todas
// no mesmo ponto do logradouro, então a rua é o ponto dentro do bairro.
const ruas = new Map();
for (const v of comLocal.filter((i) => i.status === "risco_estrutural")) {
  const chave = `${v.bairro}|${v.lat}|${v.lon}`;
  const [, grau = "", ocorrencia = ""] =
    /^grau (\S+); ocorrência: ([^;]+);/.exec(v.observacao) ?? [];
  const atual = ruas.get(chave) ?? {
    nomes: [],
    bairro: v.bairro,
    ...projetar(Number(v.lat), Number(v.lon)),
    total: 0,
    r3: 0,
    r4: 0,
    desabamentos: 0,
    datas: [],
  };
  atual.total++;
  if (/desabamento/i.test(ocorrencia)) atual.desabamentos++;
  else if (grau === "R4") atual.r4++;
  else if (grau === "R3") atual.r3++;
  atual.datas.push(v.data_fonte);
  atual.nomes.push(nomeDaRua(v.endereco));
  ruas.set(chave, atual);
}
// O nome mais frequente; no empate, o mais curto, que não traz esquina.
const nomeMaisComum = (nomes) => {
  const contagem = new Map();
  for (const n of nomes) contagem.set(n, (contagem.get(n) ?? 0) + 1);
  return [...contagem].sort(
    (a, b) => b[1] - a[1] || a[0].length - b[0].length,
  )[0][0];
};
const vistorias = [...ruas.values()]
  .map(({ datas, nomes, ...rua }) => ({
    rua: nomeMaisComum(nomes),
    ...rua,
    primeira: datas.sort()[0],
    ultima: datas.at(-1),
  }))
  .sort((a, b) => b.total - a.total || a.rua.localeCompare(b.rua))
  .map((rua, i) => ({ id: `vistoria-${String(i + 1)}`, ...rua }));

const pontoDaRua = new Map(
  lerCsv(origemRuasLicencas)
    .filter((l) => l.rua_lat !== "")
    .map((l) => [l.chave_imovel, { lat: l.rua_lat, lon: l.rua_lon }]),
);

const lotes = new Map();
for (const l of imoveis.filter((i) =>
  ["em_obra", "reformado"].includes(i.status),
)) {
  const assunto = /assunto: ([^;]+);/.exec(l.observacao)?.[1] ?? "";
  const tipo = PROCESSOS[assunto];
  if (!tipo) throw new Error(`Assunto sem rótulo: "${assunto}".`);
  const atual = lotes.get(l.chave_imovel) ?? {
    rua: logradouro(l.endereco),
    bairro: l.bairro,
    ponto: pontoDaRua.get(l.chave_imovel),
    processos: [],
  };
  atual.processos.push({ tipo, data: l.data_fonte, situacao: l.status });
  lotes.set(l.chave_imovel, atual);
}

// Cada lote entra na situação do seu processo mais recente; os lotes da mesma
// rua e situação viram um ponto só, no meio da rua.
const ruasLicenciadas = new Map();
let lotesSemRua = 0;
for (const lote of lotes.values()) {
  if (!lote.ponto) {
    lotesSemRua++;
    continue;
  }
  const processos = lote.processos.sort((a, b) => a.data.localeCompare(b.data));
  const situacao = processos.at(-1).situacao;
  const chave = `${lote.bairro}|${lote.ponto.lat}|${lote.ponto.lon}|${situacao}`;
  const atual = ruasLicenciadas.get(chave) ?? {
    nomes: [],
    bairro: lote.bairro,
    ...projetar(Number(lote.ponto.lat), Number(lote.ponto.lon)),
    situacao,
    lotes: 0,
    processos: [],
  };
  atual.nomes.push(lote.rua);
  atual.lotes++;
  atual.processos.push(...processos.map(({ tipo, data }) => ({ tipo, data })));
  ruasLicenciadas.set(chave, atual);
}
const licencas = [...ruasLicenciadas.values()]
  .map(({ nomes, processos, ...rua }) => ({
    rua: nomeMaisComum(nomes),
    ...rua,
    processos: processos.sort((a, b) => a.data.localeCompare(b.data)),
  }))
  .sort((a, b) => b.lotes - a.lotes || a.rua.localeCompare(b.rua))
  .map((rua, i) => ({ id: `licenca-${String(i + 1)}`, ...rua }));

const periodo = (datas) => {
  const ordenadas = datas.filter(Boolean).sort();
  return { de: ordenadas[0], ate: ordenadas.at(-1) };
};

const saida = {
  bairros,
  quebras: {
    vagos: jenks(vagos, CLASSES_VAGOS),
    variacao: QUEBRAS_VARIACAO,
  },
  vistorias,
  licencas,
  periodos: {
    vistorias: periodo(vistorias.flatMap((v) => [v.primeira, v.ultima])),
    licencas: periodo(licencas.flatMap((l) => l.processos.map((p) => p.data))),
  },
};

const destino = new URL("../src/dados/mapa-dados.json", import.meta.url);
writeFileSync(destino, `${JSON.stringify(saida)}\n`);
const semLocal = imoveis.length - comLocal.length;
console.log(
  `${String(Object.keys(bairros).length)} bairros; ${String(vistorias.length)} ruas com ${String(vistorias.reduce((s, v) => s + v.total, 0))} vistorias; ${String(licencas.length)} pontos de licença com ${String(licencas.reduce((s, l) => s + l.lotes, 0))} lotes e ${String(licencas.reduce((s, l) => s + l.processos.length, 0))} processos (${String(lotesSemRua)} lotes sem rua); ${String(semLocal)} registros sem local ficaram de fora; ${(JSON.stringify(saida).length / 1024).toFixed(0)} KB.`,
);
console.log("Quebras de vagos (Jenks):", saida.quebras.vagos);
console.log("Períodos:", saida.periodos);
