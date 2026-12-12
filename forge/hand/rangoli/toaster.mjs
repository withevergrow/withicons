// forge/hand/rangoli/toaster.mjs — a toaster: a rounded violet box with two dark slots, two golden toast slices with cream crumb popping out, a gold lever on the side and a dial on the front. Motion: toast wm-a bounces.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'toaster'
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

const slice = cx => {
  const a = r2(cx - 2.2), b = r2(cx + 2.2)
  return `M${a} 12V7.2C${r2(a - 0.6)} 6.8 ${r2(a - 0.7)} 5.6 ${r2(a - 0.1)} 5C${r2(a + 0.6)} 4.3 ${r2(cx - 0.8)} 4.3 ${cx} 4.7` +
    `C${r2(cx + 0.8)} 4.3 ${r2(b - 0.6)} 4.3 ${r2(b + 0.1)} 5C${r2(b + 0.7)} 5.6 ${r2(b + 0.6)} 6.8 ${b} 7.2V12Z`
}
const body = 'M5.6 10.4H16.6C18.2 10.4 19.4 11.6 19.4 13.2V17.6C19.4 18.9 18.5 19.8 17.2 19.8H5C3.7 19.8 2.8 18.9 2.8 17.6V13.2C2.8 11.6 4 10.4 5.6 10.4Z'

export default function render() {
  const S = slice(7.7) + slice(14.5)
  return [
    ['defs', {}, [glow(7, 4.5, 9), second]],
    ['path', { d: sh(body), ...LIP }],
    // toast popping out of the two slots
    ['path', { d: S, fill: url(0), class: 'wm-a' }],
    ['path', { d: 'M6.3 11V7.4C6 7 6 6.2 6.6 5.8C7.1 5.5 7.6 5.6 7.7 5.8C7.8 5.6 8.3 5.5 8.8 5.8C9.4 6.2 9.4 7 9.1 7.4V11ZM13.1 11V7.4C12.8 7 12.8 6.2 13.4 5.8C13.9 5.5 14.4 5.6 14.5 5.8C14.6 5.6 15.1 5.5 15.6 5.8C16.2 6.2 16.2 7 15.9 7.4V11Z', fill: col('edge'), 'fill-opacity': 0.9, class: 'wm-a' }],
    ['path', { d: body, fill: url(1), class: 'wm-k' }],
    ln('M5 11.9H10.4M11.8 11.9H17.2', col('shadow'), 1.1, 'wm-k', { 'stroke-opacity': 0.7 }),
    // lever on the side, dial on the front, feet
    ln('M19.4 13.4H21.4', col('accent'), 1.4, 'wm-k'),
    ['circle', { cx: 6.4, cy: 16.4, r: 1.15, fill: col('accent'), class: 'wm-k' }],
    ln('M9.4 16.4H16', col('shine'), 0.7, 'wm-k', { 'stroke-opacity': 0.45 }),
    ln('M5 19.8V20.8M17.2 19.8V20.8', url(1), 1.3, 'wm-k'),
    ln('M4.2 13.6C4.4 12.6 5 12 5.8 11.9', col('shine'), 0.55, 'wm-shine', SHINE),
  ]
}
