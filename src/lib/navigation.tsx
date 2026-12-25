import { lazy, useState, type ComponentType } from "react";
import { flushSync } from "react-dom";
import type { AroundNavHandler } from "wouter";

const prefersCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scrolls to the element named in the address (#security). Returns false when there is none. */
export function scrollToHash(behavior: ScrollBehavior): boolean {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  target?.scrollIntoView({ behavior });
  return !!target;
}

type Loader = () => Promise<{ default: ComponentType }>;
const loaders = new Map<string, () => Promise<unknown>>();

/** A page in its own bundle. Once fetched it renders at once, so page changes never flash a blank. */
export function lazyPage(path: string, loader: Loader): ComponentType {
  let ready: ComponentType | null = null;
  const load = () => loader().then((m) => { ready = m.default; return m; });
  const Lazy = lazy(load);
  loaders.set(path, load);
  return function LazyPage() {
    const [Component] = useState<ComponentType>(() => ready ?? Lazy);
    return <Component />;
  };
}

/** Fetch the other pages while the browser is idle. */
export function preloadPages() {
  const run = () => loaders.forEach((load) => void load().catch(() => {}));
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 1500);
}

/** Page changes: fetch the page, cross-fade to it, then start at the top (or at the #section). */
export const animateNavigation: AroundNavHandler = (navigate, to, options) => {
  const path = to.split(/[?#]/)[0] || window.location.pathname;
  const samePage = path === window.location.pathname;

  const update = () => {
    flushSync(() => navigate(to, options));
    if (!scrollToHash(samePage ? "smooth" : "instant")) {
      window.scrollTo({ top: 0, behavior: samePage ? "smooth" : "instant" });
    }
    if (!samePage) document.getElementById("main")?.focus({ preventScroll: true });
  };

  if (samePage) return update();
  const change = () => {
    // under the flooded menu the page can change at once: the wave itself is the transition
    const covered = document.documentElement.classList.contains("menu-open");
    if (!document.startViewTransition || prefersCalm() || covered) update();
    else document.startViewTransition(update);
  };
  ((loaders.get(path) ?? loaders.get(path.replace(/[^/]+$/, ":slug")))?.() ?? Promise.resolve())
    // after a new deployment the old page files are gone: load the new version instead
    .then(change, () => window.location.assign(to));
};
