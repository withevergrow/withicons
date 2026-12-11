// forge/hand/rangoli/sun-snow.mjs — sun and snow: a glowing sun with a ray ring at the upper left, and a six-armed c3 -> c4 snowflake at the lower right, clear of the sun (the sun's ray toward it is left out). Motion: snowflake wm-a spins about 16.5 16.25.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'sun-snow'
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

const SX = 8, SY = 8, SC = 16.5, SCY = 16.25

export default function render() {
  // ray ring round the sun, leaving out the one that points at the snowflake
  let rays = ''
  for (let k = 0; k < 8; k++) {
    if (k === 1) continue
    const a = k * Math.PI / 4
    rays += `M${r2(SX + 5 * Math.cos(a))} ${r2(SY + 5 * Math.sin(a))}L${r2(SX + 6.3 * Math.cos(a))} ${r2(SY + 6.3 * Math.sin(a))}`
  }
  // six-armed snowflake with a V on every arm
  let flake = ''
  for (let k = 0; k < 6; k++) {
    const a = k * Math.PI / 3 - Math.PI / 2, c = Math.cos(a), s = Math.sin(a), R = 3.9
    const P = (u, v) => `${r2(SC + u * c - v * s)} ${r2(SCY + u * s + v * c)}`
    flake += `M${P(0, 0)}L${P(R, 0)}M${P(R - 1.9, -1.15)}L${P(R - 0.85, 0)}L${P(R - 1.9, 1.15)}`
  }
  return [
    ['defs', {}, [glow(6.8, 6.8, 4.6), second]],
    ['path', { d: disc(SX, SY + 0.6, 3.4), ...LIP }],
    ln(rays, url(0), 1.7, 'wm-k'),
    ['path', { d: disc(SX, SY, 3.4), fill: url(0), class: 'wm-k' }],
    ln('M5.9 7.4C6.1 6.6 6.7 6 7.5 5.8', col('shine'), 0.6, 'wm-shine', SHINE),
    ln(flake, url(1), 1.55, 'wm-a'),
  ]
}
