// Fuente única de datos públicos del sitio: HTML, Markdown, JSON-LD, llms.txt y sitemap.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://secure-keys-landing.vercel.app"

export const SITE = {
  name: "SecureKeys",
  title: "SecureKeys | Gestión de credenciales y acceso privado",
  description:
    "Descubre SecureKeys, una plataforma diseñada para gestionar contraseñas en una bóveda cifrada y controlar el acceso mediante dispositivos autorizados con SecureKeys Connect.",
  keywords: [
    "gestor de contraseñas",
    "bóveda cifrada",
    "Vault",
    "SecureKeys Connect",
    "autorización de dispositivos",
    "gestión de credenciales",
  ],
} as const

// Texto descriptivo del producto (se usa como contenido accesible en el HTML y en Markdown).
export const PRODUCT = {
  tagline: "Tus credenciales. Tus dispositivos. Tu control.",
  sections: [
    {
      heading: "Qué es SecureKeys",
      body: "SecureKeys es un gestor de contraseñas que guarda tus credenciales en un Vault cifrado. Tus contraseñas viajan cifradas desde tu dispositivo autorizado hasta el Vault, donde quedan guardadas y bajo tu control.",
    },
    {
      heading: "SecureKeys Connect",
      body: "SecureKeys Connect es el cliente de escritorio de SecureKeys y es obligatorio para acceder. Cada ordenador debe autorizarse como dispositivo antes de poder comunicarse con tu Vault, de modo que solo los dispositivos que tú apruebas pueden acceder a tus credenciales. La primera versión de Connect está planteada para Windows.",
    },
    {
      heading: "Estado del proyecto",
      body: "SecureKeys está en desarrollo. El registro de cuentas y el inicio de sesión todavía no están disponibles públicamente. Esta página presenta el producto y su enfoque de seguridad.",
    },
  ],
} as const

export function homeMarkdown(): string {
  const parts = [
    `# ${SITE.name}`,
    `> ${PRODUCT.tagline}`,
    SITE.description,
    ...PRODUCT.sections.map((s) => `## ${s.heading}\n\n${s.body}`),
    `## Más información\n\n- Sitio web: ${SITE_URL}/\n- Guía para agentes: ${SITE_URL}/llms.txt\n- Mapa del sitio: ${SITE_URL}/sitemap.xml`,
  ]
  return parts.join("\n\n") + "\n"
}

export function notFoundMarkdown(): string {
  return [
    "# 404 · Página no encontrada",
    "La ruta solicitada no existe en SecureKeys. Este sitio es, por ahora, una única página de presentación.",
    `- Página principal: ${SITE_URL}/\n- Guía para agentes: ${SITE_URL}/llms.txt\n- Mapa del sitio: ${SITE_URL}/sitemap.xml`,
  ].join("\n\n") + "\n"
}

export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: SITE.name,
        url: `${SITE_URL}/`,
        description: SITE.description,
        applicationCategory: "SecurityApplication",
        operatingSystem: "Windows",
        inLanguage: "es",
        keywords: SITE.keywords.join(", "),
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.name,
        url: `${SITE_URL}/`,
        description: SITE.description,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE.name,
        url: `${SITE_URL}/`,
        inLanguage: "es",
      },
    ],
  }
}
