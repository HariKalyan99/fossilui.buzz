import {
  Carousel,
  CountStatistic,
  DrawTimeline,
  GlowMarquee,
  GlowSegmented,
  GlowStatistic,
  GlowSteps,
  GlowTimeline,
  LiftCarousel,
  LiftSegmented,
  LineSteps,
  LoopMarquee,
  Marquee,
  OutlineSegmented,
  PulseSteps,
  ReverseMarquee,
  RiseStatistic,
  RiseTimeline,
  ScaleCarousel,
  ScaleSteps,
  Segmented,
  SlideCarousel,
  SlideSegmented,
  Statistic,
  Steps,
  Timeline,
} from '@fossilui/react'
import { ComponentConfigurator } from '../docs/ComponentConfigurator'
import { numberAttr, stringAttr } from '../docs/snippetAttrs'
import {
  carouselSnippet,
  marqueeSnippet,
  MOTION_CAROUSEL_SLIDES,
  MOTION_MARQUEE_ITEMS,
  MOTION_SEGMENTED_OPTIONS,
  MOTION_STEPS_ITEMS,
  MOTION_TIMELINE_ITEMS,
  segmentedSnippet,
  statisticSnippet,
  stepsSnippet,
  timelineSnippet,
} from '../../data/motionDocs'

const asText = (fallback) => (value) => (value == null || value === '' ? fallback : String(value))

const VARIANT_META = {
  'Slide segmented': { kind: 'segmented', motion: 'slide', Component: SlideSegmented, name: 'SlideSegmented' },
  'Glow segmented': { kind: 'segmented', motion: 'glow', Component: GlowSegmented, name: 'GlowSegmented' },
  'Pulse steps': { kind: 'steps', motion: 'pulse', Component: PulseSteps, name: 'PulseSteps' },
  'Glow steps': { kind: 'steps', motion: 'glow', Component: GlowSteps, name: 'GlowSteps' },
  'Rise timeline': { kind: 'timeline', motion: 'rise', Component: RiseTimeline, name: 'RiseTimeline' },
  'Count statistic': { kind: 'statistic', motion: 'count', Component: CountStatistic, name: 'CountStatistic' },
  'Slide carousel': { kind: 'carousel', motion: 'slide', Component: SlideCarousel, name: 'SlideCarousel' },
  'Loop marquee': { kind: 'marquee', motion: 'loop', Component: LoopMarquee, name: 'LoopMarquee' },
  'Lift segmented': { kind: 'segmented', motion: 'lift', Component: LiftSegmented, name: 'LiftSegmented' },
  'Outline segmented': { kind: 'segmented', motion: 'outline', Component: OutlineSegmented, name: 'OutlineSegmented' },
  'Scale steps': { kind: 'steps', motion: 'scale', Component: ScaleSteps, name: 'ScaleSteps' },
  'Line steps': { kind: 'steps', motion: 'line', Component: LineSteps, name: 'LineSteps' },
  'Glow timeline': { kind: 'timeline', motion: 'glow', Component: GlowTimeline, name: 'GlowTimeline' },
  'Draw timeline': { kind: 'timeline', motion: 'draw', Component: DrawTimeline, name: 'DrawTimeline' },
  'Rise statistic': { kind: 'statistic', motion: 'rise', Component: RiseStatistic, name: 'RiseStatistic' },
  'Glow statistic': { kind: 'statistic', motion: 'glow', Component: GlowStatistic, name: 'GlowStatistic' },
  'Scale carousel': { kind: 'carousel', motion: 'scale', Component: ScaleCarousel, name: 'ScaleCarousel' },
  'Lift carousel': { kind: 'carousel', motion: 'lift', Component: LiftCarousel, name: 'LiftCarousel' },
  'Reverse marquee': { kind: 'marquee', motion: 'reverse', Component: ReverseMarquee, name: 'ReverseMarquee' },
  'Glow marquee': { kind: 'marquee', motion: 'glow', Component: GlowMarquee, name: 'GlowMarquee' },
}

const DEFAULT_VARIANT = 'Slide segmented'
const MOTIONS = Object.keys(VARIANT_META)

function metaOf(motionKey) {
  return VARIANT_META[motionKey] ?? VARIANT_META[DEFAULT_VARIANT]
}

function metaFromComponent(Component, motionProp) {
  const byComponent = Object.values(VARIANT_META).find((entry) => entry.Component === Component)
  if (byComponent) return byComponent
  const kindMap = [
    [Segmented, 'segmented'],
    [Steps, 'steps'],
    [Timeline, 'timeline'],
    [Statistic, 'statistic'],
    [Carousel, 'carousel'],
    [Marquee, 'marquee'],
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
    segmented: segmentedSnippet,
    steps: stepsSnippet,
    timeline: timelineSnippet,
    statistic: statisticSnippet,
    carousel: carouselSnippet,
    marquee: marqueeSnippet,
  }
  const importName =
    kind === 'segmented'
      ? 'Segmented'
      : kind === 'steps'
        ? 'Steps'
        : kind === 'timeline'
          ? 'Timeline'
          : kind === 'statistic'
            ? 'Statistic'
            : kind === 'carousel'
              ? 'Carousel'
              : 'Marquee'
  return builders[kind](attrs)
    .replace(`import { ${importName} }`, `import { ${componentName} }`)
    .replace(`<${importName}`, `<${componentName}`)
}

