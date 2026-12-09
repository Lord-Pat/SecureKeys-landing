import { ROUTES } from "@/lib/landing-content"
import { AccessFlowDemo } from "./AccessFlowDemo"
import { Container } from "./ui/Container"
import { Eyebrow } from "./ui/Eyebrow"

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="flex flex-1 items-center bg-ink text-text-on-dark">
      <Container className="grid items-center gap-14 py-10 md:py-12 lg:grid-cols-2">
        <div>
          <Eyebrow dark>Gestión de credenciales y acceso privado</Eyebrow>
          <h1
            id="hero-title"
            className="mt-4 font-display text-[38px] font-bold leading-[1.04] tracking-[-0.03em] text-white md:text-[54px]"
          >
            Tus credenciales.
            <br />
            Tus dispositivos.
            <br />
            Tu control.
          </h1>
          <p className="mt-6 max-w-xl text-[18px] leading-[1.6] text-text-muted-dark">
            SecureKeys protege y organiza tus contraseñas en una bóveda cifrada a la que solo se llega
            mediante una conexión privada, desde equipos que tú has autorizado con SecureKeys Connect.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={ROUTES.register}
              className="rounded-[10px] bg-signal px-6 py-[15px] font-semibold text-ink transition-opacity hover:opacity-90"
            >
              Crear cuenta
            </a>
            <a
              href="#como-funciona"
              className="rounded-[10px] border border-slate-light px-6 py-[15px] font-semibold text-text-on-dark transition-colors hover:border-text-muted-dark"
            >
              Descubre cómo funciona
            </a>
          </div>
          <p className="mt-6 text-sm text-text-subtle-dark">
            Proyecto en desarrollo · Primera versión de Connect planteada para Windows
          </p>
        </div>
        <AccessFlowDemo />
      </Container>
    </section>
  )
}
