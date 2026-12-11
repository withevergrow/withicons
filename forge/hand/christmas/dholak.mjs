// forge/hand/christmas/dholak.mjs — a dholak lying on its side, seen from the front-left: a long cranberry barrel with
// two clear cream heads (the near one as a full oval, the far one as a rim), one thin gold zig-zag rope laced between
// them, and a snow cap with a holly sprig along the top. Replaces a white X-laced mass that read as a basket or a spool.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'dholak'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const disc = (cx, cy, r) => `M${num(cx - r)} ${num(cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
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

// barrel: near head at x=4.6, far head at x=19.4, both 5.2 above/below y=14.6, bulging 1.3 more in the middle
const BODY = 'M4.6 9.4C9.4 7.7 14.6 7.7 19.4 9.4A2 5.2 0 0 1 19.4 19.8C14.6 21.5 9.4 21.5 4.6 19.8A2 5.2 0 0 1 4.6 9.4Z'
const FAR = 'M19.4 9.4A2 5.2 0 0 1 19.4 19.8A1.1 5.2 0 0 0 19.4 9.4Z'
const NEAR = 'M4.6 9.4a2 5.2 0 1 0 0 10.4a2 5.2 0 1 0 0-10.4z'
const LACE = 'M7.4 9.4L9.9 20.4L12.4 8.8L14.9 20.4L17.4 9.1'
// the top edge of the barrel (the cubic above, sampled as a parabola)
const top = x => 8.98 - 1.25 * (1 - ((x - 12) / 7.4) ** 2)

export default function render() {
  const line = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const cap = snow(7.6, 16.6, top, { up: 1.3, dn: 0.7, drips: [[9.6, 0.5, 0.45], [14.6, 0.45, 0.35]] })
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 3, y1: 6, x2: 14, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
      ['linearGradient', { id: id(1), x1: 0, y1: 5.8, x2: 0, y2: 9.6, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]],
    ]],
    ['path', { d: BODY, fill: C.c1, ...INK, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-shine' }],
    ['path', { d: LACE, ...line, stroke: C.ink, 'stroke-width': 1.45, class: 'wm-a' }],
    ['path', { d: LACE, ...line, stroke: C.c3, 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: FAR, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: NEAR, fill: C.c4, ...INK, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: 'M4.6 11.4a1.1 3.2 0 1 0 0 6.4a1.1 3.2 0 1 0 0-6.4z', fill: C.tint, 'fill-opacity': 0.75, stroke: C.ink, 'stroke-width': 0.35, class: 'wm-k' }],
    ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
    ['path', { d: poly(cap), fill: url(1), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: 'M12.8 6.7q-1.2-1-2.4-.1q1.1 1 2.4 .1zM12.8 6.7q1.2-1 2.4-.1q-1.1 1-2.4 .1z', fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: disc(12.3, 6.55, 0.5) + disc(13.3, 6.55, 0.5) + disc(12.8, 5.9, 0.5), fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
    ['path', { d: sparkle(4.2, 4.6, 1.4), fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
