import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  GlowSegmented,
  LiftSegmented,
  OutlineSegmented,
  Segmented,
  SEGMENTED_MOTIONS,
  SlideSegmented,
} from './Segmented.jsx'

describe('Segmented', () => {
  it('defaults to slide and selects an option', async () => {
    const user = userEvent.setup()
    render(<Segmented />)
    const group = screen.getByRole('radiogroup')
    expect(group).toHaveAttribute('data-motion', 'slide')
    expect(screen.getByRole('radio', { name: 'Day' })).toHaveAttribute('aria-checked', 'true')

    await user.click(screen.getByRole('radio', { name: 'Week' }))
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveAttribute('aria-checked', 'true')
    expect(group).toHaveAttribute('data-value', 'week')
  })

  it('moves with arrow keys', async () => {
    const user = userEvent.setup()
    render(<Segmented />)
    screen.getByRole('radio', { name: 'Day' }).focus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveAttribute('aria-checked', 'true')
  })

  it.each(SEGMENTED_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Segmented motion={motion} />)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it('named variants set motion', () => {
    const { rerender, container } = render(<SlideSegmented />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'slide')
    rerender(<GlowSegmented />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'glow')
    rerender(<LiftSegmented />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'lift')
    rerender(<OutlineSegmented />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'outline')
  })
})
