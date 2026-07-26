import { describe, expect, it } from "vitest"

import { daysSince, formatInactivity, heatFromDays, HEAT_LEVELS } from "./heat"

describe("heatFromDays", () => {
  it("classe un projet touché cette semaine comme actif", () => {
    expect(heatFromDays(0).id).toBe("hot")
    expect(heatFromDays(7).id).toBe("hot")
  })

  it("classe un projet en pause de quelques semaines comme tiède", () => {
    expect(heatFromDays(8).id).toBe("warm")
    expect(heatFromDays(30).id).toBe("warm")
  })

  it("classe un projet de plusieurs mois comme refroidi", () => {
    expect(heatFromDays(31).id).toBe("cool")
    expect(heatFromDays(120).id).toBe("cool")
  })

  it("classe un projet très ancien comme dormant", () => {
    expect(heatFromDays(121).id).toBe("cold")
    expect(heatFromDays(2000).id).toBe("cold")
  })

  it("couvre toute la plage sans trou entre les niveaux", () => {
    for (let days = 0; days <= 500; days += 1) {
      expect(Object.keys(HEAT_LEVELS)).toContain(heatFromDays(days).id)
    }
  })
})

describe("daysSince", () => {
  it("renvoie 0 pour maintenant", () => {
    expect(daysSince(new Date().toISOString())).toBe(0)
  })

  it("compte les jours écoulés", () => {
    const tenDaysAgo = new Date(Date.now() - 10 * 86400000).toISOString()
    expect(daysSince(tenDaysAgo)).toBe(10)
  })

  it("traite une date absente comme infiniment ancienne", () => {
    expect(daysSince(null)).toBe(Infinity)
    expect(heatFromDays(daysSince(undefined)).id).toBe("cold")
  })
})

describe("formatInactivity", () => {
  it("emploie des formulations humaines", () => {
    expect(formatInactivity(0)).toBe("aujourd'hui")
    expect(formatInactivity(1)).toBe("hier")
    expect(formatInactivity(3)).toBe("il y a 3 jours")
    expect(formatInactivity(14)).toBe("il y a 2 semaines")
    expect(formatInactivity(90)).toBe("il y a 3 mois")
  })

  it("accorde le singulier et le pluriel", () => {
    expect(formatInactivity(7)).toBe("il y a 1 semaine")
    expect(formatInactivity(365)).toBe("il y a 1 an")
    expect(formatInactivity(730)).toBe("il y a 2 ans")
  })
})
