import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import Spinner from '../components/ui/Spinner.jsx'
import Button from '../components/ui/Button.jsx'

function LandingPage() {
  const { session, loading, signInWithGoogle } = useAuth()
  if (loading) return <main className="flex min-h-screen items-center justify-center"><Spinner /></main>
  if (session) return <Navigate to="/lists" replace />
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="flex max-w-md flex-col items-center gap-6 text-center">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-brand-600 text-xl font-bold text-white shadow-md">T</span>
          <h1 className="text-5xl font-bold tracking-tight text-gray-950">Tierly</h1>
        </div>
        <p className="text-lg text-gray-600">Build and share your perfect tier rankings.</p>
        <Button className="h-12 px-5" onClick={() => signInWithGoogle()}>
          <svg aria-hidden="true" className="mr-3 size-5" viewBox="0 0 18 18">
            <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.26-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.91c1.7-1.57 2.69-3.88 2.69-6.62z" />
            <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.8.54-1.83.86-3.05.86-2.35 0-4.34-1.58-5.05-3.71H.96v2.33A9 9 0 009 18z" />
            <path fill="#FBBC05" d="M3.95 10.71A5.41 5.41 0 013.67 9c0-.59.1-1.17.28-1.71V4.96H.96A9 9 0 000 9c0 1.45.35 2.82.96 4.04l2.99-2.33z" />
            <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.34l2.58-2.58A8.65 8.65 0 009 0 9 9 0 00.96 4.96l2.99 2.33C4.66 5.16 6.65 3.58 9 3.58z" />
          </svg>
          Sign in with Google
        </Button>
      </div>
    </main>
  )
}

export default LandingPage