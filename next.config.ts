import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Compresión gzip de HTML/JS/CSS en `next start` (en Vercel la hace la CDN).
  compress: true,

  async headers() {
    return [
      {
        // JS y CSS ya vienen en gzip desde scripts/precompress.mjs (tras `next build`).
        source: "/_next/static/:path*/:file(.+\\.(?:js|css))",
        headers: [{ key: "Content-Encoding", value: "gzip" }],
      },
      {
        // El favicon no está versionado en su ruta por defecto (/favicon.ico):
        // 1 día en el navegador y revalidación en segundo plano durante 7 días.
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ]
  },
}

export default nextConfig
