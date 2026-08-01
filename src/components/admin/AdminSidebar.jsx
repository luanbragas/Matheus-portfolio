import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, FolderOpen, User, Settings, LogOut,
  Zap, MessageSquare, ChevronRight
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { cn } from '../../utils/cn'

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Projetos', href: '/admin/projetos', icon: FolderOpen },
  { label: 'Mensagens', href: '/admin/mensagens', icon: MessageSquare },
  { label: 'Perfil', href: '/admin/perfil', icon: User },
  { label: 'Configurações', href: '/admin/configuracoes', icon: Settings },
]

export function AdminSidebar({ onClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { signOut, profile } = useAuth()

  const isActive = (item) => {
    if (item.exact) return location.pathname === item.href
    return location.pathname.startsWith(item.href)
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/admin/login')
  }

  return (
    <aside className="w-60 h-full flex flex-col bg-black/60 backdrop-blur-xl border-r border-white/5">
      {/* Logo */}
      <div className="p-5 border-b border-white/5">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Admin</p>
            <p className="text-xs text-white/30">Painel de controle</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {navItems.map(item => {
          const active = isActive(item)
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 group',
                active
                  ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
            >
              <item.icon className={cn('w-4 h-4 flex-shrink-0', active ? 'text-indigo-400' : 'text-white/30 group-hover:text-white/50')} />
              {item.label}
              {active && <ChevronRight className="w-3 h-3 ml-auto text-indigo-400/50" />}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/3 mb-1">
          <div className="w-7 h-7 rounded-full bg-indigo-500/30 flex items-center justify-center text-xs font-medium text-indigo-300">
            {profile?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white/80 truncate">{profile?.name || 'Admin'}</p>
            <p className="text-xs text-white/30 truncate">{profile?.role || 'Designer'}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/30 hover:text-red-400 hover:bg-red-500/5 w-full transition-all"
        >
          <LogOut className="w-4 h-4" />
          Sair
        </button>
      </div>
    </aside>
  )
}
