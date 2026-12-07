import {
  Badge,
  DotBadge,
  GlowBadge,
  GrowProgress,
  Progress,
  PulseBadge,
  PulseSkeleton,
  ShineBadge,
  ShimmerSkeleton,
  SkeletonBlock,
  StripeProgress,
} from '@fossilui/react'
import { ComponentConfigurator } from '../docs/ComponentConfigurator'
import { numberAttr, optionAttr, stringAttr } from '../docs/snippetAttrs'
import { badgeSnippet, progressSnippet, skeletonSnippet } from '../../data/statusDocs'

const asText = (fallback) => (value) => (value == null || value === '' ? fallback : String(value))

const VARIANT_META = {
  'Pulse badge': { kind: 'badge', motion: 'pulse', Component: PulseBadge, name: 'PulseBadge', tone: 'accent' },
  'Shine badge': { kind: 'badge', motion: 'shine', Component: ShineBadge, name: 'ShineBadge', tone: 'accent' },
  'Dot badge': { kind: 'badge', motion: 'dot', Component: DotBadge, name: 'DotBadge', tone: 'success' },
  'Glow badge': { kind: 'badge', motion: 'glow', Component: GlowBadge, name: 'GlowBadge', tone: 'accent' },
  'Grow progress': { kind: 'progress', motion: 'grow', Component: GrowProgress, name: 'GrowProgress', value: '64' },
  'Stripe progress': { kind: 'progress', motion: 'stripe', Component: StripeProgress, name: 'StripeProgress', value: '48' },
  'Pulse skeleton': { kind: 'skeleton', motion: 'pulse', Component: PulseSkeleton, name: 'PulseSkeleton' },
  'Shimmer skeleton': { kind: 'skeleton', motion: 'shimmer', Component: ShimmerSkeleton, name: 'ShimmerSkeleton' },
}

const DEFAULT_VARIANT = 'Pulse badge'
const MOTIONS = Object.keys(VARIANT_META)
const TONES = ['neutral', 'accent', 'success', 'warning', 'danger']

function metaOf(motionKey) {
  return VARIANT_META[motionKey] ?? VARIANT_META[DEFAULT_VARIANT]
}

function metaFromComponent(Component, motionProp) {
  const byComponent = Object.values(VARIANT_META).find((entry) => entry.Component === Component)
  if (byComponent) return byComponent
  if (Component === Badge || Component === Progress || Component === SkeletonBlock) {
    const kind = Component === Progress ? 'progress' : Component === SkeletonBlock ? 'skeleton' : 'badge'
    return (
      Object.values(VARIANT_META).find((entry) => entry.kind === kind && entry.motion === motionProp) ??
      Object.values(VARIANT_META).find((entry) => entry.kind === kind) ??
      VARIANT_META[DEFAULT_VARIANT]
    )
  }
  return VARIANT_META[DEFAULT_VARIANT]
}

function namedSnippet(componentName, kind, attrs) {
  if (kind === 'progress') {
    return progressSnippet(attrs)
      .replace('import { Progress }', `import { ${componentName} }`)
      .replace('<Progress', `<${componentName}`)
  }
  if (kind === 'skeleton') {
    return skeletonSnippet(attrs)
      .replace('import { SkeletonBlock }', `import { ${componentName === 'PulseSkeleton' || componentName === 'ShimmerSkeleton' ? 'SkeletonBlock' : componentName} }`)
      .replace('<SkeletonBlock', '<SkeletonBlock')
  }
  return badgeSnippet(attrs)
    .replace('import { Badge }', `import { ${componentName} }`)
    .replace('<Badge', `<${componentName}`)
    .replace('</Badge>', `</${componentName}>`)
}

