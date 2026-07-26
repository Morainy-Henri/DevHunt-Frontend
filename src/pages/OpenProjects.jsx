import { GitFork, Inbox, Loader2, Trophy, Users } from "lucide-react"

import { AppLayout, PageHeader } from "@/components/layout/AppLayout"
import { EmptyState, ErrorState, ProjectGridSkeleton } from "@/components/common/StateViews"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useClaimProject, useOpenProjects } from "@/hooks/useProjects"
import { daysSince, formatInactivity, heatFromDays } from "@/lib/heat"

function OpenProjectCard({ project, onClaim, isPending, isClaimed }) {
  const days = daysSince(project.lastActivityAt)
  const heat = heatFromDays(days)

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

      <div className="flex-1">
        <h2 className="text-base leading-snug font-semibold tracking-tight">{project.title}</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Laissé par {project.ownerName} · {formatInactivity(days)}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      </div>

      {project.why ? (
        <p className="border-l-2 border-border pl-3 text-sm leading-relaxed text-muted-foreground italic">
          « {project.why} »
        </p>
      ) : null}

      {project.wins?.length ? (
        <ul className="flex flex-col gap-1.5">
          {project.wins.map((win) => (
            <li key={win} className="flex items-start gap-2 text-xs text-muted-foreground">
              <Trophy className="mt-px size-3.5 shrink-0 text-warning" />
              {win}
            </li>
          ))}
        </ul>
      ) : null}

      <div>
        <div className="mb-2 flex items-baseline justify-between text-xs text-muted-foreground">
          <span>Vous partiriez de</span>
          <span className="font-medium text-foreground">{project.progress} %</span>
        </div>
        <Progress
          value={project.progress}
          indicatorClassName={heat.barClass}
          label={`Avancement de ${project.title}`}
        />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users className="size-3.5" />
          {project.interested} intéressé{project.interested > 1 ? "s" : ""}
        </span>
        <Button
          size="sm"
          variant={isClaimed ? "secondary" : "default"}
          disabled={isPending || isClaimed}
          onClick={() => onClaim(project.id)}
        >
          {isPending ? <Loader2 className="animate-spin" /> : <GitFork />}
          {isClaimed ? "Ajouté à vos projets" : "Reprendre"}
        </Button>
      </div>
    </Card>
  )
}

function OpenProjects() {
  const { data: projects, isLoading, isError, error, refetch } = useOpenProjects()
  const claim = useClaimProject()

  return (
    <AppLayout>
      <PageHeader
        title="Des projets qui cherchent quelqu'un"
        description="Leurs auteurs ne les reprendront pas. Tout ce qu'ils ont construit est là : en reprenant l'un d'eux, vous ne partez pas d'une page blanche."
      />

      {isLoading ? <ProjectGridSkeleton count={4} /> : null}

      {isError ? <ErrorState error={error} onRetry={refetch} /> : null}

      {!isLoading && !isError && projects?.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="Aucun projet ouvert pour l'instant"
          description="Personne n'a encore transmis de projet. Revenez bientôt."
        />
      ) : null}

      {!isLoading && !isError && projects?.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <OpenProjectCard
              key={project.id}
              project={project}
              onClaim={(id) => claim.mutate(id)}
              isPending={claim.isPending && claim.variables === project.id}
              isClaimed={claim.isSuccess && claim.variables === project.id}
            />
          ))}
        </div>
      ) : null}
    </AppLayout>
  )
}

export default OpenProjects
