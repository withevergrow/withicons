// forge/hand/duo/chart-radar.mjs: a radar chart: a pentagon web with five spokes from the centre, and an irregular data shape in a double tint layer with accent dots on its points.
import { fmt } from '../../kernel/geom.mjs'
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const CX = 12, CY = 12.75, R = 9.25
const xy = (k, r) => { const a = (-90 + k * 72) * Math.PI / 180; return [fmt(CX + r * Math.cos(a)), fmt(CY + r * Math.sin(a))] }
const at = (k, r) => xy(k, r).join(' ')
const D = [0.8, 0.5, 0.78, 0.36, 0.62]
const poly = rs => 'M' + rs.map((r, k) => at(k, r)).join(' L') + ' Z'
const WEB = poly([R, R, R, R, R])
const SPOKES = D.map((d, k) => `M${CX} ${CY} L${at(k, R)}`).join(' ')
const DATA = poly(D.map(d => R * d))
export default function render() {
  return [
    ['path', { d: DATA, ...TINT, class: 'wm-a' }],
    ['path', { d: DATA, ...TINT, class: 'wm-a' }],
    ['path', { d: SPOKES, class: 'wm-k' }],
    ['path', { d: WEB, class: 'wm-k' }],
    ...D.map((d, k) => { const [cx, cy] = xy(k, R * d); return ['circle', { cx, cy, r: 1.4, fill: 'var(--with-duo-accent, currentColor)', stroke: 'none', class: 'wm-a' }] }),
  ]
}
