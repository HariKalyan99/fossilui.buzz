import {
  Activity,
  AppWindow,
  Bell,
  CircleAlert,
  CreditCard,
  GalleryHorizontal,
  Info,
  LayoutTemplate,
  ListFilter,
  Menu,
  Minus,
  MousePointerClick,
  PanelsTopLeft,
  PanelTop,
  Rows3,
  Sparkles,
  TextCursorInput,
  ToggleLeft,
} from 'lucide-react'

/**
 * Shared Components catalog — index grid, docs sidebar, and mobile drawer.
 * Order matches shipping / docs preference (Buttons first), not alphabetical.
 * The last NEW_FAMILY_COUNT entries get a New ribbon.
 */
const NEW_FAMILY_COUNT = 5

const COMPONENT_NAV_BASE = [
  { name: 'Buttons', count: '11 variants', href: '/components/buttons', icon: MousePointerClick },
  { name: 'Cards', count: '8 variants', href: '/components/cards', icon: CreditCard },
  { name: 'Modals', count: '8 variants', href: '/components/modals', icon: AppWindow },
  { name: 'Inputs', count: '8 variants', href: '/components/inputs', icon: TextCursorInput },
  { name: 'Navbars', count: '7 variants', href: '/components/navbars', icon: PanelTop },
  { name: 'Hero blocks', count: '8 variants', href: '/components/heroes', icon: LayoutTemplate },
  { name: 'Alerts', count: '8 variants', href: '/components/alerts', icon: CircleAlert },
  { name: 'Toasts', count: '8 variants', href: '/components/toasts', icon: Bell },
  { name: 'Tabs', count: '8 variants', href: '/components/tabs', icon: GalleryHorizontal },
  { name: 'Accordion', count: '8 variants', href: '/components/accordion', icon: Rows3 },
  { name: 'Dropdown', count: '8 variants', href: '/components/dropdown', icon: Menu },
  { name: 'Select', count: '8 variants', href: '/components/select', icon: ListFilter },
  { name: 'Tooltip', count: '8 variants', href: '/components/tooltip', icon: Info },
  { name: 'Toggles', count: '8 variants', href: '/components/toggles', icon: ToggleLeft },
  { name: 'Status', count: '8 variants', href: '/components/status', icon: Activity },
  { name: 'Quiet', count: '8 variants', href: '/components/quiet', icon: Minus },
  { name: 'Overlays', count: '8 variants', href: '/components/overlays', icon: PanelsTopLeft },
  { name: 'Motion', count: '20 variants', href: '/components/motion', icon: Sparkles },
]

export const COMPONENT_NAV = COMPONENT_NAV_BASE.map((item, index, list) => ({
  ...item,
  isNew: index >= list.length - NEW_FAMILY_COUNT,
}))

export const COMPONENT_NAV_TOTAL_VARIANTS = COMPONENT_NAV.reduce(
  (sum, item) => sum + Number.parseInt(item.count, 10),
  0,
)
