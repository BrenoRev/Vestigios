// Decodifica a cópia local do Figma (Arquivo → Salvar cópia local) para que
// medidas, textos e imagens sejam lidos sem gastar a cota de leitura do Figma online.
// Uso: node scripts/fig-extrair.mjs ["figma/arquivo.fig"]
// Saída em figma/extraido/ (fora do Git, como todo o figma/).
import { Buffer } from "node:buffer";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const PASTA = "figma";
const SAIDA = path.join(PASTA, "extraido");

const arquivo =
  process.argv[2] ??
  fs
    .readdirSync(PASTA)
    .filter((n) => n.endsWith(".fig"))
    .map((n) => path.join(PASTA, n))[0];
if (!arquivo) throw new Error("Nenhum .fig em figma/.");

// O .fig atual é um zip (canvas.fig + images/ + meta.json); os antigos são o
// canvas puro.
function lerZip(buf) {
  let fim = buf.length - 22;
  while (fim >= 0 && buf.readUInt32LE(fim) !== 0x06054b50) fim--;
  if (fim < 0) return null;
  const total = buf.readUInt16LE(fim + 10);
  let p = buf.readUInt32LE(fim + 16);
  const arquivos = new Map();
  for (let i = 0; i < total; i++) {
    const metodo = buf.readUInt16LE(p + 10);
    const tamanho = buf.readUInt32LE(p + 20);
    const nomeLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const comentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const nome = buf.subarray(p + 46, p + 46 + nomeLen).toString("utf8");
    const inicio =
      local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const dados = buf.subarray(inicio, inicio + tamanho);
    arquivos.set(nome, metodo === 8 ? zlib.inflateRawSync(dados) : dados);
    p += 46 + nomeLen + extraLen + comentLen;
  }
  return arquivos;
}

function descomprimir(c) {
  try {
    return zlib.inflateRawSync(c);
  } catch {
    return zlib.zstdDecompressSync(c);
  }
}

// Leitor do formato kiwi (evanw/kiwi), o binário do canvas do Figma.
class Leitor {
  constructor(buf) {
    this.buf = buf;
    this.p = 0;
  }
  byte() {
    return this.buf[this.p++];
  }
  uint() {
    let v = 0;
    let s = 0;
    let b;
    do {
      b = this.byte();
      v |= (b & 127) << s;
      s += 7;
    } while (b & 128 && s < 35);
    return v >>> 0;
  }
  int() {
    const v = this.uint();
    return v & 1 ? ~(v >>> 1) : v >>> 1;
  }
  uint64() {
    let v = 0n;
    let s = 0n;
    let b;
    do {
      b = this.byte();
      v |= BigInt(b & 127) << s;
      s += 7n;
    } while (b & 128 && s < 70n);
    return v;
  }
  int64() {
    const v = this.uint64();
    return v & 1n ? ~(v >> 1n) : v >> 1n;
  }
  float() {
    const primeiro = this.byte();
    if (primeiro === 0) return 0;
    let bits =
      primeiro | (this.byte() << 8) | (this.byte() << 16) | (this.byte() << 24);
    bits = (bits << 23) | (bits >>> 9);
    const tmp = Buffer.alloc(4);
    tmp.writeInt32LE(bits | 0);
    return tmp.readFloatLE(0);
  }
  string() {
    const ini = this.p;
    while (this.buf[this.p] !== 0) this.p++;
    const s = this.buf.subarray(ini, this.p).toString("utf8");
    this.p++;
    return s;
  }
  bytes() {
    const n = this.uint();
    const b = this.buf.subarray(this.p, this.p + n);
    this.p += n;
    return b;
  }
}

// Mantém os bytes na memória (os blobs de geometria viram blobs.json) sem
// inflar o canvas.json.
class Bytes {
  constructor(b) {
    this.b = b;
  }
  toJSON() {
    return `<bytes:${this.b.length}>`;
  }
}

const NATIVOS = [
  "bool",
  "byte",
  "int",
  "uint",
  "float",
  "string",
  "int64",
  "uint64",
];

