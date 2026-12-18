# @fossilui/popconfirm

Animated popconfirms for React + Tailwind CSS v4.

Part of the Overlays family. Docs: https://fossilui.buzz/components/overlays

## Install

```bash
npm install @fossilui/popconfirm
```

```css
@import "tailwindcss";
@source "../node_modules/@fossilui/popconfirm/dist";
```

## Usage

```jsx
import { Popconfirm, PulsePopconfirm } from '@fossilui/popconfirm'

<Popconfirm
  motion="pulse"
  trigger="Delete"
  title="Are you sure?"
  description="This action cannot be undone."
  onConfirm={() => {}}
/>
```

## Motions

`pulse` · `scale`

Or install the full library: `npm install @fossilui/react`
