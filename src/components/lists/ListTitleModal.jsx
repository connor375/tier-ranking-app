import Modal from '../ui/Modal.jsx'
import TextInputForm from '../ui/TextInputForm.jsx'
import { LIMITS } from '../../utils/constants.js'

function ListTitleModal({ title, initialValue = '', submitLabel = 'Save', onSubmit, onClose }) {
  return (
    <Modal isOpen={true} title={title} onClose={onClose}>
      <TextInputForm
        autoFocus
        initialValue={initialValue}
        maxLength={LIMITS.LIST_TITLE}
        onSubmit={onSubmit}
        placeholder="List title"
        submitLabel={submitLabel}
      />
    </Modal>
  )
}

export default ListTitleModal
