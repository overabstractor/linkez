import { useState, useRef } from 'react'
import { X, Link2, ExternalLink, Mail, ShoppingBag, Music, Upload, Loader2, ImageIcon } from 'lucide-react'
import {
  SiDiscord, SiTiktok, SiTwitch, SiYoutube, SiInstagram, SiX,
  SiGithub, SiSpotify, SiReddit, SiSnapchat, SiFacebook,
  SiPatreon, SiKofi, SiSteam, SiThreads, SiPinterest, SiWhatsapp, SiTelegram,
  SiKick, SiPaypal,
} from '@icons-pack/react-simple-icons'
import { Button } from '@/components/common/Button'
import { useAuth } from '@/contexts/AuthContext'
import { uploadImage } from '@/utils/upload'

interface Link {
  id: string; title: string; url: string; icon?: string
  description?: string
  order: number; isActive: boolean; clicks: number
}

interface LinkFormProps {
  link?: Link | null
  onSubmit: (data: Partial<Link>) => Promise<void>
  onClose: () => void
}

const PLATFORMS = [
  { id: 'auto', label: 'Auto-detect', icon: Link2, color: '#a855f7' },
  { id: 'twitch', label: 'Twitch', icon: SiTwitch, color: '#9146FF' },
  { id: 'tiktok', label: 'TikTok', icon: SiTiktok, color: '#ff0050' },
  { id: 'youtube', label: 'YouTube', icon: SiYoutube, color: '#FF0000' },
  { id: 'discord', label: 'Discord', icon: SiDiscord, color: '#5865F2' },
  { id: 'instagram', label: 'Instagram', icon: SiInstagram, color: '#E4405F' },
  { id: 'x', label: 'X / Twitter', icon: SiX, color: '#94a3b8' },
  { id: 'github', label: 'GitHub', icon: SiGithub, color: '#94a3b8' },
  { id: 'spotify', label: 'Spotify', icon: SiSpotify, color: '#1DB954' },
  { id: 'kick', label: 'Kick', icon: SiKick, color: '#53fc18' },
  { id: 'reddit', label: 'Reddit', icon: SiReddit, color: '#FF4500' },
  { id: 'facebook', label: 'Facebook', icon: SiFacebook, color: '#1877F2' },
  { id: 'patreon', label: 'Patreon', icon: SiPatreon, color: '#FF424D' },
  { id: 'kofi', label: 'Ko-fi', icon: SiKofi, color: '#FF5E5B' },
  { id: 'steam', label: 'Steam', icon: SiSteam, color: '#00adee' },
  { id: 'whatsapp', label: 'WhatsApp', icon: SiWhatsapp, color: '#25D366' },
  { id: 'telegram', label: 'Telegram', icon: SiTelegram, color: '#26A5E4' },
  { id: 'threads', label: 'Threads', icon: SiThreads, color: '#94a3b8' },
  { id: 'snapchat', label: 'Snapchat', icon: SiSnapchat, color: '#FFFC00' },
  { id: 'pinterest', label: 'Pinterest', icon: SiPinterest, color: '#BD081C' },
  { id: 'email', label: 'Email', icon: Mail, color: '#a855f7' },
  { id: 'store', label: 'Store', icon: ShoppingBag, color: '#f97316' },
  { id: 'music', label: 'Music', icon: Music, color: '#06b6d4' },
  { id: 'paypal', label: 'PayPal', icon: SiPaypal, color: '#003087' },
  { id: 'website', label: 'Website', icon: ExternalLink, color: '#71717a' },
] as const

