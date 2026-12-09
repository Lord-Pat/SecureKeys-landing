import { Container } from "./ui/Container"

const cols = [
  { title: "Producto", links: [["Connect", "#connect"], ["Generador", "#generador"]] },
  { title: "Seguridad", links: [["Capas de protección", "#seguridad"], ["Preguntas", "#faq"]] },
  // TODO: enlazar cuando existan los textos legales.
  { title: "Legal", links: [["Privacidad", "#"], ["Aviso legal", "#"]] },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-slate bg-ink text-text-muted-dark">
      <Container className="grid gap-10 py-12 md:grid-cols-[2fr_3fr]">
        <div>
          <p className="font-display text-xl font-bold text-white">SecureKeys</p>
          <p className="mt-2 text-sm">Proyecto final de Desarrollo de Aplicaciones Web (DAW2).</p>
        </div>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-text-on-dark">{c.title}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {c.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="inline-block py-2 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
