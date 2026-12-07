import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import {
  Badge,
  BADGE_MOTIONS,
  BADGE_TONES,
  DotBadge,
  GlowBadge,
  PulseBadge,
  ShineBadge,
} from './Badge.jsx'

describe('Badge', () => {
  it('renders children and defaults to pulse/neutral', () => {
    render(<Badge>Live</Badge>)
    const el = screen.getByText('Live')
    expect(el).toHaveAttribute('data-motion', 'pulse')
    expect(el).toHaveAttribute('data-tone', 'neutral')
  })

  it.each(BADGE_MOTIONS)('accepts motion=%s', (motion) => {
    const { container } = render(<Badge motion={motion}>Beta</Badge>)
    expect(container.firstChild).toHaveAttribute('data-motion', motion)
  })

  it.each(BADGE_TONES)('accepts tone=%s', (tone) => {
    const { container } = render(<Badge tone={tone}>Pro</Badge>)
    expect(container.firstChild).toHaveAttribute('data-tone', tone)
  })

  it('falls back on unknown motion and tone', () => {
    const { container } = render(
      <Badge motion="nope" tone="magenta">
        X
      </Badge>,
    )
    expect(container.firstChild).toHaveAttribute('data-motion', 'pulse')
    expect(container.firstChild).toHaveAttribute('data-tone', 'neutral')
  })

  it('renders a live dot for dot motion', () => {
    const { container } = render(<DotBadge tone="success">Online</DotBadge>)
    expect(container.querySelector('[aria-hidden]')).toBeTruthy()
    expect(container.firstChild).toHaveAttribute('data-motion', 'dot')
  })

  it('named wrappers lock their motion', () => {
    const { rerender, container } = render(<PulseBadge>A</PulseBadge>)
    expect(container.firstChild).toHaveAttribute('data-motion', 'pulse')
    rerender(<ShineBadge>A</ShineBadge>)
    expect(container.firstChild).toHaveAttribute('data-motion', 'shine')
    rerender(<GlowBadge>A</GlowBadge>)
    expect(container.firstChild).toHaveAttribute('data-motion', 'glow')
  })
})
