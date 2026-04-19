import { motion } from 'framer-motion'
import { Radio, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/common/Badge'
import { SiTiktok } from '@icons-pack/react-simple-icons'

interface LiveStreamEmbedProps {
  platform: string
  username: string
  showChat?: boolean
}

function getTwitchEmbedUrl(username: string) {
  const parent = window.location.hostname
  return `https://player.twitch.tv/?channel=${username}&parent=${parent}&muted=true`
}

function getYouTubeEmbedUrl(channelId: string) {
  return `https://www.youtube.com/embed/live_stream?channel=${channelId}&autoplay=1&mute=1`
}

function getKickEmbedUrl(username: string) {
  return `https://player.kick.com/${username}`
}

function getChatUrl(platform: string, username: string) {
  const parent = window.location.hostname
  switch (platform) {
    case 'twitch':
      return `https://www.twitch.tv/embed/${username}/chat?parent=${parent}&darkpopout`
    case 'youtube':
      return `https://www.youtube.com/live_chat?v=${username}&embed_domain=${parent}`
    default:
      return null
  }
}

export function LiveStreamEmbed({ platform, username, showChat = false }: LiveStreamEmbedProps) {
  // TikTok no soporta iframe — mostramos un card con link externo
  if (platform === 'tiktok') {
    return (
      <motion.section
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full mb-6"
      >
        <div className="flex items-center gap-2 mb-3">
          <Radio size={18} className="text-error animate-pulse" />
          <Badge variant="live" pulse>LIVE NOW</Badge>
          <span className="text-text-secondary text-sm">on TikTok</span>
        </div>
        <a
          href={`https://www.tiktok.com/@${username}/live`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-[#ff0050]/40 hover:border-[#ff0050]/80 hover:bg-[#ff0050]/5 transition-all group"
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#ff0050]/15 shrink-0">
            <SiTiktok size={24} style={{ color: '#ff0050' }} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-text-primary">@{username}</p>
            <p className="text-xs text-text-muted">Watch live on TikTok</p>
          </div>
          <ExternalLink size={16} className="text-text-muted group-hover:text-[#ff0050] transition-colors shrink-0" />
        </a>
      </motion.section>
    )
  }

  const embedUrl =
    platform === 'twitch' ? getTwitchEmbedUrl(username) :
    platform === 'youtube' ? getYouTubeEmbedUrl(username) :
    platform === 'kick' ? getKickEmbedUrl(username) : null

  if (!embedUrl) return null

  const chatUrl = showChat ? getChatUrl(platform, username) : null

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full mb-6"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <Radio size={18} className="text-error animate-pulse" />
        <Badge variant="live" pulse>
          LIVE NOW
        </Badge>
        <span className="text-text-secondary text-sm capitalize">on {platform}</span>
      </div>

      {/* Stream + Chat layout */}
      <div className={`flex flex-col ${chatUrl ? 'lg:flex-row' : ''} gap-3`}>
        {/* Video player */}
        <div className={`${chatUrl ? 'lg:flex-[2]' : 'w-full'}`}>
          <div className="relative w-full rounded-xl overflow-hidden border border-border" style={{ paddingBottom: '56.25%' }}>
            <iframe
              src={embedUrl}
              className="absolute inset-0 w-full h-full"
              allowFullScreen
              allow="autoplay; encrypted-media"
              title={`${platform} live stream`}
            />
          </div>
        </div>

        {/* Chat panel */}
        {chatUrl && (
          <div className="lg:flex-1 h-[300px] lg:h-auto rounded-xl overflow-hidden border border-border">
            <iframe
              src={chatUrl}
              className="w-full h-full"
              title={`${platform} chat`}
            />
          </div>
        )}
      </div>
    </motion.section>
  )
}
