import { motion } from 'framer-motion'
import { doc, setDoc, increment } from 'firebase/firestore'
import { db } from '@/config/firebase'
import {
  SiDiscord, SiTiktok, SiTwitch, SiYoutube, SiInstagram, SiX, SiGithub,
  SiKick, SiSpotify, SiReddit, SiFacebook, SiPatreon, SiSnapchat, SiThreads,
  SiWhatsapp, SiTelegram, SiPaypal,
} from '@icons-pack/react-simple-icons'
import { Mail, Globe, ExternalLink } from 'lucide-react'

interface SocialLinkData {
  platform: string
  url: string
  isActive?: boolean
}

interface ProfileData {
  displayName: string
  bio?: string
  avatarUrl?: string
  isLive?: boolean
  primaryColor?: string
  socialLinks?: SocialLinkData[]
  socialPosition?: 'top' | 'bottom'
  userId?: string
}

const ICONS: Record<
  string,
  { icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>; color: string }
> = {
  twitch:    { icon: SiTwitch,    color: '#9146FF' },
  youtube:   { icon: SiYoutube,   color: '#FF0000' },
  tiktok:    { icon: SiTiktok,    color: '#ff0050' },
  kick:      { icon: SiKick,      color: '#53fc18' },
  instagram: { icon: SiInstagram, color: '#E4405F' },
  x:         { icon: SiX,         color: '#a1a1aa' },
  twitter:   { icon: SiX,         color: '#a1a1aa' },
  discord:   { icon: SiDiscord,   color: '#5865F2' },
  github:    { icon: SiGithub,    color: '#a1a1aa' },
  spotify:   { icon: SiSpotify,   color: '#1DB954' },
  reddit:    { icon: SiReddit,    color: '#FF4500' },
  facebook:  { icon: SiFacebook,  color: '#1877F2' },
  patreon:   { icon: SiPatreon,   color: '#FF424D' },
  snapchat:  { icon: SiSnapchat,  color: '#FFFC00' },
  threads:   { icon: SiThreads,   color: '#a1a1aa' },
  whatsapp:  { icon: SiWhatsapp,  color: '#25D366' },
  telegram:  { icon: SiTelegram,  color: '#26A5E4' },
  paypal:    { icon: SiPaypal,    color: '#003087' },
  email:     { icon: Mail,        color: '#a855f7' },
  linkedin:  { icon: Globe,       color: '#0A66C2' },
  website:   { icon: Globe,       color: '#71717a' },
}

export function SocialIconsRow({
  socialLinks,
  primaryColor,
  userId,
}: {
  socialLinks: SocialLinkData[]
  primaryColor?: string
  userId?: string
}) {
  const visible = socialLinks.filter((s) => s.url && s.url.length > 3 && s.isActive !== false)
  if (visible.length === 0) return null

  const trackClick = (platform: string) => {
    if (!userId) return
    const today = new Date().toISOString().split('T')[0]
    setDoc(doc(db, 'users', userId, 'analytics', today), {
      [`clicks.social_${platform}`]: increment(1),
    }, { merge: true }).catch(() => {})
  }

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
      {visible.map((s, i) => {
        const entry = ICONS[s.platform.toLowerCase()]
        const Icon = entry?.icon ?? ExternalLink
        const color = entry?.color ?? primaryColor ?? '#71717a'
        const href =
          s.platform.toLowerCase() === 'email' ? `mailto:${s.url}` : s.url
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={s.platform}
            onClick={() => trackClick(s.platform.toLowerCase())}
            className="w-9 h-9 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-110 hover:brightness-125"
            style={{
              color,
              background: `${color}12`,
              border: `1px solid ${color}22`,
            }}
          >
            <Icon size={16} />
          </a>
        )
      })}
    </div>
  )
}

export function ProfileHeader({ profile, userId }: { profile: ProfileData; userId?: string }) {
  const color = profile.primaryColor || '#a855f7'
  const showAtTop = !profile.socialPosition || profile.socialPosition === 'top'
  const initial = profile.displayName?.[0]?.toUpperCase() ?? '?'

  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="pt-14 pb-8 flex flex-col items-center text-center gap-5"
    >
      {/* Avatar */}
      <div className="relative">
        <div
          className="w-24 h-24 rounded-full"
          style={{
            padding: '2.5px',
            background: `conic-gradient(from 0deg, ${color}, ${color}44, ${color}99, ${color})`,
          }}
        >
          <div
            className="w-full h-full rounded-full overflow-hidden"
            style={{ padding: '2.5px', background: 'var(--color-base)' }}
          >
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.displayName}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full rounded-full flex items-center justify-center text-2xl font-bold"
                style={{ background: `${color}18`, color }}
              >
                {initial}
              </div>
            )}
          </div>
        </div>

        {profile.isLive && (
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest"
              style={{
                background: 'rgba(239,68,68,0.15)',
                border: '1px solid rgba(239,68,68,0.35)',
                color: '#ef4444',
                fontSize: '9px',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
              Live
            </span>
          </div>
        )}
      </div>

      {/* Name + Bio */}
      <div className="flex flex-col items-center gap-2.5">
        <h1 className="font-graffiti text-[1.65rem] font-extrabold tracking-tight text-text-primary leading-none">
          {profile.displayName}
        </h1>
        {profile.bio && (
          <p className="text-[0.875rem] text-text-secondary max-w-[15rem] leading-relaxed">
            {profile.bio}
          </p>
        )}
      </div>

      {/* Social icons */}
      {showAtTop && profile.socialLinks && profile.socialLinks.length > 0 && (
        <SocialIconsRow socialLinks={profile.socialLinks} primaryColor={color} userId={userId} />
      )}
    </motion.header>
  )
}
