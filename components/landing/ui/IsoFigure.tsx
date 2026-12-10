"use client"

import { useLayoutEffect, useRef, type CSSProperties } from "react"

import { laptop, vault, type Figure } from "./hairline-engine"

const figures = { laptop, vault }

// Monta una figura isométrica de Hairline (MIT, Lucas Marques) en un div.
export function IsoFigure({
  figure,
  label,
  intensity,
  className,
  style,
}: {
  figure: keyof typeof figures
  label: string
  intensity?: number
  className?: string
  style?: CSSProperties
}) {
  const el = useRef<HTMLDivElement>(null)
  const fig = useRef<Figure | null>(null)

  useLayoutEffect(() => {
    fig.current = figures[figure](el.current!, { theme: "dark", label, intensity })
    return () => {
      fig.current?.destroy()
      fig.current = null
    }
    // se monta una sola vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={el} className={className} style={{ aspectRatio: "5 / 4", ...style }} />
}
