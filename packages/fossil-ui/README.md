# @fossilui/react

Animated React components from [Fossil UI](https://fossilui.buzz): buttons, cards, modals, inputs, navbars, hero sections, alerts, toasts, tabs, accordions, dropdown menus, selects, tooltips, switches, checkboxes, radios, badges, progress, skeletons, dividers, tags, avatars, breadcrumbs, pagination, empty states, popovers, context menus, popconfirms, hover cards, segmented controls, steps, timelines, statistics, carousels, and marquees. Motions are CSS and the Web Animations API — no animation library to install.

Live docs and configurators: https://fossilui.buzz/components

**0.11.0** adds **motion** — segmented, steps, timeline, statistic, carousel, and marquee as one family of twenty variants, with standalone `@fossilui/segmented`, `@fossilui/steps`, `@fossilui/timeline`, `@fossilui/statistic`, `@fossilui/carousel`, and `@fossilui/marquee`.

**0.10.0** adds **overlays** — popover, context menu, popconfirm, and hover card as one curated family of eight variants, with standalone `@fossilui/popover`, `@fossilui/context-menu`, `@fossilui/popconfirm`, and `@fossilui/hover-card`.

**0.9.0** adds **quiet** — divider, tag, avatar, breadcrumb, pagination, and empty as one curated family of eight variants, with standalone `@fossilui/divider`, `@fossilui/tag`, `@fossilui/avatar`, `@fossilui/breadcrumb`, `@fossilui/pagination`, and `@fossilui/empty`.

**0.8.0** adds **status** — badge, progress, and skeleton as one curated family of eight variants, with standalone `@fossilui/badge`, `@fossilui/progress`, and `@fossilui/skeleton`.

**0.7.0** adds **select** (eight listbox motions), with standalone `@fossilui/select`, and softens toast / select panel shadows.

**0.6.3** fixes overlay presence so changing `duration` / timing props does not cancel the first open on dropdown, tooltip, modal, alert, and toast panels.

**0.6.0** adds **toggles** — switch, checkbox, and radio as one curated family of eight variants (slide/bounce/glow, check/pop, scale/pulse/glow), with standalone `@fossilui/switch`, `@fossilui/checkbox`, and `@fossilui/radio`.

**0.5.0** adds **dropdown** and **tooltip** (eight motions each), with standalone `@fossilui/dropdown` and `@fossilui/tooltip`.

**0.4.1** polishes accordion **blur** (readable closed titles, clear open panel) and Pop accordion overflow on narrow viewports.

**0.4.0** adds **tabs** and **accordion** (eight motions each), fixes modal open/close presence, card `imageFallback` when remote images stall, toast viewport sizing on docs-style layouts, and clearer tab **grow** vs **underline** indicators.

```jsx
import {
  Accordion,
  Alert,
  Dropdown,
  Hero,
  Input,
  Modal,
  Badge,
  Popover,
  Progress,
  Select,
  Skeleton,
  Tabs,
  ToastProvider,
  Tooltip,
  toast,
} from '@fossilui/react'

<Hero motion="staggerWords" title="Ship polished interfaces faster" primaryLabel="Get started" />
<Input motion="floatingLabel" label="Email" type="email" />
<Alert motion="slide" tone="success" title="Published" description="The template is live." dismissible />
<Dropdown motion="fade" label="Actions" items={[{ value: 'edit', label: 'Edit' }]} />
<Select motion="fade" placeholder="Framework" defaultValue="react" items={[{ value: 'react', label: 'React' }]} />
<Badge motion="dot" tone="success">Live</Badge>
<Progress motion="grow" value={64} />
<Popover motion="pop" trigger="Share" title="Share project">
  Anyone with the link can view this board.
</Popover>
<Tooltip motion="fade" content="Copy link">
  <button type="button">Share</button>
</Tooltip>
```

## Requirements

- React 18+
- [Tailwind CSS](https://tailwindcss.com) v4 (components use utility classes — they will not render correctly without it)
- `lucide-react` (icons and the button loading spinner)

## Install

```bash
npm install @fossilui/react lucide-react
npm install -D tailwindcss @tailwindcss/vite
```

### Vite

```js
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### Tailwind

Scan the published package so Tailwind generates the utility classes the components use:

```css
@import "tailwindcss";

@source "../node_modules/@fossilui/react/dist";
```

Monorepo dev, when you import the source directly:

```css
@source "../packages/fossil-ui/src";
```

## Families

Import everything from `@fossilui/react`, or one family from its path. Every family also has a standalone package.

| Family | Import | Standalone npm package | Docs |
| --- | --- | --- | --- |
| Buttons | `@fossilui/react/buttons` | `@fossilui/buttons` | [/components/buttons](https://fossilui.buzz/components/buttons) |
| Cards | `@fossilui/react/cards` | `@fossilui/cards` | [/components/cards](https://fossilui.buzz/components/cards) |
| Modals | `@fossilui/react/modals` | `@fossilui/modals` | [/components/modals](https://fossilui.buzz/components/modals) |
| Inputs | `@fossilui/react/inputs` | `@fossilui/inputs` | [/components/inputs](https://fossilui.buzz/components/inputs) |
| Navbars | `@fossilui/react/navbars` | `@fossilui/navbars` | [/components/navbars](https://fossilui.buzz/components/navbars) |
| Heroes | `@fossilui/react/heroes` | `@fossilui/heroes` | [/components/heroes](https://fossilui.buzz/components/heroes) |
| Alerts | `@fossilui/react/alerts` | `@fossilui/alerts` | [/components/alerts](https://fossilui.buzz/components/alerts) |
| Toasts | `@fossilui/react/toasts` | `@fossilui/toasts` | [/components/toasts](https://fossilui.buzz/components/toasts) |
| Tabs | `@fossilui/react/tabs` | `@fossilui/tabs` | [/components/tabs](https://fossilui.buzz/components/tabs) |
| Accordion | `@fossilui/react/accordion` | `@fossilui/accordion` | [/components/accordion](https://fossilui.buzz/components/accordion) |
| Dropdown | `@fossilui/react/dropdown` | `@fossilui/dropdown` | [/components/dropdown](https://fossilui.buzz/components/dropdown) |
| Select | `@fossilui/react/select` | `@fossilui/select` | [/components/select](https://fossilui.buzz/components/select) |
| Tooltip | `@fossilui/react/tooltip` | `@fossilui/tooltip` | [/components/tooltip](https://fossilui.buzz/components/tooltip) |
| Switch | `@fossilui/react/switch` | `@fossilui/switch` | [/components/toggles](https://fossilui.buzz/components/toggles) |
| Checkbox | `@fossilui/react/checkbox` | `@fossilui/checkbox` | [/components/toggles](https://fossilui.buzz/components/toggles) |
| Radio | `@fossilui/react/radio` | `@fossilui/radio` | [/components/toggles](https://fossilui.buzz/components/toggles) |
| Badge | `@fossilui/react/badge` | `@fossilui/badge` | [/components/status](https://fossilui.buzz/components/status) |
| Progress | `@fossilui/react/progress` | `@fossilui/progress` | [/components/status](https://fossilui.buzz/components/status) |
| Skeleton | `@fossilui/react/skeleton` | `@fossilui/skeleton` | [/components/status](https://fossilui.buzz/components/status) |
| Divider | `@fossilui/react/divider` | `@fossilui/divider` | [/components/quiet](https://fossilui.buzz/components/quiet) |
| Tag | `@fossilui/react/tag` | `@fossilui/tag` | [/components/quiet](https://fossilui.buzz/components/quiet) |
| Avatar | `@fossilui/react/avatar` | `@fossilui/avatar` | [/components/quiet](https://fossilui.buzz/components/quiet) |
| Breadcrumb | `@fossilui/react/breadcrumb` | `@fossilui/breadcrumb` | [/components/quiet](https://fossilui.buzz/components/quiet) |
| Pagination | `@fossilui/react/pagination` | `@fossilui/pagination` | [/components/quiet](https://fossilui.buzz/components/quiet) |
| Empty | `@fossilui/react/empty` | `@fossilui/empty` | [/components/quiet](https://fossilui.buzz/components/quiet) |
| Popover | `@fossilui/react/popover` | `@fossilui/popover` | [/components/overlays](https://fossilui.buzz/components/overlays) |
| Context menu | `@fossilui/react/context-menu` | `@fossilui/context-menu` | [/components/overlays](https://fossilui.buzz/components/overlays) |
| Popconfirm | `@fossilui/react/popconfirm` | `@fossilui/popconfirm` | [/components/overlays](https://fossilui.buzz/components/overlays) |
| Hover card | `@fossilui/react/hover-card` | `@fossilui/hover-card` | [/components/overlays](https://fossilui.buzz/components/overlays) |
| Segmented | `@fossilui/react/segmented` | `@fossilui/segmented` | [/components/motion](https://fossilui.buzz/components/motion) |
| Steps | `@fossilui/react/steps` | `@fossilui/steps` | [/components/motion](https://fossilui.buzz/components/motion) |
| Timeline | `@fossilui/react/timeline` | `@fossilui/timeline` | [/components/motion](https://fossilui.buzz/components/motion) |
| Statistic | `@fossilui/react/statistic` | `@fossilui/statistic` | [/components/motion](https://fossilui.buzz/components/motion) |
| Carousel | `@fossilui/react/carousel` | `@fossilui/carousel` | [/components/motion](https://fossilui.buzz/components/motion) |
| Marquee | `@fossilui/react/marquee` | `@fossilui/marquee` | [/components/motion](https://fossilui.buzz/components/motion) |

Each family has a wrapper (`Button`, `Card`, `Modal`, `Input`, `Navbar`, `Hero`, `Alert`, `Tabs`, `Accordion`, `Dropdown`, `Select`, `Tooltip`, `Switch`, `Checkbox`, `Radio`, `Badge`, `Progress`, `Skeleton`, `Divider`, `Tag`, `Avatar`, `Breadcrumb`, `Pagination`, `Empty`, `Popover`, `ContextMenu`, `Popconfirm`, `HoverCard`, `Segmented`, `Steps`, `Timeline`, `Statistic`, `Carousel`, `Marquee`) plus a named component for every motion. Pass `motion` on the wrapper, or import the named component. Toasts are the exception: mount `ToastProvider` and call `toast()`. Status, quiet, and overlays are curated like toggles: eight docs variants across the atomic packages in each family. Motion docs show every atom motion. Quiet atoms keep short motion lists (for example Empty is `pulse` only); the eight names are the docs set, not eight motions on every control.

| Family | `motion` values | Default |
| --- | --- | --- |
| Button | `rollText` `staggerText` `slideFill` `shineSweep` `borderReveal` `iconSlide` `underlineGrow` `liftShadow` `letterSpacing` `skewFill` | `liftShadow` |
| Card | `liftShadow` `borderGlow` `imageZoom` `shineSweep` `gradientShift` `scaleUp` `accentReveal` `tiltHover` | `liftShadow` |
| Modal | `scaleFade` `slideUp` `slideDown` `zoomBounce` `flip` `blurIn` `drawer` `bottomSheet` | `scaleFade` |
| Input | `focusGlow` `floatingLabel` `underlineGrow` `gradientBorder` `iconPop` `fillSweep` `placeholderSlide` `borderDraw` | `focusGlow` |
| Navbar | `slidingPill` `slidingUnderline` `dotIndicator` `growUnderline` `textRoll` `spotlight` `glassFloat` | `slidingPill` |
| Hero | `fadeUp` `staggerWords` `blurReveal` `scaleIn` `letterCascade` `gradientText` `spotlight` `typewriter` | `fadeUp` |
| Alert | `slide` `rise` `slideRight` `shake` `fade` `scale` `pop` `blur` | `slide` |
| Toast | `slide` `rise` `drop` `fade` `scale` `pop` `blur` `stack` | `slide` |
| Tabs | `pill` `underline` `dot` `grow` `outline` `glow` `lift` `fade` | `pill` |
| Accordion | `height` `fade` `slide` `rise` `scale` `blur` `pop` `wipe` | `height` |
| Dropdown | `fade` `scale` `slideDown` `slideUp` `blur` `pop` `rise` `wipe` | `fade` |
| Select | `fade` `scale` `slideDown` `slideUp` `blur` `pop` `rise` `wipe` | `fade` |
| Tooltip | `fade` `scale` `slide` `rise` `blur` `pop` `grow` `lift` | `fade` |
| Switch | `slide` `bounce` `glow` | `slide` |
| Checkbox | `check` `pop` | `check` |
| Radio | `scale` `pulse` `glow` | `scale` |
| Badge | `pulse` `shine` `dot` `glow` | `pulse` |
| Progress | `grow` `stripe` `indeterminate` | `grow` |
| Skeleton | `pulse` `shimmer` | `pulse` |
| Divider | `glow` `sweep` | `glow` |
| Tag | `pulse` `glow` | `pulse` |
| Avatar | `ring` `halo` | `ring` |
| Breadcrumb | `dot` | `dot` |
| Pagination | `pill` | `pill` |
| Empty | `pulse` | `pulse` |
| Popover | `pop` `glow` | `pop` |
| Context menu | `wipe` `rise` | `wipe` |
| Popconfirm | `pulse` `scale` | `pulse` |
| Hover card | `lift` `grow` | `lift` |
| Segmented | `slide` `glow` `lift` `outline` | `slide` |
| Steps | `pulse` `glow` `scale` `line` | `pulse` |
| Timeline | `rise` `glow` `draw` | `rise` |
| Statistic | `count` `rise` `glow` | `count` |
| Carousel | `slide` `scale` `lift` | `slide` |
| Marquee | `loop` `reverse` `glow` | `loop` |

Switch, Checkbox, and Radio also take `color`: `neutral` `indigo` `blue` `pink` `red` `green` `amber`. It tints the on-state track, fill, pulse, and glow. Omit it for the motion defaults (neutral black, or indigo for glow / pulse / pop).

## Timing

Hover, focus, and enter/exit motions are CSS transitions. `duration` and `delay` are milliseconds. `easing` is any CSS timing function the browser accepts (`ease-out`, `linear`, `cubic-bezier(...)`). Leave a prop unset to keep that motion's own default. An easing the browser rejects is ignored.

```jsx
<Button motion="slideFill" duration={600} easing="linear" delay={40}>
  Get started
</Button>
```

Alerts play through with the Web Animations API, so they also take `direction`, `iterationCount`, `fillMode`, and `playState`.

Toasts use `duration` for how long the toast stays on screen (`0` keeps it until dismissed). Time the entrance with `enterDuration`, `easing`, and `delay`.

Every motion respects `prefers-reduced-motion`.

## Cards, modals, alerts, toasts

```jsx
import { useState } from 'react'
import { Alert, Card, Modal, ToastProvider, toast } from '@fossilui/react'

export function Example() {
  const [open, setOpen] = useState(false)

  return (
    <ToastProvider>
      <Card
        motion="imageZoom"
        title="Field notes"
        description="A quiet study of the coast."
        imageSrc="https://example.com/cover.jpg"
        imageFallback="/cover.jpg"
        imageAlt="Coast at dusk"
      />

      <button type="button" onClick={() => setOpen(true)}>Open modal</button>
      <Modal
        motion="scaleFade"
        open={open}
        onClose={() => setOpen(false)}
        title="Publish this template?"
        description="It will be visible to everyone in your workspace."
        confirmLabel="Publish"
        cancelLabel="Cancel"
      />

      <Alert
        motion="rise"
        tone="success"
        title="Workspace updated"
        description="Teammates can see the latest changes."
        dismissible
      />

      <button type="button" onClick={() => toast.success('Changes saved')}>
        Save
      </button>
    </ToastProvider>
  )
}
```

`imageFallback` is shown when `imageSrc` fails to load. Modals are controlled: pass `open` and `onClose`. `toast()` needs a mounted `ToastProvider`. `toast.success`, `toast.info`, `toast.warning`, and `toast.error` set the tone. Tones for alerts and toasts are `info`, `success`, `warning`, and `error`.

Tabs take `items` of `{ value, label, content }`. `pill` slides a filled thumb; `underline` slides a full baseline; `grow` steps the active label up with a short mark under the word. Arrow keys move the selection. The accordion takes `items` of `{ value, title, content }` and `type="single" | "multiple"`. Each `motion` changes the row chrome (list, pills, numbered steps, dark stack, and more), not just the open animation.

`drawer` and `bottomSheet` also change where the modal sits. Navbar `links` are `{ label, href }`. Heroes take `title`, `description`, `eyebrow`, `primaryLabel`, and `align`.

## Buttons

```jsx
import { Button } from '@fossilui/react'
import { Mail } from 'lucide-react'

export function Demo() {
  return (
    <>
      <Button motion="slideFill" color="primary">
        Explore docs
      </Button>

      <Button motion="rollText" type="primary" size="large" loading>
        Submit
      </Button>

      <Button
        motion="liftShadow"
        danger
        block
        icon={<Mail className="h-3.5 w-3.5" />}
        iconPlacement="end"
      >
        Delete
      </Button>

      <Button motion="underlineGrow" href="https://fossilui.buzz" target="_blank" variant="link">
        Visit site
      </Button>
    </>
  )
}
```

All animated buttons share these props, plus standard `button` / `a` attributes:

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| `autoInsertSpace` | Insert space between adjacent CJK characters in the label | `boolean` | `true` |
| `block` | Fit width to parent | `boolean` | `false` |
| `classNames` | Classes per semantic part (`root`, `icon`, `content`) | `object \| (info) => object` | — |
| `color` | `default` `primary` `secondary` `info` `teal` `cyan` `blue` `violet` `purple` `pink` `rose` `lime` `danger` `success` `warning` | `string` | per variant |
| `danger` | Shortcut for the danger color | `boolean` | `false` |
| `disabled` | Disabled state | `boolean` | `false` |
| `ghost` | Transparent background, colored text | `boolean` | `false` |
| `href` | Renders as `<a>` when set | `string` | — |
| `htmlType` | Native button `type` | `submit` `reset` `button` | `button` |
| `icon` | Icon node. `IconSlideButton` also uses this for the slide icon | `ReactNode` | — |
| `iconPlacement` | `start` `end` | `string` | `start` |
| `loading` | Loading state; optional `{ delay, icon }` | `boolean \| object` | `false` |
| `loadingIcon` | Custom loading spinner | `ReactNode` | `<Loader2 />` |
| `motion` | See the family table. Only the `<Button />` wrapper reads this | `string` | `liftShadow` |
| `shape` | `default` (rounded) `square` `round` (pill) | `string` | `default` |
| `size` | `small` `medium` `large` | `string` | `medium` |
| `styles` | Inline styles per semantic part | `object \| (info) => object` | — |
| `target` | Anchor `target` when `href` is set | `string` | — |
| `type` | Legacy Ant type (`primary`, `dashed`, `link`, `text`, `default`) | `string` | — |
| `variant` | `outlined` `dashed` `solid` `filled` `text` `link` | `string` | per component |
| `duration` | Transition length in ms | `number` | motion default |
| `easing` | CSS timing function | `string` | motion default |
| `delay` | Transition delay in ms | `number` | `0` |

`className` merges with the generated styles. Text animations (`rollText`, `staggerText`, `letterSpacing`) work best with string labels. Lighter fills such as `warning` and `lime` pick a contrast-aware foreground.

## Develop

```bash
npm install
npm run build:ui
```
