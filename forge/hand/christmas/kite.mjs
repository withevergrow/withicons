// forge/hand/christmas/kite.mjs — a bright diamond kite in cranberry and gold quadrants with a cream cross spar, a dusting
// of snow on its nose and a curving gold tail with two cranberry bows (the tail sways). Replaces a dark-green kite with a faint
// outline that read as an arrow or a bow tie.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'kite'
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
// a little bow: two triangles meeting at (x,y), tipped by angle a
function bow(x, y, a, s = 1.25) {
  const c = Math.cos(a), si = Math.sin(a), R = (u, v) => [x + u * c - v * si, y + u * si + v * c]
  return poly([R(0, 0), R(-s, -0.75 * s), R(-s, 0.75 * s)]) + poly([R(0, 0), R(s, -0.75 * s), R(s, 0.75 * s)])
}

const T = [12, 1.4], R = [19.8, 8.8], B = [12, 17.2], L = [4.2, 8.8], M = [12, 8.8]
const TAIL = 'M12 17.2C10.7 18.7 13.5 19.5 12.6 20.9C12 21.8 12.6 22.4 13.8 22.8'

export default function render() {
  const line = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const RED = poly([T, M, L]) + poly([M, R, B])
  const GOLD = poly([T, R, M]) + poly([L, M, B])
  const KITE = poly([T, R, B, L])
  const SPAR = `M${P(T[0], T[1] + 0.9)}L${P(B[0], B[1] - 0.9)}M${P(L[0] + 0.9, L[1])}L${P(R[0] - 0.9, R[1])}`
  const cap = snow(9.3, 14.7, x => T[1] + Math.abs(x - 12) * 0.92 + 0.3, { up: 1.3, dn: 1, drips: [[11, 0.45, 0.45]] })
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 4, y1: 2, x2: 15, y2: 17.5, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
      ['linearGradient', { id: id(1), x1: 0, y1: 1, x2: 0, y2: 4.8, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]],
    ]],
    // tail with bows
    ['path', { d: TAIL, ...line, stroke: C.ink, 'stroke-width': 1.9, class: 'wm-s' }],
    ['path', { d: TAIL, ...line, stroke: C.c3, 'stroke-width': 0.9, class: 'wm-s' }],
    ['path', { d: bow(11.95, 18.75, -0.35, 1.45) + bow(12.4, 21.5, 0.1, 1.3), fill: C.c1, ...INK, 'stroke-width': 0.45, class: 'wm-s' }],
    // the kite: four quadrants, spars, outline
    ['path', { d: RED, fill: C.c1, class: 'wm-k' }],
    ['path', { d: GOLD, fill: C.c3, class: 'wm-k' }],
    ['path', { d: KITE, fill: url(0), class: 'wm-shine' }],
    ['path', { d: SPAR, ...line, stroke: C.ink, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: SPAR, ...line, stroke: C.c4, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: KITE, fill: 'none', ...INK, 'stroke-width': 0.75, class: 'wm-k' }],
    ['path', { d: `M${P(6.6, 8.1)}L${P(10.8, 3.6)}`, ...line, stroke: C.shine, 'stroke-opacity': 0.55, 'stroke-width': 0.5, class: 'wm-shine' }],
    ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.34])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
    ['path', { d: poly(cap), fill: url(1), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: sparkle(5.4, 19, 1.45), fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
