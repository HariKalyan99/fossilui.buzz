import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Tag } from '../components/ui/Tag'
import { RexMark } from '../components/RexMark'
import { cn } from '../lib/cn'
import { FOSSIL_UI_VERSION, FOSSIL_UI_NPM_URL } from '../lib/release'
import { COMPONENT_NAV, COMPONENT_NAV_TOTAL_VARIANTS } from '../data/componentNav'

const MotionLink = motion.create(Link)

const INSTALL_COMMAND = 'npm install @fossilui/react lucide-react'

const HIGHLIGHTS = [
  'Tree-shakeable packages',
  'React + Tailwind CSS v4',
  'Respects reduced motion',
  'No animation runtime',
]

const FamilyCard = memo(function FamilyCard({ name, count, href, icon: Icon, isNew, index }) {
  return (
    <MotionLink
      to={href}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.025, 0.35), duration: 0.35 }}
      aria-label={`${name}, ${count}${isNew ? ', new' : ''}`}
      className={cn(
        'group relative flex min-h-[4.5rem] items-center gap-3 rounded-xl border border-neutral-200 bg-white px-3.5 py-3',
        'shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,box-shadow,border-color,background-color] duration-200',
        'hover:-translate-y-0.5 hover:border-neutral-300 hover:bg-neutral-50/80 hover:shadow-[0_10px_24px_-14px_rgba(15,23,42,0.2)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/45 focus-visible:ring-offset-2',
      )}
    >
      <span
        className={cn(
          'relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg',
          'border border-neutral-200 bg-gradient-to-br from-neutral-50 via-white to-indigo-50',
          'transition-colors group-hover:border-indigo-200',
        )}
      >
        <RexMark className="h-6 w-auto" />
        <span
          className={cn(
            'absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-md',
            'border border-neutral-200 bg-white text-neutral-600 shadow-sm',
            'transition-colors group-hover:border-indigo-200 group-hover:text-indigo-700',
          )}
        >
          <Icon className="h-3 w-3" strokeWidth={2} />
        </span>
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-[14px] font-semibold tracking-tight text-neutral-900">
            {name}
          </span>
        </div>
        <p className="mt-0.5 text-[12px] text-neutral-500">{count}</p>
      </div>

      <ArrowUpRight
        className="h-4 w-4 shrink-0 text-neutral-300 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-800"
        strokeWidth={2}
      />

      {isNew ? (
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute -right-px -top-px overflow-hidden rounded-tr-xl',
            'h-10 w-10',
          )}
        >
          <span
            className={cn(
              'absolute right-[-1.15rem] top-[0.35rem] w-[4.25rem] rotate-45',
              'bg-indigo-500 py-0.5 text-center text-[8px] font-bold uppercase tracking-[0.12em] text-white',
              'shadow-sm',
            )}
          >
            New
          </span>
        </span>
      ) : null}
    </MotionLink>
  )
})

function InstallCommand() {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="flex w-full max-w-xl min-w-0 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 py-1.5 pl-3 pr-1.5">
      <Terminal className="h-3.5 w-3.5 shrink-0 text-neutral-400" strokeWidth={2} />
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12.5px] text-neutral-800 [scrollbar-width:none]">
        {INSTALL_COMMAND}
      </code>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? 'Copied to clipboard' : 'Copy install command'}
        className={cn(
          'inline-flex h-8 w-8 shrink-0 touch-manipulation items-center justify-center rounded-md border border-transparent text-neutral-500',
          'transition-colors hover:border-neutral-200 hover:bg-white hover:text-neutral-900',
          copied && 'text-indigo-600',
        )}
      >
        {copied ? <Check className="h-3.5 w-3.5" strokeWidth={2} /> : <Copy className="h-3.5 w-3.5" strokeWidth={2} />}
      </button>
    </div>
  )
}

export default function Components() {
  return (
    <div className="min-w-0 pb-4">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={cn(
            'inline-flex h-12 w-12 items-center justify-center rounded-2xl',
            'border border-neutral-200 bg-gradient-to-br from-neutral-50 via-white to-indigo-50 shadow-sm',
          )}
        >
          <RexMark className="h-7 w-auto" />
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="accent">Now on npm · v{FOSSIL_UI_VERSION}</Tag>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
            Micro animated
          </span>
        </div>
      </div>

      <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.025em] text-neutral-900 text-balance min-[380px]:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        Pick a family. Preview the motion. Copy into your app.
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-600">
        {COMPONENT_NAV_TOTAL_VARIANTS}+ curated variants across {COMPONENT_NAV.length} families —
        buttons through quiet utilities. Pure CSS and native browser animations, so you only ship
        what you import.
      </p>

      <div className="mt-5">
        <InstallCommand />
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] text-neutral-500">
        {HIGHLIGHTS.map((item) => (
          <li key={item} className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-indigo-500" strokeWidth={2} />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button as={Link} to="/components/buttons" variant="primary" size="md">
          Start with Buttons
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
        <Button as="a" href={FOSSIL_UI_NPM_URL} target="_blank" rel="noopener noreferrer" variant="ghost" size="md">
          View on npm
        </Button>
      </div>

      <div id="catalog" className="mt-10 scroll-mt-28 border-t border-neutral-200/90 pt-8 sm:mt-12 sm:pt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">Browse families</h2>
            <p className="mt-1 text-[13px] text-neutral-500">
              Same list as the sidebar — open any family for variants, configurator, and API.
            </p>
          </div>
          <p className="text-[12px] tabular-nums text-neutral-500">
            {COMPONENT_NAV.length} families · {COMPONENT_NAV_TOTAL_VARIANTS}+ variants
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 gap-2.5 min-[520px]:grid-cols-2 xl:grid-cols-3 sm:gap-3"
        >
          {COMPONENT_NAV.map((item, index) => (
            <FamilyCard key={item.href} {...item} index={index} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
