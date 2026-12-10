import { ROUTES } from "@/lib/landing-content"
import { HeroScene } from "./HeroScene"
import { Container } from "./ui/Container"

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="flex flex-1 items-center bg-ink text-text-on-dark">
      <Container className="grid items-center gap-14 py-6 lg:grid-cols-2">
        <div>
          <p className="text-base font-medium text-signal">Gestor de contraseñas con acceso privado</p>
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
            Guarda tus contraseñas en una bóveda cifrada y decide desde qué equipos se puede llegar a ella.
            SecureKeys Connect abre el camino solo a los que tú autorices.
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
        </div>
        <div className="hidden lg:block">
          <HeroScene />
        </div>
      </Container>
    </section>
  )
}
