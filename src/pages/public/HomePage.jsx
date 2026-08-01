import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useProfile } from '../../hooks/useProfile'
import { useProjects } from '../../hooks/useProjects'
import { HeroSection } from '../../components/public/HeroSection'
import { ProjectCard } from '../../components/public/ProjectCard'
import { ProjectCardSkeleton } from '../../components/ui/Skeleton'
import { Badge } from '../../components/ui/Badge'

export default function HomePage() {
  const { profile, skills, loading: profileLoading } = useProfile()
  const { projects, loading: projectsLoading } = useProjects({ status: 'published', featured: true })
  const featuredProjects = projects.slice(0, 6)

  return (
    <main>
      {/* Hero */}
      <HeroSection profile={profileLoading ? null : profile} />

      {/* Featured Projects */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-indigo-400 text-sm font-medium mb-2">Portfólio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Projetos em Destaque</h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Uma seleção dos meus trabalhos mais recentes e impactantes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projectsLoading
            ? Array.from({ length: 6 }).map((_, i) => <ProjectCardSkeleton key={i} />)
            : featuredProjects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)
          }
        </div>

        {!projectsLoading && (
          <div className="text-center mt-10">
            <Link
              to="/projetos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/8 transition-all text-sm font-medium"
            >
              Ver todos os projetos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </section>

      {/* Skills preview */}
      {skills.length > 0 && (
        <section className="py-16 border-t border-white/5">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-indigo-400 text-sm font-medium mb-3">Skills</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {skills.map(skill => (
                  <Badge key={skill.id} color={skill.type === 'hard' ? 'indigo' : 'purple'}>
                    {skill.name}
                  </Badge>
                ))}
              </div>
              <Link
                to="/sobre"
                className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 mt-6 transition-colors"
              >
                Saiba mais sobre mim <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}
    </main>
  )
}
