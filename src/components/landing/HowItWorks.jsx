import { ArchiveRestore, Footprints, Signpost, Thermometer } from "lucide-react"

import { Reveal, Section, SectionHeader } from "./Section"

const steps = [
  {
    icon: ArchiveRestore,
    title: "Déposez ce qui traîne",
    description:
      "Listez les projets en pause, même ceux dont vous avez honte. Un titre et deux lignes suffisent : l'inventaire est déjà un soulagement.",
  },
  {
    icon: Thermometer,
    title: "Voyez lesquels refroidissent",
    description:
      "Chaque projet reçoit une température selon le temps écoulé depuis sa dernière avancée. Vous savez enfin où vous en êtes, sans vous mentir.",
  },
  {
    icon: Footprints,
    title: "Faites un pas minuscule",
    description:
      "Progresy propose une action de quinze minutes. Pas de sprint, pas de plan sur six mois : juste de quoi rouvrir le projet ce soir.",
  },
  {
    icon: Signpost,
    title: "Continuez ou transmettez",
    description:
      "Le projet repart, ou vous reconnaissez qu'il ne repartira pas. Vous pouvez alors l'ouvrir à quelqu'un qui le reprendra là où vous vous êtes arrêté.",
  },
]

export function HowItWorks() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Comment ça marche"
        title="Quatre étapes, aucune méthode à apprendre"
        description="Progresy s'utilise en quelques minutes. C'est volontaire : un outil qui demande de l'organisation ajouterait un projet de plus à abandonner."
      />

      <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.08}>
            <li className="relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <span
                aria-hidden="true"
                className="absolute top-5 right-5 text-4xl font-semibold text-muted-foreground/12"
              >
                {index + 1}
              </span>

              <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <step.icon className="size-5" />
              </span>

              <div>
                <h3 className="text-base leading-snug font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
