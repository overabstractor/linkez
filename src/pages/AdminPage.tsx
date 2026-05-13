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
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { SortableLinkList } from '@/components/dashboard/SortableLinkList'
import { LinkForm } from '@/components/dashboard/LinkForm'
import { SocialIconsModal, SOCIAL_PLATFORMS as SOCIAL_PLATFORMS_PREVIEW, type SocialLink } from '@/components/dashboard/SocialIconsModal'
import {
  Link2, User, LogOut, Plus, Save, Check, Trash2, Eye, MousePointerClick,
  BarChart3, Mail, AlertTriangle, Camera, Loader2, Settings,
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────

interface Link {
  id: string; title: string; url: string; icon?: string
  order: number; isActive: boolean; clicks: number; createdAt?: Date
}

type Tab = 'links' | 'profile' | 'analytics' | 'settings'

// ─── Spinner ─────────────────────────────────────────────────

function Spinner({ size = 8 }: { size?: number }) {
  return (
    <div className="flex justify-center py-12">
      <div
        className={`w-${size} h-${size} rounded-full animate-spin`}
        style={{ border: '2px solid var(--color-border)', borderTopColor: '#E8FF47' }}
      />
    </div>
  )
}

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
    <div className="min-h-screen bg-base flex">
      {/* ── Left brand panel ─────────── */}
      <div className="hidden lg:flex w-1/2 flex-col items-center justify-center relative overflow-hidden border-r border-border"
        style={{ background: 'var(--color-surface)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 40% 50%, rgba(168,85,247,0.08) 0%, transparent 65%)' }} />
        <div className="relative z-10 text-center px-12">
          <NeonText as="h1" color="purple" graffiti className="text-6xl mb-5 block">
            Linkez
          </NeonText>
          <p className="text-text-secondary text-lg max-w-xs mx-auto leading-relaxed">
            Your links, streams, and analytics — one page that's truly you.
          </p>
          <div className="mt-10 flex flex-col gap-3 text-left max-w-xs mx-auto">
            {[
              'One link for everything you create',
              'Real-time analytics & click tracking',
              'Live streaming status built-in',
            ].map(f => (
              <div key={f} className="flex items-center gap-3 text-sm text-text-secondary">
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#E8FF47' }} />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form panel ─────────── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-sm">
          <div className="lg:hidden text-center mb-8">
            <NeonText as="h1" color="purple" graffiti className="text-4xl">Linkez</NeonText>
          </div>

          <h2 className="font-graffiti text-2xl font-bold text-text-primary mb-1">
            {isRegister ? 'Create account' : 'Welcome back'}
          </h2>
          <p className="text-text-secondary text-sm mb-6">
            {isRegister ? 'Join creators on Linkez' : 'Sign in to your dashboard'}
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-error/10 border border-error/20 text-error text-sm flex items-center gap-2">
              <AlertTriangle size={14} /> {error}
            </div>
          )}

          {/* Google */}
          <button onClick={handleGoogle} disabled={loading}
            className="w-full py-3 rounded-xl border transition-all flex items-center justify-center gap-3 text-sm font-medium disabled:opacity-50 mb-4"
            style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>or continue with email</span>
            <div className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--color-text-secondary)' }}>Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border focus:outline-none text-sm transition-colors"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                onFocus={e => (e.target.style.borderColor = '#E8FF47')}
                onBlur={e => (e.target.style.borderColor = 'var(--color-border)')}
                placeholder="you@email.com" required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--color-text-secondary)' }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border focus:outline-none text-sm transition-colors"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}
                onFocus={e => (e.target.style.borderColor = '#E8FF47')}
                onBlur={e => (e.target.style.borderColor = 'var(--color-border)')}
                placeholder={isRegister ? 'Min 6 characters' : 'Password'} required />
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-1"
              style={{ background: '#E8FF47', color: '#070707' }}>
              {loading
                ? <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: '#07070740', borderTopColor: '#070707' }} />
                : <Mail size={15} />}
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm mt-4" style={{ color: 'var(--color-text-muted)' }}>
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => { setIsRegister(!isRegister); setError('') }}
              className="font-medium hover:underline" style={{ color: '#E8FF47' }}>
              {isRegister ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── Admin Page ───────────────────────────────────────────────

export default function AdminPage() {
  const { user, loading: authLoading, needsOnboarding } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!authLoading && user && needsOnboarding) navigate('/onboarding')
  }, [authLoading, user, needsOnboarding, navigate])

  if (authLoading) return (
    <div className="min-h-screen bg-base flex items-center justify-center">
      <div className="w-10 h-10 rounded-full animate-spin" style={{ border: '2px solid var(--color-border)', borderTopColor: '#E8FF47' }} />
    </div>
  )
  if (!user) return <LoginForm />
  if (needsOnboarding) return null

  return <AdminPanel />
}

