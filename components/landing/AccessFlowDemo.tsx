import { MonitorIcon, NodeIcon } from "./ui/Icons"
import { StatusChip } from "./ui/StatusChip"

const rows = [
  ["correo-ejemplo.test", "••••••••••••"],
  ["banco-demo.test", "••••••••••••"],
  ["repositorio-demo.test", "••••••••••••"],
]

export function AccessFlowDemo() {
  return (
    <div role="img" aria-label="Demostración del recorrido de acceso" className="mx-auto w-full max-w-md">
      <p className="mb-4 text-center font-mono text-xs uppercase tracking-[0.08em] text-text-subtle-dark">
        DEMO · datos ficticios
      </p>

      <div className="sk-rise rounded-2xl border border-slate bg-graphite p-5" style={{ animationDelay: "0.1s" }}>
        <div className="flex items-center gap-4">
          <MonitorIcon className="size-8 shrink-0 text-text-muted-dark" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-semibold text-white">Portátil de trabajo</p>
            <p className="font-mono text-xs text-text-muted-dark">huella 7F:2A:…:C1</p>
          </div>
          <StatusChip variant="authorized">✓ Autorizado</StatusChip>
        </div>
      </div>

      <div aria-hidden="true" className="mx-auto h-8 w-0 border-l-2 border-dashed border-slate-light" />

      <div className="sk-rise rounded-2xl border border-signal bg-graphite p-5" style={{ animationDelay: "0.4s" }}>
        <div className="flex items-center gap-4">
          <NodeIcon className="size-8 shrink-0 text-signal" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-semibold text-white">SecureKeys Connect</p>
            <p className="text-sm text-text-muted-dark">Conexión privada establecida</p>
          </div>
          <StatusChip variant="connected">● Conectado</StatusChip>
        </div>
      </div>

      <div aria-hidden="true" className="mx-auto h-8 w-0 border-l-2 border-dashed border-slate-light" />

      <div className="sk-rise rounded-2xl bg-mist p-5 text-text" style={{ animationDelay: "0.7s" }}>
        <p className="font-display text-lg font-semibold">Mi Vault</p>
        <p className="mb-3 text-sm text-text-muted">Desbloqueada en este equipo</p>
        <ul className="space-y-2">
          {rows.map(([n, p]) => (
            <li key={n} className="flex items-center justify-between gap-3 rounded-[10px] bg-paper px-3 py-2.5">
              <span className="truncate text-sm">{n}</span>
              <span className="font-mono text-sm">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
