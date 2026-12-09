import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"

import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
  display: "swap",
})
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
})

const title = "SecureKeys | Gestión de credenciales y acceso privado"
const description =
  "Descubre SecureKeys, una plataforma diseñada para gestionar contraseñas en una bóveda cifrada y controlar el acceso mediante dispositivos autorizados con SecureKeys Connect."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "es_ES" },
}

export const viewport: Viewport = { themeColor: "#0E1116" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable} antialiased`}
    >
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  )
}
