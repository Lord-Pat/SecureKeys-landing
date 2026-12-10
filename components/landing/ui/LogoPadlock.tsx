"use client"

import { useLayoutEffect, useRef, type CSSProperties } from "react"

import { padlock, type Figure } from "./hairline-engine"

// Candado isométrico de Hairline (MIT, Lucas Marques), en blanco y negro.
// Cerrado en reposo; al acercar el puntero el arco sube y se abre.
// "plate" debe coincidir con el fondo del header (ink).
const mono = {
  "--hairline-plate": "#0e1116",
  "--hairline-hi": "#ffffff",
  "--hairline-edge": "#d4d4d4",
  "--hairline-mid": "#737373",
  "--hairline-lo": "#2a2a2a",
  "--hairline-stroke": 1.1,
} as CSSProperties

export function LogoPadlock({ width = 56 }: { width?: number }) {
  const el = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const f: Figure = padlock(el.current!, { theme: "dark", label: "SecureKeys" })
    return () => f.destroy()
  }, [])

  return <div ref={el} style={{ width, aspectRatio: "5 / 4", ...mono }} />
}
