import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  ThumbsDown,
  ThumbsUp,
  Zap,
  Code2,
  Layers,
  Box,
  LayoutTemplate,
} from "lucide-react";
import {
  GithubIcon,
  TwitterIcon,
  InstagramIcon,
} from "../components/icons/Brand";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import { Tag } from "../components/ui/Tag";
import { cn } from "../lib/cn";
import { CodeEditor } from "../components/code/CodeEditor";
import {
  TAILWIND_BASE_SNIPPET,
  VITE_SNIPPET,
  tailwindSourceSnippet,
} from "../data/sharedDocs";

const INSTALL_SNIPPET = `# Pick the template you want
git clone https://github.com/HariKalyan99/fossilUI-template-v1-nebula
cd fossilUI-template-v1-nebula
npm install`;

const RUN_SNIPPET = `npm run dev
# → http://localhost:5173`;

const COMPONENT_INSTALL_SNIPPET = `# Full library
npm install @fossilui/react lucide-react

# Or a single family (example)
npm install @fossilui/popover lucide-react

# Required — Tailwind v4 (Vite)
npm install -D tailwindcss @tailwindcss/vite`;

const COMPONENT_USE_SNIPPET = `import { PopPopover } from '@fossilui/react'

export function ShareButton() {
  return (
    <PopPopover trigger="Share" title="Share project">
      Anyone with the link can view this board.
    </PopPopover>
  )
}`;

const NAV = [
  {
    title: "Quick Start",
    items: [
      { id: "install", label: "Install a template" },
      { id: "run", label: "Run locally" },
      { id: "customize", label: "Customize" },
    ],
  },
  {
    title: "Components",
    items: [
      { id: "components-install", label: "Install components" },
      { id: "components-setup", label: "Vite + Tailwind" },
      { id: "components-use", label: "Use a component" },
    ],
  },
  {
    title: "FossilUI Docs",
    items: [
      { id: "intro", label: "Introduction" },
      { id: "features", label: "Features" },
      { id: "community", label: "Community" },
      { id: "feedback", label: "Feedback" },
      { id: "faq", label: "FAQ" },
      { id: "credits", label: "Credits" },
    ],
  },
];

function DocsNavLink({ item, className, onClick }) {
  return (
    <a href={`#${item.id}`} onClick={onClick} className={className}>
      {item.label}
    </a>
  );
}

const GROUP_ICONS = {
  "Quick Start": Zap,
  Components: Box,
  "FossilUI Docs": Layers,
};

function DocsGroupTitle({ title, className }) {
  const Icon = GROUP_ICONS[title] ?? Layers;
  return (
    <div
      className={cn(
        "mb-2 flex items-center gap-1.5",
        "text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500",
        className,
      )}
    >
      <Icon className="h-3 w-3 shrink-0 text-neutral-400" strokeWidth={2} aria-hidden />
      <span>{title}</span>
    </div>
  );
}

/** Keep wheel scroll on the docs sidebar instead of chaining to the page. */
function useScrollContain(ref, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const onWheel = (event) => {
      if (el.scrollHeight <= el.clientHeight + 1) return;
      event.preventDefault();
      event.stopPropagation();
      el.scrollTop += event.deltaY;
    };

    el.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => el.removeEventListener("wheel", onWheel, { capture: true });
  }, [ref, enabled]);
}

const FEATURES = [
  {
    icon: LayoutTemplate,
    title: "Production templates",
    desc: "Full-page React + Vite starters you clone, customize, and ship — readable source, no locked packages.",
  },
  {
    icon: Box,
    title: "Micro-animated components",
    desc: "Curated families on npm (@fossilui/react and standalone packages) with named motion variants and live configurators.",
  },
  {
    icon: Zap,
    title: "Live previews",
    desc: "Open a working deployment for any template, and try every component variant on the docs site before you install.",
  },
  {
    icon: Code2,
    title: "Modern stack",
    desc: "React, Vite, and Tailwind throughout. Templates may add Framer Motion or GSAP; components stay CSS-first and reduced-motion aware.",
  },
];

