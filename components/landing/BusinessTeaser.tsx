import { Container } from "./ui/Container"
import { StatusChip } from "./ui/StatusChip"

export function BusinessTeaser() {
  return (
    <section aria-labelledby="business-title" className="bg-mist pb-16 md:pb-[104px]">
      <Container>
        <div className="grid items-center gap-8 rounded-[20px] border border-dashed border-[#B9C0C7] p-8 md:p-12 lg:grid-cols-[1fr_auto]">
          <div>
            <StatusChip variant="planned">Business · evolución prevista</StatusChip>
            <h2 id="business-title" className="mt-4 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[34px]">
              Más control para los equipos que gestionan credenciales.
            </h2>
            <p className="mt-4 max-w-2xl leading-[1.6] text-text-muted">
              Organizaciones, roles, bóvedas de equipo y revocación centralizada de dispositivos para
              pequeñas empresas. Llegará después de consolidar el acceso seguro y la Vault personal.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3 font-mono text-sm lg:flex-col">
            {["Owner", "Admin", "Member"].map((r) => (
              <li key={r} className="rounded-[10px] border border-line-strong px-4 py-2">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
