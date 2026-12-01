// Consulta o canvas extraído por fig-extrair.mjs (ADR-023).
// node scripts/fig-no.mjs --paginas                lista páginas e frames de topo
// node scripts/fig-no.mjs <id> [profundidade]      árvore do nó com medidas
// node scripts/fig-no.mjs <id> --texto             só os textos completos do nó
// node scripts/fig-no.mjs --busca "trecho"         acha nós por nome ou texto
import fs from "node:fs";

const msg = JSON.parse(fs.readFileSync("figma/extraido/canvas.json", "utf8"));
const chave = (g) => `${g.sessionID}:${g.localID}`;
const nos = new Map();
const filhos = new Map();
for (const n of msg.nodeChanges) nos.set(chave(n.guid), n);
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

const r = (x) => Math.round(x * 100) / 100;
const hex = (c, op = 1) => {
  const h = (x) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, "0");
  const a = (c.a ?? 1) * op;
  return `#${h(c.r)}${h(c.g)}${h(c.b)}${a < 1 ? ` ${Math.round(a * 100)}%` : ""}`;
};

function tinta(p) {
  if (p.visible === false) return null;
  const op = p.opacity ?? 1;
  if (p.type === "SOLID") return hex(p.color, op);
  if (p.type === "IMAGE")
    return `imagem ${p.image?.name === "Checker" ? "(quadriculado: foto ausente)" : `imagens/${p.image?.hash}`} ${p.imageScaleMode ?? ""}${op < 1 ? ` ${Math.round(op * 100)}%` : ""}`;
  if (p.type?.startsWith("GRADIENT"))
    return `${p.type.toLowerCase()}(${(p.stops ?? []).map((s) => `${hex(s.color)} ${r(s.position * 100)}%`).join(", ")})`;
  return p.type;
}

function efeitos(n) {
  return (n.effects ?? [])
    .filter((e) => e.visible !== false)
    .map((e) =>
      e.type.includes("BLUR")
        ? `${e.type.toLowerCase()} ${r(e.radius)}`
        : `${e.type.toLowerCase()} ${r(e.offset?.x ?? 0)} ${r(e.offset?.y ?? 0)} ${r(e.radius ?? 0)} ${r(e.spread ?? 0)} ${hex(e.color)}`,
    );
}

function altura(lh) {
  if (!lh) return "";
  if (lh.units === "RAW") return `lh ${r(lh.value)}`;
  if (lh.units === "PERCENT") return `lh ${r(lh.value)}%`;
  return `lh ${r(lh.value)}px`;
}

function estiloTexto(n) {
  const f = n.fontName ?? {};
  const ls = n.letterSpacing;
  const partes = [
    `${f.family} ${f.style}`,
    `${r(n.fontSize)}px`,
    altura(n.lineHeight),
    ls && ls.value
      ? `ls ${r(ls.value)}${ls.units === "PERCENT" ? "%" : "px"}`
      : "",
    n.textCase && n.textCase !== "ORIGINAL" ? n.textCase.toLowerCase() : "",
    n.textDecoration && n.textDecoration !== "NONE"
      ? n.textDecoration.toLowerCase()
      : "",
    n.textAlignHorizontal && n.textAlignHorizontal !== "LEFT"
      ? `alinh ${n.textAlignHorizontal.toLowerCase()}`
      : "",
  ];
  return partes.filter(Boolean).join(" · ");
}

