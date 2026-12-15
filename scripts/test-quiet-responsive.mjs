/**
 * Responsive + configurator audit for /components/quiet across common device widths.
 * Usage: STATUS_BASE_URL=http://localhost:5173 node scripts/test-quiet-responsive.mjs
 */
import assert from 'node:assert/strict'
import { chromium, devices } from 'playwright'

const BASE = process.env.STATUS_BASE_URL || process.env.QUIET_BASE_URL || 'http://localhost:5173'
const PATH = '/components/quiet'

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

const MOTIONS = [
  'Glow rule',
  'Sweep rule',
  'Pulse tag',
  'Glow tag',
  'Ring avatar',
  'Dot trail',
  'Pill pages',
  'Pulse empty',
]

async function dismissChrome(page) {
  // Never remove React-managed nodes (e.g. .loading-screen) — that breaks the tree.
  await page.evaluate(() => {
    const later = [...document.querySelectorAll('button')].find((b) =>
      /Maybe later/i.test(b.textContent || ''),
    )
    later?.click()
  })
  await page.keyboard.press('Escape').catch(() => {})
}

async function audit(page, label) {
  await page.goto(`${BASE}${PATH}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForFunction(
    () => {
      const card = [...document.querySelectorAll('article')].find(
        (a) => a.querySelector('h3')?.textContent === 'Interactive configurator',
      )
      return (
        document.body?.innerText?.includes('Glow rule') &&
        !!card?.querySelector('select') &&
        card.querySelectorAll('select')[0]?.options?.length === 8
      )
    },
    null,
    { timeout: 45000 },
  )
  await dismissChrome(page)
  await page.waitForTimeout(200)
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
    }
  })

  await page.getByRole('heading', { name: 'Interactive configurator', exact: true }).scrollIntoViewIfNeeded()

  const setMotion = async (motion) => {
    await page.evaluate((value) => {
      const card = [...document.querySelectorAll('article')].find(
        (a) => a.querySelector('h3')?.textContent === 'Interactive configurator',
      )
      const el = card?.querySelector('select')
      if (!el) throw new Error('motion select missing')
      const proto = Object.getPrototypeOf(el)
      Object.getOwnPropertyDescriptor(proto, 'value')?.set?.call(el, value)
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.dispatchEvent(new Event('change', { bubbles: true }))
    }, motion)
    await page.waitForTimeout(150)
  }

  const readCode = async () =>
    page.evaluate(() => {
      const card = [...document.querySelectorAll('article')].find(
        (a) => a.querySelector('h3')?.textContent === 'Interactive configurator',
      )
      return (card?.querySelector('.cm-content')?.innerText || '').replace(/\s+/g, ' ').trim()
    })

  const snippetIssues = []
  for (const motion of MOTIONS) {
    await setMotion(motion)
    const code = await readCode()
    if (!code) snippetIssues.push(`${motion}: empty snippet`)
    if ((code.match(/\btotal=\{/g) || []).length > 1) snippetIssues.push(`${motion}: duplicate total`)
    if ((code.match(/\btitle="/g) || []).length > 1) snippetIssues.push(`${motion}: duplicate title`)
    if ((code.match(/\bdefaultPage=\{/g) || []).length > 1) {
      snippetIssues.push(`${motion}: duplicate defaultPage`)
    }
  }

  // Spot-check previews inside the configurator article only
  await setMotion('Pill pages')
  const pageButtons = await page.evaluate(() => {
    const card = [...document.querySelectorAll('article')].find(
      (a) => a.querySelector('h3')?.textContent === 'Interactive configurator',
    )
    return [...(card?.querySelectorAll('button') || [])].filter((b) =>
      /^Page \d+$/.test(b.getAttribute('aria-label') || ''),
    ).length
  })
  await setMotion('Ring avatar')
  const avatar = await page.evaluate(() => {
    const card = [...document.querySelectorAll('article')].find(
      (a) => a.querySelector('h3')?.textContent === 'Interactive configurator',
    )
    return card?.querySelectorAll('[role=img]').length || 0
  })
  await setMotion('Pulse empty')
  const empty = await page.evaluate(() => {
    const card = [...document.querySelectorAll('article')].find(
      (a) => a.querySelector('h3')?.textContent === 'Interactive configurator',
    )
    return card?.querySelectorAll('[role=status]').length || 0
  })

  const issues = []
  if (report.overflowX > 2) issues.push(`horizontal overflow ${report.overflowX}px`)
  if (report.cardCount !== 8) issues.push(`expected 8 cards, got ${report.cardCount}`)
  if (report.stagesClipped.length) issues.push(`clipped stages: ${report.stagesClipped.join(', ')}`)
  if (report.configClipped) issues.push('configurator clipped')
  if (report.motionOptions.length !== 8) issues.push(`motion options ${report.motionOptions.length}`)
  if (pageButtons < 5) issues.push(`pagination preview buttons ${pageButtons}`)
  if (avatar < 1) issues.push('avatar preview missing')
  if (empty < 1) issues.push('empty preview missing')
  if (report.vw < 640 && report.gridCols !== 1) {
    issues.push(`expected 1-col grid on narrow, got ${report.gridCols}`)
  }
  if (report.vw >= 1024 && report.gridCols < 2) {
    issues.push(`expected multi-col grid on desktop, got ${report.gridCols}`)
  }
  issues.push(...snippetIssues)

  return { label, ...report, issues, ok: issues.length === 0 }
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
assert.equal(
  failed.length,
  0,
  `Quiet responsive failures:\n${failed.map((f) => `${f.label}: ${f.issues.join('; ')}`).join('\n')}`,
)
console.log(`quiet responsive: ok (${results.length} viewports)`)
