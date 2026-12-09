import { problems } from "@/lib/landing-content"
import { Container } from "./ui/Container"
import { SectionHeading } from "./ui/SectionHeading"

export function ProblemSection() {
  return (
    <section aria-labelledby="problema-title" className="bg-mist py-16 md:py-[104px]">
      <Container>
        <SectionHeading id="problema-title" eyebrow="El problema" className="max-w-3xl">
          No basta con proteger lo que guardas. También importa desde dónde se accede.
        </SectionHeading>
        <div className="mt-12 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
          {problems.map((p) => (
            <article key={p.title} className="rounded-2xl border border-line bg-paper p-7">
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-3 leading-[1.6] text-text-muted">{p.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
