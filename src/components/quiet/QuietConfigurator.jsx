import {
  Avatar,
  Breadcrumb,
  Divider,
  DotBreadcrumb,
  Empty,
  GlowDivider,
  GlowTag,
  Pagination,
  PillPagination,
  PulseEmpty,
  PulseTag,
  RingAvatar,
  SweepDivider,
  Tag,
} from '@fossilui/react'
import { ComponentConfigurator } from '../docs/ComponentConfigurator'
import { numberAttr, stringAttr } from '../docs/snippetAttrs'
import {
  avatarSnippet,
  breadcrumbSnippet,
  dividerSnippet,
  emptySnippet,
  paginationSnippet,
  QUIET_BREADCRUMB_DEMO,
  tagSnippet,
} from '../../data/quietDocs'

const asText = (fallback) => (value) => (value == null || value === '' ? fallback : String(value))

const VARIANT_META = {
  'Glow rule': { kind: 'divider', motion: 'glow', Component: GlowDivider, name: 'GlowDivider' },
  'Sweep rule': { kind: 'divider', motion: 'sweep', Component: SweepDivider, name: 'SweepDivider' },
  'Pulse tag': { kind: 'tag', motion: 'pulse', Component: PulseTag, name: 'PulseTag', tone: 'accent' },
  'Glow tag': { kind: 'tag', motion: 'glow', Component: GlowTag, name: 'GlowTag', tone: 'accent' },
  'Ring avatar': { kind: 'avatar', motion: 'ring', Component: RingAvatar, name: 'RingAvatar' },
  'Dot trail': { kind: 'breadcrumb', motion: 'dot', Component: DotBreadcrumb, name: 'DotBreadcrumb' },
  'Pill pages': { kind: 'pagination', motion: 'pill', Component: PillPagination, name: 'PillPagination' },
  'Pulse empty': { kind: 'empty', motion: 'pulse', Component: PulseEmpty, name: 'PulseEmpty' },
}

const DEFAULT_VARIANT = 'Glow rule'
const MOTIONS = Object.keys(VARIANT_META)
const TONES = ['neutral', 'accent', 'soft', 'success', 'warning', 'danger']

function metaOf(motionKey) {
  return VARIANT_META[motionKey] ?? VARIANT_META[DEFAULT_VARIANT]
}

function metaFromComponent(Component, motionProp) {
  const byComponent = Object.values(VARIANT_META).find((entry) => entry.Component === Component)
  if (byComponent) return byComponent
  const kindMap = [
    [Divider, 'divider'],
    [Tag, 'tag'],
    [Avatar, 'avatar'],
    [Breadcrumb, 'breadcrumb'],
    [Pagination, 'pagination'],
    [Empty, 'empty'],
  ]
  for (const [Comp, kind] of kindMap) {
    if (Component === Comp) {
      return (
        Object.values(VARIANT_META).find((entry) => entry.kind === kind && entry.motion === motionProp) ??
        Object.values(VARIANT_META).find((entry) => entry.kind === kind) ??
        VARIANT_META[DEFAULT_VARIANT]
      )
    }
  }
  return VARIANT_META[DEFAULT_VARIANT]
}

function namedSnippet(componentName, kind, attrs) {
  const builders = {
    divider: dividerSnippet,
    tag: tagSnippet,
    avatar: avatarSnippet,
    breadcrumb: breadcrumbSnippet,
    pagination: paginationSnippet,
    empty: emptySnippet,
  }
  const base = builders[kind]?.(attrs) ?? dividerSnippet(attrs)
  const importName =
    kind === 'tag'
      ? 'Tag'
      : kind === 'divider'
        ? 'Divider'
        : kind === 'avatar'
          ? 'Avatar'
          : kind === 'breadcrumb'
            ? 'Breadcrumb'
            : kind === 'pagination'
              ? 'Pagination'
              : 'Empty'
  const openTag = kind === 'tag' ? '<Tag' : `<${importName}`
  const namedOpen = kind === 'tag' ? `<${componentName}` : `<${componentName}`
  return base
    .replace(`import { ${importName} }`, `import { ${componentName} }`)
    .replace(openTag, namedOpen)
    .replace(`</${importName}>`, `</${componentName}>`)
}

