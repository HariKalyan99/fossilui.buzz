import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GlowSteps, LineSteps, PulseSteps, ScaleSteps, Steps, STEPS_MOTIONS } from './Steps.jsx'

describe('Steps', () => {
  it('marks the current step and advances on click', async () => {
    const user = userEvent.setup()
    const { container } = render(<Steps defaultCurrent={1} />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'pulse')
    expect(container.firstChild).toHaveAttribute('data-current', '1')
    expect(screen.getByRole('button', { name: /Account/ })).toHaveAttribute('aria-current', 'step')

    await user.click(screen.getByRole('button', { name: /Profile/ }))
    expect(container.firstChild).toHaveAttribute('data-current', '2')
  })

  it.each(STEPS_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Steps motion={motion} />)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it('named variants set motion', () => {
    const { rerender, container } = render(<PulseSteps />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'pulse')
    rerender(<GlowSteps />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'glow')
    rerender(<ScaleSteps />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'scale')
    rerender(<LineSteps />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'line')
  })
})
