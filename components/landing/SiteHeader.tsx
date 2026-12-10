import { nav, ROUTES } from "@/lib/landing-content"
import { LogoPadlock } from "./ui/LogoPadlock"

const btn =
  "rounded-[10px] bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"

export function SiteHeader() {
  return (
    <header className="bg-ink">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-4 md:px-8">
        <a href="#inicio" aria-label="SecureKeys, inicio" className="group flex items-center gap-2 font-display text-xl font-bold text-white">
          <LogoPadlock width={56} />
          SecureKeys
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 text-sm text-[#C5CCD3] lg:flex">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="py-2 transition-colors hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={ROUTES.login} className="py-2 text-sm text-[#C5CCD3] transition-colors hover:text-white">
            Iniciar sesión
          </a>
          <a href={ROUTES.register} className={btn}>
            Crear cuenta
          </a>
        </div>

        {/* Menú móvil sin JavaScript */}
        <details className="group relative lg:hidden">
          <summary
            aria-label="Abrir menú"
            className="flex size-11 cursor-pointer items-center justify-center rounded-[10px] border border-slate-light text-white"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <div className="absolute right-0 top-14 z-40 w-72 rounded-2xl border border-slate bg-graphite p-4 shadow-lg">
            <nav aria-label="Principal (móvil)" className="flex flex-col text-[#C5CCD3]">
              {nav.map((l) => (
                <a key={l.href} href={l.href} className="rounded-lg px-3 py-3 hover:text-white">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2 border-t border-slate pt-3">
              <a href={ROUTES.login} className="rounded-lg px-3 py-3 text-center text-[#C5CCD3] hover:text-white">
                Iniciar sesión
              </a>
              <a href={ROUTES.register} className={`${btn} text-center`}>
                Crear cuenta
              </a>
            </div>
          </div>
        </details>
      </div>
    </header>
  )
}
