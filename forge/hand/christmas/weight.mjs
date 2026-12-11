// forge/hand/christmas/weight.mjs — a bathroom scale: a cranberry trapezoid platform with a cream half-moon dial (tick
// marks, a bold cranberry needle on a gold hub), two cream foot pads below it, and a snow cap along the top edge with a
// holly sprig. Replaces a rounded red box that read as a safe or a toaster.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'weight'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const disc = (cx, cy, r) => `M${num(cx - r)} ${num(cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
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

// a trapezoid platform: top 6..18 at y=4.6, bottom 3..21 at y=21, softly rounded
const BODY = 'M7.6 4.6H16.4Q17.9 4.6 18.2 6L21 19.2Q21.3 21 19.5 21H4.5Q2.7 21 3 19.2L5.8 6Q6.1 4.6 7.6 4.6Z'
const DC = [12, 12.2], DR = 4.6
const DIAL = `M${P(DC[0] - DR, DC[1])}A${DR} ${DR} 0 0 1 ${P(DC[0] + DR, DC[1])}Z`
const PADS = 'M5.9 15.6Q6 14.4 7.2 14.4H9.6Q10.6 14.4 10.6 15.4V17.8Q10.6 18.8 9.6 18.8H6.4Q5.3 18.8 5.4 17.8ZM13.4 15.4Q13.4 14.4 14.4 14.4H16.8Q18 14.4 18.1 15.6L18.6 17.8Q18.7 18.8 17.6 18.8H14.4Q13.4 18.8 13.4 17.8Z'

export default function render() {
  const line = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const ticks = [-150, -120, -90, -60, -30].map(a => { const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return `M${P(DC[0] + c * (DR - 0.6), DC[1] + s * (DR - 0.6))}L${P(DC[0] + c * (DR - 1.4), DC[1] + s * (DR - 1.4))}` }).join('')
  const na = -55 * Math.PI / 180, tip = [DC[0] + Math.cos(na) * (DR - 0.9), DC[1] + Math.sin(na) * (DR - 0.9)]
  const NEEDLE = `M${P(DC[0], DC[1])}L${P(...tip)}`
  const cap = snow(7, 17, () => 4.6, { up: 1.3, dn: 0.7, drips: [[9.2, 0.5, 0.45], [15.2, 0.45, 0.35]] })
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 3, y1: 3, x2: 13, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
      ['linearGradient', { id: id(1), x1: 0, y1: 2.8, x2: 0, y2: 6, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]],
    ]],
    ['path', { d: BODY, fill: C.c1, ...INK, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-shine' }],
    ['path', { d: DIAL, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: ticks, ...line, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: NEEDLE, ...line, stroke: C.ink, 'stroke-width': 1.7, class: 'wm-a' }],
    ['path', { d: NEEDLE, ...line, stroke: C.c1, 'stroke-width': 0.8, class: 'wm-a' }],
    ['path', { d: disc(DC[0], DC[1] - 0.05, 1), fill: C.c3, ...INK, 'stroke-width': 0.45, class: 'wm-a' }],
    ['path', { d: PADS, fill: C.c4, ...INK, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: PADS, fill: C.tint, 'fill-opacity': 0.45, class: 'wm-k' }],
    ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
    ['path', { d: poly(cap), fill: url(1), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: 'M17.4 4.4q-1.2-1-2.4-.1q1.1 1 2.4 .1zM17.4 4.4q1.2-1 2.4-.1q-1.1 1-2.4 .1z', fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: disc(16.9, 4.25, 0.5) + disc(17.9, 4.25, 0.5) + disc(17.4, 3.6, 0.5), fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
  ]
}
