import { ROUTES } from "@/lib/landing-content"
import { Container } from "./ui/Container"

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-ink text-center">
      <Container className="py-16 md:py-[104px]">
        <h2 id="cta-title" className="mx-auto max-w-3xl font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-white md:text-[48px]">
          Protege lo que guardas. Controla desde dónde accedes.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[18px] leading-[1.6] text-text-muted-dark">
          Descubre cómo SecureKeys combina la gestión de credenciales con un modelo de acceso basado en
          dispositivos autorizados.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={ROUTES.register} className="rounded-[10px] bg-signal px-6 py-[15px] font-semibold text-ink transition-opacity hover:opacity-90">
            Empezar con SecureKeys
          </a>
          <a href="#connect" className="rounded-[10px] border border-slate-light px-6 py-[15px] font-semibold text-text-on-dark transition-colors hover:border-text-muted-dark">
            Conoce Connect
          </a>
        </div>
      </Container>
    </section>
  )
}