function lerEsquema(buf) {
  const l = new Leitor(buf);
  const defs = [];
  const n = l.uint();
  for (let i = 0; i < n; i++) {
    const nome = l.string();
    const tipo = ["ENUM", "STRUCT", "MESSAGE"][l.byte()];
    const campos = [];
    const nc = l.uint();
    for (let j = 0; j < nc; j++) {
      const cNome = l.string();
      const t = l.int();
      const lista = !!l.byte();
      const valor = l.uint();
      campos.push({ nome: cNome, t, lista, valor });
    }
    defs.push({ nome, tipo, campos });
  }
  for (const d of defs)
    for (const c of d.campos) c.tipo = c.t < 0 ? NATIVOS[~c.t] : defs[c.t].nome;
  return new Map(defs.map((d) => [d.nome, d]));
}

function decodificar(esquema, nomeTipo, l) {
  const def = esquema.get(nomeTipo);
  const um = (tipo) => {
    switch (tipo) {
      case "bool":
        return !!l.byte();
      case "byte":
        return l.byte();
      case "int":
        return l.int();
      case "uint":
        return l.uint();
      case "float":
        return l.float();
      case "string":
        return l.string();
      case "int64":
        return l.int64().toString();
      case "uint64":
        return l.uint64().toString();
      default:
        return decodificar(esquema, tipo, l);
    }
  };
  const campo = (c) => {
    if (!c.lista) return um(c.tipo);
    if (c.tipo === "byte") {
      const b = l.bytes();
      // Hash de imagem (20 bytes) vira o nome do arquivo em extraido/imagens.
      return b.length <= 32 ? b.toString("hex") : new Bytes(b);
    }
    const n = l.uint();
    const arr = new Array(n);
    for (let i = 0; i < n; i++) arr[i] = um(c.tipo);
    return arr;
  };
  if (def.tipo === "ENUM") {
    const v = l.uint();
    return def.campos.find((c) => c.valor === v)?.nome ?? v;
  }
  const obj = {};
  if (def.tipo === "STRUCT") {
    for (const c of def.campos) obj[c.nome] = campo(c);
    return obj;
  }
  for (;;) {
    const v = l.uint();
    if (v === 0) return obj;
    const c = def.campos.find((x) => x.valor === v);
    if (!c) throw new Error(`Campo ${v} desconhecido em ${nomeTipo}`);
    obj[c.nome] = campo(c);
  }
}

const bruto = fs.readFileSync(arquivo);
const zip = lerZip(bruto);
const canvas = zip ? zip.get("canvas.fig") : bruto;
if (canvas.subarray(0, 8).toString() !== "fig-kiwi")
  throw new Error("canvas.fig não está no formato fig-kiwi.");
let off = 12;
const pedacos = [];
while (off < canvas.length) {
  const len = canvas.readUInt32LE(off);
  pedacos.push(canvas.subarray(off + 4, off + 4 + len));
  off += 4 + len;
}
const esquema = lerEsquema(descomprimir(pedacos[0]));
const msg = decodificar(
  esquema,
  "Message",
  new Leitor(descomprimir(pedacos[1])),
);

fs.mkdirSync(path.join(SAIDA, "imagens"), { recursive: true });
fs.writeFileSync(path.join(SAIDA, "canvas.json"), JSON.stringify(msg));
fs.writeFileSync(
  path.join(SAIDA, "blobs.json"),
  JSON.stringify(
    (msg.blobs ?? []).map((x) =>
      x.bytes instanceof Bytes ? x.bytes.b.toString("base64") : "",
    ),
  ),
);

let imagens = 0;
if (zip)
  for (const [nome, dados] of zip) {
    if (!nome.startsWith("images/") || nome.endsWith("/")) continue;
    const ext =
      dados[0] === 0x89
        ? ".png"
        : dados[0] === 0xff
          ? ".jpg"
          : dados[0] === 0x3c
            ? ".svg"
            : "";
    fs.writeFileSync(
      path.join(SAIDA, "imagens", path.basename(nome) + ext),
      dados,
    );
    imagens++;
  }

console.log(
  `${arquivo}: ${msg.nodeChanges.length} nós, ${imagens} imagens → ${SAIDA}/`,
);
