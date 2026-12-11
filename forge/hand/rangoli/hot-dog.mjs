// forge/hand/rangoli/hot-dog.mjs — a hot dog side on: the back bun half, a red sausage poking out at both ends with a gold mustard zigzag, and the front bun half cupping it (the generated drawing read as a pill). Motion: sausage + mustard wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'hot-dog'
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

const back = 'M4.6 10.6C4.6 8.6 5.8 7.4 8 7.4H16C18.2 7.4 19.4 8.6 19.4 10.6V12H4.6Z'
const sausage = 'M3.6 9.8H20.4C21.6 9.8 22.4 10.8 22.4 12C22.4 13.2 21.6 14.2 20.4 14.2H3.6C2.4 14.2 1.6 13.2 1.6 12C1.6 10.8 2.4 9.8 3.6 9.8Z'
const front = 'M3.2 13C3.2 12.2 3.8 11.8 4.6 12.2C7 13.4 9.4 13.8 12 13.8C14.6 13.8 17 13.4 19.4 12.2C20.2 11.8 20.8 12.2 20.8 13C20.8 16.8 17.6 18.6 12 18.6C6.4 18.6 3.2 16.8 3.2 13Z'

export default function render() {
  return [
    ['defs', {}, [
      glow(8, 8, 16),
      ['linearGradient', { id: id(1), x1: 0, y1: 9.8, x2: 0, y2: 14.2, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c2')), st(1, col('c3'))]],
    ]],
    ['path', { d: sh(front), ...LIP }],
    ['path', { d: back, fill: url(0), class: 'wm-k' }],
    ['path', { d: back, fill: col('shadow'), 'fill-opacity': 0.18, class: 'wm-k' }],
    ['path', { d: sausage, fill: url(1), class: 'wm-a' }],
    ln('M5.6 11.6L7 10.8L8.4 11.6L9.8 10.8L11.2 11.6L12.6 10.8L14 11.6L15.4 10.8L16.8 11.6L18.2 10.8', col('accent'), 0.85, 'wm-a'),
    ['path', { d: front, fill: url(0), class: 'wm-k' }],
    ln('M5.4 15.2C7 16.4 9.2 16.9 11.4 16.9', col('shine'), 0.6, 'wm-shine', SHINE),
  ]
}
