# @fossilui/progress

Animated progress bars for React + Tailwind CSS v4.

## Install

```bash
npm install @fossilui/progress
```

Add the Tailwind `@source` line and the Fossil status keyframes snippet from the docs.

## Usage

```jsx
import { Progress, GrowProgress } from '@fossilui/progress'

<Progress motion="grow" value={64} label="Upload" />
<GrowProgress value={40} />
```

## Motions

`grow` · `stripe` · `indeterminate`

Docs: https://fossilui.buzz/components/status
