import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { lazy, Suspense } from 'react'

const LandingPage    = lazy(() => import('@/pages/LandingPage'))
const PublicProfile  = lazy(() => import('@/pages/PublicProfile'))
const AdminPage      = lazy(() => import('@/pages/AdminPage'))
const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'))

function Loader() {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center">
      <div
        className="w-9 h-9 rounded-full animate-spin"
        style={{
          border: '2px solid var(--color-border)',
          borderTopColor: '#E8FF47',
        }}
      />
    </div>
  )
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
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  )
}
