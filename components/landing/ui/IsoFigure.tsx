"use client"

import { useLayoutEffect, useRef, type CSSProperties } from "react"

import type { Figure, FigureOptions } from "./hairline-engine"

type Mount = (el: HTMLElement, options?: FigureOptions) => Figure

// Monta una figura isométrica de Hairline (MIT, Lucas Marques) en un div.
export function IsoFigure({
  mount,
  label,
  intensity,
  className,
  style,
}: {
  mount: Mount
  label: string
  intensity?: number
  className?: string
  style?: CSSProperties
}) {
  const el = useRef<HTMLDivElement>(null)
  const fig = useRef<Figure | null>(null)

  useLayoutEffect(() => {
    fig.current = mount(el.current!, { theme: "dark", label, intensity })
    return () => {
      fig.current?.destroy()
      fig.current = null
    }
    // se monta una sola vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={el} className={className} style={{ aspectRatio: "5 / 4", ...style }} />
}
