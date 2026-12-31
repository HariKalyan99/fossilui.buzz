import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { CopySnippetButton } from '../buttons/CopySnippetButton'
import { CodeEditor } from '../code/CodeEditor'
import { SectionHeader } from '../ui/Section'
import { Tag } from '../ui/Tag'
import { getFamilyPackages, RECENT_UPDATES } from '../../data/docsAside'
import { cn } from '../../lib/cn'

const DOC_NAV = [
  { id: 'variants', label: 'All variants' },
  { id: 'import', label: 'How to import' },
  { id: 'when-to-use', label: 'When to use' },
  { id: 'examples', label: 'Configurator' },
  { id: 'api', label: 'API' },
  { id: 'faq', label: 'FAQ' },
]

const VARIANT_GRID_CLASSES = {
  compact: 'grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4',
  /** Three-up on large screens so a trio (e.g. Switch) does not leave an empty second-row cell. */
  compact3: 'grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3 sm:gap-4',
  wide: 'grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2',
  full: 'grid grid-cols-1 gap-4 sm:gap-5',
}

function variantGridClass(layout, itemCount) {
  if ((layout ?? 'compact') === 'compact' && itemCount === 3) return VARIANT_GRID_CLASSES.compact3
  return VARIANT_GRID_CLASSES[layout ?? 'compact'] ?? VARIANT_GRID_CLASSES.compact
}

/** Group consecutive items that share the same `group` label. Ungrouped → one flat list. */
function groupVariantItems(items) {
  if (!items?.some((item) => item.group)) {
    return [{ label: null, items: items ?? [] }]
  }
  /** @type {Array<{ label: string | null, items: object[] }>} */
  const groups = []
  for (const item of items) {
    const label = item.group ?? null
    const last = groups[groups.length - 1]
    if (last && last.label === label) last.items.push(item)
    else groups.push({ label, items: [item] })
  }
  return groups
}

