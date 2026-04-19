import { motion } from 'framer-motion'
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
}

const ICONS: Record<string, { icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>, color: string }> = {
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

export function SocialIconsRow({ socialLinks, primaryColor }: { socialLinks: SocialLinkData[]; primaryColor?: string }) {
  const visible = socialLinks.filter(s => s.url && s.url.length > 3 && s.isActive !== false)
  if (visible.length === 0) return null

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
      {visible.map((s, i) => {
        const entry = ICONS[s.platform.toLowerCase()]
        const Icon = entry?.icon ?? ExternalLink
        const color = entry?.color ?? primaryColor ?? '#71717a'
        const href = s.platform.toLowerCase() === 'email' ? `mailto:${s.url}` : s.url
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={s.platform}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
            style={{
              color,
              background: `${color}14`,
              border: `1px solid ${color}28`,
            }}
          >
            <Icon size={16} />
          </a>
        )
      })}
    </div>
  )
}

export function ProfileHeader({ profile }: { profile: ProfileData }) {
  const color = profile.primaryColor || '#a855f7'
  const showAtTop = !profile.socialPosition || profile.socialPosition === 'top'
  const initial = profile.displayName?.[0]?.toUpperCase() ?? '?'

  return (
    <header className="pt-10 pb-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${color}12 0%, transparent 70%), rgba(20,20,20,0.5)`,
          border: `1px solid ${color}22`,
          borderTop: `2px solid ${color}`,
        }}
      >
        <div className="flex flex-col items-center text-center px-6 pt-9 pb-7 gap-0">

          {/* Avatar */}
          <div className="relative mb-5">
            <div
              className="w-[88px] h-[88px] rounded-full p-[2px] shrink-0"
              style={{
                background: `conic-gradient(from 135deg, ${color}, ${color}55, ${color})`,
              }}
            >
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  className="w-full h-full rounded-full object-cover"
                  style={{ background: '#141414' }}
                />
              ) : (
                <div
                  className="w-full h-full rounded-full flex items-center justify-center text-2xl font-bold"
                  style={{ background: '#141414', color }}
                >
                  {initial}
                </div>
              )}
            </div>

            {profile.isLive && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold tracking-widest uppercase whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shrink-0" />
                  Live
                </span>
              </div>
            )}
          </div>

          {/* Name */}
          <h1 className="text-2xl font-black tracking-tight text-text-primary leading-none">
            {profile.displayName}
          </h1>

          {/* Accent line */}
          <div
            className="w-6 h-0.5 rounded-full mt-2.5 mb-3"
            style={{ background: color }}
          />

          {/* Bio */}
          {profile.bio && (
            <p className="text-sm text-text-secondary max-w-[17rem] leading-relaxed">
              {profile.bio}
            </p>
          )}

          {/* Social icons */}
          {showAtTop && profile.socialLinks && profile.socialLinks.length > 0 && (
            <div className="mt-5">
              <SocialIconsRow socialLinks={profile.socialLinks} primaryColor={color} />
            </div>
          )}
        </div>
      </motion.div>
    </header>
  )
}
