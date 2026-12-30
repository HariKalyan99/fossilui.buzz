import {
  DotBreadcrumb,
  GlowDivider,
  GlowTag,
  PillPagination,
  PulseEmpty,
  PulseTag,
  RingAvatar,
  SweepDivider,
} from '@fossilui/react'
import { ComponentDocPage } from '../components/docs/ComponentDocPage'
import { QuietConfigurator } from '../components/quiet/QuietConfigurator'
import {
  QUIET_BREADCRUMB_DEMO,
  QUIET_FAQS,
  QUIET_IMPORT_SNIPPET,
  QUIET_IMPORT_SNIPPETS,
  QUIET_MOTION_COMPATIBILITY,
  QUIET_PROPS,
  QUIET_VARIANTS,
  QUIET_WHEN_TO_USE,
} from '../data/quietDocs'

const QUIET_COMPONENTS = {
  GlowDivider,
  SweepDivider,
  PulseTag,
  GlowTag,
  RingAvatar,
  DotBreadcrumb,
  PillPagination,
  PulseEmpty,
}

export default function QuietPage() {
  return (
    <ComponentDocPage
      slug="quiet"
      eyebrow="Quiet"
      title="Divider, tag, avatar, and more"
      description="Eight curated quiet variants across six atoms — glow and sweep rules; pulse and glow tags; ring avatar; dot breadcrumb; pill pagination; pulse empty. Each control keeps its own motion list. Install from @fossilui/react or the standalone packages."
      variants={{
        description: 'Rules separate sections. Tags filter. Avatars show presence. Trails and pages navigate. Empty fills the gap.',
        tag: 'Live from @fossilui/react and the standalone quiet packages',
        items: QUIET_VARIANTS,
        layout: 'compact',
        tileClassName: 'gap-3! p-3! sm:min-h-0 sm:gap-4! sm:p-4! md:p-4!',
        stageClassName: 'min-h-0 items-center justify-center overflow-visible! px-3 py-3.5 sm:px-4 sm:py-4',
        renderPreview: (item) => {
          const Comp = QUIET_COMPONENTS[item.component]
          if (item.kind === 'divider') {
            return (
              <div className="flex w-full min-h-[3.5rem] items-center justify-center px-1">
                <Comp
                  label={item.motion === 'glow' ? 'or' : undefined}
                  className="w-full max-w-[13.5rem]"
                />
              </div>
            )
          }
          if (item.kind === 'tag') {
            return (
              <div className="flex min-h-[3.5rem] w-full items-center justify-center px-1">
                <Comp tone="accent">{item.motion === 'glow' ? 'Pro' : 'Design'}</Comp>
              </div>
            )
          }
          if (item.kind === 'avatar') {
            return (
              <div className="flex min-h-[3.5rem] w-full items-center justify-center px-1">
                <Comp name="Ada Lovelace" />
              </div>
            )
          }
          if (item.kind === 'breadcrumb') {
            return (
              <div className="flex min-h-[3.5rem] w-full items-center justify-center px-1">
                <Comp items={QUIET_BREADCRUMB_DEMO} className="max-w-[13.5rem]" />
              </div>
            )
          }
          if (item.kind === 'pagination') {
            return (
              <div className="flex min-h-[3.5rem] w-full items-center justify-center px-1">
                <Comp total={5} defaultPage={2} />
              </div>
            )
          }
          return (
            <div className="flex w-full min-h-[7rem] items-center justify-center px-1 py-1">
              <Comp title="No results" description="Try another search." className="w-full max-w-[13.5rem]" />
            </div>
          )
        },
      }}
      importGuide={{
        description:
          'Install @fossilui/react or a single quiet package, add the Tailwind @source snippet, then import Divider, Tag, Avatar, or a named variant. SweepDivider needs the shimmer keyframe snippet.',
        snippets: QUIET_IMPORT_SNIPPETS,
        importCode: QUIET_IMPORT_SNIPPET,
      }}
      whenToUse={{
        description: 'Pick the quiet control for structure, filters, presence, or navigation — then a motion that stays noticeable without shouting.',
        items: QUIET_WHEN_TO_USE,
      }}
      configurator={<QuietConfigurator />}
      api={{
        description: 'Each quiet primitive takes its own props. Tag uses tone. Avatar uses name/src. Pagination is page-based.',
        props: QUIET_PROPS,
        compatibility: QUIET_MOTION_COMPATIBILITY,
        compatibilityDescription: 'Use glow and pulse when the quiet control must stay findable. Prefer Tag for filters and Badge for status.',
      }}
      faq={{
        description: 'Tag vs Badge, keyframes, and package choice.',
        items: QUIET_FAQS,
      }}
    />
  )
}
