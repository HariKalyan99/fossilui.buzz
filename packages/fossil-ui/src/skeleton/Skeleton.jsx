import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const SKELETON_MOTIONS = ['pulse', 'shimmer']

/**
 * Loading placeholder. `pulse` uses opacity pulse. `shimmer` sweeps a highlight.
 *
 * @param {object} props
 * @param {typeof SKELETON_MOTIONS[number]} [props.motion]
 * @param {'text' | 'title' | 'avatar' | 'card' | 'line'} [props.variant]
 */
export function Skeleton(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'pulse',
    variant = 'line',
    className,
    ...dom
  } = rest

  const resolved = SKELETON_MOTIONS.includes(motion) ? motion : 'pulse'

  return (
    <div
      aria-hidden
      className={cn(
        'rounded-md bg-neutral-200',
        variant === 'avatar' && 'h-10 w-10 rounded-full',
        variant === 'title' && 'h-5 w-2/3 max-w-full',
        variant === 'text' && 'h-3.5 w-full',
        variant === 'line' && 'h-3 w-full',
        variant === 'card' && 'h-24 w-full rounded-xl',
        resolved === 'pulse' && 'motion-safe:animate-pulse',
        resolved === 'shimmer' &&
          'relative overflow-hidden before:absolute before:inset-0 before:animate-fossil-shimmer before:bg-gradient-to-r before:from-transparent before:via-white/55 before:to-transparent',
        className,
      )}
      style={style}
      data-motion={resolved}
      data-variant={variant}
      {...dom}
    />
  )
}

/** Stack of skeleton lines for a short content block. */
export function SkeletonBlock({ motion = 'pulse', className, ...rest }) {
  return (
    <div className={cn('flex w-full max-w-sm flex-col gap-2.5', className)} {...rest}>
      <Skeleton motion={motion} variant="title" />
      <Skeleton motion={motion} variant="text" />
      <Skeleton motion={motion} variant="text" className="w-4/5" />
    </div>
  )
}

export function PulseSkeleton(props) {
  return <Skeleton {...props} motion="pulse" />
}
export function ShimmerSkeleton(props) {
  return <Skeleton {...props} motion="shimmer" />
}
