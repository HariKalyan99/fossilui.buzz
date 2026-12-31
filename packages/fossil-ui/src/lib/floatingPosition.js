/**
 * Walk ancestors and return the intersection of overflow clipping boxes.
 * Contained overlays sit inside those boxes, so panels must stay within them.
 * Docs preview stages marked `data-contained-stage` also count, even when overflow is visible.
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
    const stage = node.hasAttribute?.('data-contained-stage')
    const clipX = stage || /^(hidden|clip|scroll|auto)$/.test(style.overflowX)
    const clipY = stage || /^(hidden|clip|scroll|auto)$/.test(style.overflowY)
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

/**
 * Shrink a contained panel so it can sit inside the clip/stage box.
 *
 * @param {HTMLElement | null | undefined} panel
 * @param {{ left: number, right: number } | null | undefined} clipRect
 */
export function fitContainedPanel(panel, clipRect) {
  if (!panel) return
  if (!clipRect) {
    panel.style.maxWidth = ''
    return
  }
  const max = Math.max(120, clipRect.right - clipRect.left - 16)
  panel.style.maxWidth = `${max}px`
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
    const boundTop = clipRect && Number.isFinite(clipRect.top) ? clipRect.top : 0
    const boundBottom = clipRect && Number.isFinite(clipRect.bottom) ? clipRect.bottom : viewH
    const spaceAbove = trigger.top - boundTop - pad
    const spaceBelow = boundBottom - trigger.bottom - pad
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
    const bounds = contained && clipRect
      ? clipRect
      : clipRect
        ? intersectBounds(viewBounds, clipRect)
        : viewBounds
    const maxLeft = Math.max(bounds.left, bounds.right - menu.width)
    const maxTop = Math.max(bounds.top, bounds.bottom - menu.height)
    left = Math.min(Math.max(bounds.left, left), maxLeft)
    top = Math.min(Math.max(bounds.top, top), maxTop)
  }

  // Contained panels are positioned against a trigger-sized root, so clamp to the
  // stage/clip box first, then convert into local coords.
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

/**
 * Place a pointer-anchored menu (context menu) so it stays in the viewport.
 * Prefers opening down-right from the pointer, then flips and clamps.
 *
 * @param {{ x: number, y: number }} pointer Viewport coordinates.
 * @param {{ width: number, height: number }} menu
 * @param {{ contained?: boolean, containerRect?: DOMRect | { left: number, top: number } | null, clipRect?: { left: number, top: number, right: number, bottom: number } | null }} [options]
 */
export function computePointerPosition(pointer, menu, options = {}) {
  const { contained = false, containerRect = null, clipRect = null } = options
  const pad = 8
  const viewW = typeof window !== 'undefined' ? window.innerWidth : 1024
  const viewH = typeof window !== 'undefined' ? window.innerHeight : 768

  const viewBounds = {
    left: pad,
    top: pad,
    right: viewW - pad,
    bottom: viewH - pad,
  }
  const bounds = contained && clipRect
    ? clipRect
    : clipRect
      ? intersectBounds(viewBounds, clipRect)
      : viewBounds

  let left = pointer.x
  let top = pointer.y
  if (left + menu.width > bounds.right) left = pointer.x - menu.width
  if (top + menu.height > bounds.bottom) top = pointer.y - menu.height
  const maxLeft = Math.max(bounds.left, bounds.right - menu.width)
  const maxTop = Math.max(bounds.top, bounds.bottom - menu.height)
  left = Math.min(Math.max(bounds.left, left), maxLeft)
  top = Math.min(Math.max(bounds.top, top), maxTop)

  if (contained && containerRect) {
    return {
      top: top - containerRect.top,
      left: left - containerRect.left,
      strategy: 'absolute',
    }
  }

  return { top, left, strategy: 'fixed' }
}
