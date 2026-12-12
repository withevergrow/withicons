// forge/hand/rangoli/chili.mjs — a chili pepper: a plump glowing pod tapering to a curled tip, a scalloped violet calyx and curved stem at the top left, a shine along it and heat sparkles. Motion: calyx + stem wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'chili'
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

const pod = 'M5.4 8.6C7.2 7 10.2 7.4 11.4 9.6C13.4 13 16.8 15.6 20.6 16.2C21.5 16.4 21.6 17.4 20.8 17.8C15.4 20.6 8.6 18.6 5.8 13.8C4.8 12 4.4 9.8 5.4 8.6Z'
const calyx = 'M4.2 10C4.4 7.8 6 6.5 8 6.6C9.8 6.7 11.1 7.7 11.6 9.4C10.8 8.8 9.9 8.8 9.2 9.3C8.6 8.5 7.5 8.4 6.8 9.1C6 8.6 5 9 4.2 10Z'

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 10, r: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.15, col('c1')), st(0.6, col('c2')), st(1, col('c2'))]],
      second,
    ]],
    ['path', { d: sh(pod), ...LIP }],
    ['path', { d: pod, fill: url(0), class: 'wm-k' }],
    ln('M8.2 12.6C10.4 15.6 13.6 17.4 17.6 17.6', col('shadow'), 0.6, 'wm-k', { 'stroke-opacity': 0.25 }),
    ln('M11 11.6C12.8 14 15.2 15.6 18.2 16.4', col('shine'), 0.65, 'wm-shine', SHINE),
    ['path', { d: calyx, fill: url(1), class: 'wm-a' }],
    ln('M7.8 6.8C7.6 5.2 6.8 4 5 3.2', url(1), 1.6, 'wm-a'),
    ['path', { d: sparkle(17.6, 6.4, 1.9), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(20.6, 10.2, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
