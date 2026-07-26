import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/**
 * Enveloppe commune des sections de la landing : rythme vertical,
 * largeur de lecture et apparition au scroll cohérents partout.
 */
export function Section({ id, className, children, muted = false }) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-20 md:py-28", muted && "bg-muted/40", className)}
    >
      <div className="mx-auto w-full max-w-6xl px-5">{children}</div>
    </section>
  )
}

export function SectionHeader({ eyebrow, title, description, align = "center", className }) {
  const centered = align === "center"

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex flex-col gap-4", centered && "items-center text-center", className)}
    >
      {eyebrow ? (
        <Badge variant="muted" size="lg">
          {eyebrow}
        </Badge>
      ) : null}

      <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-muted-foreground",
            centered && "text-pretty"
          )}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
