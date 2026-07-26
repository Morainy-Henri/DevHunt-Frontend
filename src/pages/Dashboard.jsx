import { useMemo } from "react"
import { Link } from "react-router-dom"
import { Compass, Flame, FolderOpen, Sparkles } from "lucide-react"

import { AppLayout, PageHeader } from "@/components/layout/AppLayout"
import { ProjectCard } from "@/components/projects/ProjectCard"
import { EmptyState, ErrorState, ProjectGridSkeleton } from "@/components/common/StateViews"
import { ButtonLink } from "@/components/ui/button-link"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useCompleteStep, useProjects, useStats } from "@/hooks/useProjects"
import { daysSince, heatFromDays } from "@/lib/heat"

function StatCard({ label, value, hint, loading }) {
  return (
    <Card className="gap-1.5 p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      {loading ? (
        <Skeleton className="h-8 w-14" />
      ) : (
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
      )}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </Card>
  )
}

function Dashboard() {
  const { data: projects, isLoading, isError, error, refetch } = useProjects()
  const { data: stats, isLoading: statsLoading } = useStats()
  const completeStep = useCompleteStep()

  /** Les projets les plus froids d'abord : ce sont eux qui ont besoin d'attention. */
  const sorted = useMemo(() => {
    if (!projects) return []
    return [...projects].sort(
      (a, b) => daysSince(b.lastActivityAt) - daysSince(a.lastActivityAt)
    )
  }, [projects])

  const focus = sorted[0]
  const focusHeat = focus ? heatFromDays(daysSince(focus.lastActivityAt)) : null

  const handleTakeStep = (projectId, stepId) => {
    completeStep.mutate({ projectId, stepId })
  }

  return (
    <AppLayout>
      <PageHeader
        title="Vos projets vous attendent"
        description="Classés du plus froid au plus chaud. Celui qui a le plus besoin de vous est en premier."
        action={
          <ButtonLink to="/projets" variant="outline">
            <Compass />
            Parcourir les projets à reprendre
          </ButtonLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Projets suivis" value={stats?.total ?? 0} loading={statsLoading} />
        <StatCard
          label="En sommeil"
          value={stats?.dormant ?? 0}
          hint="Plus de 30 jours sans avancée"
          loading={statsLoading}
        />
        <StatCard
          label="Relancés cette semaine"
          value={stats?.revived ?? 0}
          loading={statsLoading}
        />
        <StatCard
          label="Avancement moyen"
          value={`${stats?.averageProgress ?? 0} %`}
          loading={statsLoading}
        />
      </div>

      {focus && !isLoading ? (
        <section className="mt-8 rounded-2xl border border-primary/25 bg-primary/[0.04] p-6">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-primary uppercase">
            <Sparkles className="size-3.5" />
            Si vous ne faites qu'une chose aujourd'hui
          </p>
          <h2 className="mt-2.5 text-lg font-semibold tracking-tight">{focus.title}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {focusHeat.label} — {focus.nextStep?.label}
          </p>
          {focus.lastNote ? (
            <p className="mt-3 border-l-2 border-primary/30 pl-3 text-sm text-muted-foreground italic">
              Votre dernière note : « {focus.lastNote} »
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="mb-5 flex items-center gap-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          <Flame className="size-4" />
          Tous vos projets
        </h2>

        {isLoading ? <ProjectGridSkeleton count={6} /> : null}

        {isError ? <ErrorState error={error} onRetry={refetch} /> : null}

        {!isLoading && !isError && sorted.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="Aucun projet pour l'instant"
            description="Ajoutez un projet en pause, même celui dont vous n'êtes pas fier. L'inventaire est déjà un premier pas."
            action={
              <ButtonLink to="/projets">
                Trouver un projet à reprendre
              </ButtonLink>
            }
          />
        ) : null}

        {!isLoading && !isError && sorted.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {sorted.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onTakeStep={handleTakeStep}
                isPending={
                  completeStep.isPending && completeStep.variables?.projectId === project.id
                }
              />
            ))}
          </div>
        ) : null}
      </section>

      <p className="mt-10 text-center text-sm text-muted-foreground">
        Un projet que vous ne reprendrez plus ?{" "}
        <Link to="/projets" className="font-medium text-primary hover:underline">
          Transmettez-le plutôt que de le laisser disparaître.
        </Link>
      </p>
    </AppLayout>
  )
}

export default Dashboard
