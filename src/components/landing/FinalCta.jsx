import { ArrowRight } from "lucide-react"

import { ButtonLink } from "@/components/ui/button-link"
import { Reveal } from "./Section"

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_50%_100%,var(--color-primary)_0%,transparent_70%)] opacity-[0.12]"
      />

      <div className="mx-auto w-full max-w-3xl px-5 text-center">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Quel projet avez-vous laissé en pause&nbsp;?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground">
            Vous y pensez déjà — celui qui vous est venu en lisant cette page. Commencez par
            celui-là. Un pas de quinze minutes suffit à le faire remonter d'un cran.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink to="/dashboard" size="lg">
              Réveiller ce projet
              <ArrowRight />
            </ButtonLink>
            <ButtonLink to="/projets" variant="outline" size="lg">
              Reprendre celui d'un autre
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
