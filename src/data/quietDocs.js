import {
  MOTION_TIMING_PROPS,
  TAILWIND_BASE_SNIPPET,
  VITE_SNIPPET,
  sharedFaqs,
  tailwindSourceSnippet,
} from './sharedDocs'

export const QUIET_PACKAGE = { label: 'Quiet', packageName: '@fossilui/react' }

export const QUIET_IMPORT_SNIPPETS = [
  {
    label: 'Install',
    code: `# Full component library
npm install @fossilui/react lucide-react

# Or one quiet family
npm install @fossilui/divider
npm install @fossilui/tag
npm install @fossilui/avatar
npm install @fossilui/breadcrumb
npm install @fossilui/pagination
npm install @fossilui/empty

# Required — Tailwind v4 (Vite)
npm install -D tailwindcss @tailwindcss/vite`,
  },
  { label: 'Vite', code: VITE_SNIPPET },
  { label: 'Tailwind — @fossilui/react', code: tailwindSourceSnippet('@fossilui/react') },
  {
    label: 'Quiet keyframes (sweep divider)',
    code: `/* Reuse status shimmer for SweepDivider — add once */
@theme {
  --animate-fossil-shimmer: fossil-shimmer 1.4s ease-in-out infinite;
}
@keyframes fossil-shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}`,
  },
  { label: 'Tailwind — base', code: TAILWIND_BASE_SNIPPET },
]

export const QUIET_IMPORT_SNIPPET = `// Full library
import { Divider, Tag, Avatar, Breadcrumb, Pagination, Empty } from '@fossilui/react'

// Or named variants
import { GlowDivider, PulseTag, RingAvatar, DotBreadcrumb, PillPagination, PulseEmpty } from '@fossilui/react'

// Or a single family package
import { Divider } from '@fossilui/divider'
import { Tag } from '@fossilui/tag'
import { Avatar } from '@fossilui/avatar'`

export function dividerSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Divider } from '@fossilui/react'

<Divider
${lines}
/>`
}

export function tagSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Tag } from '@fossilui/react'

<Tag
${lines}
>
  Design
</Tag>`
}

export function avatarSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Avatar } from '@fossilui/react'

<Avatar
${lines}
/>`
}

export function breadcrumbSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Breadcrumb } from '@fossilui/react'

<Breadcrumb
${lines}
  items={[
    { label: 'Home', href: '#' },
    { label: 'Library', href: '#' },
    { label: 'Data' },
  ]}
/>`
}

export function paginationSnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Pagination } from '@fossilui/react'

<Pagination
${lines}
/>`
}

export function emptySnippet(attrs) {
  const lines = attrs.map((attr) => `  ${attr}`).join('\n')
  return `import { Empty } from '@fossilui/react'

