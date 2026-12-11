// forge/hand/christmas/banana.mjs — a ripe golden banana curving from a pine stem at the upper left down and up to a dark
// tip at the right, with a shaded ridge along its back and a little drift of snow resting in the cradle of the curve.
// Replaces a red crescent that read as a chili or a horn.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'banana'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const line = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L')
const sparkle = (x, y, r) => { const q = r * 0.22; return `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z` }

// centre line: a cubic from the stem end (5.6,5.2) round the bottom to the tip (20.6,9.6)
const S = [5.2, 5.2], C1 = [3.6, 16], C2 = [13.4, 22.4], T = [21, 9.6]
const bez = t => { const u = 1 - t; return [0, 1].map(k => u * u * u * S[k] + 3 * u * u * t * C1[k] + 3 * u * t * t * C2[k] + t * t * t * T[k]) }
const der = t => { const u = 1 - t; return [0, 1].map(k => 3 * u * u * (C1[k] - S[k]) + 6 * u * t * (C2[k] - C1[k]) + 3 * t * t * (T[k] - C2[k])) }
// half width: blunt at the stem end, full in the middle, tapering to the tip
const hw = t => 0.55 + 2.25 * Math.pow(Math.sin(Math.PI * (0.07 + 0.88 * t)), 0.6) - 0.3 * t
// n points toward the inside of the curve (up and right)
const at = (t, off) => { const p = bez(t), d = der(t), L = Math.hypot(d[0], d[1]); return [p[0] + d[1] / L * off, p[1] - d[0] / L * off] }

export default function render() {
  const n = 48, inner = [], outer = []
  for (let i = 0; i <= n; i++) { const t = i / n; inner.push(at(t, -hw(t))); outer.push(at(t, hw(t))) }
  const BODY = poly([...inner, ...outer.reverse()])
  // the dark tip and the stem
  const tipIn = [], tipOut = []
  for (let i = 0; i <= 5; i++) { const t = 0.95 + i / 100; tipIn.push(at(t, -hw(t) - 0.05)); tipOut.push(at(t, hw(t) + 0.05)) }
  const e = bez(1), TIP = poly([...tipIn, ...tipOut.reverse()]) + `M${P(e[0] - 0.62, e[1])}a.62 .62 0 1 0 1.24 0a.62 .62 0 1 0 -1.24 0z`
  const STEM = 'M3.9 5.8L3.5 2.6Q3.5 1.8 4.3 1.8L5.4 1.9Q6.1 2 6.1 2.7L6.5 5.8Z'
  // ridge along the back (outer side), shine along the belly
  const ridge = [], shine = []
  for (let i = 0; i <= 20; i++) { const t = 0.08 + i / 20 * 0.8; ridge.push(at(t, -hw(t) * 0.3)); }
  for (let i = 0; i <= 12; i++) { const t = 0.14 + i / 12 * 0.3; shine.push(at(t, hw(t) * 0.55)) }
  // snow drift in the cradle of the curve (on the inner edge), thick in the middle
  const su = [], sd = []
  for (let i = 0; i <= 24; i++) {
    const t = 0.32 + i / 24 * 0.44, e = Math.pow(Math.sin(Math.PI * i / 24), 0.5)
    su.push(at(t, hw(t) + 2.1 * e * (1 + 0.08 * Math.sin(i * 1.3))))
    sd.push(at(t, hw(t) - 0.85 * e * (1 + 0.15 * Math.sin(i * 0.9))))
  }
  const SNOW = poly([...su, ...sd.reverse()])
  const SNOWSH = poly([...su.map(([x, y]) => [x + 0.2, y + 0.32]), ...sd.map(([x, y]) => [x + 0.2, y + 0.32])])
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 4, y1: 4, x2: 13, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
      ['linearGradient', { id: id(1), x1: 0, y1: 11, x2: 0, y2: 17.5, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]],
    ]],
    ['path', { d: STEM, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: BODY, fill: C.c3, ...INK, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: TIP, fill: C.ink, class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-shine' }],
    ['path', { d: line(ridge), fill: 'none', stroke: C.shadow, 'stroke-opacity': 0.45, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: line(shine), fill: 'none', stroke: C.shine, 'stroke-opacity': 0.7, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: SNOWSH, fill: C.shadow, 'fill-opacity': 0.28, class: 'wm-deco' }],
    ['path', { d: SNOW, fill: url(1), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: sparkle(18.6, 4, 1.4), fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
