// Fundos dos cartões "Conheça sua história" e papel rasgado de "Vozes que
// guardam a memória" na abertura do Teatro Valdemar de Oliveira (187:73,
// 247:12531, 247:14364). Cada cartão é a foto do .fig recortada pelo
// transform da pintura (modo STRETCH), esticada ao tamanho do cartão e
// pintada com a opacidade do frame sobre a cor de fundo: uma WebP opaca.
// node scripts/textura-teatro.mjs <no> <saida.webp>
import fs from "node:fs";
import sharp from "sharp";

const [id, saida] = process.argv.slice(2);
if (!id || !saida)
  throw new Error("Uso: node scripts/textura-teatro.mjs <no> <saida.webp>");

const msg = JSON.parse(fs.readFileSync("figma/extraido/canvas.json", "utf8"));
const chave = (g) => `${g.sessionID}:${g.localID}`;
const n = msg.nodeChanges.find((x) => chave(x.guid) === id);
const ESCALA = 2;
const w = Math.round(n.size.x * ESCALA);
const h = Math.round(n.size.y * ESCALA);

const solida = n.fillPaints.find((p) => p.type === "SOLID");
const imagem = n.fillPaints.find((p) => p.type === "IMAGE");
const hash = imagem.image.hash;
const P = imagem.transform;
const arquivo = fs
  .readdirSync("figma/extraido/imagens")
  .find((nome) => nome.startsWith(hash));
const original = sharp(`figma/extraido/imagens/${arquivo}`);
const { width: iw, height: ih } = await original.metadata();

const recorte = await original
  .extract({
    left: Math.max(0, Math.round(P.m02 * iw)),
    top: Math.round(P.m12 * ih),
    width: Math.min(iw, Math.round(P.m00 * iw)),
    height: Math.round(P.m11 * ih),
  })
  .resize(w, h, { fit: "fill" })
  .ensureAlpha()
  .toBuffer();

// O papel rasgado não tem cor de fundo e guarda a transparência; nos cartões,
// a foto com a opacidade do frame sobre a cor sólida é uma mistura linear.
const opacidade = imagem.opacity ?? 1;
const c = solida?.color;
const base = solida
  ? sharp(recorte)
      .removeAlpha()
      .linear(
        [opacidade, opacidade, opacidade],
        [c.r, c.g, c.b].map((v) => v * 255 * (1 - opacidade)),
      )
  : sharp(recorte);

await base.webp({ quality: 80 }).toFile(saida);
console.log(saida, w, h);
