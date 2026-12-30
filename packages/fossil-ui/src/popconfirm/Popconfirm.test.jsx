import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Popconfirm } from './Popconfirm.jsx'

describe('Popconfirm', () => {
  it('exposes alertdialog labelling and confirms', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(
      <Popconfirm
        trigger="Delete"
        title="Delete this task?"
        description="You cannot undo this."
        onConfirm={onConfirm}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    const dialog = await screen.findByRole('alertdialog')
    expect(dialog).toHaveAttribute('aria-labelledby')
    expect(dialog).toHaveAttribute('aria-describedby')

    await user.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    })
  })
})
