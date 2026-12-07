/**
 * Responsive audit for /components/status across common device widths.
 * Usage: STATUS_BASE_URL=http://localhost:5174 node scripts/test-status-responsive.mjs
 */
import assert from 'node:assert/strict'
import { chromium, devices } from 'playwright'

const BASE = process.env.STATUS_BASE_URL || 'http://localhost:5174'
const PATH = '/components/status'

const VIEWPORTS = [
  { name: 'iPhone SE', ...devices['iPhone SE'] },
  { name: 'iPhone 14', ...devices['iPhone 14'] },
  { name: 'Pixel 7', ...devices['Pixel 7'] },
  { name: 'iPad Mini', ...devices['iPad Mini'] },
  {
    name: 'iPad landscape',
    viewport: { width: 1024, height: 768 },
    isMobile: true,
    hasTouch: true,
  },
  {
    name: 'Desktop',
    viewport: { width: 1280, height: 800 },
    isMobile: false,
    hasTouch: false,
  },
  {
    name: 'Wide desktop',
    viewport: { width: 1440, height: 900 },
    isMobile: false,
    hasTouch: false,
  },
]

async function dismissChrome(page) {
  await page.evaluate(() => {
    document.querySelectorAll('.loading-screen').forEach((el) => el.remove())
    const later = [...document.querySelectorAll('button')].find((b) =>
      /Maybe later/i.test(b.textContent || ''),
    )
    later?.click()
  })
  await page.keyboard.press('Escape').catch(() => {})
}

async function audit(page, label) {
  await page.goto(`${BASE}${PATH}`, { waitUntil: 'networkidle', timeout: 60000 })
  await page.waitForFunction(
    () => document.body?.innerText?.includes('Pulse badge'),
    null,
    { timeout: 30000 },
  )
  await dismissChrome(page)

  const report = await page.evaluate(() => {
    const vw = window.innerWidth
    const doc = document.documentElement
    const overflowX = Math.max(0, Math.ceil(doc.scrollWidth - doc.clientWidth))

    const variantsSection =
      document.getElementById('variants')?.closest('section') ||
      [...document.querySelectorAll('section')].find((s) => /All variants/i.test(s.innerText || ''))
    const cards = [...(variantsSection?.querySelectorAll('article') || [])]
    const grid = variantsSection?.querySelector('[class*=grid]')
    const gridCols = grid
      ? getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length
      : 0

    const stagesClipped = cards
      .map((card) => {
        const stage =
          card.querySelector('[class*=border-dashed]') || card.querySelector('[class*=dashed]')
        const r = (stage || card).getBoundingClientRect()
        const title = card.querySelector('h3')?.textContent?.trim() || ''
        return {
          title,
          clipped: r.right > vw + 2 || r.left < -2,
          w: Math.round(r.width),
          h: Math.round(r.height),
        }
      })
      .filter((s) => s.clipped)

    const configHeading = [...document.querySelectorAll('h2,h3')].find((h) =>
      /Interactive configurator/i.test(h.textContent || ''),
    )
    const config = configHeading?.closest('article')
    const configRect = config?.getBoundingClientRect()
    const motion = config?.querySelector('select')
    const motionOptions = motion ? [...motion.options].map((o) => o.value) : []

    return {
      vw,
      overflowX,
      cardCount: cards.length,
      gridCols,
      stagesClipped: stagesClipped.map((s) => s.title),
      configClipped: configRect ? configRect.right > vw + 2 || configRect.left < -2 : true,
      motionOptions,
      hasHero: /Badge, progress, and skeleton/.test(document.body.innerText || ''),
    }
  })

  // Switch configurator to Grow progress and assert preview updates.
  const configCard = page.locator('article').filter({ hasText: 'Interactive configurator' })
  const motionSelect = configCard.locator('select').first()
  await motionSelect.selectOption({ label: 'Grow progress' })
  await page.waitForTimeout(150)
  const previewProgress = await configCard.locator('[role=progressbar]').count()

  // Switch to Shimmer skeleton
  await motionSelect.selectOption({ label: 'Shimmer skeleton' })
  await page.waitForTimeout(150)
  const previewSkeleton = await configCard.locator('[data-motion=shimmer]').count()

  const issues = []
  if (report.overflowX > 2) issues.push(`horizontal overflow ${report.overflowX}px`)
  if (report.cardCount !== 8) issues.push(`expected 8 cards, got ${report.cardCount}`)
  if (report.stagesClipped.length) issues.push(`clipped stages: ${report.stagesClipped.join(', ')}`)
  if (report.configClipped) issues.push('configurator clipped')
  if (report.motionOptions.length !== 8) issues.push(`motion options ${report.motionOptions.length}`)
  if (previewProgress < 1) issues.push('Grow progress preview missing progressbar')
  if (previewSkeleton < 1) issues.push('Shimmer skeleton preview missing')
  if (report.vw < 640 && report.gridCols !== 1) {
    issues.push(`expected 1-col grid on narrow, got ${report.gridCols}`)
  }
  if (report.vw >= 1024 && report.gridCols < 2) {
    issues.push(`expected multi-col grid on desktop, got ${report.gridCols}`)
  }

  return { label, ...report, previewProgress, previewSkeleton, issues, ok: issues.length === 0 }
}

const browser = await chromium.launch({ headless: true })
const results = []

try {
  for (const device of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: device.viewport,
      isMobile: device.isMobile,
      hasTouch: device.hasTouch,
      userAgent: device.userAgent,
      deviceScaleFactor: device.deviceScaleFactor,
    })
    const page = await context.newPage()
    try {
      const result = await audit(page, device.name)
      results.push(result)
      console.log(
        `${result.ok ? 'PASS' : 'FAIL'} ${device.name} (${result.vw}px) cards=${result.cardCount} cols=${result.gridCols} overflowX=${result.overflowX}` +
          (result.issues.length ? ` — ${result.issues.join('; ')}` : ''),
      )
    } finally {
      await context.close()
    }
  }
} finally {
  await browser.close()
}

const failed = results.filter((r) => !r.ok)
assert.equal(failed.length, 0, `Responsive failures:\n${failed.map((f) => `${f.label}: ${f.issues.join('; ')}`).join('\n')}`)
console.log(`status responsive: ok (${results.length} viewports)`)
