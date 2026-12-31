import {
  MOTION_TIMING_PROPS,
  TAILWIND_BASE_SNIPPET,
  VITE_SNIPPET,
  sharedFaqs,
  tailwindSourceSnippet,
} from './sharedDocs'

export const MOTION_PACKAGE = { label: 'Motion', packageName: '@fossilui/react' }

export const MOTION_IMPORT_SNIPPETS = [
  {
    label: 'Install',
    code: `# Full component library
npm install @fossilui/react lucide-react

# Or one motion family
npm install @fossilui/segmented
npm install @fossilui/steps
npm install @fossilui/timeline
npm install @fossilui/statistic
npm install @fossilui/carousel
npm install @fossilui/marquee

# Required — Tailwind v4 (Vite)
npm install -D tailwindcss @tailwindcss/vite`,
  },
  { label: 'Vite', code: VITE_SNIPPET },
  { label: 'Tailwind — @fossilui/react', code: tailwindSourceSnippet('@fossilui/react') },
  { label: 'Tailwind — base', code: TAILWIND_BASE_SNIPPET },
]

export const MOTION_IMPORT_SNIPPET = `// Full library
import { Segmented, Steps, Timeline, Statistic, Carousel, Marquee } from '@fossilui/react'

// Or named variants
import {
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
} from '@fossilui/react'

// Or a single family package
import { Segmented } from '@fossilui/segmented'
import { Carousel } from '@fossilui/carousel'`

export const MOTION_SEGMENTED_OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
]

export const MOTION_STEPS_ITEMS = [
  { title: 'Account', description: 'Create a login' },
  { title: 'Profile', description: 'Add your details' },
  { title: 'Review', description: 'Confirm and ship' },
]

export const MOTION_TIMELINE_ITEMS = [
  { time: '09:10', title: 'Opened the fossil bed', description: 'Marked the first trench.' },
  { time: '11:40', title: 'Catalogued finds', description: 'Logged three fragments.' },
  { time: '16:05', title: 'Closed the site', description: 'Packed the trays for the lab.' },
]

export const MOTION_CAROUSEL_SLIDES = [
  { title: 'Coast', body: 'Field notes from the shoreline.' },
  { title: 'Ridge', body: 'A quiet study of the range.' },
  { title: 'Harbor', body: 'Lights along the pier at dusk.' },
]

export const MOTION_MARQUEE_ITEMS = ['React', 'Vite', 'Tailwind', 'Fossil UI', 'Motion', 'Docs']

function attrsBlock(attrs) {
  return attrs.map((attr) => `  ${attr}`).join('\n')
}

export function segmentedSnippet(attrs) {
  return `import { Segmented } from '@fossilui/react'

<Segmented
${attrsBlock(attrs)}
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]}
/>`
}

export function stepsSnippet(attrs) {
  return `import { Steps } from '@fossilui/react'

<Steps
${attrsBlock(attrs)}
  items={[
    { title: 'Account', description: 'Create a login' },
    { title: 'Profile', description: 'Add your details' },
    { title: 'Review', description: 'Confirm and ship' },
  ]}
/>`
}

export function timelineSnippet(attrs) {
  return `import { Timeline } from '@fossilui/react'

<Timeline
${attrsBlock(attrs)}
  items={[
    { time: '09:10', title: 'Opened the fossil bed', description: 'Marked the first trench.' },
    { time: '11:40', title: 'Catalogued finds', description: 'Logged three fragments.' },
    { time: '16:05', title: 'Closed the site', description: 'Packed the trays for the lab.' },
  ]}
/>`
}

export function statisticSnippet(attrs) {
  return `import { Statistic } from '@fossilui/react'

<Statistic
${attrsBlock(attrs)}
/>`
}

export function carouselSnippet(attrs) {
  return `import { Carousel } from '@fossilui/react'

<Carousel
${attrsBlock(attrs)}
  slides={[
    { title: 'Coast', body: 'Field notes from the shoreline.' },
    { title: 'Ridge', body: 'A quiet study of the range.' },
    { title: 'Harbor', body: 'Lights along the pier at dusk.' },
  ]}
/>`
}

export function marqueeSnippet(attrs) {
  return `import { Marquee } from '@fossilui/react'

<Marquee
${attrsBlock(attrs)}
  items={['React', 'Vite', 'Tailwind', 'Fossil UI', 'Motion', 'Docs']}
/>`
}

