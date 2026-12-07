import assert from 'node:assert/strict'
import {
  badgeSnippet,
  progressSnippet,
  skeletonSnippet,
  STATUS_IMPORT_SNIPPET,
  STATUS_KEYFRAMES_SNIPPET,
  STATUS_VARIANTS,
} from '../src/data/statusDocs.js'

assert.equal(STATUS_VARIANTS.length, 8, 'Status docs ship exactly 8 curated variants')

const ids = STATUS_VARIANTS.map((v) => v.id)
assert.equal(new Set(ids).size, ids.length, 'variant ids are unique')

const byGroup = Object.groupBy(STATUS_VARIANTS, (v) => v.group)
assert.equal(byGroup.Badge?.length, 4)
assert.equal(byGroup.Progress?.length, 2)
assert.equal(byGroup.Skeleton?.length, 2)

for (const variant of STATUS_VARIANTS) {
  assert.ok(variant.component, `${variant.id} has a component`)
  assert.ok(variant.motion, `${variant.id} has a motion`)
  assert.ok(variant.snippet.includes('@fossilui/react'), `${variant.id} snippet imports react package`)
  assert.ok(variant.snippet.includes(variant.motion), `${variant.id} snippet mentions motion`)
}

assert.match(badgeSnippet(['motion="pulse"', 'tone="accent"']), /<Badge[\s\S]*motion="pulse"/)
assert.match(progressSnippet(['motion="grow"', 'value={64}']), /<Progress[\s\S]*value=\{64\}/)
assert.match(skeletonSnippet(['motion="shimmer"']), /<SkeletonBlock[\s\S]*motion="shimmer"/)

assert.match(STATUS_IMPORT_SNIPPET, /@fossilui\/badge/)
assert.match(STATUS_IMPORT_SNIPPET, /@fossilui\/progress/)
assert.match(STATUS_IMPORT_SNIPPET, /@fossilui\/skeleton/)
assert.match(STATUS_KEYFRAMES_SNIPPET, /fossil-shimmer/)
assert.match(STATUS_KEYFRAMES_SNIPPET, /fossil-stripe/)
assert.match(STATUS_KEYFRAMES_SNIPPET, /fossil-indeterminate/)

const configuratorMotions = [
  'Pulse badge',
  'Shine badge',
  'Dot badge',
  'Glow badge',
  'Grow progress',
  'Stripe progress',
  'Pulse skeleton',
  'Shimmer skeleton',
]
assert.deepEqual(
  STATUS_VARIANTS.map((v) => v.name),
  configuratorMotions,
  'docs variant names match configurator motion labels',
)

console.log('status docs contract: ok (8 variants)')
