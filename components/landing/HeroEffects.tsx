"use client"

import { useEffect } from "react"

const STATUS = [
  "Equipo listo para conectar",
  "Verificando que este equipo está autorizado…",
  "Conectado. Ahora inicias sesión y desbloqueas tu Vault.",
]

// Efectos del hero con el mínimo JS: escribe variables CSS y data-stage
// directamente en el DOM (sin setState, sin re-renderizar).
export function HeroEffects() {
  useEffect(() => {
    const root = document.getElementById("inicio")
    if (!root) return
    const status = root.querySelector<HTMLElement>("[data-hero-status]")
    const replay = root.querySelector<HTMLElement>("[data-hero-replay]")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fine = window.matchMedia("(pointer: fine)").matches

    let timers: number[] = []
    const setStage = (n: 0 | 1 | 2) => {
      root.dataset.stage = String(n)
      if (status) status.textContent = STATUS[n]
    }
    const run = () => {
      timers.forEach(clearTimeout)
      if (reduce) {
        setStage(2) // estado final directo, sin animación
        timers = []
        return
      }
      setStage(0)
      timers = [
        window.setTimeout(() => setStage(1), 400),
        window.setTimeout(() => setStage(2), 2000),
      ]
    }
    run()
    replay?.addEventListener("click", run)

    // Foco del cursor + inclinación: solo con puntero fino y sin movimiento reducido
    let raf = 0
    let last: PointerEvent | null = null
    const frame = () => {
      raf = 0
      if (!last) return
      const r = root.getBoundingClientRect()
      const x = last.clientX - r.left
      const y = last.clientY - r.top
      const px = x / r.width
      const py = y / r.height
      root.style.setProperty("--mx", `${x}px`)
      root.style.setProperty("--my", `${y}px`)
      root.style.setProperty("--ry", `${((px - 0.5) * 8).toFixed(2)}deg`)
      root.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`)
    }
    const onMove = (e: PointerEvent) => {
      last = e
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const onLeave = () => {
      last = null
      root.style.setProperty("--rx", "0deg")
      root.style.setProperty("--ry", "0deg")
    }
    if (fine && !reduce) {
      root.addEventListener("pointermove", onMove, { passive: true })
      root.addEventListener("pointerleave", onLeave)
    }

    return () => {
      timers.forEach(clearTimeout)
      replay?.removeEventListener("click", run)
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
