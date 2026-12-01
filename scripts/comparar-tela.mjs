// Captura o site no Chrome headless numa largura exata e monta, ao lado da
// exportação do Figma, um painel Figma | site | diferença (ADR-023).
// node scripts/comparar-tela.mjs --url http://localhost:5173/ --largura 360 \
//   [--seletor "#hero"] [--ref "figma/prototipo/Hero Section.png"] \
//   [--saida figma/comparacoes/hero-360] [--reduzido]
// Sem --ref, só salva a captura. Saída fatiada em blocos de 1400 px de altura.
import { Buffer } from "node:buffer";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as esperar } from "node:timers/promises";
import sharp from "sharp";

const args = process.argv.slice(2);
const opc = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? args[i + 1] : padrao;
};
const url = opc("url", "http://localhost:5173/");
const largura = Number(opc("largura", "1024"));
const seletor = opc("seletor");
const ref = opc("ref");
const saida = opc("saida", `figma/comparacoes/tela-${largura}`);
const reduzido = args.includes("--reduzido");
const FATIA = 1400;

const CHROMES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);
const chrome = CHROMES.find((c) => fs.existsSync(c));
if (!chrome) throw new Error("Chrome não encontrado; defina CHROME_PATH.");

const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "vestigios-chrome-"));
const proc = spawn(chrome, [
  "--headless=new",
  "--hide-scrollbars",
  "--remote-debugging-port=0",
  `--user-data-dir=${perfil}`,
  "--no-first-run",
  "--no-default-browser-check",
  "about:blank",
]);

const wsUrl = await new Promise((ok, erro) => {
  let buf = "";
  proc.stderr.on("data", (d) => {
    buf += d.toString();
    const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) ok(m[1]);
  });
  proc.on("exit", () => erro(new Error(`Chrome saiu:\n${buf}`)));
});

