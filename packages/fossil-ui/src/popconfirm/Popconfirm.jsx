import { useId } from 'react'
import { createPortal } from 'react-dom'
import { splitMotionProps, motionTimingStyle } from '../lib/animationTiming.js'
import { cn } from '../lib/cn.js'
import { overlayMotionClasses } from '../lib/overlayMotion.js'
import { useControllableOpen, useFloatingOverlay } from '../lib/useFloatingOverlay.js'
import { useDialogFocus } from '../lib/useDialogFocus.js'

export const POPCONFIRM_MOTIONS = ['pulse', 'scale']
export const POPCONFIRM_SIDES = ['top', 'bottom', 'left', 'right']

/**
 * Inline confirm panel anchored to a trigger (not a full modal).
 *
 * @param {object} props
 * @param {typeof POPCONFIRM_MOTIONS[number]} [props.motion]
 * @param {import('react').ReactNode} [props.trigger]
 * @param {import('react').ReactNode} [props.title]
 * @param {import('react').ReactNode} [props.description]
 * @param {import('react').ReactNode} [props.confirmLabel]
 * @param {import('react').ReactNode} [props.cancelLabel]
 * @param {() => void} [props.onConfirm]
 * @param {() => void} [props.onCancel]
 * @param {boolean} [props.open]
 * @param {boolean} [props.defaultOpen]
 * @param {(open: boolean) => void} [props.onOpenChange]
 * @param {'top' | 'bottom' | 'left' | 'right'} [props.side]
 * @param {boolean} [props.contained]
 */
export function Popconfirm(props) {
  const { rest, timing } = splitMotionProps(props)
  const {
    motion = 'pulse',
    trigger = 'Delete',
    title = 'Are you sure?',
    description = 'This action cannot be undone.',
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    onConfirm,
    onCancel,
    open,
    defaultOpen = false,
    onOpenChange,
    side = 'top',
    contained = false,
    className,
    ...dom
  } = rest

  const resolved = POPCONFIRM_MOTIONS.includes(motion) ? motion : 'pulse'
  const [isOpen, setIsOpen] = useControllableOpen(open, defaultOpen, onOpenChange)
  const motionClasses = overlayMotionClasses(resolved, 'overlays')
  const timingStyle = motionTimingStyle(timing)
  const panelId = useId()
  const titleId = useId()
  const descId = useId()

  const { mounted, visible, coords, rootRef, triggerRef, panelRef, zIndex } = useFloatingOverlay({
    open: isOpen,
    onOpenChange: setIsOpen,
    side,
    align: 'center',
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

  const close = () => setIsOpen(false)

  const panel = mounted ? (
    <div
      ref={panelRef}
      id={panelId}
      role="alertdialog"
      aria-modal="false"
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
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
        'w-[min(16rem,calc(100vw-1.5rem))] rounded-xl border border-neutral-200 bg-white p-3.5',
        'shadow-[0_16px_40px_-20px_rgba(15,23,42,0.45)]',
        motionClasses.transition,
        visible ? motionClasses.open : motionClasses.closed,
        className,
      )}
      {...dom}
    >
      <p id={titleId} className="text-[13px] font-semibold text-neutral-900">
        {title}
      </p>
      {description ? (
        <p id={descId} className="mt-1 text-[12px] leading-relaxed text-neutral-500">
          {description}
        </p>
      ) : null}
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            onCancel?.()
            close()
          }}
          className="inline-flex min-h-8 items-center rounded-md px-2.5 text-[12px] font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm?.()
            close()
          }}
          className={cn(
            'inline-flex min-h-8 items-center rounded-md bg-rose-600 px-2.5 text-[12px] font-semibold text-white',
            'transition-colors hover:bg-rose-500',
            resolved === 'pulse' && 'motion-safe:animate-pulse',
          )}
        >
          {confirmLabel}
        </button>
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
          'inline-flex min-h-9 items-center justify-center rounded-lg border border-rose-200 bg-white px-3',
          'text-[13px] font-medium text-rose-700 shadow-sm transition-colors',
          'hover:border-rose-300 hover:bg-rose-50',
        )}
      >
        {trigger}
      </button>
      {contained ? panel : mounted && typeof document !== 'undefined' ? createPortal(panel, document.body) : null}
    </div>
  )
}

export function PulsePopconfirm(props) {
  return <Popconfirm {...props} motion="pulse" />
}

export function ScalePopconfirm(props) {
  return <Popconfirm {...props} motion="scale" />
}
