/**
 * Chaleur d'un projet.
 *
 * Concept central de Progresy : un projet n'est ni "actif" ni "mort", il refroidit
 * progressivement. La chaleur traduit le temps écoulé depuis la dernière avancée,
 * et c'est ce qui déclenche la relance — pas une date d'échéance.
 */

export const HEAT_LEVELS = {
  hot: {
    id: "hot",
    label: "En cours",
    description: "Vous y avez touché cette semaine.",
    maxDays: 7,
    dotClass: "bg-heat-hot",
    textClass: "text-heat-hot",
    softClass: "bg-heat-hot/10 text-heat-hot",
    barClass: "bg-heat-hot",
  },
  warm: {
    id: "warm",
    label: "Tiède",
    description: "Quelques semaines de pause. Facile à relancer.",
    maxDays: 30,
    dotClass: "bg-heat-warm",
    textClass: "text-heat-warm",
    softClass: "bg-heat-warm/12 text-heat-warm",
    barClass: "bg-heat-warm",
  },
  cool: {
    id: "cool",
    label: "Refroidi",
    description: "Plusieurs mois sans avancée. Il vous attend.",
    maxDays: 120,
    dotClass: "bg-heat-cool",
    textClass: "text-heat-cool",
    softClass: "bg-heat-cool/12 text-heat-cool",
    barClass: "bg-heat-cool",
  },
  cold: {
    id: "cold",
    label: "Dormant",
    description: "Endormi depuis longtemps. Ce n'est pas perdu.",
    maxDays: Infinity,
    dotClass: "bg-heat-cold",
    textClass: "text-heat-cold",
    softClass: "bg-heat-cold/12 text-heat-cold",
    barClass: "bg-heat-cold",
  },
}

/** Nombre de jours écoulés depuis une date ISO. */
export function daysSince(isoDate) {
  if (!isoDate) return Infinity
  const elapsed = Date.now() - new Date(isoDate).getTime()
  return Math.max(0, Math.floor(elapsed / 86400000))
}

/** Renvoie le niveau de chaleur correspondant à un nombre de jours d'inactivité. */
export function heatFromDays(days) {
  if (days <= HEAT_LEVELS.hot.maxDays) return HEAT_LEVELS.hot
  if (days <= HEAT_LEVELS.warm.maxDays) return HEAT_LEVELS.warm
  if (days <= HEAT_LEVELS.cool.maxDays) return HEAT_LEVELS.cool
  return HEAT_LEVELS.cold
}

/** Formule courte et humaine du temps écoulé : « il y a 3 mois ». */
export function formatInactivity(days) {
  if (days <= 0) return "aujourd'hui"
  if (days === 1) return "hier"
  if (days < 7) return `il y a ${days} jours`
  if (days < 30) {
    const weeks = Math.round(days / 7)
    return `il y a ${weeks} semaine${weeks > 1 ? "s" : ""}`
  }
  if (days < 365) {
    const months = Math.round(days / 30)
    return `il y a ${months} mois`
  }
  const years = Math.round((days / 365) * 10) / 10
  return `il y a ${years} an${years >= 2 ? "s" : ""}`
}
