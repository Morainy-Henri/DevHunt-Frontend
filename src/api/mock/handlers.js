import { currentUser, daysAgo, openProjects, projects } from "./data"

/**
 * Backend simulé.
 *
 * Il tient l'état en mémoire pendant la session : une étape cochée modifie
 * réellement la progression et la chaleur du projet, comme le ferait un vrai
 * serveur. C'est ce qui permet de démontrer le produit de bout en bout.
 */

let db = {
  user: { ...currentUser },
  projects: structuredClone(projects),
  openProjects: structuredClone(openProjects),
}

/** Remet la base de démonstration à son état initial. */
export function resetDb() {
  db = {
    user: { ...currentUser },
    projects: structuredClone(projects),
    openProjects: structuredClone(openProjects),
  }
}

function recomputeProgress(project) {
  if (!project.steps?.length) return project.progress
  const done = project.steps.filter((step) => step.done).length
  return Math.round((done / project.steps.length) * 100)
}

function findProject(id) {
  return db.projects.find((project) => project.id === id)
}

export const handlers = {
  listProjects() {
    return structuredClone(db.projects)
  },

  getProject(id) {
    const project = findProject(id) ?? db.openProjects.find((item) => item.id === id)
    if (!project) throw Object.assign(new Error("Projet introuvable"), { status: 404 })
    return structuredClone(project)
  },

  createProject(payload) {
    const project = {
      id: `p_${Date.now()}`,
      ownerId: db.user.id,
      title: payload.title,
      field: payload.field ?? "Autre",
      summary: payload.summary ?? "",
      why: payload.why ?? "",
      createdAt: new Date().toISOString(),
      lastActivityAt: new Date().toISOString(),
      progress: 0,
      visibility: "private",
      steps: [],
      nextStep: payload.nextStep ?? {
        label: "Décrire en une phrase où vous en étiez la dernière fois.",
        minutes: 5,
      },
      lastNote: "",
      wins: [],
    }
    db.projects = [project, ...db.projects]
    return structuredClone(project)
  },

  updateProject(id, payload) {
    const project = findProject(id)
    if (!project) throw Object.assign(new Error("Projet introuvable"), { status: 404 })
    Object.assign(project, payload)
    return structuredClone(project)
  },

  /** Cocher une étape fait remonter la chaleur : c'est le geste central du produit. */
  completeStep(id, { stepId }) {
    const project = findProject(id)
    if (!project) throw Object.assign(new Error("Projet introuvable"), { status: 404 })

    const step = project.steps.find((item) => item.id === stepId)
    if (step) step.done = true

    project.progress = recomputeProgress(project)
    project.lastActivityAt = new Date().toISOString()

    const remaining = project.steps.find((item) => !item.done)
    project.nextStep = remaining
      ? { label: remaining.label, minutes: 15 }
      : { label: "Tout est fait. Célébrez, puis décidez de la suite.", minutes: 5 }

    return structuredClone(project)
  },

  logProgress(id, { note, minutes = 15 }) {
    const project = findProject(id)
    if (!project) throw Object.assign(new Error("Projet introuvable"), { status: 404 })

    project.lastActivityAt = new Date().toISOString()
    if (note) {
      project.lastNote = note
      project.wins = [...(project.wins ?? []), note].slice(-6)
    }
    project.progress = Math.min(100, project.progress + Math.min(10, Math.round(minutes / 3)))

    return structuredClone(project)
  },

  openForHandover(id) {
    const project = findProject(id)
    if (!project) throw Object.assign(new Error("Projet introuvable"), { status: 404 })

    project.visibility = "open"
    const published = {
      ...structuredClone(project),
      ownerName: db.user.name,
      left: project.summary,
      interested: 0,
    }
    db.openProjects = [published, ...db.openProjects]
    return structuredClone(project)
  },

  listOpenProjects() {
    return structuredClone(db.openProjects)
  },

  /** Reprendre le projet d'un autre : il est copié dans l'espace du repreneur. */
  claimProject(id) {
    const source = db.openProjects.find((item) => item.id === id)
    if (!source) throw Object.assign(new Error("Projet introuvable"), { status: 404 })

    source.interested += 1

    const claimed = {
      ...structuredClone(source),
      id: `p_${Date.now()}`,
      ownerId: db.user.id,
      originalAuthor: source.ownerName,
      originalId: source.id,
      visibility: "private",
      lastActivityAt: new Date().toISOString(),
      steps: source.steps ?? [],
      nextStep: {
        label: `Lire ce que ${source.ownerName} a déjà fait, sans rien modifier.`,
        minutes: 15,
      },
    }
    db.projects = [claimed, ...db.projects]
    return structuredClone(claimed)
  },

  stats() {
    const all = db.projects
    const dormant = all.filter(
      (project) => Date.now() - new Date(project.lastActivityAt).getTime() > 30 * 86400000
    ).length
    const revived = all.filter(
      (project) => Date.now() - new Date(project.lastActivityAt).getTime() < 7 * 86400000
    ).length

    return {
      total: all.length,
      dormant,
      revived,
      openForHandover: db.openProjects.length,
      averageProgress: all.length
        ? Math.round(all.reduce((sum, project) => sum + project.progress, 0) / all.length)
        : 0,
    }
  },
}

export { daysAgo }
