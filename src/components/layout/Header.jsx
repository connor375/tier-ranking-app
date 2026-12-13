import { Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.js'
import Button from '../ui/Button.jsx'

function Header({ children }) {
  const { user, signOut } = useAuth()
  const metadata = user?.user_metadata ?? {}
  const name = metadata.full_name ?? metadata.name ?? user?.email ?? ''
  const avatar = metadata.avatar_url ?? metadata.picture
  const initial = name.trim().charAt(0).toUpperCase()
  return (
    <header className="border-b border-gray-200 bg-white shadow-[0_1px_8px_rgb(15_23_42_/_0.04)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-6">
        <Link className="flex items-center gap-2 text-lg font-bold text-gray-950 outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4" to="/">
          <span className="flex size-8 items-center justify-center rounded-md bg-brand-600 text-sm text-white">T</span>
          Tierly
        </Link>
        {children}
        {user ? (
          <div className="ml-auto flex items-center gap-3">
            {avatar ? (
              <img alt="" className="size-8 rounded-full object-cover" src={avatar} />
            ) : (
              <span className="flex size-8 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700">
                {initial}
              </span>
            )}
            <span className="text-sm font-medium text-gray-700">{name}</span>
            <Button variant="secondary" size="sm" onClick={() => signOut()}>
              Sign out
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  )
}

export default Header