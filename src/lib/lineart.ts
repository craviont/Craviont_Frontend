/**
 * The site's artwork: bundles of parallel lines with 45-degree bends, the geometry of the Craviont mark.
 * Everything is computed, so each picture is a few hundred bytes of code and sharp at any size.
 */
export type Point = [number, number];
export type FigureName = "mark" | "frontend" | "backend" | "full-stack" | "odoo" | "platform" | "security" | "flow" | "flow-small" | "signal";

export type Item =
  /** A stripe in the background colour under a bundle, so one bundle can pass over another. */
  | { kind: "bed"; d: string; width: number }
  | { kind: "fill"; d: string }
  | { kind: "line"; d: string; tone: 0 | 1; order: number }
  | { kind: "clip"; points: string; items: Item[] };

export interface Figure { width: number; height: number; items: Item[] }

const direction = (a: Point, b: Point): Point => {
  const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y);
  return [x / l, y / l];
};

/** Moves a polyline sideways by `d`, keeping its corners mitred. */
function offset(p: Point[], d: number, closed: boolean): Point[] {
  const n = p.length;
  return p.map((point, i) => {
    const before = closed || i > 0 ? direction(p[(i - 1 + n) % n], point) : null;
    const after = closed || i < n - 1 ? direction(point, p[(i + 1) % n]) : null;
    const u = (before ?? after)!, v = (after ?? before)!;
    const nu: Point = [-u[1], u[0]], nv: Point = [-v[1], v[0]];
    const m: Point = [nu[0] + nv[0], nu[1] + nv[1]];
    const l = Math.hypot(...m);
    const k = d / ((m[0] * nu[0] + m[1] * nu[1]) / l);
    return [point[0] + (m[0] / l) * k, point[1] + (m[1] / l) * k];
  });
}

const toPath = (p: Point[], closed = false) => `M${p.map((q) => q.map((v) => +v.toFixed(1)).join(" ")).join("L")}${closed ? "Z" : ""}`;

interface BundleOptions { closed?: boolean; tone?: 0 | 1 | ((i: number) => 0 | 1); solid?: boolean }

/** `count` parallel lines, `gap` apart, centred on the polyline. `solid` hides whatever is inside a closed one. */
function bundle(p: Point[], count: number, gap: number, { closed = false, tone = 0, solid = false }: BundleOptions = {}): Item[] {
  const items: Item[] = [solid ? { kind: "fill", d: toPath(offset(p, (-count / 2 - 0.3) * gap, closed), closed) } : { kind: "bed", d: toPath(p, closed), width: (count + 0.6) * gap }];
  for (let i = 0; i < count; i++) {
    items.push({ kind: "line", d: toPath(offset(p, (i - (count - 1) / 2) * gap, closed), closed), tone: typeof tone === "function" ? tone(i) : tone, order: i });
  }
  return items;
}

