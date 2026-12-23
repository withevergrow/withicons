// forge/hand/soft3d/library.mjs — three hardbacks standing on a wooden shelf plank with a fourth leaning against them,
// each with a rounded spine, gold bands or a cream label, in the soft3d studio light (thickness to the lower right, contact
// shadow, one shine). Replaces the generated drawing, whose merged extrusion read as lumpy blue blobs, not books.
// Roles (library palettes): spines c1 / c2 / c3, leaning book accent, shelf c4, labels and page edges tint.
// Motion: shelf and standing books wm-k, the leaning book wm-a (sways on its foot at 17 20.3), shadow wm-shadow, shine wm-shine.
const N = 'library'
const f = n => { const v = Math.round(n * 100) / 100; return String(Object.is(v, -0) ? 0 : v) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a === 1 ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const LINE = (d, c, w, o, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a shape is a list of [cmd, ...numbers] (M L Q Z); D writes it moved by dx, dy
const D = (sh, dx = 0, dy = 0) => sh.map(([c, ...n]) => c === 'Z' ? 'Z' : c + n.map((x, i) => f(x + (i % 2 ? dy : dx))).join(' ')).join('')
// a polygon with rounded corners (one radius or one per corner)
function rpoly(pts, r) {
  const n = pts.length, out = []
  pts.forEach((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1])
    const ta = Math.min(ri, la / 2) / la, tb = Math.min(ri, lb / 2) / lb
    out.push([i ? 'L' : 'M', p[0] + (a[0] - p[0]) * ta, p[1] + (a[1] - p[1]) * ta], ['Q', p[0], p[1], p[0] + (b[0] - p[0]) * tb, p[1] + (b[1] - p[1]) * tb])
  })
  return [...out, ['Z']]
}
// the extruded wall: copies of the face stepping to the lower right, merged in one path
const sweep = (sh, vx, vy, n = 3) => Array.from({ length: n }, (_, i) => D(sh, vx * (i + 1) / n, vy * (i + 1) / n)).join('')
const WX = 0.42, WY = 0.6

// a book as a frame: origin o (bottom-left corner), up u and right r unit vectors; pt(x, y) = x across, y up the spine
const frame = (o, deg) => {
  const t = deg * Math.PI / 180, u = [-Math.sin(t), -Math.cos(t)], r = [Math.cos(t), -Math.sin(t)]
  return (x, y) => [o[0] + r[0] * x + u[0] * y, o[1] + r[1] * x + u[1] * y]
}
const quad = (pt, x0, y0, x1, y1, rad) => rpoly([pt(x0, y1), pt(x1, y1), pt(x1, y0), pt(x0, y0)], rad)
const seg = (pt, a, b) => `M${pt(...a).map(f).join(' ')}L${pt(...b).map(f).join(' ')}`

// gradients: 0 soft dome face light, 1 rounded spine (lit left, shaded right), 2 the same for the leaning book, 3 plank face
const GRADS = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.3, cy: 0.2, r: 0.95 }, [stop(0, SN, 0.42), stop(0.4, SN, 0.04), stop(0.72, SH, 0), stop(1, SH, 0.22)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.4), stop(0.3, SN, 0.08), stop(0.55, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0.35, x2: 1, y2: 0.1 }, [stop(0, SN, 0.4), stop(0.3, SN, 0.08), stop(0.55, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.3), stop(0.45, SN, 0), stop(1, SH, 0.22)]],
]]

const C1 = v('c1', '#3D7EE0'), C2 = v('c2', '#4FB463'), C3 = v('c3', '#E5483F'), AC = v('accent', '#F5A524')
const WOOD = v('c4', '#CC8A4E'), TINT = v('tint', '#F3E7D3')
const FOOT = 20.3 // shelf top: the books stand here

