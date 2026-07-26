import { Flame, Footprints, HeartHandshake, History, Sparkles, TrendingUp } from "lucide-react"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Reveal, Section, SectionHeader } from "./Section"

const features = [
  {
    icon: Flame,
    title: "La température de vos projets",
    description:
      "Un coup d'œil suffit pour voir lesquels refroidissent. Pas de liste de tâches en retard, pas de rouge accusateur : juste l'état réel de chaque projet.",
  },
  {
    icon: Footprints,
    title: "Le plus petit prochain pas",
    description:
      "Progresy ne vous demande pas de finir le projet. Il propose une seule action, courte et concrète, choisie pour être faisable ce soir.",
  },
  {
    icon: History,
    title: "Le rappel de ce que vous aviez fait",
    description:
      "En rouvrant un projet, vous retrouvez immédiatement où vous en étiez, ce qui marchait déjà, et la dernière note que vous vous étiez laissée.",
  },
  {
    icon: TrendingUp,
    title: "La preuve du chemin parcouru",
    description:
      "Le travail déjà investi reste visible. C'est souvent le simple fait de le revoir qui donne envie de ne pas le laisser là.",
  },
  {
    icon: Sparkles,
    title: "Des relances qui tombent juste",
    description:
      "Une relance douce quand un projet refroidit, au moment où un petit pas suffit encore à le sauver. Ni harcèlement, ni silence.",
  },
  {
    icon: HeartHandshake,
    title: "La transmission",
    description:
      "Un projet que vous ne reprendrez plus peut être publié pour que quelqu'un d'autre le continue. Il repart de votre travail, pas de zéro.",
  },
]

export function Features() {
  return (
    <Section id="fonctionnalites">
      <SectionHeader
        eyebrow="Fonctionnalités"
        title="Tout est pensé pour réduire le coût de retour"
        description="Progresy ne cherche pas à organiser votre travail. Il cherche à rendre le redémarrage assez facile pour que vous le fassiez vraiment."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={(index % 3) * 0.08}>
            <Card className="h-full gap-4 transition-colors duration-300 hover:border-primary/35">
              <span className="grid size-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                <feature.icon className="size-5" />
              </span>
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
