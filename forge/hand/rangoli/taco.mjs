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

// drawn level, then leaned back about 12 13.5 so the half-moon reads as a folded shell (not a bowl or a pie)
const shell = 'M2.4 10.8L21.6 10.8C21.6 16.6 17.4 20.8 12 20.8C6.6 20.8 2.4 16.6 2.4 10.8Z'
const filling = 'M3.2 11.4C2.6 9.6 3.8 8.4 5.4 8.8C6 7.2 7.8 6.8 8.8 8C9.6 6.6 11.6 6.4 12.4 7.8C13.4 6.6 15.4 6.8 15.8 8.2C17 7.2 18.8 7.8 18.8 9.2C20.4 9 21.4 10.2 20.8 11.4Z'
const A = -16 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), Z = 0.96
const rp = (x, y) => [r2(12 + Z * ((x - 12) * CA - (y - 13.5) * SA)), r2(13.2 + Z * ((x - 12) * SA + (y - 13.5) * CA))]
const rot = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => rp(+x, +y).join(' '))
const dot = (x, y, r, fill, cls, more = {}) => { const [cx, cy] = rp(x, y); return ['circle', { cx, cy, r, fill, class: cls, ...more }] }

export default function render() {
  return [
    ['defs', {}, [glow(8, 12, 13), second]],
    ['path', { d: sh(rot(shell)), ...LIP }],
    // lettuce, tomato and cheese spilling over the shell's rim
    ['path', { d: rot(filling), fill: url(1), class: 'wm-a' }],
    dot(7.2, 9.4, 1.1, col('c2'), 'wm-a'),
    dot(14.6, 9.2, 1.1, col('c2'), 'wm-a'),
    ln(rot('M10.4 8.6L11.2 10.2M17.2 9.6L17.8 10.6M4.8 10.4L5.6 9.8'), col('accent'), 0.8, 'wm-a'),
    ['path', { d: rot(shell), fill: url(0), class: 'wm-k' }],
    // the rim edge, the fold running round the bottom, and tortilla spots
    ln(rot('M2.8 10.8L21.2 10.8'), col('edge'), 0.7, 'wm-k', { 'stroke-opacity': 0.8 }),
    ln(rot('M5 15.4C6.8 17.6 9.2 18.6 12 18.6C14.8 18.6 17.2 17.6 19 15.4'), col('shadow'), 0.7, 'wm-k', { 'stroke-opacity': 0.35 }),
    dot(8.6, 14, 0.45, col('c2'), 'wm-k', { 'fill-opacity': 0.7 }),
    dot(15.6, 13.8, 0.45, col('c2'), 'wm-k', { 'fill-opacity': 0.7 }),
    dot(12.2, 15.6, 0.45, col('c2'), 'wm-k', { 'fill-opacity': 0.7 }),
    ln(rot('M4 12.6C4.4 14.2 5.4 15.6 6.8 16.4'), col('shine'), 0.6, 'wm-shine', SHINE),
  ]
}
