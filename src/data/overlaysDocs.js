import {
  MOTION_TIMING_PROPS,
  TAILWIND_BASE_SNIPPET,
  VITE_SNIPPET,
  sharedFaqs,
  tailwindSourceSnippet,
} from './sharedDocs'

export const OVERLAYS_PACKAGE = { label: 'Overlays', packageName: '@fossilui/react' }

export const OVERLAYS_IMPORT_SNIPPETS = [
  {
    label: 'Install',
    code: `# Full component library
npm install @fossilui/react lucide-react

# Or one overlay family
npm install @fossilui/popover
npm install @fossilui/context-menu
npm install @fossilui/popconfirm
npm install @fossilui/hover-card

# Required — Tailwind v4 (Vite)
npm install -D tailwindcss @tailwindcss/vite`,
  },
  { label: 'Vite', code: VITE_SNIPPET },
  { label: 'Tailwind — @fossilui/react', code: tailwindSourceSnippet('@fossilui/react') },
  { label: 'Tailwind — base', code: TAILWIND_BASE_SNIPPET },
]

export const OVERLAYS_IMPORT_SNIPPET = `// Full library
import { Popover, ContextMenu, Popconfirm, HoverCard } from '@fossilui/react'

// Or named variants
import {
  PopPopover,
  GlowPopover,
  WipeContextMenu,
  RiseContextMenu,
  PulsePopconfirm,
  ScalePopconfirm,
  LiftHoverCard,
  GrowHoverCard,
} from '@fossilui/react'

// Or a single family package
import { Popover } from '@fossilui/popover'
import { ContextMenu } from '@fossilui/context-menu'`

export function popoverSnippet(attrs, componentName = 'Popover') {
  const lines = attrs
    .filter((attr) => !attr.startsWith('motion=') && !attr.startsWith('motion ='))
    .map((attr) => `  ${attr}`)
    .join('\n')
  const hasTitle = attrs.some((attr) => attr.startsWith('title=') || attr.startsWith('title ='))
  return `import { ${componentName} } from '@fossilui/react'

<${componentName}
${lines}${hasTitle ? '' : '\n  title="Share project"'}
>
  Anyone with the link can view this board.
</${componentName}>`
}

export function contextMenuSnippet(attrs, componentName = 'ContextMenu') {
  const lines = attrs
    .filter((attr) => !attr.startsWith('motion=') && !attr.startsWith('motion ='))
    .map((attr) => `  ${attr}`)
    .join('\n')
  return `import { ${componentName} } from '@fossilui/react'

<${componentName}
${lines}
  items={[
    { value: 'edit', label: 'Edit' },
    { value: 'duplicate', label: 'Duplicate' },
    { value: 'delete', label: 'Delete', destructive: true },
  ]}
>
  Right-click me
</${componentName}>`
}

export function popconfirmSnippet(attrs, componentName = 'Popconfirm') {
  const lines = attrs
    .filter((attr) => !attr.startsWith('motion=') && !attr.startsWith('motion ='))
    .map((attr) => `  ${attr}`)
    .join('\n')
  return `import { ${componentName} } from '@fossilui/react'

<${componentName}
${lines}
  title="Delete file?"
  description="This cannot be undone."
  onConfirm={() => {}}
/>`
}

export function hoverCardSnippet(attrs, componentName = 'HoverCard') {
  const lines = attrs
    .filter((attr) => !attr.startsWith('motion=') && !attr.startsWith('motion ='))
    .map((attr) => `  ${attr}`)
    .join('\n')
  return `import { ${componentName} } from '@fossilui/react'

<${componentName}
${lines}
  content={
    <div>
      <p className="font-semibold">Ada Lovelace</p>
      <p className="text-neutral-500">Mathematician · Online</p>
    </div>
  }
>
  <button type="button">@ada</button>
</${componentName}>`
}

export const OVERLAYS_MENU_DEMO = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'archive', label: 'Archive' },
  { value: 'delete', label: 'Delete', destructive: true },
]

