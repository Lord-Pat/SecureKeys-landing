import { ROUTES } from "@/lib/landing-content"
import { HeroEffects } from "./HeroEffects"
import { Container } from "./ui/Container"
import { IsoFigure } from "./ui/IsoFigure"

const CABLE = "M205 232 C205 300 240 335 318 335"

export function Hero() {
  return (
    <section
      id="inicio"
      data-stage="0"
      aria-labelledby="hero-title"
      className="hero flex flex-1 items-center bg-ink text-text-on-dark"
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-grid-spot" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <Container className="relative grid items-center gap-10 py-8 min-[900px]:grid-cols-2 min-[900px]:gap-14 min-[900px]:py-6">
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
            <span className="beam">
              <a
                href={ROUTES.register}
                className="block rounded-[10px] bg-signal px-6 py-[15px] font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Crear cuenta
              </a>
            </span>
            <a
              href="#como-funciona"
              className="rounded-[10px] border border-slate-light px-6 py-[15px] font-semibold text-text-on-dark transition-colors hover:border-text-muted-dark"
            >
              Descubre cómo funciona
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[520px] min-[900px]:w-[min(520px,calc((100vh-250px)*1.04))]">
          <div className="hero-tilt relative aspect-[520/500]">
            {/* Cotas del plano */}
            <svg viewBox="0 0 520 500" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
              <g stroke="#3a4350" strokeWidth="1">
                <path d="M30 250 L150 319" />
                <path d="M26 258 L34 242 M146 327 L154 311" />
                <path d="M440 265 V405" />
                <path d="M432 265 H448 M432 405 H448" />
              </g>
              <g fill="#5a6472" fontFamily="var(--font-mono), ui-monospace, monospace" fontSize="10">
                <text transform="translate(70 276) rotate(30)">equipo vinculado</text>
                <text transform="translate(459 345) rotate(-90)">cifrado</text>
              </g>
            </svg>

            <div role="img" aria-label="Escena isométrica de demostración: un portátil conectado por un cable privado a una vault" className="absolute inset-0">
              <div className="absolute left-0 top-[10%] w-[56%]">
                <IsoFigure
                  figure="laptop"
                  intensity={0.6}
                  label="Portátil isométrico: la altura del puntero abre la tapa"
                  className="iso iso-laptop w-full"
                />
              </div>
              {/* Centrada en el extremo del cable (318, 335 de 520×500) */}
              <div className="absolute left-[47.7%] top-[47%] w-[48%]">
                <IsoFigure
                  figure="vault"
                  label="Puerta de una bóveda: al girar el puntero alrededor del dial, este gira"
                  className="iso iso-vault w-full"
                />
              </div>
              <svg viewBox="0 0 520 500" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
                <path d={CABLE} stroke="#3a4350" strokeWidth="2" strokeLinecap="round" />
                <path d={CABLE} pathLength={1} stroke="#2bd4a4" strokeWidth="2.5" strokeLinecap="round" className="cable-fill" />
                <path d={CABLE} pathLength={1} stroke="#e8fff7" strokeWidth="2.5" strokeLinecap="round" className="pulse" />
              </svg>
            </div>

            <div className="glass left-0 top-[6%]">
              <span className="dot" aria-hidden="true" />
              <div>
                <p className="font-semibold leading-tight text-white">Portátil de trabajo</p>
                <p className="text-sm leading-tight text-text-muted-dark">Vinculado y autorizado</p>
              </div>
            </div>
            <div className="glass bottom-[4%] left-[4%]">
              <span className="dot dot-connect" aria-hidden="true" />
              <div>
                <p className="font-semibold leading-tight text-white">SecureKeys Connect</p>
                <p className="text-sm leading-tight text-text-muted-dark">
                  <span className="sub-s0">En espera</span>
                  <span className="sub-s1">Verificando…</span>
                  <span className="sub-s2">Canal privado activo</span>
                </p>
              </div>
            </div>
            <div className="glass right-0 top-[24%]">
              <svg viewBox="0 0 24 24" fill="none" stroke="#2bd4a4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5 flex-none">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <div>
                <p className="font-semibold leading-tight text-white">Tu Vault</p>
                <p className="text-sm leading-tight text-text-muted-dark">Cifrada · la abres tú</p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-4 text-sm">
            {/* Solo para lectores de pantalla: anuncia el estado sin mostrar texto */}
            <p aria-live="polite" className="sr-only">
              Demostración · <span data-hero-status>Equipo listo para conectar</span>
            </p>
            <button
              type="button"
              data-hero-replay
              className="shrink-0 rounded-[10px] border border-slate-light px-4 py-2 font-medium text-text-on-dark transition-colors hover:border-text-muted-dark"
            >
              Repetir
            </button>
          </div>
        </div>
      </Container>

      <HeroEffects />
    </section>
  )
}