const URL_PATTERNS: { pattern: RegExp; id: string }[] = [
  { pattern: /twitch\.tv/i, id: 'twitch' },
  { pattern: /tiktok\.com/i, id: 'tiktok' },
  { pattern: /youtube\.com|youtu\.be/i, id: 'youtube' },
  { pattern: /discord\.(gg|com)/i, id: 'discord' },
  { pattern: /instagram\.com/i, id: 'instagram' },
  { pattern: /(twitter\.com|x\.com)/i, id: 'x' },
  { pattern: /github\.com/i, id: 'github' },
  { pattern: /spotify\.com|open\.spotify/i, id: 'spotify' },
  { pattern: /kick\.com/i, id: 'kick' },
  { pattern: /reddit\.com/i, id: 'reddit' },
  { pattern: /facebook\.com|fb\.com/i, id: 'facebook' },
  { pattern: /patreon\.com/i, id: 'patreon' },
  { pattern: /ko-fi\.com/i, id: 'kofi' },
  { pattern: /store\.steampowered|steamcommunity/i, id: 'steam' },
  { pattern: /wa\.me|whatsapp\.com/i, id: 'whatsapp' },
  { pattern: /t\.me|telegram\.(org|me)/i, id: 'telegram' },
  { pattern: /threads\.net/i, id: 'threads' },
  { pattern: /snapchat\.com/i, id: 'snapchat' },
  { pattern: /pinterest\.com/i, id: 'pinterest' },
  { pattern: /paypal\.me|paypal\.com/i, id: 'paypal' },
  { pattern: /mailto:/i, id: 'email' },
  { pattern: /shop|store|merch/i, id: 'store' },
  { pattern: /soundcloud/i, id: 'music' },
]

function detectPlatform(url: string): string {
  for (const { pattern, id } of URL_PATTERNS) {
    if (pattern.test(url)) return id
  }
  return 'website'
}

function getPlatform(id: string) {
  return PLATFORMS.find(p => p.id === id) || PLATFORMS[PLATFORMS.length - 1]
}

