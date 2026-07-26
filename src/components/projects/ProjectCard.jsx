import { useMemo } from "react"
import { Clock, Footprints, Loader2, Trophy } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { daysSince, formatInactivity, heatFromDays } from "@/lib/heat"

/**
 * Carte d'un projet de l'utilisateur.
 *
 * Elle est construite pour donner envie de reprendre : d'abord ce qui a déjà
 * été accompli, ensuite un seul pas à faire. Ce qui reste à faire n'est jamais
 * présenté comme une dette.
 */
export function ProjectCard({ project, onTakeStep, isPending = false }) {
  const days = useMemo(() => daysSince(project.lastActivityAt), [project.lastActivityAt])
  const heat = heatFromDays(days)
  const doneSteps = project.steps?.filter((step) => step.done).length ?? 0
  const totalSteps = project.steps?.length ?? 0
  const nextStep = project.steps?.find((step) => !step.done)

  return (
    <Card className="h-full gap-5 transition-colors duration-300 hover:border-primary/30">
      <div className="flex items-start justify-between gap-3">
        <Badge variant="outline" size="sm">
          {project.field}
        </Badge>
        <Badge className={heat.softClass} size="sm">
          <span className={`size-1.5 rounded-full ${heat.dotClass}`} />
          {heat.label}
        </Badge>
      </div>

      <div>
        <h2 className="text-base leading-snug font-semibold tracking-tight">{project.title}</h2>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          Dernière avancée {formatInactivity(days)}
        </p>
      </div>

      {project.originalAuthor ? (
        <p className="text-xs text-muted-foreground">
          Repris du projet de <span className="font-medium">{project.originalAuthor}</span>
        </p>
      ) : null}

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-sm font-medium">Déjà accompli : {project.progress} %</span>
          {totalSteps > 0 ? (
            <span className="text-xs text-muted-foreground">
              {doneSteps}/{totalSteps} étapes
            </span>
          ) : null}
        </div>
        <Progress
          value={project.progress}
          indicatorClassName={heat.barClass}
          label={`Progression de ${project.title}`}
        />
      </div>

      {project.wins?.length ? (
        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <Trophy className="mt-px size-3.5 shrink-0 text-warning" />
          {project.wins[project.wins.length - 1]}
        </p>
      ) : null}

      <div className="mt-auto rounded-xl border border-primary/20 bg-primary/5 p-4">
        <p className="text-xs font-semibold tracking-wide text-primary uppercase">
          Le prochain pas
        </p>
        <p className="mt-1.5 text-sm leading-relaxed">{project.nextStep?.label}</p>

        <div className="mt-3.5 flex items-center gap-3">
          <Button
            size="sm"
            disabled={isPending || !nextStep}
            onClick={() => nextStep && onTakeStep?.(project.id, nextStep.id)}
          >
            {isPending ? <Loader2 className="animate-spin" /> : <Footprints />}
            {nextStep ? "Faire ce pas" : "Tout est fait"}
          </Button>
          {project.nextStep?.minutes ? (
            <span className="text-xs text-muted-foreground">≈ {project.nextStep.minutes} min</span>
          ) : null}
        </div>
      </div>
    </Card>
  )
}
