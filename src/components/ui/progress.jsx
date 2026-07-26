import { cn } from "@/lib/utils"

/**
 * Barre de progression accessible.
 * `tone` permet de colorer la barre selon la chaleur du projet.
 */
function Progress({ value = 0, className, indicatorClassName, label, ...props }) {
  const safeValue = Math.min(100, Math.max(0, Math.round(value)))

  return (
    <div
      data-slot="progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safeValue}
      aria-label={label}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-muted", className)}
      {...props}
    >
      <div
        data-slot="progress-indicator"
        className={cn(
          "h-full rounded-full bg-primary transition-[width] duration-700 ease-out",
          indicatorClassName
        )}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  )
}

export { Progress }
