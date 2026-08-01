import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Sparkles, MapPin } from 'lucide-react'
import { siteConfig } from '../../config/site'

export function HeroSection({ profile }) {
  const name = profile?.name || siteConfig.name
  const role = profile?.role || siteConfig.role
  const bio = profile?.bio || siteConfig.bio
  const city = profile?.city || siteConfig.city
  const avatar = profile?.avatar_url || siteConfig.avatar
  const yearsExp = siteConfig.yearsExp
  const projectsCount = siteConfig.projectsCount

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden hero-grid">
      {/* Glows de fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-600/12 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/6 rounded-full blur-[80px]" />
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-4 py-32 md:py-0 md:min-h-screen flex items-center">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center w-full">

          {/* Coluna esquerda — texto */}
          <div className="order-2 md:order-1">
            {/* Badge cargo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {role}
            </motion.div>

            {/* Nome */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight leading-tight"
            >
              Olá, sou{' '}
              <span className="gradient-text block md:inline">{name}</span>
            </motion.h1>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-white/50 mb-8 leading-relaxed max-w-md"
            >
              {bio}
            </motion.p>

            {/* Localização */}
            {city && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-1.5 text-sm text-white/30 mb-8"
              >
                <MapPin className="w-3.5 h-3.5" />
                {city}
              </motion.div>
            )}

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link
                to="/projetos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 text-sm"
              >
                Ver Projetos <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contato"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/8 hover:border-white/20 transition-all duration-200 text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" /> Entrar em Contato
              </Link>
            </motion.div>

            {/* Status disponível */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex items-center gap-2 mt-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs text-white/30">Disponível para novos projetos</span>
            </motion.div>
          </div>

          {/* Coluna direita — foto em destaque */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Anel externo giratório */}
              <div className="absolute inset-[-16px] rounded-full border border-indigo-500/15 animate-spin" style={{ animationDuration: '20s' }}>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-500/60" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-500/40" />
              </div>

              {/* Segundo anel */}
              <div className="absolute inset-[-8px] rounded-full border border-white/5" />

              {/* Glow atrás da foto */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-pink-500/10 blur-2xl scale-110" />

              {/* Container da foto */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl shadow-indigo-500/20">
                {avatar ? (
                  <img
                    src={avatar}
                    alt={name}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  /* Placeholder — silhueta de pessoa */
                  <div className="w-full h-full bg-gradient-to-br from-indigo-900/60 via-purple-900/40 to-indigo-800/50 flex items-end justify-center">
                    <svg viewBox="0 0 200 220" className="w-4/5 opacity-30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <ellipse cx="100" cy="72" rx="38" ry="42" fill="white"/>
                      <path d="M10 220 C10 160 40 140 100 140 C160 140 190 160 190 220" fill="white"/>
                    </svg>
                    <p className="absolute bottom-6 text-[10px] text-white/20 tracking-wide">Adicione sua foto no admin</p>
                  </div>
                )}

                {/* Overlay sutil no fundo para blend */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20 pointer-events-none" />
              </div>

              {/* Card flutuante — experiência */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute -right-4 md:-right-8 top-8 glass-card rounded-2xl px-4 py-3 shadow-xl border border-white/8"
              >
                <p className="text-2xl font-bold text-white">{yearsExp}</p>
                <p className="text-xs text-white/40 mt-0.5">Anos de exp.</p>
              </motion.div>

              {/* Card flutuante — projetos */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.85, duration: 0.5 }}
                className="absolute -left-4 md:-left-8 bottom-10 glass-card rounded-2xl px-4 py-3 shadow-xl border border-white/8"
              >
                <p className="text-2xl font-bold text-white">{projectsCount}</p>
                <p className="text-xs text-white/40 mt-0.5">Projetos</p>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 text-xs"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-white/20" />
        <span>scroll</span>
      </motion.div>
    </section>
  )
}
