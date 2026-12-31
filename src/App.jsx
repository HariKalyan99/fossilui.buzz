import { Suspense, lazy, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { SmoothScroll } from './components/SmoothScroll'
import { LeadMagnet } from './components/LeadMagnet'
import DinoLoader from './components/loader/DinoLoader'
import { LoadingScreen, hasModelAlreadyLoaded } from './components/loader/LoadingScreen'
import { ComponentsDocsLayout } from './components/docs/ComponentsDocsLayout'
import { getTemplate } from './data/templates'

const Home = lazy(() => import('./pages/Home'))
const Templates = lazy(() => import('./pages/Templates'))
const TemplateDetail = lazy(() => import('./pages/TemplateDetail'))
const Components = lazy(() => import('./pages/Components'))
const Buttons = lazy(() => import('./pages/Buttons'))
const Cards = lazy(() => import('./pages/Cards'))
const Modals = lazy(() => import('./pages/Modals'))
const Inputs = lazy(() => import('./pages/Inputs'))
const Navbars = lazy(() => import('./pages/Navbars'))
const Heroes = lazy(() => import('./pages/Heroes'))
const Alerts = lazy(() => import('./pages/Alerts'))
const Toasts = lazy(() => import('./pages/Toasts'))
const Tabs = lazy(() => import('./pages/Tabs'))
const Accordion = lazy(() => import('./pages/Accordion'))
const Dropdown = lazy(() => import('./pages/Dropdown'))
const Select = lazy(() => import('./pages/Select'))
const Tooltip = lazy(() => import('./pages/Tooltip'))
const Toggles = lazy(() => import('./pages/Toggles'))
const Status = lazy(() => import('./pages/Status'))
const Quiet = lazy(() => import('./pages/Quiet'))
const Overlays = lazy(() => import('./pages/Overlays'))
const Motion = lazy(() => import('./pages/Motion'))
const Docs = lazy(() => import('./pages/Docs'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <DinoLoader compact />
    </div>
  )
}

const SEO_BASE_URL = 'https://fossilui.buzz'
const SEO_IMAGE_URL = `${SEO_BASE_URL}/icon-512.png`

function RouteSeo() {
  const location = useLocation()
  const path = location.pathname

  let title = 'Fossil UI - UI that never goes extinct'
  let description =
    'Production-ready templates and components for modern developers. Browse live previews and source code.'
  let robots = 'index, follow'
  let canonicalPath = path

  if (path === '/templates') {
    title = 'Templates - Fossil UI'
    description = 'Browse free production-ready templates with live demos and source code.'
  } else if (path.startsWith('/templates/')) {
    const slug = path.split('/')[2]
    const template = slug ? getTemplate(slug) : undefined
    if (template) {
      title = `${template.name} template - Fossil UI`
      description = template.description
    } else {
      title = 'Template not found - Fossil UI'
      description = 'The requested template page could not be found.'
      robots = 'noindex, nofollow'
    }
  } else if (path === '/components') {
    title = 'Components - Fossil UI'
    description = 'UI component library updates, previews, and release notifications from Fossil UI.'
  } else if (path === '/components/buttons') {
    title = 'Buttons - Fossil UI'
    description = 'Animated button variants from @fossilui/react — roll text, stagger letters, shine sweep, and more.'
  } else if (path === '/components/cards') {
    title = 'Cards - Fossil UI'
    description = 'Animated card variants from @fossilui/react — lift shadow, image zoom, shine sweep, tilt hover, and more.'
  } else if (path === '/components/modals') {
    title = 'Modals - Fossil UI'
    description = 'Animated modal variants from @fossilui/react — scale fade, zoom bounce, flip, drawer, bottom sheet, and more.'
  } else if (path === '/components/inputs') {
    title = 'Inputs - Fossil UI'
    description = 'Animated input variants from @fossilui/react — focus glow, floating label, gradient border, border draw, and more.'
  } else if (path === '/components/navbars') {
    title = 'Navbars - Fossil UI'
    description = 'Animated navbar variants from @fossilui/react — sliding pill, sliding underline, text roll, glass float, and more.'
  } else if (path === '/components/heroes') {
    title = 'Hero blocks - Fossil UI'
    description = 'Animated hero sections from @fossilui/react — stagger words, letter cascade, gradient text, typewriter, and more.'
  } else if (path === '/components/alerts') {
    title = 'Alerts - Fossil UI'
    description = 'Animated alert variants from @fossilui/react — slide, rise, shake, scale, pop, blur, and more.'
  } else if (path === '/components/toasts') {
    title = 'Toasts - Fossil UI'
    description = 'Animated toast notifications from @fossilui/react — slide, rise, drop, pop, blur, stack, and more.'
  } else if (path === '/components/tabs') {
    title = 'Tabs - Fossil UI'
    description = 'Animated tabs from @fossilui/react — pill, underline, dot, grow, outline, glow, lift, and fade.'
  } else if (path === '/components/accordion') {
    title = 'Accordion - Fossil UI'
    description = 'Accordion from @fossilui/react — height, fade, slide, rise, scale, blur, pop, and wipe.'
  } else if (path === '/components/dropdown') {
    title = 'Dropdown - Fossil UI'
    description = 'Animated dropdown menus from @fossilui/react — fade, scale, slide, blur, pop, rise, and wipe.'
  } else if (path === '/components/select') {
    title = 'Select - Fossil UI'
    description = 'Animated select listboxes from @fossilui/react — fade, scale, slide, blur, pop, rise, and wipe.'
  } else if (path === '/components/tooltip') {
    title = 'Tooltip - Fossil UI'
    description = 'Animated tooltips from @fossilui/react — fade, scale, slide, rise, blur, pop, grow, and lift.'
  } else if (path === '/components/toggles' || path === '/components/switch' || path === '/components/checkbox' || path === '/components/radio') {
    title = 'Toggles - Fossil UI'
    description = 'Animated switches, checkboxes, and radios from @fossilui/react — eight curated variants including pulse and glow.'
  } else if (
    path === '/components/status' ||
    path === '/components/badge' ||
    path === '/components/progress' ||
    path === '/components/skeleton'
  ) {
    title = 'Status - Fossil UI'
    description = 'Animated badges, progress bars, and skeletons from @fossilui/react — eight curated status variants.'
  } else if (
    path === '/components/quiet' ||
    path === '/components/divider' ||
    path === '/components/tag' ||
    path === '/components/avatar' ||
    path === '/components/breadcrumb' ||
    path === '/components/pagination' ||
    path === '/components/empty'
  ) {
    title = 'Quiet - Fossil UI'
    description =
      'Animated dividers, tags, avatars, breadcrumbs, pagination, and empty states from @fossilui/react — eight curated quiet variants.'
  } else if (
    path === '/components/overlays' ||
    path === '/components/popover' ||
    path === '/components/context-menu' ||
    path === '/components/popconfirm' ||
    path === '/components/hover-card'
  ) {
    title = 'Overlays - Fossil UI'
    description =
      'Animated popovers, context menus, popconfirms, and hover cards from @fossilui/react — eight curated overlay variants.'
  } else if (
    path === '/components/motion' ||
    path === '/components/segmented' ||
    path === '/components/steps' ||
    path === '/components/timeline' ||
    path === '/components/statistic' ||
    path === '/components/carousel' ||
    path === '/components/marquee'
  ) {
    title = 'Motion - Fossil UI'
    description =
      'Animated segmented controls, steps, timelines, statistics, carousels, and marquees from @fossilui/react — twenty motion variants.'
  } else if (path === '/docs') {
    title = 'Docs - Fossil UI'
    description = 'Get Fossil UI templates running fast with install, local run, and customization guides.'
  } else if (path === '/contact') {
    title = 'Contact - Fossil UI'
    description = 'Reach out to Fossil UI for support, feedback, and template requests.'
  } else if (path !== '/') {
    title = 'Page not found - Fossil UI'
    description = 'The page you requested does not exist on Fossil UI.'
    robots = 'noindex, nofollow'
  }

  const canonicalUrl = `${SEO_BASE_URL}${canonicalPath}`

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content="Fossil UI" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={SEO_IMAGE_URL} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SEO_IMAGE_URL} />
    </Helmet>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  // Keep the Components docs shell mounted while moving between families.
  const routeKey = location.pathname.startsWith('/components') ? 'components' : location.pathname

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/templates/:slug" element={<TemplateDetail />} />
          <Route path="/components" element={<ComponentsDocsLayout />}>
            <Route index element={<Components />} />
            <Route path="buttons" element={<Buttons />} />
            <Route path="cards" element={<Cards />} />
            <Route path="modals" element={<Modals />} />
            <Route path="inputs" element={<Inputs />} />
            <Route path="navbars" element={<Navbars />} />
            <Route path="heroes" element={<Heroes />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="toasts" element={<Toasts />} />
            <Route path="tabs" element={<Tabs />} />
            <Route path="accordion" element={<Accordion />} />
            <Route path="dropdown" element={<Dropdown />} />
            <Route path="select" element={<Select />} />
            <Route path="tooltip" element={<Tooltip />} />
            <Route path="toggles" element={<Toggles />} />
            <Route path="switch" element={<Navigate to="/components/toggles" replace />} />
            <Route path="checkbox" element={<Navigate to="/components/toggles" replace />} />
            <Route path="radio" element={<Navigate to="/components/toggles" replace />} />
            <Route path="status" element={<Status />} />
            <Route path="badge" element={<Navigate to="/components/status" replace />} />
            <Route path="progress" element={<Navigate to="/components/status" replace />} />
            <Route path="skeleton" element={<Navigate to="/components/status" replace />} />
            <Route path="quiet" element={<Quiet />} />
            <Route path="divider" element={<Navigate to="/components/quiet" replace />} />
            <Route path="tag" element={<Navigate to="/components/quiet" replace />} />
            <Route path="avatar" element={<Navigate to="/components/quiet" replace />} />
            <Route path="breadcrumb" element={<Navigate to="/components/quiet" replace />} />
            <Route path="pagination" element={<Navigate to="/components/quiet" replace />} />
            <Route path="empty" element={<Navigate to="/components/quiet" replace />} />
            <Route path="overlays" element={<Overlays />} />
            <Route path="popover" element={<Navigate to="/components/overlays" replace />} />
            <Route path="context-menu" element={<Navigate to="/components/overlays" replace />} />
            <Route path="popconfirm" element={<Navigate to="/components/overlays" replace />} />
            <Route path="hover-card" element={<Navigate to="/components/overlays" replace />} />
            <Route path="motion" element={<Motion />} />
            <Route path="segmented" element={<Navigate to="/components/motion" replace />} />
            <Route path="steps" element={<Navigate to="/components/motion" replace />} />
            <Route path="timeline" element={<Navigate to="/components/motion" replace />} />
            <Route path="statistic" element={<Navigate to="/components/motion" replace />} />
            <Route path="carousel" element={<Navigate to="/components/motion" replace />} />
            <Route path="marquee" element={<Navigate to="/components/motion" replace />} />
          </Route>
          <Route path="/code" element={<Navigate to="/templates" replace />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  const [modelReady, setModelReady] = useState(() => hasModelAlreadyLoaded())

  return (
    <SmoothScroll>
      <RouteSeo />
      {!modelReady && (
        <LoadingScreen onReady={() => setModelReady(true)} />
      )}
      <div className="relative min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Suspense fallback={<PageFallback />}>
            <AnimatedRoutes />
          </Suspense>
        </main>
        <Footer />
        <LeadMagnet />
      </div>
    </SmoothScroll>
  )
}

export default App
