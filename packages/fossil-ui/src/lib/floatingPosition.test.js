import { describe, expect, it } from 'vitest'
import { computeFloatingPosition, computePointerPosition } from './floatingPosition.js'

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

  it('keeps the preferred contained side when the stage has room below the trigger', () => {
    const trigger = { top: 520, bottom: 556, left: 140, right: 202, width: 62, height: 36 }
    const root = { top: 520, bottom: 556, left: 140, right: 202, width: 62, height: 36 }
    const menu = { width: 176, height: 154 }
    const clipRect = { left: 33, top: 500, right: 287, bottom: 820 }

    withViewport(320, 720, () => {
      const coords = computeFloatingPosition(trigger, menu, {
        side: 'bottom',
        align: 'center',
        offset: 8,
        contained: true,
        containerRect: root,
        clipRect,
      })

      expect(coords.top).toBe(556 + 8 - root.top)
    })
  })
})

describe('computePointerPosition', () => {
  it('flips a context menu left when it would leave a 320px viewport', () => {
    const menu = { width: 176, height: 136 }
    withViewport(320, 720, () => {
      const coords = computePointerPosition({ x: 210, y: 180 }, menu)
      expect(coords.strategy).toBe('fixed')
      expect(coords.left).toBeGreaterThanOrEqual(8)
      expect(coords.left + menu.width).toBeLessThanOrEqual(320 - 8)
    })
  })

  it('keeps contained pointer menus inside the viewport', () => {
    const root = { top: 160, left: 48 }
    const menu = { width: 176, height: 136 }
    withViewport(320, 720, () => {
      const coords = computePointerPosition(
        { x: 200, y: 190 },
        menu,
        { contained: true, containerRect: root },
      )
      const viewportLeft = coords.left + root.left
      expect(coords.strategy).toBe('absolute')
      expect(viewportLeft).toBeGreaterThanOrEqual(8)
      expect(viewportLeft + menu.width).toBeLessThanOrEqual(320 - 8)
    })
  })
})
