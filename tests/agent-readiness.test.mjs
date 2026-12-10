// Pruebas de preparación para agentes. Sin dependencias: usa `node --test`.
// Uso:  npm run build && npm start   (en otra terminal)  →  npm run test:agent
// Otra URL (p. ej. producción):  BASE_URL=https://secure-keys-landing.vercel.app npm run test:agent
import test from "node:test"
import assert from "node:assert/strict"

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "")
const get = (path, accept) =>
  fetch(BASE + path, { headers: accept ? { Accept: accept } : {}, redirect: "follow" })
const visibleText = (html) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()

test("home: HTML con >=500 caracteres de texto y un único H1, sin JS", async () => {
  const res = await get("/", "text/html")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/html/)
  const html = await res.text()
  assert.ok(visibleText(html).length >= 500, "texto insuficiente en el HTML inicial")
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1)
  assert.ok(!/<h3/.test(html) || /<h2/.test(html), "niveles de encabezado no secuenciales")
})

test("home: metadatos canonical, lang, og:image y og:type", async () => {
  const html = await (await get("/", "text/html")).text()
  assert.match(html, /<html[^>]*lang="es"/)
  assert.match(html, /<link rel="canonical" href="https?:\/\/[^"]+"/)
  assert.match(html, /<meta property="og:image" content="https?:\/\/[^"]+"/)
  assert.match(html, /<meta property="og:type" content="website"/)
})

test("home: JSON-LD válido con SoftwareApplication", async () => {
  const html = await (await get("/", "text/html")).text()
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(m, "falta JSON-LD")
  const data = JSON.parse(m[1])
  const types = data["@graph"].map((n) => n["@type"])
  assert.ok(types.includes("SoftwareApplication"))
  const app = data["@graph"].find((n) => n["@type"] === "SoftwareApplication")
  for (const k of ["name", "description", "url"]) assert.ok(app[k], `falta ${k}`)
})

test("negociación Markdown: Accept text/markdown devuelve Markdown con Vary: Accept", async () => {
  const res = await get("/", "text/markdown")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  assert.match(res.headers.get("vary") ?? "", /\bAccept\b/i)
  const body = await res.text()
  assert.match(body, /^# SecureKeys/m)
  assert.ok(body.length > 200)
})

test("negociación Markdown: Accept text/html sigue devolviendo HTML", async () => {
  const res = await get("/", "text/html")
  assert.match(res.headers.get("content-type"), /^text\/html/)
})

test("404: estado 404 en HTML y cuerpo Markdown con enlaces si se pide markdown", async () => {
  const path = "/__ruta-que-no-existe"
  assert.equal((await get(path, "text/html")).status, 404)
  const res = await get(path, "text/markdown")
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  const body = await res.text()
  assert.ok(body.length >= 20)
  assert.match(body, /llms\.txt|sitemap\.xml/)
})

test("llms.txt: existe y tiene sección 'Cuándo usar'", async () => {
  const res = await get("/llms.txt")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/plain/)
  assert.match(await res.text(), /^## Cuándo usar.*When to use/m)
})

test("sitemap.xml: XML válido con la home y lastmod", async () => {
  const res = await get("/sitemap.xml")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /xml/)
  const xml = await res.text()
  assert.match(xml, /<urlset[^>]*sitemaps\.org\/schemas\/sitemap/)
  assert.match(xml, /<loc>https?:\/\/[^<]+<\/loc>/)
  assert.match(xml, /<lastmod>\d{4}-\d{2}-\d{2}/)
})

test("robots.txt: referencia el sitemap", async () => {
  const txt = await (await get("/robots.txt")).text()
  assert.match(txt, /^Sitemap: https?:\/\/.+\/sitemap\.xml/m)
})

test("opengraph-image: devuelve un PNG", async () => {
  const res = await get("/opengraph-image")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /image\/png/)
})
