import { motion } from 'framer-motion'
import { ExternalLink, Mail, ShoppingBag, Music } from 'lucide-react'
import {
  SiDiscord, SiTiktok, SiTwitch, SiYoutube, SiInstagram, SiX,
  SiGithub, SiSpotify, SiReddit, SiSnapchat, SiFacebook,
  SiPatreon, SiKofi, SiSteam, SiThreads, SiPinterest, SiWhatsapp, SiTelegram, SiPaypal,
  SiKick,
} from '@icons-pack/react-simple-icons'

interface Link {
  id: string; title: string; url: string; icon?: string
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
  { pattern: /twitch\.tv/i,                  info: { icon: SiTwitch,    color: '#9146FF', name: 'Twitch' } },
  { pattern: /tiktok\.com/i,                 info: { icon: SiTiktok,    color: '#ff0050', name: 'TikTok' } },
  { pattern: /youtube\.com|youtu\.be/i,      info: { icon: SiYoutube,   color: '#FF0000', name: 'YouTube' } },
  { pattern: /discord\.(gg|com)/i,           info: { icon: SiDiscord,   color: '#5865F2', name: 'Discord' } },
  { pattern: /instagram\.com/i,              info: { icon: SiInstagram, color: '#E4405F', name: 'Instagram' } },
  { pattern: /(twitter\.com|x\.com)/i,       info: { icon: SiX,         color: '#ffffff', name: 'X' } },
  { pattern: /github\.com/i,                 info: { icon: SiGithub,    color: '#ffffff', name: 'GitHub' } },
  { pattern: /spotify\.com|open\.spotify/i,  info: { icon: SiSpotify,   color: '#1DB954', name: 'Spotify' } },
  { pattern: /reddit\.com/i,                 info: { icon: SiReddit,    color: '#FF4500', name: 'Reddit' } },
  { pattern: /snapchat\.com/i,               info: { icon: SiSnapchat,  color: '#FFFC00', name: 'Snapchat' } },
  { pattern: /facebook\.com|fb\.com/i,       info: { icon: SiFacebook,  color: '#1877F2', name: 'Facebook' } },
  { pattern: /patreon\.com/i,                info: { icon: SiPatreon,   color: '#FF424D', name: 'Patreon' } },
  { pattern: /ko-fi\.com/i,                  info: { icon: SiKofi,      color: '#FF5E5B', name: 'Ko-fi' } },
  { pattern: /store\.steampowered|steamcommunity/i, info: { icon: SiSteam, color: '#00adee', name: 'Steam' } },
  { pattern: /threads\.net/i,                info: { icon: SiThreads,   color: '#ffffff', name: 'Threads' } },
  { pattern: /pinterest\.com/i,              info: { icon: SiPinterest, color: '#BD081C', name: 'Pinterest' } },
  { pattern: /wa\.me|whatsapp\.com/i,        info: { icon: SiWhatsapp,  color: '#25D366', name: 'WhatsApp' } },
  { pattern: /t\.me|telegram\.(org|me)/i,    info: { icon: SiTelegram,  color: '#26A5E4', name: 'Telegram' } },
  { pattern: /kick\.com/i,                   info: { icon: SiKick,      color: '#53fc18', name: 'Kick' } },
  { pattern: /paypal\.me|paypal\.com/i,      info: { icon: SiPaypal,    color: '#003087', name: 'PayPal' } },
  { pattern: /mailto:/i,                     info: { icon: Mail,         color: '#a855f7', name: 'Email' } },
  { pattern: /shop|store|merch/i,            info: { icon: ShoppingBag, color: '#f97316', name: 'Store' } },
  { pattern: /music|soundcloud/i,            info: { icon: Music,        color: '#06b6d4', name: 'Music' } },
]

const PLATFORM_MAP: Record<string, PlatformInfo> = {
  twitch:    { icon: SiTwitch,    color: '#9146FF', name: 'Twitch' },
  tiktok:    { icon: SiTiktok,    color: '#ff0050', name: 'TikTok' },
  youtube:   { icon: SiYoutube,   color: '#FF0000', name: 'YouTube' },
  discord:   { icon: SiDiscord,   color: '#5865F2', name: 'Discord' },
  instagram: { icon: SiInstagram, color: '#E4405F', name: 'Instagram' },
  x:         { icon: SiX,         color: '#ffffff', name: 'X' },
  github:    { icon: SiGithub,    color: '#ffffff', name: 'GitHub' },
  spotify:   { icon: SiSpotify,   color: '#1DB954', name: 'Spotify' },
  kick:      { icon: SiKick,      color: '#53fc18', name: 'Kick' },
  reddit:    { icon: SiReddit,    color: '#FF4500', name: 'Reddit' },
  facebook:  { icon: SiFacebook,  color: '#1877F2', name: 'Facebook' },
  patreon:   { icon: SiPatreon,   color: '#FF424D', name: 'Patreon' },
  kofi:      { icon: SiKofi,      color: '#FF5E5B', name: 'Ko-fi' },
  steam:     { icon: SiSteam,     color: '#00adee', name: 'Steam' },
  whatsapp:  { icon: SiWhatsapp,  color: '#25D366', name: 'WhatsApp' },
  telegram:  { icon: SiTelegram,  color: '#26A5E4', name: 'Telegram' },
  threads:   { icon: SiThreads,   color: '#ffffff', name: 'Threads' },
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

export function LinkCard({ link, index, cardStyle = 'glass', primaryColor }: LinkCardProps) {
  const isCustomIcon = link.icon?.startsWith('http') ?? false
  const platform = isCustomIcon ? null : resolvePlatform(link)
  const accentColor = platform?.color || primaryColor || '#a855f7'

  const handleClick = () => {
    window.open(link.url, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.055, duration: 0.32, ease: 'easeOut' }}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      onClick={handleClick}
      className="w-full rounded-xl flex items-center gap-3.5 cursor-pointer transition-all duration-200 group text-left overflow-hidden"
      style={{
        background: 'rgba(20,20,20,0.55)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderLeft: `3px solid ${accentColor}`,
        boxShadow: `0 1px 3px rgba(0,0,0,0.3)`,
      }}
      onMouseEnter={e => {
        ;(e.currentTarget as HTMLButtonElement).style.boxShadow = `0 4px 16px rgba(0,0,0,0.35), 0 0 0 1px ${accentColor}18`
        ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(28,28,28,0.7)'
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.3)'
        ;(e.currentTarget as HTMLButtonElement).style.background = 'rgba(20,20,20,0.55)'
      }}
    >
      {/* Platform icon */}
      <div className="pl-4 py-3.5 shrink-0">
        {isCustomIcon ? (
          <div className="w-9 h-9 rounded-lg overflow-hidden" style={{ background: '#1e1e1e' }}>
            <img src={link.icon} className="w-full h-full object-cover" alt="" />
          </div>
        ) : platform ? (
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${platform.color}16`, color: platform.color }}
          >
            <platform.icon size={18} />
          </div>
        ) : (
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#1e1e1e' }}>
            <ExternalLink size={16} className="text-text-muted" />
          </div>
        )}
      </div>

      {/* Title */}
      <span className="flex-1 font-semibold text-sm text-text-primary group-hover:text-white transition-colors truncate pr-1 py-3.5">
        {link.title}
      </span>

      {/* Arrow */}
      <div className="pr-4 py-3.5 shrink-0">
        <ExternalLink
          size={14}
          className="text-text-muted group-hover:text-text-secondary transition-colors"
        />
      </div>
    </motion.button>
  )
}
