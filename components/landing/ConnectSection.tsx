import { connectSteps, ROUTES } from "@/lib/landing-content"
import { Container } from "./ui/Container"
import { SectionHeading } from "./ui/SectionHeading"

export function ConnectSection() {
  return (
    <section id="connect" aria-labelledby="connect-title" className="bg-mist pb-16 md:pb-[104px]">
      <Container>
        <div className="grid gap-12 rounded-3xl bg-ink p-8 md:p-14 lg:grid-cols-2">
          <div>
            <SectionHeading id="connect-title" eyebrow="SecureKeys Connect" dark>
              Tu dispositivo es parte de la seguridad.
            </SectionHeading>
            <p className="mt-6 text-[18px] leading-[1.6] text-text-muted-dark">
              Connect es el cliente que vincula tu equipo, verifica su autorización y establece la
              conexión necesaria para llegar al entorno privado. No es un complemento opcional ni una VPN
              para navegar: es la puerta de entrada a SecureKeys.
            </p>
            <a
              href={ROUTES.login}
              className="mt-8 inline-block rounded-[10px] border border-signal px-6 py-[15px] font-semibold text-signal transition-colors hover:bg-signal hover:text-ink"
            >
              Accede a tu cuenta para descargar Connect
            </a>
          </div>
          <ol className="space-y-4">
            {connectSteps.map((s) => (
              <li key={s.n} className="flex gap-4 rounded-2xl border border-slate bg-graphite p-5">
                <span className="font-mono text-sm text-signal">{s.n}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-1 text-text-muted-dark">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