const ws = new globalThis.WebSocket(wsUrl);
await new Promise((ok) => ws.addEventListener("open", ok, { once: true }));
let seq = 0;
const pendentes = new Map();
const ouvintes = [];
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pendentes.has(m.id)) {
    const { ok, erro } = pendentes.get(m.id);
    pendentes.delete(m.id);
    if (m.error) erro(new Error(JSON.stringify(m.error)));
    else ok(m.result);
  } else if (m.method) for (const f of ouvintes) f(m);
});
const cdp = (method, params = {}, sessionId) =>
  new Promise((ok, erro) => {
    const id = ++seq;
    pendentes.set(id, { ok, erro });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

try {
  const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  const s = (m, p) => cdp(m, p, sessionId);
  const avaliar = async (expr) =>
    (await s("Runtime.evaluate", { expression: expr, returnByValue: true }))
      .result.value;

  const erros = [];
  ouvintes.push((m) => {
    if (m.sessionId !== sessionId) return;
    if (m.method === "Runtime.exceptionThrown")
      erros.push(m.params.exceptionDetails.exception?.description ?? "erro");
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error")
      erros.push(m.params.args.map((a) => a.value ?? a.description).join(" "));
  });
  await s("Runtime.enable");
  await s("Page.enable");
  const metrica = (altura) =>
    s("Emulation.setDeviceMetricsOverride", {
      width: largura,
      height: altura,
      deviceScaleFactor: 1,
      mobile: largura < 768,
    });
  await metrica(900);
  await s("Emulation.setEmulatedMedia", {
    features: [
      {
        name: "prefers-reduced-motion",
        value: reduzido ? "reduce" : "no-preference",
      },
    ],
  });
  const carregou = new Promise((ok) =>
    ouvintes.push((m) => m.method === "Page.loadEventFired" && ok()),
  );
  await s("Page.navigate", { url });
  await carregou;
  await avaliar("document.fonts.ready.then(() => true)");
  await esperar(800);

  // Viewport do tamanho da página inteira: imagens lazy e gatilhos de
  // useInView disparam como se o leitor tivesse rolado até elas.
  const alturaPagina = await avaliar("document.documentElement.scrollHeight");
  await metrica(alturaPagina);
  await esperar(2500);

  let clip;
  if (seletor) {
    clip = await avaliar(`(() => {
      const el = document.querySelector(${JSON.stringify(seletor)});
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height, scale: 1 };
    })()`);
    if (!clip) throw new Error(`Seletor ${seletor} não encontrado.`);
  }
  const larguraReal = await avaliar("document.documentElement.scrollWidth");
  const { data } = await s("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    ...(clip ? { clip } : {}),
  });
  const site = Buffer.from(data, "base64");

  fs.mkdirSync(path.dirname(saida), { recursive: true });
  const metaSite = await sharp(site).metadata();
  const relatorio = [
    `largura ${largura}${reduzido ? " (movimento reduzido)" : ""}${seletor ? ` · ${seletor}` : ""}`,
    `site: ${metaSite.width}×${metaSite.height}`,
  ];
  if (larguraReal > largura)
    relatorio.push(`ROLAGEM HORIZONTAL: conteúdo com ${larguraReal}px`);
  if (erros.length) relatorio.push(`ERROS NO CONSOLE: ${erros.join(" | ")}`);

  let painel;
  if (ref) {
    const metaRef = await sharp(ref).metadata();
    relatorio.push(
      `figma: ${metaRef.width}×${metaRef.height} · diferença de altura ${metaSite.height - metaRef.height}px`,
    );
    const w = metaRef.width;
    const h = Math.max(metaRef.height, metaSite.height);
    const preparar = async (img) => {
      const r = await sharp(img)
        .resize({ width: w })
        .flatten({ background: "#ffffff" })
        .removeAlpha()
        .raw()
        .toBuffer();
      const out = Buffer.alloc(w * h * 3, 255);
      r.copy(out, 0, 0, Math.min(r.length, out.length));
      return out;
    };
    const b = await preparar(site);
    // Exportações com "excluir fundo" vêm transparentes: a referência é posta
    // sobre a captura, e a cor de fundo precisa ser conferida no fig-no.
    let a;
    if (metaRef.hasAlpha) {
      relatorio.push(
        "referência com transparência: o fundo do painel Figma vem do site; confira a cor de fundo com fig-no",
      );
      const base = await sharp(b, { raw: { width: w, height: h, channels: 3 } })
        .png()
        .toBuffer();
      const frente = await sharp(ref).resize({ width: w }).png().toBuffer();
      a = await sharp(base)
        .composite([{ input: frente, left: 0, top: 0 }])
        .removeAlpha()
        .raw()
        .toBuffer();
    } else a = await preparar(ref);
    const diff = Buffer.alloc(w * h * 3);
    let diferentes = 0;
    for (let i = 0; i < w * h * 3; i += 3) {
      const d =
        Math.abs(a[i] - b[i]) +
        Math.abs(a[i + 1] - b[i + 1]) +
        Math.abs(a[i + 2] - b[i + 2]);
      if (d > 60) {
        diferentes++;
        diff[i] = 230;
        diff[i + 1] = 30;
        diff[i + 2] = 30;
      } else {
        const cinza = (a[i] + a[i + 1] + a[i + 2]) / 12 + 170;
        diff[i] = diff[i + 1] = diff[i + 2] = cinza;
      }
    }
    relatorio.push(
      `pixels diferentes: ${((diferentes / (w * h)) * 100).toFixed(1)}% (referência; foto ausente e texto provisório também contam)`,
    );
    const img = (buf) =>
      sharp(buf, { raw: { width: w, height: h, channels: 3 } })
        .png()
        .toBuffer();
    const sep = 12;
    painel = await sharp({
      create: {
        width: w * 3 + sep * 2,
        height: h,
        channels: 3,
        background: "#ff00ff",
      },
    })
      .composite([
        { input: await img(a), left: 0, top: 0 },
        { input: await img(b), left: w + sep, top: 0 },
        { input: await img(diff), left: (w + sep) * 2, top: 0 },
      ])
      .png()
      .toBuffer();
  } else painel = site;

  const meta = await sharp(painel).metadata();
  const arquivos = [];
  for (let topo = 0, n = 1; topo < meta.height; topo += FATIA, n++) {
    const arq = `${saida}-${n}.png`;
    await sharp(painel)
      .extract({
        left: 0,
        top: topo,
        width: meta.width,
        height: Math.min(FATIA, meta.height - topo),
      })
      .toFile(arq);
    arquivos.push(arq);
  }
  fs.writeFileSync(`${saida}-site.png`, site);
  console.log([...relatorio, ...arquivos.map((a) => `→ ${a}`)].join("\n"));
} finally {
  ws.close();
  const saiu = new Promise((ok) => proc.once("exit", ok));
  proc.kill();
  await Promise.race([saiu, esperar(3000)]);
  fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5 });
}
