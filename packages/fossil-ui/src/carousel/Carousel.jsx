import { cn } from '../lib/cn.js'
import { splitMotionProps } from '../lib/animationTiming.js'
import { useControllable } from '../lib/useControllable.js'

export const CAROUSEL_MOTIONS = ['slide', 'scale', 'lift']

const DEFAULT_SLIDES = [
  { title: 'Coast', body: 'Field notes from the shoreline.' },
  { title: 'Ridge', body: 'A quiet study of the range.' },
  { title: 'Harbor', body: 'Lights along the pier at dusk.' },
]

function normalizeSlides(slides, children) {
  if (Array.isArray(slides) && slides.length > 0) {
    return slides.map((item, index) => {
      if (typeof item === 'string') return { key: String(index), node: item }
      if (item && typeof item === 'object' && 'title' in item) {
        return {
          key: item.title ?? String(index),
          node: (
            <div className="flex h-full min-h-[7.5rem] flex-col justify-end rounded-xl bg-neutral-900 px-4 py-3 text-white">
              <p className="text-sm font-medium">{item.title}</p>
              {item.body ? <p className="mt-1 text-[12px] text-white/75">{item.body}</p> : null}
            </div>
          ),
        }
      }
      return { key: String(index), node: item }
    })
  }
  const nodes = Array.isArray(children) ? children.filter(Boolean) : children ? [children] : []
  if (nodes.length > 0) {
    return nodes.map((node, index) => ({ key: String(index), node }))
  }
  return normalizeSlides(DEFAULT_SLIDES)
}

/**
 * Horizontal slide deck. `slide` translates the track to the active page.
 * `scale` shrinks inactive cards and peeks the neighbors. `lift` raises the active card.
 *
 * @param {object} props
 * @param {typeof CAROUSEL_MOTIONS[number]} [props.motion]
 * @param {Array<import('react').ReactNode | { title: string, body?: string }>} [props.slides]
 * @param {number} [props.index] 0-based
 * @param {number} [props.defaultIndex]
 * @param {(index: number) => void} [props.onIndexChange]
 */
export function Carousel(props) {
  const { rest, style } = splitMotionProps(props)
  const {
    motion = 'slide',
    slides: slidesProp,
    children,
    index: indexProp,
    defaultIndex = 0,
    onIndexChange,
    className,
    ...dom
  } = rest

  const resolved = CAROUSEL_MOTIONS.includes(motion) ? motion : 'slide'
  const slides = normalizeSlides(slidesProp, children)
  const count = Math.max(1, slides.length)
  const clamp = (n) => ((Math.floor(Number(n) || 0) % count) + count) % count
  const [index, setIndex] = useControllable(
    indexProp !== undefined ? clamp(indexProp) : undefined,
    clamp(defaultIndex),
    onIndexChange,
  )
  const current = clamp(index)
  const featured = resolved === 'scale' || resolved === 'lift'
  const slidePct = featured ? 78 : 100

  const go = (next) => setIndex(clamp(next))

  return (
    <div
      className={cn('w-full min-w-0', className)}
      style={style}
      data-motion={resolved}
      data-index={current}
      {...dom}
    >
      <div className={cn('relative overflow-hidden rounded-xl', featured && 'py-3')}>
        <div
          className="flex w-full transition-transform delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,360ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none"
          style={{
            transform: featured
              ? `translateX(calc(${(100 - slidePct) / 2}% - ${current * slidePct}%))`
              : `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide, slideIndex) => {
            const active = slideIndex === current
            return (
              <div
                key={slide.key}
                className={cn(
                  'shrink-0 transition-[transform,translate,scale,opacity] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,360ms)] ease-[var(--fossil-ease,var(--fossil-ease-out))] motion-reduce:transition-none',
                  featured ? 'w-[78%] px-1.5' : 'w-full px-0',
                  resolved === 'scale' && (active ? 'scale-100 opacity-100' : 'scale-90 opacity-70'),
                  resolved === 'lift' && (active ? '-translate-y-1.5' : 'translate-y-0 opacity-80'),
                )}
                aria-hidden={!active}
              >
                {slide.node}
              </div>
            )
          })}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(current - 1)}
          className="inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white px-2 text-base text-neutral-700 hover:bg-neutral-50"
        >
          ‹
        </button>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.key}
              type="button"
              role="tab"
              aria-selected={slideIndex === current}
              aria-label={`Slide ${slideIndex + 1}`}
              onClick={() => go(slideIndex)}
              className={cn(
                'h-2 rounded-full transition-[width,background-color] delay-[var(--fossil-delay,0ms)] duration-[var(--fossil-duration,220ms)] motion-reduce:transition-none',
                slideIndex === current ? 'w-5 bg-neutral-900' : 'w-2 bg-neutral-300',
              )}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => go(current + 1)}
          className="inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white px-2 text-base text-neutral-700 hover:bg-neutral-50"
        >
          ›
        </button>
      </div>
    </div>
  )
}

export function SlideCarousel(props) {
  return <Carousel {...props} motion="slide" />
}

export function ScaleCarousel(props) {
  return <Carousel {...props} motion="scale" />
}

export function LiftCarousel(props) {
  return <Carousel {...props} motion="lift" />
}
