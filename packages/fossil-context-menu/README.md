# @fossilui/context-menu

Animated context menus for React + Tailwind CSS v4.

Part of the Overlays family. Docs: https://fossilui.buzz/components/overlays

## Install

```bash
npm install @fossilui/context-menu
```

```css
@import "tailwindcss";
@source "../node_modules/@fossilui/context-menu/dist";
```

## Usage

```jsx
import { ContextMenu, WipeContextMenu } from '@fossilui/context-menu'

<ContextMenu
  motion="wipe"
  items={[
    { value: 'edit', label: 'Edit' },
    { value: 'delete', label: 'Delete', destructive: true },
  ]}
>
  Right-click me
</ContextMenu>
```

## Motions

`wipe` · `rise`

Or install the full library: `npm install @fossilui/react`
