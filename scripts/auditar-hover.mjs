// Passa o mouse em cada clicável visível das rotas e acusa clicável sem hover, que muda de
// tamanho, que passa a transbordar, coberto por outro elemento no ponto do mouse ou com
// cursor que não é a mão. Os acordeões do Guia são abertos antes, para auditar o conteúdo deles.
// Uso (com o servidor de desenvolvimento de pé):
//   node scripts/auditar-hover.mjs [--porta 5180] [--larguras 1024,360]
// Achados já conhecidos: "Afastar" desabilitado no zoom mínimo (cursor padrão) e marcadores
// vizinhos do mapa na vista inteira (cobertos); só o que fugir disso é novo.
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
const LARGURAS = opcao("larguras", "1024,360").split(",").map(Number);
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

const proc = spawn(CHROME, [
  "--headless=new",
  "--hide-scrollbars",
  "--remote-debugging-port=0",
  `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), "vestigios-hover-"))}`,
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

// O estilo compara o clicável e até 25 descendentes, porque o hover costuma mudar um filho
// (rótulo sublinhado, seta que anda), não a caixa do clicável.
const AJUDA = `
window.__clicaveis = () => [...document.querySelectorAll('a[href],button,[role=button],input[type=range],summary,label[for]')].filter((el) => {
  const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
  return r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.display !== 'none'
    && !el.closest('[aria-hidden=true]') && !el.closest('dialog:not([open])');
});
window.__nome = (el) => (el.getAttribute('aria-label') || el.textContent || el.getAttribute('href') || el.tagName).replace(/\\s+/g, ' ').trim().slice(0, 60);
window.__estilo = (el) => [el, ...el.querySelectorAll('*')].slice(0, 25).map((n) => {
  const c = getComputedStyle(n);
  return [c.color, c.backgroundColor, c.textDecorationLine, c.fontWeight, c.borderTopWidth, c.borderTopColor, c.transform, c.scale, c.translate, c.opacity, c.boxShadow, c.fontSize, c.outlineStyle].join('|');
}).join('#');
window.__medidas = (el) => {
  const anc = []; let n = el;
  for (let i = 0; i < 4 && n; i++) { anc.push({ w: n.offsetWidth, h: n.offsetHeight }); n = n.parentElement; }
  const filhos = [...el.querySelectorAll('*')].slice(0, 25).map((k) => ({ sw: k.scrollWidth, cw: k.clientWidth, sh: k.scrollHeight, ch: k.clientHeight }));
  return { anc, filhos };
};
`;

const achados = [];
for (const largura of LARGURAS)
  for (const rota of ROTAS) {
    await s("Emulation.setDeviceMetricsOverride", {
      width: largura,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const carregou = new Promise((ok) =>
      ouvintes.push((m) => m.method === "Page.loadEventFired" && ok()),
    );
    await s("Page.navigate", { url: `http://localhost:${PORTA}${rota}` });
    await carregou;
    await avaliar("document.fonts.ready.then(() => 1)");
    await esperar(700);
    await avaliar(
      `document.querySelectorAll('#guia-de-leitura button[aria-expanded="false"]').forEach((b) => b.click())`,
    );
    await esperar(400);
    await avaliar(AJUDA);
    const total = await avaliar("window.__clicaveis().length");
    for (let i = 0; i < total; i++) {
      const info = await avaliar(`(() => {
        const el = window.__clicaveis()[${i}]; if (!el) return null;
        el.scrollIntoView({ block: 'center' });
        return { nome: window.__nome(el), tag: el.tagName.toLowerCase(), cursor: getComputedStyle(el).cursor };
      })()`);
      if (!info) continue;
      await esperar(120);
      const pos = await avaliar(
        `(() => { const r = window.__clicaveis()[${i}].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`,
      );
      await s("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1 });
      await esperar(380);
      const antes = await avaliar(
        `(() => { const el = window.__clicaveis()[${i}]; return { e: window.__estilo(el), m: window.__medidas(el) }; })()`,
      );
      await s("Input.dispatchMouseEvent", {
        type: "mouseMoved",
        x: pos.x,
        y: pos.y,
      });
      await esperar(420);
      const depois = await avaliar(`(() => {
        const el = window.__clicaveis()[${i}]; const alvo = document.elementFromPoint(${pos.x}, ${pos.y});
        return { e: window.__estilo(el), m: window.__medidas(el), coberto: !(el === alvo || el.contains(alvo)) };
      })()`);
      const problemas = [];
      if (antes.e === depois.e && !depois.coberto && info.tag !== "input")
        problemas.push("sem hover");
      antes.m.anc.forEach((a, k) => {
        const d = depois.m.anc[k];
        if (d && (Math.abs(a.w - d.w) > 1 || Math.abs(a.h - d.h) > 1))
          problemas.push(
            `${k === 0 ? "clicável" : "ancestral"} muda de tamanho`,
          );
      });
      antes.m.filhos.forEach((a, k) => {
        const d = depois.m.filhos[k];
        if (
          d &&
          ((d.sh > d.ch + 1 && a.sh <= a.ch + 1) ||
            (d.sw > d.cw + 1 && a.sw <= a.cw + 1))
        )
          problemas.push("filho passa a transbordar");
      });
      if (depois.coberto)
        problemas.push("coberto por outro elemento no ponto do mouse");
      if (info.cursor !== "pointer" && info.tag !== "input")
        problemas.push(`cursor ${info.cursor}`);
      for (const p of new Set(problemas))
        achados.push({ largura, rota, nome: info.nome, problema: p });
    }
    console.log(`${largura} ${rota}: ${total} clicáveis`);
  }

const resumo = new Map();
for (const a of achados) {
  const chave = `${a.problema} :: ${a.nome}`;
  if (!resumo.has(chave)) resumo.set(chave, new Set());
  resumo.get(chave).add(`${a.largura} ${a.rota}`);
}
console.log(achados.length ? "\nAchados:" : "\nNenhum achado.");
for (const [chave, onde] of resumo)
  console.log(`• ${chave} → ${[...onde].join(", ")}`);
ws.close();
fechar();
