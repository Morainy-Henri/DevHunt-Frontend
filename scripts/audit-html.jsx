/** Audit statique du HTML rendu : structure, accessibilité, textes. */
import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import LandingPage from "@/pages/LandingPage"
import { ThemeProvider } from "@/components/theme/ThemeProvider"

const client = new QueryClient()
const html = renderToString(
  <QueryClientProvider client={client}>
    <StaticRouter location="/">
      <ThemeProvider><LandingPage /></ThemeProvider>
    </StaticRouter>
  </QueryClientProvider>
)

const headings = [...html.matchAll(/<(h[1-6])[^>]*>(.*?)<\/\1>/gs)]
  .map(([, tag, inner]) => [tag, inner.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()])

console.log("=== Hiérarchie des titres ===")
let prev = 0, issues = 0
for (const [tag, text] of headings) {
  const level = Number(tag[1])
  const jump = prev && level > prev + 1
  if (jump) issues++
  console.log(`${jump ? "!!" : "  "} ${"  ".repeat(level - 1)}${tag} ${text.slice(0, 62)}`)
  prev = level
}
console.log(`\nh1: ${headings.filter(h => h[0] === "h1").length} (attendu: 1) — sauts de niveau: ${issues}`)

const imgs = [...html.matchAll(/<img[^>]*>/g)]
console.log(`\n=== Images === ${imgs.length} trouvée(s), sans alt: ${imgs.filter(i => !/alt=/.test(i)).length}`)

const btns = [...html.matchAll(/<button[^>]*>(.*?)<\/button>/gs)]
const mute = btns.filter(([tag, inner]) => !inner.replace(/<[^>]+>/g, "").trim() && !/aria-label=/.test(tag))
console.log(`=== Boutons === ${btns.length} trouvé(s), sans texte ni aria-label: ${mute.length}`)

const links = [...html.matchAll(/<a[^>]*>(.*?)<\/a>/gs)]
const mutelinks = links.filter(([tag, inner]) => !inner.replace(/<[^>]+>/g, "").trim() && !/aria-label=/.test(tag))
console.log(`=== Liens === ${links.length} trouvé(s), sans intitulé: ${mutelinks.length}`)

console.log(`=== Repères === main: ${(html.match(/<main/g)||[]).length}, header: ${(html.match(/<header/g)||[]).length}, footer: ${(html.match(/<footer/g)||[]).length}, nav: ${(html.match(/<nav/g)||[]).length}`)
console.log(`=== progressbar === ${(html.match(/role="progressbar"/g)||[]).length} avec aria-valuenow: ${(html.match(/aria-valuenow/g)||[]).length}`)

const bad = html.match(/&lt;|undefined|NaN|\[object Object\]/g)
console.log(`\n=== Anomalies de rendu === ${bad ? bad.join(", ") : "aucune"}`)
