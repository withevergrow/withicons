// forge/hand/rangoli/hand-metal.mjs — the rock horns: index and pinky raised as two clean rounded fingers, middle and ring folded down as knuckles with the thumb pressed across them, a violet cuff, and a gold sparkle between the horns (the generated drawing was a lumpy glove). Motion: whole hand rocks; sparkles wm-deco.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'hand-metal'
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

const FW = 2.5
const horns = 'M8 4.2V11.5M16.3 6.4V11.5'
const palm = 'M6.7 10.6H17.6V15.2C17.6 17.6 16.6 19.1 15.4 19.9V22H8.6V20.1C7.4 19.2 6.7 17.8 6.7 16Z'
const thumb = 'M7.2 16.2L13.2 13.6'

export default function render() {
  return [
    ['defs', {}, [glow(8.5, 7.5, 17), second]],
    ln(sh(horns), col('shadow'), FW, 'wm-shadow', { 'stroke-opacity': 0.45 }),
    ['path', { d: sh(palm), ...LIP }],
    ln(horns, url(0), FW, 'wm-k'),
    ['path', { d: palm, fill: url(0), class: 'wm-k' }],
    // middle and ring fingers folded down: two knuckles on the top edge with creases
    ['circle', { cx: 10.85, cy: 10.9, r: 1.3, fill: url(0), class: 'wm-k' }],
    ['circle', { cx: 13.45, cy: 10.9, r: 1.3, fill: url(0), class: 'wm-k' }],
    ln('M12.15 10.6V12.8M9.55 10.7V12.6M14.75 10.7V12.6', col('shadow'), 0.6, 'wm-k', { 'stroke-opacity': 0.4 }),
    // the thumb pressed across them
    ln(thumb, col('shadow'), 3.3, 'wm-k', { 'stroke-opacity': 0.35 }),
    ln(thumb, url(0), 2.3, 'wm-k'),
    // cuff
    ['path', { d: 'M8.6 19.9H15.4V22H8.6Z', fill: url(1), class: 'wm-k' }],
    ln('M7.4 10V5.2', col('shine'), 0.55, 'wm-shine', SHINE),
    ln('M7.6 15.2L10.4 14', col('shine'), 0.5, 'wm-shine', SHINE),
    ['path', { d: sparkle(12.15, 5.6, 1.9), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(20.2, 3.6, 1.2), fill: col('c3'), class: 'wm-deco' }],
  ]
}
