import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'

export const BREADCRUMB_MOTIONS = ['dot']

/**
 * @param {object} props
 * @param {typeof BREADCRUMB_MOTIONS[number]} [props.motion]
 * @param {Array<{ label: import('react').ReactNode, href?: string, current?: boolean }>} [props.items]
 */
export function Breadcrumb(props) {
  const { rest, style } = splitMotionProps(props)
  const { motion = 'dot', items = [], className, ...dom } = rest
  const resolved = BREADCRUMB_MOTIONS.includes(motion) ? motion : 'dot'

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('inline-flex max-w-full items-center gap-1.5 text-sm', className)}
      style={style}
      data-motion={resolved}
      {...dom}
    >
      <ol className="flex min-w-0 flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          const current = item.current ?? isLast
          return (
            <li key={`${index}-${String(item.label)}`} className="inline-flex min-w-0 items-center gap-1.5">
              {index > 0 ? (
                <span aria-hidden className="text-neutral-300">
                  /
                </span>
              ) : null}
              {current ? (
                <span
                  aria-current="page"
                  className="inline-flex min-w-0 items-center gap-1.5 truncate font-medium text-neutral-900"
                >
                  {resolved === 'dot' ? (
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 motion-safe:animate-pulse"
                    />
                  ) : null}
                  <span className="truncate">{item.label}</span>
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  className="truncate text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  {item.label}
                </a>
              ) : (
                <span className="truncate text-neutral-500">{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function DotBreadcrumb(props) {
  return <Breadcrumb {...props} motion="dot" />
}
