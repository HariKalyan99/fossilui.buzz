import { version as reactVersion } from '../../packages/fossil-ui/package.json'
import { version as buttonsVersion } from '../../packages/fossil-buttons/package.json'
import { version as cardsVersion } from '../../packages/fossil-cards/package.json'
import { version as modalsVersion } from '../../packages/fossil-modals/package.json'
import { version as inputsVersion } from '../../packages/fossil-inputs/package.json'
import { version as navbarsVersion } from '../../packages/fossil-navbars/package.json'
import { version as heroesVersion } from '../../packages/fossil-heroes/package.json'
import { version as alertsVersion } from '../../packages/fossil-alerts/package.json'
import { version as toastsVersion } from '../../packages/fossil-toasts/package.json'
import { version as tabsVersion } from '../../packages/fossil-tabs/package.json'
import { version as accordionVersion } from '../../packages/fossil-accordion/package.json'
import { version as dropdownVersion } from '../../packages/fossil-dropdown/package.json'
import { version as selectVersion } from '../../packages/fossil-select/package.json'
import { version as tooltipVersion } from '../../packages/fossil-tooltip/package.json'
import { version as switchVersion } from '../../packages/fossil-switch/package.json'
import { version as checkboxVersion } from '../../packages/fossil-checkbox/package.json'
import { version as radioVersion } from '../../packages/fossil-radio/package.json'
import { version as badgeVersion } from '../../packages/fossil-badge/package.json'
import { version as progressVersion } from '../../packages/fossil-progress/package.json'
import { version as skeletonVersion } from '../../packages/fossil-skeleton/package.json'
import { version as dividerVersion } from '../../packages/fossil-divider/package.json'
import { version as tagVersion } from '../../packages/fossil-tag/package.json'
import { version as avatarVersion } from '../../packages/fossil-avatar/package.json'
import { version as breadcrumbVersion } from '../../packages/fossil-breadcrumb/package.json'
import { version as paginationVersion } from '../../packages/fossil-pagination/package.json'
import { version as emptyVersion } from '../../packages/fossil-empty/package.json'
import { version as popoverVersion } from '../../packages/fossil-popover/package.json'
import { version as contextMenuVersion } from '../../packages/fossil-context-menu/package.json'
import { version as popconfirmVersion } from '../../packages/fossil-popconfirm/package.json'
import { version as hoverCardVersion } from '../../packages/fossil-hover-card/package.json'
import { version as segmentedVersion } from '../../packages/fossil-segmented/package.json'
import { version as stepsVersion } from '../../packages/fossil-steps/package.json'
import { version as timelineVersion } from '../../packages/fossil-timeline/package.json'
import { version as statisticVersion } from '../../packages/fossil-statistic/package.json'
import { version as carouselVersion } from '../../packages/fossil-carousel/package.json'
import { version as marqueeVersion } from '../../packages/fossil-marquee/package.json'

const pkg = (name, version) => ({
  name,
  version,
  href: `https://www.npmjs.com/package/${name}`,
})

const REACT = pkg('@fossilui/react', reactVersion)

/** npm packages for the current family page (standalone + umbrella). */
export const FAMILY_NPM_PACKAGES = {
  buttons: [pkg('@fossilui/buttons', buttonsVersion), REACT],
  cards: [pkg('@fossilui/cards', cardsVersion), REACT],
  modals: [pkg('@fossilui/modals', modalsVersion), REACT],
  inputs: [pkg('@fossilui/inputs', inputsVersion), REACT],
  navbars: [pkg('@fossilui/navbars', navbarsVersion), REACT],
  heroes: [pkg('@fossilui/heroes', heroesVersion), REACT],
  alerts: [pkg('@fossilui/alerts', alertsVersion), REACT],
  toasts: [pkg('@fossilui/toasts', toastsVersion), REACT],
  tabs: [pkg('@fossilui/tabs', tabsVersion), REACT],
  accordion: [pkg('@fossilui/accordion', accordionVersion), REACT],
  dropdown: [pkg('@fossilui/dropdown', dropdownVersion), REACT],
  select: [pkg('@fossilui/select', selectVersion), REACT],
  tooltip: [pkg('@fossilui/tooltip', tooltipVersion), REACT],
  toggles: [
    pkg('@fossilui/switch', switchVersion),
    pkg('@fossilui/checkbox', checkboxVersion),
    pkg('@fossilui/radio', radioVersion),
    REACT,
  ],
  status: [
    pkg('@fossilui/badge', badgeVersion),
    pkg('@fossilui/progress', progressVersion),
    pkg('@fossilui/skeleton', skeletonVersion),
    REACT,
  ],
  quiet: [
    pkg('@fossilui/divider', dividerVersion),
    pkg('@fossilui/tag', tagVersion),
    pkg('@fossilui/avatar', avatarVersion),
    pkg('@fossilui/breadcrumb', breadcrumbVersion),
    pkg('@fossilui/pagination', paginationVersion),
    pkg('@fossilui/empty', emptyVersion),
    REACT,
  ],
  overlays: [
    pkg('@fossilui/popover', popoverVersion),
    pkg('@fossilui/context-menu', contextMenuVersion),
    pkg('@fossilui/popconfirm', popconfirmVersion),
    pkg('@fossilui/hover-card', hoverCardVersion),
    REACT,
  ],
  motion: [
    pkg('@fossilui/segmented', segmentedVersion),
    pkg('@fossilui/steps', stepsVersion),
    pkg('@fossilui/timeline', timelineVersion),
    pkg('@fossilui/statistic', statisticVersion),
    pkg('@fossilui/carousel', carouselVersion),
    pkg('@fossilui/marquee', marqueeVersion),
    REACT,
  ],
}

/** Shared changelog strip shown under “On this page”. */
export const RECENT_UPDATES = [
  {
    date: 'Dec 2026',
    title: 'Motion family',
    body: 'Segmented, steps, timeline, statistic, carousel, and marquee — twenty motion variants.',
  },
  {
    date: 'Dec 2026',
    title: 'Overlays family',
    body: 'Popover, context menu, popconfirm, and hover card — eight curated variants.',
  },
  {
    date: 'Dec 2026',
    title: 'Quiet on npm',
    body: `Divider, tag, avatar, breadcrumb, pagination, empty · @fossilui/react ${reactVersion}`,
  },
  {
    date: 'Dec 2026',
    title: 'Status on npm',
    body: 'Badge, progress, and skeleton — eight curated variants.',
  },
  {
    date: 'Dec 2026',
    title: 'Docs shell',
    body: 'Shared family sidebar, mobile drawer, and full-width docs layout.',
  },
]

export function getFamilyPackages(slug) {
  return FAMILY_NPM_PACKAGES[slug] ?? [REACT]
}
