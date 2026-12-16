import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Terminal,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Tag } from '../components/ui/Tag'
import { RexMark } from '../components/RexMark'
import { cn } from '../lib/cn'
import { FOSSIL_UI_VERSION } from '../lib/release'
import { COMPONENT_NAV, COMPONENT_NAV_TOTAL_VARIANTS } from '../data/componentNav'

const MotionLink = motion.create(Link)

function NewRibbon() {
  return (
    <span className="pointer-events-none absolute right-0 top-0 z-20 h-16 w-16 overflow-hidden" aria-hidden>
      <span
        className={cn(
          'absolute right-[-26px] top-[12px] w-[96px] rotate-45 py-[3px] text-center',
          'bg-gradient-to-r from-indigo-600 to-violet-600 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white',
          'shadow-[0_2px_6px_rgba(79,70,229,0.35)]',
        )}
      >
        New
      </span>
    </span>
  )
}

const TeaserCard = memo(function TeaserCard({ name, count, href, icon: Icon, isNew, index }) {
  return (
    <MotionLink
      to={href}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      aria-label={`${name}, ${count}${isNew ? ', new' : ''}`}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white',
        'shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,box-shadow,border-color] duration-200',
        'hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-[0_10px_24px_-12px_rgba(15,23,42,0.22)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/45 focus-visible:ring-offset-2',
      )}
    >
      {isNew ? <NewRibbon /> : null}

      <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-50 via-white to-indigo-50">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="pointer-events-none absolute h-24 w-24 rounded-full bg-indigo-200/40 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-60" />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-200 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
          <RexMark className="h-7 w-auto sm:h-8" />
        </span>
      </div>

      <div className="flex items-center gap-3 border-t border-neutral-100 px-3.5 py-3 sm:px-4">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-medium text-neutral-900">{name}</div>
          <div className="text-[12px] text-neutral-500">{count}</div>
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-neutral-400 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-900"
          strokeWidth={2}
        />
      </div>
    </MotionLink>
  )
})

const INSTALL_COMMAND = 'npm install @fossilui/react lucide-react'

const HIGHLIGHTS = [
  'Lightweight & tree-shakeable',
  'React + Tailwind CSS v4',
  'Respects reduced motion',
  'Zero animation dependencies',
]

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
    <div className="flex w-full max-w-md min-w-0 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 py-1.5 pl-3 pr-1.5">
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
      <Tag tone="accent">Now on npm · v{FOSSIL_UI_VERSION}</Tag>
      <h1 className="mt-4 text-3xl min-[380px]:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-neutral-900 text-balance">
        A library of polished, animated components.
      </h1>
      <p className="mt-4 max-w-2xl text-neutral-600 leading-relaxed">
        {COMPONENT_NAV_TOTAL_VARIANTS}+ variants across buttons, cards, modals, inputs, navbars, heroes,
        alerts, toasts, tabs, accordion, dropdown, select, tooltip, toggles, status, and quiet.{' '}
        <span className="font-medium text-neutral-900">Lightweight by design</span> — pure CSS and native
        browser animations, so you only ship the components you import.
      </p>

      <div className="mt-6">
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

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button as={Link} to="/components/buttons" variant="primary" size="md">
          Explore components
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
        <Button
          as="a"
          href="https://www.npmjs.com/org/fossilui"
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="md"
        >
          View on npm
        </Button>
      </div>

      <div id="catalog" className="mt-12 scroll-mt-28 sm:mt-14">
        <div className="mb-5 flex items-end justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
            All families
          </h2>
          <p className="text-[12px] text-neutral-500">{COMPONENT_NAV.length} packages</p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-3 sm:gap-4"
        >
          {COMPONENT_NAV.map((t, i) => (
            <TeaserCard key={t.name} {...t} index={i} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
