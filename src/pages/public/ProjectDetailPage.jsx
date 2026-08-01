import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useProject } from '../../hooks/useProjects'
import { Skeleton } from '../../components/ui/Skeleton'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const { project, loading } = useProject(slug)

  if (loading) {
    return (
      <main className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-80 w-full rounded-2xl" />
        </div>
      </main>
    )
  }

  if (!project) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">😕</p>
          <h1 className="text-xl text-white mb-4">Projeto não encontrado</h1>
          <Link to="/projetos" className="text-indigo-400 hover:text-indigo-300 text-sm">
            ← Voltar para projetos
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <Link
          to="/projetos"
          className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar para Projetos
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white">{project.title}</h1>

          {project.cover_url && (
            <div className="rounded-2xl overflow-hidden">
              <img
                src={project.cover_url}
                alt={project.title}
                className="w-full max-h-[600px] object-cover"
              />
            </div>
          )}
        </motion.div>
      </div>
    </main>
  )
}
