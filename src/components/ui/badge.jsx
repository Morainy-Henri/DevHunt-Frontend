import { cn } from "@/lib/utils"
import { badgeVariants } from "./badge-variants"

function Badge({ className, variant = "default", size = "default", ...props }) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge }
