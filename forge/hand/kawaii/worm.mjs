// forge/hand/kawaii/worm.mjs: a chunky pink S-shaped earthworm (tube built from one centreline) rising to a big round
// head with the kawaii face and blush, three soft segment rings and a shine; a solid pastel fill over the whole body.
import { parsePath, circle, setD, tangents } from '../../kernel/geom.mjs'
import { roundStrokeSet, unionSets, normalize } from '../../kernel/bool.mjs'
const BODY = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const CL = 'M3.6 15.6C3.4 20.2 9.4 20.6 10.6 16.6C11.8 12.6 12.8 10.6 16.4 9.8'
const HX = 17.6, HY = 8.4, HR = 4.2, W = 5.4

export default function render() {
  const P = parsePath(CL)[0].pts
  const body = unionSets([roundStrokeSet(P, W), normalize(circle(HX, HY, HR, 0.15))])
  const D = setD(body, 0.03)
  const T = tangents(P)
  let rings = ''
  for (const u of [0.3, 0.5, 0.68]) {
    const i = Math.round(u * (P.length - 1)), p = P[i], t = T[i], n = [-t[1], t[0]], h = W / 2 - 0.15
    const a = [p[0] + n[0] * h, p[1] + n[1] * h], b = [p[0] - n[0] * h, p[1] - n[1] * h], c = [p[0] - t[0] * 0.9, p[1] - t[1] * 0.9]
    rings += `M${r2(a[0])} ${r2(a[1])}Q${r2(c[0])} ${r2(c[1])} ${r2(b[0])} ${r2(b[1])}`
  }
  return [
    ['path', { d: D, fill: BODY, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: ell(15.4, 10.2, 0.85, 0.5) + ell(20.2, 10.2, 0.75, 0.5), fill: BLUSH, 'fill-opacity': 0.65, stroke: 'none' }],
    ['path', { d: 'M15.1 6.2Q16 5.1 17.4 5', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: D, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: rings, 'stroke-width': 0.95, class: 'wm-k' }],
    ['path', { d: disc(16.3, 8.6, 0.68) + disc(19.1, 8.6, 0.68), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M17.15 9.9Q17.7 10.5 18.25 9.9', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(16.08, 8.36, 0.24) + disc(18.88, 8.36, 0.24), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