/** @type {import('../docs/ComponentConfigurator').ConfiguratorSchema} */
const SCHEMA = {
  wrapperName: 'Divider',
  componentMap: {
    Divider,
    Tag,
    Avatar,
    Breadcrumb,
    Pagination,
    Empty,
    GlowDivider,
    SweepDivider,
    PulseTag,
    GlowTag,
    RingAvatar,
    DotBreadcrumb,
    PillPagination,
    PulseEmpty,
  },
  namedMotions: {
    GlowDivider: 'Glow rule',
    SweepDivider: 'Sweep rule',
    PulseTag: 'Pulse tag',
    GlowTag: 'Glow tag',
    RingAvatar: 'Ring avatar',
    DotBreadcrumb: 'Dot trail',
    PillPagination: 'Pill pages',
    PulseEmpty: 'Pulse empty',
  },
  motions: MOTIONS,
  defaults: {
    motion: DEFAULT_VARIANT,
    tone: 'accent',
    label: 'Design',
    name: 'Ada Lovelace',
    total: '5',
    page: '2',
    title: 'No results',
    description: 'Try another search.',
    duration: '',
    easing: '',
    delay: '',
  },
  fields: [
    {
      key: 'tone',
      label: 'Tone',
      type: 'select',
      options: TONES,
      disabledWhen: (s) => metaOf(s.motion).kind !== 'tag',
    },
    {
      key: 'label',
      label: 'Label',
      type: 'text',
      disabledWhen: (s) => metaOf(s.motion).kind !== 'tag',
      fromProp: asText('Design'),
    },
    {
      key: 'name',
      label: 'Name',
      type: 'text',
      disabledWhen: (s) => metaOf(s.motion).kind !== 'avatar',
      fromProp: asText('Ada Lovelace'),
    },
    {
      key: 'page',
      label: 'Page',
      type: 'text',
      disabledWhen: (s) => metaOf(s.motion).kind !== 'pagination',
      fromProp: asText('2'),
    },
    {
      key: 'total',
      label: 'Total',
      type: 'text',
      disabledWhen: (s) => metaOf(s.motion).kind !== 'pagination',
      fromProp: asText('5'),
    },
    {
      key: 'title',
      label: 'Title',
      type: 'text',
      disabledWhen: (s) => metaOf(s.motion).kind !== 'empty',
      fromProp: asText('No results'),
    },
    {
      key: 'description',
      label: 'Description',
      type: 'text',
      wide: true,
      disabledWhen: (s) => metaOf(s.motion).kind !== 'empty',
      fromProp: asText('Try another search.'),
    },
    { key: 'duration', label: 'Duration (ms)', type: 'text', placeholder: 'Default', fromProp: asText('') },
    { key: 'delay', label: 'Delay (ms)', type: 'text', placeholder: '0', fromProp: asText('') },
    {
      key: 'easing',
      label: 'Easing',
      type: 'text',
      wide: true,
      placeholder: 'ease-out or cubic-bezier(...)',
      fromProp: asText(''),
    },
  ],
  buildSnippet: (state) => {
    const meta = metaOf(state.motion)
    const timing = [
      ...numberAttr('duration', state.duration, null),
      ...stringAttr('easing', state.easing),
      ...numberAttr('delay', state.delay, null),
    ]
    if (meta.kind === 'divider') {
      const attrs = [`motion="${meta.motion}"`]
      if (meta.motion === 'glow') attrs.push('label="or"')
      return namedSnippet(meta.name, 'divider', [...attrs, ...timing])
    }
    if (meta.kind === 'tag') {
      return `import { ${meta.name} } from '@fossilui/react'

<${meta.name}
  motion="${meta.motion}"
  ${[`tone="${state.tone}"`, ...timing].filter(Boolean).join('\n  ')}
>
  ${state.label || 'Design'}
</${meta.name}>`
    }
    if (meta.kind === 'avatar') {
      return namedSnippet(meta.name, 'avatar', [
        `motion="${meta.motion}"`,
        `name="${state.name || 'Ada Lovelace'}"`,
        ...timing,
      ])
    }
    if (meta.kind === 'breadcrumb') {
      return namedSnippet(meta.name, 'breadcrumb', [`motion="${meta.motion}"`, ...timing])
    }
    if (meta.kind === 'pagination') {
      return namedSnippet(meta.name, 'pagination', [
        `motion="${meta.motion}"`,
        ...numberAttr('total', state.total, null),
        ...numberAttr('defaultPage', state.page, null),
        ...timing,
      ])
    }
    return namedSnippet(meta.name, 'empty', [
      `motion="${meta.motion}"`,
      `title="${state.title || 'No results'}"`,
      `description="${state.description || 'Try another search.'}"`,
      ...timing,
    ])
  },
  propsFromState: (state) => {
    const meta = metaOf(state.motion)
    const timing = {
      duration: state.duration === '' ? undefined : Number(state.duration),
      easing: state.easing,
      delay: state.delay === '' ? undefined : Number(state.delay),
    }
    if (meta.kind === 'divider') {
      return {
        motion: meta.motion,
        label: meta.motion === 'glow' ? 'or' : undefined,
        ...timing,
      }
    }
    if (meta.kind === 'tag') {
      return { motion: meta.motion, tone: state.tone, children: state.label || 'Design', ...timing }
    }
    if (meta.kind === 'avatar') {
      return { motion: meta.motion, name: state.name || 'Ada Lovelace', ...timing }
    }
    if (meta.kind === 'breadcrumb') {
      return { motion: meta.motion, items: QUIET_BREADCRUMB_DEMO, ...timing }
    }
    if (meta.kind === 'pagination') {
      return {
        motion: meta.motion,
        total: state.total === '' ? 5 : Number(state.total),
        page: state.page === '' ? 2 : Number(state.page),
        ...timing,
      }
    }
    return {
      motion: meta.motion,
      title: state.title || 'No results',
      description: state.description || 'Try another search.',
      ...timing,
    }
  },
  renderPreview: ({ Component, props, previewKey }) => {
    const meta = metaFromComponent(Component, props.motion)
    const Comp = meta.Component
    if (meta.kind === 'divider') {
      return <Comp key={previewKey} {...props} className="w-full max-w-xs" />
    }
    if (meta.kind === 'tag') {
      return (
        <Comp key={previewKey} tone={props.tone} motion={meta.motion}>
          {props.children ?? 'Design'}
        </Comp>
      )
    }
    if (meta.kind === 'avatar') {
      return <Comp key={previewKey} {...props} />
    }
    if (meta.kind === 'breadcrumb') {
      return <Comp key={previewKey} {...props} items={QUIET_BREADCRUMB_DEMO} className="max-w-xs" />
    }
    if (meta.kind === 'pagination') {
      return <Comp key={previewKey} {...props} />
    }
    return <Comp key={previewKey} {...props} className="w-full max-w-xs" />
  },
  previewPlacement: 'below',
  previewClassName: 'min-h-[10rem]! items-center! justify-center! p-4 sm:min-h-[11rem]!',
  description:
    'Pick a curated quiet variant. Tone applies to tags. Name applies to avatars. Page/total apply to pagination. Duration, easing, and delay time supported transitions.',
}

export function QuietConfigurator() {
  return <ComponentConfigurator schema={SCHEMA} />
}
