import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { contact, navLinks, practices } from "@/content/site";
import { useFlood } from "@/lib/useFlood";
import { cn } from "@/lib/utils";

/** The header takes the colour of the section it starts on, then turns white once the page scrolls. */
const startsOn = (path: string) => {
  if (["/", "/process", "/contact"].includes(path)) return "backend";
  if (path === "/about") return "full-stack";
  return practices.find((p) => path === `/services/${p.slug}`)?.slug;
};
const DARK = ["backend", "full-stack", "odoo", "security"];

export default function Navbar() {
  const [location] = useLocation();
  const [menu, setMenu] = useState(false);
  const [services, setServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const brand = useRef<HTMLImageElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const { behindButton, behindLandmark } = useFlood(menu, menuButton, sheet, brand);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => { setMenu(false); setServices(false); }, [location]);

  useEffect(() => {
    if (!menu && !services) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (services) servicesButton.current?.focus();
      setMenu(false);
      setServices(false);
    };
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setServices(false);
    };
    const wide = matchMedia("(min-width: 960px)");
    const onWide = () => setMenu(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    wide.addEventListener("change", onWide);
    const root = document.documentElement;
    if (menu) {
      root.classList.add("menu-open");
      // hold the page still; a scrollbar that takes up space stays, so nothing jumps sideways
      root.classList.toggle("menu-lock", window.innerWidth === root.clientWidth);
    }
    const flood = sheet.current;
    const onWheel = (e: WheelEvent) => {
      const list = flood!.lastElementChild!;
      if (menu && list.scrollHeight <= list.clientHeight) e.preventDefault();
    };
    flood?.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
      wide.removeEventListener("change", onWide);
      root.classList.remove("menu-open", "menu-lock");
      flood?.removeEventListener("wheel", onWheel);
    };
  }, [menu, services]);

  const current = (href: string) => (location === href ? "page" : undefined);
  /** A link in the flooded menu: the wave flows back once the new page is there, or at once if we are on it. */
  const leave = (href: string) => { if (href === location) setMenu(false); };
  const close = () => { setMenu(false); setServices(false); };

  const start = startsOn(location);
  const ground = start && !scrolled && !services ? start : "paper";

  return (
    <header className={cn("header", `t-${ground}`, (scrolled || services) && "lined")} ref={header}>
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label="Craviont, home" onClick={close}>
          <img ref={brand} src={behindLandmark || DARK.includes(ground) ? "/assets/logo-white.png" : "/assets/logo-black.png"} alt="" width={730} height={105} />
        </Link>
        <nav className="nav" aria-label="Main">
          <button
            type="button"
            ref={servicesButton}
            className={cn("nav-link", location.startsWith("/services") && "active")}
            aria-expanded={services}
            aria-controls="services-panel"
            onClick={() => setServices(!services)}
          >
            Services<i aria-hidden="true" />
          </button>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link" aria-current={current(l.href)} onClick={close}>{l.name}</Link>
          ))}
          <Link href="/contact" className="nav-link nav-cta" aria-current={current("/contact")} onClick={close}>Contact us</Link>
        </nav>
        <button type="button" className={cn("menu-btn", behindButton && "on-green")} ref={menuButton} aria-expanded={menu} aria-controls="menu" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>
          <span /><span />
        </button>
      </div>

      <div id="services-panel" className={cn("panel", services && "open")} inert={!services}>
        <div className="wrap panel-grid">
          {practices.map((p) => (
            <Link key={p.slug} href={`/services/${p.slug}`} aria-current={current(`/services/${p.slug}`)} onClick={close}>
              <strong>{p.short}</strong>
              <span>{p.summary}</span>
            </Link>
          ))}
          <Link href="/services" aria-current={current("/services")} onClick={close}>
            <strong>All services</strong>
            <span>See everything we do on one page.</span>
          </Link>
        </div>
      </div>

      <div className="flood" ref={sheet} inert={!menu}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <nav id="menu" className={cn("menu t-backend", menu && "open")} aria-label="Mobile">
          <Link href="/services" aria-current={current("/services")} onClick={() => leave("/services")}>Services</Link>
          <ul>
            {practices.map((p) => (
              <li key={p.slug}><Link href={`/services/${p.slug}`} aria-current={current(`/services/${p.slug}`)} onClick={() => leave(`/services/${p.slug}`)}>{p.short}</Link></li>
            ))}
          </ul>
          {navLinks.map((l) => <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={() => leave(l.href)}>{l.name}</Link>)}
          <Link href="/contact" aria-current={current("/contact")} onClick={() => leave("/contact")}>Contact us</Link>
          <a className="menu-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
        </nav>
      </div>
    </header>
  );
}
