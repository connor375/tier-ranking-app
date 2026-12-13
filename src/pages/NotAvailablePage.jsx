import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

function NotAvailablePage({
  message = 'Page not found',
  linkTo = '/',
  linkLabel = 'Back to home',
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="flex w-full max-w-md flex-col items-center rounded-xl border border-gray-200 bg-white px-8 py-12 text-center shadow-[var(--shadow-card)]">
        <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-gray-100 text-gray-400" aria-hidden="true">
          <svg className="size-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-gray-800">{message}</h1>
        <Button as={Link} className="mt-6" variant="secondary" to={linkTo}>
          {linkLabel}
        </Button>
      </div>
    </main>
  )
}

export default NotAvailablePage