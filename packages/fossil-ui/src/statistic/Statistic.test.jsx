import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CountStatistic, GlowStatistic, RiseStatistic, Statistic, STATISTIC_MOTIONS } from './Statistic.jsx'

describe('Statistic', () => {
  it('shows the value immediately when duration is 0', () => {
    render(<Statistic value={1280} label="Downloads" duration={0} />)
    expect(screen.getByText('Downloads')).toBeInTheDocument()
    expect(screen.getByText('1,280')).toBeInTheDocument()
  })

  it.each(STATISTIC_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Statistic motion={motion} value={9} duration={0} />)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it('named variants set motion', () => {
    const { rerender, container } = render(<CountStatistic value={9} duration={0} />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'count')
    rerender(<RiseStatistic value={9} duration={0} />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'rise')
    rerender(<GlowStatistic value={9} duration={0} />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'glow')
  })
})
