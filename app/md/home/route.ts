import { homeMarkdown } from "@/lib/site"

// Versión Markdown de la home. Se sirve cuando la petición a "/" trae
// `Accept: text/markdown` (ver rewrites en next.config.ts). Estático en build.
export const dynamic = "force-static"

export function GET() {
  return new Response(homeMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  })
}
