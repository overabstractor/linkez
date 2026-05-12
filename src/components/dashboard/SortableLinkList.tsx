import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Pencil, Trash2, BarChart2, Radio, Link2, ExternalLink, Mail, ShoppingBag, Music } from 'lucide-react'
import {
  SiDiscord, SiTiktok, SiTwitch, SiYoutube, SiInstagram, SiX,
  SiGithub, SiSpotify, SiReddit, SiSnapchat, SiFacebook,
  SiPatreon, SiKofi, SiSteam, SiThreads, SiPinterest, SiWhatsapp, SiTelegram,
  SiKick, SiPaypal,
} from '@icons-pack/react-simple-icons'
import clsx from 'clsx'

interface Link {
  id: string; title: string; url: string; icon?: string
  description?: string
  order: number; isActive: boolean; clicks: number
}

const STREAMING_PLATFORMS = new Set(['twitch', 'youtube', 'kick', 'tiktok'])

const PLATFORM_ICONS: Record<string, { icon: React.ElementType; color: string }> = {
  auto:      { icon: Link2,        color: '#a855f7' },
  twitch:    { icon: SiTwitch,     color: '#9146FF' },
  tiktok:    { icon: SiTiktok,     color: '#ff0050' },
  youtube:   { icon: SiYoutube,    color: '#FF0000' },
  discord:   { icon: SiDiscord,    color: '#5865F2' },
  instagram: { icon: SiInstagram,  color: '#E4405F' },
  x:         { icon: SiX,          color: '#94a3b8' },
  github:    { icon: SiGithub,     color: '#94a3b8' },
  spotify:   { icon: SiSpotify,    color: '#1DB954' },
  kick:      { icon: SiKick,       color: '#53fc18' },
  reddit:    { icon: SiReddit,     color: '#FF4500' },
  facebook:  { icon: SiFacebook,   color: '#1877F2' },
  patreon:   { icon: SiPatreon,    color: '#FF424D' },
  kofi:      { icon: SiKofi,       color: '#FF5E5B' },
  steam:     { icon: SiSteam,      color: '#00adee' },
  whatsapp:  { icon: SiWhatsapp,   color: '#25D366' },
  telegram:  { icon: SiTelegram,   color: '#26A5E4' },
  threads:   { icon: SiThreads,    color: '#94a3b8' },
  snapchat:  { icon: SiSnapchat,   color: '#FFFC00' },
  pinterest: { icon: SiPinterest,  color: '#BD081C' },
  email:     { icon: Mail,         color: '#a855f7' },
  store:     { icon: ShoppingBag,  color: '#f97316' },
  music:     { icon: Music,        color: '#06b6d4' },
  paypal:    { icon: SiPaypal,     color: '#003087' },
  website:   { icon: ExternalLink, color: '#71717a' },
}

interface SortableLinkListProps {
  links: Link[]
  onReorder: (links: Link[]) => void
  onEdit: (link: Link) => void
  onDelete: (linkId: string) => void
  onToggle: (linkId: string, isActive: boolean) => void
  livePlatforms?: string[]
  onToggleLive?: (platform: string) => void
}

