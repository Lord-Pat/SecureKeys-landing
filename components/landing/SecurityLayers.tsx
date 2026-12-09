import { layers } from "@/lib/landing-content"
import { Container } from "./ui/Container"
import { SectionHeading } from "./ui/SectionHeading"

export function SecurityLayers() {
  return (
    <section id="seguridad" aria-labelledby="seguridad-title" className="border-y border-line bg-paper py-16 md:py-[104px]">
      <Container className="grid gap-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <SectionHeading id="seguridad-title" eyebrow="Seguridad">
            Varias capas. Un mismo objetivo.
          </SectionHeading>
          <p className="mt-6 text-[18px] leading-[1.6] text-text-muted">
            Cada control responde a una pregunta distinta. Superar uno no concede automáticamente los demás.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {layers.map((l) => (
            <article key={l.tag} className="rounded-2xl bg-mist p-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-signal-deep">{l.tag}</p>
              <h3 className="mt-3 font-display text-xl font-bold">{l.title}</h3>
              <p className="mt-2 leading-[1.6] text-text-muted">{l.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
