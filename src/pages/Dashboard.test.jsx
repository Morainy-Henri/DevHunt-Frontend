import { describe, expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import Dashboard from "./Dashboard"
import { renderWithProviders } from "@/test/utils"

describe("Tableau de bord", () => {
  it("affiche les projets une fois chargés, du plus froid au plus chaud", async () => {
    renderWithProviders(<Dashboard />)

    await waitFor(
      () => expect(screen.getAllByRole("heading", { name: /Boutique en ligne/i }).length).toBe(2),
      { timeout: 4000 }
    )

    // Le projet le plus ancien (260 jours) est à la fois mis en avant
    // dans le bandeau du haut et placé en tête de la grille.
    const cardTitles = [...document.querySelectorAll("[data-slot='card'] h2")].map(
      (node) => node.textContent
    )
    expect(cardTitles[0]).toMatch(/Boutique en ligne/i)

    // Le plus récemment touché (4 jours) ferme la marche.
    expect(cardTitles[cardTitles.length - 1]).toMatch(/Carnet de croquis/i)
  })

  it("met en avant un seul projet prioritaire", async () => {
    renderWithProviders(<Dashboard />)

    await waitFor(() => expect(screen.getByText(/Si vous ne faites qu'une chose/i)).toBeDefined(), { timeout: 4000 })
    expect(screen.getByText(/Votre dernière note/i)).toBeDefined()
  })

  it("affiche les statistiques calculées par l'API", async () => {
    renderWithProviders(<Dashboard />)

    await waitFor(() => expect(screen.getByText("Projets suivis")).toBeDefined(), { timeout: 4000 })
    await waitFor(() => expect(screen.getByText("5")).toBeDefined(), { timeout: 4000 })
  })

  it("faire un pas fait progresser le projet et le réchauffe", async () => {
    const user = userEvent.setup()
    renderWithProviders(<Dashboard />)

    await waitFor(
      () => expect(screen.getByRole("heading", { name: /Application de recettes/i })).toBeDefined(),
      { timeout: 4000 }
    )

    // Le projet dormant affiche sa progression initiale.
    expect(screen.getByText(/Déjà accompli : 75 %/)).toBeDefined()

    const recipeCard = screen
      .getByRole("heading", { name: /Application de recettes/i })
      .closest("[data-slot='card']")
    const button = [...recipeCard.querySelectorAll("button")].find((node) =>
      node.textContent.includes("Faire ce pas")
    )

    await user.click(button)

    // Après l'étape validée, la progression augmente et la chaleur remonte.
    await waitFor(() => expect(screen.getByText(/Déjà accompli : 80 %/)).toBeDefined(), {
      timeout: 4000,
    })
  })
})
