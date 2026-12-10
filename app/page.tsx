import { Hero } from "@/components/landing/Hero"
import { SiteHeader } from "@/components/landing/SiteHeader"

export default function Page() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-ink min-[900px]:h-screen min-[900px]:w-screen min-[900px]:overflow-hidden">
      <SiteHeader />
      <main id="contenido" className="flex min-h-0 flex-1 flex-col">
        <Hero />
      </main>
    </div>
  )
}
