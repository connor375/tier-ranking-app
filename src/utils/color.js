export function getReadableTextColor(hex) {
  const normalized = String(hex ?? '').replace('#', '').trim()
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return '#111827'

  const channels = [0, 2, 4].map((offset) => {
    const value = parseInt(normalized.slice(offset, offset + 2), 16) / 255
    return value <= 0.03928
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  return luminance > 0.179 ? '#111827' : '#ffffff'
}
