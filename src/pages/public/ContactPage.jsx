import { motion } from 'framer-motion'
import { Globe, Mail, MessageCircle, ExternalLink, Link2 } from 'lucide-react'
import { useProfile } from '../../hooks/useProfile'
import { ContactForm } from '../../components/public/ContactForm'

export default function ContactPage() {
  const { profile, loading } = useProfile()

  const socials = [
    { icon: Globe, label: 'Instagram', url: profile?.instagram, color: 'from-pink-500 to-purple-600' },
    { icon: Link2, label: 'LinkedIn', url: profile?.linkedin, color: 'from-blue-500 to-blue-700' },
    { icon: Globe, label: 'Behance', url: profile?.behance, color: 'from-blue-400 to-blue-600' },
    { icon: Globe, label: 'Dribbble', url: profile?.dribbble, color: 'from-pink-400 to-pink-600' },
    { icon: Globe, label: 'GitHub', url: profile?.github, color: 'from-gray-500 to-gray-700' },
  ].filter(s => s.url)

  const whatsappUrl = profile?.whatsapp
    ? `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`
    : null

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <p className="text-indigo-400 text-sm font-medium mb-2">Vamos conversar</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Entre em Contato</h1>
          <p className="text-white/40 max-w-xl mx-auto">
            Tem um projeto em mente ou quer bater um papo? Estou disponível para novos desafios.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-3"
          >
            <ContactForm />
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 space-y-4"
          >
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="glass-card rounded-2xl p-4 flex items-center gap-3 hover:border-white/15 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs text-white/30 mb-0.5">Email</p>
                  <p className="text-sm text-white/70 group-hover:text-white transition-colors">{profile.email}</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/20 ml-auto" />
              </a>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 flex items-center gap-3 hover:border-white/15 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-white/30 mb-0.5">WhatsApp</p>
                  <p className="text-sm text-white/70 group-hover:text-white transition-colors">{profile.whatsapp}</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/20 ml-auto" />
              </a>
            )}

            {socials.length > 0 && (
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-white/30 uppercase tracking-wider mb-4">Redes Sociais</p>
                <div className="space-y-2">
                  {socials.map(({ icon: Icon, label, url, color }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-all group"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors">{label}</span>
                      <ExternalLink className="w-3 h-3 text-white/20 ml-auto" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
