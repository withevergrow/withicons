// forge/hand/valentine/cloud-moon-rain.mjs — a clean pink crescent moon (plate A) rising behind the top-left of a cream cloud, with three slanted pink rain drops below (plate S); the generated moon was clipped into a red blob.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
// a round tube: ink outline under a coloured core (w = visible core width)
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const r2 = v => Math.round(v * 100) / 100

// the library's cloud (three arcs on a flat base), scaled by s and moved by dx, dy
const cloud = (s, dx, dy) => {
  const P = (x, y) => `${r2(x * s + dx)} ${r2(y * s + dy)}`, R = r => r2(r * s)
  return `M${P(7, 19)}A${R(4.5)} ${R(4.5)} 0 0 1 ${P(6.2, 10.1)}A${R(6.2)} ${R(6.2)} 0 0 1 ${P(18.1, 10.6)}A${R(4.25)} ${R(4.25)} 0 0 1 ${P(17.25, 19)}Z`
}
// crescent: outer circle O minus inner circle I, horns pointing up-right
const O = [7.5, 7.75, 5], I = [9.9, 5.6, 4.3]
const crescent = () => {
  const [x0, y0, R] = O, [x1, y1, r] = I
  const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy)
  const a = (R * R - r * r + d * d) / (2 * d), h = Math.sqrt(R * R - a * a)
  const mx = x0 + a * dx / d, my = y0 + a * dy / d
  const p1 = [mx + h * dy / d, my - h * dx / d], p2 = [mx - h * dy / d, my + h * dx / d]
  const f = p => `${r2(p[0])} ${r2(p[1])}`
  return `M${f(p1)}A${R} ${R} 0 1 0 ${f(p2)}A${r} ${r} 0 0 1 ${f(p1)}Z`
}
const MOON = crescent()
const CLOUD_D = cloud(0.72, 5.4, 1.6)
const DROPS = 'M9.75 17.75L8.5 20.5M13.75 17.75L12.5 20.5M17.75 17.75L16.5 20.5'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-cloud-moon-rain-0', 4, 4, 8, 12.5)]],
    halo(MOON, 'wm-a'),
    tubeHalo(DROPS, 1.5, 'wm-s'),
    halo(CLOUD_D),
    heart(20.25, 3.75, 1.4),
    body(MOON, 'url(#wg-valentine-cloud-moon-rain-0)', 'wm-a'),
    shine('M3.6 9.2A4 4 0 0 0 4.9 11.4', 'wm-shine'),
    body(CLOUD_D, C.c4),
    shade('M20.2 11.5A3 3 0 0 1 17.8 15.3H9.4C10.4 15.75 16.9 15.7 17.8 15.75A3.2 3.2 0 0 0 20.2 11.5Z', 0.35),
    ...tube(DROPS, 1.5, C.c1, 'wm-s'),
  ]
}
