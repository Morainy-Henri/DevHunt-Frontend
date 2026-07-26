import { ArrowRight } from "lucide-react"

import { ButtonLink } from "@/components/ui/button-link"
import { Logo } from "@/components/brand/Logo"

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
      <Logo />

      <div className="max-w-md">
        <p className="text-sm font-medium text-primary">Erreur 404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
          Cette page n'existe pas
        </h1>
        <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
          Contrairement à vos projets, elle n'est pas simplement en pause : elle n'a jamais
          existé.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/dashboard">
          Aller au tableau de bord
          <ArrowRight />
        </ButtonLink>
        <ButtonLink to="/" variant="outline">
          Retour à l'accueil
        </ButtonLink>
      </div>
    </div>
  )
}

export default NotFound
