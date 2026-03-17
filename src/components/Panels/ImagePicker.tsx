import { useState, useRef } from 'react'
import { Upload, Link, RefreshCw } from 'lucide-react'
import { useBackgroundStore } from '../../store/useBackgroundStore'
import { getRandomPhoto } from '../../lib/unsplash'

export function ImagePicker() {
  const { image, setImage } = useBackgroundStore()
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImage(ev.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  function handleUrl() {
    if (url.trim()) {
      setImage(url.trim())
      setUrl('')
    }
  }

  async function handleUnsplash() {
    const key = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
    if (!key) return
    setLoading(true)
    try {
      const photo = await getRandomPhoto(key)
      setImage(photo.urls.regular, photo.user.name, photo.user.links.html)
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />

      <button
        onClick={() => fileRef.current?.click()}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 text-sm transition-colors"
      >
        <Upload className="w-4 h-4" />
        Upload Image
      </button>

      <div className="flex gap-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste image URL..."
          className="flex-1 bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-sm text-dark-200"
          onKeyDown={(e) => e.key === 'Enter' && handleUrl()}
        />
        <button
          onClick={handleUrl}
          className="px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 transition-colors"
        >
          <Link className="w-4 h-4" />
        </button>
      </div>

      {import.meta.env.VITE_UNSPLASH_ACCESS_KEY && (
        <button
          onClick={handleUnsplash}
          disabled={loading}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 text-sm transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Random from Unsplash
        </button>
      )}

      {image.url && (
        <div className="space-y-1">
          <div
            className="w-full h-20 rounded-lg bg-cover bg-center border border-dark-600"
            style={{ backgroundImage: `url(${image.url})` }}
          />
          {image.photographer && (
            <p className="text-[10px] text-dark-400">
              Photo by{' '}
              <a
                href={image.photographerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {image.photographer}
              </a>{' '}
              on Unsplash
            </p>
          )}
        </div>
      )}
    </div>
  )
}
