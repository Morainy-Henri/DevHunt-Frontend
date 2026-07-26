import { Loader2 } from "lucide-react"

/** Affiché pendant le chargement d'une page en lazy loading. */
export function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center"
    >
      <Loader2 className="size-5 animate-spin text-muted-foreground" />
      <span className="sr-only">Chargement de la page…</span>
    </div>
  )
}
