import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const EMPTY_MOTIONS = ['pulse']

/**
 * Quiet empty / no-results block with a pulsing icon well.
 *
 * @param {object} props
 * @param {typeof EMPTY_MOTIONS[number]} [props.motion]
 * @param {import('react').ReactNode} [props.title]
 * @param {import('react').ReactNode} [props.description]
 * @param {import('react').ReactNode} [props.icon]
 * @param {import('react').ReactNode} [props.action]
 */
export function Empty(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'pulse',
    title = 'Nothing here yet',
    description = 'Try a different filter or check back soon.',
    icon,
    action,
    className,
    ...dom
  } = rest

  const resolved = EMPTY_MOTIONS.includes(motion) ? motion : 'pulse'

  return (
    <div
      role="status"
      className={cn(
        'flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/80 px-6 py-8 text-center',
        className,
      )}
      style={style}
      data-motion={resolved}
      {...dom}
    >
      <div
        className={cn(
          'flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600',
          resolved === 'pulse' && 'motion-safe:animate-pulse',
        )}
        aria-hidden
      >
        {icon ?? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M4 7h16M4 12h10M4 17h7" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-sm font-semibold text-neutral-900">{title}</p>
        {description ? <p className="text-xs leading-relaxed text-neutral-500">{description}</p> : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  )
}

export function PulseEmpty(props) {
  return <Empty {...props} motion="pulse" />
}