const FAQS = [
  {
    q: "Are FossilUI templates and components free?",
    a: "Yes. Templates and @fossilui packages are MIT licensed — free for commercial and personal use, no sign-up required.",
  },
  {
    q: "What’s the difference between templates and components?",
    a: "Templates are full-page starters you clone and customize. Components are micro-animated UI primitives (buttons, overlays, toggles, and more) you install from npm into any React app.",
  },
  {
    q: "How do I install a template?",
    a: "Open any template page, copy the GitHub clone URL, then run `npm install` and `npm run dev`. Each template is a self-contained Vite app.",
  },
  {
    q: "How do I install components?",
    a: "Install `@fossilui/react` (or a single family like `@fossilui/popover`), add the Tailwind `@source` snippet from the component docs, then import the named variants you need.",
  },
  {
    q: "Where do I change template copy, colors, and content?",
    a: "Start in the template’s `src/data` folder for content. Adjust theme tokens and Tailwind config for brand colors, then swap layout sections in `src` as needed.",
  },
  {
    q: "Can I keep demo images from a template in production?",
    a: "No. Replace all demo or third-party media with assets you own or are licensed to use before you publish. You are responsible for copyright and trademark compliance.",
  },
  {
    q: "Do I need Framer Motion for FossilUI components?",
    a: "No. FossilUI components animate with CSS and respect `prefers-reduced-motion`. Framer Motion or GSAP appear only in some templates where the page design calls for them.",
  },
  {
    q: "How do I deploy a template?",
    a: "Build with `npm run build`, then host the `dist` output on Vercel, Netlify, Cloudflare Pages, or any static host. Most templates are static SPAs out of the box.",
  },
  {
    q: "Will there be more templates and components?",
    a: "Yes. New templates land on the Templates page, and new component families ship under Components / @fossilui/react regularly.",
  },
  {
    q: "How can I contribute?",
    a: "Open issues or PRs on the relevant template or package repo. Bug reports, accessibility fixes, and polish are all welcome.",
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-neutral-200">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-[15px] text-neutral-900 font-medium">{q}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-neutral-500 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-[14px] text-neutral-600 leading-relaxed">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Feedback() {
  const [vote, setVote] = useState(null);
  const [text, setText] = useState("");
  const [redirectingToMail, setRedirectingToMail] = useState(false);

  const sendViaMail = () => {
    const subject = encodeURIComponent(
      `FossilUI docs feedback (${vote || "no rating"})`,
    );
    const body = encodeURIComponent(text.trim() || "No additional notes.");
    setRedirectingToMail(true);
    window.location.href = `mailto:makeartanhear8@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="card p-6">
      <h3 className="text-[15px] font-semibold text-neutral-900">
        How are these docs?
      </h3>
      <p className="mt-1 text-[13.5px] text-neutral-600">
        Your feedback helps us improve guides for templates and components. Pick
        a rating and (optionally) leave a note.
      </p>
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setVote("positive")}
          className={cn(
            "inline-flex items-center gap-1.5 h-9 px-3 rounded-md border text-[13px] transition-colors",
            vote === "positive"
              ? "border-emerald-300 text-emerald-700 bg-emerald-50"
              : "border-neutral-200 text-neutral-700 hover:bg-neutral-50",
          )}
        >
          <ThumbsUp className="h-3.5 w-3.5" />
          Helpful
        </button>
        <button
          type="button"
          onClick={() => setVote("negative")}
          className={cn(
            "inline-flex items-center gap-1.5 h-9 px-3 rounded-md border text-[13px] transition-colors",
            vote === "negative"
              ? "border-rose-300 text-rose-700 bg-rose-50"
              : "border-neutral-200 text-neutral-700 hover:bg-neutral-50",
          )}
        >
          <ThumbsDown className="h-3.5 w-3.5" />
          Could be better
        </button>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Optional: tell us what's missing or unclear…"
          className="min-h-[90px] w-full rounded-md border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none resize-y"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={sendViaMail}>
            <Mail className="h-3.5 w-3.5" />
            {redirectingToMail ? "Redirecting to mail app…" : "Send via mail"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Docs() {
  const [active, setActive] = useState("install");
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const mobileTocRef = useRef(null);
  const desktopNavRef = useRef(null);
  const mobileNavRef = useRef(null);
  useScrollContain(desktopNavRef, true);
  useScrollContain(mobileNavRef, mobileTocOpen);

  useEffect(() => {
    const ids = NAV.flatMap((n) => n.items.map((i) => i.id));
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!targets.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 1] },
    );
    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, []);

  const isItemActive = (item) => active === item.id;

  useEffect(() => {
    if (!mobileTocOpen) return;

    const handlePointerDown = (event) => {
      if (!mobileTocRef.current?.contains(event.target)) {
        setMobileTocOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [mobileTocOpen]);

  return (
    <Section className="pt-12 md:pt-20">
      <div ref={mobileTocRef} className="relative mb-6 flex justify-start md:hidden">
        <button
          type="button"
          onClick={() => setMobileTocOpen((v) => !v)}
          aria-expanded={mobileTocOpen}
          aria-controls="docs-mobile-toc"
          className={cn(
            "inline-flex min-h-9 items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-[12px] font-medium text-neutral-700",
            "transition-colors hover:border-neutral-300 hover:text-neutral-900 active:bg-neutral-50",
          )}
        >
          On this page
          <ChevronDown
            className={cn("h-3.5 w-3.5 transition-transform", mobileTocOpen && "rotate-180")}
          />
        </button>

        <AnimatePresence>
          {mobileTocOpen ? (
            <>
              <motion.button
                type="button"
                aria-label="Close table of contents"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="fixed inset-0 z-20 bg-transparent"
                onClick={() => setMobileTocOpen(false)}
              />
              <motion.div
                id="docs-mobile-toc"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="absolute left-0 top-full z-30 mt-2 w-[min(18rem,88vw)] rounded-xl border border-neutral-200 bg-white p-2 shadow-lg"
              >
                <nav
                  ref={mobileNavRef}
                  className="max-h-[min(70vh,28rem)] space-y-3 overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch]"
                >
                  {NAV.map((group) => (
                    <div key={group.title}>
                      <DocsGroupTitle title={group.title} className="mx-0.5 mb-1.5 text-[10px]" />
                      <ul className="space-y-1">
                        {group.items.map((item) => {
                          const itemActive = isItemActive(item);
                          return (
                            <li key={item.id}>
                              <DocsNavLink
                                item={item}
                                onClick={() => setMobileTocOpen(false)}
                                className={cn(
                                  "block rounded-md px-2.5 py-1.5 text-[12px]",
                                  itemActive
                                    ? "bg-neutral-100 font-medium text-neutral-900"
                                    : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900",
                                )}
                              />
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </nav>
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="grid min-w-0 gap-10 md:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 self-start md:sticky md:top-24 md:block">
          <nav
            ref={desktopNavRef}
            className={cn(
              "flex max-h-[calc(100vh-7rem)] flex-col gap-5 overflow-y-auto overscroll-y-contain pr-1 text-sm",
              "[-webkit-overflow-scrolling:touch]",
            )}
          >
            {NAV.map((group) => (
              <div key={group.title}>
                <DocsGroupTitle title={group.title} />
                <ul className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const itemActive = isItemActive(item);
                    return (
                      <li key={item.id}>
                        <DocsNavLink
                          item={item}
                          className={cn(
                            "block rounded-md px-2 py-1.5 text-[13.5px]",
                            itemActive
                              ? "bg-neutral-100 font-medium text-neutral-900"
                              : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900",
                          )}
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          <div className="mb-12">
            <Tag tone="accent">Quick Start</Tag>
            <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-900">
              Get a template running in 60 seconds.
            </h1>
            <p className="mt-2 text-neutral-600 max-w-2xl leading-relaxed">
              Each FossilUI template is a self-contained React + Vite project.
              Clone, install, run.
            </p>
            <div className="mt-4 max-w-2xl rounded-lg border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-[13.5px] text-indigo-900">
              Built for plug-and-play workflows: drop in UI, connect your real
              data, and keep most of your brainpower for backend logic and
              database design.
            </div>
          </div>

          <article id="install" className="scroll-mt-24 mb-10">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
              1. Install a template
            </h2>
            <p className="mt-2 text-neutral-600">
              Clone the repo from any template's GitHub link.
            </p>
            <div className="mt-4 min-w-0">
              <CodeEditor value={INSTALL_SNIPPET} readOnly minHeight="112px" />
            </div>
          </article>

          <article id="run" className="scroll-mt-24 mb-10">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
              2. Run locally
            </h2>
            <p className="mt-2 text-neutral-600">
              Start the dev server and open the local URL.
            </p>
            <div className="mt-4 min-w-0">
              <CodeEditor value={RUN_SNIPPET} readOnly minHeight="72px" />
            </div>
          </article>

          <article id="customize" className="scroll-mt-24 mb-16">
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
              3. Customize
            </h2>
            <p className="mt-2 text-neutral-600">
              Update{" "}
              <code className="text-neutral-900 font-mono bg-neutral-100 px-1 py-0.5 rounded">
                tailwind.config.js
              </code>
              , swap copy, and rewire data files. Each template's{" "}
              <code className="text-neutral-900 font-mono bg-neutral-100 px-1 py-0.5 rounded">
                src/data
              </code>{" "}
              folder is the entry point for content changes.
            </p>
            <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] leading-relaxed text-rose-900">
              <strong className="font-semibold">Strict disclaimer:</strong>{" "}
              Before shipping any template, replace all placeholder/demo images
              with your own assets. Do not publish sample media unless you have
              explicit usage rights. You are responsible for all copyright and
              licensing compliance.
            </div>
          </article>

          <div className="mt-4 mb-8 hairline" />
          <Tag tone="accent">Components</Tag>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-900">
            Install and use components
          </h2>
          <p className="mt-2 max-w-2xl text-neutral-600 leading-relaxed">
            Drop micro-animated FossilUI primitives into any React + Tailwind v4
            app. Browse every family with live configurators on the{" "}
            <Link
              to="/components"
              className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-900"
            >
              Components
            </Link>{" "}
            page.
          </p>

          <article id="components-install" className="scroll-mt-24 mt-10 mb-10">
            <h3 className="text-xl font-semibold text-neutral-900">
              1. Install components
            </h3>
            <p className="mt-2 text-neutral-600">
              Install the full library or a single family package, plus{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-neutral-900">
                lucide-react
              </code>{" "}
              and Tailwind v4.
            </p>
            <div className="mt-4 min-w-0">
              <CodeEditor value={COMPONENT_INSTALL_SNIPPET} readOnly minHeight="128px" />
            </div>
          </article>

          <article id="components-setup" className="scroll-mt-24 mb-10">
            <h3 className="text-xl font-semibold text-neutral-900">
              2. Vite + Tailwind
            </h3>
            <p className="mt-2 text-neutral-600">
              Enable the Tailwind Vite plugin, then add an{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-neutral-900">
                @source
              </code>{" "}
              line so Tailwind sees FossilUI class names.
            </p>
            <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2">
              <div className="min-w-0">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Vite
                </p>
                <CodeEditor value={VITE_SNIPPET} readOnly minHeight="112px" />
              </div>
              <div className="min-w-0">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Tailwind — @fossilui/react
                </p>
                <CodeEditor
                  value={tailwindSourceSnippet("@fossilui/react")}
                  readOnly
                  minHeight="112px"
                />
              </div>
            </div>
            <div className="mt-4 min-w-0">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Tailwind — base
              </p>
              <CodeEditor value={TAILWIND_BASE_SNIPPET} readOnly minHeight="64px" />
            </div>
          </article>

          <article id="components-use" className="scroll-mt-24 mb-16">
            <h3 className="text-xl font-semibold text-neutral-900">
              3. Use a component
            </h3>
            <p className="mt-2 text-neutral-600">
              Import a named variant (or the base component) and render it.
              Each family page has more variants, props, and a live configurator.
            </p>
            <div className="mt-4 min-w-0">
              <CodeEditor value={COMPONENT_USE_SNIPPET} readOnly minHeight="160px" />
            </div>
            <div className="mt-4">
              <Button as={Link} to="/components" variant="secondary" size="sm">
                Browse all components
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </article>

          <div className="mt-4 mb-8 hairline" />
          <Tag tone="accent">FossilUI Docs</Tag>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-neutral-900">
            Templates and components
          </h2>
          <p className="mt-2 max-w-2xl text-neutral-600 leading-relaxed">
            FossilUI is both: full-page{" "}
            <Link
              to="/templates"
              className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-900"
            >
              templates
            </Link>{" "}
            you clone, and micro-animated{" "}
            <Link
              to="/components"
              className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-900"
            >
              components
            </Link>{" "}
            you install from npm.
          </p>

          <article id="intro" className="scroll-mt-24 mt-10">
            <h3 className="text-xl font-semibold text-neutral-900">
              Introduction
            </h3>
            <p className="mt-2 text-neutral-600 leading-relaxed">
              FossilUI helps developers ship UI faster in two ways. Templates are
              free, MIT-licensed page starters — self-contained React + Vite
              projects with opinionated layout and motion. Components are curated
              micro-animated families on npm, with named variants, Tailwind v4
              support, and live configurators on this site.
            </p>
          </article>

          <article id="features" className="scroll-mt-24 mt-10">
            <h3 className="text-xl font-semibold text-neutral-900">Features</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {FEATURES.map((f) => (
                <div key={f.title} className="card p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-neutral-100 text-neutral-700">
                    <f.icon className="h-4 w-4" />
                  </span>
                  <h4 className="mt-3 text-[15px] font-medium text-neutral-900">
                    {f.title}
                  </h4>
                  <p className="mt-1.5 text-[13.5px] text-neutral-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article id="community" className="scroll-mt-24 mt-10">
            <h3 className="text-xl font-semibold text-neutral-900">
              Community
            </h3>
            <p className="mt-2 text-neutral-600">
              Follow releases, report issues on GitHub, and share what you build
              with FossilUI templates or components.
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <a
                href="https://github.com/HariKalyan99/fossilui.buzz"
                target="_blank"
                rel="noreferrer"
                className="card card-hover p-5 flex items-start gap-3"
              >
                <GithubIcon className="h-5 w-5 text-neutral-700 mt-0.5" />
                <div>
                  <div className="text-[14px] text-neutral-900 font-medium">
                    GitHub
                  </div>
                  <div className="text-[12.5px] text-neutral-500">
                    Star repos and report issues
                  </div>
                </div>
              </a>
              <div className="card p-5 flex items-start gap-3 opacity-70">
                <TwitterIcon className="h-5 w-5 text-neutral-400 mt-0.5" />
                <div>
                  <div className="text-[14px] text-neutral-900 font-medium">
                    Twitter
                  </div>
                  <div className="text-[12.5px] text-neutral-500">
                    Coming soon
                  </div>
                </div>
              </div>
              <div className="card p-5 flex items-start gap-3 opacity-70">
                <InstagramIcon className="h-5 w-5 text-neutral-400 mt-0.5" />
                <div>
                  <div className="text-[14px] text-neutral-900 font-medium">
                    Instagram
                  </div>
                  <div className="text-[12.5px] text-neutral-500">
                    Coming soon
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article id="feedback" className="scroll-mt-24 mt-10">
            <h3 className="text-xl font-semibold text-neutral-900">Feedback</h3>
            <p className="mt-2 text-neutral-600">
              Tell us how these docs can improve — template quick start,
              component install, or missing FAQs.
            </p>
            <div className="mt-4">
              <Feedback />
            </div>
          </article>

          <article id="faq" className="scroll-mt-24 mt-12">
            <h3 className="text-xl font-semibold text-neutral-900">FAQ</h3>
            <p className="mt-2 text-neutral-600">
              Common questions about FossilUI templates and micro-animated
              components.
            </p>
            <div className="mt-3">
              {FAQS.map((f) => (
                <FAQItem key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </article>

          <article id="credits" className="scroll-mt-24 mt-12">
            <h3 className="text-xl font-semibold text-neutral-900">Credits</h3>
            <p className="mt-2 text-neutral-600 leading-relaxed">
              Template demos may include third-party sample assets for preview
              only — attribution lives in each template’s metadata; replace those
              assets before you publish. Component packages ship without demo
              media; use your own icons and copy in product UI.
            </p>
          </article>

          <div className="hairline mt-14" />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[13px] text-neutral-500">
              Still stuck? Reach out and we'll help you get unblocked.
            </p>
            <Button as={Link} to="/contact" variant="secondary" size="sm">
              Contact us
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
