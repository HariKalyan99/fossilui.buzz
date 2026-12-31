import {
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
  OutlineSegmented,
  PulseSteps,
  ReverseMarquee,
  RiseStatistic,
  RiseTimeline,
  ScaleCarousel,
  ScaleSteps,
  SlideCarousel,
  SlideSegmented,
} from '@fossilui/react'
import { ComponentDocPage } from '../components/docs/ComponentDocPage'
import { MotionConfigurator } from '../components/motion/MotionConfigurator'
import {
  MOTION_CAROUSEL_SLIDES,
  MOTION_FAQS,
  MOTION_IMPORT_SNIPPET,
  MOTION_IMPORT_SNIPPETS,
  MOTION_MARQUEE_ITEMS,
  MOTION_MOTION_COMPATIBILITY,
  MOTION_PROPS,
  MOTION_SEGMENTED_OPTIONS,
  MOTION_STEPS_ITEMS,
  MOTION_TIMELINE_ITEMS,
  MOTION_VARIANTS,
  MOTION_WHEN_TO_USE,
} from '../data/motionDocs'

const MOTION_COMPONENTS = {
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
}

export default function MotionPage() {
  return (
    <ComponentDocPage
      slug="motion"
      eyebrow="Motion"
      title="Segmented, steps, timeline, and more"
      description="Twenty motion variants across six atoms — slide, glow, lift, and outline segmented; pulse, glow, scale, and line steps; rise, glow, and draw timeline; count, rise, and glow statistic; slide, scale, and lift carousel; loop, reverse, and glow marquee. Install from @fossilui/react or the standalone packages."
      variants={{
        description:
          'Segmented chooses. Steps track a flow. Timeline lists events. Statistic counts. Carousel and marquee move content.',
        tag: 'Live from @fossilui/react and the standalone motion packages',
        items: MOTION_VARIANTS,
        layout: 'wide',
        tileClassName: 'gap-3! p-3! sm:min-h-0 sm:gap-4! sm:p-4! md:p-4!',
        stageClassName: 'min-h-0 items-center justify-center overflow-visible! px-3 py-3.5 sm:px-4 sm:py-4',
        renderPreview: (item) => {
          const Comp = MOTION_COMPONENTS[item.component]
          if (item.kind === 'segmented') {
            return (
              <div className="flex min-h-[3.5rem] w-full items-center justify-center px-1">
                <Comp options={MOTION_SEGMENTED_OPTIONS} defaultValue="week" />
              </div>
            )
          }
          if (item.kind === 'steps') {
            return (
              <div className="flex w-full min-h-[5.5rem] items-center justify-center px-1">
                <Comp
                  items={MOTION_STEPS_ITEMS.map(({ title }) => ({ title }))}
                  defaultCurrent={2}
                  className="w-full"
                />
              </div>
            )
          }
          if (item.kind === 'timeline') {
            return (
              <div className="flex w-full min-h-[8rem] items-center justify-center px-1 py-1">
                <Comp items={MOTION_TIMELINE_ITEMS} className="w-full" />
              </div>
            )
          }
          if (item.kind === 'statistic') {
            return (
              <div className="flex min-h-[4.5rem] w-full items-center justify-center px-1">
                <Comp value={1280} label="Downloads" />
              </div>
            )
          }
          if (item.kind === 'carousel') {
            return (
              <div className="flex w-full min-h-[9rem] items-center justify-center px-1 py-1">
                <Comp slides={MOTION_CAROUSEL_SLIDES} className="w-full" />
              </div>
            )
          }
          return (
            <div className="flex w-full min-h-[3.5rem] items-center justify-center px-1">
              <Comp items={MOTION_MARQUEE_ITEMS} className="w-full" />
            </div>
          )
        },
      }}
      importGuide={{
        description:
          'Install @fossilui/react or a single motion package, add the Tailwind @source snippet, then import Segmented, Steps, Timeline, or a named variant.',
        snippets: MOTION_IMPORT_SNIPPETS,
        importCode: MOTION_IMPORT_SNIPPET,
      }}
      whenToUse={{
        description: 'Pick the motion control for choice, sequence, a headline number, or moving content.',
        items: MOTION_WHEN_TO_USE,
      }}
      configurator={<MotionConfigurator />}
      api={{
        description:
          'Each motion primitive takes its own props. Segmented uses options/value. Steps uses current. Carousel uses slides/index.',
        props: MOTION_PROPS,
        compatibility: MOTION_MOTION_COMPATIBILITY,
        compatibilityDescription:
          'Use glow and pulse when the current choice or step must stay findable. Prefer Segmented for short exclusive choices and Tabs for panels.',
      }}
      faq={{
        description: 'Segmented vs Tabs, keyframes, and package choice.',
        items: MOTION_FAQS,
      }}
    />
  )
}
