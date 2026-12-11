// forge/hand/utsav/plumbob.mjs — a floating faceted crystal in the utsav voice: a tall slim double pyramid seen slightly
// turned, a lime-lit left facet and a deep green right facet split by the centre ridge, a girdle where the taller upper
// pyramid meets the lower, the style's plum outline with a fine gold inner line, a cream highlight edge, bindus along the
// girdle and one small marigold beside it. Vivid green by default; every tone is a role variable, so palettes recolour it.
import { C, discD, num } from '../../styles/_utsav-core.mjs'

// green fallbacks (the roles match the plumbob palettes: c2 light, c1 mid, c3 deep)
const HI = 'var(--with-utsav-c2, #B5EE4F)', MID = 'var(--with-utsav-c1, #27A845)', DEEP = 'var(--with-utsav-c3, #137A35)'
const T = [12, 1.75], B = [12, 22.25], L = [5.75, 14], R = [18.25, 13.55], F = [10.9, 14.8]
const P = ([x, y]) => `${num(x)} ${num(y)}`
const poly = pts => 'M' + pts.map(P).join('L') + 'Z'
const line = pts => 'M' + pts.map(P).join('L')
// a convex ring moved inward by d (each edge offset, neighbours intersected)
function inset(pts, d) {
  const n = pts.length, sgn = pts.reduce((a, p, i) => { const q = pts[(i + 1) % n]; return a + p[0] * q[1] - q[0] * p[1] }, 0) > 0 ? 1 : -1
  const edges = pts.map((p, i) => {
    const q = pts[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy)
    const nx = -dy / l * sgn, ny = dx / l * sgn
    return [[p[0] + nx * d, p[1] + ny * d], [dx, dy]]
  })
  return edges.map((e, i) => {
    const [a, u] = edges[(i + n - 1) % n], [b, v] = e
    const t = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0])
    return [a[0] + u[0] * t, a[1] + u[1] * t]
  })
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
function marigold(x, y, r) {
  let d = ''
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; d += discD(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.38) }
  return [
    ['path', { d, fill: C.accent, stroke: C.ink, 'stroke-width': 0.3, class: 'wm-deco' }],
    ['path', { d: discD(x, y, r * 0.36), fill: C.c3, class: 'wm-deco' }],
  ]
}

export default function render(icon) {
  const name = (icon && icon.name) || 'plumbob'
  const id = n => `wg-utsav-${name}-${n}`, url = n => `url(#${id(n)})`
  const ring = [T, R, B, L]
  const gold = inset(ring, 0.82)
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  let bindu = ''
  for (const t of [0.3, 0.62]) bindu += discD(L[0] + (F[0] - L[0]) * t, L[1] + (F[1] - L[1]) * t + 1.05, 0.27)
  for (const t of [0.3, 0.62]) bindu += discD(F[0] + (R[0] - F[0]) * t, F[1] + (R[1] - F[1]) * t + 1.05, 0.27)
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 8, y1: 3, x2: 11.5, y2: 14.5, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine), st(0.25, HI), st(0.8, HI), st(1, MID)]],
      ['linearGradient', { id: id(1), x1: 12, y1: 2, x2: 16, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, MID), st(1, DEEP)]],
    ]],
    ['path', { d: poly([T, F, R]), fill: url(1), class: 'wm-k' }],
    ['path', { d: poly([F, B, R]), fill: DEEP, class: 'wm-k' }],
    ['path', { d: poly([L, B, F]), fill: MID, class: 'wm-k' }],
    ['path', { d: poly([T, L, F]), fill: url(0), class: 'wm-k' }],
    // facet seams: the centre ridge and the girdle
    ['path', { d: line([T, F, B]) + line([L, F, R]), fill: 'none', ...ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: poly(ring), fill: 'none', ...ink, class: 'wm-k' }],
    // the style's fine gold inner line, the cream highlight edge and the bindus under the girdle
    ['path', { d: poly(gold), fill: 'none', stroke: C.edge, 'stroke-width': 0.36, 'stroke-linejoin': 'round', class: 'wm-shine' }],
    ['path', { d: line([[11.55, 4.2], [8.2, 11.6]]), fill: 'none', stroke: C.shine, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: bindu, fill: C.shine, class: 'wm-shine' }],
    ...marigold(18.9, 5.1, 1.55),
  ]
}
