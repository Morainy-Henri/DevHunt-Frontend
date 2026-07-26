import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { api } from "@/api"

export const projectKeys = {
  all: ["projects"],
  lists: () => [...projectKeys.all, "list"],
  detail: (id) => [...projectKeys.all, "detail", id],
  open: () => ["open-projects"],
  stats: () => ["stats"],
}

export function useProjects() {
  return useQuery({
    queryKey: projectKeys.lists(),
    queryFn: api.listProjects,
  })
}

export function useProject(id) {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: () => api.getProject(id),
    enabled: Boolean(id),
  })
}

export function useOpenProjects() {
  return useQuery({
    queryKey: projectKeys.open(),
    queryFn: api.listOpenProjects,
  })
}

export function useStats() {
  return useQuery({
    queryKey: projectKeys.stats(),
    queryFn: api.getStats,
  })
}

/** Invalide tout ce qui dépend des projets : listes, détail, statistiques. */
function useProjectInvalidation() {
  const queryClient = useQueryClient()

  return (id) => {
    queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
    queryClient.invalidateQueries({ queryKey: projectKeys.stats() })
    queryClient.invalidateQueries({ queryKey: projectKeys.open() })
    if (id) queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) })
  }
}

export function useCompleteStep() {
  const invalidate = useProjectInvalidation()

  return useMutation({
    mutationFn: ({ projectId, stepId }) => api.completeStep(projectId, stepId),
    onSuccess: (_data, variables) => invalidate(variables.projectId),
  })
}

export function useLogProgress() {
  const invalidate = useProjectInvalidation()

  return useMutation({
    mutationFn: ({ projectId, note, minutes }) => api.logProgress(projectId, { note, minutes }),
    onSuccess: (_data, variables) => invalidate(variables.projectId),
  })
}

export function useCreateProject() {
  const invalidate = useProjectInvalidation()

  return useMutation({
    mutationFn: (payload) => api.createProject(payload),
    onSuccess: () => invalidate(),
  })
}

export function useOpenForHandover() {
  const invalidate = useProjectInvalidation()

  return useMutation({
    mutationFn: (projectId) => api.openForHandover(projectId),
    onSuccess: (_data, projectId) => invalidate(projectId),
  })
}

export function useClaimProject() {
  const invalidate = useProjectInvalidation()

  return useMutation({
    mutationFn: (projectId) => api.claimProject(projectId),
    onSuccess: () => invalidate(),
  })
}
