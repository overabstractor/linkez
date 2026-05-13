import { motion } from 'framer-motion'
import { doc, updateDoc, setDoc, increment } from 'firebase/firestore'
import { db } from '@/config/firebase'
import { ExternalLink, Mail, ShoppingBag, Music, ArrowUpRight } from 'lucide-react'
import {
  SiDiscord, SiTiktok, SiTwitch, SiYoutube, SiInstagram, SiX,
  SiGithub, SiSpotify, SiReddit, SiSnapchat, SiFacebook,
  SiPatreon, SiKofi, SiSteam, SiThreads, SiPinterest, SiWhatsapp, SiTelegram, SiPaypal,
  SiKick,
} from '@icons-pack/react-simple-icons'

interface Link {
  id: string; title: string; url: string; icon?: string
  description?: string
  order: number; isActive: boolean; clicks: number
}

interface LinkCardProps {
  link: Link
  index: number
  userId: string
  cardStyle?: 'glass' | 'solid' | 'outline' | 'graffiti'
  primaryColor?: string
}

interface PlatformInfo {
  icon: React.ComponentType<{ size?: number; className?: string }>
  color: string
  name: string
}

const platforms: { pattern: RegExp; info: PlatformInfo }[] = [
  { pattern: /twitch\.tv/i,                         info: { icon: SiTwitch,    color: '#9146FF', name: 'Twitch' } },
  { pattern: /tiktok\.com/i,                        info: { icon: SiTiktok,    color: '#ff0050', name: 'TikTok' } },
  { pattern: /youtube\.com|youtu\.be/i,             info: { icon: SiYoutube,   color: '#FF0000', name: 'YouTube' } },
  { pattern: /discord\.(gg|com)/i,                  info: { icon: SiDiscord,   color: '#5865F2', name: 'Discord' } },
  { pattern: /instagram\.com/i,                     info: { icon: SiInstagram, color: '#E4405F', name: 'Instagram' } },
  { pattern: /(twitter\.com|x\.com)/i,              info: { icon: SiX,         color: '#94a3b8', name: 'X' } },
  { pattern: /github\.com/i,                        info: { icon: SiGithub,    color: '#94a3b8', name: 'GitHub' } },
  { pattern: /spotify\.com|open\.spotify/i,         info: { icon: SiSpotify,   color: '#1DB954', name: 'Spotify' } },
  { pattern: /reddit\.com/i,                        info: { icon: SiReddit,    color: '#FF4500', name: 'Reddit' } },
  { pattern: /snapchat\.com/i,                      info: { icon: SiSnapchat,  color: '#FFFC00', name: 'Snapchat' } },
  { pattern: /facebook\.com|fb\.com/i,              info: { icon: SiFacebook,  color: '#1877F2', name: 'Facebook' } },
  { pattern: /patreon\.com/i,                       info: { icon: SiPatreon,   color: '#FF424D', name: 'Patreon' } },
  { pattern: /ko-fi\.com/i,                         info: { icon: SiKofi,      color: '#FF5E5B', name: 'Ko-fi' } },
  { pattern: /store\.steampowered|steamcommunity/i, info: { icon: SiSteam,     color: '#00adee', name: 'Steam' } },
  { pattern: /threads\.net/i,                       info: { icon: SiThreads,   color: '#94a3b8', name: 'Threads' } },
  { pattern: /pinterest\.com/i,                     info: { icon: SiPinterest, color: '#BD081C', name: 'Pinterest' } },
  { pattern: /wa\.me|whatsapp\.com/i,               info: { icon: SiWhatsapp,  color: '#25D366', name: 'WhatsApp' } },
  { pattern: /t\.me|telegram\.(org|me)/i,           info: { icon: SiTelegram,  color: '#26A5E4', name: 'Telegram' } },
  { pattern: /kick\.com/i,                          info: { icon: SiKick,      color: '#53fc18', name: 'Kick' } },
  { pattern: /paypal\.me|paypal\.com/i,             info: { icon: SiPaypal,    color: '#003087', name: 'PayPal' } },
  { pattern: /mailto:/i,                            info: { icon: Mail,         color: '#a855f7', name: 'Email' } },
  { pattern: /shop|store|merch/i,                   info: { icon: ShoppingBag, color: '#f97316', name: 'Store' } },
  { pattern: /music|soundcloud/i,                   info: { icon: Music,        color: '#06b6d4', name: 'Music' } },
]

