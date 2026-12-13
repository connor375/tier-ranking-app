import { useEffect } from 'react'
import Button from './Button.jsx'

const layerClasses = {
  base: 'z-50',
  top: 'z-[60]',
}

function Modal({ isOpen, title, onClose, layer = 'base', children }) {
  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return
      if (layer === 'base' && document.querySelector('[data-modal-layer="top"]')) return
      onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, layer, onClose])

  if (!isOpen) return null

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-gray-950/40 p-4 backdrop-blur-sm ${layerClasses[layer] ?? layerClasses.base}`}
      data-modal-layer={layer}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-modal="true"
        className="w-full max-w-md rounded-xl border border-white/60 bg-white p-6 shadow-[var(--shadow-overlay)]"
        role="dialog"
        aria-label={title}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-gray-950">{title}</h2>
          <Button
            aria-label="Close dialog"
            variant="ghost"
            size="sm"
            className="size-8 px-0 text-xl leading-none"
            onClick={onClose}
          >
            &times;
          </Button>
        </div>
        {children}
      </section>
    </div>
  )
}

export default Modal