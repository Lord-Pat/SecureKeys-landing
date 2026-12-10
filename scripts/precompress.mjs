// Comprime con gzip (nivel 9) los JS y CSS de .next/static tras `next build`.
// Next.config.ts añade Content-Encoding: gzip a esas rutas.
import { gzipSync } from "node:zlib"
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs"
import { join } from "node:path"

const root = join(".next", "static", "chunks")
let n = 0, before = 0, after = 0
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
console.log(`precompress: ${n} archivos, ${before} -> ${after} bytes`)
