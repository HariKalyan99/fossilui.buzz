import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Dropdown } from './Dropdown.jsx'

const ITEMS = [
  { value: 'edit', label: 'Edit' },
  { value: 'share', label: 'Share' },
]

describe('Dropdown', () => {
  it('opens, moves with arrows, selects, and closes on Escape', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Dropdown label="Actions" items={ITEMS} onSelect={onSelect} />)

    await user.click(screen.getByRole('button', { name: 'Actions' }))
    expect(await screen.findByRole('menu')).toBeInTheDocument()

    await user.keyboard('{ArrowDown}{Enter}')
    expect(onSelect).toHaveBeenCalledWith('edit', ITEMS[0])
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: 'Actions' }))
    expect(await screen.findByRole('menu')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
  })
})
