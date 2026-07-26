/**
 * Contrat d'API attendu par le frontend.
 *
 * Ce fichier fait office de spécification pour le backend à venir :
 * il liste les routes, leur verbe et leur charge utile. Toute modification
 * ici doit être répercutée dans src/api/mock/handlers.js.
 */
export const endpoints = {
  /** GET  → Project[] : tous les projets de l'utilisateur courant */
  projects: "/projects",

  /** GET  → Project : un projet et son détail complet */
  project: (id) => `/projects/${id}`,

  /** POST → Project : créer un projet { title, summary, field, progress } */
  createProject: "/projects",

  /** PATCH → Project : mettre à jour un projet (champs partiels) */
  updateProject: (id) => `/projects/${id}`,

  /** POST → Project : marquer une étape comme faite { stepId } — remonte la chaleur */
  completeStep: (id) => `/projects/${id}/steps/complete`,

  /** POST → Project : enregistrer une avancée libre { note, minutes } */
  logProgress: (id) => `/projects/${id}/progress`,

  /** POST → Project : ouvrir un projet à la reprise par d'autres */
  openForHandover: (id) => `/projects/${id}/handover`,

  /** GET  → Project[] : projets publiés par d'autres, disponibles à la reprise */
  openProjects: "/projects/open",

  /** POST → Project : reprendre le projet d'un autre, copié dans son espace */
  claimProject: (id) => `/projects/${id}/claim`,

  /** GET  → Stats : chiffres d'ensemble affichés sur le tableau de bord */
  stats: "/stats",
}
