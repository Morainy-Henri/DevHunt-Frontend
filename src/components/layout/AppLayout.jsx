import { Link, NavLink } from "react-router-dom"
import { Compass, LayoutDashboard, FolderOpen } from "lucide-react"

import { Logo } from "@/components/brand/Logo"
import { ThemeToggle } from "@/components/theme/ThemeToggle"
import { SkipLink } from "./SkipLink"
import { cn } from "@/lib/utils"

const links = [
  { to: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/mes-projets", label: "Mes projets", icon: FolderOpen },
  { to: "/projets", label: "À reprendre", icon: Compass },
]

/** Coquille des pages applicatives : en-tête, navigation, contenu. */
export function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/25">
      <SkipLink />

      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5">
          <Link
            to="/"
            className="rounded-lg focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Logo />
          </Link>

          <nav aria-label="Navigation de l'application" className="flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
                    isActive
                      ? "bg-accent font-medium text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )
                }
              >
                <link.icon className="size-4" />
                <span className="hidden sm:inline">{link.label}</span>
              </NavLink>
            ))}
            <ThemeToggle className="ml-1" />
          </nav>
        </div>
      </header>

      <main id="contenu" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        {children}
      </main>
    </div>
  )
}

export function PageHeader({ title, description, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
