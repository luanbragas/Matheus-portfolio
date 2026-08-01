import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useProjects } from '../../hooks/useProjects'
import { ProjectCard } from '../../components/public/ProjectCard'
import { ProjectCardSkeleton } from '../../components/ui/Skeleton'

export default function ProjectsPage() {
  const { projects, loading } = useProjects({ status: 'published' })
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search) return projects
    return projects.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
  }, [projects, search])

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-indigo-400 text-sm font-medium mb-2">Portfólio</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Meus Projetos</h1>
          <p className="text-white/40 max-w-xl mx-auto">
            Explore meu trabalho e veja como transformo ideias em experiências visuais memoráveis.
          </p>
        </motion.div>

        <div className="max-w-md mx-auto mb-10 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar projetos..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-indigo-500/50 text-sm"
          />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 9 }).map((_, i) => <ProjectCardSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-white/30">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg">Nenhum projeto encontrado</p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="mt-4 text-sm text-indigo-400 hover:text-indigo-300"
              >
                Limpar busca
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
