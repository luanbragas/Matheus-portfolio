import { useState, useEffect, useCallback } from 'react'
import { projectsService } from '../services/projectsService'

export function useProjects(options = {}) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProjects = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await projectsService.getAll(options)
      setProjects(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(options)])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  return { projects, loading, error, refetch: fetchProjects }
}

export function useProject(slug) {
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!slug) return
    setLoading(true)
    projectsService.getBySlug(slug)
      .then(data => {
        setProject(data)
        if (data?.id) projectsService.incrementViews(data.id)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  return { project, loading, error }
}
