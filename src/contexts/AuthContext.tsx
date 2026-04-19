import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup,
  createUserWithEmailAndPassword, GoogleAuthProvider, signOut as fbSignOut,
  deleteUser, type User,
} from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '@/config/firebase'

export interface UserProfile {
  username: string
  displayName: string
  bio: string
  avatarUrl: string
  primaryColor: string
  cardStyle: string
  socialLinks: { platform: string; url: string }[]
}

interface AuthCtx {
  user: User | null
  profile: UserProfile | null
  loading: boolean
  needsOnboarding: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  deleteAccount: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const Ctx = createContext<AuthCtx | null>(null)
const googleProvider = new GoogleAuthProvider()

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [needsOnboarding, setNeedsOnboarding] = useState(false)

  const fetchProfile = async (uid: string) => {
    const snap = await getDoc(doc(db, 'users', uid, 'profile', 'main'))
    if (snap.exists()) {
      setProfile(snap.data() as UserProfile)
      setNeedsOnboarding(false)
    } else {
      setProfile(null)
      setNeedsOnboarding(true)
    }
  }

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u)
      if (u) {
        await fetchProfile(u.uid).catch(() => setNeedsOnboarding(true))
      } else {
        setProfile(null)
        setNeedsOnboarding(false)
      }
      setLoading(false)
    })
  }, [])

  const value: AuthCtx = {
    user, profile, loading, needsOnboarding,
    signIn: async (email, pw) => { await signInWithEmailAndPassword(auth, email, pw) },
    signUp: async (email, pw) => { await createUserWithEmailAndPassword(auth, email, pw) },
    signInWithGoogle: async () => { await signInWithPopup(auth, googleProvider) },
    signOut: async () => { await fbSignOut(auth); setProfile(null) },
    deleteAccount: async () => {
      if (auth.currentUser) {
        await deleteUser(auth.currentUser)
        setProfile(null)
        setUser(null)
      }
    },
    refreshProfile: async () => { if (user) await fetchProfile(user.uid) },
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
