import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Compresión gzip de HTML/JS/CSS en `next start` (en Vercel la hace la CDN).
  compress: true,

  // URL distinta por despliegue (?dpl=<sha>): evita que la CDN reutilice archivos
  // viejos (sin comprimir) bajo la misma URL que los JS/CSS precomprimidos.
  deploymentId: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12),

  async headers() {
    return [
      {
        // JS y CSS ya vienen en gzip desde scripts/precompress.mjs (tras `next build`).
        source: "/_next/static/:path*/:file(.+\\.(?:js|css))",
        headers: [{ key: "Content-Encoding", value: "gzip" }],
      },
      {
        // El favicon se sirve como /favicon.ico?favicon.<hash>.ico (la URL cambia si
        // cambia el archivo), así que puede cachearse 1 año como el resto de estáticos.
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ]
  },
}

export default nextConfig
