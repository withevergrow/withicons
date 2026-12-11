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

const leg = 'M3.4 15.4C3.4 10.8 7.4 7.8 11.8 7.4L13.6 6.4L17.6 10.4L16.6 12.2C16.4 16.6 13.2 20.6 8.6 20.6C5.6 20.6 3.4 18.4 3.4 15.4Z'
const bone = 'M15 9L18.6 5.4'

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7.5, cy: 11, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.25, col('c1')), st(0.75, col('c2')), st(1, col('c3'))]],
      second,
    ]],
    ['path', { d: sh(leg), ...LIP }],
    // the bone: shaft and knuckle, outlined so it reads on white
    ln(bone, col('shadow'), 3.2, 'wm-a', { 'stroke-opacity': 0.55 }),
    ['circle', { cx: 18.3, cy: 4.2, r: 1.85, fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-a' }],
    ['circle', { cx: 19.8, cy: 5.7, r: 1.85, fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-a' }],
    ln(bone, col('edge'), 2.1, 'wm-a'),
    ['circle', { cx: 18.3, cy: 4.2, r: 1.3, fill: col('edge'), class: 'wm-a' }],
    ['circle', { cx: 19.8, cy: 5.7, r: 1.3, fill: col('edge'), class: 'wm-a' }],
    ['path', { d: leg, fill: url(0), class: 'wm-k' }],
    // the shank collar where the meat ends
    ln('M13.4 6.6L17.4 10.6', url(1), 1.9, 'wm-k'),
    // fat cap and marbling
    ln('M4.9 14.4C5.2 11.6 7.6 9.4 10.8 8.9', col('edge'), 1.1, 'wm-k'),
    ln('M8.4 15.2L10.6 13.6M11.4 17.2L13.4 15.6', col('edge'), 0.7, 'wm-k', { 'stroke-opacity': 0.85 }),
    ln('M5.2 17.6C5.6 18.4 6.3 19 7.1 19.3', col('shine'), 0.55, 'wm-shine', { 'stroke-opacity': 0.5 }),
  ]
}
