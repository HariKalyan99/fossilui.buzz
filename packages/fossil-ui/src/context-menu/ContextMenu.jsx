import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { splitMotionProps, motionTimingStyle, presenceMs } from '../lib/animationTiming.js'
import { cn } from '../lib/cn.js'
import { getFocusable } from '../lib/focus.js'
import { computePointerPosition, fitContainedPanel, getOverflowClipRect } from '../lib/floatingPosition.js'
import { overlayMotionClasses, OVERLAY_DURATION } from '../lib/overlayMotion.js'
import { usePresence, useReducedMotion } from '../lib/motion.js'

export const CONTEXT_MENU_MOTIONS = ['wipe', 'rise']

/**
 * Right-click / long-press context menu.
 *
 * @param {object} props
 * @param {typeof CONTEXT_MENU_MOTIONS[number]} [props.motion]
 * @param {Array<{ value: string, label: import('react').ReactNode, disabled?: boolean, destructive?: boolean }>} [props.items]
 * @param {import('react').ReactNode} [props.children]
 * @param {(value: string, item: object) => void} [props.onSelect]
 * @param {boolean} [props.contained]
 */
export function ContextMenu(props) {
  const { rest, timing } = splitMotionProps(props)
  const {
    motion = 'wipe',
    items = [],
    children = 'Right-click me',
    onSelect,
    contained = false,
    className,
    ...dom
  } = rest

  const resolved = CONTEXT_MENU_MOTIONS.includes(motion) ? motion : 'wipe'
  const reduceMotion = useReducedMotion()
  const exitMs = reduceMotion ? 0 : presenceMs(timing.duration, timing.delay, OVERLAY_DURATION)
  const [open, setOpen] = useState(false)
  const { mounted, visible } = usePresence(open, exitMs)
  const motionClasses = overlayMotionClasses(resolved, 'overlays')
  const timingStyle = motionTimingStyle(timing)
  const menuId = useId()
  const rootRef = useRef(null)
  const menuRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  const [coords, setCoords] = useState({ top: 0, left: 0, strategy: 'fixed' })
  const [activeIndex, setActiveIndex] = useState(-1)
  const enabledItems = items.filter((item) => !item.disabled)

  const placeMenu = useCallback(() => {
    const menu = menuRef.current
    if (!menu) return
    const containerRect = contained ? rootRef.current?.getBoundingClientRect() ?? null : null
    const clipRect = contained ? getOverflowClipRect(rootRef.current) : null
    if (contained) fitContainedPanel(menu, clipRect)
    const next = computePointerPosition(
      pointerRef.current,
      { width: menu.offsetWidth, height: menu.offsetHeight },
      { contained, containerRect, clipRect },
    )
    setCoords((prev) =>
      prev.top === next.top && prev.left === next.left && prev.strategy === next.strategy ? prev : next,
    )
  }, [contained])

  const openAt = useCallback((clientX, clientY) => {
    pointerRef.current = { x: clientX, y: clientY }
    setCoords({ top: clientY, left: clientX, strategy: contained ? 'absolute' : 'fixed' })
    setActiveIndex(-1)
    setOpen(true)
  }, [contained])

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      const menu = document.getElementById(menuId)
      if (menu?.contains(event.target)) return
      setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (!enabledItems.length) return
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((i) => (i + 1) % enabledItems.length)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((i) => (i - 1 + enabledItems.length) % enabledItems.length)
      } else if (event.key === 'Home') {
        event.preventDefault()
        setActiveIndex(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        setActiveIndex(enabledItems.length - 1)
      } else if (event.key === 'Enter' && activeIndex >= 0) {
        event.preventDefault()
        const item = enabledItems[activeIndex]
        onSelect?.(item.value, item)
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, menuId, enabledItems, activeIndex, onSelect])

  useLayoutEffect(() => {
    if (!mounted) return
    placeMenu()
  }, [mounted, visible, placeMenu, items])

  useEffect(() => {
    if (!mounted) return undefined
    const onReposition = () => placeMenu()
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [mounted, placeMenu])

  useEffect(() => {
    if (!visible) return undefined
    const id = window.requestAnimationFrame(() => {
      const nodes = getFocusable(menuRef.current)
      ;(nodes[0] ?? menuRef.current)?.focus?.()
    })
    return () => window.cancelAnimationFrame(id)
  }, [visible])

  const menu = mounted ? (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      tabIndex={-1}
      aria-orientation="vertical"
      data-motion={resolved}
      style={{
        ...timingStyle,
        position: coords.strategy,
        top: coords.top,
        left: coords.left,
        zIndex: contained ? 30 : 9999,
      }}
      className={cn(
        'min-w-[11rem] max-w-[min(16rem,calc(100vw-1rem))] rounded-xl border border-neutral-200 bg-white p-1',
        'shadow-[0_16px_40px_-20px_rgba(15,23,42,0.45)]',
        motionClasses.transition,
        visible ? motionClasses.open : motionClasses.closed,
        className,
      )}
      {...dom}
    >
      {items.map((item) => {
        const enabledIndex = enabledItems.indexOf(item)
        const active = enabledIndex === activeIndex
        return (
          <button
            key={item.value}
            type="button"
            role="menuitem"
            disabled={item.disabled}
            tabIndex={-1}
            data-highlighted={active ? '' : undefined}
            onPointerEnter={() => {
              if (!item.disabled && enabledIndex >= 0) setActiveIndex(enabledIndex)
            }}
            onClick={() => {
              if (item.disabled) return
              onSelect?.(item.value, item)
              setOpen(false)
            }}
            className={cn(
              'flex w-full items-center rounded-lg px-2.5 py-1.5 text-left text-[13px] font-medium',
              'outline-none transition-colors',
              item.disabled && 'cursor-not-allowed opacity-40',
              !item.disabled && active && 'bg-neutral-100 text-neutral-900',
              !item.disabled && !active && 'text-neutral-700 hover:bg-neutral-50',
              item.destructive && !item.disabled && 'text-rose-600',
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  ) : null

  return (
    <div
      ref={rootRef}
      className={cn('relative inline-flex', contained && 'min-w-0')}
      onContextMenu={(event) => {
        event.preventDefault()
        openAt(event.clientX, event.clientY)
      }}
    >
      <div
        className={cn(
          'inline-flex min-h-16 min-w-[10rem] items-center justify-center rounded-xl border border-dashed border-neutral-300',
          'bg-neutral-50 px-4 text-[12.5px] text-neutral-500 select-none',
        )}
      >
        {children}
      </div>
      {contained ? menu : mounted && typeof document !== 'undefined' ? createPortal(menu, document.body) : null}
    </div>
  )
}

export function WipeContextMenu(props) {
  return <ContextMenu {...props} motion="wipe" />
}

export function RiseContextMenu(props) {
  return <ContextMenu {...props} motion="rise" />
}
