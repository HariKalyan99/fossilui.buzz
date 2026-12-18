import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Sparkles, X } from 'lucide-react'
import { COMPONENT_NAV } from '../../data/componentNav'
import { FAMILY_NPM_PACKAGES } from '../../data/docsAside'
import { cn } from '../../lib/cn'

function isFamilyActive(pathname, href) {
  if (href === '/components') return pathname === '/components'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function familyVersion(href) {
  const slug = href.split('/').pop()
  return FAMILY_NPM_PACKAGES[slug]?.[0]?.version
}

function FamilyNavList({ onNavigate, className }) {
  const location = useLocation()

  return (
    <nav aria-label="Component families" className={className}>
      <div
        className={cn(
          'mb-2 flex min-h-9 items-center gap-2.5 rounded-md px-2.5 py-1.5',
          'border border-indigo-200/70 bg-indigo-50',
        )}
      >
        <span
          className={cn(
            'inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center',
            'text-indigo-600',
          )}
          aria-hidden
        >
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.25} />
        </span>
        <p className="min-w-0 text-[12px] font-semibold leading-tight tracking-tight text-indigo-950">
          Micro animated components
        </p>
      </div>
      <ul className="space-y-0.5">
        {COMPONENT_NAV.map((item) => {
          const Icon = item.icon
          const active = isFamilyActive(location.pathname, item.href)
          const version = familyVersion(item.href)
          return (
            <li key={item.href}>
              <NavLink
                to={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group flex min-h-9 items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] font-medium',
                  'transition-colors',
                  active
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900',
                )}
              >
                <Icon
                  className={cn(
                    'h-3.5 w-3.5 shrink-0',
                    active ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-700',
                  )}
                  strokeWidth={2}
                />
                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                {version ? (
                  <span
                    className={cn(
                      'shrink-0 text-[9px] font-medium tabular-nums tracking-wide',
                      active ? 'text-white/40' : 'text-neutral-400',
                    )}
                  >
                    v{version}
                  </span>
                ) : null}
                {item.isNew ? (
                  <span
                    aria-hidden
                    className={cn(
                      'relative shrink-0 rounded-sm px-1 py-px text-[8px] font-bold uppercase tracking-[0.1em]',
                      active
                        ? 'bg-white/18 text-white'
                        : 'bg-indigo-500/10 text-indigo-600 ring-1 ring-inset ring-indigo-500/15',
                    )}
                  >
                    New
                  </span>
                ) : null}
              </NavLink>
            </li>
          )
        })}
      </ul>
      <div className="mt-4 border-t border-neutral-200/90 pt-3 px-2.5">
        <Link
          to="/components"
          onClick={onNavigate}
          className={cn(
            'text-[12px] font-medium transition-colors',
            location.pathname === '/components'
              ? 'text-neutral-900'
              : 'text-neutral-500 hover:text-neutral-900',
          )}
        >
          All components
        </Link>
      </div>
    </nav>
  )
}

function MobileComponentsDrawer({ open, onClose, titleId }) {
  const panelRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    const focusable = panelRef.current?.querySelector(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    focusable?.focus?.()

    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close components menu"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-neutral-950/40 lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduceMotion ? false : { x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'fixed inset-y-0 left-0 z-50 flex w-[min(20rem,88vw)] flex-col',
              'border-r border-neutral-200 bg-white shadow-xl lg:hidden',
            )}
          >
            <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-neutral-200 px-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-600" strokeWidth={2.25} aria-hidden />
                <p id={titleId} className="truncate text-[14px] font-semibold text-neutral-900">
                  Micro animated components
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
              <FamilyNavList onNavigate={onClose} />
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}

/**
 * Shared shell for /components and every family page.
 * Desktop: sticky left family nav. Mobile/tablet (< lg): drawer.
 */
export function ComponentsDocsLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()
  const titleId = useId()
  const activeFamily =
    COMPONENT_NAV.find((item) => isFamilyActive(location.pathname, item.href)) ?? null

  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname])

  return (
    <div className="relative min-w-0 pb-16 md:pb-20">
      <div className="border-b border-neutral-200/90 bg-white/90 lg:hidden">
        <div className="flex h-12 items-center justify-between gap-3 px-4 sm:px-6 md:px-8">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={cn(
              'inline-flex min-h-9 items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-1.5',
              'text-[13px] font-medium text-neutral-800 transition-colors',
              'hover:border-neutral-300 hover:bg-neutral-50',
            )}
          >
            <Menu className="h-3.5 w-3.5 text-neutral-500" strokeWidth={2} />
            Components
          </button>
          <p className="min-w-0 truncate text-[12px] text-neutral-500">
            {activeFamily ? activeFamily.name : 'Catalog'}
          </p>
        </div>
      </div>

      <MobileComponentsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        titleId={titleId}
      />

      <div className="w-full px-4 pt-6 sm:px-6 sm:pt-8 md:px-8 lg:px-10 lg:pt-10">
        <div className="grid min-w-0 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8 xl:gap-10">
          <aside className="hidden min-w-0 lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain pr-1">
              <FamilyNavList />
            </div>
          </aside>

          <div className="min-w-0 overflow-x-clip">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
