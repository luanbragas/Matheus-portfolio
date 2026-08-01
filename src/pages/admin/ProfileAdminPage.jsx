import { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { Save, Plus, X } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { profileService } from '../../services/profileService'
import { Input, Textarea } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { ImageUploader } from '../../components/admin/ImageUploader'
import { usePersistedForm } from '../../hooks/usePersistedForm'
import toast from 'react-hot-toast'

export default function ProfileAdminPage() {
  const { user, profile: authProfile, fetchProfile } = useAuth()
  const [avatarUrl, setAvatarUrl] = useState('')
  const [bannerUrl, setBannerUrl] = useState('')
  const [resumeUrl, setResumeUrl] = useState('')
  const [specialty, setSpecialty] = useState('')
  const [specialties, setSpecialties] = useState([])
  const [skills, setSkills] = useState([])
  const [newSkill, setNewSkill] = useState({ name: '', type: 'hard' })
  const profileLoaded = useRef(false)

  const { register, handleSubmit, setValue, watch, formState: { isSubmitting } } = useForm()

  // Auto-salva no localStorage enquanto digita
  const { clearSaved } = usePersistedForm('admin-profile', watch, setValue)

  useEffect(() => {
    // Só preenche com dados do Supabase na primeira carga, sem sobrescrever o que o usuário digitou
    if (authProfile && !profileLoaded.current) {
      profileLoaded.current = true
      // Só usa dados do Supabase se não houver rascunho salvo no localStorage
      const hasDraft = !!localStorage.getItem('form_admin-profile')
      if (!hasDraft) {
        Object.entries(authProfile).forEach(([k, v]) => {
          if (v !== null) setValue(k, v)
        })
        setAvatarUrl(authProfile.avatar_url || '')
        setBannerUrl(authProfile.banner_url || '')
        setResumeUrl(authProfile.resume_url || '')
        setSpecialties(authProfile.specialties || [])
      }
    }
    profileService.getSkills().catch(() => []).then(s => setSkills(s || []))
  }, [authProfile])

  const onSubmit = async (data) => {
    try {
      await profileService.update(user.id, {
        ...data,
        avatar_url: avatarUrl,
        banner_url: bannerUrl,
        resume_url: resumeUrl,
        specialties,
      })
      await fetchProfile(user.id)
      clearSaved() // limpa o rascunho após salvar
      toast.success('Perfil atualizado!')
    } catch {
      toast.error('Erro ao atualizar perfil')
    }
  }

  const addSpecialty = () => {
    if (specialty.trim() && !specialties.includes(specialty.trim())) {
      setSpecialties(prev => [...prev, specialty.trim()])
      setSpecialty('')
    }
  }

  const addSkill = async () => {
    if (!newSkill.name.trim()) return
    try {
      await profileService.upsertSkills([{ name: newSkill.name.trim(), type: newSkill.type, order_index: skills.length }])
      const updated = await profileService.getSkills()
      setSkills(updated)
      setNewSkill({ name: '', type: 'hard' })
      toast.success('Skill adicionada')
    } catch { toast.error('Erro ao adicionar skill') }
  }

  const removeSkill = async (id) => {
    await profileService.deleteSkill(id)
    setSkills(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Perfil</h1>
        <p className="text-white/40 text-sm mt-0.5">Edite suas informações pessoais e profissionais</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Avatar */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">Foto de Perfil</h2>
          <ImageUploader bucket="avatars" folder="profile" value={avatarUrl} onUpload={url => setAvatarUrl(url || '')} />
        </div>

        {/* Banner */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">Banner</h2>
          <ImageUploader bucket="banners" folder="banners" value={bannerUrl} onUpload={url => setBannerUrl(url || '')} />
        </div>

        {/* Personal info */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider">Informações Pessoais</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Nome" {...register('name')} />
            <Input label="Cargo" {...register('role')} />
          </div>
          <Input label="Cidade" {...register('city')} />
          <Textarea label="Biografia Curta" rows={2} {...register('bio')} />
          <Textarea label="Descrição Completa" rows={5} {...register('description')} />
        </div>

        {/* Contact */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider">Contato & Redes Sociais</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Email" type="email" {...register('email')} />
            <Input label="WhatsApp" placeholder="+55 11 99999-9999" {...register('whatsapp')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Instagram" placeholder="https://instagram.com/..." {...register('instagram')} />
            <Input label="LinkedIn" placeholder="https://linkedin.com/in/..." {...register('linkedin')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Behance" placeholder="https://behance.net/..." {...register('behance')} />
            <Input label="Dribbble" placeholder="https://dribbble.com/..." {...register('dribbble')} />
          </div>
          <Input label="GitHub" placeholder="https://github.com/..." {...register('github')} />
        </div>

        {/* Specialties */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">Especialidades</h2>
          <div className="flex gap-2 mb-3">
            <input
              value={specialty}
              onChange={e => setSpecialty(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSpecialty())}
              placeholder="Ex: UI Design, Branding..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/50"
            />
            <Button type="button" variant="secondary" icon={Plus} onClick={addSpecialty}>Add</Button>
          </div>
          {specialties.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {specialties.map(s => (
                <span key={s} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs">
                  {s}
                  <button type="button" onClick={() => setSpecialties(prev => prev.filter(x => x !== s))}>
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <Button type="submit" loading={isSubmitting} icon={Save} className="w-full">
          Salvar Perfil
        </Button>
      </form>

      {/* Skills section (separate from form) */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">Skills</h2>
        <div className="flex gap-2 mb-4">
          <input
            value={newSkill.name}
            onChange={e => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            placeholder="Nome da skill"
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/50"
          />
          <select
            value={newSkill.type}
            onChange={e => setNewSkill(prev => ({ ...prev, type: e.target.value }))}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none appearance-none cursor-pointer"
          >
            <option value="hard">Hard</option>
            <option value="soft">Soft</option>
          </select>
          <Button type="button" variant="secondary" icon={Plus} onClick={addSkill}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span key={skill.id} className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border ${
              skill.type === 'hard'
                ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
            }`}>
              {skill.name}
              <span className="text-white/20 text-[10px]">{skill.type}</span>
              <button type="button" onClick={() => removeSkill(skill.id)} className="hover:text-red-400 ml-1">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
