import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/projetos/${project.slug}`} className="group block">
        <div className="rounded-2xl overflow-hidden bg-white/3 border border-white/6 hover:border-white/12 hover:-translate-y-1 transition-all duration-300">
          {/* Imagem */}
          <div className="relative overflow-hidden aspect-video">
            {project.cover_url ? (
              <img
                src={project.cover_url}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500/10 to-purple-500/10 text-4xl opacity-30">
                🎨
              </div>
            )}
          </div>

          {/* Nome */}
          <div className="px-4 py-3">
            <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors truncate">
              {project.title}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