/** Motion variants across segmented, steps, timeline, statistic, carousel, marquee. */
export const MOTION_VARIANTS = [
  {
    id: 'segmented-slide',
    group: 'Segmented',
    kind: 'segmented',
    motion: 'slide',
    component: 'SlideSegmented',
    name: 'Slide segmented',
    description: 'A dark thumb slides under the active choice.',
    snippet: segmentedSnippet(['motion="slide"', 'defaultValue="week"']),
  },
  {
    id: 'segmented-glow',
    group: 'Segmented',
    kind: 'segmented',
    motion: 'glow',
    component: 'GlowSegmented',
    name: 'Glow segmented',
    description: 'An indigo thumb rings the active choice.',
    snippet: segmentedSnippet(['motion="glow"', 'defaultValue="week"']),
  },
  {
    id: 'segmented-lift',
    group: 'Segmented',
    kind: 'segmented',
    motion: 'lift',
    component: 'LiftSegmented',
    name: 'Lift segmented',
    description: 'A raised white thumb slides under the active choice.',
    snippet: segmentedSnippet(['motion="lift"', 'defaultValue="week"']),
  },
  {
    id: 'segmented-outline',
    group: 'Segmented',
    kind: 'segmented',
    motion: 'outline',
    component: 'OutlineSegmented',
    name: 'Outline segmented',
    description: 'A white thumb with a dark ring marks the active choice.',
    snippet: segmentedSnippet(['motion="outline"', 'defaultValue="week"']),
  },
  {
    id: 'steps-pulse',
    group: 'Steps',
    kind: 'steps',
    motion: 'pulse',
    component: 'PulseSteps',
    name: 'Pulse steps',
    description: 'The current step breathes while the flow is open.',
    snippet: stepsSnippet(['motion="pulse"', 'defaultCurrent={2}']),
  },
  {
    id: 'steps-glow',
    group: 'Steps',
    kind: 'steps',
    motion: 'glow',
    component: 'GlowSteps',
    name: 'Glow steps',
    description: 'A ring glow marks the current step.',
    snippet: stepsSnippet(['motion="glow"', 'defaultCurrent={2}']),
  },
  {
    id: 'steps-scale',
    group: 'Steps',
    kind: 'steps',
    motion: 'scale',
    component: 'ScaleSteps',
    name: 'Scale steps',
    description: 'The current step grows while the flow is open.',
    snippet: stepsSnippet(['motion="scale"', 'defaultCurrent={2}']),
  },
  {
    id: 'steps-line',
    group: 'Steps',
    kind: 'steps',
    motion: 'line',
    component: 'LineSteps',
    name: 'Line steps',
    description: 'Indigo connectors fill as the flow advances.',
    snippet: stepsSnippet(['motion="line"', 'defaultCurrent={2}']),
  },
  {
    id: 'timeline-rise',
    group: 'Timeline',
    kind: 'timeline',
    motion: 'rise',
    component: 'RiseTimeline',
    name: 'Rise timeline',
    description: 'Each event rises into place with a short stagger.',
    snippet: timelineSnippet(['motion="rise"']),
  },
  {
    id: 'timeline-glow',
    group: 'Timeline',
    kind: 'timeline',
    motion: 'glow',
    component: 'GlowTimeline',
    name: 'Glow timeline',
    description: 'The latest node pulses with an indigo glow.',
    snippet: timelineSnippet(['motion="glow"']),
  },
  {
    id: 'timeline-draw',
    group: 'Timeline',
    kind: 'timeline',
    motion: 'draw',
    component: 'DrawTimeline',
    name: 'Draw timeline',
    description: 'Events slide in as the line draws down.',
    snippet: timelineSnippet(['motion="draw"']),
  },
  {
    id: 'statistic-count',
    group: 'Statistic',
    kind: 'statistic',
    motion: 'count',
    component: 'CountStatistic',
    name: 'Count statistic',
    description: 'The number eases up to the target value.',
    snippet: statisticSnippet(['motion="count"', 'value={1280}', 'label="Downloads"']),
  },
  {
    id: 'statistic-rise',
    group: 'Statistic',
    kind: 'statistic',
    motion: 'rise',
    component: 'RiseStatistic',
    name: 'Rise statistic',
    description: 'The figure lifts as it counts to the target.',
    snippet: statisticSnippet(['motion="rise"', 'value={1280}', 'label="Downloads"']),
  },
  {
    id: 'statistic-glow',
    group: 'Statistic',
    kind: 'statistic',
    motion: 'glow',
    component: 'GlowStatistic',
    name: 'Glow statistic',
    description: 'The figure rings with a glow when it lands.',
    snippet: statisticSnippet(['motion="glow"', 'value={1280}', 'label="Downloads"']),
  },
  {
    id: 'carousel-slide',
    group: 'Carousel',
    kind: 'carousel',
    motion: 'slide',
    component: 'SlideCarousel',
    name: 'Slide carousel',
    description: 'The track slides to the next card.',
    snippet: carouselSnippet(['motion="slide"']),
  },
  {
    id: 'carousel-scale',
    group: 'Carousel',
    kind: 'carousel',
    motion: 'scale',
    component: 'ScaleCarousel',
    name: 'Scale carousel',
    description: 'Inactive cards shrink while neighbors peek.',
    snippet: carouselSnippet(['motion="scale"']),
  },
  {
    id: 'carousel-lift',
    group: 'Carousel',
    kind: 'carousel',
    motion: 'lift',
    component: 'LiftCarousel',
    name: 'Lift carousel',
    description: 'The active card lifts while neighbors peek.',
    snippet: carouselSnippet(['motion="lift"']),
  },
  {
    id: 'marquee-loop',
    group: 'Marquee',
    kind: 'marquee',
    motion: 'loop',
    component: 'LoopMarquee',
    name: 'Loop marquee',
    description: 'A ticker loops and pauses on hover.',
    snippet: marqueeSnippet(['motion="loop"']),
  },
  {
    id: 'marquee-reverse',
    group: 'Marquee',
    kind: 'marquee',
    motion: 'reverse',
    component: 'ReverseMarquee',
    name: 'Reverse marquee',
    description: 'The ticker runs the other way and pauses on hover.',
    snippet: marqueeSnippet(['motion="reverse"']),
  },
  {
    id: 'marquee-glow',
    group: 'Marquee',
    kind: 'marquee',
    motion: 'glow',
    component: 'GlowMarquee',
    name: 'Glow marquee',
    description: 'Indigo chips glow as they loop.',
    snippet: marqueeSnippet(['motion="glow"']),
  },
]

