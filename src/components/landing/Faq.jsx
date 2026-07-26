import { ChevronDown } from "lucide-react"

import { Reveal, Section, SectionHeader } from "./Section"
import { site } from "@/config/site"

const questions = [
  {
    question: `${site.name} remplace-t-il Notion, Trello ou GitHub ?`,
    answer:
      "Non, et c'est volontaire. Ces outils servent à faire avancer un projet actif. Progresy s'occupe du moment où le projet ne bouge plus : il vous ramène dedans, puis vous laissez repartir vos outils habituels. Vous pouvez tout à fait garder votre contenu ailleurs et n'inscrire ici que le projet et son état.",
  },
  {
    question: "Est-ce encore un outil de productivité culpabilisant ?",
    answer:
      "L'inverse. Il n'y a ni série à maintenir, ni retard affiché en rouge, ni score à défendre. Un projet dormant est présenté comme ce qu'il est — en attente — et la seule chose qui vous est proposée est un pas de quinze minutes.",
  },
  {
    question: "Faut-il être développeur pour l'utiliser ?",
    answer:
      "Non. Un projet peut être une thèse, une reconversion, un livre, une association, une rénovation. L'application est née pendant DevHunt, mais le problème qu'elle traite n'a rien de technique.",
  },
  {
    question: "Que se passe-t-il si je transmets un projet ?",
    answer:
      "Vous choisissez ce que vous rendez visible et vous restez crédité comme auteur d'origine. Une personne qui reprend le projet repart de votre travail avec votre historique, et vous pouvez suivre ce qu'il devient. Rien n'est publié sans votre accord explicite.",
  },
  {
    question: "Mes projets sont-ils privés ?",
    answer:
      "Oui par défaut. Un projet n'est visible par d'autres que si vous décidez de l'ouvrir à la reprise. Tant que vous ne faites pas ce choix, il n'existe que pour vous.",
  },
]

export function Faq() {
  return (
    <Section id="faq" muted>
      <SectionHeader
        eyebrow="FAQ"
        title="Les questions qu'on nous pose"
        description="Et notamment celle qui revient le plus : en quoi est-ce différent de tout ce qui existe déjà ?"
      />

      <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
        {questions.map((item, index) => (
          <Reveal key={item.question} delay={index * 0.05}>
            <details className="group rounded-xl border border-border bg-background px-5 [&[open]]:border-primary/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4.5 text-[0.95rem] font-medium focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
