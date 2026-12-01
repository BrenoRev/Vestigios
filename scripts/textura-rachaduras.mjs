// Rachaduras do fundo do Cap. 4: cada grupo do .fig é uma imagem usada como
// máscara de alfa sobre um retângulo de cor chapada; o script refaz essa
// composição num quadro do tamanho da seção (uma WebP por breakpoint).
// node scripts/textura-rachaduras.mjs <secao> <escala> <saida.webp> <grupo1> [grupo2...]
import { Buffer } from "node:buffer";
import fs from "node:fs";
import sharp from "sharp";

const [secao, escala, saida, ...grupos] = process.argv.slice(2);
if (!secao || !escala || !saida || grupos.length === 0)
  throw new Error(
    "Uso: node scripts/textura-rachaduras.mjs <secao> <escala> <saida.webp> <grupo...>",
  );
const E = Number(escala);

const msg = JSON.parse(fs.readFileSync("figma/extraido/canvas.json", "utf8"));
const chave = (g) => `${g.sessionID}:${g.localID}`;
const nos = new Map(msg.nodeChanges.map((n) => [chave(n.guid), n]));
const filhos = new Map();
for (const n of msg.nodeChanges) {
  const p = n.parentIndex && chave(n.parentIndex.guid);
  if (!p) continue;
  if (!filhos.has(p)) filhos.set(p, []);
  filhos.get(p).push(n);
}

const mult = (a, b) => ({
  m00: a.m00 * b.m00 + a.m01 * b.m10,
  m01: a.m00 * b.m01 + a.m01 * b.m11,
  m02: a.m00 * b.m02 + a.m01 * b.m12 + a.m02,
  m10: a.m10 * b.m00 + a.m11 * b.m10,
  m11: a.m10 * b.m01 + a.m11 * b.m11,
  m12: a.m10 * b.m02 + a.m11 * b.m12 + a.m12,
});

function transformacaoNaSecao(id) {
  const n = nos.get(id);
  let t = n.transform;
  let p = chave(n.parentIndex.guid);
  while (p !== secao) {
    const pai = nos.get(p);
    t = mult(pai.transform, t);
    p = chave(pai.parentIndex.guid);
  }
  return t;
}

function caixa(t, s) {
  const xs = [
    t.m02,
    t.m02 + t.m00 * s.x + t.m01 * s.y,
    t.m02 + t.m00 * s.x,
    t.m02 + t.m01 * s.y,
  ];
  const ys = [
    t.m12,
    t.m12 + t.m10 * s.x + t.m11 * s.y,
    t.m12 + t.m10 * s.x,
    t.m12 + t.m11 * s.y,
  ];
  return {
    x: Math.min(...xs),
    y: Math.min(...ys),
    w: Math.abs(t.m00 * s.x + t.m01 * s.y),
    h: Math.abs(t.m10 * s.x + t.m11 * s.y),
    espelhadoX: t.m00 < 0,
    espelhadoY: t.m11 < 0,
  };
}

const tamanho = nos.get(secao).size;
const W = Math.round(tamanho.x * E);
const H = Math.round(tamanho.y * E);
const imagens = fs.readdirSync("figma/extraido/imagens");
const camadas = [];

for (const g of grupos) {
  const lista = filhos
    .get(g)
    .sort((a, b) => (a.parentIndex.position < b.parentIndex.position ? -1 : 1));
  const mascara = lista.find((n) => n.mask);
  const cheio = lista.find((n) => !n.mask);
  const opacidade = nos.get(g).opacity ?? 1;
  const pintura = mascara.fillPaints[0];
  const hash = pintura.image.hash;
  const arquivo = `figma/extraido/imagens/${imagens.find((f) => f.startsWith(hash))}`;
  const meta = await sharp(arquivo).metadata();
  const P = pintura.transform;
  const left = Math.round(P.m02 * meta.width);
  const top = Math.round(P.m12 * meta.height);
  const cw = Math.round(P.m00 * meta.width);
  const ch = Math.round(P.m11 * meta.height);
  const cm = caixa(transformacaoNaSecao(chave(mascara.guid)), mascara.size);
  let alfa = sharp(arquivo)
    .extract({
      left,
      top,
      width: Math.min(cw, meta.width - left),
      height: Math.min(ch, meta.height - top),
    })
    .resize(Math.round(cm.w * E), Math.round(cm.h * E), { fit: "fill" });
  if (cm.espelhadoX) alfa = alfa.flop();
  if (cm.espelhadoY) alfa = alfa.flip();
  const a = await alfa.extractChannel(3).raw().toBuffer();
  const cc = caixa(transformacaoNaSecao(chave(cheio.guid)), cheio.size);
  const cor = cheio.fillPaints[0].color;

  // A cor só aparece onde a máscara e o retângulo cheio se cruzam.
  const buf = Buffer.alloc(W * H * 4);
  const mx = Math.round(cm.x * E);
  const my = Math.round(cm.y * E);
  const mw = Math.round(cm.w * E);
  const mh = Math.round(cm.h * E);
  const x0 = Math.round(cc.x * E);
  const y0 = Math.round(cc.y * E);
  const x1 = Math.round((cc.x + cc.w) * E);
  const y1 = Math.round((cc.y + cc.h) * E);
  for (let y = Math.max(0, my, y0); y < Math.min(H, my + mh, y1); y++)
    for (let x = Math.max(0, mx, x0); x < Math.min(W, mx + mw, x1); x++) {
      const i = (y * W + x) * 4;
      buf[i] = Math.round(cor.r * 255);
      buf[i + 1] = Math.round(cor.g * 255);
      buf[i + 2] = Math.round(cor.b * 255);
      buf[i + 3] = Math.round(a[(y - my) * mw + (x - mx)] * opacidade);
    }
  camadas.push({ input: buf, raw: { width: W, height: H, channels: 4 } });
}

await sharp({
  create: {
    width: W,
    height: H,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite(camadas)
  .webp({ quality: 80 })
  .toFile(saida);
console.log(saida, W, H, fs.statSync(saida).size);
