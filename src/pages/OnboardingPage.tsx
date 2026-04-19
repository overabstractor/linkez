import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { doc, getDoc, setDoc, writeBatch } from 'firebase/firestore'
import { db } from '@/config/firebase'
import { NeonText } from '@/components/common/NeonText'
import { Button } from '@/components/common/Button'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function OnboardingPage() {
  const { user, refreshProfile } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [available, setAvailable] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const checkUsername = async (val: string) => {
    const clean = val.toLowerCase().replace(/[^a-z0-9_-]/g, '')
    setUsername(clean)
    if (clean.length < 3) { setAvailable(null); return }
    const snap = await getDoc(doc(db, 'usernames', clean))
    setAvailable(!snap.exists())
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !available || !username || !displayName.trim()) return
    setLoading(true)
    setError('')
    try {
      const batch = writeBatch(db)
      batch.set(doc(db, 'users', user.uid, 'profile', 'main'), {
        username,
        displayName: displayName.trim(),
        bio: '',
        avatarUrl: '',
        primaryColor: '#a855f7',
        cardStyle: 'graffiti',
        socialLinks: [],
      })
      batch.set(doc(db, 'usernames', username), { uid: user.uid })
      await batch.commit()
      await refreshProfile()
      navigate('/admin')
    } catch {
      setError('Failed to create profile. Try a different username.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Sparkles size={36} className="text-neon-purple mx-auto mb-3" />
          <NeonText as="h1" color="purple" graffiti className="text-3xl mb-2">Welcome to Linkez</NeonText>
          <p className="text-text-secondary">Set up your profile to get started</p>
        </div>

        <div className="glass rounded-2xl p-8">
          {error && <p className="text-error text-sm mb-4 text-center">{error}</p>}

          <form onSubmit={handleCreate} className="space-y-5">
            <div>
              <label className="block text-sm text-text-secondary mb-1.5">Choose your username</label>
              <div className="flex items-center gap-2 px-4 py-3 bg-surface rounded-lg border border-border focus-within:border-neon-purple transition-colors">
                <span className="text-text-muted text-sm shrink-0">linkez.app/</span>
                <input type="text" value={username} onChange={e => checkUsername(e.target.value)}
                  className="flex-1 bg-transparent focus:outline-none text-text-primary"
                  placeholder="yourname" autoFocus maxLength={30} />
              </div>
              {username.length >= 3 && available !== null && (
                <p className={`text-xs mt-1.5 ${available ? 'text-success' : 'text-error'}`}>
                  {available ? 'Available!' : 'Already taken'}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-1.5">Display name</label>
              <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 bg-surface rounded-lg border border-border focus:border-neon-purple focus:outline-none text-text-primary"
                placeholder="How you want to be called" maxLength={50} required />
            </div>

            <Button variant="primary" type="submit" loading={loading} className="w-full"
              disabled={!available || !displayName.trim() || username.length < 3}
              icon={<ArrowRight size={16} />}>
              Create my Linkez
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