function VariantGroups({ variants, reduceMotion }) {
  const groups = groupVariantItems(variants.items)
  const starts = []
  let offset = 0
  for (const group of groups) {
    starts.push(offset)
    offset += group.items.length
  }

  return (
    <div className="space-y-10 sm:space-y-12">
      {groups.map((group, groupIndex) => (
        <div
          key={group.label ?? `group-${groupIndex}`}
          className={cn(groupIndex > 0 && 'border-t border-neutral-200/90 pt-10 sm:pt-12')}
        >
          {group.label ? (
            <div className="mb-4 flex min-w-0 items-center gap-3 sm:mb-5">
              <h3 className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                {group.label}
              </h3>
              <span className="h-px min-w-0 flex-1 bg-neutral-200/90" aria-hidden />
            </div>
          ) : null}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className={variantGridClass(variants.layout, group.items.length)}
          >
            {group.items.map((item, i) => (
              <motion.article
                key={item.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { delay: Math.min((starts[groupIndex] + i) * 0.04, 0.4), duration: 0.4 }
                }
                className={cn(
                  'card flex min-w-0 flex-col gap-4 overflow-visible p-4 sm:gap-6 sm:p-5 md:p-6',
                  variants.tileClassName ?? 'sm:min-h-[200px]',
                )}
              >
                <div
                  data-contained-stage=""
                  className={cn(
                    'relative isolate flex w-full min-w-0 shrink-0 items-center justify-center',
                    'overflow-x-auto overflow-y-visible rounded-lg border border-dashed border-neutral-200/90',
                    'bg-neutral-50/80 [-webkit-overflow-scrolling:touch]',
                    variants.stageClassName ??
                      'min-h-[6.5rem] px-3 py-8 sm:min-h-[7.5rem] sm:px-4 sm:py-10',
                  )}
                >
                  {variants.renderPreview(item)}
                </div>
                <div className="flex min-w-0 flex-col gap-2.5 text-center sm:gap-3">
                  <div className="space-y-1">
                    <h3 className="text-[15px] font-medium text-neutral-900">{item.name}</h3>
                    <p className="text-[12px] leading-relaxed text-neutral-500 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <CopySnippetButton code={item.snippet} />
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      ))}
    </div>
  )
}

export function DocHeading({ id, title, description }) {
  return (
    <header id={id} className="scroll-mt-20 sm:scroll-mt-24">
      <h2 className="text-xl font-semibold tracking-tight text-neutral-900 md:text-2xl">{title}</h2>
      {description ? (
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-neutral-600">{description}</p>
      ) : null}
    </header>
  )
}

const PROPS_TABLE_CELL =
  'px-4 py-3.5 text-left align-top text-[13px] leading-snug first:pl-5 last:pr-5'

function DocTable({ minWidth, columns, rows, rowKey, renderCells }) {
  return (
    <div className="mt-6 min-w-0">
      <p className="mb-2 text-[12px] text-neutral-500 md:sr-only">Swipe horizontally to see all columns</p>
      <div
        className={cn(
          'overflow-x-auto rounded-xl border border-neutral-200',
          'overscroll-x-contain [-webkit-overflow-scrolling:touch]',
        )}
      >
        <table className={cn('w-full table-fixed border-collapse text-left', minWidth)}>
          <colgroup>
            {columns.map((column) => (
              <col key={column.label} className={column.width} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50/90">
              {columns.map((column) => (
                <th
                  key={column.label}
                  scope="col"
                  className={cn(PROPS_TABLE_CELL, 'font-semibold text-neutral-900')}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[rowKey]} className="border-b border-neutral-100 last:border-0">
                {renderCells(row)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function PropsTable({ rows }) {
  return (
    <DocTable
      minWidth="min-w-[760px]"
      columns={[
        { label: 'Property', width: 'w-[22%]' },
        { label: 'Description', width: 'w-[38%]' },
        { label: 'Type', width: 'w-[28%]' },
        { label: 'Default', width: 'w-[12%]' },
      ]}
      rows={rows}
      rowKey="property"
      renderCells={(row) => (
        <>
          <td className={cn(PROPS_TABLE_CELL, 'font-mono text-[12px] font-medium text-indigo-700')}>
            {row.property}
          </td>
          <td className={cn(PROPS_TABLE_CELL, 'text-neutral-600')}>{row.description}</td>
          <td className={cn(PROPS_TABLE_CELL, 'font-mono text-[11px] text-neutral-500 break-words')}>
            {row.type}
          </td>
          <td className={cn(PROPS_TABLE_CELL, 'font-mono text-[12px] text-neutral-700')}>{row.default}</td>
        </>
      )}
    />
  )
}

function MotionCompatibilityTable({ rows }) {
  return (
    <DocTable
      minWidth="min-w-[860px]"
      columns={[
        { label: 'Motion', width: 'w-[16%]' },
        { label: 'Works best with', width: 'w-[28%]' },
        { label: 'Limited / constrained', width: 'w-[24%]' },
        { label: 'Notes', width: 'w-[32%]' },
      ]}
      rows={rows}
      rowKey="motion"
      renderCells={(row) => (
        <>
          <td className={cn(PROPS_TABLE_CELL, 'font-mono text-[12px] font-medium text-indigo-700')}>
            {row.motion}
          </td>
          <td className={cn(PROPS_TABLE_CELL, 'text-neutral-600')}>{row.bestWith}</td>
          <td className={cn(PROPS_TABLE_CELL, 'text-neutral-600')}>{row.limited}</td>
          <td className={cn(PROPS_TABLE_CELL, 'text-neutral-600')}>{row.notes}</td>
        </>
      )}
    />
  )
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-neutral-200 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full min-h-12 touch-manipulation items-center justify-between gap-4 py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-[15px] font-medium text-neutral-900">{q}</span>
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 text-neutral-500 transition-transform', open && 'rotate-180')}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-[14px] leading-relaxed text-neutral-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ReadOnlySnippet({ label, code }) {
  return (
    <div className="min-w-0 space-y-2">
      {label ? (
        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-neutral-500">{label}</p>
      ) : null}
      <CodeEditor value={code} readOnly minHeight="72px" />
    </div>
  )
}

function MobileToc({ id }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
    }
  }, [open])

  return (
    <div ref={ref} className="relative mb-6 flex justify-start 2xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className={cn(
          'inline-flex min-h-9 items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-[12px] font-medium text-neutral-700',
          'transition-colors hover:border-neutral-300 hover:text-neutral-900 active:bg-neutral-50',
        )}
      >
        On this page
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close table of contents"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 z-20 bg-transparent"
              onClick={() => setOpen(false)}
            />
            <motion.div
              id={id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="absolute left-0 top-full z-30 mt-2 w-[min(18rem,88vw)] rounded-xl border border-neutral-200 bg-white p-2 shadow-lg"
            >
              <ul className="space-y-1">
                {DOC_NAV.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'block rounded-md px-3 py-2 text-[12px] font-medium text-neutral-700',
                        'transition-colors hover:bg-neutral-50 hover:text-neutral-900',
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function NpmIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="#CB3837"
        d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"
      />
    </svg>
  )
}

function SideRail({ slug }) {
  const packages = getFamilyPackages(slug)
  const railRef = useRef(null)

  // Trap wheel over the rail so it doesn't chain to the main column.
  // Capture + non-passive: React's onWheel is passive and can't preventDefault.
  useEffect(() => {
    const el = railRef.current
    if (!el) return undefined

    const onWheel = (event) => {
      const { scrollTop, scrollHeight, clientHeight } = el
      if (scrollHeight <= clientHeight + 1) return

      event.preventDefault()
      event.stopPropagation()
      el.scrollTop += event.deltaY
    }

    el.addEventListener('wheel', onWheel, { passive: false, capture: true })
    return () => el.removeEventListener('wheel', onWheel, { capture: true })
  }, [])

  return (
    <aside className="hidden min-w-0 self-start 2xl:sticky 2xl:top-24 2xl:block">
      <div
        ref={railRef}
        className={cn(
          'max-h-[calc(100vh-7rem)] space-y-4',
          'overflow-y-auto overscroll-y-contain pr-0.5',
          '[-webkit-overflow-scrolling:touch]',
        )}
      >
        <nav
          aria-label="On this page"
          className="rounded-xl border border-neutral-200 bg-white p-3 sm:p-3.5"
        >
          <p className="px-1 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            On this page
          </p>
          <ul className="flex flex-col gap-1.5">
            {DOC_NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    'block rounded-md border border-neutral-200 bg-white px-3 py-2 text-[12px] font-medium text-neutral-600',
                    'transition-colors hover:border-neutral-300 hover:text-neutral-900 active:bg-neutral-50',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section
          aria-label="Recent updates"
          className="rounded-xl border border-neutral-200 bg-white p-3 sm:p-3.5"
        >
          <p className="px-1 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Recent updates
          </p>
          <ul className="space-y-3 px-1">
            {RECENT_UPDATES.map((item) => (
              <li key={item.title}>
                <p className="text-[10px] font-medium uppercase tracking-[0.1em] text-neutral-400">
                  {item.date}
                </p>
                <p className="mt-0.5 text-[12px] font-medium text-neutral-900">{item.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-neutral-500">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-label="Packages on npm"
          className="rounded-xl border border-neutral-200 bg-white p-3 sm:p-3.5"
        >
          <p className="px-1 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
            Packages on npm
          </p>
          <ul className="space-y-1">
            {packages.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-md px-1 py-1',
                    'transition-colors hover:bg-neutral-50',
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <NpmIcon className="h-3.5 w-3.5 shrink-0 rounded-[2px]" />
                    <span className="min-w-0 truncate font-mono text-[11px] text-neutral-800">
                      {item.name}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-neutral-500">
                    {item.version}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  )
}

/**
 * Shared layout for every component family page (buttons, cards, modals, ...).
 * Pages only supply data; section order, spacing and tile styling live here.
 *
 * @param {object} props
 * @param {string} props.slug Used for element ids, e.g. "modals".
 * @param {string} props.eyebrow
 * @param {string} props.title
 * @param {string} props.description
 * @param {object} props.variants
 * @param {string} props.variants.description
 * @param {import('react').ReactNode} props.variants.tag
 * @param {Array<{ id: string, name: string, description: string, snippet: string, group?: string }>} props.variants.items
 * @param {(item: object) => import('react').ReactNode} props.variants.renderPreview
 * @param {'compact' | 'wide' | 'full'} [props.variants.layout]
 * @param {string} [props.variants.tileClassName] Min height for each tile.
 * @param {string} [props.variants.stageClassName] Min height / padding for the dashed preview stage.
 * @param {object} props.importGuide
 * @param {string} props.importGuide.description
 * @param {Array<{ label: string, code: string }>} props.importGuide.snippets
 * @param {string} props.importGuide.importCode
 * @param {{ description: string, items: Array<{ title: string, body: string }> }} props.whenToUse
 * @param {import('react').ReactNode} props.configurator
 * @param {{ description: string, props: object[], compatibility: object[], compatibilityDescription: string }} props.api
 * @param {{ description: string, items: Array<{ q: string, a: string }> }} props.faq
 */
export function ComponentDocPage({
  slug,
  eyebrow,
  title,
  description,
  variants,
  importGuide,
  whenToUse,
  configurator,
  api,
  faq,
}) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="min-w-0 pb-8 sm:pb-10">
      <Link
        to="/components"
        className="inline-flex min-h-9 touch-manipulation items-center gap-1.5 text-[13px] font-medium text-neutral-500 transition-colors hover:text-neutral-900"
      >
        <ArrowLeft className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        Components
      </Link>

      <div className="mt-4 grid min-w-0 gap-8 sm:mt-5 2xl:grid-cols-[minmax(0,1fr)_15rem] 2xl:gap-6 2xl:items-start">
        <div className="min-w-0 overflow-x-clip">
          <SectionHeader
            className="mb-6 sm:mb-8 md:mb-10"
            eyebrow={eyebrow}
            title={title}
            description={description}
          />

          <MobileToc id={`${slug}-mobile-toc`} />

          <main className="min-w-0">
          <section className="mb-12 sm:mb-16 md:mb-20">
            <DocHeading id="variants" title="All variants" description={variants.description} />
            <Tag
              tone="accent"
              className={cn(
                'mt-4 mb-8 block w-fit max-w-full rounded-lg! px-2.5 py-1.5 text-left leading-snug whitespace-normal sm:mb-10',
                'font-medium [text-wrap:pretty]',
              )}
            >
              {variants.tag}
              <span className="mt-0.5 block font-normal normal-case tracking-normal text-indigo-600/80 sm:mt-0 sm:inline">
                <span className="hidden sm:inline"> · </span>
                use Copy component on each card
              </span>
            </Tag>

            <VariantGroups variants={variants} reduceMotion={reduceMotion} />
          </section>

          <section className="mb-12 sm:mb-16 md:mb-20">
            <DocHeading id="import" title="How to import" description={importGuide.description} />
            <div className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">
              {importGuide.snippets.map((snippet) => (
                <ReadOnlySnippet key={snippet.label} label={snippet.label} code={snippet.code} />
              ))}
            </div>
            <div className="mt-4 min-w-0">
              <ReadOnlySnippet label="Import" code={importGuide.importCode} />
            </div>
          </section>

          <section className="mb-12 sm:mb-16 md:mb-20">
            <DocHeading id="when-to-use" title="When to use" description={whenToUse.description} />
            <ul className="mt-6 grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4">
              {whenToUse.items.map((item) => (
                <li key={item.title} className="card min-w-0 p-4 sm:p-5">
                  <h3 className="text-[15px] font-medium text-neutral-900">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-neutral-600">{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12 sm:mb-16 md:mb-20">
            <DocHeading
              id="examples"
              title="Configurator"
              description="Controls and code editor stay in sync: update either one and preview updates instantly."
            />
            <div className="mt-6">{configurator}</div>
          </section>

          <section className="mb-12 sm:mb-16 md:mb-20">
            <DocHeading id="api" title="API" description={api.description} />
            <PropsTable rows={api.props} />
            <div className="mt-8">
              <h3 className="text-[15px] font-medium text-neutral-900 sm:text-base">Motion compatibility</h3>
              <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-neutral-600">
                {api.compatibilityDescription}
              </p>
              <MotionCompatibilityTable rows={api.compatibility} />
            </div>
          </section>

          <section className="min-w-0 pb-4">
            <DocHeading id="faq" title="FAQ" description={faq.description} />
            <div className="card mt-6 px-4 sm:px-6">
              {faq.items.map((item) => (
                <FAQItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </section>
          </main>
        </div>

        <SideRail slug={slug} />
      </div>
    </div>
  )
}
