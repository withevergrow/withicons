// forge/hand/duo/loader-pinwheel.mjs: a pinwheel loader: four even curved blades swirling round a solid hub inside a ring, alternate blades tinted.
import { fmt } from '../../kernel/geom.mjs'
const C = 12
// one blade pointing up (local frame, centre at 0 0): straight leading edge to the tip, curved trailing edge back
const BLADE = [['M', [0, -1.5]], ['L', [0, -7.75]], ['C', [3, -7.5], [5.5, -5], [5.5, -2]], ['C', [3.5, -1.5], [1.75, -1.25], [0, -1.5]], ['Z']]
const bake = deg => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  return BLADE.map(([k, ...p]) => k + (p.length ? ' ' + p.map(([x, y]) => `${fmt(C + x * c - y * s)} ${fmt(C + x * s + y * c)}`).join(' ') : '')).join(' ') }
const B = [0, 90, 180, 270].map(bake)
export default function render() {
  return [
    ['path', { d: B[0] + ' ' + B[2], fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none', class: 'wm-k' }],
    ['path', { d: B.join(' '), class: 'wm-k' }],
    ['circle', { cx: C, cy: C, r: 9.75, 'stroke-width': 1.25, class: 'wm-k' }],
    ['circle', { cx: C, cy: C, r: 1.25, fill: 'var(--with-duo-accent, currentColor)', stroke: 'none', class: 'wm-k' }],
  ]
}