/** @type {import('../docs/ComponentConfigurator').ConfiguratorSchema} */
const SCHEMA = {
  wrapperName: 'Segmented',
  componentMap: {
    Segmented,
    Steps,
    Timeline,
    Statistic,
    Carousel,
    Marquee,
    SlideSegmented,
    GlowSegmented,
    LiftSegmented,
    OutlineSegmented,
    PulseSteps,
    GlowSteps,
    ScaleSteps,
    LineSteps,
    RiseTimeline,
    GlowTimeline,
    DrawTimeline,
    CountStatistic,
    RiseStatistic,
    GlowStatistic,
    SlideCarousel,
    ScaleCarousel,
    LiftCarousel,
    LoopMarquee,
    ReverseMarquee,
    GlowMarquee,
  },
  namedMotions: {
    SlideSegmented: 'Slide segmented',
    GlowSegmented: 'Glow segmented',
    LiftSegmented: 'Lift segmented',
    OutlineSegmented: 'Outline segmented',
    PulseSteps: 'Pulse steps',
    GlowSteps: 'Glow steps',
    ScaleSteps: 'Scale steps',
    LineSteps: 'Line steps',
    RiseTimeline: 'Rise timeline',
    GlowTimeline: 'Glow timeline',
    DrawTimeline: 'Draw timeline',
    CountStatistic: 'Count statistic',
    RiseStatistic: 'Rise statistic',
    GlowStatistic: 'Glow statistic',
    SlideCarousel: 'Slide carousel',
    ScaleCarousel: 'Scale carousel',
    LiftCarousel: 'Lift carousel',
    LoopMarquee: 'Loop marquee',
    ReverseMarquee: 'Reverse marquee',
    GlowMarquee: 'Glow marquee',
  },
  motions: MOTIONS,
  defaults: {
    motion: DEFAULT_VARIANT,
    value: '1280',
    label: 'Downloads',
    duration: '',
    easing: '',
    delay: '',
  },
  fields: [
    {
      key: 'value',
      label: 'Value',
      type: 'text',
      disabledWhen: (s) => metaOf(s.motion).kind !== 'statistic',
      fromProp: asText('1280'),
    },
    {
      key: 'label',
      label: 'Label',
      type: 'text',
      disabledWhen: (s) => metaOf(s.motion).kind !== 'statistic',
      fromProp: asText('Downloads'),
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
    if (meta.kind === 'segmented') {
      return namedSnippet(meta.name, 'segmented', [`motion="${meta.motion}"`, 'defaultValue="week"', ...timing])
    }
    if (meta.kind === 'steps') {
      return namedSnippet(meta.name, 'steps', [`motion="${meta.motion}"`, 'defaultCurrent={2}', ...timing])
    }
    if (meta.kind === 'timeline') {
      return namedSnippet(meta.name, 'timeline', [`motion="${meta.motion}"`, ...timing])
    }
    if (meta.kind === 'statistic') {
      return namedSnippet(meta.name, 'statistic', [
        `motion="${meta.motion}"`,
        ...numberAttr('value', state.value, null),
        `label="${state.label || 'Downloads'}"`,
        ...timing,
      ])
    }
    if (meta.kind === 'carousel') {
      return namedSnippet(meta.name, 'carousel', [`motion="${meta.motion}"`, ...timing])
    }
    return namedSnippet(meta.name, 'marquee', [`motion="${meta.motion}"`, ...timing])
  },
  propsFromState: (state) => {
    const meta = metaOf(state.motion)
    const timing = {
      duration: state.duration === '' ? undefined : Number(state.duration),
      easing: state.easing,
      delay: state.delay === '' ? undefined : Number(state.delay),
    }
    if (meta.kind === 'segmented') {
      return { motion: meta.motion, options: MOTION_SEGMENTED_OPTIONS, defaultValue: 'week', ...timing }
    }
    if (meta.kind === 'steps') {
      return { motion: meta.motion, items: MOTION_STEPS_ITEMS, defaultCurrent: 2, ...timing }
    }
    if (meta.kind === 'timeline') {
      return { motion: meta.motion, items: MOTION_TIMELINE_ITEMS, ...timing }
    }
    if (meta.kind === 'statistic') {
      return {
        motion: meta.motion,
        value: state.value === '' ? 1280 : Number(state.value),
        label: state.label || 'Downloads',
        ...timing,
      }
    }
    if (meta.kind === 'carousel') {
      return { motion: meta.motion, slides: MOTION_CAROUSEL_SLIDES, ...timing }
    }
    return { motion: meta.motion, items: MOTION_MARQUEE_ITEMS, ...timing }
  },
  renderPreview: ({ Component, props, previewKey }) => {
    const meta = metaFromComponent(Component, props.motion)
    const Comp = meta.Component
    if (meta.kind === 'segmented') {
      return <Comp key={previewKey} {...props} />
    }
    if (meta.kind === 'statistic') {
      return <Comp key={previewKey} {...props} />
    }
    return (
      <div className="w-full max-w-sm">
        <Comp key={previewKey} {...props} />
      </div>
    )
  },
  previewPlacement: 'below',
  previewClassName: 'min-h-[11rem]! items-center! justify-center! p-4 sm:min-h-[12rem]!',
  description:
    'Pick any motion variant. Value and label apply to statistics. Duration, easing, and delay time supported transitions.',
}

export function MotionConfigurator() {
  return <ComponentConfigurator schema={SCHEMA} />
}