export function LinkForm({ link, onSubmit, onClose }: LinkFormProps) {
  const { user } = useAuth()
  const [title, setTitle] = useState(link?.title || '')
  const [url, setUrl] = useState(link?.url || '')
  const [description, setDescription] = useState(link?.description || '')
  const [selectedIcon, setSelectedIcon] = useState(link?.icon || 'auto')
  const [isActive, setIsActive] = useState(link?.isActive ?? true)
  const [showIconPicker, setShowIconPicker] = useState(false)
  const [loading, setLoading] = useState(false)
  const [uploadingIcon, setUploadingIcon] = useState(false)
  const [error, setError] = useState('')
  const iconInputRef = useRef<HTMLInputElement>(null)

  const isCustomIcon = selectedIcon.startsWith('http')
  const detectedPlatform = isCustomIcon ? 'website' : detectPlatform(url)
  const effectiveIcon = isCustomIcon ? selectedIcon : (selectedIcon === 'auto' ? detectedPlatform : selectedIcon)
  const platform = isCustomIcon ? null : getPlatform(effectiveIcon)
  const PlatformIcon = platform?.icon

  const handleIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !user) return
    setUploadingIcon(true)
    try {
      const url = await uploadImage(file, `users/${user.uid}/link-icons/${Date.now()}`)
      setSelectedIcon(url)
      setShowIconPicker(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploadingIcon(false)
      e.target.value = ''
    }
  }

  const handleCustomUrl = (val: string) => {
    if (val.startsWith('http')) {
      setSelectedIcon(val)
      setShowIconPicker(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !url.trim()) {
      setError('Title and URL are required')
      return
    }
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`)
    } catch {
      setError('Please enter a valid URL')
      return
    }
    setLoading(true)
    try {
      const data: Record<string, unknown> = {
        title: title.trim(),
        url: url.startsWith('http') ? url : `https://${url}`,
        isActive,
        icon: effectiveIcon,
        description: description.trim() || '',
      }
      await onSubmit(data as Partial<Link>)
      onClose()
    } catch {
      setError('Failed to save link')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="glass w-full max-w-md rounded-2xl p-6 animate-spray-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Link2 size={20} className="text-neon-purple" />
            {link ? 'Edit Link' : 'Add Link'}
          </h2>
          <button onClick={onClose} className="text-text-muted hover:text-text-primary">
            <X size={20} />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20 text-error text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* URL */}
          <div>
            <label className="block text-sm text-text-secondary mb-1.5">URL</label>
            <input type="text" value={url} onChange={e => setUrl(e.target.value)}
              className="w-full px-4 py-3 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary"
              placeholder="https://twitch.tv/yourname" autoFocus />
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm text-text-secondary mb-1.5">Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary"
              placeholder="My Twitch Channel" maxLength={100} />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-text-secondary mb-1.5">
              Description
              <span className="ml-1.5 text-text-muted text-xs font-normal">(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary text-sm resize-none"
              placeholder="Brief description of what this link is about"
              maxLength={120}
              rows={2}
            />
            <p className="text-xs text-text-muted mt-1 text-right">{description.length}/120</p>
          </div>

          {/* Icon */}
          <div>
            <label className="block text-sm text-text-secondary mb-1.5">Icono</label>
            <div className="flex items-center gap-3">
              {/* Preview */}
              <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shrink-0"
                style={{ backgroundColor: isCustomIcon ? '#a855f720' : `${platform?.color}20` }}>
                {isCustomIcon ? (
                  <img src={selectedIcon} className="w-full h-full object-cover" alt="Custom" />
                ) : PlatformIcon ? (
                  <PlatformIcon size={22} style={{ color: platform?.color }} />
                ) : null}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {isCustomIcon ? 'Icono personalizado' : platform?.label}
                </p>
                <p className="text-xs text-text-muted">
                  {isCustomIcon ? 'Imagen subida' : selectedIcon === 'auto' ? 'Auto-detectado de URL' : 'Selección manual'}
                </p>
              </div>
              <button type="button" onClick={() => setShowIconPicker(!showIconPicker)}
                className="px-3 py-1.5 text-xs bg-surface hover:bg-surface-hover border border-border rounded-lg text-text-secondary transition-colors">
                Cambiar
              </button>
            </div>

            {/* Icon picker */}
            {showIconPicker && (
              <div className="mt-3 p-3 bg-surface rounded-xl border border-border max-h-64 overflow-y-auto">
                {/* Platform grid */}
                <div className="grid grid-cols-6 gap-2">
                  <button type="button" onClick={() => { setSelectedIcon('auto'); setShowIconPicker(false) }}
                    className={`w-full aspect-square rounded-lg flex items-center justify-center transition-all ${
                      selectedIcon === 'auto' ? 'bg-neon-purple/20 ring-2 ring-neon-purple' : 'hover:bg-surface-hover'
                    }`} title="Auto-detect">
                    <Link2 size={18} className="text-neon-purple" />
                  </button>

                  {PLATFORMS.filter(p => p.id !== 'auto').map(p => (
                    <button key={p.id} type="button"
                      onClick={() => { setSelectedIcon(p.id); setShowIconPicker(false) }}
                      className={`w-full aspect-square rounded-lg flex items-center justify-center transition-all ${
                        selectedIcon === p.id ? 'bg-neon-purple/20 ring-2 ring-neon-purple' : 'hover:bg-surface-hover'
                      }`} title={p.label}>
                      <p.icon size={18} style={{ color: p.color }} />
                    </button>
                  ))}
                </div>

                {/* Custom upload section */}
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-text-muted mb-2 flex items-center gap-1">
                    <ImageIcon size={11} /> Icono personalizado
                  </p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => iconInputRef.current?.click()}
                      disabled={uploadingIcon}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border hover:border-neon-purple text-xs text-text-secondary hover:text-neon-purple transition-colors disabled:opacity-50">
                      {uploadingIcon ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
                      Subir imagen
                    </button>
                    <input ref={iconInputRef} type="file" accept="image/*" className="hidden" onChange={handleIconUpload} />
                    <input
                      type="url"
                      placeholder="o pegar URL"
                      className="flex-1 px-3 py-2 bg-surface-hover rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary text-xs"
                      onBlur={e => handleCustomUrl(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleCustomUrl((e.target as HTMLInputElement).value) } }}
                    />
                  </div>
                  {isCustomIcon && (
                    <button type="button" onClick={() => setSelectedIcon('auto')}
                      className="mt-2 text-xs text-text-muted hover:text-error transition-colors">
                      × Eliminar icono personalizado
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Active toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm text-text-secondary">Active</label>
            <button type="button" onClick={() => setIsActive(!isActive)}
              className={`w-11 h-6 rounded-full transition-colors relative ${isActive ? 'bg-neon-lime' : 'bg-border'}`}>
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${isActive ? 'left-5.5' : 'left-0.5'}`} />
            </button>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="secondary" onClick={onClose} className="flex-1" type="button">Cancel</Button>
            <Button variant="primary" loading={loading} className="flex-1" type="submit">
              {link ? 'Save Changes' : 'Add Link'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