// Trechos com estilo diferente (negrito, sublinhado, outra fonte) dentro do texto.
function trechos(n) {
  const ids = n.textData?.characterStyleIDs;
  const tabela = n.textData?.styleOverrideTable;
  if (!ids?.length || !tabela?.length) return [];
  const porId = new Map(tabela.map((s) => [s.styleID, s]));
  const txt = n.textData.characters;
  const saida = [];
  let ini = 0;
  for (let i = 1; i <= ids.length; i++) {
    if (i < ids.length && ids[i] === ids[ini]) continue;
    const s = porId.get(ids[ini]);
    if (s && ids[ini] !== 0) {
      const d = [
        s.fontName ? `${s.fontName.family} ${s.fontName.style}` : "",
        s.fontSize ? `${r(s.fontSize)}px` : "",
        s.textDecoration && s.textDecoration !== "NONE"
          ? s.textDecoration.toLowerCase()
          : "",
        s.fillPaints?.[0] ? tinta(s.fillPaints[0]) : "",
      ]
        .filter(Boolean)
        .join(" ");
      if (d) saida.push(`"${txt.slice(ini, i)}" → ${d}`);
    }
    ini = i;
  }
  return saida;
}

function layout(n) {
  const p = [];
  if (n.stackMode && n.stackMode !== "NONE") {
    p.push(
      `auto-layout ${n.stackMode === "VERTICAL" ? "vertical" : n.stackMode === "HORIZONTAL" ? "horizontal" : n.stackMode.toLowerCase()}`,
    );
    if (n.stackSpacing) p.push(`gap ${r(n.stackSpacing)}`);
    if (n.stackCounterSpacing)
      p.push(`gap-cruzado ${r(n.stackCounterSpacing)}`);
    const t = n.stackVerticalPadding ?? 0;
    const e = n.stackHorizontalPadding ?? 0;
    const d = n.stackPaddingRight ?? e;
    const b = n.stackPaddingBottom ?? t;
    if (t || e || d || b) p.push(`padding ${r(t)} ${r(d)} ${r(b)} ${r(e)}`);
    if (n.stackPrimaryAlignItems && n.stackPrimaryAlignItems !== "MIN")
      p.push(`eixo ${n.stackPrimaryAlignItems.toLowerCase()}`);
    if (n.stackCounterAlignItems && n.stackCounterAlignItems !== "MIN")
      p.push(`cruzado ${n.stackCounterAlignItems.toLowerCase()}`);
    if (n.stackWrap === "WRAP") p.push("quebra");
  }
  if (n.stackChildPrimaryGrow) p.push("cresce");
  if (n.stackChildAlignSelf === "STRETCH") p.push("estica");
  if (n.stackPositioning === "ABSOLUTE") p.push("absoluto");
  return p;
}

function linha(n, nivel) {
  const id = chave(n.guid);
  const tam = n.size ? `${r(n.size.x)}×${r(n.size.y)}` : "";
  const pos = n.transform ? `@${r(n.transform.m02)},${r(n.transform.m12)}` : "";
  const rot =
    n.transform && Math.abs(n.transform.m01) > 0.001
      ? ` rot ${r((Math.atan2(n.transform.m10, n.transform.m00) * 180) / Math.PI)}°`
      : "";
  const attrs = [];
  if (n.visible === false) attrs.push("OCULTO");
  if (n.opacity !== undefined && n.opacity < 1)
    attrs.push(`opacidade ${r(n.opacity)}`);
  if (n.blendMode && !["NORMAL", "PASS_THROUGH"].includes(n.blendMode))
    attrs.push(`blend ${n.blendMode.toLowerCase()}`);
  if (n.mask) attrs.push("máscara");
  const fills = (n.fillPaints ?? []).map(tinta).filter(Boolean);
  if (fills.length && n.type !== "TEXT")
    attrs.push(`fundo ${fills.join(" + ")}`);
  if (n.type === "TEXT" && fills.length) attrs.push(`cor ${fills.join(" + ")}`);
  const strokes = (n.strokePaints ?? []).map(tinta).filter(Boolean);
  if (strokes.length)
    attrs.push(
      `borda ${r(n.strokeWeight ?? 1)} ${strokes.join(" + ")} ${(n.strokeAlign ?? "").toLowerCase()}${n.borderStrokeWeightsIndependent ? ` (t${r(n.borderTopWeight ?? 0)} r${r(n.borderRightWeight ?? 0)} b${r(n.borderBottomWeight ?? 0)} l${r(n.borderLeftWeight ?? 0)})` : ""}${n.dashPattern?.length ? ` tracejado ${n.dashPattern.join(",")}` : ""}`,
    );
  if (n.rectangleCornerRadiiIndependent)
    attrs.push(
      `raio ${r(n.rectangleTopLeftCornerRadius ?? 0)} ${r(n.rectangleTopRightCornerRadius ?? 0)} ${r(n.rectangleBottomRightCornerRadius ?? 0)} ${r(n.rectangleBottomLeftCornerRadius ?? 0)}`,
    );
  else if (n.cornerRadius) attrs.push(`raio ${r(n.cornerRadius)}`);
  attrs.push(...efeitos(n), ...layout(n));
  if (n.type === "INSTANCE") {
    const comp = nos.get(chave(n.symbolData?.symbolID ?? {}));
    if (comp) attrs.push(`instância de "${comp.name}" (${chave(comp.guid)})`);
  }
  const pre = "  ".repeat(nivel);
  let s = `${pre}${id} ${n.type} "${n.name}" ${tam} ${pos}${rot}${attrs.length ? " | " + attrs.join(" | ") : ""}`;
  if (n.type === "TEXT") {
    s += `\n${pre}   texto: ${estiloTexto(n)}`;
    const t = n.textData?.characters ?? "";
    s += `\n${pre}   "${t.length > 240 ? t.slice(0, 240) + "…" : t}"`;
    for (const tr of trechos(n)) s += `\n${pre}   ↳ ${tr}`;
  }
  return s;
}

