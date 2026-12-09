export function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode
  dark?: boolean
}) {
  return (
    <p
      className={`font-mono text-[13px] font-medium uppercase tracking-[0.08em] ${
        dark ? "text-signal" : "text-signal-deep"
      }`}
    >
      {children}
    </p>
  )
}
