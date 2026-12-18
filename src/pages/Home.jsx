import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Layers,
  Star,
  Box,
  Layout,
  Zap,
  Palette,
  LayoutDashboard,
  Sparkles,
  Megaphone,
  ShoppingBag,
  Dumbbell,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section, SectionHeader } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import { Tag } from "../components/ui/Tag";
import { TemplateCard } from "../components/TemplateCard";
import { GithubIcon } from "../components/icons/Brand";
import { TEMPLATES, CATEGORIES } from "../data/templates";
import {
  COMPONENT_NAV,
  COMPONENT_NAV_TOTAL_VARIANTS,
} from "../data/componentNav";
import { FOSSIL_UI_VERSION } from "../lib/release";
import { DINO_FACTS } from "../data/dinoFacts";
import { Hero3D } from "../components/Hero3D";
import { RexMark } from "../components/RexMark";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS = {
  Portfolio: Palette,
  Dashboard: LayoutDashboard,
  SaaS: Sparkles,
  Marketing: Megaphone,
  "E-commerce": ShoppingBag,
  Fitness: Dumbbell,
};

const FEATURED_FAMILIES = COMPONENT_NAV.slice(0, 6);

const STATS = [
  { value: String(TEMPLATES.length), label: "Production templates" },
  {
    value: String(COMPONENT_NAV.length),
    label: "Component families",
  },
  { value: `${COMPONENT_NAV_TOTAL_VARIANTS}+`, label: "Motion variants" },
  { value: "0", label: "Lock-in" },
];

