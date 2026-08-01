import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { Input, Textarea } from '../ui/Input'
import { Button } from '../ui/Button'
import { messagesService } from '../../services/messagesService'

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()

  const onSubmit = async (data) => {
    try {
      await messagesService.send(data)
      setSent(true)
      reset()
    } catch (err) {
      alert('Erro ao enviar mensagem. Tente novamente.')
    }
  }

  if (sent) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-emerald-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">Mensagem enviada!</h3>
        <p className="text-white/50 text-sm mb-4">Obrigado pelo contato. Responderei em breve.</p>
        <Button variant="ghost" onClick={() => setSent(false)}>Enviar outra mensagem</Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card rounded-2xl p-6 space-y-4">
      <Input
        label="Nome"
        placeholder="Seu nome completo"
        error={errors.name?.message}
        {...register('name', { required: 'Nome é obrigatório' })}
      />
      <Input
        label="Email"
        type="email"
        placeholder="seu@email.com"
        error={errors.email?.message}
        {...register('email', {
          required: 'Email é obrigatório',
          pattern: { value: /^[^@]+@[^@]+\.[^@]+$/, message: 'Email inválido' }
        })}
      />
      <Textarea
        label="Mensagem"
        placeholder="Descreva seu projeto ou pergunta..."
        rows={5}
        error={errors.message?.message}
        {...register('message', { required: 'Mensagem é obrigatória', minLength: { value: 10, message: 'Mensagem muito curta' } })}
      />
      <Button type="submit" loading={isSubmitting} icon={Send} className="w-full">
        Enviar Mensagem
      </Button>
    </form>
  )
}
