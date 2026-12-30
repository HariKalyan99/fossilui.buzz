/**
 * Walk ancestors and return the intersection of overflow clipping boxes.
 * Contained overlays sit inside those boxes, so panels must stay within them.
 *
 * @param {Element | null | undefined} element
 * @returns {{ left: number, top: number, right: number, bottom: number } | null}
 */
export function getOverflowClipRect(element) {
  if (typeof window === 'undefined' || !element) return null

  let left = -Infinity
  let top = -Infinity
  let right = Infinity
  let bottom = Infinity
  let found = false
  let node = element.parentElement

  while (node && node !== document.documentElement) {
    const style = window.getComputedStyle(node)
    const clipX = /^(hidden|clip|scroll|auto)$/.test(style.overflowX)
    const clipY = /^(hidden|clip|scroll|auto)$/.test(style.overflowY)
    if (clipX || clipY) {
      const rect = node.getBoundingClientRect()
      found = true
      if (clipX) {
        left = Math.max(left, rect.left)
        right = Math.min(right, rect.right)
      }
      if (clipY) {
        top = Math.max(top, rect.top)
        bottom = Math.min(bottom, rect.bottom)
      }
    }
    node = node.parentElement
  }

  if (!found) return null
  return {
    left: Number.isFinite(left) ? left : 0,
    top: Number.isFinite(top) ? top : 0,
    right: Number.isFinite(right) ? right : window.innerWidth,
    bottom: Number.isFinite(bottom) ? bottom : window.innerHeight,
  }
}

function intersectBounds(a, b) {
  return {
    left: Math.max(a.left, b.left),
    top: Math.max(a.top, b.top),
    right: Math.min(a.right, b.right),
    bottom: Math.min(a.bottom, b.bottom),
  }
}

/**
 * @param {DOMRect} trigger
 * @param {{ width: number, height: number }} menu
 * @param {{ side?: 'top' | 'bottom' | 'left' | 'right', align?: 'start' | 'center' | 'end', offset?: number, contained?: boolean, containerRect?: DOMRect | null, clipRect?: { left: number, top: number, right: number, bottom: number } | null }} options
 */
export function computeFloatingPosition(trigger, menu, options = {}) {
  const {
    side = 'bottom',
    align = 'start',
    offset = 6,
    contained = false,
    containerRect = null,
    clipRect = null,
  } = options

  const pad = 8
  const viewW = typeof window !== 'undefined' ? window.innerWidth : 1024
  const viewH = typeof window !== 'undefined' ? window.innerHeight : 768

  let top = 0
  let left = 0

  if (side === 'bottom') {
    top = trigger.bottom + offset
    if (align === 'start') left = trigger.left
    else if (align === 'end') left = trigger.right - menu.width
    else left = trigger.left + trigger.width / 2 - menu.width / 2
  } else if (side === 'top') {
    top = trigger.top - menu.height - offset
    if (align === 'start') left = trigger.left
    else if (align === 'end') left = trigger.right - menu.width
    else left = trigger.left + trigger.width / 2 - menu.width / 2
  } else if (side === 'left') {
    left = trigger.left - menu.width - offset
    top = trigger.top + trigger.height / 2 - menu.height / 2
  } else {
    left = trigger.right + offset
    top = trigger.top + trigger.height / 2 - menu.height / 2
  }

  const flipTopBottom = () => {
    if (side !== 'top' && side !== 'bottom') return
    const spaceAbove = trigger.top - pad
    const spaceBelow = viewH - trigger.bottom - pad
    const preferTop = side === 'top'
    const fitsPreferred = preferTop ? spaceAbove >= menu.height + offset : spaceBelow >= menu.height + offset
    const fitsFlip = preferTop ? spaceBelow >= menu.height + offset : spaceAbove >= menu.height + offset
    if (!fitsPreferred && fitsFlip) {
      top = preferTop ? trigger.bottom + offset : trigger.top - menu.height - offset
      if (side === 'bottom' || side === 'top') {
        if (align === 'start') left = trigger.left
        else if (align === 'end') left = trigger.right - menu.width
        else left = trigger.left + trigger.width / 2 - menu.width / 2
      }
    }
  }

  const clampToBounds = () => {
    const viewBounds = {
      left: pad,
      top: pad,
      right: viewW - pad,
      bottom: viewH - pad,
    }
    const bounds = clipRect ? intersectBounds(viewBounds, clipRect) : viewBounds
    const maxLeft = Math.max(bounds.left, bounds.right - menu.width)
    const maxTop = Math.max(bounds.top, bounds.bottom - menu.height)
    left = Math.min(Math.max(bounds.left, left), maxLeft)
    top = Math.min(Math.max(bounds.top, top), maxTop)
  }

  // Contained panels are positioned against a trigger-sized root, so clamp to the
  // viewport (and any overflow clip ancestor) first, then convert into local coords.
  if (contained && containerRect) {
    flipTopBottom()
    clampToBounds()
    return {
      top: top - containerRect.top,
      left: left - containerRect.left,
      strategy: 'absolute',
    }
  }

  flipTopBottom()
  clampToBounds()

  return { top, left, strategy: 'fixed' }
}
