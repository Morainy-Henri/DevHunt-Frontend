import { ArrowRight, GitFork, Leaf, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { ButtonLink } from "@/components/ui/button-link"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Reveal, Section, SectionHeader } from "./Section"
import { heatFromDays } from "@/lib/heat"

const openProjects = [
  {
    title: "Carte des fontaines d'Antananarivo",
    field: "Cartographie citoyenne",
    progress: 62,
    days: 210,
    left: "Base de 340 points relevés, application mobile à finir.",
    takers: 4,
  },
  {
    title: "Manuel de maths en malgache",
    field: "Éducation",
    progress: 45,
    days: 380,
    left: "Six chapitres rédigés et relus, il en reste sept.",
    takers: 9,
  },
  {
    title: "Podcast sur les métiers oubliés",
    field: "Média",
    progress: 30,
    days: 150,
    left: "Trois interviews enregistrées, montage à reprendre.",
    takers: 2,
  },
]

export function Handover() {
  return (
    <Section id="reprise" muted>
      <SectionHeader
        eyebrow="Reprendre un projet"
        title="Un projet abandonné vaut mieux qu'une page blanche"
        description="Quand un créateur décide qu'il ne reprendra pas, il peut ouvrir son projet. Tout ce qu'il a construit devient un point de départ pour quelqu'un d'autre — plutôt que de disparaître dans un disque dur."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {openProjects.map((project, index) => {
          const heat = heatFromDays(project.days)

          return (
            <Reveal key={project.title} delay={index * 0.08}>
              <Card className="h-full gap-5 transition-colors duration-300 hover:border-primary/35">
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
                  <h3 className="text-base leading-snug font-semibold tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.left}
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-baseline justify-between text-xs text-muted-foreground">
                    <span>Déjà fait</span>
                    <span className="font-medium text-foreground">{project.progress} %</span>
                  </div>
                  <Progress
                    value={project.progress}
                    indicatorClassName={heat.barClass}
                    label={`Avancement de ${project.title}`}
                  />
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users className="size-3.5" />
                    {project.takers} personne{project.takers > 1 ? "s" : ""} intéressée
                    {project.takers > 1 ? "s" : ""}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
                    <GitFork className="size-3.5" />
                    Reprendre
                  </span>
                </div>
              </Card>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12 flex flex-col items-center gap-5 rounded-2xl border border-primary/25 bg-primary/5 px-6 py-10 text-center">
          <span className="grid size-11 place-items-center rounded-xl bg-primary/12 text-primary">
            <Leaf className="size-5" />
          </span>
          <div className="max-w-xl">
            <h3 className="text-xl font-semibold tracking-tight text-balance">
              Rien de ce que vous avez commencé n'est perdu
            </h3>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
              Soit vous le reprenez, soit quelqu'un d'autre le fera avancer. Dans les deux cas,
              le travail que vous avez déjà fourni continue d'exister.
            </p>
          </div>
          <ButtonLink to="/projets" size="lg">
            Voir les projets à reprendre
            <ArrowRight />
          </ButtonLink>
        </div>
      </Reveal>
    </Section>
  )
}