export const MOTION_WHEN_TO_USE = [
  {
    title: 'Segmented for short exclusive choices',
    body: 'Day / week / month, list / grid, and other 2–4 option switches. Prefer Tabs when each choice reveals a panel.',
  },
  {
    title: 'Steps and timeline for sequence',
    body: 'Steps for a flow the user is still in. Timeline for events that already happened.',
  },
  {
    title: 'Statistic, carousel, marquee',
    body: 'Count statistic for a headline number. Slide carousel for a short deck. Loop marquee for a strip of logos or chips.',
  },
  {
    title: 'When not to use',
    body: 'Do not use Marquee for critical copy. Do not use Carousel for primary navigation. Do not use Steps as a progress bar — that is Progress.',
  },
]

export const MOTION_PROPS = [
  {
    property: 'motion (Segmented)',
    description: 'slide, glow, lift, or outline.',
    type: "'slide' | 'glow' | 'lift' | 'outline'",
    default: "'slide'",
  },
  {
    property: 'options / value (Segmented)',
    description: 'Choice list and selected value. Controlled via value + onValueChange.',
    type: 'Array<{ value, label?, disabled? }>',
    default: 'Day / Week / Month',
  },
  {
    property: 'motion (Steps)',
    description: 'pulse, glow, scale, or line.',
    type: "'pulse' | 'glow' | 'scale' | 'line'",
    default: "'pulse'",
  },
  {
    property: 'current / items (Steps)',
    description: '1-based current step and the step list.',
    type: 'number / Array<{ title, description? }>',
    default: '1 / three demo steps',
  },
  {
    property: 'motion (Timeline)',
    description: 'rise, glow, or draw.',
    type: "'rise' | 'glow' | 'draw'",
    default: "'rise'",
  },
  {
    property: 'items (Timeline)',
    description: 'Events with title, optional time and description.',
    type: 'Array<{ title, description?, time? }>',
    default: 'three demo events',
  },
  {
    property: 'motion (Statistic)',
    description: 'count, rise, or glow.',
    type: "'count' | 'rise' | 'glow'",
    default: "'count'",
  },
  {
    property: 'value / label (Statistic)',
    description: 'Target number and optional caption. prefix, suffix, and decimals are supported.',
    type: 'number / string',
    default: '0 / —',
  },
  {
    property: 'motion (Carousel)',
    description: 'slide, scale, or lift.',
    type: "'slide' | 'scale' | 'lift'",
    default: "'slide'",
  },
  {
    property: 'slides / index (Carousel)',
    description: 'Slide list and 0-based index. Controlled via index + onIndexChange.',
    type: 'Array / number',
    default: 'three demo slides / 0',
  },
  {
    property: 'motion (Marquee)',
    description: 'loop, reverse, or glow.',
    type: "'loop' | 'reverse' | 'glow'",
    default: "'loop'",
  },
  {
    property: 'items (Marquee)',
    description: 'Ticker contents. pauseOnHover defaults to true.',
    type: 'ReactNode[]',
    default: 'demo chips',
  },
  ...MOTION_TIMING_PROPS,
]

export const MOTION_MOTION_COMPATIBILITY = MOTION_VARIANTS.map(({ motion, description, kind }) => ({
  motion: `${kind}:${motion}`,
  bestWith:
    kind === 'segmented'
      ? 'toolbars and filters'
      : kind === 'steps'
        ? 'checkout and onboarding'
        : kind === 'timeline'
          ? 'activity feeds'
          : kind === 'statistic'
            ? 'dashboards'
            : kind === 'carousel'
              ? 'feature decks'
              : 'logo strips',
  limited: kind === 'marquee' ? 'long reading copy' : 'dense data tables with no padding',
  notes: description.split('.')[0] + '.',
}))

export const MOTION_FAQS = [
  {
    q: 'Is Segmented the same as Tabs?',
    a: 'No. Segmented is a compact exclusive choice. Tabs switch panels. They live in different packages.',
  },
  {
    q: 'Do I need extra keyframes for Motion?',
    a: 'No. Segmented, steps, timeline, statistic, carousel, and marquee use CSS transitions or the Web Animations API.',
  },
  {
    q: 'How many motions does Motion ship?',
    a: 'Twenty named motions across six atoms. Segmented and Steps have four each. Timeline, Statistic, Carousel, and Marquee have three each. Every motion is on this page and in the configurator.',
  },
  ...sharedFaqs('motion components', '@fossilui/segmented'),
]
