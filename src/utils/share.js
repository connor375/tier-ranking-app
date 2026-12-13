export function buildShareUrl(shareId, origin = window.location.origin) {
  return `${origin}/s/${shareId}`
}
