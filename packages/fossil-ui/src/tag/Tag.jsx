import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const TAG_MOTIONS = ['pulse', 'glow']
export const TAG_TONES = ['neutral', 'accent', 'success', 'warning', 'danger', 'soft']

const TONE_CLASSES = {
  neutral: 'border-neutral-200 bg-white text-neutral-700',
  accent: 'border-indigo-100 bg-indigo-50 text-indigo-700',
  soft: 'border-neutral-200 bg-neutral-50 text-neutral-600',
  success: 'border-emerald-100 bg-emerald-50 text-emerald-700',
  warning: 'border-amber-100 bg-amber-50 text-amber-800',
  danger: 'border-rose-100 bg-rose-50 text-rose-700',
}

/**
 * Filter / chip label — distinct from status Badge.
 *
 * @param {object} props
 * @param {typeof TAG_MOTIONS[number]} [props.motion]
 * @param {typeof TAG_TONES[number]} [props.tone]
 */
export function Tag(props) {
  const { rest, style } = splitMotionProps(props)
  const { motion = 'pulse', tone = 'soft', className, children, ...dom } = rest
  const resolved = TAG_MOTIONS.includes(motion) ? motion : 'pulse'
  const safeTone = TAG_TONES.includes(tone) ? tone : 'soft'

  return (
    <span
      className={cn(
        'relative inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5',
        'text-[11px] font-medium tracking-tight',
        TONE_CLASSES[safeTone],
        resolved === 'pulse' && 'motion-safe:animate-pulse',
        resolved === 'glow' &&
          cn(
            'shadow-[0_0_0_3px_rgba(99,102,241,0.12)]',
            safeTone === 'success' && 'shadow-[0_0_0_3px_rgba(16,185,129,0.14)]',
            safeTone === 'warning' && 'shadow-[0_0_0_3px_rgba(245,158,11,0.16)]',
            safeTone === 'danger' && 'shadow-[0_0_0_3px_rgba(244,63,94,0.14)]',
            (safeTone === 'neutral' || safeTone === 'soft') &&
              'shadow-[0_0_0_3px_rgba(115,115,115,0.12)]',
          ),
        className,
      )}
      style={style}
      data-motion={resolved}
      data-tone={safeTone}
      {...dom}
    >
      {children}
    </span>
  )
}

export function PulseTag(props) {
  return <Tag {...props} motion="pulse" />
}
export function GlowTag(props) {
  return <Tag {...props} motion="glow" />
}
