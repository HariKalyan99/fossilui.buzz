import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const AVATAR_MOTIONS = ['ring', 'halo']
export const AVATAR_SIZES = ['sm', 'md', 'lg']

const SIZE_CLASS = {
  sm: 'h-8 w-8 text-[10px]',
  md: 'h-10 w-10 text-xs',
  lg: 'h-12 w-12 text-sm',
}

function initialsFrom(name) {
  if (!name || typeof name !== 'string') return '?'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/**
 * Initials or image avatar with a live ring or soft halo.
 *
 * @param {object} props
 * @param {typeof AVATAR_MOTIONS[number]} [props.motion]
 * @param {typeof AVATAR_SIZES[number]} [props.size]
 * @param {string} [props.name] Used for initials + accessible label
 * @param {string} [props.src]
 * @param {string} [props.alt]
 */
export function Avatar(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'ring',
    size = 'md',
    name = '',
    src,
    alt,
    className,
    ...dom
  } = rest

  const resolved = AVATAR_MOTIONS.includes(motion) ? motion : 'ring'
  const safeSize = AVATAR_SIZES.includes(size) ? size : 'md'
  const label = alt || name || 'Avatar'
  const initials = initialsFrom(name)

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
        'bg-indigo-50 font-semibold text-indigo-700',
        SIZE_CLASS[safeSize],
        resolved === 'ring' &&
          'ring-2 ring-indigo-400/70 ring-offset-2 ring-offset-white motion-safe:animate-pulse',
        resolved === 'halo' &&
          'shadow-[0_0_0_4px_rgba(99,102,241,0.18),0_0_18px_rgba(99,102,241,0.35)]',
        className,
      )}
      style={style}
      data-motion={resolved}
      data-size={safeSize}
      role="img"
      aria-label={label}
      {...dom}
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />
      ) : (
        <span aria-hidden>{initials}</span>
      )}
    </span>
  )
}

export function RingAvatar(props) {
  return <Avatar {...props} motion="ring" />
}
export function HaloAvatar(props) {
  return <Avatar {...props} motion="halo" />
}
