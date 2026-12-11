// forge/hand/soft3d/ham.mjs — a roast ham leg: a plump pink joint scored in a diamond pattern, a cream fat band
// round its narrow end and a white bone with two knuckles sticking out to the upper right. Replaces the purple lump
// that read as a bag. Roles (ham palettes): meat c1, fat c2, scoring c3, bone c4. Motion: the joint wm-k (rocks from the
// bone end), the bone wm-a (wiggles from the fat band).
const N = 'ham'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a smooth closed curve through points (Catmull-Rom as cubics)
const smooth = pts => { const n = pts.length, g = i => pts[(i + n) % n]
  return `M${q(...pts[0])}` + pts.map((p, i) => { const a = g(i - 1), b = g(i + 1), c = g(i + 2)
    return `C${q(p[0] + (b[0] - a[0]) / 6, p[1] + (b[1] - a[1]) / 6)} ${q(b[0] - (c[0] - p[0]) / 6, b[1] - (c[1] - p[1]) / 6)} ${q(...b)}` }).join('') + 'Z' }
const C1 = v('c1', '#E8828A'), C2 = v('c2', '#FCEBD9'), C3 = v('c3', '#B5523B'), C4 = v('c4', '#F3E9DC')
const BODY = 'M14.6 6.6C16.4 7.6 17.4 8.8 17.6 10.4C17.9 13.4 16.6 17.4 13.4 19.6C10.6 21.4 6.4 21.4 4.2 19.2C2 17 2.2 12.8 4.4 10.2C6.8 7.4 11.4 4.8 14.6 6.6Z'
export default function render() {
  const out = [['defs', {}, [...GR(0),
    ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 0.3, y2: 1 }, [stop(0, SN, 0.5), stop(0.5, SN, 0), stop(1, SH, 0.22)]],
  ]], ...ground(10.6, 21.2, 8.4)]
  // the bone: shaft and two knuckles, behind the fat band
  const BONE = 'M14.2 9.2L18.2 5.2' 
  out.push(S(mv(BONE, 0.3, 0.4), SH, 2.3, { 'stroke-opacity': 0.3 }, 'wm-a'), S(BONE, C4, 2.3, {}, 'wm-a'))
  const KN = ell(18.2, 3.9, 1.45) + ell(19.6, 5.4, 1.45)
  out.push(P(wall(KN, 0.3, 0.4), { fill: C4 }, 'wm-a'), P(wall(KN, 0.3, 0.4), { fill: SH, 'fill-opacity': 0.3 }, 'wm-a'))
  out.push(P(KN, { fill: C4 }, 'wm-a'), P(KN, { fill: u(0) }, 'wm-a'))
  out.push(P(KN, { fill: 'none', stroke: SH, 'stroke-width': 0.4, 'stroke-opacity': 0.25 }, 'wm-a'))
  out.push(S('M17.1 3.4C17.4 2.9 17.9 2.7 18.4 2.7', SN, 0.5, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  // the joint
  out.push(...solid(BODY, C1, 'wm-k', 0, 0.45, 0.55, 0.3))
  // diamond scoring
  out.push(S('M5.2 12.4L10.8 18.6M7.4 9.6L14.2 17.2M10.4 7.6L16.6 14.4M4.4 16.4L12.2 8M6.2 19.6L15.2 9.6M10.4 20.2L17.2 12.6', C3, 0.45, { 'stroke-opacity': 0.45 }, 'wm-k'))
  // cloves where the score lines cross
  const A = [[5.2, 12.4, 10.8, 18.6], [7.4, 9.6, 14.2, 17.2], [10.4, 7.6, 16.6, 14.4]], B = [[4.4, 16.4, 12.2, 8], [6.2, 19.6, 15.2, 9.6], [10.4, 20.2, 17.2, 12.6]]
  const X = []
  for (const [a, b, c, d] of A) for (const [e, g, h, k] of B) {
    const den = (c - a) * (k - g) - (d - b) * (h - e), t = ((e - a) * (k - g) - (g - b) * (h - e)) / den
    if (t > 0.05 && t < 0.95) X.push(ell(a + t * (c - a), b + t * (d - b), 0.36))
  }
  out.push(P(X.join(''), { fill: C3 }, 'wm-k'))
  // fat band round the narrow end
  const FAT = 'M13.2 6.4C14.8 6.1 16.2 6.9 17.2 8.1C18 9.1 18.2 10.2 17.9 11.1C16.9 10.5 15.8 10.6 14.8 9.8C13.8 9 13.4 7.8 13.2 6.4Z'
  out.push(P(FAT, { fill: C2 }, 'wm-k'), P(FAT, { fill: u(2) }, 'wm-k'), P(FAT, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': 0.2 }, 'wm-k'))
  // studio highlight
  out.push(S('M4.6 12.2C5.2 10.4 7 8.6 9.2 7.6', SN, 0.9, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  out.push(P(ell(5.2, 14.6, 0.4), { fill: SN, 'fill-opacity': 0.6 }, 'wm-shine'))
  return out
}
