import {
  ContextMenu,
  GlowPopover,
  GrowHoverCard,
  HoverCard,
  LiftHoverCard,
  Popconfirm,
  Popover,
  PopPopover,
  PulsePopconfirm,
  RiseContextMenu,
  ScalePopconfirm,
  WipeContextMenu,
} from '@fossilui/react'
import { ComponentConfigurator } from '../docs/ComponentConfigurator'
import { numberAttr, stringAttr } from '../docs/snippetAttrs'
import {
  contextMenuSnippet,
  hoverCardSnippet,
  OVERLAYS_MENU_DEMO,
  popconfirmSnippet,
  popoverSnippet,
} from '../../data/overlaysDocs'

const VARIANT_META = {
  'Pop popover': { kind: 'popover', motion: 'pop', Component: PopPopover, name: 'PopPopover' },
  'Glow popover': { kind: 'popover', motion: 'glow', Component: GlowPopover, name: 'GlowPopover' },
  'Wipe menu': { kind: 'context-menu', motion: 'wipe', Component: WipeContextMenu, name: 'WipeContextMenu' },
  'Rise menu': { kind: 'context-menu', motion: 'rise', Component: RiseContextMenu, name: 'RiseContextMenu' },
  'Pulse confirm': { kind: 'popconfirm', motion: 'pulse', Component: PulsePopconfirm, name: 'PulsePopconfirm' },
  'Scale confirm': { kind: 'popconfirm', motion: 'scale', Component: ScalePopconfirm, name: 'ScalePopconfirm' },
  'Lift hover card': { kind: 'hover-card', motion: 'lift', Component: LiftHoverCard, name: 'LiftHoverCard' },
  'Grow hover card': { kind: 'hover-card', motion: 'grow', Component: GrowHoverCard, name: 'GrowHoverCard' },
}

const DEFAULT_VARIANT = 'Pop popover'
const MOTIONS = Object.keys(VARIANT_META)

function metaOf(motionKey) {
  return VARIANT_META[motionKey] ?? VARIANT_META[DEFAULT_VARIANT]
}