/** Eight curated overlay variants across popover, context menu, popconfirm, hover card. */
export const OVERLAYS_VARIANTS = [
  {
    id: 'popover-pop',
    group: 'Popover',
    kind: 'popover',
    motion: 'pop',
    component: 'PopPopover',
    name: 'Pop popover',
    description: 'The panel pops in with a springy scale.',
    snippet: popoverSnippet(['motion="pop"', 'trigger="Share"', 'title="Share project"']),
  },
  {
    id: 'popover-glow',
    group: 'Popover',
    kind: 'popover',
    motion: 'glow',
    component: 'GlowPopover',
    name: 'Glow popover',
    description: 'An indigo ring glow frames the open panel.',
    snippet: popoverSnippet(['motion="glow"', 'trigger="Details"', 'title="Project details"']),
  },
  {
    id: 'menu-wipe',
    group: 'Context menu',
    kind: 'context-menu',
    motion: 'wipe',
    component: 'WipeContextMenu',
    name: 'Wipe menu',
    description: 'A vertical wipe reveals menu items on right-click.',
    snippet: contextMenuSnippet(['motion="wipe"']),
  },
  {
    id: 'menu-rise',
    group: 'Context menu',
    kind: 'context-menu',
    motion: 'rise',
    component: 'RiseContextMenu',
    name: 'Rise menu',
    description: 'The menu lifts into place from the pointer.',
    snippet: contextMenuSnippet(['motion="rise"']),
  },
  {
    id: 'confirm-pulse',
    group: 'Popconfirm',
    kind: 'popconfirm',
    motion: 'pulse',
    component: 'PulsePopconfirm',
    name: 'Pulse confirm',
    description: 'Confirm pulses so destructive intent stays obvious.',
    snippet: popconfirmSnippet(['motion="pulse"', 'trigger="Delete"']),
  },
  {
    id: 'confirm-scale',
    group: 'Popconfirm',
    kind: 'popconfirm',
    motion: 'scale',
    component: 'ScalePopconfirm',
    name: 'Scale confirm',
    description: 'The confirm panel scales up from the trigger.',
    snippet: popconfirmSnippet(['motion="scale"', 'trigger="Remove"']),
  },
  {
    id: 'hover-lift',
    group: 'Hover card',
    kind: 'hover-card',
    motion: 'lift',
    component: 'LiftHoverCard',
    name: 'Lift hover card',
    description: 'A soft lift and shadow on hover preview.',
    snippet: hoverCardSnippet(['motion="lift"', 'side="top"']),
  },
  {
    id: 'hover-grow',
    group: 'Hover card',
    kind: 'hover-card',
    motion: 'grow',
    component: 'GrowHoverCard',
    name: 'Grow hover card',
    description: 'The card grows open from the anchor.',
    snippet: hoverCardSnippet(['motion="grow"', 'side="bottom"']),
  },
]

export const OVERLAYS_WHEN_TO_USE = [
  {
    title: 'Popover for rich content',
    body: 'Use Popover when the panel needs a title, copy, or controls — more than a one-line tip.',
  },
  {
    title: 'Context menu for pointer actions',
    body: 'Right-click / long-press menus for edit, duplicate, and destructive actions next to a surface.',
  },
  {
    title: 'Popconfirm for risky clicks',
    body: 'Confirm in place instead of a full modal when the action is local and reversible only by cancel.',
  },
  {
    title: 'When not to use',
    body: 'Prefer Tooltip for a single short label. Prefer Modal for multi-step or blocking workflows.',
  },
]

export const OVERLAYS_PROPS = [
  {
    name: 'motion',
    type: 'string',
    default: 'varies',
    description: 'Entrance style for the panel. Each primitive exposes a curated subset.',
  },
  {
    name: 'open / defaultOpen / onOpenChange',
    type: 'boolean / fn',
    default: 'uncontrolled',
    description: 'Controlled open state for Popover and Popconfirm.',
  },
  {
    name: 'side / align',
    type: 'string',
    default: 'bottom / center',
    description: 'Floating placement relative to the trigger (or pointer for context menus).',
  },
  {
    name: 'contained',
    type: 'boolean',
    default: 'false',
    description: 'Keep the panel inside the root for docs previews instead of portaling to body.',
  },
  {
    name: 'items',
    type: 'array',
    default: '—',
    description: 'ContextMenu actions: { value, label, disabled?, destructive? }.',
  },
  {
    name: 'onConfirm / onCancel',
    type: 'fn',
    default: '—',
    description: 'Popconfirm callbacks when the user confirms or cancels.',
  },
  {
    name: 'content / children',
    type: 'ReactNode',
    default: '—',
    description: 'HoverCard content and Popover body. HoverCard wraps a trigger child.',
  },
  ...MOTION_TIMING_PROPS,
]

export const OVERLAYS_MOTION_COMPATIBILITY = [
  {
    motion: 'pop',
    notes: 'Popover spring open. Best for short panels.',
  },
  {
    motion: 'glow',
    notes: 'Popover with indigo ring + shadow. High emphasis.',
  },
  {
    motion: 'wipe / rise',
    notes: 'Context menu entrances from the pointer.',
  },
  {
    motion: 'pulse / scale',
    notes: 'Popconfirm. Pulse accents the confirm control.',
  },
  {
    motion: 'lift / grow',
    notes: 'Hover card previews. Respect openDelay / closeDelay.',
  },
]

export const OVERLAYS_FAQS = [
  {
    q: 'How is Popover different from Tooltip?',
    a: 'Tooltip is a short label on hover. Popover holds richer content and opens on click with optional title and actions.',
  },
  {
    q: 'Does ContextMenu work on touch?',
    a: 'Browsers map long-press to contextmenu on many devices. Always offer an equivalent button menu for critical actions.',
  },
  {
    q: 'Should Popconfirm replace Modal?',
    a: 'Use Popconfirm for a single yes/no next to the trigger. Use Modal when the flow needs focus trapping or more than two actions.',
  },
  ...sharedFaqs('overlays', '@fossilui/react'),
]
