"use client"

import { useEffect } from "react"

// Efectos del hero con el mínimo JS: escribe variables CSS y data-stage
// directamente en el DOM (sin setState, sin re-renderizar).
export function HeroEffects() {
  useEffect(() => {
    const root = document.getElementById("inicio")
    if (!root) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fine = window.matchMedia("(pointer: fine)").matches

    // Sincroniza el paquete (SMIL) con los colores del portátil y la vault (CSS):
    // ambos arrancan en el mismo instante, aunque la hidratación llegue tarde.
    if (!reduce) {
      root.querySelector<SVGSVGElement>("svg[data-scene]")?.setCurrentTime(0)
      root.getAnimations({ subtree: true }).forEach((a) => {
        if (a instanceof CSSAnimation) a.currentTime = 0
      })
    }

    // Fase 1 (200 ms): se dibuja el canal. Fase 2 (4,2 s): tras la primera entrega.
    const timers: number[] = []
    if (reduce) {
      root.dataset.stage = "2"
    } else {
      timers.push(
        window.setTimeout(() => (root.dataset.stage = "1"), 200),
        window.setTimeout(() => (root.dataset.stage = "2"), 4200),
      )
    }

    // Foco del cursor + inclinación: solo con puntero fino y sin movimiento reducido
    let raf = 0
    let last: PointerEvent | null = null
    const frame = () => {
      raf = 0
      if (!last) return
      const r = root.getBoundingClientRect()
      const x = last.clientX - r.left
      const y = last.clientY - r.top
      root.style.setProperty("--mx", `${x}px`)
      root.style.setProperty("--my", `${y}px`)
      root.style.setProperty("--ry", `${((x / r.width - 0.5) * 8).toFixed(2)}deg`)
      root.style.setProperty("--rx", `${((0.5 - y / r.height) * 6).toFixed(2)}deg`)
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
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
