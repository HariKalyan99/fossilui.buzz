import { describe, expect, it } from 'vitest'
import { computeFloatingPosition } from './floatingPosition.js'

function withViewport(width, height, run) {
  const previousWidth = window.innerWidth
  const previousHeight = window.innerHeight
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width })
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: height })
  try {
    run()
  } finally {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: previousWidth })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: previousHeight })
  }
}

describe('computeFloatingPosition', () => {
  it('keeps contained panels inside the viewport instead of the trigger root', () => {
    const trigger = { top: 200, bottom: 236, left: 164, right: 226, width: 62, height: 36 }
    const root = { top: 200, bottom: 236, left: 164, right: 226, width: 62, height: 36 }
    const menu = { width: 288, height: 77 }

    withViewport(390, 844, () => {
      const coords = computeFloatingPosition(trigger, menu, {
        side: 'bottom',
        align: 'center',
        offset: 8,
        contained: true,
        containerRect: root,
      })

      const viewportLeft = coords.left + root.left
      const viewportRight = viewportLeft + menu.width

      expect(coords.strategy).toBe('absolute')
      expect(viewportLeft).toBeGreaterThanOrEqual(8)
      expect(viewportRight).toBeLessThanOrEqual(390 - 8)
    })
  })

  it('keeps contained panels inside an overflow clip ancestor', () => {
    const trigger = { top: 200, bottom: 236, left: 129, right: 191, width: 62, height: 36 }
    const root = { top: 200, bottom: 236, left: 129, right: 191, width: 62, height: 36 }
    const menu = { width: 288, height: 77 }
    const clipRect = { left: 16, top: 0, right: 304, bottom: 568 }

    withViewport(320, 568, () => {
      const coords = computeFloatingPosition(trigger, menu, {
        side: 'top',
        align: 'center',
        offset: 8,
        contained: true,
        containerRect: root,
        clipRect,
      })

      const viewportLeft = coords.left + root.left
      const viewportRight = viewportLeft + menu.width

      expect(viewportLeft).toBeGreaterThanOrEqual(clipRect.left)
      expect(viewportRight).toBeLessThanOrEqual(clipRect.right)
    })
  })
})
