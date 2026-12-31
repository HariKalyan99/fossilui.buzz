import { useEffect, useState } from 'react'
import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'
import { useReducedMotion } from '../lib/motion.js'

export const TIMELINE_MOTIONS = ['rise', 'glow', 'draw']

const DEFAULT_ITEMS = [
  { time: '09:10', title: 'Opened the fossil bed', description: 'Marked the first trench.' },
  { time: '11:40', title: 'Catalogued finds', description: 'Logged three fragments.' },
  { time: '16:05', title: 'Closed the site', description: 'Packed the trays for the lab.' },
]

function normalizeItems(items) {
  const list = Array.isArray(items) && items.length > 0 ? items : DEFAULT_ITEMS
  return list.map((item, index) => {
    if (typeof item === 'string') return { title: item, description: undefined, time: undefined }
    return {
      title: item?.title ?? `Event ${index + 1}`,
      description: item?.description,
      time: item?.time,
    }
  })
}

/**
 * Vertical event list.
 * `rise` lifts each row into place. `glow` pulses the latest node. `draw` slides rows in as the line grows.
 *
 * @param {object} props
 * @param {typeof TIMELINE_MOTIONS[number]} [props.motion]
 * @param {Array<string | { title: string, description?: string, time?: string }>} [props.items]
 */
export function Timeline(props) {
  const { rest, style } = splitMotionProps(props)
  const { motion = 'rise', items: itemsProp, className, ...dom } = rest
  const resolved = TIMELINE_MOTIONS.includes(motion) ? motion : 'rise'
  const items = normalizeItems(itemsProp)
  const reduced = useReducedMotion()
  const animateIn = resolved === 'rise' || resolved === 'draw'
  const [shown, setShown] = useState(reduced || !animateIn)

  useEffect(() => {
    if (reduced || !animateIn) {
      setShown(true)
      return undefined
    }
    setShown(false)
    const id = requestAnimationFrame(() => setShown(true))
    return () => cancelAnimationFrame(id)
  }, [reduced, items.length, resolved, animateIn])

  return (
    <ol
      className={cn('relative w-full min-w-0', className)}
      style={style}
      data-motion={resolved}
      {...dom}
    >
      {items.map((item, index) => {
        const last = index === items.length - 1
        return (
          <li
            key={`${item.title}-${index}`}
            className={cn(
              'relative flex gap-3 pb-5 last:pb-0',
              animateIn &&
                'transition-[opacity,transform,translate] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,360ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none',
              shown
                ? 'translate-x-0 translate-y-0 opacity-100'
                : resolved === 'draw'
                  ? '-translate-x-2 opacity-0'
                  : 'translate-y-2 opacity-0',
            )}
            style={shown && !reduced && animateIn ? { transitionDelay: `calc(var(--fossil-delay, 0ms) + ${index * 70}ms)` } : undefined}
          >
            <span className="relative flex w-3 shrink-0 justify-center">
              <span
                className={cn(
                  'mt-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white',
                  resolved === 'glow' && last
                    ? 'bg-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.18),0_0_16px_rgba(99,102,241,0.55)] motion-safe:animate-pulse'
                    : 'bg-neutral-900',
                )}
              />
              {last ? null : (
                <span
                  className={cn(
                    'absolute top-4 bottom-[-0.35rem] w-px origin-top bg-neutral-200',
                    resolved === 'draw' &&
                      'transition-transform delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,420ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none',
                    resolved === 'draw' && !shown ? 'scale-y-0' : 'scale-y-100',
                  )}
                />
              )}
            </span>
            <div className="min-w-0 flex-1">
              {item.time ? (
                <p className="text-[11px] font-medium tracking-wide text-neutral-500 uppercase">
                  {item.time}
                </p>
              ) : null}
              <p className="text-sm font-medium text-neutral-900">{item.title}</p>
              {item.description ? (
                <p className="mt-0.5 text-[13px] leading-relaxed text-neutral-600">{item.description}</p>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function RiseTimeline(props) {
  return <Timeline {...props} motion="rise" />
}

export function GlowTimeline(props) {
  return <Timeline {...props} motion="glow" />
}

export function DrawTimeline(props) {
  return <Timeline {...props} motion="draw" />
}
