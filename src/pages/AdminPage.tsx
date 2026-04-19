import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import {
  doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, orderBy,
  getDocs, writeBatch, Timestamp,
} from 'firebase/firestore'
import { db } from '@/config/firebase'
import { uploadImage } from '@/utils/upload'
import { NeonText } from '@/components/common/NeonText'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { Avatar } from '@/components/common/Avatar'
import { SortableLinkList } from '@/components/dashboard/SortableLinkList'
import { LinkForm } from '@/components/dashboard/LinkForm'
import { SocialIconsModal, SOCIAL_PLATFORMS as SOCIAL_PLATFORMS_PREVIEW, type SocialLink } from '@/components/dashboard/SocialIconsModal'
import {
  Link2, User, LogOut, Plus, Save, Check, Trash2, Eye, MousePointerClick,
  BarChart3, Lock, Mail, AlertTriangle, Camera, Loader2,
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────

interface Link {
  id: string; title: string; url: string; icon?: string
  order: number; isActive: boolean; clicks: number; createdAt?: Date
}

type Tab = 'links' | 'profile' | 'analytics' | 'settings'

// ─── Login Form ──────────────────────────────────────────────

function LoginForm() {
  const { signIn, signUp, signInWithGoogle } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      if (isRegister) await signUp(email, password)
      else await signIn(email, password)
    } catch { setError(isRegister ? 'Failed to create account' : 'Invalid credentials') }
    finally { setLoading(false) }
  }

  const handleGoogle = async () => {
    setError(''); setLoading(true)
    try { await signInWithGoogle() }
    catch { setError('Google sign-in failed') }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <Lock size={32} className="text-neon-purple mx-auto mb-3" />
          <NeonText as="h1" color="purple" graffiti className="text-3xl">
            {isRegister ? 'Join Linkez' : 'Admin'}
          </NeonText>
        </div>
        <div className="glass rounded-2xl p-8">
          {error && <p className="text-error text-sm mb-4 text-center">{error}</p>}

          <button onClick={handleGoogle} disabled={loading}
            className="w-full py-3 bg-surface hover:bg-surface-hover border border-border rounded-lg transition-colors flex items-center justify-center gap-3 text-text-primary disabled:opacity-50 mb-5">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-border" /><span className="text-text-muted text-xs">or</span><div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary"
                placeholder="you@email.com" required />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary"
                placeholder={isRegister ? 'Min 6 characters' : 'Password'} required />
            </div>
            <Button variant="primary" type="submit" loading={loading} className="w-full" icon={<Mail size={16} />}>
              {isRegister ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          <p className="text-center text-sm text-text-muted mt-4">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => { setIsRegister(!isRegister); setError('') }} className="text-neon-cyan hover:underline">
              {isRegister ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Admin Panel ─────────────────────────────────────────────

export default function AdminPage() {
  const { user, loading: authLoading, needsOnboarding } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!authLoading && user && needsOnboarding) navigate('/onboarding')
  }, [authLoading, user, needsOnboarding, navigate])

  if (authLoading) return <div className="min-h-screen bg-base flex items-center justify-center"><div className="w-10 h-10 border-2 border-neon-purple border-t-transparent rounded-full animate-spin" /></div>
  if (!user) return <LoginForm />
  if (needsOnboarding) return null

  return <AdminPanel />
}

