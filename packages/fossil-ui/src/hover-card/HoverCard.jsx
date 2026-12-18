import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { splitMotionProps, motionTimingStyle } from '../lib/animationTiming.js'
import { cn } from '../lib/cn.js'
import { overlayMotionClasses } from '../lib/overlayMotion.js'
import { useFloatingOverlay } from '../lib/useFloatingOverlay.js'
import { useReducedMotion } from '../lib/motion.js'

export const HOVER_CARD_MOTIONS = ['lift', 'grow']
export const HOVER_CARD_SIDES = ['top', 'bottom', 'left', 'right']

/**
 * Preview card on hover / focus (richer than Tooltip).
 *
 * @param {object} props
 * @param {typeof HOVER_CARD_MOTIONS[number]} [props.motion]
 * @param {import('react').ReactNode} [props.content]
 * @param {import('react').ReactElement | import('react').ReactNode} props.children
 * @param {'top' | 'bottom' | 'left' | 'right'} [props.side]
 * @param {number} [props.openDelay]
 * @param {number} [props.closeDelay]
 * @param {boolean} [props.contained]
 */
export function HoverCard(props) {
  const { rest, timing } = splitMotionProps(props)
  const {
    motion = 'lift',
    content,
    children,
    side = 'top',
    openDelay = 280,
    closeDelay = 120,
    contained = false,
    className,
    ...dom
  } = rest

  const resolved = HOVER_CARD_MOTIONS.includes(motion) ? motion : 'lift'
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const motionClasses = overlayMotionClasses(resolved, 'overlays')
  const timingStyle = motionTimingStyle(timing)
  const cardId = useId()
  const showTimer = useRef(0)
  const hideTimer = useRef(0)

  const { mounted, visible, coords, rootRef, triggerRef, panelRef, zIndex } = useFloatingOverlay({
    open,
    onOpenChange: setOpen,
    side,
    align: 'center',
    offset: 10,
    contained,
    duration: timing.duration,
    delay: timing.delay,
    closeOnOutside: true,
    closeOnEscape: true,
  })

  const show = () => {
    clearTimeout(hideTimer.current)
    clearTimeout(showTimer.current)
    if (reduceMotion) {
      setOpen(true)
      return
    }
    showTimer.current = window.setTimeout(() => setOpen(true), openDelay)
  }

  const hide = () => {
    clearTimeout(showTimer.current)
    clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setOpen(false), reduceMotion ? 0 : closeDelay)
  }

  useEffect(
    () => () => {
      clearTimeout(showTimer.current)
      clearTimeout(hideTimer.current)
    },
    [],
  )

  const card = mounted ? (
    <div
      ref={panelRef}
      id={cardId}
      role="dialog"
      aria-modal="false"
      data-motion={resolved}
      onPointerEnter={show}
      onPointerLeave={hide}
      style={{
        ...timingStyle,
        position: coords.strategy,
        top: coords.top,
        left: coords.left,
        zIndex,
      }}
      className={cn(
        'w-[min(17rem,calc(100vw-1.5rem))] rounded-xl border border-neutral-200 bg-white p-3.5',
        'shadow-[0_16px_40px_-20px_rgba(15,23,42,0.45)]',
        motionClasses.transition,
        visible ? motionClasses.open : motionClasses.closed,
        className,
      )}
      {...dom}
    >
      {content}
    </div>
  ) : null

  const child = isValidElement(children)
    ? cloneElement(children, {
        ref: (node) => {
          triggerRef.current = node
          const { ref } = children
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        },
        'aria-describedby': open ? cardId : undefined,
        onMouseEnter: (event) => {
          children.props.onMouseEnter?.(event)
          show()
        },
        onMouseLeave: (event) => {
          children.props.onMouseLeave?.(event)
          hide()
        },
        onFocus: (event) => {
          children.props.onFocus?.(event)
          show()
        },
        onBlur: (event) => {
          children.props.onBlur?.(event)
          hide()
        },
      })
    : (
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex min-h-9 items-center rounded-lg border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-800 shadow-sm"
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
      >
        {children}
      </button>
    )

  return (
    <div ref={rootRef} className={cn('relative inline-flex', contained && 'min-w-0')}>
      {child}
      {contained ? card : mounted && typeof document !== 'undefined' ? createPortal(card, document.body) : null}
    </div>
  )
}

export function LiftHoverCard(props) {
  return <HoverCard {...props} motion="lift" />
}

export function GrowHoverCard(props) {
  return <HoverCard {...props} motion="grow" />
}
