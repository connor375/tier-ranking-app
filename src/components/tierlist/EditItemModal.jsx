import { useState } from 'react'
import { LIMITS } from '../../utils/constants.js'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'
import Modal from '../ui/Modal.jsx'
import TextInputForm from '../ui/TextInputForm.jsx'
import Button from '../ui/Button.jsx'

function EditItemModal({ item, onSave, onDelete, onClose }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  function handleClose() {
    setIsConfirmingDelete(false)
    onClose()
  }

  function handleConfirmDelete() {
    if (item) onDelete(item.id)
    setIsConfirmingDelete(false)
  }

  return (
    <>
      <Modal isOpen={item !== null} title="Edit item" onClose={handleClose}>
        {item && (
          <div className="space-y-5">
            <TextInputForm
              key={item.id}
              initialValue={item.name}
              maxLength={LIMITS.ITEM_NAME}
              placeholder="Item name"
              submitLabel="Save"
              autoFocus
              onSubmit={(name) => onSave(item.id, name)}
            />
            <div className="border-t border-gray-200 pt-4">
              <Button
                variant="danger"
                onClick={() => setIsConfirmingDelete(true)}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
      <ConfirmDialog
        isOpen={isConfirmingDelete}
        title="Delete item?"
        message={`Delete “${item?.name ?? ''}”? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsConfirmingDelete(false)}
      />
    </>
  )
}

export default EditItemModal