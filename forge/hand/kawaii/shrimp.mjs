// forge/hand/kawaii/shrimp.mjs: a plump coral shrimp curled in a bold C (thick round head top-right tapering to the
// tail), filled all through with four segment bands, a three-lobe fan tail, an eye with a smile and two antennae.
import { parsePath, setD, tangents, ribbon, circle } from '../../kernel/geom.mjs'
import { unionSets, normalize } from '../../kernel/bool.mjs'
const BODY = 'var(--with-kawaii-fill-2, #FF9A66)'
const TAIL = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

// centreline: head (top right) round the back (left) to the tail (bottom right)
const CL = 'M15.2 6.6A6.3 6.3 0 1 0 14.6 18.8'
const FAN = 'M14 18.4L19.6 15.6Q21.8 18.4 20.4 20.8Q18.8 22.8 15.4 22.6Q13.4 21.2 14 18.4Z'

export default function render() {
  const P = parsePath(CL)[0].pts
  const n = P.length - 1
  const w = (t, i) => 6.6 - 3.6 * (i / n)
  const rb = ribbon(P, w)
  const body = unionSets([normalize(rb.outer), normalize(circle(P[0][0], P[0][1], 3.3, 0.15))])
  const D = setD(body, 0.03)
  const T = tangents(P)
  let bands = ''
  for (const u of [0.3, 0.46, 0.62, 0.78]) {
    const i = Math.round(u * n), p = P[i], t = T[i], m = [-t[1], t[0]], h = w(t, i) / 2 - 0.1
    bands += `M${r2(p[0] + m[0] * h)} ${r2(p[1] + m[1] * h)}L${r2(p[0] - m[0] * h)} ${r2(p[1] - m[1] * h)}`
  }
  return [
    ['path', { d: D, fill: BODY, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: FAN, fill: TAIL, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: ell(17.6, 8.7, 0.75, 0.45), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: 'M6.6 10.4Q7.3 7.8 9.4 6.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: FAN + 'M15.4 19.8L19.6 18.4', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: D, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: bands, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: 'M17.2 3.8Q19.2 1.6 22 2.2M18.2 4.9Q20.6 4.2 22.2 5.8', 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: disc(16.1, 6.4, 0.78), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M15.6 8.3Q16.3 8.9 17 8.3', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(15.84, 6.14, 0.27), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