const PLATFORM_MAP: Record<string, PlatformInfo> = {
  twitch:    { icon: SiTwitch,    color: '#9146FF', name: 'Twitch' },
  tiktok:    { icon: SiTiktok,    color: '#ff0050', name: 'TikTok' },
  youtube:   { icon: SiYoutube,   color: '#FF0000', name: 'YouTube' },
  discord:   { icon: SiDiscord,   color: '#5865F2', name: 'Discord' },
  instagram: { icon: SiInstagram, color: '#E4405F', name: 'Instagram' },
  x:         { icon: SiX,         color: '#94a3b8', name: 'X' },
  github:    { icon: SiGithub,    color: '#94a3b8', name: 'GitHub' },
  spotify:   { icon: SiSpotify,   color: '#1DB954', name: 'Spotify' },
  kick:      { icon: SiKick,      color: '#53fc18', name: 'Kick' },
  reddit:    { icon: SiReddit,    color: '#FF4500', name: 'Reddit' },
  facebook:  { icon: SiFacebook,  color: '#1877F2', name: 'Facebook' },
  patreon:   { icon: SiPatreon,   color: '#FF424D', name: 'Patreon' },
  kofi:      { icon: SiKofi,      color: '#FF5E5B', name: 'Ko-fi' },
  steam:     { icon: SiSteam,     color: '#00adee', name: 'Steam' },
  whatsapp:  { icon: SiWhatsapp,  color: '#25D366', name: 'WhatsApp' },
  telegram:  { icon: SiTelegram,  color: '#26A5E4', name: 'Telegram' },
  threads:   { icon: SiThreads,   color: '#94a3b8', name: 'Threads' },
  snapchat:  { icon: SiSnapchat,  color: '#FFFC00', name: 'Snapchat' },
  pinterest: { icon: SiPinterest, color: '#BD081C', name: 'Pinterest' },
  paypal:    { icon: SiPaypal,    color: '#003087', name: 'PayPal' },
  email:     { icon: Mail,         color: '#a855f7', name: 'Email' },
  store:     { icon: ShoppingBag, color: '#f97316', name: 'Store' },
  music:     { icon: Music,        color: '#06b6d4', name: 'Music' },
  website:   { icon: ExternalLink, color: '#71717a', name: 'Website' },
}

function detectPlatform(url: string): PlatformInfo | null {
  for (const { pattern, info } of platforms) {
    if (pattern.test(url)) return info
  }
  return null
}

function resolvePlatform(link: { url: string; icon?: string }): PlatformInfo | null {
  if (link.icon && PLATFORM_MAP[link.icon]) return PLATFORM_MAP[link.icon]
  return detectPlatform(link.url)
}

export function LinkCard({ link, index, userId, primaryColor }: LinkCardProps) {
  const isCustomIcon = link.icon?.startsWith('http') ?? false
  const platform = isCustomIcon ? null : resolvePlatform(link)
  const accentColor = platform?.color || primaryColor || '#a855f7'
  const hasDescription = Boolean(link.description?.trim())

  const handleClick = () => {
    if (userId) {
      const today = new Date().toISOString().split('T')[0]
      updateDoc(doc(db, 'users', userId, 'links', link.id), { clicks: increment(1) }).catch(() => {})
      setDoc(doc(db, 'users', userId, 'analytics', today), {
        [`clicks.${link.id}`]: increment(1),
      }, { merge: true }).catch(() => {})
    }
    window.open(link.url, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.15, ease: 'easeOut' } }}
      whileTap={{ scale: 0.982 }}
      onClick={handleClick}
      className="w-full rounded-2xl flex items-center gap-4 cursor-pointer text-left group relative overflow-hidden"
      style={{
        padding: hasDescription ? '16px 18px' : '15px 18px',
        background: 'var(--surface-card)',
        border: '1px solid var(--surface-card-border)',
        transition: 'background 0.2s ease, border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLButtonElement
        el.style.background = 'var(--surface-card-hover)'
        el.style.borderColor = `${accentColor}40`
        el.style.boxShadow = `0 0 0 1px ${accentColor}18, 0 8px 32px rgba(0,0,0,0.22), 0 0 48px ${accentColor}0c`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLButtonElement
        el.style.background = 'var(--surface-card)'
        el.style.borderColor = 'var(--surface-card-border)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Left accent bar — visible on hover */}
      <div
        className="absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: accentColor }}
      />

      {/* Platform icon */}
      {isCustomIcon ? (
        <div
          className="w-12 h-12 rounded-xl overflow-hidden shrink-0"
          style={{ background: '#1a1a1a' }}
        >
          <img src={link.icon} className="w-full h-full object-cover" alt="" />
        </div>
      ) : platform ? (
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
          style={{
            backgroundColor: `${platform.color}1c`,
            color: platform.color,
          }}
        >
          <platform.icon size={22} />
        </div>
      ) : (
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'var(--surface-card-hover)' }}
        >
          <ExternalLink size={20} style={{ color: 'var(--color-text-muted)' }} />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <span className="block font-semibold text-base text-text-primary leading-snug">
          {link.title}
        </span>
        {hasDescription && (
          <span className="block text-sm text-text-secondary mt-1.5 leading-relaxed whitespace-normal">
            {link.description}
          </span>
        )}
      </div>

      {/* Arrow — semi-visible at rest, full on hover */}
      <ArrowUpRight
        size={18}
        className="shrink-0 transition-all duration-200 opacity-20 group-hover:opacity-100 translate-x-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        style={{ color: accentColor }}
      />
    </motion.button>
  )
}
