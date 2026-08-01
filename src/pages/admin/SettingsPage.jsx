import { useState, useEffect } from 'react'
import { Save, Sun, Moon } from 'lucide-react'
import { settingsService } from '../../services/settingsService'
import { useTheme } from '../../contexts/ThemeContext'
import { Input, Textarea } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [settings, setSettings] = useState({
    site_title: '',
    site_description: '',
    primary_color: '#6366f1',
    google_analytics: '',
    og_image: '',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    settingsService.getAll().then(data => {
      setSettings(prev => ({ ...prev, ...data }))
      setLoading(false)
    })
  }, [])

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = async () => {
    try {
      await settingsService.setMany(settings)
      toast.success('Configurações salvas!')
    } catch {
      toast.error('Erro ao salvar configurações')
    }
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Configurações</h1>
        <p className="text-white/40 text-sm mt-0.5">Personalize o seu portfólio</p>
      </div>

      {/* Theme */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">Tema</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setTheme('dark')}
            className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border text-sm transition-all ${
              theme === 'dark'
                ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
                : 'bg-white/3 border-white/8 text-white/40 hover:border-white/15'
            }`}
          >
            <Moon className="w-4 h-4" /> Escuro
          </button>
          <button
            onClick={() => setTheme('light')}
            className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border text-sm transition-all ${
              theme === 'light'
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                : 'bg-white/3 border-white/8 text-white/40 hover:border-white/15'
            }`}
          >
            <Sun className="w-4 h-4" /> Claro
          </button>
        </div>
      </div>

      {/* SEO */}
      {!loading && (
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider">SEO</h2>
          <Input
            label="Título do Site"
            value={settings.site_title}
            onChange={e => handleChange('site_title', e.target.value)}
          />
          <Textarea
            label="Descrição"
            value={settings.site_description}
            onChange={e => handleChange('site_description', e.target.value)}
            rows={3}
          />
          <Input
            label="Google Analytics ID"
            placeholder="G-XXXXXXXXXX"
            value={settings.google_analytics}
            onChange={e => handleChange('google_analytics', e.target.value)}
          />
          <Input
            label="Open Graph Image URL"
            placeholder="https://..."
            value={settings.og_image}
            onChange={e => handleChange('og_image', e.target.value)}
          />
        </div>
      )}

      {/* Color */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">Cor Principal</h2>
        <div className="flex items-center gap-4">
          <input
            type="color"
            value={settings.primary_color}
            onChange={e => handleChange('primary_color', e.target.value)}
            className="w-14 h-10 rounded-xl cursor-pointer bg-transparent border-0"
          />
          <div>
            <p className="text-sm text-white/60">Cor de destaque</p>
            <p className="text-xs text-white/30">{settings.primary_color}</p>
          </div>
        </div>
      </div>

      <Button icon={Save} onClick={handleSave} className="w-full">
        Salvar Configurações
      </Button>
    </div>
  )
}
