import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react'
import { storageService } from '../../services/storageService'
import { cn } from '../../utils/cn'

export function ImageUploader({ bucket = 'projects', folder = 'uploads', onUpload, multiple = false, value, label }) {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [preview, setPreview] = useState(value || null)

  const onDrop = useCallback(async (acceptedFiles) => {
    if (!acceptedFiles.length) return
    setUploading(true)
    setProgress(0)

    try {
      if (multiple) {
        const urls = await storageService.uploadMultiple(bucket, acceptedFiles, folder, setProgress)
        onUpload?.(urls)
      } else {
        const file = acceptedFiles[0]
        const previewUrl = URL.createObjectURL(file)
        setPreview(previewUrl)
        const url = await storageService.upload(bucket, file, `${folder}/${Date.now()}-${file.name}`)
        setPreview(url)
        onUpload?.(url)
      }
    } catch (err) {
      alert(err.message)
      setPreview(value || null)
    } finally {
      setUploading(false)
      setProgress(0)
    }
  }, [bucket, folder, multiple, onUpload, value])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'image/svg+xml': ['.svg'],
    },
    multiple,
    maxSize: 10 * 1024 * 1024,
    disabled: uploading,
  })

  const removeImage = () => {
    setPreview(null)
    onUpload?.(null)
  }

  return (
    <div className="space-y-2">
      {label && <p className="text-sm font-medium text-white/70">{label}</p>}

      {preview && !multiple ? (
        <div className="relative group rounded-xl overflow-hidden border border-white/10">
          <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
          <button
            onClick={removeImage}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white/70 hover:text-white hover:bg-black/80 opacity-0 group-hover:opacity-100 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={cn(
            'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200',
            isDragActive
              ? 'border-indigo-500/60 bg-indigo-500/5'
              : 'border-white/10 hover:border-white/20 hover:bg-white/3',
            uploading && 'opacity-60 cursor-not-allowed'
          )}
        >
          <input {...getInputProps()} />
          {uploading ? (
            <div className="space-y-3">
              <Loader2 className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
              <div className="max-w-xs mx-auto">
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-white/30 mt-1">{progress}% enviado</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center mx-auto">
                {isDragActive ? <Upload className="w-6 h-6 text-indigo-400" /> : <ImageIcon className="w-6 h-6 text-white/30" />}
              </div>
              <p className="text-sm text-white/50">
                {isDragActive ? 'Solte aqui...' : 'Arraste ou clique para enviar'}
              </p>
              <p className="text-xs text-white/25">PNG, JPG, WEBP, SVG • Max 10MB</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
