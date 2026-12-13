import { LIMITS } from '../../utils/constants.js'
import { useState } from 'react'
import Button from '../ui/Button.jsx'
import { inputClasses } from '../ui/Input.jsx'
import { isValidName, trimValue } from '../../utils/validation.js'

function AddItemForm({ onAddItem }) {
  const [value, setValue] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!isValidName(value, LIMITS.ITEM_NAME)) return
    onAddItem(trimValue(value))
    setValue('')
  }

  return (
    <form className="flex items-center gap-2" onSubmit={handleSubmit}>
      <input
        aria-label="Add an item"
        className={inputClasses}
        maxLength={LIMITS.ITEM_NAME}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Add an item"
        type="text"
        value={value}
      />
      <Button disabled={!isValidName(value, LIMITS.ITEM_NAME)} type="submit">
        Add
      </Button>
    </form>
  )
}

export default AddItemForm