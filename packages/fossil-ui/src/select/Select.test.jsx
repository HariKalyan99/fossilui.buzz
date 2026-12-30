import { describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Select } from './Select.jsx'

const ITEMS = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
]

describe('Select', () => {
  it('opens the listbox and chooses with keyboard', async () => {
    const user = userEvent.setup()
    render(<Select items={ITEMS} placeholder="Framework" />)

    await user.click(screen.getByRole('button', { name: 'Framework' }))
    expect(await screen.findByRole('listbox')).toBeInTheDocument()

    await user.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
    expect(screen.getByRole('button', { name: 'Vue' })).toBeInTheDocument()
  })
})
