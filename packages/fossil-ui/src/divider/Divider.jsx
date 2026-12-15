import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const DIVIDER_MOTIONS = ['glow', 'sweep']

/**
 * Horizontal or vertical rule. `glow` soft-pulses the line. `sweep` runs a highlight along it.
 *
 * @param {object} props
 * @param {typeof DIVIDER_MOTIONS[number]} [props.motion]
 * @param {'horizontal' | 'vertical'} [props.orientation]
 * @param {string} [props.label] Optional center label (horizontal only)
 * @param {boolean} [props.decorative]
 */
export function Divider(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'glow',
    orientation = 'horizontal',
    label,
    decorative = true,
    className,
    ...dom
  } = rest

  const resolved = DIVIDER_MOTIONS.includes(motion) ? motion : 'glow'
  const horizontal = orientation !== 'vertical'

  const ruleClass = cn(
    'shrink-0 bg-neutral-200',
    horizontal ? 'h-px w-full' : 'h-full min-h-6 w-px',
    resolved === 'glow' &&
      'shadow-[0_0_0_1px_rgba(99,102,241,0.08)] motion-safe:animate-pulse bg-indigo-200/80',
    resolved === 'sweep' &&
      'relative overflow-hidden bg-neutral-200 before:absolute before:inset-y-0 before:left-0 before:w-1/3 before:animate-fossil-shimmer before:bg-gradient-to-r before:from-transparent before:via-indigo-400/50 before:to-transparent',
  )

  if (label && horizontal) {
    return (
      <div
        className={cn('flex w-full items-center gap-3', className)}
        style={style}
        data-motion={resolved}
        {...dom}
      >
        <div className={cn(ruleClass, 'flex-1')} role={decorative ? 'none' : 'separator'} />
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">
          {label}
        </span>
        <div className={cn(ruleClass, 'flex-1')} role={decorative ? 'none' : 'separator'} />
      </div>
    )
  }

  return (
    <div
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(ruleClass, className)}
      style={style}
      data-motion={resolved}
      {...dom}
    />
  )
}

export function GlowDivider(props) {
  return <Divider {...props} motion="glow" />
}
export function SweepDivider(props) {
  return <Divider {...props} motion="sweep" />
}
