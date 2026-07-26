import { handlers } from "./handlers"

/**
 * Branche le backend simulé sur l'instance Axios.
 *
 * On remplace l'adaptateur d'Axios plutôt que d'appeler les handlers depuis les
 * hooks : le code applicatif fait de vraies requêtes HTTP, avec ses intercepteurs,
 * ses erreurs et ses temps de réponse. Passer au vrai backend consistera
 * uniquement à ne plus installer cet adaptateur.
 */

/** Latence simulée, pour que les états de chargement soient visibles et testés. */
const LATENCY_MS = 320

const routes = [
  { method: "get", pattern: /^\/projects$/, handle: () => handlers.listProjects() },
  { method: "get", pattern: /^\/projects\/open$/, handle: () => handlers.listOpenProjects() },
  { method: "get", pattern: /^\/stats$/, handle: () => handlers.stats() },
  { method: "get", pattern: /^\/projects\/([^/]+)$/, handle: (m) => handlers.getProject(m[1]) },
  { method: "post", pattern: /^\/projects$/, handle: (m, body) => handlers.createProject(body) },
  {
    method: "post",
    pattern: /^\/projects\/([^/]+)\/steps\/complete$/,
    handle: (m, body) => handlers.completeStep(m[1], body),
  },
  {
    method: "post",
    pattern: /^\/projects\/([^/]+)\/progress$/,
    handle: (m, body) => handlers.logProgress(m[1], body),
  },
  {
    method: "post",
    pattern: /^\/projects\/([^/]+)\/handover$/,
    handle: (m) => handlers.openForHandover(m[1]),
  },
  {
    method: "post",
    pattern: /^\/projects\/([^/]+)\/claim$/,
    handle: (m) => handlers.claimProject(m[1]),
  },
  {
    method: "patch",
    pattern: /^\/projects\/([^/]+)$/,
    handle: (m, body) => handlers.updateProject(m[1], body),
  },
]

function resolve(method, url, body) {
  const path = url.replace(/^\/api/, "").split("?")[0]

  for (const route of routes) {
    if (route.method !== method) continue
    const match = path.match(route.pattern)
    if (match) return route.handle(match, body)
  }

  throw Object.assign(new Error(`Route non simulée : ${method.toUpperCase()} ${path}`), {
    status: 404,
  })
}

export function installMockAdapter(client) {
  client.defaults.adapter = async (config) => {
    const method = (config.method ?? "get").toLowerCase()
    const body = config.data ? JSON.parse(config.data) : undefined

    await new Promise((resolve) => setTimeout(resolve, LATENCY_MS))

    try {
      const data = resolve(method, config.url ?? "", body)
      return { data, status: 200, statusText: "OK", headers: {}, config }
    } catch (error) {
      const status = error.status ?? 500
      return Promise.reject(
        Object.assign(new Error(error.message), {
          response: { data: { message: error.message }, status, headers: {}, config },
          config,
          isAxiosError: true,
        })
      )
    }
  }
}
