import { steps } from "@/lib/landing-content"
import { Container } from "./ui/Container"
import { SectionHeading } from "./ui/SectionHeading"

export function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="bg-mist pb-16 md:pb-[104px]">
      <Container>
        <SectionHeading id="como-title" eyebrow="Cómo funciona">
          Cuatro pasos hasta tu Vault.
        </SectionHeading>
        <ol className="mt-12 grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
          {steps.map((s, i) => (
            <li key={s.title} className={`border-t-[3px] pt-5 ${i === steps.length - 1 ? "border-signal" : "border-text"}`}>
              <p className="font-mono text-sm text-text-muted">Paso {i + 1}</p>
              <h3 className="mt-2 font-display text-[22px] font-bold">{s.title}</h3>
              <p className="mt-2 leading-[1.6] text-text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