function metaFromComponent(Component, motionProp) {
  const byComponent = Object.values(VARIANT_META).find((entry) => entry.Component === Component)
  if (byComponent) return byComponent
  const kindMap = [
    [Popover, 'popover'],
    [PopPopover, 'popover'],
    [GlowPopover, 'popover'],
    [ContextMenu, 'context-menu'],
    [WipeContextMenu, 'context-menu'],
    [RiseContextMenu, 'context-menu'],
    [Popconfirm, 'popconfirm'],
    [PulsePopconfirm, 'popconfirm'],
    [ScalePopconfirm, 'popconfirm'],
    [HoverCard, 'hover-card'],
    [LiftHoverCard, 'hover-card'],
    [GrowHoverCard, 'hover-card'],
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

function timingAttrs(state) {
  return [
    ...numberAttr('duration', state.duration),
    ...stringAttr('easing', state.easing),
    ...numberAttr('delay', state.delay),
  ]
}

function timingProps(state) {
  return {
    duration: state.duration === '' || state.duration == null ? undefined : Number(state.duration),
    easing: state.easing || undefined,
    delay: state.delay === '' || state.delay == null ? undefined : Number(state.delay),
  }
}

const SCHEMA = {
  wrapperName: 'Popover',
  motions: MOTIONS,
  // Map component tag -> configurator select label (not the raw motion prop).
  namedMotions: Object.fromEntries(
    Object.entries(VARIANT_META).map(([label, entry]) => [entry.name, label]),
  ),
  componentMap: {
    Popover,
    PopPopover,
    GlowPopover,
    ContextMenu,
    WipeContextMenu,
    RiseContextMenu,
    Popconfirm,
    PulsePopconfirm,
    ScalePopconfirm,
    HoverCard,
    LiftHoverCard,
    GrowHoverCard,
  },
  defaults: {
    motion: DEFAULT_VARIANT,
    trigger: 'Share',
    title: 'Share project',
    side: 'top',
    duration: '',
    easing: '',
    delay: '',
  },
  fields: [
    { key: 'trigger', label: 'Trigger label', type: 'text', placeholder: 'Share' },
    { key: 'title', label: 'Title', type: 'text', placeholder: 'Share project' },
    { key: 'side', label: 'Side', type: 'select', options: ['top', 'bottom', 'left', 'right'] },
    { key: 'duration', label: 'Duration (ms)', type: 'text', placeholder: '240' },
    { key: 'easing', label: 'Easing', type: 'text', placeholder: 'ease-out' },
    { key: 'delay', label: 'Delay (ms)', type: 'text', placeholder: '0' },
  ],
  buildSnippet: (state) => {
    const meta = metaOf(state.motion)
    const timing = timingAttrs(state)
    if (meta.kind === 'popover') {
      return popoverSnippet(
        [
          ...stringAttr('trigger', state.trigger || 'Share'),
          ...stringAttr('title', state.title || 'Share project'),
          ...timing,
        ],
        meta.name,
      )
    }
    if (meta.kind === 'context-menu') {
      return contextMenuSnippet(timing, meta.name)
    }
    if (meta.kind === 'popconfirm') {
      return popconfirmSnippet(
        [...stringAttr('trigger', state.trigger || 'Delete'), ...timing],
        meta.name,
      )
    }
    return hoverCardSnippet([...stringAttr('side', state.side || 'top'), ...timing], meta.name)
  },
  propsFromState: (state) => {
    const meta = metaOf(state.motion)
    const timing = timingProps(state)
    if (meta.kind === 'popover') {
      return {
        motion: meta.motion,
        trigger: state.trigger || 'Share',
        title: state.title || 'Share project',
        contained: true,
        ...timing,
      }
    }
    if (meta.kind === 'context-menu') {
      return { motion: meta.motion, items: OVERLAYS_MENU_DEMO, contained: true, ...timing }
    }
    if (meta.kind === 'popconfirm') {
      return { motion: meta.motion, trigger: state.trigger || 'Delete', contained: true, ...timing }
    }
    return { motion: meta.motion, side: state.side || 'top', contained: true, ...timing }
  },
  renderPreview: ({ Component, props, previewKey }) => {
    const meta = metaFromComponent(Component, props.motion)
    const Comp = meta.Component
    if (meta.kind === 'popover') {
      return (
        <Comp key={previewKey} {...props} contained>
          Anyone with the link can view this board.
        </Comp>
      )
    }
    if (meta.kind === 'context-menu') {
      return (
        <Comp key={previewKey} {...props} contained items={OVERLAYS_MENU_DEMO}>
          Right-click me
        </Comp>
      )
    }
    if (meta.kind === 'popconfirm') {
      return <Comp key={previewKey} {...props} contained />
    }
    return (
      <Comp
        key={previewKey}
        {...props}
        contained
        content={
          <div className="space-y-1 text-left">
            <p className="text-[13px] font-semibold text-neutral-900">Ada Lovelace</p>
            <p className="text-[12px] text-neutral-500">Mathematician · Online</p>
          </div>
        }
      >
        <button
          type="button"
          className="inline-flex min-h-9 items-center rounded-lg border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-800 shadow-sm"
        >
          @ada
        </button>
      </Comp>
    )
  },
  previewPlacement: 'below',
  previewClassName: 'min-h-[22rem] items-center justify-center overflow-visible p-6 sm:min-h-[24rem]',
  previewStyle: { minHeight: '22rem' },
  description:
    'Pick a curated overlay variant. Trigger/title apply to popover and popconfirm. Side applies to hover cards. Duration, easing, and delay time the panel entrance.',
}

export function OverlaysConfigurator() {
  return <ComponentConfigurator schema={SCHEMA} />
}
