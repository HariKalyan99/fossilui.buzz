import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import {
  PulseSkeleton,
  ShimmerSkeleton,
  Skeleton,
  SkeletonBlock,
  SKELETON_MOTIONS,
} from './Skeleton.jsx'

describe('Skeleton', () => {
  it('defaults to pulse/line and is aria-hidden', () => {
    const { container } = render(<Skeleton />)
    const el = container.firstChild
    expect(el).toHaveAttribute('aria-hidden')
    expect(el).toHaveAttribute('data-motion', 'pulse')
    expect(el).toHaveAttribute('data-variant', 'line')
  })

  it.each(SKELETON_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Skeleton motion={motion} />)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it.each(['text', 'title', 'avatar', 'card', 'line'])('accepts variant=%s', (variant) => {
    const { container } = render(<Skeleton variant={variant} />)
    expect(container.firstChild).toHaveAttribute('data-variant', variant)
  })

  it('falls back to pulse for unknown motion', () => {
    const { container } = render(<Skeleton motion="spin" />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'pulse')
  })

  it('SkeletonBlock stacks title + text lines', () => {
    const { container } = render(<SkeletonBlock motion="shimmer" />)
    const pieces = container.querySelectorAll('[data-variant]')
    expect(pieces).toHaveLength(3)
    expect(pieces[0]).toHaveAttribute('data-variant', 'title')
    expect(pieces[0]).toHaveAttribute('data-motion', 'shimmer')
  })

  it('named wrappers lock motion', () => {
    const { rerender, container } = render(<PulseSkeleton />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'pulse')
    rerender(<ShimmerSkeleton />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'shimmer')
  })
})
