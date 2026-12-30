const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * @param {HTMLElement | null | undefined} root
 * @returns {HTMLElement[]}
 */
export function getFocusable(root) {
  if (!root) return []
  return [...root.querySelectorAll(FOCUSABLE)].filter(
    (node) => !node.hasAttribute('disabled') && node.getAttribute('aria-hidden') !== 'true',
  )
}

/**
 * Keep Tab / Shift+Tab inside `root`.
 *
 * @param {KeyboardEvent} event
 * @param {HTMLElement | null | undefined} root
 */
export function trapTabKey(event, root) {
  if (event.key !== 'Tab' || !root) return
  const nodes = getFocusable(root)
  if (!nodes.length) {
    event.preventDefault()
    root.focus?.()
    return
  }
  const first = nodes[0]
  const last = nodes[nodes.length - 1]
  const active = document.activeElement
  if (event.shiftKey && (active === first || !root.contains(active))) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && (active === last || !root.contains(active))) {
    event.preventDefault()
    first.focus()
  }
}
