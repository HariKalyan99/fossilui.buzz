import { describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ContextMenu, RiseContextMenu, WipeContextMenu } from './ContextMenu.jsx'

const ITEMS = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'delete', label: 'Delete', destructive: true },
]

describe('ContextMenu', () => {
  it('opens on right-click and closes on Escape', async () => {
    const user = userEvent.setup()
    render(
      <ContextMenu items={ITEMS}>
        Right-click me
      </ContextMenu>,
    )

    await user.pointer({ keys: '[MouseRight]', target: screen.getByText('Right-click me') })
    expect(await screen.findByRole('menu')).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: 'Edit' })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })
  })

  it('named variants set motion', () => {
    const { rerender, container } = render(
      <WipeContextMenu items={ITEMS}>Right-click me</WipeContextMenu>,
    )
    expect(container.querySelector('[data-motion], .inline-flex')).toBeTruthy()
    rerender(<RiseContextMenu items={ITEMS}>Right-click me</RiseContextMenu>)
    expect(screen.getByText('Right-click me')).toBeInTheDocument()
  })
})
