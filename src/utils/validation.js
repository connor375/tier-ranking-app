export function trimValue(value) {
  return value.trim()
}

export function isValidName(value, maxLength) {
  const trimmedValue = trimValue(value)
  return trimmedValue.length > 0 && trimmedValue.length <= maxLength
}