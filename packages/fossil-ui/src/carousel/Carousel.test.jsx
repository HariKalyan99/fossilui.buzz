import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Carousel, CAROUSEL_MOTIONS, LiftCarousel, ScaleCarousel, SlideCarousel } from './Carousel.jsx'

describe('Carousel', () => {
  it('advances to the next slide', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'slide')
    expect(container.firstChild).toHaveAttribute('data-index', '0')
    expect(screen.getByText('Coast')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(container.firstChild).toHaveAttribute('data-index', '1')
  })

  it.each(CAROUSEL_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Carousel motion={motion} />)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it('named variants set motion', () => {
    const { rerender, container } = render(<SlideCarousel />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'slide')
    rerender(<ScaleCarousel />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'scale')
    rerender(<LiftCarousel />)
    expect(container.firstChild).toHaveAttribute('data-motion', 'lift')
  })

  it.each(['scale', 'lift'])('advances %s slides and wraps', async (motion) => {
    const user = userEvent.setup()
    const { container } = render(<Carousel motion={motion} />)
    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(container.firstChild).toHaveAttribute('data-index', '1')
    await user.click(screen.getByRole('tab', { name: 'Slide 3' }))
    expect(container.firstChild).toHaveAttribute('data-index', '2')
    await user.click(screen.getByRole('button', { name: 'Next slide' }))
    expect(container.firstChild).toHaveAttribute('data-index', '0')
    await user.click(screen.getByRole('button', { name: 'Previous slide' }))
    expect(container.firstChild).toHaveAttribute('data-index', '2')
  })
})
