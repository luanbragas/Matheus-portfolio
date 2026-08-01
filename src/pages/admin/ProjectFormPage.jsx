import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowLeft, Save, Loader2 } from 'lucide-react'
import { projectsService } from '../../services/projectsService'
import { slugify } from '../../utils/slugify'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { ImageUploader } from '../../components/admin/ImageUploader'
import toast from 'react-hot-toast'

export default function ProjectFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id && id !== 'novo'

  const [loading, setLoading] = useState(isEdit)
  const [coverUrl, setCoverUrl] = useState('')

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { title: '', slug: '', status: 'published' }
  })

  const title = watch('title')

  useEffect(() => {
    if (!isEdit && title) setValue('slug', slugify(title))
  }, [title, isEdit, setValue])

  useEffect(() => {
    if (isEdit) {
      projectsService.getById(id)
        .then(project => {
          if (!project) return navigate('/admin/projetos')
          setValue('title', project.title)
          setValue('slug', project.slug)
          setValue('status', project.status)
          setCoverUrl(project.cover_url || '')
          setLoading(false)
        })
        .catch(() => navigate('/admin/projetos'))
    }
  }, [id, isEdit])

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, cover_url: coverUrl }
      if (isEdit) {
        await projectsService.update(id, payload)
        toast.success('Projeto atualizado!')
      } else {
        await projectsService.create(payload)
        toast.success('Projeto criado!')
        navigate('/admin/projetos')
      }
    } catch (err) {
      toast.error(err.message || 'Erro ao salvar projeto')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-7 h-7 animate-spin text-indigo-400" />
      </div>
    )
  }

  return (
    <div className="max-w-sm space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/admin/projetos" className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-xl font-bold text-white">
          {isEdit ? 'Editar Projeto' : 'Novo Projeto'}
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Imagem */}
        <ImageUploader
          bucket="projects"
          folder="covers"
          value={coverUrl}
          onUpload={url => setCoverUrl(url || '')}
          label="Imagem"
        />

        {/* Título */}
        <Input
          label="Título"
          placeholder="Nome do projeto"
          error={errors.title?.message}
          {...register('title', { required: 'Título é obrigatório' })}
        />

        {/* Ações */}
        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={isSubmitting} icon={Save} className="flex-1">
            {isEdit ? 'Salvar' : 'Criar'}
          </Button>
          <Link to="/admin/projetos">
            <Button variant="ghost">Cancelar</Button>
          </Link>
        </div>
      </form>
    </div>
  )
}
