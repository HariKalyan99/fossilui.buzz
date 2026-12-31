import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { GlowMarquee, LoopMarquee, Marquee, MARQUEE_MOTIONS, ReverseMarquee } from './Marquee.jsx'

describe('Marquee', () => {
  it('renders duplicated items for the loop', () => {
    const { container } = render(<Marquee items={['Alpha', 'Beta']} />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'loop')
    expect(screen.getAllByText('Alpha')).toHaveLength(2)
    expect(screen.getAllByText('Beta')).toHaveLength(2)
  })

  it.each(MARQUEE_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Marquee motion={motion} />)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it('named variants set motion', () => {
    const { rerender, container } = render(<LoopMarquee />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'loop')
    rerender(<ReverseMarquee />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'reverse')
    rerender(<GlowMarquee />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'glow')
  })
})
