const styles = {
  authorized: "bg-signal text-ink",
  connected: "border border-signal text-signal bg-graphite",
  pending: "bg-amber text-ink",
  revoked: "bg-chip border border-[#B9C0C7] text-text",
  planned: "bg-chip text-text",
} as const

export function StatusChip({
  variant,
  children,
  className = "",
}: {
  variant: keyof typeof styles
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
