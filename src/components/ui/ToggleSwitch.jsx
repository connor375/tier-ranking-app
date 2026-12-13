import Button from './Button.jsx'

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <Button
      aria-checked={checked}
      className={`h-auto items-center gap-3 rounded-md border px-3 py-2 ${
        checked ? 'border-brand-500 bg-brand-50' : 'border-gray-300 bg-gray-50'
      }`}
      onClick={() => onChange(!checked)}
      role="switch"
    >
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <span
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-emerald-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </span>
    </Button>
  )
}

export default ToggleSwitch
