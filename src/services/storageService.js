import { supabase } from '../supabase/client'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

export const storageService = {
  async upload(bucket, file, path, onProgress) {
    if (file.size > MAX_FILE_SIZE) {
      throw new Error('Arquivo muito grande. Tamanho máximo: 10MB')
    }

    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml']
    if (!allowed.includes(file.type)) {
      throw new Error('Formato inválido. Use JPG, PNG, WEBP ou SVG')
    }

    const ext = file.name.split('.').pop()
    const fileName = path || `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (error) throw error

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(data.path)

    return publicUrl
  },

  async uploadMultiple(bucket, files, folder, onProgress) {
    const results = []
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const path = `${folder}/${Date.now()}-${i}-${Math.random().toString(36).slice(2)}.${file.name.split('.').pop()}`
      const url = await this.upload(bucket, file, path)
      results.push(url)
      onProgress?.(Math.round(((i + 1) / files.length) * 100))
    }
    return results
  },

  async delete(bucket, path) {
    const { error } = await supabase.storage.from(bucket).remove([path])
    if (error) throw error
  },

  getPublicUrl(bucket, path) {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    return data.publicUrl
  },

  extractPath(url) {
    if (!url) return null
    const parts = url.split('/storage/v1/object/public/')
    if (parts.length < 2) return null
    const [bucket, ...rest] = parts[1].split('/')
    return { bucket, path: rest.join('/') }
  },
}
