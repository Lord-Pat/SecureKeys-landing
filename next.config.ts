import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Compresión gzip de HTML/JS/CSS en `next start` (en Vercel la hace la CDN).
  compress: true,

  async headers() {
    return [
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
