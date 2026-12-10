import { Hero } from "@/components/landing/Hero"
import { SiteHeader } from "@/components/landing/SiteHeader"
import { PRODUCT } from "@/lib/site"

export default function Page() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-ink min-[900px]:h-screen min-[900px]:w-screen min-[900px]:overflow-hidden">
      <SiteHeader />
      <main id="contenido" className="flex min-h-0 flex-1 flex-col">
        <Hero />
        {/* Descripción textual del producto: está en el HTML inicial (sin JS) para lectores
            de pantalla y agentes; no altera el diseño visual. */}
        <section className="sr-only" aria-label="Resumen de SecureKeys">
          {PRODUCT.sections.map((s) => (
            <div key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
