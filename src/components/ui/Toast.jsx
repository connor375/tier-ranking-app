import Button from './Button.jsx'

function Toast({ message = '', onRetry = () => {}, onDismiss = () => {} }) {
  if (!message) return null

  return (
    <div
      className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 rounded-xl bg-gray-950 px-4 py-3 text-white shadow-[var(--shadow-overlay)]"
      role="status"
    >
      <span className="text-sm font-medium">{message}</span>
      <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 active:bg-white/15" onClick={onRetry}>
        Retry
      </Button>
      <Button
        aria-label="Dismiss"
        variant="ghost"
        size="sm"
        className="size-7 px-0 text-lg text-gray-300 hover:bg-white/10 hover:text-white"
        onClick={onDismiss}
      >
        &times;
      </Button>
    </div>
  )
}

export default Toast
