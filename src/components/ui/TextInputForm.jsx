import { useState } from 'react'
import { isValidName, trimValue } from '../../utils/validation.js'
import Button from './Button.jsx'
import { inputClasses } from './Input.jsx'

function TextInputForm({
  initialValue = '',
  maxLength,
  placeholder = '',
  submitLabel = 'Save',
  clearOnSubmit = false,
  autoFocus = false,
  onSubmit,
}) {
  const [value, setValue] = useState(initialValue)

  function handleSubmit(event) {
    event.preventDefault()
    if (!isValidName(value, maxLength)) return

    onSubmit(trimValue(value))
    if (clearOnSubmit) setValue('')
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <input
        aria-label={placeholder || submitLabel}
        autoFocus={autoFocus}
        className={inputClasses}
        maxLength={maxLength}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        type="text"
        value={value}
      />
      <div className="flex justify-end">
        <Button disabled={!isValidName(value, maxLength)} type="submit">
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}

export default TextInputForm