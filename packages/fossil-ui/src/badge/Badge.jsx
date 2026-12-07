import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const BADGE_MOTIONS = ['pulse', 'shine', 'dot', 'glow']
export const BADGE_TONES = ['neutral', 'accent', 'success', 'warning', 'danger']

const TONE_CLASSES = {
  neutral: 'border-neutral-200 bg-white text-neutral-700',
  accent: 'border-indigo-100 bg-indigo-50 text-indigo-700',
  success: 'border-emerald-100 bg-emerald-50 text-emerald-700',
  warning: 'border-amber-100 bg-amber-50 text-amber-800',
  danger: 'border-rose-100 bg-rose-50 text-rose-700',
}

const DOT_TONES = {
  neutral: 'bg-neutral-500',
  accent: 'bg-indigo-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
}

/**
 * Compact status label. Motions: pulse, shine, dot, glow.
 *
 * @param {object} props
 * @param {typeof BADGE_MOTIONS[number]} [props.motion]
 * @param {typeof BADGE_TONES[number]} [props.tone]
 * @param {import('react').ReactNode} [props.children]
 */
export function Badge(props) {
  const { rest, style } = splitMotionProps(props)
  const { motion = 'pulse', tone = 'neutral', className, children, ...dom } = rest
  const resolved = BADGE_MOTIONS.includes(motion) ? motion : 'pulse'
  const safeTone = BADGE_TONES.includes(tone) ? tone : 'neutral'

  return (
    <span
      className={cn(
        'relative inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5',
        'text-[11px] font-medium tracking-tight',
        TONE_CLASSES[safeTone],
        resolved === 'pulse' && 'motion-safe:animate-pulse',
        resolved === 'shine' &&
          'overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/55 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-full',
        resolved === 'dot' && 'pl-2',
        resolved === 'glow' &&
          cn(
            'shadow-[0_0_0_3px_rgba(99,102,241,0.12)]',
            safeTone === 'success' && 'shadow-[0_0_0_3px_rgba(16,185,129,0.14)]',
            safeTone === 'warning' && 'shadow-[0_0_0_3px_rgba(245,158,11,0.16)]',
            safeTone === 'danger' && 'shadow-[0_0_0_3px_rgba(244,63,94,0.14)]',
            safeTone === 'neutral' && 'shadow-[0_0_0_3px_rgba(115,115,115,0.12)]',
          ),
        className,
      )}
      style={style}
      data-motion={resolved}
      data-tone={safeTone}
      {...dom}
    >
      {resolved === 'dot' ? (
        <span
          aria-hidden
          className={cn(
            'h-1.5 w-1.5 shrink-0 rounded-full',
            DOT_TONES[safeTone],
            'motion-safe:animate-pulse',
          )}
        />
      ) : null}
      {children}
    </span>
  )
}

export function PulseBadge(props) {
  return <Badge {...props} motion="pulse" />
}
export function ShineBadge(props) {
  return <Badge {...props} motion="shine" />
}
export function DotBadge(props) {
  return <Badge {...props} motion="dot" />
}
export function GlowBadge(props) {
  return <Badge {...props} motion="glow" />
}
