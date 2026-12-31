import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DrawTimeline, GlowTimeline, RiseTimeline, Timeline, TIMELINE_MOTIONS } from './Timeline.jsx'

describe('Timeline', () => {
  it('renders events and defaults to rise', () => {
    const { container } = render(<Timeline />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'rise')
    expect(screen.getByText('Opened the fossil bed')).toBeInTheDocument()
  })

  it.each(TIMELINE_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Timeline motion={motion} />)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it('named variants set motion', () => {
    const { rerender, container } = render(<RiseTimeline />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'rise')
    rerender(<GlowTimeline />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'glow')
    rerender(<DrawTimeline />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'draw')
  })
})
