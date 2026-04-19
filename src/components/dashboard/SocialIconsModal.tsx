import { useState, useEffect } from 'react'
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove, SortableContext, sortableKeyboardCoordinates,
  useSortable, verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { X, GripVertical, Pencil, Trash2, Plus, Zap, Check, Globe, Mail, Save } from 'lucide-react'
import {
  SiTwitch, SiYoutube, SiTiktok, SiKick, SiInstagram, SiX, SiDiscord,
  SiGithub, SiSpotify, SiReddit, SiFacebook, SiPatreon, SiSnapchat, SiThreads,
  SiWhatsapp, SiTelegram, SiPaypal,
} from '@icons-pack/react-simple-icons'
import { collection, query, orderBy, getDocs, doc, setDoc } from 'firebase/firestore'
import { db } from '@/config/firebase'
import { Button } from '@/components/common/Button'

export interface SocialLink {
  id: string
  platform: string
  url: string
  isActive: boolean
}

interface SocialIconsModalProps {
  uid: string
  initialLinks: SocialLink[]
  initialPosition: 'top' | 'bottom'
  onClose: () => void
  onSaved: (links: SocialLink[], position: 'top' | 'bottom') => void
}

export const SOCIAL_PLATFORMS: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  twitch:    { label: 'Twitch',      icon: SiTwitch,    color: '#9146FF' },
  youtube:   { label: 'YouTube',     icon: SiYoutube,   color: '#FF0000' },
  tiktok:    { label: 'TikTok',      icon: SiTiktok,    color: '#ff0050' },
  kick:      { label: 'Kick',        icon: SiKick,      color: '#53fc18' },
  instagram: { label: 'Instagram',   icon: SiInstagram, color: '#E4405F' },
  x:         { label: 'X / Twitter', icon: SiX,         color: '#ffffff' },
  discord:   { label: 'Discord',     icon: SiDiscord,   color: '#5865F2' },
  github:    { label: 'GitHub',      icon: SiGithub,    color: '#ffffff' },
  spotify:   { label: 'Spotify',     icon: SiSpotify,   color: '#1DB954' },
  reddit:    { label: 'Reddit',      icon: SiReddit,    color: '#FF4500' },
  facebook:  { label: 'Facebook',    icon: SiFacebook,  color: '#1877F2' },
  patreon:   { label: 'Patreon',     icon: SiPatreon,   color: '#FF424D' },
  snapchat:  { label: 'Snapchat',    icon: SiSnapchat,  color: '#FFFC00' },
  threads:   { label: 'Threads',     icon: SiThreads,   color: '#ffffff' },
  whatsapp:  { label: 'WhatsApp',    icon: SiWhatsapp,  color: '#25D366' },
  telegram:  { label: 'Telegram',    icon: SiTelegram,  color: '#26A5E4' },
  paypal:    { label: 'PayPal',       icon: SiPaypal,    color: '#003087' },
  email:     { label: 'Email',        icon: Mail,        color: '#a855f7' },
  website:   { label: 'Website',      icon: Globe,       color: '#71717a' },
}

// Platforms detected from user's link icons
const DETECTABLE_PLATFORMS = new Set(['twitch', 'youtube', 'tiktok', 'kick', 'instagram', 'x', 'discord', 'github', 'spotify', 'reddit', 'facebook', 'patreon'])

function PlatformIcon({ platform, size = 18 }: { platform: string; size?: number }) {
  const p = SOCIAL_PLATFORMS[platform]
  if (!p) return <Globe size={size} />
  const Icon = p.icon
  return <Icon size={size} style={{ color: p.color }} />
}

