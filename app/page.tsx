import { Hero } from "@/components/landing/Hero"
import { SiteHeader } from "@/components/landing/SiteHeader"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <SiteHeader />
      <main id="contenido" className="flex flex-1 flex-col">
        <Hero />
      </main>
    </div>
  )
}
