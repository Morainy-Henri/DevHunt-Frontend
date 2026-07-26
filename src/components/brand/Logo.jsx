import { cn } from "@/lib/utils"
import { site } from "@/config/site"

/**
 * Marque Progresy.
 * Le symbole reprend l'idée des deux plans de hero.png : une base posée
 * (le travail déjà fait) et un plan qui remonte (la reprise).
 */
export function LogoMark({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid size-8 shrink-0 place-items-center rounded-lg bg-primary shadow-sm",
        className
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5 text-primary-foreground">
        <path
          d="M4 15.5 12 20l8-4.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
        <path
          d="M12 4 4 8.5 12 13l8-4.5L12 4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export function Logo({ className, showText = true }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {showText ? (
        <span className="text-[1.05rem] font-semibold tracking-tight">{site.name}</span>
      ) : null}
    </span>
  )
}
