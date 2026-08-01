import { motion } from 'framer-motion'
import { MapPin, Download } from 'lucide-react'
import { useProfile } from '../../hooks/useProfile'
import { Badge } from '../../components/ui/Badge'
import { Skeleton } from '../../components/ui/Skeleton'

export default function AboutPage() {
  const { profile, skills, loading } = useProfile()
  const hardSkills = skills.filter(s => s.type === 'hard')
  const softSkills = skills.filter(s => s.type === 'soft')

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-medium mb-2">Conheça-me</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Sobre mim</h1>
          <p className="text-white/40 max-w-xl mx-auto">
            Designer apaixonado por criar experiências que fazem a diferença.
          </p>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <Skeleton className="w-48 h-48 rounded-2xl" />
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="space-y-4">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-8 w-24 rounded-full inline-block mr-2" />)}
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-5 gap-12">
            {/* Left column - Photo + Info */}
            <div className="md:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                {profile?.avatar_url ? (
                  <div className="relative">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-xl" />
                    <img
                      src={profile.avatar_url}
                      alt={profile.name}
                      className="relative w-full max-w-xs rounded-2xl object-cover border border-white/8"
                    />
                  </div>
                ) : (
                  <div className="w-full max-w-xs h-64 rounded-2xl bg-white/3 border border-white/8 flex items-center justify-center text-6xl">
                    👤
                  </div>
                )}
              </motion.div>

              <div className="glass-card rounded-2xl p-5 space-y-3">
                <h2 className="text-lg font-semibold text-white">{profile?.name}</h2>
                <p className="text-indigo-400 text-sm">{profile?.role}</p>
                {profile?.city && (
                  <div className="flex items-center gap-1.5 text-sm text-white/40">
                    <MapPin className="w-3.5 h-3.5" />
                    {profile.city}
                  </div>
                )}
                {profile?.resume_url && (
                  <a
                    href={profile.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500/15 text-indigo-400 text-sm border border-indigo-500/20 hover:bg-indigo-500/25 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" /> Baixar Currículo
                  </a>
                )}
              </div>
            </div>

            {/* Right column */}
            <div className="md:col-span-3 space-y-8">
              {/* Bio */}
              {profile?.description && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3">História</h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-white/70 leading-relaxed whitespace-pre-line">{profile.description}</p>
                  </div>
                </motion.div>
              )}

              {/* Specialties */}
              {profile?.specialties?.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3">Especialidades</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.specialties.map(s => (
                      <Badge key={s} color="indigo">{s}</Badge>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Hard Skills */}
              {hardSkills.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3">Hard Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {hardSkills.map(skill => (
                      <Badge key={skill.id} color="blue">{skill.name}</Badge>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Soft Skills */}
              {softSkills.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3">Soft Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {softSkills.map(skill => (
                      <Badge key={skill.id} color="purple">{skill.name}</Badge>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
