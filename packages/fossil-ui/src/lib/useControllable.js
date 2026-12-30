import { useState } from 'react'

/**
 * Controlled / uncontrolled state. `undefined` means uncontrolled.
 *
 * @template T
 * @param {T | undefined} value
 * @param {T} defaultValue
 * @param {(next: T) => void} [onChange]
 * @returns {[T, (next: T) => void]}
 */
export function useControllable(value, defaultValue, onChange) {
  const [internal, setInternal] = useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal
  const setCurrent = (next) => {
    if (!isControlled) setInternal(next)
    onChange?.(next)
  }
  return [current, setCurrent]
}

/**
 * Boolean open state for overlays.
 *
 * @param {boolean | undefined} open
 * @param {boolean} [defaultOpen=false]
 * @param {(open: boolean) => void} [onOpenChange]
 */
export function useControllableOpen(open, defaultOpen = false, onOpenChange) {
  return useControllable(open, defaultOpen, onOpenChange)
}
