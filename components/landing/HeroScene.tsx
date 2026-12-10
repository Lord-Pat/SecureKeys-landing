"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"

import { laptop, vault } from "./ui/hairline-engine"
import { IsoFigure } from "./ui/IsoFigure"

type Phase = 0 | 1 | 2

const STATUS: Record<Phase, string> = {
  0: "Equipo listo para conectar",
  1: "Verificando que este equipo está autorizado…",
  2: "Conectado. Ahora inicias sesión y desbloqueas tu Vault.",
}

const base = {
  "--hairline-plate": "#0e1116",
  "--hairline-hi": "#ffffff",
  "--hairline-edge": "#a1a1aa",
  "--hairline-mid": "#52525b",
  "--hairline-lo": "#27272a",
} as CSSProperties

const CABLE = "M205 232 C205 300 240 335 318 335"

function Note({ title, sub, className }: { title: string; sub: string; className: string }) {
  return (
    <div className={`pointer-events-none absolute ${className}`}>
      <p className="font-semibold text-white">{title}</p>
      <p className="text-sm text-text-subtle-dark">{sub}</p>
    </div>
  )
}

export function HeroScene() {
  const [phase, setPhase] = useState<Phase>(0)
  const timers = useRef<number[]>([])

  const run = useCallback(() => {
    timers.current.forEach(clearTimeout)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const at = (ms: number, p: Phase) => window.setTimeout(() => setPhase(p), ms)
    // con movimiento reducido se muestra directamente el estado final
    timers.current = reduce ? [at(0, 2)] : [at(0, 0), at(400, 1), at(2000, 2)]
  }, [])

  useEffect(() => {
    run()
    const t = timers
    return () => t.current.forEach(clearTimeout)
  }, [run])

  const laptopStyle = { ...base, ...(phase === 1 ? { "--hairline-hi": "#f2b544" } : {}) } as CSSProperties
  const vaultStyle = { ...base, ...(phase === 2 ? { "--hairline-hi": "#2bd4a4", "--hairline-edge": "#2bd4a4" } : {}) } as CSSProperties

  return (
    <div className="mx-auto w-[min(520px,calc((100vh-250px)*1.04))]">
      <div className="relative aspect-[520/500]">
        {/* Contenedores posicionados: Hairline fija position:relative en la figura */}
        <div className="absolute left-0 top-[10%] w-[56%]">
          <IsoFigure
            mount={laptop}
            intensity={0.6}
            label="Portátil isométrico: la altura del puntero abre la tapa"
            className="w-full"
            style={laptopStyle}
          />
        </div>
        {/* Centrada en el extremo del cable (318, 335 de 520×500) */}
        <div className="absolute left-[47.7%] top-[47%] w-[48%]">
          <IsoFigure
            mount={vault}
            label="Puerta de una bóveda: al girar el puntero alrededor del dial, este gira"
            className="w-full"
            style={vaultStyle}
          />
        </div>

        <svg viewBox="0 0 520 500" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
          <path d={CABLE} stroke="#3a4350" strokeWidth="2" strokeLinecap="round" />
          <path
            d={CABLE}
            pathLength={1}
            stroke="#2bd4a4"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="1"
            strokeDashoffset={phase === 0 ? 1 : 0}
            opacity={phase === 0 ? 0 : 1}
            // al reiniciar (fase 0) el cable se oculta al instante; solo se anima al dibujarse
            className={
              phase === 0
                ? "transition-none"
                : "transition-[stroke-dashoffset] duration-[1600ms] ease-in-out motion-reduce:transition-none"
            }
          />
        </svg>

        <Note title="Tu equipo" sub="Vinculado y autorizado por ti" className="left-0 top-0" />
        <Note title="SecureKeys Connect" sub="El canal privado entre los dos" className="bottom-[18%] left-0" />
        <Note title="Tu Vault" sub="Cifrada. Solo tú la desbloqueas" className="right-0 top-[30%] text-right" />
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate pt-3 text-sm">
        <p aria-live="polite" className="text-text-muted-dark">
          Demostración · {STATUS[phase]}
        </p>
        <button
          type="button"
          onClick={run}
          className="shrink-0 rounded-[10px] border border-slate-light px-4 py-2 font-medium text-text-on-dark transition-colors hover:border-text-muted-dark"
        >
          Repetir
        </button>
      </div>
    </div>
  )
}
