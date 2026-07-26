/**
 * Test de fumée : rend chaque page avec react-dom/server pour détecter
 * les erreurs d'exécution (imports cassés, hooks mal utilisés, JSX invalide)
 * sans avoir besoin d'un navigateur.
 */
import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import LandingPage from "@/pages/LandingPage"
import Dashboard from "@/pages/Dashboard"
import MyProjects from "@/pages/MyProjects"
import OpenProjects from "@/pages/OpenProjects"
import NotFound from "@/pages/NotFound"
import { ThemeProvider } from "@/components/theme/ThemeProvider"

const pages = [
  ["LandingPage", <LandingPage key="l" />, "/"],
  ["Dashboard", <Dashboard key="d" />, "/dashboard"],
  ["MyProjects", <MyProjects key="m" />, "/mes-projets"],
  ["OpenProjects", <OpenProjects key="o" />, "/projets"],
  ["NotFound", <NotFound key="n" />, "/inconnu"],
]

let failed = false

for (const [name, element, path] of pages) {
  try {
    const client = new QueryClient()
    const html = renderToString(
      <QueryClientProvider client={client}>
        <StaticRouter location={path}>
          <ThemeProvider>{element}</ThemeProvider>
        </StaticRouter>
      </QueryClientProvider>
    )
    console.log(`OK   ${name.padEnd(14)} ${String(html.length).padStart(6)} caractères rendus`)
  } catch (error) {
    failed = true
    console.error(`FAIL ${name}\n     ${error.message}`)
  }
}

process.exit(failed ? 1 : 0)
