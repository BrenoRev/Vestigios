// Varre as rotas do site no Chrome headless: rola cada página inteira e acusa rolagem
// horizontal, erro ou aviso de console, texto que ficou transparente depois de passar
// pela tela e falta de um único main#conteudo. Mostra o título da aba e o primeiro foco.
// Uso (com o servidor de desenvolvimento de pé):
//   node scripts/varrer-rotas.mjs [--porta 5180] [--larguras 320,360,768,1024,1280] [--reduzido] [--fonte 20]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as esperar } from "node:timers/promises";

const args = process.argv.slice(2);
const opcao = (nome, padrao) => {
  const i = args.indexOf(`--${nome}`);
  return i >= 0 ? args[i + 1] : padrao;
};
const PORTA = opcao("porta", "5180");
const LARGURAS = opcao("larguras", "320,360,768,1024,1280")
  .split(",")
  .map(Number);
const REDUZIDO = args.includes("--reduzido");
const FONTE = Number(opcao("fonte", "0"));
const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Mesmas rotas de src/routes/index.tsx, sem os redirecionamentos: rota nova entra aqui também.
const ROTAS = [
  "/",
  "/historias/casarao-da-varzea",
  "/historias/igreja-sao-jose-do-ribamar",
  "/historias/teatro-valdemar-de-oliveira",
  "/historias/teatro-valdemar-de-oliveira/por-tras-das-cortinas",
  "/historias/teatro-valdemar-de-oliveira/o-primeiro-incendio",
  "/historias/teatro-valdemar-de-oliveira/do-apogeu-a-ruina",
  "/historias/teatro-valdemar-de-oliveira/o-futuro-do-valdemar",
  "/mapa",
];

// O aviso do Motion sobre movimento reduzido é esperado no dev, e o site não tem favicon.ico.
const IGNORAR = [/Reduced Motion enabled/, /favicon\.ico/];

const proc = spawn(CHROME, [
  "--headless=new",
  "--hide-scrollbars",
  "--remote-debugging-port=0",
  `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), "vestigios-varrer-"))}`,
  "about:blank",
]);
const fechar = () => {
  try {
    proc.kill();
  } catch {
    // o Chrome já saiu
  }
};
process.on("exit", fechar);

const wsUrl = await new Promise((ok, falha) => {
  let b = "";
  proc.on("error", falha);
  proc.stderr.on("data", (d) => {
    b += d;
    const m = b.match(/ws:\/\/\S+/);
    if (m) ok(m[0]);
  });
});
const ws = new globalThis.WebSocket(wsUrl);
await new Promise((ok) => ws.addEventListener("open", ok, { once: true }));
let seq = 0;
const pendentes = new Map();
const ouvintes = [];
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pendentes.has(m.id)) {
    const p = pendentes.get(m.id);
    pendentes.delete(m.id);
    if (m.error) p.falha(new Error(JSON.stringify(m.error)));
    else p.ok(m.result);
  } else if (m.method) ouvintes.forEach((f) => f(m));
});
const cdp = (method, params = {}, sessionId) =>
  new Promise((ok, falha) => {
    const id = ++seq;
    pendentes.set(id, { ok, falha });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
const { sessionId } = await cdp("Target.attachToTarget", {
  targetId,
  flatten: true,
});
const s = (m, p) => cdp(m, p, sessionId);
const avaliar = async (expressao) =>
  (
    await s("Runtime.evaluate", {
      expression: expressao,
      returnByValue: true,
      awaitPromise: true,
    })
  ).result.value;
await s("Page.enable");
await s("Runtime.enable");
await s("Log.enable");
if (REDUZIDO)
  await s("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
if (FONTE) await s("Page.setFontSizes", { fontSizes: { standard: FONTE } });

let erros = [];
ouvintes.push((m) => {
  let texto = null;
  if (m.method === "Runtime.exceptionThrown")
    texto =
      "exceção: " +
      (m.params.exceptionDetails.exception?.description ??
        m.params.exceptionDetails.text);
  if (
    m.method === "Runtime.consoleAPICalled" &&
    ["error", "warning"].includes(m.params.type)
  )
    texto =
      `${m.params.type}: ` +
      m.params.args.map((a) => a.value ?? a.description ?? "").join(" ");
  if (m.method === "Log.entryAdded" && m.params.entry.level === "error")
    texto = `log: ${m.params.entry.text} ${m.params.entry.url ?? ""}`;
  if (texto && !IGNORAR.some((r) => r.test(texto)))
    erros.push(texto.slice(0, 200));
});

let comProblema = 0;
for (const largura of LARGURAS)
  for (const rota of ROTAS) {
    erros = [];
    await s("Emulation.setDeviceMetricsOverride", {
      width: largura,
      height: 800,
      deviceScaleFactor: 1,
      mobile: largura < 768,
    });
    const carregou = new Promise((ok) =>
      ouvintes.push((m) => m.method === "Page.loadEventFired" && ok()),
    );
    await s("Page.navigate", { url: `http://localhost:${PORTA}${rota}` });
    await carregou;
    await avaliar("document.fonts.ready.then(() => 1)");
    await esperar(600);
    const inicio = await avaliar(`(() => {
      const focaveis = [...document.querySelectorAll('a[href],button,[tabindex]:not([tabindex="-1"]),input,select,textarea')]
        .filter((e) => !e.closest('[inert]') && !e.disabled);
      return {
        titulo: document.title,
        primeiro: focaveis[0] ? (focaveis[0].textContent || '').trim().slice(0, 40) : '-',
        mains: document.querySelectorAll('main#conteudo').length,
      };
    })()`);
    // Rola em passos para disparar os efeitos de entrada e medir a rolagem lateral em cada trecho.
    let rolagemLateral = 0;
    const altura = await avaliar("document.documentElement.scrollHeight");
    for (let y = 0; y <= altura; y += 500) {
      await avaliar(`window.scrollTo(0, ${y})`);
      await esperar(120);
      const sobra = await avaliar(
        "document.documentElement.scrollWidth - document.documentElement.clientWidth",
      );
      rolagemLateral = Math.max(rolagemLateral, sobra);
    }
    await esperar(900);
    const transparentes =
      await avaliar(`[...document.querySelectorAll('main *')].filter((e) => {
      const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && parseFloat(cs.opacity) < 0.05 && cs.visibility !== 'hidden'
        && !e.closest('[aria-hidden=true]') && e.textContent.trim().length > 0;
    }).map((e) => e.tagName + ': ' + e.textContent.trim().slice(0, 30))`);
    const ok =
      rolagemLateral <= 0 &&
      erros.length === 0 &&
      transparentes.length === 0 &&
      inicio.mains === 1;
    if (!ok) comProblema++;
    console.log(
      `${ok ? "ok   " : "FALHA"} ${largura} ${rota} | rolagem lateral ${rolagemLateral} | erros ${erros.length} | transparentes ${transparentes.length} | main#conteudo ${inicio.mains} | 1º foco: ${inicio.primeiro} | aba: ${inicio.titulo}`,
    );
    for (const e of new Set(erros)) console.log(`      ${e}`);
    if (transparentes.length)
      console.log(
        `      transparentes: ${transparentes.slice(0, 5).join(", ")}`,
      );
  }

const total = LARGURAS.length * ROTAS.length;
console.log(
  `\n${total} páginas, ${comProblema} com problema${REDUZIDO ? " (movimento reduzido)" : ""}${FONTE ? ` (fonte ${FONTE}px)` : ""}`,
);
ws.close();
fechar();
process.exit(comProblema ? 1 : 0);
