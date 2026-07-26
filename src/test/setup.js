import { resetDb } from "@/api/mock/handlers"

/** Chaque test repart d'une base de démonstration identique. */
beforeEach(() => {
  resetDb()
  window.localStorage.clear()
})

/** jsdom n'implémente pas matchMedia, utilisé par la détection du thème. */
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })
}
