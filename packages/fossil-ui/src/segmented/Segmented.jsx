import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'
import { useControllable } from '../lib/useControllable.js'

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export const SEGMENTED_MOTIONS = ['slide', 'glow', 'lift', 'outline']

const DEFAULT_OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

function normalizeOptions(options) {
  const list = Array.isArray(options) && options.length > 0 ? options : DEFAULT_OPTIONS
  return list.map((item, index) => {
    if (typeof item === 'string' || typeof item === 'number') {
      return { value: String(item), label: String(item), disabled: false }
    }
    const value = item?.value != null ? String(item.value) : String(index)
    return {
      value,
      label: item?.label ?? value,
      disabled: Boolean(item?.disabled),
    }
  })
}

/**
 * Compact exclusive choice with a sliding thumb.
 * `slide` moves a dark pill. `glow` tints the pill and rings it.
 * `lift` uses a raised white thumb. `outline` uses a ringed white thumb.
 *
 * @param {object} props
 * @param {typeof SEGMENTED_MOTIONS[number]} [props.motion]
 * @param {Array<string | { value: string, label?: import('react').ReactNode, disabled?: boolean }>} [props.options]
 * @param {string} [props.value]
 * @param {string} [props.defaultValue]
 * @param {(value: string) => void} [props.onValueChange]
 */
export function Segmented(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'slide',
    options: optionsProp,
    value: valueProp,
    defaultValue,
    onValueChange,
    className,
    'aria-label': ariaLabel = 'Segmented control',
    ...dom
  } = rest

  const resolved = SEGMENTED_MOTIONS.includes(motion) ? motion : 'slide'
  const options = normalizeOptions(optionsProp)
  const firstEnabled = options.find((item) => !item.disabled)?.value ?? options[0].value
  const initial = defaultValue != null ? String(defaultValue) : firstEnabled
  const [value, setValue] = useControllable(
    valueProp !== undefined ? String(valueProp) : undefined,
    initial,
    onValueChange,
  )

  const selectedIndex = Math.max(
    0,
    options.findIndex((item) => item.value === value),
  )
  const inverted = resolved === 'slide' || resolved === 'glow'
  const thumbClass =
    resolved === 'glow'
      ? 'bg-indigo-500/90 shadow-[0_0_18px_rgba(99,102,241,0.55)]'
      : resolved === 'lift'
        ? 'bg-white shadow-[0_10px_22px_-10px_rgba(15,23,42,0.7)] ring-1 ring-black/5'
        : resolved === 'outline'
          ? 'bg-white ring-1 ring-inset ring-neutral-900'
          : 'bg-neutral-900'
  const trackRef = useRef(null)
  const btnRefs = useRef([])
  const [thumb, setThumb] = useState({ left: 0, width: 0, ready: false })
  const groupId = useId()

  useIsoLayout(() => {
    const btn = btnRefs.current[selectedIndex]
    if (!btn) return
    setThumb({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true })
  }, [selectedIndex, options.length, resolved, value])

  const move = (nextIndex) => {
    const count = options.length
    for (let step = 0; step < count; step += 1) {
      const index = (nextIndex + step + count) % count
      if (!options[index].disabled) {
        setValue(options[index].value)
        btnRefs.current[index]?.focus()
        return
      }
    }
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      move(selectedIndex + 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      move(selectedIndex - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      move(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      move(options.length - 1)
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn('inline-flex max-w-full', className)}
      style={style}
      data-motion={resolved}
      data-value={value}
      onKeyDown={onKeyDown}
      {...dom}
    >
      <div
        ref={trackRef}
        className="relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-xl bg-neutral-100 p-1"
      >
        {thumb.ready ? (
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute top-1 bottom-1 z-0 rounded-lg transition-[left,width,box-shadow,background-color] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,280ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none',
              thumbClass,
            )}
            style={{ left: thumb.left, width: thumb.width }}
          />
        ) : null}
        {options.map((item, index) => {
          const selected = item.value === value
          return (
            <button
              key={`${groupId}-${item.value}`}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={item.disabled}
              tabIndex={selected ? 0 : -1}
              ref={(el) => {
                btnRefs.current[index] = el
              }}
              onClick={() => {
                if (!item.disabled) setValue(item.value)
              }}
              className={cn(
                'relative z-10 min-h-9 shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-[var(--fossil-duration,180ms)] motion-reduce:transition-none',
                selected ? (inverted ? 'text-white' : 'text-neutral-900') : 'text-neutral-600 hover:text-neutral-900',
                item.disabled && 'cursor-not-allowed opacity-40',
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function SlideSegmented(props) {
  return <Segmented {...props} motion="slide" />
}

export function GlowSegmented(props) {
  return <Segmented {...props} motion="glow" />
}

export function LiftSegmented(props) {
  return <Segmented {...props} motion="lift" />
}

export function OutlineSegmented(props) {
  return <Segmented {...props} motion="outline" />
}
