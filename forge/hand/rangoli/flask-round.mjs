// forge/hand/rangoli/flask-round.mjs — a round-bottom flask: glowing glass outline with a lip, narrow neck flowing smoothly into the bulb, a flat base, cream glass and a c3 -> c4 liquid with a wavy level and bubbles (replaces the pinched flask with petal wings). Motion: liquid wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'flask-round'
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

const body = 'M10 3.4V8.7C6.9 9.7 5 12.2 5 15C5 17.4 6.1 19.4 7.9 20.6H16.1C17.9 19.4 19 17.4 19 15C19 12.2 17.1 9.7 14 8.7V3.4'
const liquid = 'M5.1 14C7.4 12.8 9.7 15.2 12 14C14.3 12.8 16.6 15.2 18.9 14L19 15C19 17.4 17.9 19.4 16.1 20.6H7.9C6.1 19.4 5 17.4 5 15Z'

export default function render() {
  return [
    ['defs', {}, [glow(8.6, 8, 15), second]],
    ['path', { d: sh(body) + 'Z', ...LIP, stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 2, 'stroke-linejoin': 'round' }],
    ['path', { d: body + 'Z', fill: col('tint'), class: 'wm-k' }],
    ['path', { d: liquid, fill: url(1), class: 'wm-a' }],
    ln(body + 'Z', url(0), 2, 'wm-k'),
    ln('M8.2 3.4H15.8', url(0), 2.3, 'wm-k'),
    ln('M7.3 13C7.6 11.8 8.4 10.9 9.4 10.5', col('c2'), 0.6, 'wm-shine', { 'stroke-opacity': 0.5 }),
    ['circle', { cx: 9.4, cy: 17.4, r: 0.65, fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-deco' }],
    ['circle', { cx: 13.8, cy: 16.4, r: 0.8, fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-deco' }],
    ['circle', { cx: 12.2, cy: 18.8, r: 0.5, fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-deco' }],
    ['circle', { cx: 12.6, cy: 11.4, r: 0.5, fill: col('c3'), class: 'wm-deco' }],
    ['path', { d: sparkle(19.6, 5, 1.7), fill: col('accent'), class: 'wm-deco' }],
  ]
}
