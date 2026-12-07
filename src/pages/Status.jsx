import {
  DotBadge,
  GlowBadge,
  GrowProgress,
  PulseBadge,
  PulseSkeleton,
  ShineBadge,
  ShimmerSkeleton,
  SkeletonBlock,
  StripeProgress,
} from '@fossilui/react'
import { ComponentDocPage } from '../components/docs/ComponentDocPage'
import { StatusConfigurator } from '../components/status/StatusConfigurator'
import {
  STATUS_FAQS,
  STATUS_IMPORT_SNIPPET,
  STATUS_IMPORT_SNIPPETS,
  STATUS_MOTION_COMPATIBILITY,
  STATUS_PROPS,
  STATUS_VARIANTS,
  STATUS_WHEN_TO_USE,
} from '../data/statusDocs'

const STATUS_COMPONENTS = {
  PulseBadge,
  ShineBadge,
  DotBadge,
  GlowBadge,
  GrowProgress,
  StripeProgress,
  PulseSkeleton,
  ShimmerSkeleton,
}

export default function StatusPage() {
  return (
    <ComponentDocPage
      slug="status"
      eyebrow="Status"
      title="Badge, progress, and skeleton"
      description="Eight curated status variants — pulse, shine, dot, and glow badges; grow and stripe progress; pulse and shimmer skeletons. Install from @fossilui/react or the standalone packages."
      variants={{
        description: 'Badge cards show the pill. Progress fills on mount. Skeleton blocks keep pulsing or shimmering.',
        tag: 'Live from @fossilui/react and the standalone status packages',
        items: STATUS_VARIANTS,
        layout: 'compact',
        tileClassName: 'gap-3! p-3! sm:min-h-0 sm:gap-4! sm:p-4! md:p-4!',
        stageClassName: 'min-h-0 items-center justify-center overflow-visible! px-3 py-3.5 sm:px-4 sm:py-4',
        renderPreview: (item) => {
          const Comp = STATUS_COMPONENTS[item.component]
          if (item.kind === 'progress') {
            return (
              <div className="flex w-full min-h-[3.5rem] items-center justify-center px-1">
                <Comp value={item.motion === 'stripe' ? 48 : 64} label={item.name} className="w-full max-w-[13.5rem]" />
              </div>
            )
          }
          if (item.kind === 'skeleton') {
            return (
              <div className="flex w-full min-h-[5.5rem] items-center justify-center px-1 py-1">
                <SkeletonBlock motion={item.motion} className="w-full max-w-[13.5rem]" />
              </div>
            )
          }
          const tone = item.motion === 'dot' ? 'success' : 'accent'
          const label = item.motion === 'dot' ? 'Live' : item.motion === 'glow' ? 'New' : 'Beta'
          return (
            <div className="flex min-h-[3.5rem] w-full items-center justify-center px-1">
              <Comp tone={tone}>{label}</Comp>
            </div>
          )
        },
      }}
      importGuide={{
        description:
          'Install @fossilui/react or a single status package, add the Tailwind @source snippet, then import Badge, Progress, Skeleton, or a named variant. Stripe / indeterminate / shimmer need the status keyframes snippet.',
        snippets: STATUS_IMPORT_SNIPPETS,
        importCode: STATUS_IMPORT_SNIPPET,
      }}
      whenToUse={{
        description: 'Pick the control for the job — label, meter, or placeholder — then a motion that matches how loud the status should feel.',
        items: STATUS_WHEN_TO_USE,
      }}
      configurator={<StatusConfigurator />}
      api={{
        description: 'Badge takes tone and motion. Progress takes value (or indeterminate). Skeleton takes variant and motion.',
        props: STATUS_PROPS,
        compatibility: STATUS_MOTION_COMPATIBILITY,
        compatibilityDescription: 'Use pulse and glow when the status must stay noticeable. Prefer shimmer skeletons for content-shaped loading.',
      }}
      faq={{
        description: 'Keyframes, indeterminate progress, and package choice.',
        items: STATUS_FAQS,
      }}
    />
  )
}
