import { Hero } from "@/components/landing/Hero"
import { SiteHeader } from "@/components/landing/SiteHeader"

export default function Page() {
  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-ink">
      <SiteHeader />
      <main id="contenido" className="flex min-h-0 flex-1 flex-col">
        <Hero />
      </main>
    </div>
  )
}
