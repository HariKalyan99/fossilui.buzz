import {
  GlowPopover,
  GrowHoverCard,
  LiftHoverCard,
  PopPopover,
  PulsePopconfirm,
  RiseContextMenu,
  ScalePopconfirm,
  WipeContextMenu,
} from '@fossilui/react'
import { ComponentDocPage } from '../components/docs/ComponentDocPage'
import { OverlaysConfigurator } from '../components/overlays/OverlaysConfigurator'
import {
  OVERLAYS_FAQS,
  OVERLAYS_IMPORT_SNIPPET,
  OVERLAYS_IMPORT_SNIPPETS,
  OVERLAYS_MENU_DEMO,
  OVERLAYS_MOTION_COMPATIBILITY,
  OVERLAYS_PROPS,
  OVERLAYS_VARIANTS,
  OVERLAYS_WHEN_TO_USE,
} from '../data/overlaysDocs'

const OVERLAYS_COMPONENTS = {
  PopPopover,
  GlowPopover,
  WipeContextMenu,
  RiseContextMenu,
  PulsePopconfirm,
  ScalePopconfirm,
  LiftHoverCard,
  GrowHoverCard,
}

function HoverPreview({ Comp, side }) {
  return (
    <Comp
      contained
      side={side}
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
}

export default function OverlaysPage() {
  return (
    <ComponentDocPage
      slug="overlays"
      eyebrow="Overlays"
      title="Popover, menu, confirm, and hover card"
      description="Eight curated overlay variants — pop and glow popovers; wipe and rise context menus; pulse and scale popconfirms; lift and grow hover cards. Install from @fossilui/react or the standalone packages."
      variants={{
        description: 'Click, right-click, confirm, or hover — each card uses contained panels so previews stay in place.',
        tag: 'Live from @fossilui/react and the standalone overlay packages',
        items: OVERLAYS_VARIANTS,
        layout: 'compact',
        tileClassName: 'gap-3! p-3! sm:min-h-0 sm:gap-4! sm:p-4! md:p-4!',
        stageClassName:
          'min-h-[20.5rem] items-center justify-center overflow-visible! px-3 py-8 sm:min-h-[21.5rem] sm:px-4 sm:py-9',
        renderPreview: (item) => {
          const Comp = OVERLAYS_COMPONENTS[item.component]
          if (item.kind === 'popover') {
            return (
              <Comp contained trigger={item.motion === 'glow' ? 'Details' : 'Share'} title="Share project">
                Anyone with the link can view this board.
              </Comp>
            )
          }
          if (item.kind === 'context-menu') {
            return (
              <Comp contained items={OVERLAYS_MENU_DEMO}>
                Right-click me
              </Comp>
            )
          }
          if (item.kind === 'popconfirm') {
            return <Comp contained trigger={item.motion === 'scale' ? 'Remove' : 'Delete'} />
          }
          return <HoverPreview Comp={Comp} side={item.motion === 'grow' ? 'bottom' : 'top'} />
        },
      }}
      importGuide={{
        description:
          'Install @fossilui/react or a single overlay package, add the Tailwind @source snippet, then import Popover, ContextMenu, Popconfirm, HoverCard, or a named variant.',
        snippets: OVERLAYS_IMPORT_SNIPPETS,
        importCode: OVERLAYS_IMPORT_SNIPPET,
      }}
      whenToUse={{
        description: 'Pick the overlay that matches intent — preview, actions, or confirm — without opening a full modal.',
        items: OVERLAYS_WHEN_TO_USE,
      }}
      configurator={<OverlaysConfigurator />}
      api={{
        description: 'Shared floating timing props apply across the family. Each primitive adds its own open and content API.',
        props: OVERLAYS_PROPS,
        compatibility: OVERLAYS_MOTION_COMPATIBILITY,
        compatibilityDescription: 'Use this matrix to match motion to the overlay job.',
      }}
      faq={{
        description: 'Placement, touch, and when to prefer Tooltip or Modal.',
        items: OVERLAYS_FAQS,
      }}
    />
  )
}
