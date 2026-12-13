import Modal from '../ui/Modal.jsx'
import { LIMITS } from '../../utils/constants.js'
import { useState } from 'react'
import Button from '../ui/Button.jsx'
import { inputClasses } from '../ui/Input.jsx'
import ColorPalette from './ColorPalette.jsx'

function EditTierModal({ tier, onSave, onClose }) {
  const [name, setName] = useState(tier.name)
  const [color, setColor] = useState(tier.color)

  return (
    <Modal isOpen={true} title="Edit tier" onClose={onClose}>
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault()
          if (!name.trim()) return
          onSave(tier.id, { name: name.trim(), color })
        }}
      >
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-700">Name</span>
          <input
            className={inputClasses}
            maxLength={LIMITS.TIER_NAME}
            onChange={(event) => setName(event.target.value)}
            value={name}
          />
        </label>
        <div>
          <span className="mb-2 block text-sm font-medium text-gray-700">Color</span>
          <ColorPalette value={color} onChange={setColor} />
        </div>
        <div className="flex justify-end">
          <Button disabled={!name.trim()} type="submit">
            Save
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default EditTierModal
