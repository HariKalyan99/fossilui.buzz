import { describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Popover } from './Popover.jsx'

describe('Popover', () => {
  it('opens a labelled dialog and closes on Escape', async () => {
    const user = userEvent.setup()
    render(
      <Popover trigger="Share" title="Share project">
        Anyone with the link can view this board.
      </Popover>,
    )

    await user.click(screen.getByRole('button', { name: 'Share' }))
    const dialog = await screen.findByRole('dialog')
    expect(dialog).toHaveAttribute('aria-labelledby')
    expect(screen.getByText('Share project')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })
})