function AdminPanel() {
  const { user, profile, signOut } = useAuth()
  const uid = user!.uid
  const [tab, setTab] = useState<Tab>('links')
  const [toast, setToast] = useState('')

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 2500) }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'links', label: 'Links', icon: <Link2 size={16} /> },
    { id: 'profile', label: 'Profile', icon: <User size={16} /> },
    { id: 'analytics', label: 'Stats', icon: <BarChart3 size={16} /> },
    { id: 'settings', label: 'Settings', icon: <AlertTriangle size={16} /> },
  ]

  return (
    <div className="min-h-screen bg-base">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <NeonText as="h1" color="purple" graffiti className="text-2xl">Admin</NeonText>
          <div className="flex items-center gap-3">
            {profile?.username && (
              <a href={`/${profile.username}`} target="_blank" rel="noopener noreferrer"
                className="text-sm text-text-muted hover:text-neon-cyan flex items-center gap-1">
                <Eye size={14} /> /{profile.username}
              </a>
            )}
            <button onClick={signOut} className="text-text-muted hover:text-error"><LogOut size={18} /></button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-surface rounded-xl p-1 overflow-x-auto">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                tab === t.id ? 'bg-neon-purple/15 text-neon-purple' : 'text-text-muted hover:text-text-primary'
              }`}>
              {t.icon} <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>

        {toast && (
          <div className="mb-4 p-3 rounded-lg bg-success/10 border border-success/20 text-success text-sm flex items-center gap-2 animate-drip">
            <Check size={16} /> {toast}
          </div>
        )}

        {tab === 'links' && <LinksTab uid={uid} onSave={() => showToast('Saved!')} />}
        {tab === 'profile' && <ProfileTab uid={uid} onSave={() => showToast('Profile updated!')} />}
        {tab === 'analytics' && <AnalyticsTab uid={uid} />}
        {tab === 'settings' && <SettingsTab uid={uid} />}
      </div>
    </div>
  )
}

// ─── Links Tab ───────────────────────────────────────────────

function LinksTab({ uid, onSave }: { uid: string; onSave: () => void }) {
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Link | null>(null)
  const [livePlatforms, setLivePlatforms] = useState<string[]>([])

  const fetchLinks = async () => {
    const snap = await getDocs(query(collection(db, 'users', uid, 'links'), orderBy('order', 'asc')))
    setLinks(snap.docs.map(d => ({ id: d.id, ...d.data() }) as Link))
    setLoading(false)
  }

  useEffect(() => {
    fetchLinks()
    getDoc(doc(db, 'users', uid, 'status', 'main')).then(s => {
      if (!s.exists()) return
      const d = s.data()
      // soporte para formato viejo { isLive, livePlatform } y nuevo { livePlatforms }
      if (Array.isArray(d.livePlatforms)) {
        setLivePlatforms(d.livePlatforms)
      } else if (d.isLive && d.livePlatform) {
        setLivePlatforms([d.livePlatform])
      }
    })
  }, [uid])

  const handleToggleLive = async (platform: string) => {
    const next = livePlatforms.includes(platform)
      ? livePlatforms.filter(p => p !== platform)
      : [...livePlatforms, platform]
    setLivePlatforms(next)
    await setDoc(doc(db, 'users', uid, 'status', 'main'), { livePlatforms: next }, { merge: true })
    onSave()
  }

  // Auto-sync streaming platforms when a link is for Twitch/YouTube/Kick
  const syncStreaming = async (url: string) => {
    const streamingUpdate: Record<string, string> = {}
    let match: RegExpMatchArray | null

    // Twitch: twitch.tv/username
    match = url.match(/twitch\.tv\/([a-zA-Z0-9_]+)/i)
    if (match) streamingUpdate.twitch = match[1]

    // YouTube: youtube.com/@handle or youtube.com/channel/ID
    match = url.match(/youtube\.com\/@([a-zA-Z0-9_-]+)/i)
    if (match) streamingUpdate.youtube = match[1]
    if (!match) {
      match = url.match(/youtube\.com\/channel\/([a-zA-Z0-9_-]+)/i)
      if (match) streamingUpdate.youtube = match[1]
    }

    // Kick: kick.com/username
    match = url.match(/kick\.com\/([a-zA-Z0-9_]+)/i)
    if (match) streamingUpdate.kick = match[1]

    // TikTok: tiktok.com/@username
    match = url.match(/tiktok\.com\/@([a-zA-Z0-9_.]+)/i)
    if (match) streamingUpdate.tiktok = match[1]

    if (Object.keys(streamingUpdate).length > 0) {
      await setDoc(doc(db, 'users', uid, 'streaming', 'main'), streamingUpdate, { merge: true })
    }
  }

  const handleCreate = async (data: Partial<Link>) => {
    const ref = doc(collection(db, 'users', uid, 'links'))
    await setDoc(ref, { ...data, order: links.length, clicks: 0, isActive: true, createdAt: Timestamp.now() })
    if (data.url) await syncStreaming(data.url)
    await fetchLinks(); onSave()
  }

  const handleUpdate = async (data: Partial<Link>) => {
    if (!editing) return
    await updateDoc(doc(db, 'users', uid, 'links', editing.id), data)
    if (data.url) await syncStreaming(data.url)
    await fetchLinks(); setEditing(null); onSave()
  }

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'users', uid, 'links', id))
    setLinks(prev => prev.filter(l => l.id !== id)); onSave()
  }

  const handleToggle = async (id: string, active: boolean) => {
    await updateDoc(doc(db, 'users', uid, 'links', id), { isActive: active })
    setLinks(prev => prev.map(l => l.id === id ? { ...l, isActive: active } : l))
  }

  const handleReorder = async (reordered: Link[]) => {
    setLinks(reordered)
    const batch = writeBatch(db)
    reordered.forEach((l, i) => batch.update(doc(db, 'users', uid, 'links', l.id), { order: i }))
    await batch.commit()
  }

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-neon-purple border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-text-muted text-sm">{links.length} links</p>
        <Button variant="primary" size="sm" icon={<Plus size={16} />}
          onClick={() => { setEditing(null); setShowForm(true) }}>Add Link</Button>
      </div>

      {links.length === 0 ? (
        <Card variant="glass" className="text-center py-16">
          <Link2 size={40} className="mx-auto text-text-muted mb-3" />
          <p className="text-text-secondary mb-4">No links yet</p>
          <Button variant="neon" neonColor="lime" onClick={() => setShowForm(true)}>
            <Plus size={16} /> Add your first link
          </Button>
        </Card>
      ) : (
        <SortableLinkList links={links} onReorder={handleReorder}
          onEdit={l => { setEditing(l); setShowForm(true) }} onDelete={handleDelete} onToggle={handleToggle}
          livePlatforms={livePlatforms} onToggleLive={handleToggleLive} />
      )}

      {showForm && (
        <LinkForm link={editing} onSubmit={editing ? handleUpdate : handleCreate}
          onClose={() => { setShowForm(false); setEditing(null) }} />
      )}
    </div>
  )
}

// ─── Profile Tab ─────────────────────────────────────────────

const COLORS = ['#a855f7', '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#ef4444', '#3b82f6']

function ProfileTab({ uid, onSave }: { uid: string; onSave: () => void }) {
  const { refreshProfile } = useAuth()
  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [primaryColor, setPrimaryColor] = useState('#a855f7')
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [socialPosition, setSocialPosition] = useState<'top' | 'bottom'>('top')
  const [username, setUsername] = useState('')
  const [saving, setSaving] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [showSocialModal, setShowSocialModal] = useState(false)
  const [uploadingAvatar, setUploadingAvatar] = useState(false)
  const avatarInputRef = useRef<HTMLInputElement>(null)

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingAvatar(true)
    try {
      const url = await uploadImage(file, `users/${uid}/avatar`)
      setAvatarUrl(url)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploadingAvatar(false)
      e.target.value = ''
    }
  }

  useEffect(() => {
    getDoc(doc(db, 'users', uid, 'profile', 'main')).then(snap => {
      if (snap.exists()) {
        const d = snap.data()
        setDisplayName(d.displayName || ''); setBio(d.bio || '')
        setAvatarUrl(d.avatarUrl || ''); setPrimaryColor(d.primaryColor || '#a855f7')
        setUsername(d.username || ''); setSocialPosition(d.socialPosition || 'top')
        // Normalizar social links: agregar isActive si falta (backward compat)
        const raw = (d.socialLinks || []) as { platform: string; url: string; isActive?: boolean }[]
        setSocialLinks(raw.map((s, i) => ({ ...s, id: `${s.platform}-${i}`, isActive: s.isActive !== false })))
      }
      setLoaded(true)
    })
  }, [uid])

  const handleSave = async () => {
    setSaving(true)
    const linksToSave = socialLinks.filter(s => s.url.trim()).map(({ id: _id, ...rest }) => rest)
    await updateDoc(doc(db, 'users', uid, 'profile', 'main'), {
      displayName, bio, avatarUrl, primaryColor,
      socialLinks: linksToSave, socialPosition,
    })
    await refreshProfile()
    setSaving(false); onSave()
  }

  if (!loaded) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-neon-purple border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-6">
      {/* Username (read-only) */}
      <Card variant="glass">
        <label className="block text-sm text-text-secondary mb-1">Your Linkez URL</label>
        <div className="flex items-center gap-2">
          <span className="px-4 py-2.5 bg-surface rounded-lg border border-border text-neon-cyan text-sm font-mono flex-1">
            linkez.app/{username}
          </span>
          <a href={`/${username}`} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="sm" icon={<Eye size={14} />}>View</Button>
          </a>
        </div>
      </Card>

      {/* Avatar */}
      <Card variant="glass">
        <label className="block text-sm text-text-secondary mb-3">Profile Photo</label>
        <div className="flex items-center gap-4">
          {/* Clickable avatar with camera overlay */}
          <button
            type="button"
            onClick={() => avatarInputRef.current?.click()}
            className="relative group shrink-0"
            disabled={uploadingAvatar}
          >
            <Avatar src={avatarUrl} alt={displayName || 'You'} size="lg" ring="purple" />
            <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              {uploadingAvatar
                ? <Loader2 size={20} className="text-white animate-spin" />
                : <Camera size={20} className="text-white" />}
            </div>
          </button>
          <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />

          <div className="flex-1 space-y-2">
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              disabled={uploadingAvatar}
              className="w-full px-4 py-2.5 bg-surface hover:bg-surface-hover border border-border rounded-lg text-sm text-text-secondary flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {uploadingAvatar ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />}
              {uploadingAvatar ? 'Subiendo...' : 'Subir foto'}
            </button>
            <input type="url" value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)}
              className="w-full px-4 py-2.5 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary text-sm"
              placeholder="O pega una URL de imagen" />
          </div>
        </div>
      </Card>

      {/* Name & Bio */}
      <Card variant="glass">
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">Display Name</label>
            <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)}
              className="w-full px-4 py-2.5 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary"
              placeholder="Your Name" maxLength={50} />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">Bio ({bio.length}/200)</label>
            <textarea value={bio} onChange={e => setBio(e.target.value.slice(0, 200))}
              className="w-full h-20 px-4 py-2.5 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary resize-none"
              placeholder="Something about you..." maxLength={200} />
          </div>
        </div>
      </Card>

      {/* Accent color */}
      <Card variant="glass">
        <label className="block text-sm text-text-secondary mb-2">Accent Color</label>
        <div className="flex gap-3">
          {COLORS.map(c => (
            <button key={c} onClick={() => setPrimaryColor(c)}
              className={`w-9 h-9 rounded-full border-2 transition-all ${primaryColor === c ? 'border-white scale-110' : 'border-transparent'}`}
              style={{ backgroundColor: c }} />
          ))}
        </div>
      </Card>

      {/* Social icons */}
      <Card variant="glass">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Social icons</p>
            <p className="text-xs text-text-muted mt-0.5">
              {socialLinks.filter(s => s.isActive).length} activos · posición {socialPosition === 'top' ? 'arriba' : 'abajo'}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setShowSocialModal(true)}>
            Configurar
          </Button>
        </div>
        {socialLinks.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-border">
            {socialLinks.filter(s => s.isActive && s.url).slice(0, 6).map(s => (
              <div key={s.id} className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center"
                title={s.platform}>
                {(() => { const p = SOCIAL_PLATFORMS_PREVIEW[s.platform]; if (!p) return null; const Icon = p.icon; return <Icon size={16} style={{ color: p.color }} /> })()}
              </div>
            ))}
            {socialLinks.filter(s => s.isActive && s.url).length > 6 && (
              <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center text-xs text-text-muted">
                +{socialLinks.filter(s => s.isActive && s.url).length - 6}
              </div>
            )}
          </div>
        )}
      </Card>

      {showSocialModal && (
        <SocialIconsModal
          uid={uid}
          initialLinks={socialLinks}
          initialPosition={socialPosition}
          onClose={() => setShowSocialModal(false)}
          onSaved={(links, pos) => { setSocialLinks(links); setSocialPosition(pos) }}
        />
      )}

      <Button variant="primary" onClick={handleSave} loading={saving} className="w-full" icon={<Save size={16} />}>
        Save Profile
      </Button>
    </div>
  )
}

// ─── Analytics Tab ───────────────────────────────────────────

function AnalyticsTab({ uid }: { uid: string }) {
  const [data, setData] = useState<{ date: string; views: number; clicks: Record<string, number> }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDocs(query(collection(db, 'users', uid, 'analytics'), orderBy('date', 'desc'))).then(snap => {
      setData(snap.docs.slice(0, 30).map(d => d.data() as { date: string; views: number; clicks: Record<string, number> }))
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [uid])

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin" /></div>

  const totalViews = data.reduce((s, d) => s + (d.views || 0), 0)
  const totalClicks = data.reduce((s, d) => s + Object.values(d.clicks || {}).reduce((a, b) => a + b, 0), 0)

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Card variant="glass">
          <div className="flex items-center gap-3"><Eye size={20} className="text-neon-cyan" /><div><p className="text-2xl font-bold">{totalViews}</p><p className="text-xs text-text-muted">Views</p></div></div>
        </Card>
        <Card variant="glass">
          <div className="flex items-center gap-3"><MousePointerClick size={20} className="text-neon-lime" /><div><p className="text-2xl font-bold">{totalClicks}</p><p className="text-xs text-text-muted">Clicks</p></div></div>
        </Card>
      </div>
      <Card variant="glass">
        <h3 className="font-semibold mb-3 text-sm">Recent Days</h3>
        {data.length === 0 ? (
          <p className="text-text-muted text-sm text-center py-4">No data yet</p>
        ) : (
          <div className="space-y-2">
            {data.map(d => (
              <div key={d.date} className="flex items-center justify-between text-sm py-1.5 border-b border-border last:border-0">
                <span className="text-text-secondary font-mono">{d.date}</span>
                <div className="flex gap-4">
                  <span className="text-text-muted">{d.views || 0} views</span>
                  <span className="text-text-muted">{Object.values(d.clicks || {}).reduce((a, b) => a + b, 0)} clicks</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

// ─── Settings Tab (Delete Account) ───────────────────────────

function SettingsTab({ uid }: { uid: string }) {
  const { profile, deleteAccount, signOut } = useAuth()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const navigate = useNavigate()

  const handleDelete = async () => {
    setDeleting(true)
    try {
      // Delete username mapping
      if (profile?.username) {
        await deleteDoc(doc(db, 'usernames', profile.username))
      }

      // Delete user subcollections (links, analytics)
      const linksDocs = await getDocs(collection(db, 'users', uid, 'links'))
      const analyticsDocs = await getDocs(collection(db, 'users', uid, 'analytics'))
      const batch = writeBatch(db)
      linksDocs.docs.forEach(d => batch.delete(d.ref))
      analyticsDocs.docs.forEach(d => batch.delete(d.ref))
      batch.delete(doc(db, 'users', uid, 'profile', 'main'))
      batch.delete(doc(db, 'users', uid, 'streaming', 'main'))
      batch.delete(doc(db, 'users', uid, 'status', 'main'))
      await batch.commit()

      // Delete Firebase Auth account
      await deleteAccount()
      navigate('/')
    } catch (e) {
      console.error('Delete failed:', e)
      // If deleteUser fails (requires recent login), sign out instead
      await signOut()
      navigate('/')
    }
  }

  return (
    <div className="space-y-6">
      <Card variant="glass">
        <h3 className="font-semibold mb-2">Account</h3>
        <p className="text-sm text-text-muted mb-1">Email: {useAuth().user?.email}</p>
        {profile?.username && <p className="text-sm text-text-muted">Username: @{profile.username}</p>}
      </Card>

      <Card variant="glass" className="border border-error/20">
        <div className="flex items-center gap-3 mb-3">
          <AlertTriangle size={20} className="text-error" />
          <h3 className="font-semibold text-error">Danger Zone</h3>
        </div>
        <p className="text-sm text-text-muted mb-4">
          Permanently delete your account, all your links, and analytics. This cannot be undone.
        </p>

        {!confirmDelete ? (
          <Button variant="danger" onClick={() => setConfirmDelete(true)} icon={<Trash2 size={16} />}>
            Delete my account
          </Button>
        ) : (
          <div className="space-y-3">
            <p className="text-error text-sm font-medium">Are you absolutely sure?</p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setConfirmDelete(false)} className="flex-1">Cancel</Button>
              <Button variant="danger" onClick={handleDelete} loading={deleting} className="flex-1" icon={<Trash2 size={16} />}>
                Yes, delete everything
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
