import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Compresión gzip de HTML/JS/CSS en `next start` (en Vercel la hace la CDN).
  compress: true,

  // Negociación de contenido: "/" con `Accept: text/markdown` devuelve la versión Markdown
  // (route handler estático) y cualquier ruta inexistente devuelve un 404 en Markdown.
  // Son rewrites de configuración: no añaden ejecución a las peticiones normales (HTML).
  async rewrites() {
    const acceptsMarkdown = [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }]
    return {
      beforeFiles: [{ source: "/", has: acceptsMarkdown, destination: "/md/home" }],
      afterFiles: [],
      fallback: [{ source: "/:path*", has: acceptsMarkdown, destination: "/md/not-found" }],
    }
  },

  async headers() {
    return [
      {
        // La respuesta de "/" depende de la cabecera Accept (HTML o Markdown).
        source: "/",
        headers: [{ key: "Vary", value: "Accept" }],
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
