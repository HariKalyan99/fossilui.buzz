import { useEffect, useRef } from 'react'
import { getFocusable, trapTabKey } from './focus.js'

/**
 * Move focus into an overlay panel when it becomes visible, trap Tab, restore on close.
 *
 * @param {object} options
 * @param {boolean} options.active
 * @param {import('react').RefObject<HTMLElement | null>} options.panelRef
 * @param {import('react').RefObject<HTMLElement | null>} [options.returnRef]
 * @param {'panel' | 'first'} [options.initial='first']
 * @param {boolean} [options.trap=true]
 */
export function useDialogFocus({
  active,
  panelRef,
  returnRef,
  initial = 'first',
  trap = true,
}) {
  const wasActive = useRef(false)

  useEffect(() => {
    if (!active) {
      if (wasActive.current) {
        wasActive.current = false
        returnRef?.current?.focus?.()
      }
      return undefined
    }

    wasActive.current = true
    const panel = panelRef.current
    if (!panel) return undefined

    const focusInitial = () => {
      const nodes = getFocusable(panel)
      if (initial === 'panel' || !nodes.length) {
        if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1')
        panel.focus()
        return
      }
      nodes[0].focus()
    }

    const id = window.requestAnimationFrame(focusInitial)

    if (!trap) {
      return () => window.cancelAnimationFrame(id)
    }

    const onKeyDown = (event) => trapTabKey(event, panelRef.current)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(id)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [active, initial, panelRef, returnRef, trap])
}
