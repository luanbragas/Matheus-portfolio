import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Zap, Mail, AlertCircle } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const { signIn, resetPassword } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [resetMode, setResetMode] = useState(false)
  const [resetSent, setResetSent] = useState(false)

  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    setError('')
    try {
      if (resetMode) {
        await resetPassword(data.email)
        setResetSent(true)
      } else {
        await signIn(data.email, data.password)
        navigate('/admin')
      }
    } catch (err) {
      const msgs = {
        'Invalid login credentials': 'Email ou senha incorretos',
        'Email not confirmed': 'Confirme seu email antes de entrar',
      }
      setError(msgs[err.message] || 'Erro ao fazer login. Tente novamente.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      {/* BG glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/8 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/30">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-semibold text-white">
            {resetMode ? 'Recuperar Senha' : 'Área Administrativa'}
          </h1>
          <p className="text-sm text-white/40 mt-1">
            {resetMode ? 'Informe seu email para receber o link' : 'Acesso restrito ao administrador'}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-6">
          {resetSent ? (
            <div className="text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center mx-auto">
                <Mail className="w-6 h-6 text-emerald-400" />
              </div>
              <p className="text-white/70 text-sm">
                Link de recuperação enviado para seu email!
              </p>
              <Button variant="ghost" onClick={() => { setResetMode(false); setResetSent(false) }}>
                Voltar ao login
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Email"
                type="email"
                placeholder="admin@email.com"
                icon={Mail}
                error={errors.email?.message}
                {...register('email', { required: 'Email é obrigatório' })}
              />

              {!resetMode && (
                <Input
                  label="Senha"
                  type="password"
                  placeholder="••••••••"
                  error={errors.password?.message}
                  {...register('password', {
                    required: 'Senha é obrigatória',
                    minLength: { value: 6, message: 'Mínimo 6 caracteres' }
                  })}
                />
              )}

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <p className="text-xs text-red-400">{error}</p>
                </div>
              )}

              <Button type="submit" loading={isSubmitting} className="w-full">
                {resetMode ? 'Enviar Link' : 'Entrar'}
              </Button>

              <button
                type="button"
                onClick={() => { setResetMode(m => !m); setError('') }}
                className="w-full text-xs text-white/30 hover:text-white/60 transition-colors text-center"
              >
                {resetMode ? '← Voltar ao login' : 'Esqueci minha senha'}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-white/20 mt-6">
          <Link to="/" className="hover:text-white/40 transition-colors">← Voltar ao site</Link>
        </p>
      </motion.div>
    </div>
  )
}
