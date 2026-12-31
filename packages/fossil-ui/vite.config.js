import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(import.meta.url), '..')

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: {
        index: resolve(root, 'src/index.js'),
        'buttons/index': resolve(root, 'src/buttons/index.js'),
        'buttons/example': resolve(root, 'src/buttons/example.jsx'),
        'cards/index': resolve(root, 'src/cards/index.js'),
        'modals/index': resolve(root, 'src/modals/index.js'),
        'inputs/index': resolve(root, 'src/inputs/index.js'),
        'navbars/index': resolve(root, 'src/navbars/index.js'),
        'heroes/index': resolve(root, 'src/heroes/index.js'),
        'alerts/index': resolve(root, 'src/alerts/index.js'),
        'toasts/index': resolve(root, 'src/toasts/index.js'),
        'tabs/index': resolve(root, 'src/tabs/index.js'),
        'accordion/index': resolve(root, 'src/accordion/index.js'),
        'dropdown/index': resolve(root, 'src/dropdown/index.js'),
        'select/index': resolve(root, 'src/select/index.js'),
        'tooltip/index': resolve(root, 'src/tooltip/index.js'),
        'switch/index': resolve(root, 'src/switch/index.js'),
        'checkbox/index': resolve(root, 'src/checkbox/index.js'),
        'radio/index': resolve(root, 'src/radio/index.js'),
        'badge/index': resolve(root, 'src/badge/index.js'),
        'progress/index': resolve(root, 'src/progress/index.js'),
        'skeleton/index': resolve(root, 'src/skeleton/index.js'),
        'divider/index': resolve(root, 'src/divider/index.js'),
        'tag/index': resolve(root, 'src/tag/index.js'),
        'avatar/index': resolve(root, 'src/avatar/index.js'),
        'breadcrumb/index': resolve(root, 'src/breadcrumb/index.js'),
        'pagination/index': resolve(root, 'src/pagination/index.js'),
        'empty/index': resolve(root, 'src/empty/index.js'),
        'popover/index': resolve(root, 'src/popover/index.js'),
        'context-menu/index': resolve(root, 'src/context-menu/index.js'),
        'popconfirm/index': resolve(root, 'src/popconfirm/index.js'),
        'hover-card/index': resolve(root, 'src/hover-card/index.js'),
        'segmented/index': resolve(root, 'src/segmented/index.js'),
        'steps/index': resolve(root, 'src/steps/index.js'),
        'timeline/index': resolve(root, 'src/timeline/index.js'),
        'statistic/index': resolve(root, 'src/statistic/index.js'),
        'carousel/index': resolve(root, 'src/carousel/index.js'),
        'marquee/index': resolve(root, 'src/marquee/index.js'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'lucide-react',
        'clsx',
        'tailwind-merge',
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
})
