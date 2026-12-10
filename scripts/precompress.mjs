// Comprime con gzip (nivel 9) los JS y CSS de .next/static tras `next build`.
// next.config.ts añade Content-Encoding: gzip a esas rutas, así que si no se
// comprime ningún archivo el build FALLA a propósito (evita servir JS sin comprimir
// con cabecera gzip).
import { gzipSync } from "node:zlib"
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from "node:fs"
import { join } from "node:path"

const root = join(".next", "static")
let n = 0, before = 0, after = 0
if (existsSync(root)) {
  for (const f of readdirSync(root, { recursive: true })) {
    if (!/\.(js|css)$/.test(f)) continue
    const p = join(root, f)
    if (!statSync(p).isFile()) continue
    const buf = readFileSync(p)
    if (buf[0] === 0x1f && buf[1] === 0x8b) continue // ya comprimido
    const gz = gzipSync(buf, { level: 9 })
    writeFileSync(p, gz)
    n++; before += buf.length; after += gz.length
  }
}
if (n === 0) {
  console.error("precompress: no se encontró ningún .js/.css en .next/static. Contenido de .next:")
  for (const d of existsSync(".next") ? readdirSync(".next") : []) console.error("  .next/" + d)
  if (existsSync(root)) for (const d of readdirSync(root)) console.error("  .next/static/" + d)
  process.exit(1)
}
console.log(`precompress: ${n} archivos, ${before} -> ${after} bytes`)
