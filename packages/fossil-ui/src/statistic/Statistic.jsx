import { useEffect, useState } from 'react'
import { cn } from '../lib/cn.js'
import { clampMs, splitMotionProps } from '../lib/animationTiming.js'
import { useReducedMotion } from '../lib/motion.js'

export const STATISTIC_MOTIONS = ['count', 'rise', 'glow']

function formatValue(value, decimals) {
  const n = Number(value)
  if (!Number.isFinite(n)) return '0'
  return n.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/**
 * Numeric readout. `count` eases from zero up to `value`.
 * `rise` lifts the number as it counts. `glow` rings the figure when it lands.
 *
 * @param {object} props
 * @param {typeof STATISTIC_MOTIONS[number]} [props.motion]
 * @param {number} [props.value]
 * @param {string} [props.label]
 * @param {string} [props.prefix]
 * @param {string} [props.suffix]
 * @param {number} [props.decimals]
 */
export function Statistic(props) {
  const { rest, style, timing } = splitMotionProps(props)
  const {
    motion = 'count',
    value = 0,
    label,
    prefix,
    suffix,
    decimals = 0,
    className,
    ...dom
  } = rest

  const resolved = STATISTIC_MOTIONS.includes(motion) ? motion : 'count'
  const target = Number(value)
  const safeTarget = Number.isFinite(target) ? target : 0
  const places = Math.max(0, Math.min(6, Math.floor(Number(decimals) || 0)))
  const reduced = useReducedMotion()
  const duration = clampMs(timing.duration, 900)
  const delay = timing.delay == null || timing.delay === '' ? 0 : Number(timing.delay) || 0
  const instant = reduced || duration === 0
  const [display, setDisplay] = useState(instant ? safeTarget : 0)
  const [landed, setLanded] = useState(instant)

  useEffect(() => {
    if (instant) {
      setDisplay(safeTarget)
      setLanded(true)
      return undefined
    }

    let frame = 0
    let start = 0
    const from = 0
    const tick = (now) => {
      if (!start) start = now
      const elapsed = now - start - Math.max(0, delay)
      if (elapsed < 0) {
        frame = requestAnimationFrame(tick)
        return
      }
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - (1 - t) ** 3
      setDisplay(from + (safeTarget - from) * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
      else setLanded(true)
    }
    setDisplay(0)
    setLanded(false)
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [safeTarget, duration, delay, instant])

  return (
    <div
      className={cn('inline-flex min-w-0 flex-col', className)}
      style={style}
      data-motion={resolved}
      {...dom}
    >
      {label ? <p className="text-[12px] font-medium text-neutral-500">{label}</p> : null}
      <p
        className={cn(
          'mt-1 font-semibold tracking-tight text-neutral-900 tabular-nums text-3xl transition-[transform,translate,filter,text-shadow] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,360ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none',
          resolved === 'rise' && (landed || instant ? 'translate-y-0' : 'translate-y-2'),
          resolved === 'glow' &&
            landed &&
            'drop-shadow-[0_0_14px_rgba(99,102,241,0.55)]',
        )}
      >
        {prefix}
        <span aria-live="polite">{formatValue(display, places)}</span>
        {suffix}
      </p>
    </div>
  )
}

export function CountStatistic(props) {
  return <Statistic {...props} motion="count" />
}

export function RiseStatistic(props) {
  return <Statistic {...props} motion="rise" />
}

export function GlowStatistic(props) {
  return <Statistic {...props} motion="glow" />
}
