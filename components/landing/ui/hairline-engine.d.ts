export type FigureOptions = {
  intensity?: number
  theme?: "auto" | "light" | "dark"
  label?: string
  onRead?: (text: string) => void
}
export type Figure = {
  update: (options: FigureOptions) => void
  destroy: () => void
}
export function padlock(el: HTMLElement, options?: FigureOptions): Figure
export function laptop(el: HTMLElement, options?: FigureOptions): Figure
export function vault(el: HTMLElement, options?: FigureOptions): Figure
