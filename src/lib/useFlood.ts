import { useEffect, useRef, useState, type RefObject } from "react";

const DURATION = 850; // one wave, from the button to the far corner
const LAG = 110; // each wave starts this long after the one before it
const POINTS = 200;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (t: number) => Math.min(1, Math.max(0, t));

/** A circle of radius `r` with a rippling edge, as a CSS clip-path. */
function wavyCircle(x: number, y: number, r: number, swell: number, phase: number) {
  let points = "";
  for (let i = 0; i < POINTS; i++) {
    const a = (i / POINTS) * Math.PI * 2;
    const edge = r + swell * (Math.sin(a * 7 + phase) + 0.55 * Math.sin(a * 12 - phase * 1.6));
    points += `${i ? "," : ""}${(x + Math.cos(a) * edge).toFixed(1)}px ${(y + Math.sin(a) * edge).toFixed(1)}px`;
  }
  return `polygon(${points})`;
}

/**
 * Floods the page from a button: every child of `sheet` is one wave, the last one is the menu itself.
 * It runs backwards when `open` turns false, and can turn around at any moment.
 * Tells whether the menu is behind the button and behind `landmark` (the logo), so each can switch
 * colour just as the wave passes it.
 */
export function useFlood(open: boolean, button: RefObject<HTMLElement | null>, sheet: RefObject<HTMLElement | null>, landmark: RefObject<HTMLElement | null>) {
  const clock = useRef(0);
  const [behindButton, setBehindButton] = useState(false);
  const [behindLandmark, setBehindLandmark] = useState(false);

  useEffect(() => {
    const el = sheet.current!;
    const waves = Array.from(el.children) as HTMLElement[];
    const total = DURATION + LAG * (waves.length - 1);
    if (!open && clock.current === 0) return;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clock.current = open ? total : 0;
      waves.forEach((w) => { w.style.clipPath = ""; });
      el.style.visibility = open ? "visible" : "";
      setBehindButton(open);
      setBehindLandmark(open);
      return;
    }

    const b = button.current!.getBoundingClientRect(), l = landmark.current!.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.12;
    const toLandmark = x - (l.left + l.width / 2);
    let frame = 0, last = performance.now();
    el.style.visibility = "visible";

    const tick = (now: number) => {
      // a frame's timestamp can be slightly older than the moment we started
      const step = Math.min(40, Math.max(0, now - last)) * (open ? 1 : -1.2);
      last = now;
      clock.current = Math.min(total, Math.max(0, clock.current + step));
      waves.forEach((wave, i) => {
        const t = clamp((clock.current - i * LAG) / DURATION), r = ease(t) * reach;
        // the edge ripples most in the middle of the journey and is calm at both ends
        const swell = Math.min(r * 0.09, reach * 0.032) * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1));
        wave.style.clipPath = t === 1 ? "" : wavyCircle(x, y, r, swell, now / 170 + i * 1.3);
        if (i === waves.length - 1) {
          setBehindButton(r > b.width / 2);
          setBehindLandmark(r > toLandmark);
        }
      });
      if (open ? clock.current < total : clock.current > 0) frame = requestAnimationFrame(tick);
      else if (!open) el.style.visibility = "";
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [open, button, sheet, landmark]);

  return { behindButton, behindLandmark };
}
