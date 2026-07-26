import { Link } from "react-router-dom"

import { Logo } from "@/components/brand/Logo"
import { site, nav } from "@/config/site"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto w-full max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{site.tagline}</p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <div>
              <h2 className="text-sm font-semibold">Le produit</h2>
              <ul className="mt-3 flex flex-col gap-2.5">
                {nav.main.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold">Aller plus loin</h2>
              <ul className="mt-3 flex flex-col gap-2.5">
                <li>
                  <Link
                    to="/dashboard"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Ouvrir l'application
                  </Link>
                </li>
                <li>
                  <Link
                    to="/projets"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Projets à reprendre
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            Conçu pendant <span className="font-medium text-foreground">{site.event}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
