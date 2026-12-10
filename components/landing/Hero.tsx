import { ROUTES } from "@/lib/landing-content"
import { HeroEffects } from "./HeroEffects"
import { Container } from "./ui/Container"
import { IsoFigure } from "./ui/IsoFigure"

// Canal: del puerto del portátil a la base de la puerta de la vault (segmentos a ±30°)
const CHANNEL = "M207 230 L171 251 L318 335"

// Paquete: proyección isométrica de una tarjeta de 44×30 y 6 de grosor, a 18 de altura
const iso = (u: number, v: number, z: number) =>
  `${(0.866 * (u - v)).toFixed(2)},${(0.5 * (u + v) - z).toFixed(2)}`
const pts = (...p: [number, number, number][]) => p.map((q) => iso(...q)).join(" ")
const HW = 22,
  HD = 15,
  Z0 = 18,
  Z1 = 24
const PACKET = {
  top: pts([-HW, -HD, Z1], [HW, -HD, Z1], [HW, HD, Z1], [-HW, HD, Z1]),
  sideU: pts([HW, -HD, Z1], [HW, HD, Z1], [HW, HD, Z0], [HW, -HD, Z0]),
  sideV: pts([-HW, HD, Z1], [HW, HD, Z1], [HW, HD, Z0], [-HW, HD, Z0]),
  shadow: pts([-HW, -HD, 0], [HW, -HD, 0], [HW, HD, 0], [-HW, HD, 0]),
}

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
          <h1
            id="hero-title"
            className="font-display text-[56px] font-bold leading-[1] tracking-[-0.04em] text-white md:text-[96px]"
          >
            SecureKeys
          </h1>
          <p className="mt-5 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-text-on-dark md:text-[32px]">
            Tus credenciales.
            <br />
            Tus dispositivos.
            <br />
            Tu control.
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

        {/* La caja se recorta a lo que se dibuja (x 36–430, y 74–418 del plano de 520×500)
            y se alinea a la derecha: así el margen derecho iguala al izquierdo. */}
        <div className="mx-auto w-full max-w-[520px] min-[900px]:mr-0 min-[900px]:ml-auto min-[900px]:w-[min(100%,calc((100vh-200px)*1.145))] min-[900px]:max-w-none">
          <div
            role="img"
            aria-label="Ilustración: desde tu portátil autorizado, tus contraseñas viajan cifradas hasta tu Vault, donde quedan guardadas"
            className="hero-tilt relative aspect-[394/344]"
          >
            <div className="absolute left-[-9.14%] top-[-6.98%] w-[73.9%]">
              <IsoFigure
                figure="laptop"
                intensity={0.6}
                label="Portátil isométrico"
                className="iso iso-laptop w-full"
              />
            </div>
            {/* Centrada en el extremo del canal (318, 335 de 520×500) */}
            <div className="absolute left-[53.8%] top-[46.8%] w-[63.5%]">
              <IsoFigure
                figure="vault"
                label="Puerta de una bóveda"
                className="iso iso-vault w-full"
              />
            </div>

            <svg data-scene viewBox="36 74 394 344" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
              {/* Canal: pista + línea que se dibuja una vez */}
              <path d={CHANNEL} stroke="#232a33" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              <path d={CHANNEL} pathLength={1} stroke="#2bd4a4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="channel-line" />

              {/* Paquete cifrado: tarjeta isométrica con candado cerrado */}
              <g data-packet opacity="0">
                <animateMotion dur="5s" repeatCount="indefinite" path={CHANNEL} keyPoints="0;0;1;1" keyTimes="0;0.28;0.8;1" calcMode="linear" />
                <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.12;0.76;0.82;1" dur="5s" repeatCount="indefinite" />
                <polygon points={PACKET.shadow} fill="#000" fillOpacity="0.35" />
                <polygon points={PACKET.sideV} fill="#161b22" stroke="#2bd4a4" strokeWidth="1" strokeLinejoin="round" />
                <polygon points={PACKET.sideU} fill="#12161c" stroke="#2bd4a4" strokeWidth="1" strokeLinejoin="round" />
                <polygon points={PACKET.top} fill="#1f2630" stroke="#2bd4a4" strokeWidth="1" strokeLinejoin="round" />
                <g transform="matrix(0.866 0.5 -0.866 0.5 0 -24)" stroke="#2bd4a4" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="-6" y="-1" width="12" height="9" rx="2" />
                  <path d="M-3 -1 V-4 A3 3 0 0 1 3 -4 V-1" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </Container>

      <HeroEffects />
    </section>
  )
}
