import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { computeFloatingPosition, fitContainedPanel, getOverflowClipRect } from './floatingPosition.js'
import { usePresence, useReducedMotion } from './motion.js'
import { presenceMs } from './animationTiming.js'
import { OVERLAY_DURATION } from './overlayMotion.js'
import { useControllableOpen } from './useControllable.js'

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Shared portal overlay: presence, floating position, outside click, Escape, scroll/resize.
 *
 * @param {object} options
 * @param {boolean} options.open
 * @param {(open: boolean) => void} [options.onOpenChange]
 * @param {'top' | 'bottom' | 'left' | 'right'} [options.side]
 * @param {'start' | 'center' | 'end'} [options.align]
 * @param {number} [options.offset]
 * @param {boolean} [options.contained]
 * @param {number} [options.duration]
 * @param {number} [options.delay]
 * @param {boolean} [options.closeOnOutside=true]
 * @param {boolean} [options.closeOnEscape=true]
 * @param {unknown} [options.measureKey] Re-run measure when this value changes.
 * @param {(triggerRect: DOMRect, panelRect: DOMRect) => void} [options.onMeasure]
 */
export function useFloatingOverlay({
  open,
  onOpenChange,
  side = 'bottom',
  align = 'center',
  offset = 8,
  contained = false,
  duration,
  delay,
  closeOnOutside = true,
  closeOnEscape = true,
  measureKey,
  onMeasure,
}) {
  const reduceMotion = useReducedMotion()
  const exitMs = reduceMotion ? 0 : presenceMs(duration, delay, OVERLAY_DURATION)
  const { mounted, visible } = usePresence(Boolean(open), exitMs)

  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const [coords, setCoords] = useState({ top: 0, left: 0, strategy: 'fixed' })

  const setOpen = useCallback(
    (next) => {
      onOpenChange?.(Boolean(next))
    },
    [onOpenChange],
  )

  const measure = useCallback(() => {
    const trigger = triggerRef.current
    const panel = panelRef.current
    if (!trigger || !panel) return
    const triggerRect = trigger.getBoundingClientRect()
    const panelRect = panel.getBoundingClientRect()
    onMeasure?.(triggerRect, panelRect)
    const containerRect = contained ? rootRef.current?.getBoundingClientRect() ?? null : null
    const clipRect = contained ? getOverflowClipRect(rootRef.current) : null
    if (contained) fitContainedPanel(panel, clipRect)
    // offsetWidth/Height ignore enter-scale transforms; getBoundingClientRect does not.
    setCoords(
      computeFloatingPosition(
        triggerRect,
        { width: panel.offsetWidth, height: panel.offsetHeight },
        { side, align, offset, contained, containerRect, clipRect },
      ),
    )
  }, [align, contained, offset, onMeasure, side])

  useIsoLayout(() => {
    if (!mounted) return
    measure()
  }, [mounted, measure, visible, measureKey])

  useEffect(() => {
    if (!mounted || contained) return undefined
    const onScroll = () => measure()
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onScroll)
    }
  }, [mounted, contained, measure])

  useEffect(() => {
    if (!open || !closeOnOutside) return undefined
    const onPointerDown = (event) => {
      const root = rootRef.current
      const panel = panelRef.current
      if (root?.contains(event.target) || panel?.contains(event.target)) return
      setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, closeOnOutside, setOpen])

  useEffect(() => {
    if (!open || !closeOnEscape) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus?.()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, closeOnEscape, setOpen])

  return {
    mounted,
    visible,
    coords,
    rootRef,
    triggerRef,
    panelRef,
    measure,
    setOpen,
    zIndex: contained ? 30 : 9999,
  }
}

export { useControllableOpen }
