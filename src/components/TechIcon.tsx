import type { CSSProperties } from "react"
import { getTechIcon } from "@/lib/tech-icons"

/* a technology's logo, drawn in the surrounding text colour. the wrapper can
   switch to the brand colour through --brand (see .tech-icon in projects.css).
   names without a logo get a generic code icon */
export default function TechIcon({ name }: { name: string }) {
  const icon = getTechIcon(name)

  if (!icon) {
    return <i className="tech-svg tech-fallback fa-solid fa-code" aria-hidden="true"></i>
  }

  return (
    <svg className="tech-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  )
}

/* the brand colour and tone, set on whatever wraps the icon */
export const brandStyle = (name: string): { style?: CSSProperties; "data-tone"?: string } => {
  const icon = getTechIcon(name)
  if (!icon) return {}
  return { style: { "--brand": icon.color } as CSSProperties, "data-tone": icon.tone }
}
