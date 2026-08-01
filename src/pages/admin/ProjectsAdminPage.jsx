import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Eye, EyeOff, Search } from 'lucide-react'
import { useProjects } from '../../hooks/useProjects'
import { projectsService } from '../../services/projectsService'
import { Skeleton } from '../../components/ui/Skeleton'
import { Button } from '../../components/ui/Button'
import toast from 'react-hot-toast'

export default function ProjectsAdminPage() {
  const { projects, loading, refetch } = useProjects()
  const [search, setSearch] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = async (project) => {
    if (!confirm(`Excluir "${project.title}"?`)) return
    setDeletingId(project.id)
    try {
      await projectsService.delete(project.id)
      toast.success('Projeto excluído')
      refetch()
    } catch {
      toast.error('Erro ao excluir')
    } finally {
      setDeletingId(null)
    }
  }

  const handleTogglePublish = async (project) => {
    try {
      await projectsService.togglePublish(project.id, project.status)
      toast.success(project.status === 'published' ? 'Despublicado' : 'Publicado')
      refetch()
    } catch {
      toast.error('Erro ao atualizar status')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projetos</h1>
          <p className="text-white/40 text-sm mt-0.5">{projects.length} projeto{projects.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/admin/projetos/novo">
          <Button icon={Plus} size="sm">Novo Projeto</Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar..."
          className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/50"
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden border border-white/6">
              <Skeleton className="aspect-video w-full" />
              <div className="p-3"><Skeleton className="h-4 w-3/4" /></div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-white/30">
          <p className="text-4xl mb-3">📁</p>
          <p className="text-sm">{search ? 'Nenhum projeto encontrado' : 'Nenhum projeto ainda'}</p>
          {!search && (
            <Link to="/admin/projetos/novo" className="mt-3 inline-block text-xs text-indigo-400 hover:text-indigo-300">
              Criar primeiro projeto
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="group relative rounded-2xl overflow-hidden border border-white/6 hover:border-white/15 transition-all duration-200"
            >
              {/* Imagem */}
              <div className="aspect-video bg-white/3 overflow-hidden">
                {project.cover_url ? (
                  <img
                    src={project.cover_url}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl opacity-20">🎨</div>
                )}
              </div>

              {/* Nome */}
              <div className="px-3 py-2.5">
                <p className="text-sm font-medium text-white/80 truncate">{project.title}</p>
                <span className={`text-[10px] mt-0.5 inline-block ${
                  project.status === 'published' ? 'text-emerald-400' : 'text-white/25'
                }`}>
                  {project.status === 'published' ? '● Publicado' : '○ Rascunho'}
                </span>
              </div>

              {/* Ações — aparecem no hover */}
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleTogglePublish(project)}
                  title={project.status === 'published' ? 'Despublicar' : 'Publicar'}
                  className="p-1.5 rounded-lg bg-black/70 backdrop-blur-sm text-white/60 hover:text-white transition-colors"
                >
                  {project.status === 'published'
                    ? <EyeOff className="w-3.5 h-3.5" />
                    : <Eye className="w-3.5 h-3.5" />
                  }
                </button>
                <Link
                  to={`/admin/projetos/${project.id}`}
                  className="p-1.5 rounded-lg bg-black/70 backdrop-blur-sm text-white/60 hover:text-indigo-400 transition-colors"
                  title="Editar"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={() => handleDelete(project)}
                  disabled={deletingId === project.id}
                  className="p-1.5 rounded-lg bg-black/70 backdrop-blur-sm text-white/60 hover:text-red-400 transition-colors"
                  title="Excluir"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
