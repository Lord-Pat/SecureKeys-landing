import { faq } from "@/lib/landing-content"

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist pb-16 md:pb-[104px]">
      <div className="mx-auto w-full max-w-[860px] px-5 md:px-8">
        <h2 id="faq-title" className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[44px]">
          Preguntas frecuentes
        </h2>
        <div className="mt-10 border-t border-line-strong">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line-strong">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 py-5 font-display text-lg font-semibold">
                {f.q}
                <span aria-hidden="true" className="font-mono text-xl text-signal-deep transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-[1.6] text-text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
