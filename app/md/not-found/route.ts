import { notFoundMarkdown } from "@/lib/site"

// Cuerpo Markdown del 404 para agentes (Accept: text/markdown). Mantiene el estado 404.
export const dynamic = "force-static"

export function GET() {
  return new Response(notFoundMarkdown(), {
    status: 404,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  })
}
