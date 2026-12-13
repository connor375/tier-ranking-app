import { Link } from 'react-router-dom'
import Modal from '../ui/Modal.jsx'
import ToggleSwitch from '../ui/ToggleSwitch.jsx'
import useCopyToClipboard from '../../hooks/useCopyToClipboard.js'
import { buildShareUrl } from '../../utils/share.js'
import Button from '../ui/Button.jsx'
import { inputClasses } from '../ui/Input.jsx'

function ShareModal({ shareId, isShared, onToggle, onClose }) {
  const { copied, error, copy } = useCopyToClipboard()
  const shareUrl = buildShareUrl(shareId)

  return (
    <Modal isOpen={true} title="Share" onClose={onClose}>
      <div className="space-y-5">
        <ToggleSwitch checked={isShared} label="Enable sharing" onChange={onToggle} />

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-700">Link</span>
          <input
            className={`${inputClasses} ${isShared ? '' : 'bg-gray-100 text-gray-500'}`}
            readOnly
            type="text"
            value={shareUrl}
            disabled={!isShared}
          />
        </label>

        <div className="flex items-center justify-between gap-3">
          <Button
            disabled={!isShared}
            onClick={() => copy(shareUrl)}
          >
            {copied ? 'Copied!' : error ? "Couldn't copy" : 'Copy to clipboard'}
          </Button>

          {isShared ? (
            <Link
              className="text-sm font-medium text-sky-700 hover:text-sky-800"
              onClick={onClose}
              to={`/s/${shareId}`}
            >
              Open
            </Link>
          ) : null}
        </div>
      </div>
    </Modal>
  )
}

export default ShareModal
