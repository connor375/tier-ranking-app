function Spinner({ label = 'Loading', className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 text-sm font-medium text-gray-600 ${className}`} role="status">
      <span
        aria-hidden="true"
        className="size-5 animate-spin rounded-full border-2 border-gray-300 border-t-brand-600"
      />
      <span>{label}</span>
    </div>
  )
}

export default Spinner
