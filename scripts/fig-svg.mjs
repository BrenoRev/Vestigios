// Converte um nó vetorial do canvas extraído (ícone, ilustração em traço) em
// SVG, sem gastar chamadas do MCP do Figma (ADR-023).
// node scripts/fig-svg.mjs <id> <saida.svg> [--cor-atual]
// --cor-atual troca cores sólidas por currentColor (ícone que herda a cor do texto).
import { Buffer } from "node:buffer";
import fs from "node:fs";
import path from "node:path";

const [id, saida] = process.argv.slice(2);
const corAtual = process.argv.includes("--cor-atual");
if (!id || !saida)
  throw new Error("Uso: node scripts/fig-svg.mjs <id> <saida.svg>");

const msg = JSON.parse(fs.readFileSync("figma/extraido/canvas.json", "utf8"));
const blobs = JSON.parse(fs.readFileSync("figma/extraido/blobs.json", "utf8"));
const chave = (g) => `${g.sessionID}:${g.localID}`;
const nos = new Map(msg.nodeChanges.map((n) => [chave(n.guid), n]));
const filhos = new Map();
for (const n of msg.nodeChanges) {
  const p = n.parentIndex?.guid;
  if (!p) continue;
  const k = chave(p);
  if (!filhos.has(k)) filhos.set(k, []);
  filhos.get(k).push(n);
}
for (const arr of filhos.values())
  arr.sort((a, b) =>
    a.parentIndex.position < b.parentIndex.position ? -1 : 1,
  );

const r = (x) => Math.round(x * 1000) / 1000;
const hex = (c) => {
  const h = (x) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
};

function caminho(indice) {
  const b = Buffer.from(blobs[indice] ?? "", "base64");
  let p = 0;
  const f = () => {
    const v = b.readFloatLE(p);
    p += 4;
    return r(v);
  };
  const d = [];
  while (p < b.length) {
    const cmd = b[p++];
    if (cmd === 0) d.push("Z");
    else if (cmd === 1) d.push(`M${f()} ${f()}`);
    else if (cmd === 2) d.push(`L${f()} ${f()}`);
    else if (cmd === 3) d.push(`Q${f()} ${f()} ${f()} ${f()}`);
    else if (cmd === 4) d.push(`C${f()} ${f()} ${f()} ${f()} ${f()} ${f()}`);
    else throw new Error(`Comando de caminho ${cmd} desconhecido`);
  }
  return d.join("");
}

const avisos = new Set();
function pintura(paints, opacidade) {
  const p = (paints ?? []).find((x) => x.visible !== false);
  if (!p) return null;
  if (p.type === "SOLID")
    return {
      cor: corAtual ? "currentColor" : hex(p.color),
      op: (p.opacity ?? 1) * (p.color.a ?? 1) * opacidade,
    };
  avisos.add(`pintura ${p.type} ignorada (use a imagem exportada)`);
  return null;
}

const partes = [];
function desenhar(n, nivel) {
  if (n.visible === false) return;
  if (n.mask) avisos.add(`máscara em ${chave(n.guid)} ignorada`);
  const t = n.transform;
  const m =
    nivel === 0 || !t
      ? ""
      : ` transform="matrix(${r(t.m00)} ${r(t.m10)} ${r(t.m01)} ${r(t.m11)} ${r(t.m02)} ${r(t.m12)})"`;
  const op = n.opacity ?? 1;
  partes.push(`<g${m}${op < 1 ? ` opacity="${r(op)}"` : ""}>`);
  const preenche = pintura(n.fillPaints, 1);
  if (preenche)
    for (const g of n.fillGeometry ?? [])
      partes.push(
        `<path d="${caminho(g.commandsBlob)}" fill="${preenche.cor}"${preenche.op < 1 ? ` fill-opacity="${r(preenche.op)}"` : ""}${g.windingRule === "ODD" ? ' fill-rule="evenodd"' : ""}/>`,
      );
  const traco = pintura(n.strokePaints, 1);
  if (traco)
    for (const g of n.strokeGeometry ?? [])
      partes.push(
        `<path d="${caminho(g.commandsBlob)}" fill="${traco.cor}"${traco.op < 1 ? ` fill-opacity="${r(traco.op)}"` : ""}/>`,
      );
  if (n.type === "TEXT") avisos.add(`texto "${n.name}" ignorado`);
  for (const f of filhos.get(chave(n.guid)) ?? []) desenhar(f, nivel + 1);
  partes.push("</g>");
}

const raiz = nos.get(id);
if (!raiz) throw new Error(`Nó ${id} não encontrado.`);
desenhar(raiz, 0);
const w = r(raiz.size.x);
const h = r(raiz.size.y);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${partes.join("")}</svg>\n`;
fs.mkdirSync(path.dirname(saida), { recursive: true });
fs.writeFileSync(saida, svg);
console.log(
  `${raiz.name} (${id}) ${w}×${h} → ${saida} (${(svg.length / 1024).toFixed(1)} KB)`,
);
for (const a of avisos) console.log(`aviso: ${a}`);