const FEATURES = [
  {
    icon: Code2,
    title: "Real source, not screenshots",
    desc: "Clone full-page templates or open every component family — copy the bits you need.",
  },
  {
    icon: Zap,
    title: "Live previews",
    desc: "Open a working template demo, or tweak motion on-page with each family's configurator.",
  },
  {
    icon: Layers,
    title: "Templates + npm components",
    desc: "Ship a starter page, or install @fossilui/react for micro-animated primitives in any React app.",
  },
  {
    icon: Box,
    title: "Modern stack",
    desc: "React, Vite, and Tailwind throughout. Templates may add motion libs; components stay CSS-first.",
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const tickerViewportRef = useRef(null);
  const tickerMeasureRef = useRef(null);
  const [randomFact] = useState(
    () => DINO_FACTS[Math.floor(Math.random() * DINO_FACTS.length)],
  );
  const [isBadgeCollapsed, setIsBadgeCollapsed] = useState(false);
  const [tickerWidths, setTickerWidths] = useState({ viewport: 0, content: 0 });
  const shouldMarquee =
    !isBadgeCollapsed && tickerWidths.content > tickerWidths.viewport;
  const measureTicker = () => {
    const viewportWidth = tickerViewportRef.current?.offsetWidth ?? 0;
    const contentWidth = tickerMeasureRef.current?.scrollWidth ?? 0;
    setTickerWidths({ viewport: viewportWidth, content: contentWidth });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        );
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Delay a frame so motion width animation and layout settle first.
    let raf2 = 0;
    let timeoutId = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(measureTicker);
    });
    timeoutId = window.setTimeout(measureTicker, 220);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => measureTicker());
    }

    const observer = new ResizeObserver(() => measureTicker());
    if (tickerViewportRef.current) observer.observe(tickerViewportRef.current);
    if (tickerMeasureRef.current) observer.observe(tickerMeasureRef.current);

    window.addEventListener("resize", measureTicker, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timeoutId);
      observer.disconnect();
      window.removeEventListener("resize", measureTicker);
    };
  }, [randomFact.id, isBadgeCollapsed]);

  const featured = TEMPLATES.slice(0, 6);

  return (
    <div ref={heroRef}>
      <section
        className="relative isolate overflow-hidden min-h-[100vh]"
        data-hero-zone="true"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-[0.85]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-white via-white to-transparent" />

        {/* Full hero background model across all breakpoints */}
        <div className="absolute inset-0 -z-10" data-model-zone="true">
          <Hero3D className="h-full w-full" scaleTarget={0.27} />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-[9] bg-gradient-to-b from-white/80 via-white/55 to-white/70" />

        <div className="container-page relative z-10 pt-20 md:pt-28 pb-6 md:pb-8">
          <div className="grid items-center gap-10 md:gap-14">
            <div className="max-w-2xl">
              <div className="flex flex-col items-start gap-2">
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[12px] text-neutral-600 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-[pulse-soft_2s_ease-in-out_infinite]" />
                  v{FOSSIL_UI_VERSION} — {TEMPLATES.length} templates ·{" "}
                  {COMPONENT_NAV.length} component families
                </motion.div>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="mt-6 text-[clamp(2.2rem,5.2vw,4.4rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-neutral-900 text-balance"
              >
                <RexMark className="align-middle mb-1 h-[0.9em] w-auto" />{" "}
                Fossil UI —{" "}
                <span className="text-neutral-900">
                  UI that never goes extinct
                </span>
                .
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="mt-6 max-w-xl text-[16px] md:text-[17px] leading-[1.6] text-neutral-600"
              >
                Free page templates you clone, plus micro-animated components on
                npm — both with real source and live previews.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.5 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Button as={Link} to="/templates" variant="primary" size="lg">
                  Browse templates
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as={Link} to="/components" variant="secondary" size="lg">
                  Browse components
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  as="a"
                  href="https://github.com/HariKalyan99/fossilui.buzz"
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  size="lg"
                >
                  <GithubIcon className="h-4 w-4" />
                  Star on GitHub
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.32, duration: 0.5 }}
                className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-neutral-500"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  MIT licensed
                </span>
                <span className="hidden sm:inline-block h-3 w-px bg-neutral-200" />
                <span>React + Tailwind</span>
                <span className="hidden sm:inline-block h-3 w-px bg-neutral-200" />
                <span>@fossilui/react on npm</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-1 md:-mt-2">
        <div className="container-page">
          <div className="card grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex h-full w-full min-w-0 flex-col items-stretch justify-center gap-1 py-7 px-4 text-center"
                data-reveal
              >
                <span className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900">
                  {s.value}
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <div data-reveal>
          <SectionHeader
            eyebrow="Featured"
            title="Hand-picked templates"
            description={
              <>
                Browse a small set of premium templates, all{" "}
                <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-semibold text-emerald-700">
                  FREE to use
                </span>
                , ready to clone and ship. Open a live demo or explore the
                source instantly.
              </>
            }
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t, i) => (
            <TemplateCard key={t.slug} template={t} index={i} />
          ))}
        </div>
        <div className="mt-12 flex justify-center" data-reveal>
          <Button as={Link} to="/templates" variant="secondary" size="md">
            See all templates
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </Section>

      <Section className="border-t border-neutral-200 bg-neutral-50/40">
        <div data-reveal>
          <SectionHeader
            eyebrow="Components"
            title="Micro-animated families on npm"
            description={
              <>
                Install{" "}
                <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[13px] text-neutral-800">
                  @fossilui/react
                </code>{" "}
                — {COMPONENT_NAV_TOTAL_VARIANTS}+ variants across{" "}
                {COMPONENT_NAV.length} families, with live configurators and
                copy-ready snippets.
              </>
            }
          />
        </div>
        <div className="grid min-w-0 gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_FAMILIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                to={item.href}
                className="card card-hover group relative flex min-w-0 items-center gap-3 p-4"
                data-reveal
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-neutral-800 transition-colors group-hover:bg-neutral-900 group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px] font-medium text-neutral-900">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-[12px] text-neutral-500">
                    {item.count}
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-neutral-300 transition-colors group-hover:text-neutral-800" />
              </Link>
            );
          })}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3" data-reveal>
          <Button as={Link} to="/components" variant="secondary" size="md">
            Browse all components
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <Button as={Link} to="/docs#components-install" variant="outline" size="md">
            Install guide
          </Button>
        </div>
      </Section>

      <Section className="border-t border-neutral-200">
        <div data-reveal>
          <SectionHeader
            eyebrow="Categories"
            title="Find something for every product"
            description="From editorial portfolios and SaaS launches to dashboards, shops and gyms. Pick your starting point and tailor it from there."
          />
        </div>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {CATEGORIES.filter((c) => c !== "All").map((cat) => {
            const count = TEMPLATES.filter((t) => t.category === cat).length;
            const Icon = CATEGORY_ICONS[cat] ?? Layout;
            return (
              <Link
                key={cat}
                to={`/templates?category=${encodeURIComponent(cat)}`}
                className="card card-hover group p-5 flex flex-col gap-3"
                data-reveal
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[15px] font-medium text-neutral-900">
                    {cat}
                  </div>
                  <div className="text-[12px] text-neutral-500 mt-0.5">
                    {count} template{count === 1 ? "" : "s"}
                  </div>
                </div>
                <div className="mt-auto inline-flex items-center gap-1 text-[12px] text-indigo-600">
                  Browse <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section className="border-t border-neutral-200">
        <div data-reveal>
          <SectionHeader
            eyebrow="Why FossilUI"
            title="Designed to be developer-first"
            description="No sign-ups, no paywalls. Clone a template or install a component family — clean source and live previews either way."
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="card card-hover p-6" data-reveal>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-neutral-100 text-neutral-800">
                <f.icon className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-[15px] font-semibold text-neutral-900 tracking-tight">
                {f.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] text-neutral-600 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
        <div
          className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 px-5 py-4 text-[13.5px] md:text-[14px] text-indigo-900"
          data-reveal
        >
          Plug-and-play by design: clone a page starter or drop in a named
          variant from npm, wire your data, and ship. Backend bonus — keep focus
          on logic and APIs while UI stays simple.
        </div>
      </Section>

      <Section className="border-t border-neutral-200">
        <div className="relative card overflow-hidden p-8 sm:p-10 md:p-14" data-reveal>
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
          <div className="relative max-w-2xl min-w-0">
            <Tag tone="accent">Open source</Tag>
            <h3 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-900 text-balance">
              Build something developers will love.
            </h3>
            <p className="mt-3 text-neutral-600 max-w-xl">
              Star FossilUI on GitHub — then grab free templates or install
              micro-animated components. No sign-up either way.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as={Link} to="/templates" variant="primary" size="lg">
                Browse templates
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button as={Link} to="/components" variant="secondary" size="lg">
                Browse components
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                as="a"
                href="https://github.com/HariKalyan99/fossilui.buzz"
                target="_blank"
                rel="noreferrer"
                variant="outline"
                size="lg"
              >
                <Star className="h-4 w-4" />
                Star on GitHub
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <motion.button
        type="button"
        key={randomFact.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: 1,
          y: 0,
          width: isBadgeCollapsed ? 56 : "min(92vw, 560px)",
          borderRadius: isBadgeCollapsed ? 9999 : 9999,
        }}
        whileTap={{ scale: 0.985 }}
        onClick={() => setIsBadgeCollapsed((prev) => !prev)}
        onAnimationComplete={measureTicker}
        transition={{
          type: "spring",
          stiffness: 230,
          damping: 24,
          mass: 0.75,
        }}
        aria-expanded={!isBadgeCollapsed}
        aria-label={
          isBadgeCollapsed
            ? "Expand dinosaur fact badge"
            : "Collapse dinosaur fact badge"
        }
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 overflow-hidden rounded-full border border-amber-200/80 bg-amber-50 px-3 py-1 text-[11px] text-amber-900 shadow-[0_10px_25px_rgba(15,23,42,0.12)] backdrop-blur-sm"
      >
        <span
          ref={tickerMeasureRef}
          className="absolute pointer-events-none -z-10 whitespace-nowrap opacity-0"
        >
          <span className="font-semibold">Did you know?</span> {randomFact.fact}
        </span>
        <motion.div
          animate={{
            opacity: isBadgeCollapsed ? 0 : 1,
            y: isBadgeCollapsed ? 6 : 0,
          }}
          transition={{ duration: 0.22 }}
          className={
            isBadgeCollapsed ? "pointer-events-none absolute inset-0" : ""
          }
        >
          <div
            ref={tickerViewportRef}
            className="overflow-hidden whitespace-nowrap text-left"
          >
            {shouldMarquee ? (
              <motion.div
                key={`marquee-${randomFact.id}-${tickerWidths.content}-${tickerWidths.viewport}`}
                className="inline-flex items-center whitespace-nowrap"
                animate={{ x: [0, -(tickerWidths.content + 32)] }}
                transition={{
                  duration: Math.max(8, (tickerWidths.content + 32) / 32),
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                <span className="shrink-0 pr-8">
                  <span className="font-semibold">Did you know?</span>{" "}
                  {randomFact.fact}
                </span>
                <span className="shrink-0 pr-8" aria-hidden="true">
                  <span className="font-semibold">Did you know?</span>{" "}
                  {randomFact.fact}
                </span>
              </motion.div>
            ) : (
              <span>
                <span className="font-semibold">Did you know?</span>{" "}
                {randomFact.fact}
              </span>
            )}
          </div>
        </motion.div>

        {isBadgeCollapsed && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center justify-center whitespace-nowrap py-0.5"
          >
            <RexMark className="h-5 w-auto" />
          </motion.span>
        )}
      </motion.button>
    </div>
  );
}
