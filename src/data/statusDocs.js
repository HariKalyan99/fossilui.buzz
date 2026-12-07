import {
  MOTION_TIMING_PROPS,
  TAILWIND_BASE_SNIPPET,
  VITE_SNIPPET,
  sharedFaqs,
  tailwindSourceSnippet,
} from './sharedDocs'

export const STATUS_PACKAGE = { label: 'Status', packageName: '@fossilui/react' }

export const STATUS_KEYFRAMES_SNIPPET = `/* Status motions — add once in your app CSS */
@theme {
  --animate-fossil-shimmer: fossil-shimmer 1.4s ease-in-out infinite;
  --animate-fossil-stripe: fossil-stripe 0.75s linear infinite;
  --animate-fossil-indeterminate: fossil-indeterminate 1.25s ease-in-out infinite;
}

@keyframes fossil-shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes fossil-stripe {
  0% { background-position: 0 0; }
  100% { background-position: 16px 0; }
}

@keyframes fossil-indeterminate {
  0% { transform: translateX(-120%); }
  100% { transform: translateX(320%); }
}`

export const STATUS_IMPORT_SNIPPETS = [
  {
    label: 'Install',
    code: `# Full component library
npm install @fossilui/react lucide-react

# Or one status family
npm install @fossilui/badge
npm install @fossilui/progress
npm install @fossilui/skeleton

# Required — Tailwind v4 (Vite)
npm install -D tailwindcss @tailwindcss/vite`,
  },
  { label: 'Vite', code: VITE_SNIPPET },
  { label: 'Tailwind — @fossilui/react', code: tailwindSourceSnippet('@fossilui/react') },
  { label: 'Status keyframes', code: STATUS_KEYFRAMES_SNIPPET },
  { label: 'Tailwind — base', code: TAILWIND_BASE_SNIPPET },
]

export const STATUS_IMPORT_SNIPPET = `// Full library
import { Badge, Progress, Skeleton, SkeletonBlock } from '@fossilui/react'

// Or named variants
import { PulseBadge, GrowProgress, ShimmerSkeleton } from '@fossilui/react'

// Or a single family package
import { Badge } from '@fossilui/badge'
import { Progress } from '@fossilui/progress'
import { Skeleton } from '@fossilui/skeleton'`

export function badgeSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Badge } from '@fossilui/react'

<Badge
${lines}
>
  Live
</Badge>`
}

export function progressSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Progress } from '@fossilui/react'

<Progress
${lines}
/>`
}

export function skeletonSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { SkeletonBlock } from '@fossilui/react'

