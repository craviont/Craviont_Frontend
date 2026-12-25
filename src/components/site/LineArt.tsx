import { Fragment, useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { figure, type FigureName, type Item } from "@/lib/lineart";
import { cn } from "@/lib/utils";

interface Props {
  name: FigureName;
  className?: string;
  stroke?: number;
  /** How the picture sits in its box, as in SVG's preserveAspectRatio. */
  fit?: string;
  /** Small signals that keep travelling along some of the lines. */
  pulses?: number;
  /** Lines light up around the pointer. */
  glow?: boolean;
  /** Leave the drawing-in to the parent's CSS. */
  manual?: boolean;
}

/** Decorative line artwork. Colours come from --ground, --line-a and --line-b of the section it sits in. */
export function LineArt({ name, className, stroke = 3, fit = "xMidYMid meet", pulses = 0, glow, manual }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const { width, height, items } = figure(name);
  const lines = items.filter((i): i is Extract<Item, { kind: "line" }> => i.kind === "line");

  // draw the lines when the picture first scrolls into view
  useEffect(() => {
    const el = root.current;
    if (manual || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("waiting");
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.replace("waiting", "drawing");
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [manual]);

  useEffect(() => {
    const el = root.current;
    if (!glow || !el || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const zone = el.parentElement!;
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - box.left}px`);
      el.style.setProperty("--y", `${e.clientY - box.top}px`);
      el.classList.add("lit");
    };
    const leave = () => el.classList.remove("lit");
    zone.addEventListener("pointermove", move, { passive: true });
    zone.addEventListener("pointerleave", leave);
    return () => { zone.removeEventListener("pointermove", move); zone.removeEventListener("pointerleave", leave); };
  }, [glow]);

  // Each signal is drawn right after its own line, so whatever covers the line covers the signal too.
  const signals = new Map<Item, number>();
  for (let i = 0; i < pulses; i++) signals.set(lines[(i * 5 + 2) % lines.length], i);

  const draw = (list: Item[], prefix: string, live: boolean): ReactNode => list.map((item, i) => {
    const key = `${prefix}${i}`;
    switch (item.kind) {
      case "bed": return <path key={key} d={item.d} className="bed" strokeWidth={item.width} />;
      case "fill": return <path key={key} d={item.d} className="ground" />;
      case "line": {
        const signal = live ? signals.get(item) : undefined;
        return (
          <Fragment key={key}>
            <path d={item.d} pathLength={1} className={item.tone ? "ln b" : "ln"} style={{ "--i": item.order } as CSSProperties} />
            {signal !== undefined && <path d={item.d} pathLength={1} className="pulse" style={{ "--i": signal } as CSSProperties} />}
          </Fragment>
        );
      }
      case "clip": return (
        <g key={key}>
          <clipPath id={`${id}${key}`}><polygon points={item.points} /></clipPath>
          <g clipPath={`url(#${id}${key})`}>{draw(item.items, `${key}-`, live)}</g>
        </g>
      );
    }
  });

  const frame = { viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: fit, strokeWidth: stroke };
  return (
    <div ref={root} className={cn("art", className)} aria-hidden="true">
      <svg {...frame}>{draw(items, "a", true)}</svg>
      {glow && <svg {...frame} className="glow">{draw(items, "b", false)}</svg>}
    </div>
  );
}