const circle = (x: number, y: number, r: number) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`;

/** Concentric rings: the solder pad from the mark. */
function node(x: number, y: number, count: number, gap: number, tone: 0 | 1 = 0): Item[] {
  const items: Item[] = [{ kind: "fill", d: circle(x, y, (count + 0.3) * gap) }];
  for (let i = count; i > 0; i--) items.push({ kind: "line", d: circle(x, y, i * gap), tone, order: count - i });
  return items;
}

const T = Math.tan(Math.PI / 8);
const octagon = (x: number, y: number, r: number): Point[] => {
  const k = r * T;
  return [[x + r, y - k], [x + r, y + k], [x + k, y + r], [x - k, y + r], [x - r, y + k], [x - r, y - k], [x - k, y - r], [x + k, y - r]];
};
const frame = (x: number, y: number, w: number, h: number, c: number): Point[] =>
  [[x + c, y], [x + w - c, y], [x + w, y + c], [x + w, y + h - c], [x + w - c, y + h], [x + c, y + h], [x, y + h - c], [x, y + c]];
const diamond = (y: number, r: number): Point[] => [[400, y - r], [400 + r, y], [400, y + r], [400 - r, y]];

interface FlowOptions { width: number; height: number; loose: number; first: number[]; second: number[]; spread: number; tighten: number; pad: number }

/** Tangled lines that sort themselves, tighten into one bundle, and pass through a pad. */
function flow({ width, height, loose, first, second, spread, tighten, pad }: FlowOptions): Figure {
  const middle = height / 2, count = first.length, centre = (count - 1) / 2;
  const wide = (slot: number) => middle + (slot - centre) * spread, calm = (i: number) => middle + (i - centre) * loose, tight = (i: number) => middle + (i - centre) * 14;
  const items: Item[] = [];
  for (let i = 0; i < count; i++) {
    const points: Point[] = [[-60, wide(first[i])]];
    const shift = (x: number, y: number) => {
      const from = points[points.length - 1][1];
      if (Math.abs(y - from) < 0.5) return;
      points.push([x, from], [x + Math.abs(y - from), y]);
    };
    shift(-40 + ((i * 5) % count) * 12, wide(second[i]));
    shift(points[points.length - 1][0] + 40 + ((i * 7) % count) * 9, calm(i));
    shift(tighten - Math.abs(i - centre) * 12, tight(i));
    points.push([pad, tight(i)]);
    items.push({ kind: "line", d: toPath(points), tone: 0, order: i });
  }
  for (let i = 0; i < count; i++) items.push({ kind: "line", d: toPath([[pad, tight(i)], [width + 20, tight(i)]]), tone: 1, order: i + 6 });
  items.push(...node(pad, middle, 8, 14, 1));
  return { width, height, items };
}

function build(name: FigureName): Figure {
  const square = (items: Item[]): Figure => ({ width: 800, height: 800, items });
  switch (name) {
    case "mark": {
      const x = 580, y = 600, r = 400, k = r * T, gap = 17, t = 0.86;
      const end = (s: number): Point => [x + k + (r - k) * t, y + s * (r - (r - k) * t)];
      const c: Point[] = [end(-1), [x + k, y - r], [x - k, y - r], [x - r, y - k], [x - r, y + k], [x - k, y + r], [x + k, y + r], end(1)];
      return { width: 1200, height: 1200, items: [...bundle(c, 20, gap, { tone: (i) => (i < 8 ? 1 : 0) }), ...bundle([[x + 5 * gap + 4, y], [3200, y]], 5, gap), ...node(x, y, 5, gap)] };
    }
    case "frontend":
      return square([...bundle(frame(120, 165, 510, 400, 60), 8, 15, { closed: true }), ...bundle(frame(455, 315, 215, 340, 58), 7, 15, { closed: true, tone: 1, solid: true })]);
    case "backend": {
      const r = 115, k = r * T;
      return square(bundle([[1300, 170], [300 - k, 170], [300 - r, 285 - k], [300 - r, 285 + k], [300 - k, 400], [500 + k, 400], [500 + r, 515 - k], [500 + r, 515 + k], [500 + k, 630], [-500, 630]], 12, 14, { tone: (i) => (i > 7 ? 1 : 0) }));
    }
    case "full-stack":
      return square([520, 400, 280].flatMap((y, i) => bundle(diamond(y, 165), 9, 13, { closed: true, solid: true, tone: i === 2 ? 1 : 0 })));
    case "odoo": {
      // four apps, one core
      const corners: Point[] = [[170, 170], [630, 170], [630, 630], [170, 630]];
      return square([
        ...bundle([corners[0], corners[2]], 5, 14), ...bundle([corners[1], corners[3]], 5, 14),
        ...corners.flatMap(([x, y]) => node(x, y, 6, 14)),
        ...bundle(octagon(400, 400, 128), 7, 14, { closed: true, tone: 1, solid: true }),
      ]);
    }
    case "platform": {
      const a = bundle(octagon(285, 318, 195), 6, 17, { closed: true });
      const b = bundle(octagon(515, 482, 195), 6, 17, { closed: true, tone: 1 });
      // redraw the first link above the line through both centres, so the two really interlock
      return square([...a, ...b, { kind: "clip", points: "0,0 800,0 800,685 0,115", items: a }]);
    }
    case "security":
      return square([...bundle(octagon(400, 400, 262), 12, 15, { closed: true }), ...bundle([[400, 350], [400, 548]], 5, 15, { tone: 1 }), ...node(400, 350, 5, 15, 1)]);
    case "flow":
      return flow({ width: 1600, height: 330, loose: 21, first: [7, 2, 10, 4, 0, 9, 5, 11, 1, 6, 3, 8], second: [2, 0, 4, 1, 3, 6, 5, 8, 10, 7, 11, 9], spread: 27, tighten: 840, pad: 1290 });
    case "flow-small":
      return flow({ width: 900, height: 400, loose: 26, first: [5, 2, 7, 0, 6, 3, 4, 1], second: [1, 0, 3, 2, 5, 4, 7, 6], spread: 48, tighten: 500, pad: 715 });
    case "signal": {
      const path: Point[] = [[-3000, 470], [420, 470], [690, 200], [900, 200]];
      return { width: 1100, height: 600, items: [...bundle(path, 9, 17, { tone: (i) => (i < 3 ? 1 : 0) }), ...node(900, 200, 8, 17, 1)] };
    }
  }
}

const cache = new Map<FigureName, Figure>();
export function figure(name: FigureName): Figure {
  let f = cache.get(name);
  if (!f) cache.set(name, (f = build(name)));
  return f;
}