function SortableItem({
  link,
  onEdit,
  onDelete,
  onToggle,
  livePlatforms,
  onToggleLive,
  confirming,
  onStartDelete,
  onCancelDelete,
}: {
  link: Link
  onEdit: () => void
  onDelete: () => void
  onToggle: () => void
  livePlatforms: string[]
  onToggleLive?: (platform: string) => void
  confirming: boolean
  onStartDelete: () => void
  onCancelDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: link.id,
  })

  const style = { transform: CSS.Transform.toString(transform), transition }

  const isCustomIcon = link.icon?.startsWith('http') ?? false
  const isStreamingLink = !isCustomIcon && STREAMING_PLATFORMS.has(link.icon ?? '')
  const isThisLive = isStreamingLink && livePlatforms.includes(link.icon!)
  const platform = !isCustomIcon && link.icon ? PLATFORM_ICONS[link.icon] : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(
        'flex items-center gap-3 p-4 rounded-xl border transition-all group',
        isDragging && 'opacity-50 shadow-lg z-10',
        isThisLive
          ? 'bg-error/8 border-error/50 shadow-[0_0_16px_rgba(239,68,68,0.2)]'
          : 'bg-surface border-border'
      )}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="text-text-muted hover:text-text-secondary cursor-grab active:cursor-grabbing shrink-0"
      >
        <GripVertical size={18} />
      </button>

      {/* Platform icon — pulsa si está en live */}
      {isCustomIcon ? (
        <img src={link.icon} className="w-5 h-5 object-cover rounded shrink-0" alt="" />
      ) : platform ? (
        <platform.icon
          size={20}
          style={{ color: isThisLive ? '#ef4444' : platform.color }}
          className={clsx('shrink-0 transition-colors', isThisLive && 'animate-pulse')}
        />
      ) : null}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={clsx('font-medium truncate', !link.isActive && 'text-text-muted line-through')}>
            {link.title}
          </p>
          {isThisLive && (
            <span className="flex items-center gap-1 shrink-0 px-1.5 py-0.5 rounded-md bg-error/20 border border-error/40">
              <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" />
              <span className="text-[10px] font-bold text-error tracking-wider">LIVE</span>
            </span>
          )}
        </div>
        <p className="text-xs text-text-muted truncate">{link.url}</p>
      </div>

      {/* Click count */}
      <div className="flex items-center gap-1 text-xs text-text-muted shrink-0">
        <BarChart2 size={12} />
        {link.clicks}
      </div>

      {/* Actions */}
      {confirming ? (
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-error font-medium">¿Eliminar?</span>
          <button
            onClick={onCancelDelete}
            className="px-2 py-1 text-xs bg-surface-hover rounded-md text-text-secondary hover:text-text-primary"
          >
            No
          </button>
          <button
            onClick={onDelete}
            className="px-2 py-1 text-xs bg-error/15 rounded-md text-error hover:bg-error/25"
          >
            Sí
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          {/* Go Live button — solo para plataformas de streaming */}
          {isStreamingLink && onToggleLive && (
            <button
              onClick={() => onToggleLive(link.icon!)}
              title={isThisLive ? 'Terminar live' : 'Ir en vivo'}
              className={clsx(
                'p-1.5 rounded-lg transition-colors',
                isThisLive
                  ? 'text-error bg-error/20 hover:bg-error/30'
                  : 'text-text-muted hover:bg-surface-hover hover:text-error'
              )}
            >
              <Radio size={14} className={isThisLive ? 'animate-pulse' : ''} />
            </button>
          )}

          {/* Toggle active */}
          <button
            onClick={onToggle}
            className={clsx(
              'w-9 h-5 rounded-full transition-colors relative',
              link.isActive ? 'bg-neon-lime' : 'bg-border'
            )}
          >
            <div
              className={clsx(
                'absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform',
                link.isActive ? 'left-4.5' : 'left-0.5'
              )}
            />
          </button>

          <button onClick={onEdit} className="p-1.5 hover:bg-surface-hover rounded-lg text-text-muted hover:text-neon-cyan">
            <Pencil size={14} />
          </button>
          <button onClick={onStartDelete} className="p-1.5 hover:bg-surface-hover rounded-lg text-text-muted hover:text-error">
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  )
}

export function SortableLinkList({
  links, onReorder, onEdit, onDelete, onToggle,
  livePlatforms = [], onToggleLive,
}: SortableLinkListProps) {
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = links.findIndex((l) => l.id === active.id)
    const newIndex = links.findIndex((l) => l.id === over.id)
    onReorder(arrayMove(links, oldIndex, newIndex))
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={links.map((l) => l.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {links.map((link) => (
            <SortableItem
              key={link.id}
              link={link}
              livePlatforms={livePlatforms}
              onToggleLive={onToggleLive}
              onEdit={() => onEdit(link)}
              onDelete={() => { onDelete(link.id); setConfirmingId(null) }}
              onToggle={() => onToggle(link.id, !link.isActive)}
              confirming={confirmingId === link.id}
              onStartDelete={() => setConfirmingId(link.id)}
              onCancelDelete={() => setConfirmingId(null)}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
