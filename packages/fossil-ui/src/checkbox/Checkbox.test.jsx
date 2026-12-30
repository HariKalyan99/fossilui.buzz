import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox } from './Checkbox.jsx'

describe('Checkbox', () => {
  it('toggles with click and Space', async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Accept" />)
    const box = screen.getByRole('checkbox', { name: 'Accept' })
    expect(box).toHaveAttribute('aria-checked', 'false')

    await user.click(box)
    expect(box).toHaveAttribute('aria-checked', 'true')

    box.focus()
    await user.keyboard(' ')
    expect(box).toHaveAttribute('aria-checked', 'false')
  })
})
