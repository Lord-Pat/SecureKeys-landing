import { Eyebrow } from "./Eyebrow"

export function SectionHeading({
  id,
  eyebrow,
  children,
  dark = false,
  className = "",
}: {
  id: string
  eyebrow: string
  children: React.ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`mt-3 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[44px] ${
          dark ? "text-white" : "text-text"
        }`}
      >
        {children}
      </h2>
    </div>
  )
}