// one hardback spine: wall, face, light, rounded-spine shading, rim lights, then its bands / label
function book(out, pt, w, h, col, g, deco, cls) {
  const S = quad(pt, 0, 0, w, h, [0.9, 0.9, 0.55, 0.55])
  const wall = sweep(S, WX, WY)
  out.push(P(wall, { fill: col }, cls), P(wall, { fill: SH, 'fill-opacity': 0.34 }, cls))
  const d = D(S)
  out.push(P(d, { fill: col }, cls), P(d, { fill: url(g) }, cls))
  // cream page block peeking above the boards on the top end (a sliver of the top face, seen from above-left)
  if (deco.pages) {
    const T = quad(pt, 0.5, h - 0.5, w - 0.5, h - 0.05, [0.35, 0.35, 0.1, 0.1])
    out.push(P(D(T), { fill: TINT }, cls))
    out.push(LINE(seg(pt, [0.6, h - 0.55], [w - 0.6, h - 0.55]), SH, 0.3, 0.3, cls))
  }
  // bands: thin raised rings across the spine (tint), with a shaded lower edge
  for (const y of deco.bands || []) {
    const B = quad(pt, 0.05, y, w - 0.05, y + 0.7, 0.15)
    out.push(P(D(B, 0.06, 0.14), { fill: SH, 'fill-opacity': 0.22 }, cls), P(D(B), { fill: TINT }, cls), P(D(B), { fill: url(g) }, cls))
  }
  // a label plate on the spine
  if (deco.label) {
    const [y0, y1] = deco.label
    const L = quad(pt, 0.75, y0, w - 0.75, y1, 0.35)
    out.push(P(D(L, 0.08, 0.16), { fill: SH, 'fill-opacity': 0.24 }, cls), P(D(L), { fill: TINT }, cls), P(D(L), { fill: url(0) }, cls))
    out.push(LINE(seg(pt, [1.25, (y0 + y1) / 2], [w - 1.25, (y0 + y1) / 2]), SH, 0.35, 0.35, cls))
  }
  // rim: lit down the left edge and over the top, shaded down the right edge
  out.push(LINE(seg(pt, [0.3, 0.7], [0.3, h - 0.95]), SN, 0.5, 0.5, cls === 'wm-a' ? 'wm-a' : 'wm-shine'))
  out.push(LINE(seg(pt, [w - 0.28, 0.55], [w - 0.28, h - 0.9]), SH, 0.45, 0.28, cls))
}

export default function render() {
  const out = [GRADS]
  // contact shadow under the shelf
  for (const [k, o] of [[1, 0.06], [0.8, 0.08], [0.58, 0.11]]) out.push(P(ell(12.2, 22.45, 10 * k, 1.05 * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
  // the shelf plank: a top surface strip and a front face, thickness to the lower right
  const PL = rpoly([[2, FOOT - 0.55], [21.6, FOOT - 0.55], [21.6, 21.7], [2, 21.7]], 0.6)
  const pw = sweep(PL, 0.3, 0.5)
  out.push(P(pw, { fill: WOOD }, 'wm-k'), P(pw, { fill: SH, 'fill-opacity': 0.38 }, 'wm-k'))
  out.push(P(D(PL), { fill: WOOD }, 'wm-k'), P(D(PL), { fill: SH, 'fill-opacity': 0.2 }, 'wm-k'), P(D(PL), { fill: url(3) }, 'wm-k'))
  out.push(P(D(rpoly([[2.3, FOOT - 0.45], [21.3, FOOT - 0.45], [21.3, FOOT + 0.45], [2.3, FOOT + 0.45]], 0.4)), { fill: SN, 'fill-opacity': 0.18 }, 'wm-k'))
  out.push(LINE(`M2.7 ${f(FOOT + 0.62)}L20.9 ${f(FOOT + 0.62)}`, SH, 0.35, 0.22, 'wm-k'))
  // the standing books, left to right (each covers its neighbour's wall)
  book(out, frame([2.6, FOOT], 0), 4.2, 14.2, C1, 1, { bands: [1.6, 11.6], pages: true }, 'wm-k')
  book(out, frame([7.05, FOOT], 0), 3.5, 16.3, C2, 1, { label: [8.2, 12.6], bands: [1.6] }, 'wm-k')
  book(out, frame([10.8, FOOT], 0), 3.85, 12.6, C3, 1, { bands: [1.6, 2.8, 9.9], pages: true }, 'wm-k')
  // the leaning book: rests on its lower-left corner at the sway origin, its top against the red book
  book(out, frame([17, FOOT], 14), 3.5, 9.6, AC, 2, { label: [4.6, 7.8], bands: [1.5] }, 'wm-a')
  // one specular streak on the tallest spine
  out.push(LINE('M4.1 10.4L4.1 15', SN, 0.8, 0.65, 'wm-shine'))
  return out
}
