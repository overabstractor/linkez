import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc, collection, query, orderBy, getDocs, setDoc, increment } from 'firebase/firestore'
import { db } from '@/config/firebase'
import { getVisitorMetadata } from '@/utils/tracking'
import { useDocumentHead } from '@/hooks/useDocumentHead'
import { ProfileHeader, SocialIconsRow } from '@/components/public/ProfileHeader'
import { LinkList } from '@/components/public/LinkList'
import { LiveStreamEmbed } from '@/components/public/LiveStreamEmbed'
import { Footer } from '@/components/public/Footer'
import type { UserProfile } from '@/contexts/AuthContext'

interface Link {
  id: string; title: string; url: string; icon?: string
  description?: string
  order: number; isActive: boolean; clicks: number
}

export default function PublicProfile() {
  const { username } = useParams<{ username: string }>()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [links, setLinks] = useState<Link[]>([])
  const [livePlatforms, setLivePlatforms] = useState<string[]>([])
  const [liveUsernames, setLiveUsernames] = useState<Record<string, string>>({})
  const [userId, setUserId] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useDocumentHead({
    title: profile ? `${profile.displayName} | Linkez` : 'Linkez',
    description: profile?.bio,
    image: profile?.avatarUrl,
  })

  useEffect(() => {
    const timeout = setTimeout(() => { setLoading(false); setNotFound(true) }, 8000)

    async function load() {
      if (!username) { setNotFound(true); setLoading(false); return }

      try {
        // Lookup username → uid
        const usernameSnap = await getDoc(doc(db, 'usernames', username.toLowerCase()))
        if (!usernameSnap.exists()) { setNotFound(true); setLoading(false); return }
        const uid = usernameSnap.data().uid as string
        setUserId(uid)

        // Load profile
        const profileSnap = await getDoc(doc(db, 'users', uid, 'profile', 'main'))
        if (!profileSnap.exists()) { setNotFound(true); setLoading(false); return }
        setProfile(profileSnap.data() as UserProfile)

        // Load active links
        const linksSnap = await getDocs(query(collection(db, 'users', uid, 'links'), orderBy('order', 'asc')))
        setLinks(linksSnap.docs.map(d => ({ id: d.id, ...d.data() }) as Link).filter(l => l.isActive))

        // Load live status — soporta formato nuevo (livePlatforms[]) y viejo (isLive + livePlatform)
        const statusSnap = await getDoc(doc(db, 'users', uid, 'status', 'main'))
        let platforms: string[] = []
        if (statusSnap.exists()) {
          const s = statusSnap.data()
          if (Array.isArray(s.livePlatforms)) {
            platforms = s.livePlatforms
          } else if (s.isLive && s.livePlatform) {
            platforms = [s.livePlatform]
          }
        }
        setLivePlatforms(platforms)

        // Load streaming usernames for all live platforms
        if (platforms.length > 0) {
          const streamSnap = await getDoc(doc(db, 'users', uid, 'streaming', 'main'))
          if (streamSnap.exists()) {
            const streamData = streamSnap.data()
            const usernames: Record<string, string> = {}
            platforms.forEach(p => { if (streamData[p]) usernames[p] = streamData[p] })
            setLiveUsernames(usernames)
          }
        }

        // Track visit
        const meta = getVisitorMetadata()
        const today = new Date().toISOString().split('T')[0]
        setDoc(doc(db, 'users', uid, 'analytics', today), {
          date: today, views: increment(1),
          ...(meta.device ? { [`devices.${meta.device}`]: increment(1) } : {}),
          ...(meta.browser ? { [`browsers.${meta.browser}`]: increment(1) } : {}),
        }, { merge: true }).catch(() => {})
      } catch (e) {
        console.error('Load failed:', e)
        setNotFound(true)
      } finally {
        clearTimeout(timeout)
        setLoading(false)
      }
    }
    load()
    return () => clearTimeout(timeout)
  }, [username])

  if (loading) {
    return (
      <div className="min-h-screen bg-base flex items-center justify-center">
        <div
          className="w-9 h-9 rounded-full animate-spin"
          style={{
            border: '2px solid var(--color-border)',
            borderTopColor: 'var(--color-accent)',
          }}
        />
      </div>
    )
  }

  if (notFound || !profile) {
    return (
      <div className="min-h-screen bg-base flex items-center justify-center px-4 text-center">
        <div>
          <div className="text-5xl mb-5">🔍</div>
          <h1 className="font-graffiti text-2xl font-bold text-text-primary mb-2">
            Profile not found
          </h1>
          <p className="text-text-secondary text-sm mb-7">
            This profile doesn't exist or has been removed.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: '#E8FF47', color: '#080808' }}
          >
            Create your own Linkez
          </a>
        </div>
      </div>
    )
  }

  const primaryColor = profile.primaryColor || '#a855f7'

  return (
    <div className="min-h-screen relative overflow-hidden bg-base">
      {/* Top spotlight using primary color */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${primaryColor}22 0%, transparent 65%)`,
        }}
      />

      <div className="relative z-10 max-w-lg mx-auto px-4 pb-12">
        <ProfileHeader profile={{ ...profile, isLive: livePlatforms.length > 0 }} userId={userId} />

        {livePlatforms.map(platform => {
          const streamUser = liveUsernames[platform]
          if (!streamUser) return null
          return <LiveStreamEmbed key={platform} platform={platform} username={streamUser} />
        })}

        {links.length > 0 && (
          <div>
            {/* Subtle section divider */}
            <div className="flex items-center gap-3 mb-5 px-1">
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--color-border, rgba(255,255,255,0.06)))' }} />
              <div className="w-1 h-1 rounded-full" style={{ background: 'var(--color-border, rgba(255,255,255,0.08))' }} />
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, var(--color-border, rgba(255,255,255,0.06)))' }} />
            </div>
            <LinkList links={links} userId={userId}
              cardStyle={(profile.cardStyle as 'glass' | 'solid' | 'outline' | 'graffiti') || 'glass'}
              primaryColor={profile.primaryColor || '#a855f7'} />
          </div>
        )}

        {(profile as { socialPosition?: string }).socialPosition === 'bottom' && profile.socialLinks && (
          <div className="mt-6">
            <SocialIconsRow socialLinks={profile.socialLinks} userId={userId} />
          </div>
        )}

        <Footer />
      </div>
    </div>
  )
}
