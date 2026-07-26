import { useState } from "react"
import { FolderOpen, HeartHandshake, Loader2 } from "lucide-react"

import { AppLayout, PageHeader } from "@/components/layout/AppLayout"
import { ProjectCard } from "@/components/projects/ProjectCard"
import { EmptyState, ErrorState, ProjectGridSkeleton } from "@/components/common/StateViews"
import { Button } from "@/components/ui/button"
import { useCompleteStep, useOpenForHandover, useProjects } from "@/hooks/useProjects"
import { daysSince, HEAT_LEVELS } from "@/lib/heat"

const filters = [
  { id: "all", label: "Tous" },
  { id: "cold", label: "Dormants" },
  { id: "cool", label: "Refroidis" },
  { id: "warm", label: "Tièdes" },
  { id: "hot", label: "En cours" },
]

function matchesFilter(project, filterId) {
  if (filterId === "all") return true
  const days = daysSince(project.lastActivityAt)

  if (filterId === "hot") return days <= HEAT_LEVELS.hot.maxDays
  if (filterId === "warm") return days > HEAT_LEVELS.hot.maxDays && days <= HEAT_LEVELS.warm.maxDays
  if (filterId === "cool")
    return days > HEAT_LEVELS.warm.maxDays && days <= HEAT_LEVELS.cool.maxDays
  return days > HEAT_LEVELS.cool.maxDays
}

function MyProjects() {
  const [filter, setFilter] = useState("all")
  const { data: projects, isLoading, isError, error, refetch } = useProjects()
  const completeStep = useCompleteStep()
  const handover = useOpenForHandover()

  const visible = (projects ?? []).filter((project) => matchesFilter(project, filter))

  return (
    <AppLayout>
      <PageHeader
        title="Mes projets"
        description="Tout ce que vous avez commencé, y compris ce que vous aviez oublié."
      />

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtrer par température">
        {filters.map((item) => (
          <Button
            key={item.id}
            size="sm"
            variant={filter === item.id ? "default" : "outline"}
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {isLoading ? <ProjectGridSkeleton count={6} /> : null}

      {isError ? <ErrorState error={error} onRetry={refetch} /> : null}

      {!isLoading && !isError && visible.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title="Aucun projet dans cette catégorie"
          description="Changez de filtre pour voir vos autres projets."
        />
      ) : null}

      {!isLoading && !isError && visible.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project) => (
            <div key={project.id} className="flex flex-col gap-2">
              <ProjectCard
                project={project}
                onTakeStep={(projectId, stepId) => completeStep.mutate({ projectId, stepId })}
                isPending={
                  completeStep.isPending && completeStep.variables?.projectId === project.id
                }
              />
              {project.visibility === "open" ? (
                <p className="px-1 text-xs text-muted-foreground">
                  Ouvert à la reprise par d'autres.
                </p>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="self-start"
                  disabled={handover.isPending && handover.variables === project.id}
                  onClick={() => handover.mutate(project.id)}
                >
                  {handover.isPending && handover.variables === project.id ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <HeartHandshake />
                  )}
                  Je ne le reprendrai pas — le transmettre
                </Button>
              )}
            </div>
          ))}
        </div>
      ) : null}
    </AppLayout>
  )
}

export default MyProjects
