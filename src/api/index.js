import { apiClient } from "./client"
import { endpoints } from "./endpoints"
import { installMockAdapter } from "./mock/adapter"

/**
 * Les mocks sont actifs par défaut et se désactivent en passant
 * VITE_USE_MOCKS à "false" dans le fichier .env.
 */
const useMocks = import.meta.env.VITE_USE_MOCKS !== "false"

if (useMocks) {
  installMockAdapter(apiClient)
}

export const api = {
  listProjects: () => apiClient.get(endpoints.projects).then((r) => r.data),
  getProject: (id) => apiClient.get(endpoints.project(id)).then((r) => r.data),
  createProject: (payload) => apiClient.post(endpoints.createProject, payload).then((r) => r.data),
  updateProject: (id, payload) =>
    apiClient.patch(endpoints.updateProject(id), payload).then((r) => r.data),
  completeStep: (id, stepId) =>
    apiClient.post(endpoints.completeStep(id), { stepId }).then((r) => r.data),
  logProgress: (id, payload) => apiClient.post(endpoints.logProgress(id), payload).then((r) => r.data),
  openForHandover: (id) => apiClient.post(endpoints.openForHandover(id)).then((r) => r.data),
  listOpenProjects: () => apiClient.get(endpoints.openProjects).then((r) => r.data),
  claimProject: (id) => apiClient.post(endpoints.claimProject(id)).then((r) => r.data),
  getStats: () => apiClient.get(endpoints.stats).then((r) => r.data),
}

export { apiClient, endpoints, useMocks }
