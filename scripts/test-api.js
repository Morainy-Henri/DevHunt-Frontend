/** Vérifie la couche API simulée de bout en bout, comme le ferait l'application. */
import { api } from "@/api"

let failures = 0
const check = (label, condition, detail = "") => {
  if (condition) console.log(`OK   ${label}`)
  else { failures++; console.error(`FAIL ${label} ${detail}`) }
}

const projects = await api.listProjects()
check("listProjects renvoie des projets", projects.length === 5, `(${projects.length})`)

const target = projects.find((p) => p.id === "p_1")
check("le projet dormant est bien chargé", target?.title.includes("recettes"))
check("progression initiale à 75", target.progress === 75, `(${target.progress})`)

const before = new Date(target.lastActivityAt).getTime()
const updated = await api.completeStep("p_1", "s_4")
check("cocher une étape augmente la progression", updated.progress > 75, `(${updated.progress})`)
check("cocher une étape rafraîchit la date d'activité", new Date(updated.lastActivityAt).getTime() > before)
check("la prochaine étape est recalculée", updated.nextStep.label.includes("Mise en ligne"), `(${updated.nextStep.label})`)

const logged = await api.logProgress("p_2", { note: "Relu 3 entretiens", minutes: 30 })
check("logProgress enregistre la note", logged.lastNote === "Relu 3 entretiens")
check("logProgress plafonne le gain à 10", logged.progress === 65, `(${logged.progress})`)

const created = await api.createProject({ title: "Test", field: "Autre" })
check("createProject ajoute un projet", created.title === "Test" && created.progress === 0)
check("la liste reflète la création", (await api.listProjects()).length === 6)

const open = await api.listOpenProjects()
check("listOpenProjects renvoie les projets ouverts", open.length === 4, `(${open.length})`)

const claimed = await api.claimProject("o_1")
check("claimProject copie le projet chez le repreneur", claimed.ownerId === "u_1")
check("claimProject conserve l'auteur d'origine", claimed.originalAuthor === "Tiana")
check("claimProject conserve la progression acquise", claimed.progress === 62, `(${claimed.progress})`)

const handed = await api.openForHandover("p_4")
check("openForHandover publie le projet", handed.visibility === "open")
check("le projet publié apparaît dans la liste ouverte", (await api.listOpenProjects()).length === 5)

const stats = await api.getStats()
check("stats compte les projets", stats.total === 7, `(${stats.total})`)
check("stats compte les projets relancés", stats.revived >= 2, `(${stats.revived})`)
check("stats calcule la moyenne", stats.averageProgress > 0, `(${stats.averageProgress})`)

try {
  await api.getProject("inconnu")
  check("un projet inconnu déclenche une erreur", false)
} catch (error) {
  // Le message renvoyé par le serveur prime sur le message générique de l'intercepteur.
  check("un projet inconnu déclenche une 404 avec message lisible",
    error.status === 404 && error.message === "Projet introuvable", `(${error.status} "${error.message}")`)
}

console.log(failures ? `\n${failures} échec(s)` : "\nTous les tests passent")
process.exit(failures ? 1 : 0)
