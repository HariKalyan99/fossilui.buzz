import { useId } from 'react'
import { createPortal } from 'react-dom'
import { splitMotionProps, motionTimingStyle } from '../lib/animationTiming.js'
import { cn } from '../lib/cn.js'
import { overlayMotionClasses } from '../lib/overlayMotion.js'
import { useControllableOpen, useFloatingOverlay } from '../lib/useFloatingOverlay.js'
import { useDialogFocus } from '../lib/useDialogFocus.js'

export const POPOVER_MOTIONS = ['pop', 'glow']
export const POPOVER_SIDES = ['top', 'bottom', 'left', 'right']
export const POPOVER_ALIGNMENTS = ['start', 'center', 'end']

/**
 * Rich content popover anchored to a trigger.
 *
 * @param {object} props
 * @param {typeof POPOVER_MOTIONS[number]} [props.motion]
 * @param {import('react').ReactNode} [props.trigger]
 * @param {import('react').ReactNode} [props.title]
 * @param {import('react').ReactNode} [props.children]
 * @param {boolean} [props.open]
 * @param {boolean} [props.defaultOpen]
 * @param {(open: boolean) => void} [props.onOpenChange]
 * @param {'top' | 'bottom' | 'left' | 'right'} [props.side]
 * @param {'start' | 'center' | 'end'} [props.align]
 * @param {boolean} [props.contained]
 */
export function Popover(props) {
  const { rest, timing } = splitMotionProps(props)
  const {
    motion = 'pop',
    trigger = 'Open',
    title,
    children,
    open,
    defaultOpen = false,
    onOpenChange,
    side = 'bottom',
    align = 'center',
    contained = false,
    className,
    ...dom
  } = rest

  const resolved = POPOVER_MOTIONS.includes(motion) ? motion : 'pop'
  const [isOpen, setIsOpen] = useControllableOpen(open, defaultOpen, onOpenChange)
  const motionClasses = overlayMotionClasses(resolved, 'overlays')
  const timingStyle = motionTimingStyle(timing)
  const panelId = useId()
  const titleId = useId()

  const { mounted, visible, coords, rootRef, triggerRef, panelRef, zIndex } = useFloatingOverlay({
    open: isOpen,
    onOpenChange: setIsOpen,
    side,
    align,
    offset: 8,
    contained,
    duration: timing.duration,
    delay: timing.delay,
  })

  useDialogFocus({
    active: visible,
    panelRef,
    returnRef: triggerRef,
    initial: 'first',
    trap: true,
  })

  const panel = mounted ? (
    <div
      ref={panelRef}
      id={panelId}
      role="dialog"
      aria-modal="false"
      aria-labelledby={title ? titleId : undefined}
      tabIndex={-1}
      data-motion={resolved}
      style={{
        ...timingStyle,
        position: coords.strategy,
        top: coords.top,
        left: coords.left,
        zIndex,
      }}
      className={cn(
        'w-[min(18rem,calc(100vw-1.5rem))] rounded-xl border border-neutral-200 bg-white p-3.5',
        'shadow-[0_16px_40px_-20px_rgba(15,23,42,0.45)]',
        motionClasses.transition,
        visible ? motionClasses.open : motionClasses.closed,
        className,
      )}
      {...dom}
    >
      {title ? (
        <p id={titleId} className="text-[13px] font-semibold text-neutral-900">
          {title}
        </p>
      ) : null}
      <div className={cn(title && 'mt-1.5', 'text-[12.5px] leading-relaxed text-neutral-600')}>
        {children}
      </div>
    </div>
  ) : null

  return (
    <div ref={rootRef} className={cn('relative inline-flex', contained && 'min-w-0')}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={mounted ? panelId : undefined}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'inline-flex min-h-9 items-center justify-center rounded-lg border border-neutral-200 bg-white px-3',
          'text-[13px] font-medium text-neutral-800 shadow-sm transition-colors',
          'hover:border-neutral-300 hover:bg-neutral-50',
        )}
      >
        {trigger}
      </button>
      {contained ? panel : mounted && typeof document !== 'undefined' ? createPortal(panel, document.body) : null}
    </div>
  )
}

export function PopPopover(props) {
  return <Popover {...props} motion="pop" />
}

export function GlowPopover(props) {
  return <Popover {...props} motion="glow" />
}