/** @type {import('../docs/ComponentConfigurator').ConfiguratorSchema} */
const SCHEMA = {
  wrapperName: 'Badge',
  componentMap: {
    Badge,
    Progress,
    SkeletonBlock,
    PulseBadge,
    ShineBadge,
    DotBadge,
    GlowBadge,
    GrowProgress,
    StripeProgress,
    PulseSkeleton,
    ShimmerSkeleton,
  },
  namedMotions: {
    PulseBadge: 'Pulse badge',
    ShineBadge: 'Shine badge',
    DotBadge: 'Dot badge',
    GlowBadge: 'Glow badge',
    GrowProgress: 'Grow progress',
    StripeProgress: 'Stripe progress',
    PulseSkeleton: 'Pulse skeleton',
    ShimmerSkeleton: 'Shimmer skeleton',
  },
  motions: MOTIONS,
  defaults: {
    motion: DEFAULT_VARIANT,
    tone: 'accent',
    value: '64',
    label: 'Live',
    duration: '',
    easing: '',
    delay: '',
  },
  fields: [
    { key: 'tone', label: 'Tone', type: 'select', options: TONES, disabledWhen: (s) => metaOf(s.motion).kind !== 'badge' },
    { key: 'label', label: 'Label', type: 'text', disabledWhen: (s) => metaOf(s.motion).kind !== 'badge', fromProp: asText('Live') },
    { key: 'value', label: 'Value', type: 'text', disabledWhen: (s) => metaOf(s.motion).kind !== 'progress', fromProp: asText('64') },
    { key: 'duration', label: 'Duration (ms)', type: 'text', placeholder: 'Default', fromProp: asText('') },
    { key: 'delay', label: 'Delay (ms)', type: 'text', placeholder: '0', fromProp: asText('') },
    { key: 'easing', label: 'Easing', type: 'text', wide: true, placeholder: 'ease-out or cubic-bezier(...)', fromProp: asText('') },
  ],
  buildSnippet: (state) => {
    const meta = metaOf(state.motion)
    if (meta.kind === 'progress') {
      return namedSnippet(meta.name, 'progress', [
        `motion="${meta.motion}"`,
        ...numberAttr('value', state.value, null),
        'label="Upload"',
        ...numberAttr('duration', state.duration, null),
        ...stringAttr('easing', state.easing),
        ...numberAttr('delay', state.delay, null),
      ])
    }
    if (meta.kind === 'skeleton') {
      return namedSnippet(meta.name, 'skeleton', [
        `motion="${meta.motion}"`,
        ...numberAttr('duration', state.duration, null),
        ...stringAttr('easing', state.easing),
        ...numberAttr('delay', state.delay, null),
      ])
    }
    const children = state.label || 'Live'
    return `import { ${meta.name} } from '@fossilui/react'

<${meta.name}
  motion="${meta.motion}"
  ${[`tone="${state.tone}"`, ...numberAttr('duration', state.duration, null), ...stringAttr('easing', state.easing), ...numberAttr('delay', state.delay, null)].filter(Boolean).join('\n  ')}
>
  ${children}
</${meta.name}>`
  },
  propsFromState: (state) => {
    const meta = metaOf(state.motion)
    if (meta.kind === 'progress') {
      return {
        motion: meta.motion,
        value: state.value === '' ? 0 : Number(state.value),
        label: 'Upload',
        duration: state.duration === '' ? undefined : Number(state.duration),
        easing: state.easing,
        delay: state.delay === '' ? undefined : Number(state.delay),
      }
    }
    if (meta.kind === 'skeleton') {
      return {
        motion: meta.motion,
        duration: state.duration === '' ? undefined : Number(state.duration),
        easing: state.easing,
        delay: state.delay === '' ? undefined : Number(state.delay),
      }
    }
    return {
      motion: meta.motion,
      tone: state.tone,
      children: state.label || 'Live',
      duration: state.duration === '' ? undefined : Number(state.duration),
      easing: state.easing,
      delay: state.delay === '' ? undefined : Number(state.delay),
    }
  },
  renderPreview: ({ Component, props, previewKey }) => {
    const meta = metaFromComponent(Component, props.motion)
    if (meta.kind === 'progress') {
      const Comp = meta.Component
      return (
        <Comp
          key={previewKey}
          {...props}
          className="w-full max-w-xs"
        />
      )
    }
    if (meta.kind === 'skeleton') {
      return <SkeletonBlock key={previewKey} motion={meta.motion} className="w-full max-w-xs" />
    }
    const Comp = meta.Component
    return (
      <Comp key={previewKey} tone={props.tone} motion={meta.motion}>
        {props.children ?? 'Live'}
      </Comp>
    )
  },
  previewPlacement: 'below',
  previewClassName: 'min-h-[10rem]! items-center! justify-center! p-4 sm:min-h-[11rem]!',
  description:
    'Pick a curated badge, progress, or skeleton variant. Tone applies to badges. Value applies to progress. Duration, easing, and delay time supported transitions.',
}

export function StatusConfigurator() {
  return <ComponentConfigurator schema={SCHEMA} />
}
