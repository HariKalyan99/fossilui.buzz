# @fossilui/popover

Animated popovers for React + Tailwind CSS v4.

Part of the Overlays family. Docs: https://fossilui.buzz/components/overlays

## Install

```bash
npm install @fossilui/popover
```

```css
@import "tailwindcss";
@source "../node_modules/@fossilui/popover/dist";
```

## Usage

```jsx
import { Popover, PopPopover } from '@fossilui/popover'

<Popover motion="pop" trigger="Share" title="Share project">
  Anyone with the link can view this board.
</Popover>
<PopPopover trigger="Share" title="Share project">
  Anyone with the link can view this board.
</PopPopover>
```

## Motions

`pop` · `glow`

Or install the full library: `npm install @fossilui/react`