// ─── Admin Panel ──────────────────────────────────────────────

const sectionLabels: Record<Tab, { title: string; desc: string }> = {
  links: { title: 'My Links', desc: 'Manage and reorder your links' },
  profile: { title: 'Profile', desc: 'Customize how you appear to visitors' },
  analytics: { title: 'Analytics', desc: 'Track your views and clicks' },
  settings: { title: 'Settings', desc: 'Account and danger zone' },
}

function AdminPanel() {
  const { user, profile, signOut } = useAuth()
  const uid = user!.uid
  const [tab, setTab] = useState<Tab>('links')
  const [toast, setToast] = useState('')

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 2500) }

  const tabs: { id: Tab; label: string; Icon: React.ElementType }[] = [
    { id: 'links',     label: 'Links',     Icon: Link2 },
    { id: 'profile',   label: 'Profile',   Icon: User },
    { id: 'analytics', label: 'Analytics', Icon: BarChart3 },
    { id: 'settings',  label: 'Settings',  Icon: Settings },
  ]

  const activeItemStyle = { background: 'var(--nav-active-bg)', color: 'var(--nav-active-color)' }

  return (
    <div className="min-h-screen bg-base flex">

      {/* ── Desktop Sidebar ──────────────────────────── */}
      <aside className="hidden md:flex w-60 shrink-0 flex-col fixed inset-y-0 left-0 z-20 border-r border-border"
        style={{ background: 'var(--color-surface)' }}>

        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-border shrink-0">
          <NeonText as="span" color="purple" graffiti className="text-xl tracking-tight">Linkez</NeonText>
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md"
            style={{ background: 'var(--nav-active-badge-bg)', color: 'var(--nav-active-color)' }}>
            admin
          </span>
        </div>

        {/* User info */}
        <div className="px-4 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <Avatar src={profile?.avatarUrl} alt={profile?.displayName || 'You'} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-text-primary truncate">
                {profile?.displayName || 'User'}
              </p>
              {profile?.username && (
                <p className="text-xs text-text-muted truncate">@{profile.username}</p>
              )}
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {tabs.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={tab === id ? activeItemStyle : { color: 'var(--color-text-muted)' }}
              onMouseEnter={e => { if (tab !== id) (e.currentTarget.style.background = 'var(--color-surface-hover)') }}
              onMouseLeave={e => { if (tab !== id) (e.currentTarget.style.background = 'transparent') }}>
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4 pt-3 border-t border-border shrink-0 space-y-0.5">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-xs text-text-muted">Theme</span>
            <ThemeToggle />
          </div>
          {profile?.username && (
            <a href={`/${profile.username}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all w-full">
              <Eye size={15} /> View profile
            </a>
          )}
          <button onClick={signOut}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-text-muted hover:text-error hover:bg-error/5 transition-all w-full">
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>

      {/* ── Main area (offset for sidebar) ───────────── */}
      <div className="flex-1 md:ml-60 flex flex-col min-w-0">

        {/* Mobile header */}
        <header className="md:hidden flex items-center justify-between px-4 h-14 border-b border-border sticky top-0 z-10"
          style={{ background: 'var(--color-surface)' }}>
          <NeonText as="span" color="purple" graffiti className="text-xl">Linkez</NeonText>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button onClick={signOut}
              className="p-1.5 rounded-lg text-text-muted hover:text-error hover:bg-surface-hover transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        </header>

        {/* Mobile tab bar */}
        <div className="md:hidden flex gap-1 px-3 py-2 border-b border-border overflow-x-auto"
          style={{ background: 'var(--color-base)' }}>
          {tabs.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all"
              style={tab === id ? activeItemStyle : { color: 'var(--color-text-muted)' }}>
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        {/* Section header */}
        <div className="px-6 pt-7 pb-1">
          <h1 className="font-graffiti text-xl font-bold text-text-primary">
            {sectionLabels[tab].title}
          </h1>
          <p className="text-text-muted text-sm mt-0.5">{sectionLabels[tab].desc}</p>
        </div>

        {/* Toast */}
        {toast && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-success/10 border border-success/20 text-success text-sm flex items-center gap-2 animate-drip">
            <Check size={15} /> {toast}
          </div>
        )}

        {/* Content */}
        <main className="flex-1 max-w-2xl px-6 py-5">
          {tab === 'links'     && <LinksTab uid={uid} onSave={() => showToast('Saved!')} />}
          {tab === 'profile'   && <ProfileTab uid={uid} onSave={() => showToast('Profile updated!')} />}
          {tab === 'analytics' && <AnalyticsTab uid={uid} />}
          {tab === 'settings'  && <SettingsTab uid={uid} />}
        </main>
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

  const syncStreaming = async (url: string) => {
    const streamingUpdate: Record<string, string> = {}
    let match: RegExpMatchArray | null

    match = url.match(/twitch\.tv\/([a-zA-Z0-9_]+)/i)
    if (match) streamingUpdate.twitch = match[1]

    match = url.match(/youtube\.com\/@([a-zA-Z0-9_-]+)/i)
    if (match) streamingUpdate.youtube = match[1]
    if (!match) {
      match = url.match(/youtube\.com\/channel\/([a-zA-Z0-9_-]+)/i)
      if (match) streamingUpdate.youtube = match[1]
    }

    match = url.match(/kick\.com\/([a-zA-Z0-9_]+)/i)
    if (match) streamingUpdate.kick = match[1]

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

  if (loading) return <Spinner />

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-text-muted text-sm">{links.length} link{links.length !== 1 ? 's' : ''}</p>
        <Button variant="primary" size="sm" icon={<Plus size={16} />}
          onClick={() => { setEditing(null); setShowForm(true) }}>
          Add Link
        </Button>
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

  if (!loaded) return <Spinner />

  const inputClass = "w-full px-4 py-2.5 rounded-xl border focus:outline-none text-text-primary text-sm transition-colors"
  const inputStyle = { background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }
  const inputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => (e.target.style.borderColor = '#E8FF47')
  const inputBlur  = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => (e.target.style.borderColor = 'var(--color-border)')

  return (
    <div className="space-y-5">
      {/* URL */}
      <Card variant="glass">
        <label className="block text-xs font-medium text-text-secondary mb-2">Your Linkez URL</label>
        <div className="flex items-center gap-2">
          <span className="px-4 py-2.5 rounded-xl border text-sm font-mono flex-1 truncate"
            style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-neon-cyan)' }}>
            linkez.app/{username}
          </span>
          <a href={`/${username}`} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="sm" icon={<Eye size={14} />}>View</Button>
          </a>
        </div>
      </Card>

      {/* Avatar */}
      <Card variant="glass">
        <label className="block text-xs font-medium text-text-secondary mb-3">Profile Photo</label>
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => avatarInputRef.current?.click()}
            className="relative group shrink-0" disabled={uploadingAvatar}>
            <Avatar src={avatarUrl} alt={displayName || 'You'} size="lg" ring="purple" />
            <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              {uploadingAvatar
                ? <Loader2 size={20} className="text-white animate-spin" />
                : <Camera size={20} className="text-white" />}
            </div>
          </button>
          <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />

          <div className="flex-1 space-y-2">
            <button type="button" onClick={() => avatarInputRef.current?.click()} disabled={uploadingAvatar}
              className="w-full px-4 py-2.5 rounded-xl border text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text-secondary)' }}>
              {uploadingAvatar ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />}
              {uploadingAvatar ? 'Uploading...' : 'Upload photo'}
            </button>
            <input type="url" value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)}
              className={inputClass} style={inputStyle}
              onFocus={inputFocus} onBlur={inputBlur}
              placeholder="Or paste an image URL" />
          </div>
        </div>
      </Card>

      {/* Name & Bio */}
      <Card variant="glass">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Display Name</label>
            <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)}
              className={inputClass} style={inputStyle} onFocus={inputFocus} onBlur={inputBlur}
              placeholder="Your Name" maxLength={50} />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Bio <span className="text-text-muted font-normal">({bio.length}/200)</span>
            </label>
            <textarea value={bio} onChange={e => setBio(e.target.value.slice(0, 200))}
              className="w-full h-24 px-4 py-3 rounded-xl border focus:outline-none text-sm resize-none transition-colors"
              style={inputStyle}
              onFocus={inputFocus} onBlur={inputBlur}
              placeholder="Something about you..." maxLength={200} />
          </div>
        </div>
      </Card>

      {/* Accent color */}
      <Card variant="glass">
        <label className="block text-xs font-medium text-text-secondary mb-3">Accent Color</label>
        <div className="flex gap-3 flex-wrap">
          {COLORS.map(c => (
            <button key={c} onClick={() => setPrimaryColor(c)}
              className={`w-9 h-9 rounded-full border-2 transition-all ${primaryColor === c ? 'scale-110' : 'border-transparent'}`}
              style={{ backgroundColor: c, ...(primaryColor === c ? { borderColor: 'var(--color-text-primary)' } : {}) }} />
          ))}
        </div>
      </Card>

      {/* Social icons */}
      <Card variant="glass">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-primary">Social icons</p>
            <p className="text-xs text-text-muted mt-0.5">
              {socialLinks.filter(s => s.isActive).length} active · position {socialPosition === 'top' ? 'top' : 'bottom'}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setShowSocialModal(true)}>Configure</Button>
        </div>
        {socialLinks.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-border">
            {socialLinks.filter(s => s.isActive && s.url).slice(0, 6).map(s => (
              <div key={s.id} className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center" title={s.platform}>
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
        <SocialIconsModal uid={uid} initialLinks={socialLinks} initialPosition={socialPosition}
          onClose={() => setShowSocialModal(false)}
          onSaved={(links, pos) => { setSocialLinks(links); setSocialPosition(pos) }} />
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
  const [linkTitles, setLinkTitles] = useState<Record<string, string>>({})
  const [socialPlatforms, setSocialPlatforms] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getDocs(query(collection(db, 'users', uid, 'analytics'), orderBy('date', 'desc'))),
      getDocs(collection(db, 'users', uid, 'links')),
      getDoc(doc(db, 'users', uid, 'profile', 'main')),
    ]).then(([analyticsSnap, linksSnap, profileSnap]) => {
      setData(analyticsSnap.docs.slice(0, 30).map(d => d.data() as { date: string; views: number; clicks: Record<string, number> }))

      const titles: Record<string, string> = {}
      linksSnap.docs.forEach(d => { titles[d.id] = (d.data() as { title?: string }).title || d.id })
      setLinkTitles(titles)

      const profile = profileSnap.data() as { socialLinks?: { platform: string; isActive?: boolean }[] } | undefined
      setSocialPlatforms(
        (profile?.socialLinks || []).filter(s => s.isActive !== false).map(s => s.platform.toLowerCase())
      )

      setLoading(false)
    }).catch(() => setLoading(false))
  }, [uid])

  if (loading) return <Spinner />

  const totalViews  = data.reduce((s, d) => s + (d.views || 0), 0)
  const totalClicks = data.reduce((s, d) => s + Object.values(d.clicks || {}).reduce((a, b) => a + b, 0), 0)
  const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0'

  // Aggregate all clicks across all 30 days into a single map
  const clicksByKey: Record<string, number> = {}
  for (const day of data) {
    for (const [key, count] of Object.entries(day.clicks || {})) {
      clicksByKey[key] = (clicksByKey[key] || 0) + count
    }
  }

  type BreakdownEntry = { label: string; clicks: number; type: 'link' | 'social' }
  const breakdown: BreakdownEntry[] = []

  for (const [id, title] of Object.entries(linkTitles)) {
    breakdown.push({ label: title, clicks: clicksByKey[id] || 0, type: 'link' })
  }

  for (const platform of socialPlatforms) {
    breakdown.push({
      label: platform.charAt(0).toUpperCase() + platform.slice(1),
      clicks: clicksByKey[`social_${platform}`] || 0,
      type: 'social',
    })
  }

  // Include orphaned keys (analytics data for deleted links/platforms)
  const knownKeys = new Set([
    ...Object.keys(linkTitles),
    ...socialPlatforms.map(p => `social_${p}`),
  ])
  for (const [key, clicks] of Object.entries(clicksByKey)) {
    if (!knownKeys.has(key) && clicks > 0) {
      const isSocial = key.startsWith('social_')
      breakdown.push({
        label: isSocial ? key.slice(7).charAt(0).toUpperCase() + key.slice(8) : key,
        clicks,
        type: isSocial ? 'social' : 'link',
      })
    }
  }

  breakdown.sort((a, b) => b.clicks - a.clicks)
  const maxClicks = Math.max(...breakdown.map(e => e.clicks), 1)
  const hasAnyClicks = breakdown.some(e => e.clicks > 0)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        <Card variant="glass">
          <div className="flex flex-col gap-1">
            <Eye size={18} className="text-neon-cyan mb-1" />
            <p className="text-2xl font-bold text-text-primary">{totalViews.toLocaleString()}</p>
            <p className="text-xs text-text-muted">Profile views</p>
          </div>
        </Card>
        <Card variant="glass">
          <div className="flex flex-col gap-1">
            <MousePointerClick size={18} className="text-neon-lime mb-1" />
            <p className="text-2xl font-bold text-text-primary">{totalClicks.toLocaleString()}</p>
            <p className="text-xs text-text-muted">Total clicks</p>
          </div>
        </Card>
        <Card variant="glass">
          <div className="flex flex-col gap-1">
            <BarChart3 size={18} className="text-neon-purple mb-1" />
            <p className="text-2xl font-bold text-text-primary">{ctr}%</p>
            <p className="text-xs text-text-muted">CTR</p>
          </div>
        </Card>
      </div>

      {hasAnyClicks && (
        <Card variant="glass">
          <h3 className="font-semibold text-sm text-text-primary mb-4">Clicks by source</h3>
          <div className="space-y-3">
            {breakdown.filter(e => e.clicks > 0).map((entry, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span
                      className="shrink-0 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                      style={entry.type === 'social'
                        ? { background: 'rgba(168,85,247,0.15)', color: '#a855f7' }
                        : { background: 'rgba(232,255,71,0.12)', color: '#E8FF47' }}
                    >
                      {entry.type === 'social' ? 'Social' : 'Link'}
                    </span>
                    <span className="text-xs text-text-secondary truncate">{entry.label}</span>
                  </div>
                  <span className="text-xs font-bold text-text-primary shrink-0 ml-3 tabular-nums">
                    {entry.clicks.toLocaleString()}
                  </span>
                </div>
                <div className="h-1 rounded-full" style={{ background: 'var(--surface-card-hover)' }}>
                  <div
                    className="h-1 rounded-full transition-all duration-500"
                    style={{
                      width: `${(entry.clicks / maxClicks) * 100}%`,
                      background: entry.type === 'social' ? '#a855f7' : '#E8FF47',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card variant="glass">
        <h3 className="font-semibold text-sm text-text-primary mb-4">Last 30 days</h3>
        {data.length === 0 ? (
          <p className="text-text-muted text-sm text-center py-6">No data yet — share your profile link to start tracking.</p>
        ) : (
          <div className="space-y-0">
            {data.map((d, i) => {
              const dayClicks = Object.values(d.clicks || {}).reduce((a, b) => a + b, 0)
              return (
                <div key={d.date}
                  className={`flex items-center justify-between text-sm py-2.5 ${i < data.length - 1 ? 'border-b border-border' : ''}`}>
                  <span className="text-text-secondary font-mono text-xs">{d.date}</span>
                  <div className="flex gap-5">
                    <span className="text-text-muted text-xs">{d.views || 0} views</span>
                    <span className="text-text-muted text-xs">{dayClicks} clicks</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}

// ─── Settings Tab ────────────────────────────────────────────

function SettingsTab({ uid }: { uid: string }) {
  const { profile, deleteAccount, signOut, user } = useAuth()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const navigate = useNavigate()

  const handleDelete = async () => {
    setDeleting(true)
    try {
      if (profile?.username) await deleteDoc(doc(db, 'usernames', profile.username))

      const linksDocs     = await getDocs(collection(db, 'users', uid, 'links'))
      const analyticsDocs = await getDocs(collection(db, 'users', uid, 'analytics'))
      const batch = writeBatch(db)
      linksDocs.docs.forEach(d => batch.delete(d.ref))
      analyticsDocs.docs.forEach(d => batch.delete(d.ref))
      batch.delete(doc(db, 'users', uid, 'profile', 'main'))
      batch.delete(doc(db, 'users', uid, 'streaming', 'main'))
      batch.delete(doc(db, 'users', uid, 'status', 'main'))
      await batch.commit()

      await deleteAccount()
      navigate('/')
    } catch (e) {
      console.error('Delete failed:', e)
      await signOut()
      navigate('/')
    }
  }

  return (
    <div className="space-y-5">
      <Card variant="glass">
        <h3 className="font-semibold text-sm text-text-primary mb-3">Account info</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-muted">Email</span>
            <span className="text-text-primary font-mono text-xs">{user?.email}</span>
          </div>
          {profile?.username && (
            <div className="flex justify-between">
              <span className="text-text-muted">Username</span>
              <span className="text-text-primary">@{profile.username}</span>
            </div>
          )}
        </div>
      </Card>

      <Card variant="glass" className="border border-error/20">
        <div className="flex items-center gap-3 mb-3">
          <AlertTriangle size={18} className="text-error" />
          <h3 className="font-semibold text-error text-sm">Danger Zone</h3>
        </div>
        <p className="text-sm text-text-muted mb-4">
          Permanently delete your account, all links, and analytics. This cannot be undone.
        </p>

        {!confirmDelete ? (
          <Button variant="danger" onClick={() => setConfirmDelete(true)} icon={<Trash2 size={15} />}>
            Delete my account
          </Button>
        ) : (
          <div className="space-y-3">
            <p className="text-error text-sm font-medium">Are you absolutely sure?</p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setConfirmDelete(false)} className="flex-1">Cancel</Button>
              <Button variant="danger" onClick={handleDelete} loading={deleting} className="flex-1" icon={<Trash2 size={15} />}>
                Yes, delete everything
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
