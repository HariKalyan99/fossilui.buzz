import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import {
  GrowProgress,
  IndeterminateProgress,
  Progress,
  PROGRESS_MOTIONS,
  StripeProgress,
} from './Progress.jsx'

describe('Progress', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'requestAnimationFrame',
      (cb) => {
        cb(0)
        return 1
      },
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('exposes a progressbar with accessible label and value', async () => {
    await act(async () => {
      render(<Progress value={64} label="Upload" />)
    })
    const bar = screen.getByRole('progressbar', { name: 'Upload' })
    expect(bar).toHaveAttribute('aria-valuenow', '64')
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
  })

  it('clamps value into 0–100', async () => {
    await act(async () => {
      render(<Progress value={140} />)
    })
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')
  })

  it.each(PROGRESS_MOTIONS)('sets data-motion=%s', async (motion) => {
    let container
    await act(async () => {
      ;({ container } = render(<Progress motion={motion} value={40} />))
    })
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it('omits valuemin/max/now for indeterminate', async () => {
    await act(async () => {
      render(<IndeterminateProgress label="Loading" />)
    })
    const bar = screen.getByRole('progressbar', { name: 'Loading' })
    expect(bar).not.toHaveAttribute('aria-valuenow')
    expect(bar).not.toHaveAttribute('aria-valuemin')
    expect(bar).not.toHaveAttribute('aria-valuemax')
  })

  it('named wrappers lock grow and stripe', async () => {
    let container
    await act(async () => {
      ;({ container } = render(<GrowProgress value={20} />))
    })
    expect(container.firstChild).toHaveAttribute('data-motion', 'grow')

    await act(async () => {
      ;({ container } = render(<StripeProgress value={20} />))
    })
    expect(container.firstChild).toHaveAttribute('data-motion', 'stripe')
  })

  it('falls back to grow for unknown motion', async () => {
    let container
    await act(async () => {
      ;({ container } = render(<Progress motion="wiggle" value={10} />))
    })
    expect(container.firstChild).toHaveAttribute('data-motion', 'grow')
  })
})