function arvore(n, nivel, max) {
  console.log(linha(n, nivel));
  if (nivel >= max) {
    const q = (filhos.get(chave(n.guid)) ?? []).length;
    if (q) console.log(`${"  ".repeat(nivel + 1)}… ${q} filhos`);
    return;
  }
  for (const f of filhos.get(chave(n.guid)) ?? []) arvore(f, nivel + 1, max);
}

function textos(n) {
  if (n.visible === false) return;
  if (n.type === "TEXT")
    console.log(
      `[${chave(n.guid)}] ${estiloTexto(n)}\n${n.textData?.characters}\n`,
    );
  for (const f of filhos.get(chave(n.guid)) ?? []) textos(f);
}

const [a, b] = process.argv.slice(2);
if (!a || a === "--paginas") {
  const doc = msg.nodeChanges.find((n) => n.type === "DOCUMENT");
  for (const pg of filhos.get(chave(doc.guid)) ?? []) {
    console.log(`\nPÁGINA ${chave(pg.guid)} "${pg.name}"`);
    for (const f of filhos.get(chave(pg.guid)) ?? []) {
      console.log(linha(f, 1).split("\n")[0].slice(0, 160));
      for (const g of filhos.get(chave(f.guid)) ?? [])
        if (["FRAME", "SECTION", "COMPONENT", "COMPONENT_SET"].includes(g.type))
          console.log(linha(g, 2).split("\n")[0].slice(0, 160));
    }
  }
} else if (a === "--busca") {
  const q = (b ?? "").toLowerCase();
  for (const n of msg.nodeChanges) {
    const t = `${n.name ?? ""} ${n.textData?.characters ?? ""}`.toLowerCase();
    if (t.includes(q)) {
      const caminho = [];
      let p = n.parentIndex?.guid;
      while (p) {
        const pn = nos.get(chave(p));
        if (!pn || pn.type === "DOCUMENT") break;
        caminho.unshift(`${pn.name} (${chave(pn.guid)})`);
        p = pn.parentIndex?.guid;
      }
      console.log(
        `${chave(n.guid)} ${n.type} "${(n.name ?? "").slice(0, 60)}"\n   em ${caminho.slice(-4).join(" › ")}`,
      );
    }
  }
} else {
  const n = nos.get(a);
  if (!n) throw new Error(`Nó ${a} não encontrado.`);
  if (b === "--texto") textos(n);
  else arvore(n, 0, b ? Number(b) : 3);
}
