// Papel rasgado da abertura do Cap. 5: a imagem do .fig girada, com a opacidade
// e a sombra do frame, recortada à largura da seção (uma WebP por breakpoint).
// node scripts/textura-papel-cap5.mjs <secao> <no-do-papel> <escala> <saida.webp>
import { Buffer } from "node:buffer";
import fs from "node:fs";
import sharp from "sharp";

const [secao, id, escala, saida] = process.argv.slice(2);
if (!secao || !id || !escala || !saida)
  throw new Error(
    "Uso: node scripts/textura-papel-cap5.mjs <secao> <no> <escala> <saida.webp>",
  );
const E = Number(escala);

const msg = JSON.parse(fs.readFileSync("figma/extraido/canvas.json", "utf8"));
const chave = (g) => `${g.sessionID}:${g.localID}`;
const nos = new Map(msg.nodeChanges.map((n) => [chave(n.guid), n]));
const mult = (a, b) => ({
  m00: a.m00 * b.m00 + a.m01 * b.m10,
  m01: a.m00 * b.m01 + a.m01 * b.m11,
  m02: a.m00 * b.m02 + a.m01 * b.m12 + a.m02,
  m10: a.m10 * b.m00 + a.m11 * b.m10,
  m11: a.m10 * b.m01 + a.m11 * b.m11,
  m12: a.m10 * b.m02 + a.m11 * b.m12 + a.m12,
});

const n = nos.get(id);
let t = n.transform;
let p = chave(n.parentIndex.guid);
while (p !== secao) {
  const pai = nos.get(p);
  t = mult(pai.transform, t);
  p = chave(pai.parentIndex.guid);
}

const S = nos.get(secao).size;
const w = n.size.x;
const h = n.size.y;
const pintura = n.fillPaints[0];
const iw = pintura.originalImageWidth;
const ih = pintura.originalImageHeight;

// Retângulo da imagem no espaço do nó, conforme o modo de escala do Figma.
let ix, iy, iW, iH;
if (pintura.imageScaleMode === "FILL") {
  const s = Math.max(w / iw, h / ih);
  iW = iw * s;
  iH = ih * s;
  ix = (w - iW) / 2;
  iy = (h - iH) / 2;
} else {
  const P = pintura.transform;
  ix = (-P.m02 / P.m00) * w;
  iy = (-P.m12 / P.m11) * h;
  iW = w / P.m00;
  iH = h / P.m11;
}

// A altura vai até o canto mais baixo do papel girado, mais a folga da sombra.
const cantos = [
  [0, 0],
  [w, 0],
  [0, h],
  [w, h],
].map(([x, y]) => t.m10 * x + t.m11 * y + t.m12);
const H = Math.min(S.y, Math.ceil(Math.max(...cantos) + 12));
const hash = pintura.image.hash;
const arquivo = fs
  .readdirSync("figma/extraido/imagens")
  .find((f) => f.startsWith(hash));
const base64 = fs
  .readFileSync(`figma/extraido/imagens/${arquivo}`)
  .toString("base64");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${S.x * E}" height="${H * E}" viewBox="0 0 ${S.x} ${H}">
<defs><clipPath id="c"><rect width="${w}" height="${h}"/></clipPath>
<filter id="s" x="-20%" y="-20%" width="140%" height="140%" filterUnits="objectBoundingBox"><feGaussianBlur in="SourceAlpha" stdDeviation="2"/><feOffset dy="4"/><feComponentTransfer><feFuncA type="linear" slope="0.25"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<g transform="matrix(${t.m00} ${t.m10} ${t.m01} ${t.m11} ${t.m02} ${t.m12})" opacity="${pintura.opacity}"><g filter="url(#s)"><g clip-path="url(#c)"><image x="${ix}" y="${iy}" width="${iW}" height="${iH}" preserveAspectRatio="none" xlink:href="data:image/png;base64,${base64}"/></g></g></g></svg>`;

const info = await sharp(Buffer.from(svg), { limitInputPixels: false })
  .webp({ quality: 80 })
  .toFile(saida);
console.log(saida, info.width, info.height, fs.statSync(saida).size);
