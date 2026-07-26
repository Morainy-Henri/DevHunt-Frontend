import axios from "axios"

/**
 * Client HTTP unique de l'application.
 *
 * Tant qu'aucun backend n'existe, les requêtes sont interceptées par la couche
 * de mocks (voir src/api/mock/). Le jour où l'API est disponible, il suffit de
 * renseigner VITE_API_URL et de passer VITE_USE_MOCKS à "false" : aucun
 * composant ni hook n'a besoin d'être modifié.
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
})

const TOKEN_KEY = "progresy-token"

/** localStorage n'existe pas au rendu serveur ni dans les scripts Node. */
const storage = typeof window === "undefined" ? null : window.localStorage

export function getToken() {
  return storage?.getItem(TOKEN_KEY) ?? null
}

export function setToken(token) {
  if (!storage) return
  if (token) storage.setItem(TOKEN_KEY, token)
  else storage.removeItem(TOKEN_KEY)
}

apiClient.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/** Normalise les erreurs pour que l'UI n'ait jamais à inspecter la forme d'Axios. */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? 0

    const message =
      error.response?.data?.message ??
      (status === 0
        ? "Impossible de joindre le serveur. Vérifiez votre connexion."
        : status === 401
          ? "Votre session a expiré. Reconnectez-vous."
          : status === 404
            ? "Cette ressource est introuvable."
            : status >= 500
              ? "Le serveur rencontre un problème. Réessayez dans un instant."
              : "Une erreur est survenue.")

    return Promise.reject(Object.assign(new Error(message), { status, cause: error }))
  }
)
