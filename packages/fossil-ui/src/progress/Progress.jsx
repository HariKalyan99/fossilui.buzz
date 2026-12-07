import { useEffect, useState } from 'react'
import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const PROGRESS_MOTIONS = ['grow', 'stripe', 'indeterminate']

/**
 * Progress bar. `grow` fills to `value`. `stripe` adds a moving stripe. `indeterminate` ignores value.
 *
 * @param {object} props
 * @param {typeof PROGRESS_MOTIONS[number]} [props.motion]
 * @param {number} [props.value] 0–100 for determinate motions
 * @param {string} [props.label] Accessible name
 */
export function Progress(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'grow',
    value = 0,
    label = 'Progress',
    className,
    ...dom
  } = rest

  const resolved = PROGRESS_MOTIONS.includes(motion) ? motion : 'grow'
  const indeterminate = resolved === 'indeterminate'
  const clamped = Math.min(100, Math.max(0, Number(value) || 0))
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div
      className={cn('w-full min-w-[10rem] max-w-full', className)}
      style={style}
      data-motion={resolved}
      {...dom}
    >
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : 100}
        aria-valuenow={indeterminate ? undefined : Math.round(clamped)}
        className="relative h-2.5 w-full overflow-hidden rounded-full bg-neutral-200"
      >
        <div
          className={cn(
            'absolute inset-y-0 left-0 rounded-full bg-indigo-600',
            resolved === 'grow' &&
              'transition-[width] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,500ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none',
            resolved === 'stripe' && 'animate-fossil-stripe bg-[length:16px_16px] bg-[linear-gradient(45deg,rgba(255,255,255,0.28)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.28)_50%,rgba(255,255,255,0.28)_75%,transparent_75%,transparent)]',
            resolved === 'indeterminate' && 'animate-fossil-indeterminate w-1/3',
          )}
          style={
            indeterminate
              ? undefined
              : { width: mounted ? `${clamped}%` : '0%' }
          }
        />
      </div>
    </div>
  )
}

export function GrowProgress(props) {
  return <Progress {...props} motion="grow" />
}
export function StripeProgress(props) {
  return <Progress {...props} motion="stripe" />
}
export function IndeterminateProgress(props) {
  return <Progress {...props} motion="indeterminate" />
}
