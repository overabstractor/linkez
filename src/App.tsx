import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { lazy, Suspense } from 'react'

const LandingPage = lazy(() => import('@/pages/LandingPage'))
const PublicProfile = lazy(() => import('@/pages/PublicProfile'))
const AdminPage = lazy(() => import('@/pages/AdminPage'))
const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'))

function Loader() {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-neon-purple border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading, needsOnboarding } = useAuth()
  if (loading) return <Loader />
  if (!user) return <Navigate to="/admin" replace />
  if (needsOnboarding) return <Navigate to="/onboarding" replace />
  return <>{children}</>
}

function OnboardingGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <Loader />
  if (!user) return <Navigate to="/admin" replace />
  return <>{children}</>
}

const router = createBrowserRouter([
  { path: '/', element: <Suspense fallback={<Loader />}><LandingPage /></Suspense> },
  { path: '/:username', element: <Suspense fallback={<Loader />}><PublicProfile /></Suspense> },
  { path: '/admin', element: <Suspense fallback={<Loader />}><AdminPage /></Suspense> },
  {
    path: '/onboarding',
    element: (
      <OnboardingGate>
        <Suspense fallback={<Loader />}><OnboardingPage /></Suspense>
      </OnboardingGate>
    ),
  },
])

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
