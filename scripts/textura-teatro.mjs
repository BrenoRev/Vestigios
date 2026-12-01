// Texturas compostas do Teatro Valdemar de Oliveira: fundos dos cartões
// "Conheça sua história" e papel rasgado de "Vozes que guardam a memória" na
// abertura (187:73, 247:12531, 247:14364); faixas do cabeçalho, cartões finais
// e papel de "Conheça outras histórias" nas subpáginas. Cada imagem é a foto do
// .fig recortada pelo transform da pintura (modo STRETCH), esticada ao tamanho
// do nó e pintada com a opacidade do frame sobre a cor de fundo.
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

// O transform leva o frame (0 a 1) à imagem: x = m00·u + m02. Quando ele sai
// da imagem (escala acima de 1), a sobra fica transparente, como no Figma.
const u0 = Math.max(0, -P.m02 / P.m00);
const u1 = Math.min(1, (1 - P.m02) / P.m00);
const v0 = Math.max(0, -P.m12 / P.m11);
const v1 = Math.min(1, (1 - P.m12) / P.m11);
const area = {
  left: Math.round((P.m00 * u0 + P.m02) * iw),
  top: Math.round((P.m11 * v0 + P.m12) * ih),
};
area.width = Math.min(iw - area.left, Math.round((u1 - u0) * P.m00 * iw));
area.height = Math.min(ih - area.top, Math.round((v1 - v0) * P.m11 * ih));
const dentro = {
  left: Math.round(u0 * w),
  top: Math.round(v0 * h),
  width: Math.round((u1 - u0) * w),
  height: Math.round((v1 - v0) * h),
};
const pedaco = await original
  .extract(area)
  .resize(dentro.width, dentro.height, { fit: "fill" })
  .ensureAlpha()
  .toBuffer();
const recorte =
  dentro.width === w && dentro.height === h
    ? pedaco
    : await sharp({
        create: { width: w, height: h, channels: 4, background: "#0000" },
      })
        .composite([{ input: pedaco, left: dentro.left, top: dentro.top }])
        .png()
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
