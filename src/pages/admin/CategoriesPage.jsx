import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react'
import { categoriesService } from '../../services/categoriesService'
import { slugify } from '../../utils/slugify'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import toast from 'react-hot-toast'

export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState({ name: '', slug: '', color: '#6366f1' })

  const load = async () => {
    setLoading(true)
    const data = await categoriesService.getAll()
    setCategories(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleNameChange = (name) => {
    setForm(prev => ({ ...prev, name, slug: slugify(name) }))
  }

  const handleCreate = async () => {
    if (!form.name.trim()) return
    try {
      await categoriesService.create(form)
      toast.success('Categoria criada!')
      setCreating(false)
      setForm({ name: '', slug: '', color: '#6366f1' })
      load()
    } catch { toast.error('Erro ao criar categoria') }
  }

  const handleUpdate = async () => {
    try {
      await categoriesService.update(editing.id, form)
      toast.success('Categoria atualizada!')
      setEditing(null)
      load()
    } catch { toast.error('Erro ao atualizar') }
  }

  const handleDelete = async (id, name) => {
    if (!confirm(`Excluir "${name}"? Os projetos nesta categoria ficarão sem categoria.`)) return
    await categoriesService.delete(id)
    toast.success('Categoria excluída')
    load()
  }

  const startEdit = (cat) => {
    setEditing(cat)
    setForm({ name: cat.name, slug: cat.slug, color: cat.color })
    setCreating(false)
  }

  const startCreate = () => {
    setCreating(true)
    setEditing(null)
    setForm({ name: '', slug: '', color: '#6366f1' })
  }

  const cancel = () => { setEditing(null); setCreating(false) }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Categorias</h1>
          <p className="text-white/40 text-sm mt-0.5">{categories.length} categorias</p>
        </div>
        <Button icon={Plus} size="sm" onClick={startCreate}>Nova Categoria</Button>
      </div>

      {/* Create form */}
      {creating && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-5 border border-indigo-500/20"
        >
          <h2 className="text-sm font-medium text-white/70 mb-4">Nova Categoria</h2>
          <div className="grid grid-cols-3 gap-3">
            <Input
              placeholder="Nome"
              value={form.name}
              onChange={e => handleNameChange(e.target.value)}
            />
            <Input
              placeholder="slug"
              value={form.slug}
              onChange={e => setForm(prev => ({ ...prev, slug: e.target.value }))}
            />
            <div className="flex items-center gap-2">
              <label className="text-xs text-white/50">Cor</label>
              <input
                type="color"
                value={form.color}
                onChange={e => setForm(prev => ({ ...prev, color: e.target.value }))}
                className="w-10 h-9 rounded cursor-pointer bg-transparent border-0"
              />
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <Button size="sm" icon={Save} onClick={handleCreate}>Criar</Button>
            <Button size="sm" variant="ghost" icon={X} onClick={cancel}>Cancelar</Button>
          </div>
        </motion.div>
      )}

      {/* List */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-4 text-center text-white/30 py-10">Carregando...</div>
        ) : categories.length === 0 ? (
          <div className="text-center py-16 text-white/30">
            <p className="text-sm">Nenhuma categoria. Crie a primeira!</p>
          </div>
        ) : (
          <div className="divide-y divide-white/3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="px-5 py-4"
              >
                {editing?.id === cat.id ? (
                  <div className="grid grid-cols-3 gap-3 items-center">
                    <Input
                      value={form.name}
                      onChange={e => handleNameChange(e.target.value)}
                    />
                    <Input
                      value={form.slug}
                      onChange={e => setForm(prev => ({ ...prev, slug: e.target.value }))}
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={form.color}
                        onChange={e => setForm(prev => ({ ...prev, color: e.target.value }))}
                        className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                      />
                      <Button size="sm" icon={Save} onClick={handleUpdate}>Salvar</Button>
                      <Button size="sm" variant="ghost" icon={X} onClick={cancel} />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <div>
                        <p className="text-sm font-medium text-white">{cat.name}</p>
                        <p className="text-xs text-white/30">/{cat.slug}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => startEdit(cat)} className="p-1.5 rounded-lg text-white/30 hover:text-indigo-400 hover:bg-indigo-500/5 transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(cat.id, cat.name)} className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
