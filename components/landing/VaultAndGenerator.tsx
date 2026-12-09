import { vaultFeatures } from "@/lib/landing-content"
import { Container } from "./ui/Container"
import { Eyebrow } from "./ui/Eyebrow"
import { StatusChip } from "./ui/StatusChip"

export function VaultAndGenerator() {
  return (
    <section aria-label="Vault y generador" className="bg-mist py-16 md:py-[104px]">
      <Container className="grid gap-6 lg:grid-cols-2">
        <article aria-labelledby="vault-title" className="rounded-3xl border border-line bg-paper p-8 md:p-10">
          <Eyebrow>Vault personal</Eyebrow>
          <h2 id="vault-title" className="mt-3 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[34px]">
            Toda tu información, mejor organizada.
          </h2>
          <p className="mt-4 leading-[1.6] text-text-muted">
            Reúne tus credenciales en una bóveda cifrada para localizarlas, organizarlas y generar
            contraseñas más robustas.
          </p>
          <ul className="mt-6 space-y-3">
            {vaultFeatures.map((f) => (
              <li key={f} className="flex gap-3">
                <span aria-hidden="true" className="font-mono text-signal-deep">✓</span>
                {f}
              </li>
            ))}
          </ul>
        </article>

        <article id="generador" aria-labelledby="gen-title" className="rounded-3xl bg-ink p-8 text-text-on-dark md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow dark>Herramienta pública</Eyebrow>
            <StatusChip variant="pending">En desarrollo</StatusChip>
          </div>
          <h2 id="gen-title" className="mt-3 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-white md:text-[34px]">
            Empieza por una contraseña más robusta.
          </h2>
          <p className="mt-4 leading-[1.6] text-text-muted-dark">
            Sin cuenta y sin instalar Connect. Se generará en tu navegador y no se enviará a ningún servidor.
          </p>
          <div className="mt-6 rounded-[14px] bg-graphite p-5">
            <p className="break-all font-mono text-lg text-white">k7#Vq-2mR!xP9w@Lf4sZ</p>
            <p className="mt-2 text-sm text-text-subtle-dark">Ejemplo ilustrativo · no uses esta contraseña</p>
          </div>
        </article>
      </Container>
    </section>
  )
}
