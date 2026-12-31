import { useEffect, useRef, useState } from 'react'
import { cn } from '../lib/cn.js'
import { clampMs, splitMotionProps } from '../lib/animationTiming.js'
import { useReducedMotion } from '../lib/motion.js'

export const MARQUEE_MOTIONS = ['loop', 'reverse', 'glow']

const DEFAULT_ITEMS = ['React', 'Vite', 'Tailwind', 'Fossil UI', 'Motion', 'Docs']

function normalizeItems(items, children) {
  if (Array.isArray(items) && items.length > 0) return items
  if (children) return [children]
  return DEFAULT_ITEMS
}

/**
 * Looping ticker. `loop` translates a duplicated track and pauses on hover or focus.
 * `reverse` runs the other way. `glow` tints the chips as they travel.
 *
 * @param {object} props
 * @param {typeof MARQUEE_MOTIONS[number]} [props.motion]
 * @param {Array<import('react').ReactNode>} [props.items]
 * @param {boolean} [props.pauseOnHover]
 */
export function Marquee(props) {
  const { rest, style, timing } = splitMotionProps(props)
  const {
    motion = 'loop',
    items: itemsProp,
    children,
    pauseOnHover = true,
    className,
    ...dom
  } = rest

  const resolved = MARQUEE_MOTIONS.includes(motion) ? motion : 'loop'
  const items = normalizeItems(itemsProp, children)
  const reduced = useReducedMotion()
  const duration = clampMs(timing.duration, 18000)
  const trackRef = useRef(null)
  const animRef = useRef(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track || reduced || typeof track.animate !== 'function') return undefined

    const distance = track.scrollWidth / 2
    const reverse = resolved === 'reverse'
    const animation = track.animate(
      reverse
        ? [{ transform: `translateX(-${distance}px)` }, { transform: 'translateX(0)' }]
        : [{ transform: 'translateX(0)' }, { transform: `translateX(-${distance}px)` }],
      { duration, iterations: Infinity, easing: 'linear' },
    )
    animRef.current = animation
    return () => {
      animation.cancel()
      animRef.current = null
    }
  }, [duration, reduced, items.length, resolved])

  useEffect(() => {
    const animation = animRef.current
    if (!animation) return
    if (paused || reduced) animation.pause()
    else animation.play()
  }, [paused, reduced])

  const renderItems = (prefix) =>
    items.map((item, index) => (
      <span
        key={`${prefix}-${index}`}
        className={cn(
          'inline-flex shrink-0 items-center rounded-full border px-3 py-1 text-xs font-medium',
          resolved === 'glow'
            ? 'border-indigo-200 bg-indigo-50 text-indigo-700 shadow-[0_0_14px_rgba(99,102,241,0.35)]'
            : 'border-neutral-200 bg-white text-neutral-700',
        )}
      >
        {item}
      </span>
    ))

  return (
    <div
      className={cn('relative w-full min-w-0 overflow-hidden', className)}
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
        ...style,
      }}
      data-motion={resolved}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      onFocusCapture={() => pauseOnHover && setPaused(true)}
      onBlurCapture={() => pauseOnHover && setPaused(false)}
      {...dom}
    >
      <div ref={trackRef} className="flex w-max gap-2 will-change-transform">
        <div className="flex gap-2">{renderItems('a')}</div>
        <div className="flex gap-2" aria-hidden>
          {renderItems('b')}
        </div>
      </div>
    </div>
  )
}

export function LoopMarquee(props) {
  return <Marquee {...props} motion="loop" />
}

export function ReverseMarquee(props) {
  return <Marquee {...props} motion="reverse" />
}

export function GlowMarquee(props) {
  return <Marquee {...props} motion="glow" />
}
