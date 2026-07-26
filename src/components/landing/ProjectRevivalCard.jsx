import { motion } from "framer-motion"
import { CircleCheckBig, Clock, Footprints, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { formatInactivity, heatFromDays } from "@/lib/heat"

const INACTIVE_DAYS = 94

const milestones = [
  { label: "Maquettes des 6 écrans", done: true },
  { label: "Base de données modélisée", done: true },
  { label: "Authentification", done: true },
  { label: "Écran de paiement", done: false },
]

/**
 * Aperçu du produit affiché dans le hero.
 * Ce n'est pas une capture d'écran : c'est le concept rendu tangible —
 * un projet dormant, ce qu'il contient déjà, et la plus petite étape pour repartir.
 */
export function ProjectRevivalCard() {
  const heat = heatFromDays(INACTIVE_DAYS)
  const doneCount = milestones.filter((m) => m.done).length
  const progress = (doneCount / milestones.length) * 100

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/5 blur-2xl"
      />

      <Card className="gap-6 border-border/80 p-6 shadow-lg shadow-primary/5 backdrop-blur">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Projet dormant
            </p>
            <h2 className="mt-1.5 text-lg font-semibold tracking-tight">Application de recettes</h2>
          </div>
          <Badge className={heat.softClass} size="lg">
            <span className={`size-1.5 rounded-full ${heat.dotClass}`} />
            {heat.label}
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="size-4" />
          Dernière avancée {formatInactivity(INACTIVE_DAYS)}
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-sm font-medium">Vous étiez déjà à {Math.round(progress)} %</span>
            <span className="text-xs text-muted-foreground">
              {doneCount}/{milestones.length} étapes
            </span>
          </div>
          <Progress
            value={progress}
            indicatorClassName={heat.barClass}
            label="Progression du projet Application de recettes"
          />
        </div>

        <ul className="flex flex-col gap-2.5">
          {milestones.map((milestone, index) => (
            <motion.li
              key={milestone.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.35 + index * 0.09 }}
              className="flex items-center gap-2.5 text-sm"
            >
              {milestone.done ? (
                <CircleCheckBig className="size-4 shrink-0 text-success" />
              ) : (
                <span className="size-4 shrink-0 rounded-full border-2 border-dashed border-muted-foreground/40" />
              )}
              <span className={milestone.done ? "text-muted-foreground line-through" : "font-medium"}>
                {milestone.label}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="rounded-xl border border-primary/25 bg-primary/5 p-4">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
            <Sparkles className="size-3.5" />
            Pour repartir
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Rouvrez la maquette de l'écran de paiement et posez juste les champs du formulaire.
          </p>
          <div className="mt-3.5 flex items-center gap-3">
            <Button size="sm">
              <Footprints />
              Faire ce pas
            </Button>
            <span className="text-xs text-muted-foreground">≈ 15 min</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