<Empty
${lines}
/>`
}

/** Eight curated quiet variants across divider, tag, avatar, breadcrumb, pagination, empty. */
export const QUIET_VARIANTS = [
  {
    id: 'divider-glow',
    group: 'Divider',
    kind: 'divider',
    motion: 'glow',
    component: 'GlowDivider',
    name: 'Glow rule',
    description: 'A soft indigo pulse marks the rule.',
    snippet: dividerSnippet(['motion="glow"', 'label="or"']),
  },
  {
    id: 'divider-sweep',
    group: 'Divider',
    kind: 'divider',
    motion: 'sweep',
    component: 'SweepDivider',
    name: 'Sweep rule',
    description: 'A highlight travels along the line.',
    snippet: dividerSnippet(['motion="sweep"']),
  },
  {
    id: 'tag-pulse',
    group: 'Tag',
    kind: 'tag',
    motion: 'pulse',
    component: 'PulseTag',
    name: 'Pulse tag',
    description: 'A quiet pulse for filter chips.',
    snippet: tagSnippet(['motion="pulse"', 'tone="accent"']),
  },
  {
    id: 'tag-glow',
    group: 'Tag',
    kind: 'tag',
    motion: 'glow',
    component: 'GlowTag',
    name: 'Glow tag',
    description: 'A soft ring glow frames the chip.',
    snippet: tagSnippet(['motion="glow"', 'tone="accent"']),
  },
  {
    id: 'avatar-ring',
    group: 'Avatar',
    kind: 'avatar',
    motion: 'ring',
    component: 'RingAvatar',
    name: 'Ring avatar',
    description: 'A pulsing ring marks presence.',
    snippet: avatarSnippet(['motion="ring"', 'name="Ada Lovelace"']),
  },
  {
    id: 'breadcrumb-dot',
    group: 'Breadcrumb',
    kind: 'breadcrumb',
    motion: 'dot',
    component: 'DotBreadcrumb',
    name: 'Dot trail',
    description: 'The current crumb keeps a live dot.',
    snippet: breadcrumbSnippet(['motion="dot"']),
  },
  {
    id: 'pagination-pill',
    group: 'Pagination',
    kind: 'pagination',
    motion: 'pill',
    component: 'PillPagination',
    name: 'Pill pages',
    description: 'A pill slides under the active page.',
    snippet: paginationSnippet(['motion="pill"']),
  },
  {
    id: 'empty-pulse',
    group: 'Empty',
    kind: 'empty',
    motion: 'pulse',
    component: 'PulseEmpty',
    name: 'Pulse empty',
    description: 'An icon well breathes when there is nothing to show.',
    snippet: emptySnippet(['motion="pulse"']),
  },
]

export const QUIET_WHEN_TO_USE = [
  {
    title: 'Dividers for structure',
    body: 'Use a glow or sweep rule between sections — labeled “or” works well on auth forms.',
  },
  {
    title: 'Tags for filters',
    body: 'Prefer Tag over Badge when the chip is a filter or category, not a live status.',
  },
  {
    title: 'Avatar, trail, pages',
    body: 'Ring avatar for online presence. Dot breadcrumb for the current crumb. Pill pagination for compact lists.',
  },
  {
    title: 'When not to use',
    body: 'Do not use Empty for loading (use Skeleton). Do not use Tag for critical alerts (use Alert).',
  },
]

export const QUIET_PROPS = [
  {
    property: 'motion (Divider)',
    description: 'glow or sweep.',
    type: "'glow' | 'sweep'",
    default: "'glow'",
  },
  {
    property: 'label (Divider)',
    description: 'Optional center label on horizontal rules.',
    type: 'string',
    default: '—',
  },
  {
    property: 'motion (Tag)',
    description: 'pulse or glow.',
    type: "'pulse' | 'glow'",
    default: "'pulse'",
  },
  {
    property: 'tone (Tag)',
    description: 'Color treatment for the chip.',
    type: "'neutral' | 'accent' | 'soft' | 'success' | 'warning' | 'danger'",
    default: "'soft'",
  },
  {
    property: 'motion (Avatar)',
    description: 'ring or halo.',
    type: "'ring' | 'halo'",
    default: "'ring'",
  },
  {
    property: 'name (Avatar)',
    description: 'Used for initials and accessible label.',
    type: 'string',
    default: "''",
  },
  {
    property: 'items (Breadcrumb)',
    description: 'Crumb list with label, optional href, optional current.',
    type: 'Array<{ label, href?, current? }>',
    default: '[]',
  },
  {
    property: 'page / total (Pagination)',
    description: '1-based page and total count. Controlled via page + onPageChange.',
    type: 'number',
    default: '1 / 5',
  },
  {
    property: 'title / description (Empty)',
    description: 'Copy for the empty panel.',
    type: 'ReactNode',
    default: 'defaults provided',
  },
  ...MOTION_TIMING_PROPS,
]

export const QUIET_MOTION_COMPATIBILITY = QUIET_VARIANTS.map(({ motion, name, description, kind }) => ({
  motion: `${kind}:${motion}`,
  bestWith:
    kind === 'divider'
      ? 'forms and section breaks'
      : kind === 'tag'
        ? 'filter bars'
        : kind === 'avatar'
          ? 'presence and comments'
          : kind === 'breadcrumb'
            ? 'nested docs'
            : kind === 'pagination'
              ? 'tables and grids'
              : 'search and empty lists',
  limited: kind === 'empty' ? 'full-page marketing heroes' : 'dense data tables with no padding',
  notes: description.split('.')[0] + '.',
}))

export const QUIET_FAQS = [
  {
    q: 'Is Tag the same as Badge?',
    a: 'No. Badge is for short status labels (Live, Beta). Tag is for filters and categories. They live in different packages.',
  },
  {
    q: 'Do I need keyframes for Quiet?',
    a: 'Only SweepDivider needs the fossil-shimmer keyframe (same snippet as Status). Everything else uses built-in pulse or CSS transitions.',
  },
  ...sharedFaqs('quiet components', '@fossilui/divider'),
]

export const QUIET_BREADCRUMB_DEMO = [
  { label: 'Home', href: '#' },
  { label: 'Library', href: '#' },
  { label: 'Data' },
]
