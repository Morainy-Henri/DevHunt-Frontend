import { motion } from "framer-motion"
import { ArrowRight, Flame } from "lucide-react"

import { ButtonLink } from "@/components/ui/button-link"
import { Badge } from "@/components/ui/badge"
import { site } from "@/config/site"
import { ProjectRevivalCard } from "./ProjectRevivalCard"

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Halo violet diffus, rappel du dégradé de la marque */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 -z-10 h-[32rem] bg-[radial-gradient(60%_60%_at_50%_0%,var(--color-primary)_0%,transparent_70%)] opacity-[0.13]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <Badge variant="accent" size="lg" className="gap-2">
                <Flame />
                Projet {site.event}
              </Badge>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0.06}
              variants={fadeUp}
              className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
            >
              Vos projets ne meurent pas.{" "}
              <span className="text-primary">Ils attendent.</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.12}
              variants={fadeUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Vous avez commencé des dizaines de choses. Un side project, un mémoire, un
              carnet de croquis, une boutique en ligne. {site.name} ne vous demande pas d'en
              lancer un de plus — il vous aide à rouvrir ceux qui dorment déjà.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.18}
              variants={fadeUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink to="/dashboard" size="lg">
                Réveiller un projet
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href="#principe" variant="outline" size="lg">
                Comprendre le principe
              </ButtonLink>
            </motion.div>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.24}
              variants={fadeUp}
              className="mt-5 text-sm text-muted-foreground"
            >
              Sans carte bancaire. Vos projets restent privés tant que vous ne les partagez pas.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectRevivalCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
