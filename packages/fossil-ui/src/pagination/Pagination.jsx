import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export const PAGINATION_MOTIONS = ['pill']

/**
 * Numbered pages with a sliding pill under the active page.
 *
 * @param {object} props
 * @param {typeof PAGINATION_MOTIONS[number]} [props.motion]
 * @param {number} [props.page] 1-based
 * @param {number} [props.defaultPage]
 * @param {number} [props.total] Total page count
 * @param {(page: number) => void} [props.onPageChange]
 */
export function Pagination(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'pill',
    page: pageProp,
    defaultPage = 1,
    total = 5,
    onPageChange,
    className,
    ...dom
  } = rest

  const resolved = PAGINATION_MOTIONS.includes(motion) ? motion : 'pill'
  const count = Math.max(1, Math.floor(Number(total) || 1))
  const [internal, setInternal] = useState(
    Math.min(count, Math.max(1, Math.floor(Number(defaultPage) || 1))),
  )
  const controlled = pageProp !== undefined
  const page = controlled
    ? Math.min(count, Math.max(1, Math.floor(Number(pageProp) || 1)))
    : internal

  const setPage = (next) => {
    const clamped = Math.min(count, Math.max(1, next))
    if (!controlled) setInternal(clamped)
    onPageChange?.(clamped)
  }

  const trackRef = useRef(null)
  const btnRefs = useRef([])
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false })

  useIsoLayout(() => {
    const btn = btnRefs.current[page - 1]
    const track = trackRef.current
    if (!btn || !track) return
    const t = track.getBoundingClientRect()
    const b = btn.getBoundingClientRect()
    setPill({ left: b.left - t.left, width: b.width, ready: true })
  }, [page, count, resolved])

  const pages = Array.from({ length: count }, (_, i) => i + 1)

  return (
    <nav
      aria-label="Pagination"
      className={cn('inline-flex max-w-full items-center', className)}
      style={style}
      data-motion={resolved}
      {...dom}
    >
      <div
        ref={trackRef}
        className="relative inline-flex items-center gap-0.5 rounded-xl bg-neutral-100 p-1"
      >
        {resolved === 'pill' && pill.ready ? (
          <span
            aria-hidden
            className="pointer-events-none absolute top-1 bottom-1 z-0 rounded-lg bg-neutral-900 transition-[left,width] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,280ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none"
            style={{ left: pill.left, width: pill.width }}
          />
        ) : null}
        {pages.map((n, i) => {
          const active = n === page
          return (
            <button
              key={n}
              type="button"
              ref={(el) => {
                btnRefs.current[i] = el
              }}
              aria-current={active ? 'page' : undefined}
              aria-label={`Page ${n}`}
              onClick={() => setPage(n)}
              className={cn(
                'relative z-10 min-w-8 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                active ? 'text-white' : 'text-neutral-600 hover:text-neutral-900',
              )}
            >
              {n}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export function PillPagination(props) {
  return <Pagination {...props} motion="pill" />
}
