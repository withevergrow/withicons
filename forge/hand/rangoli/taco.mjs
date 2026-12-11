// forge/hand/rangoli/taco.mjs — a taco: a folded half-moon shell (round fold at the bottom, fold line and tortilla spots) with c3 -> c4 lettuce, tomato and gold cheese spilling over its top rim. Motion: filling wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'taco'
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

const shell = 'M2.4 10.2C4.8 12 8.2 12.9 12 12.9C15.8 12.9 19.2 12 21.6 10.2C21.6 16 17.4 20.4 12 20.4C6.6 20.4 2.4 16 2.4 10.2Z'
const filling = 'M3.2 11.2C2.6 9.2 3.4 8 5 8.2C5.6 6.6 7 6.2 8.2 6.8C9 5.2 10.6 5 11.6 5.8C12.6 4.8 14.2 5 14.8 6.4C16.2 5.8 17.6 6.4 18 7.8C19.8 7.8 21 9.2 20.8 11.2Z'

export default function render() {
  return [
    ['defs', {}, [glow(8, 11, 13), second]],
    ['path', { d: sh(shell), ...LIP }],
    ['path', { d: filling, fill: url(1), class: 'wm-a' }],
    ['circle', { cx: 7.6, cy: 9.4, r: 1.05, fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 15.6, cy: 9, r: 1.05, fill: col('c2'), class: 'wm-a' }],
    ln('M10.4 8.4L11.6 9.8M13 8.2L12.6 9.8M5 10.2L5.8 9.6M18.2 9.6L19 10.2', col('accent'), 0.75, 'wm-a'),
    ['path', { d: shell, fill: url(0), class: 'wm-k' }],
    // the fold running along the round bottom, and tortilla spots
    ln('M5.2 15.4C7 17.4 9.4 18.4 12 18.4C14.6 18.4 17 17.4 18.8 15.4', col('shadow'), 0.7, 'wm-k', { 'stroke-opacity': 0.35 }),
    ['circle', { cx: 9, cy: 15.4, r: 0.42, fill: col('c2'), 'fill-opacity': 0.7, class: 'wm-k' }],
    ['circle', { cx: 15.2, cy: 15.6, r: 0.42, fill: col('c2'), 'fill-opacity': 0.7, class: 'wm-k' }],
    ['circle', { cx: 12.2, cy: 16.2, r: 0.42, fill: col('c2'), 'fill-opacity': 0.7, class: 'wm-k' }],
    ln('M4.4 13.2C5.6 14 7 14.5 8.4 14.8', col('shine'), 0.55, 'wm-shine', SHINE),
  ]
}
