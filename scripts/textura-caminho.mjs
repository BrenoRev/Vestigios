// Estrada do caminho do tombamento (Cap. 2, Desktop): a foto em degradê do
// .fig recortada pela forma vetorial da estrada, girada 90° como no frame.
// node scripts/fig-svg.mjs 234:802 <tmp>/caminho.svg
// node scripts/textura-caminho.mjs <tmp>/caminho.svg figma/extraido/imagens/77410c2e… src/assets/images/ilustracao-caminho-do-tombamento.webp
import { Buffer } from "node:buffer";
import fs from "node:fs";
import sharp from "sharp";

const [svgEntrada, imagem, saida] = process.argv.slice(2);
if (!svgEntrada || !imagem || !saida)
  throw new Error(
    "Uso: node scripts/textura-caminho.mjs <caminho.svg> <imagem> <saida.webp>",
  );

let s = fs.readFileSync(svgEntrada, "utf8");
// O fig-svg exporta as máscaras como paths pretos: o 1º é a forma da estrada
// (máscara 234:805) e os 2 seguintes são máscaras retangulares sem efeito visível.
const pretos = [...s.matchAll(/<path d="([^"]*)" fill="#000000"\/>/g)];
const estrada = pretos[0][1];
const base64 = fs.readFileSync(imagem).toString("base64");
for (const p of pretos.slice(0, 3)) s = s.replace(p[0], "");
s = s.replace(
  '<g transform="matrix(1 0 0 1 -0.646 -0.332)"><g transform="matrix(1 0 0 1 0 0)"></g></g>',
  `<g transform="matrix(1 0 0 1 -0.646 -0.332)"><image href="data:image/png;base64,${base64}" width="744.4" height="488.72" preserveAspectRatio="none" clip-path="url(#estrada)"/></g>`,
);
s = s.replace(
  "<g>",
  `<defs><clipPath id="estrada" clipPathUnits="userSpaceOnUse"><path transform="translate(23.979 23.855)" d="${estrada}"/></clipPath></defs><g>`,
);

const largura = 1006;
await sharp(Buffer.from(s), { density: 72 * (largura / 503) })
  .rotate(90)
  .resize({ width: largura })
  .webp({ quality: 82 })
  .toFile(saida);
const meta = await sharp(saida).metadata();
console.log(saida, meta.width, meta.height);