function SortableRow({
  item, editingId, editUrl, onToggle, onStartEdit, onEditUrl, onConfirmEdit, onDelete,
}: {
  item: SocialLink
  editingId: string | null
  editUrl: string
  onToggle: (id: string) => void
  onStartEdit: (id: string, url: string) => void
  onEditUrl: (val: string) => void
  onConfirmEdit: () => void
  onDelete: (id: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })
  const style = { transform: CSS.Transform.toString(transform), transition }
  const p = SOCIAL_PLATFORMS[item.platform]
  const isEditing = editingId === item.id

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 py-3 px-1 border-b border-border last:border-0 group ${isDragging ? 'opacity-50' : ''}`}
    >
      <button {...attributes} {...listeners} className="text-text-muted cursor-grab active:cursor-grabbing shrink-0">
        <GripVertical size={16} />
      </button>

      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${p?.color ?? '#a855f7'}20` }}>
        <PlatformIcon platform={item.platform} size={16} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{p?.label ?? item.platform}</p>
        {isEditing ? (
          <input
            autoFocus
            type="url"
            value={editUrl}
            onChange={e => onEditUrl(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') onConfirmEdit(); if (e.key === 'Escape') onStartEdit('', '') }}
            className="w-full text-xs px-2 py-1 mt-0.5 bg-surface rounded border border-neon-purple focus:outline-none text-text-primary"
            placeholder="https://..."
          />
        ) : (
          <p className="text-xs text-text-muted truncate">{item.url || 'Sin URL'}</p>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {isEditing ? (
          <button onClick={onConfirmEdit} className="p-1.5 rounded-lg bg-neon-purple/20 text-neon-purple hover:bg-neon-purple/30">
            <Check size={13} />
          </button>
        ) : (
          <button onClick={() => onStartEdit(item.id, item.url)}
            className="p-1.5 rounded-lg text-text-muted hover:text-neon-cyan hover:bg-surface-hover opacity-0 group-hover:opacity-100 transition-opacity">
            <Pencil size={13} />
          </button>
        )}

        <button
          onClick={() => onToggle(item.id)}
          className={`w-9 h-5 rounded-full transition-colors relative shrink-0 ${item.isActive ? 'bg-neon-lime' : 'bg-border'}`}
        >
          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${item.isActive ? 'left-4.5' : 'left-0.5'}`} />
        </button>

        <button onClick={() => onDelete(item.id)}
          className="p-1.5 rounded-lg text-text-muted hover:text-error hover:bg-surface-hover opacity-0 group-hover:opacity-100 transition-opacity">
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}

export function SocialIconsModal({ uid, initialLinks, initialPosition, onClose, onSaved }: SocialIconsModalProps) {
  const [items, setItems] = useState<SocialLink[]>(initialLinks)
  const [position, setPosition] = useState<'top' | 'bottom'>(initialPosition)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editUrl, setEditUrl] = useState('')
  const [showAddPicker, setShowAddPicker] = useState(false)
  const [addPlatform, setAddPlatform] = useState('')
  const [addUrl, setAddUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [detecting, setDetecting] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = items.findIndex(i => i.id === active.id)
    const newIndex = items.findIndex(i => i.id === over.id)
    setItems(arrayMove(items, oldIndex, newIndex))
  }

  const handleToggle = (id: string) =>
    setItems(prev => prev.map(i => i.id === id ? { ...i, isActive: !i.isActive } : i))

  const handleStartEdit = (id: string, url: string) => {
    setEditingId(id || null)
    setEditUrl(url)
  }

  const handleConfirmEdit = () => {
    if (!editingId) return
    setItems(prev => prev.map(i => i.id === editingId ? { ...i, url: editUrl } : i))
    setEditingId(null)
  }

  const handleDelete = (id: string) =>
    setItems(prev => prev.filter(i => i.id !== id))

  const handleAddConfirm = () => {
    if (!addPlatform || !addUrl.trim()) return
    setItems(prev => [...prev, {
      id: `${addPlatform}-${Date.now()}`,
      platform: addPlatform,
      url: addUrl.trim(),
      isActive: true,
    }])
    setAddPlatform(''); setAddUrl(''); setShowAddPicker(false)
  }

  const handleAutoDetect = async () => {
    setDetecting(true)
    try {
      const snap = await getDocs(query(collection(db, 'users', uid, 'links'), orderBy('order', 'asc')))
      const userLinks = snap.docs.map(d => d.data() as { icon?: string; url?: string })

      const existingPlatforms = new Set(items.map(i => i.platform))
      const toAdd: SocialLink[] = []

      for (const link of userLinks) {
        if (!link.icon || !DETECTABLE_PLATFORMS.has(link.icon) || existingPlatforms.has(link.icon)) continue
        toAdd.push({
          id: `${link.icon}-${Date.now()}-${Math.random()}`,
          platform: link.icon,
          url: link.url || '',
          isActive: true,
        })
        existingPlatforms.add(link.icon)
      }

      if (toAdd.length > 0) setItems(prev => [...prev, ...toAdd])
    } finally {
      setDetecting(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    const toSave = items.map(({ id: _id, ...rest }) => rest)
    await setDoc(doc(db, 'users', uid, 'profile', 'main'),
      { socialLinks: toSave, socialPosition: position }, { merge: true })
    onSaved(items, position)
    setSaving(false)
    onClose()
  }

  const availablePlatforms = Object.entries(SOCIAL_PLATFORMS).filter(
    ([id]) => !items.some(i => i.platform === id)
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
      <div className="glass w-full max-w-md rounded-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border shrink-0">
          <div>
            <h2 className="font-semibold">Social icons</h2>
            <p className="text-xs text-text-muted mt-0.5">Muestra a tus visitantes dónde encontrarte</p>
          </div>
          <button onClick={onClose} className="text-text-muted hover:text-text-primary">
            <X size={20} />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <p className="text-text-muted text-sm text-center py-8">No hay iconos sociales aún</p>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
                {items.map(item => (
                  <SortableRow
                    key={item.id}
                    item={item}
                    editingId={editingId}
                    editUrl={editUrl}
                    onToggle={handleToggle}
                    onStartEdit={handleStartEdit}
                    onEditUrl={setEditUrl}
                    onConfirmEdit={handleConfirmEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}

          {/* Add picker */}
          {showAddPicker && (
            <div className="mt-3 p-3 bg-surface rounded-xl border border-border">
              <p className="text-xs text-text-muted mb-2">Selecciona plataforma</p>
              <div className="grid grid-cols-6 gap-2 mb-3">
                {availablePlatforms.map(([id, p]) => {
                  const Icon = p.icon
                  return (
                    <button key={id} type="button" onClick={() => setAddPlatform(id)}
                      className={`aspect-square rounded-lg flex items-center justify-center transition-all ${
                        addPlatform === id ? 'bg-neon-purple/20 ring-2 ring-neon-purple' : 'hover:bg-surface-hover'
                      }`} title={p.label}>
                      <Icon size={18} style={{ color: p.color }} />
                    </button>
                  )
                })}
              </div>
              {addPlatform && (
                <div className="flex gap-2">
                  <input autoFocus type="url" value={addUrl} onChange={e => setAddUrl(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleAddConfirm() }}
                    placeholder={`URL de ${SOCIAL_PLATFORMS[addPlatform]?.label}`}
                    className="flex-1 px-3 py-2 bg-surface-hover rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary text-sm" />
                  <Button variant="primary" size="sm" onClick={handleAddConfirm}>Agregar</Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Position */}
        <div className="px-5 py-4 border-t border-border shrink-0">
          <p className="text-sm font-medium mb-2">Posición de los iconos</p>
          <div className="flex gap-4">
            {(['top', 'bottom'] as const).map(pos => (
              <label key={pos} className="flex items-center gap-2 cursor-pointer">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                  position === pos ? 'border-neon-purple bg-neon-purple' : 'border-border'
                }`}>
                  {position === pos && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <input type="radio" className="hidden" value={pos} checked={position === pos} onChange={() => setPosition(pos)} />
                <span className="text-sm text-text-secondary capitalize">{pos === 'top' ? 'Arriba' : 'Abajo'}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t border-border shrink-0">
          <Button variant="secondary" onClick={handleAutoDetect} loading={detecting}
            icon={<Zap size={14} />} className="flex-1 text-sm">
            Auto-detectar
          </Button>
          <Button variant="secondary" onClick={() => setShowAddPicker(!showAddPicker)}
            icon={<Plus size={14} />} className="flex-1 text-sm">
            Agregar icono
          </Button>
          <Button variant="primary" onClick={handleSave} loading={saving}
            icon={<Save size={14} />} className="flex-1 text-sm">
            Guardar
          </Button>
        </div>
      </div>
    </div>
  )
}