<SkeletonBlock
${lines}
/>`
}

/** Eight curated status variants across Badge, Progress, and Skeleton. */
export const STATUS_VARIANTS = [
  {
    id: 'badge-pulse',
    group: 'Badge',
    kind: 'badge',
    motion: 'pulse',
    component: 'PulseBadge',
    name: 'Pulse badge',
    description: 'A soft pulse marks an active label.',
    snippet: badgeSnippet(['motion="pulse"', 'tone="accent"']),
  },
  {
    id: 'badge-shine',
    group: 'Badge',
    kind: 'badge',
    motion: 'shine',
    component: 'ShineBadge',
    name: 'Shine badge',
    description: 'Hover sweeps a light highlight across the pill.',
    snippet: badgeSnippet(['motion="shine"', 'tone="accent"']),
  },
  {
    id: 'badge-dot',
    group: 'Badge',
    kind: 'badge',
    motion: 'dot',
    component: 'DotBadge',
    name: 'Dot badge',
    description: 'A live dot sits ahead of the label.',
    snippet: badgeSnippet(['motion="dot"', 'tone="success"']),
  },
  {
    id: 'badge-glow',
    group: 'Badge',
    kind: 'badge',
    motion: 'glow',
    component: 'GlowBadge',
    name: 'Glow badge',
    description: 'A soft ring glow frames the pill.',
    snippet: badgeSnippet(['motion="glow"', 'tone="accent"']),
  },
  {
    id: 'progress-grow',
    group: 'Progress',
    kind: 'progress',
    motion: 'grow',
    component: 'GrowProgress',
    name: 'Grow progress',
    description: 'The fill grows to the current value.',
    snippet: progressSnippet(['motion="grow"', 'value={64}', 'label="Upload"']),
  },
  {
    id: 'progress-stripe',
    group: 'Progress',
    kind: 'progress',
    motion: 'stripe',
    component: 'StripeProgress',
    name: 'Stripe progress',
    description: 'Diagonal stripes march along the fill.',
    snippet: progressSnippet(['motion="stripe"', 'value={48}', 'label="Sync"']),
  },
  {
    id: 'skeleton-pulse',
    group: 'Skeleton',
    kind: 'skeleton',
    motion: 'pulse',
    component: 'PulseSkeleton',
    name: 'Pulse skeleton',
    description: 'Placeholder lines breathe while content loads.',
    snippet: skeletonSnippet(['motion="pulse"']),
  },
  {
    id: 'skeleton-shimmer',
    group: 'Skeleton',
    kind: 'skeleton',
    motion: 'shimmer',
    component: 'ShimmerSkeleton',
    name: 'Shimmer skeleton',
    description: 'A highlight sweeps across the placeholders.',
    snippet: skeletonSnippet(['motion="shimmer"']),
  },
]

export const STATUS_WHEN_TO_USE = [
  {
    title: 'Badges for state',
    body: 'Use a badge for short status labels — Live, Beta, New — next to a title or in a table cell.',
  },
  {
    title: 'Progress for known work',
    body: 'Prefer grow or stripe when you know the percent. Use indeterminate when duration is unknown.',
  },
  {
    title: 'Skeletons for structure',
    body: 'Skeleton mirrors the layout that will appear. Prefer it over a lone spinner when the page shape matters.',
  },
  {
    title: 'When not to use',
    body: 'Do not use a badge for a full sentence (use an alert). Do not use progress for a yes/no wait that needs a button state.',
  },
]

export const STATUS_PROPS = [
  {
    property: 'motion (Badge)',
    description: 'pulse, shine, dot, or glow.',
    type: "'pulse' | 'shine' | 'dot' | 'glow'",
    default: "'pulse'",
  },
  {
    property: 'tone (Badge)',
    description: 'Color treatment for the pill.',
    type: "'neutral' | 'accent' | 'success' | 'warning' | 'danger'",
    default: "'neutral'",
  },
  {
    property: 'motion (Progress)',
    description: 'grow, stripe, or indeterminate.',
    type: "'grow' | 'stripe' | 'indeterminate'",
    default: "'grow'",
  },
  {
    property: 'value (Progress)',
    description: '0–100 for grow and stripe. Ignored when indeterminate.',
    type: 'number',
    default: '0',
  },
  {
    property: 'label (Progress)',
    description: 'Accessible name for the progressbar.',
    type: 'string',
    default: "'Progress'",
  },
  {
    property: 'motion (Skeleton)',
    description: 'pulse or shimmer.',
    type: "'pulse' | 'shimmer'",
    default: "'pulse'",
  },
  {
    property: 'variant (Skeleton)',
    description: 'Shape preset for a single bone.',
    type: "'line' | 'text' | 'title' | 'avatar' | 'card'",
    default: "'line'",
  },
  ...MOTION_TIMING_PROPS,
]

export const STATUS_MOTION_COMPATIBILITY = STATUS_VARIANTS.map(({ motion, name, description, kind }) => ({
  motion: `${kind}:${motion}`,
  bestWith: kind === 'badge' ? 'titles and table cells' : kind === 'progress' ? 'uploads and sync jobs' : 'list and card loading states',
  limited: kind === 'skeleton' ? 'tiny icons where a spinner is clearer' : 'long copy inside a badge',
  notes: description.split('.')[0] + '.',
}))

export const STATUS_FAQS = [
  {
    q: 'Do I need the status keyframes snippet?',
    a: 'Yes for stripe, indeterminate, and shimmer. Pulse badge and pulse skeleton use the built-in animate-pulse utility and work without it.',
  },
  {
    q: 'Can I use indeterminate with a value?',
    a: 'The value is ignored while motion is indeterminate. Switch to grow or stripe when you know the percent.',
  },
  ...sharedFaqs('status components', '@fossilui/badge'),
]
