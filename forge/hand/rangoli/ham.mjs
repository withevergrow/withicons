// forge/hand/rangoli/ham.mjs — a ham leg: a glowing teardrop leg with a cream fat cap and marbling, a violet shank collar, and a cream bone with a knuckle end at the top right (the generated drawing read as a pumpkin). Motion: bone wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'ham'
import { col } from '../../styles/_rangoli-core.mjs'

const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// the same path dropped by dy (absolute M L C Q H V Z only): the thin depth lip under a shape
const sh = (d, dy = 0.6) => d.replace(/([MLCQHVZ])([^MLCQHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((v, i) => (c === 'V' || (c !== 'H' && i % 2)) ? r2(v + dy) : v).join(' ')
})
const ln = (d, stroke, w, cls, more = {}) => ['path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...more }]
const glow = (cx, cy, r) => ['radialGradient', { id: id(0), cx, cy, r, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]]
const second = ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]]
const LIP = { fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }
const SHINE = { 'stroke-opacity': 0.7 }

// rotated ellipse as four cubic arcs: centre, radius along / across the axis, axis direction (unit u)
const K = 0.5523
const ell = (cx, cy, a, b, u, dy = 0) => {
  const n = [-u[1], u[0]], P = (s, t) => `${r2(cx + u[0] * s + n[0] * t)} ${r2(cy + dy + u[1] * s + n[1] * t)}`
  return `M${P(a, 0)}C${P(a, b * K)} ${P(a * K, b)} ${P(0, b)}C${P(-a * K, b)} ${P(-a, b * K)} ${P(-a, 0)}` +
    `C${P(-a, -b * K)} ${P(-a * K, -b)} ${P(0, -b)}C${P(a * K, -b)} ${P(a, -b * K)} ${P(a, 0)}Z`
}
const U = [Math.SQRT1_2, -Math.SQRT1_2]      // the leg's axis, from the broad end up to the shank
const at = d => [r2(10.2 + U[0] * d), r2(13.8 + U[1] * d)]
const bone = 'M14.6 9.4L18.6 5.4'

export default function render() {
  const [fx, fy] = at(-4.1), [cx, cy] = at(5.9)
  return [
    ['defs', {}, [glow(8.5, 9.5, 14), second]],
    ['path', { d: ell(10.2, 13.8, 7.1, 5.7, U, 0.6), ...LIP }],
    // the bone: shaft and knuckle, outlined so it reads on white
    ln(bone, col('shadow'), 3.2, 'wm-a', { 'stroke-opacity': 0.55 }),
    ['circle', { cx: 18.3, cy: 4.2, r: 1.85, fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-a' }],
    ['circle', { cx: 19.8, cy: 5.7, r: 1.85, fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-a' }],
    ln(bone, col('edge'), 2.1, 'wm-a'),
    ['circle', { cx: 18.3, cy: 4.2, r: 1.3, fill: col('edge'), class: 'wm-a' }],
    ['circle', { cx: 19.8, cy: 5.7, r: 1.3, fill: col('edge'), class: 'wm-a' }],
    ['path', { d: ell(10.2, 13.8, 7.1, 5.7, U), fill: url(0), class: 'wm-k' }],
    // the shank collar where the meat ends
    ln(`M${r2(cx - 2.2 * Math.SQRT1_2)} ${r2(cy - 2.2 * Math.SQRT1_2)}L${r2(cx + 2.2 * Math.SQRT1_2)} ${r2(cy + 2.2 * Math.SQRT1_2)}`, url(1), 1.8, 'wm-k'),
    // the cut face at the broad end: pink meat, a cream fat ring and the bone in its middle
    ['path', { d: ell(fx, fy, 2.2, 3.4, U), fill: col('c3'), class: 'wm-k' }],
    ['path', { d: ell(fx, fy, 1.5, 2.5, U), fill: 'none', stroke: col('edge'), 'stroke-width': 0.6, 'stroke-opacity': 0.9, class: 'wm-k' }],
    ['circle', { cx: fx, cy: fy, r: 0.7, fill: col('edge'), class: 'wm-k' }],
    // marbling and shine on the leg
    ln('M10.8 11.2L13 10M12.4 14.6L14.6 13.4', col('edge'), 0.7, 'wm-k', { 'stroke-opacity': 0.8 }),
    ln('M6.2 9.6C7.2 8.4 8.6 7.8 10 7.8', col('shine'), 0.6, 'wm-shine', SHINE),
  ]
}
