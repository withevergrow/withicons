// forge/hand/christmas/drill.mjs — a cordless pistol-grip drill facing right: a cranberry motor body with vents, a pine
// grip with a gold trigger, a cranberry battery pack, a gold chuck and a cream twist bit (the bit pushes forward), and a
// snow cap along the top of the body. Replaces a green block where chuck, bit and handle merged into one mass.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'drill'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const sparkle = (x, y, r) => { const q = r * 0.22; return `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z` }
function snow(xa, xb, top, { up = 1.2, dn = 0.8, drips = [] } = {}) {
  const n = 28, U = [], L = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = xa + (xb - xa) * t, e = Math.pow(Math.sin(Math.PI * t), 0.45)
    let d = dn * e * (1 + 0.14 * Math.sin(x * 2.3))
    for (const [cx, w, l] of drips) { const u = (x - cx) / w; if (Math.abs(u) < 1) d = Math.max(d, (dn + l * Math.sqrt(1 - u * u)) * e) }
    U.push([x, top(x) - up * e * (1 + 0.08 * Math.sin(x * 1.5))]); L.push([x, top(x) + Math.min(d, 2)])
  }
  return [...U, ...L.reverse().slice(1, -1)]
}

const BODY = 'M4.4 5.6H13.4Q15 5.6 15 7.2V11.4Q15 13 13.4 13H4.4Q2.6 13 2.6 11.2V7.4Q2.6 5.6 4.4 5.6Z'
const GRIP = 'M6 12.6H10.8L10 18.6H5.4Z'
const TRIG = 'M10.7 13.6Q12.5 13.8 12.3 15.8L10.4 15.4Z'
const BATT = 'M4 18.2H11.4Q12.6 18.2 12.6 19.4V20.6Q12.6 21.8 11.4 21.8H4Q2.8 21.8 2.8 20.6V19.4Q2.8 18.2 4 18.2Z'
const CHUCK = 'M15 7.1L18.4 7.8Q18.9 7.9 18.9 8.4V10.2Q18.9 10.7 18.4 10.8L15 11.5Z'
const BIT = 'M18.9 8.55H21.4L22.6 9.3L21.4 10.05H18.9Z'

export default function render() {
  const line = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const cap = snow(3.4, 14.2, () => 5.6, { up: 1.3, dn: 0.7, drips: [[6, 0.5, 0.5], [11.6, 0.45, 0.4]] })
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 3, y1: 4, x2: 13, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
      ['linearGradient', { id: id(1), x1: 0, y1: 3.6, x2: 0, y2: 6.8, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]],
    ]],
    ['path', { d: BIT, fill: C.c4, ...INK, class: 'wm-a' }],
    ['path', { d: 'M20 8.7L19.5 9.9M21 8.7L20.5 9.9', ...line, stroke: C.ink, 'stroke-width': 0.35, class: 'wm-a' }],
    ['path', { d: CHUCK, fill: C.c3, ...INK, class: 'wm-a' }],
    ['path', { d: 'M16.3 7.6V11M17.5 7.85V10.75', ...line, stroke: C.ink, 'stroke-width': 0.4, 'stroke-opacity': 0.7, class: 'wm-a' }],
    ['path', { d: TRIG, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: GRIP, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: BATT, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: BODY, fill: C.c1, ...INK, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: BODY + GRIP + BATT + CHUCK, fill: url(0), class: 'wm-shine' }],
    // motor vents and a band on the battery
    ['path', { d: 'M4.6 8.4V10.8M6 8.4V10.8M7.4 8.4V10.8', ...line, stroke: C.ink, 'stroke-width': 0.6, 'stroke-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: 'M9.6 9.6H13.2', ...line, stroke: C.c3, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: 'M4.4 20H11', ...line, stroke: C.c3, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
    ['path', { d: poly(cap), fill: url(1), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: sparkle(19.4, 4.2, 1.4), fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
