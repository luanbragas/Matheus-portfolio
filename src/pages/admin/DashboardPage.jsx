import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FolderOpen, Eye, Grid3X3, MessageSquare, TrendingUp, Plus, Clock } from 'lucide-react'
import { supabase } from '../../supabase/client'
import { useAuth } from '../../contexts/AuthContext'
import { Skeleton } from '../../components/ui/Skeleton'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

function StatCard({ icon: Icon, label, value, color, loading }) {
  const colors = {
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/15',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/15',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/15',
  }

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${colors[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      {loading ? (
        <>
          <Skeleton className="h-7 w-16 mb-1" />
          <Skeleton className="h-4 w-24" />
        </>
      ) : (
        <>
          <p className="text-2xl font-bold text-white">{value}</p>
          <p className="text-sm text-white/40 mt-0.5">{label}</p>
        </>
      )}
    </div>
  )
}

export default function DashboardPage() {
  const { profile } = useAuth()
  const [stats, setStats] = useState({})
  const [recentProjects, setRecentProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const [
        { count: totalProjects },
        { count: publishedProjects },
        { count: totalCategories },
        { count: unreadMessages },
        { data: recent },
      ] = await Promise.all([
        supabase.from('projects').select('*', { count: 'exact', head: true }),
        supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'published'),
        supabase.from('categories').select('*', { count: 'exact', head: true }),
        supabase.from('messages').select('*', { count: 'exact', head: true }).eq('read', false),
        supabase.from('projects').select('id, title, status, created_at, cover_url')
          .order('created_at', { ascending: false }).limit(5),
      ])

      setStats({
        totalProjects: totalProjects || 0,
        publishedProjects: publishedProjects || 0,
        totalCategories: totalCategories || 0,
        unreadMessages: unreadMessages || 0,
      })
      setRecentProjects(recent || [])
      setLoading(false)
    }
    load()
  }, [])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          {greeting}, {profile?.name?.split(' ')[0] || 'Admin'} 👋
        </h1>
        <p className="text-white/40 text-sm mt-1">Aqui está uma visão geral do seu portfólio</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FolderOpen} label="Total de Projetos" value={stats.totalProjects} color="indigo" loading={loading} />
        <StatCard icon={Eye} label="Publicados" value={stats.publishedProjects} color="emerald" loading={loading} />
        <StatCard icon={Grid3X3} label="Categorias" value={stats.totalCategories} color="purple" loading={loading} />
        <StatCard icon={MessageSquare} label="Mensagens Novas" value={stats.unreadMessages} color="amber" loading={loading} />
      </div>

      {/* Recent projects */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-white">Projetos Recentes</h2>
          <Link to="/admin/projetos/novo" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Novo Projeto
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
          </div>
        ) : recentProjects.length === 0 ? (
          <div className="text-center py-10 text-white/30">
            <FolderOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Nenhum projeto ainda</p>
            <Link to="/admin/projetos/novo" className="text-xs text-indigo-400 hover:text-indigo-300 mt-2 inline-block">
              Criar primeiro projeto
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {recentProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/admin/projetos/${project.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/4 transition-all group"
                >
                  {project.cover_url ? (
                    <img src={project.cover_url} alt={project.title} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-lg">🎨</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white/80 font-medium truncate group-hover:text-white transition-colors">{project.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Clock className="w-3 h-3 text-white/20" />
                      <p className="text-xs text-white/30">
                        {format(new Date(project.created_at), "d MMM yyyy", { locale: ptBR })}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${
                    project.status === 'published'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-white/5 text-white/30 border-white/8'
                  }`}>
                    {project.status === 'published' ? 'Publicado' : 'Rascunho'}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Novo Projeto', href: '/admin/projetos/novo', icon: Plus },
          { label: 'Ver Mensagens', href: '/admin/mensagens', icon: MessageSquare },
          { label: 'Editar Perfil', href: '/admin/perfil', icon: FolderOpen },
          { label: 'Ver Site', href: '/', icon: Eye },
        ].map(item => (
          <Link
            key={item.href}
            to={item.href}
            target={item.href === '/' ? '_blank' : undefined}
            className="glass-card rounded-xl p-4 flex items-center gap-3 hover:border-white/15 hover:bg-white/5 transition-all group"
          >
            <item.icon className="w-4 h-4 text-white/40 group-hover:text-indigo-400 transition-colors" />
            <span className="text-sm text-white/60 group-hover:text-white transition-colors">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
