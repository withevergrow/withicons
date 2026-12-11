// forge/hand/rangoli/trending-up-down.mjs — trending up and down: two clean zigzag lines crossing once in the middle, the rising one in the festive glow and the falling one in c3 -> c4, each with its arrowhead attached (no sparkles). Motion: falling line wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'trending-up-down'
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

const up = 'M3 18.5L7 14.5L10 16.5L20.5 6M15.8 6H20.5V10.7'
const down = 'M3 5.5L7 9.5L10 7.5L20.5 18M20.5 13.3V18H15.8'

export default function render() {
  return [
    ['defs', {}, [glow(6, 8, 18), second]],
    ln(sh(down) + sh(up), col('shadow'), 2.1, 'wm-shadow', { 'stroke-opacity': 0.4 }),
    ln(down, url(1), 2.1, 'wm-a'),
    ln(up, url(0), 2.1, 'wm-k'),
  ]
}
