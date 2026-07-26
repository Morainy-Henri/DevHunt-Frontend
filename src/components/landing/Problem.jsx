import { Reveal, Section, SectionHeader } from "./Section"
import { HEAT_LEVELS } from "@/lib/heat"

const excuses = [
  "« Je ne sais plus où j'en étais. »",
  "« Il faudrait tout relire avant de reprendre. »",
  "« De toute façon c'est mal parti. »",
  "« J'attends d'avoir un vrai week-end de libre. »",
]

const levels = [HEAT_LEVELS.hot, HEAT_LEVELS.warm, HEAT_LEVELS.cool, HEAT_LEVELS.cold]

export function Problem() {
  return (
    <Section id="principe" muted>
      <SectionHeader
        eyebrow="Le principe"
        title="Un projet ne s'arrête jamais d'un coup. Il refroidit."
        description="Personne ne décide d'abandonner. On repousse d'une semaine, puis d'un mois, et un jour rouvrir le dossier demande plus d'énergie que de tout recommencer. C'est ce moment précis que Progresy vise."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <div className="flex h-full flex-col justify-center gap-4">
            <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
              Ce qu'on se dit
            </h3>
            <ul className="flex flex-col gap-3">
              {excuses.map((excuse) => (
                <li
                  key={excuse}
                  className="rounded-xl border border-dashed border-border bg-background/60 px-4 py-3.5 text-[0.95rem] leading-relaxed text-muted-foreground italic"
                >
                  {excuse}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.95rem] leading-relaxed">
              Le problème n'est pas la motivation. C'est le{" "}
              <span className="font-medium text-foreground">coût de retour</span> : l'effort
              qu'il faut fournir juste pour se remettre dans le projet.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-background p-6">
            <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
              Les quatre températures d'un projet
            </h3>

            <ol className="mt-6 flex flex-col gap-5">
              {levels.map((level) => (
                <li key={level.id} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={`mt-1 size-3 shrink-0 rounded-full ${level.dotClass}`}
                  />
                  <div>
                    <p className="text-[0.95rem] font-medium">{level.label}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {level.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div
              aria-hidden="true"
              className="mt-7 h-2 rounded-full bg-gradient-to-r from-heat-hot via-heat-warm to-heat-cold"
            />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>Actif</span>
              <span>Dormant</span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Un projet dormant n'est pas un échec, c'est un projet en attente. Progresy le
              montre tel quel, sans culpabiliser, et propose la plus petite action pour le
              faire remonter d'un cran.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
