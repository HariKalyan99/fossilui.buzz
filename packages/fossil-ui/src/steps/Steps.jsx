import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'
import { useControllable } from '../lib/useControllable.js'

export const STEPS_MOTIONS = ['pulse', 'glow', 'scale', 'line']

const DEFAULT_ITEMS = [
  { title: 'Account', description: 'Create a login' },
  { title: 'Profile', description: 'Add your details' },
  { title: 'Review', description: 'Confirm and ship' },
]

function normalizeItems(items) {
  const list = Array.isArray(items) && items.length > 0 ? items : DEFAULT_ITEMS
  return list.map((item, index) => {
    if (typeof item === 'string') return { title: item, description: undefined }
    return {
      title: item?.title ?? `Step ${index + 1}`,
      description: item?.description,
    }
  })
}

/**
 * Ordered progress through a short flow.
 * `pulse` breathes the current step. `glow` rings it.
 * `scale` enlarges the current step. `line` fills the connector in indigo.
 *
 * @param {object} props
 * @param {typeof STEPS_MOTIONS[number]} [props.motion]
 * @param {Array<string | { title: string, description?: string }>} [props.items]
 * @param {number} [props.current] 1-based current step
 * @param {number} [props.defaultCurrent]
 * @param {(step: number) => void} [props.onCurrentChange]
 */
export function Steps(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'pulse',
    items: itemsProp,
    current: currentProp,
    defaultCurrent = 1,
    onCurrentChange,
    className,
    ...dom
  } = rest

  const resolved = STEPS_MOTIONS.includes(motion) ? motion : 'pulse'
  const items = normalizeItems(itemsProp)
  const count = items.length
  const clamp = (n) => Math.min(count, Math.max(1, Math.floor(Number(n) || 1)))
  const [current, setCurrent] = useControllable(
    currentProp !== undefined ? clamp(currentProp) : undefined,
    clamp(defaultCurrent),
    onCurrentChange,
  )
  const step = clamp(current)

  return (
    <ol
      className={cn('flex w-full min-w-0 items-start gap-0', className)}
      style={style}
      data-motion={resolved}
      data-current={step}
      {...dom}
    >
      {items.map((item, index) => {
        const n = index + 1
        const complete = n < step
        const active = n === step
        const reached = complete || active
        const lineOn = resolved === 'line' ? 'bg-indigo-500' : 'bg-neutral-900'
        const lineOff = 'bg-neutral-200'
        return (
          <li key={`${item.title}-${n}`} className="flex min-w-0 flex-1 items-start">
            <button
              type="button"
              aria-current={active ? 'step' : undefined}
              onClick={() => setCurrent(n)}
              className="group flex min-w-0 flex-1 flex-col items-center text-center"
            >
              <span className="flex w-full items-center">
                <span
                  className={cn(
                    'flex-1 transition-[background-color,height] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,280ms)] motion-reduce:transition-none',
                    resolved === 'line' ? 'h-0.5' : 'h-px',
                    index === 0 ? 'bg-transparent' : reached ? lineOn : lineOff,
                  )}
                />
                <span
                  className={cn(
                    'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-[box-shadow,background-color,color,transform] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,280ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none motion-reduce:animate-none',
                    complete && (resolved === 'line' ? 'bg-indigo-500 text-white' : 'bg-neutral-900 text-white'),
                    active && resolved === 'pulse' && 'bg-neutral-900 text-white motion-safe:animate-pulse',
                    active &&
                      resolved === 'glow' &&
                      'bg-indigo-600 text-white shadow-[0_0_0_4px_rgba(99,102,241,0.22),0_0_22px_rgba(99,102,241,0.45)]',
                    active && resolved === 'scale' && 'scale-125 bg-neutral-900 text-white',
                    active && resolved === 'line' && 'bg-indigo-600 text-white',
                    !complete && !active && 'bg-white text-neutral-500 ring-1 ring-neutral-200',
                  )}
                >
                  {complete ? '✓' : n}
                </span>
                <span
                  className={cn(
                    'flex-1 transition-[background-color,height] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,280ms)] motion-reduce:transition-none',
                    resolved === 'line' ? 'h-0.5' : 'h-px',
                    index === items.length - 1 ? 'bg-transparent' : complete ? lineOn : lineOff,
                  )}
                />
              </span>
              <span
                className={cn(
                  'mt-2 max-w-full px-1 text-[12px] leading-snug font-medium text-balance',
                  active || complete ? 'text-neutral-900' : 'text-neutral-500',
                )}
              >
                {item.title}
              </span>
              {item.description ? (
                <span className="mt-0.5 hidden max-w-full px-1 text-[11px] leading-snug text-neutral-500 sm:block">
                  {item.description}
                </span>
              ) : null}
            </button>
          </li>
        )
      })}
    </ol>
  )
}

export function PulseSteps(props) {
  return <Steps {...props} motion="pulse" />
}

export function GlowSteps(props) {
  return <Steps {...props} motion="glow" />
}

export function ScaleSteps(props) {
  return <Steps {...props} motion="scale" />
}

export function LineSteps(props) {
  return <Steps {...props} motion="line" />
}
