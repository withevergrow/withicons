// forge/hand/rangoli/cctv.mjs — a security camera: a boxy glow body under a kumkum-to-violet visor, a big round lens on
// its front with a glint and a red recording light, held by an L-shaped arm on a wall plate. Replaces the generated tilted
// blob. Motion: camera rocks around 12 10.5; recording light wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'cctv'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const rr = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${r2(y0)}H${r2(x1 - r)}Q${r2(x1)} ${r2(y0)} ${r2(x1)} ${r2(y0 + r)}V${r2(y1 - r)}Q${r2(x1)} ${r2(y1)} ${r2(x1 - r)} ${r2(y1)}H${r2(x0 + r)}Q${r2(x0)} ${r2(y1)} ${r2(x0)} ${r2(y1 - r)}V${r2(y0 + r)}Q${r2(x0)} ${r2(y0)} ${r2(x0 + r)} ${r2(y0)}Z`
const BODY = dy => rr(6, 6.6 + dy, 17.4, 12.8 + dy, 1.6)

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 7, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 3, x2: 21, y2: 19, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: BODY(0.55) + rr(19.4, 12.4, 21.6, 19.4, 0.8), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // wall arm and plate
    ['path', { d: 'M13.6 12.6V15.6H19.6', fill: 'none', stroke: url(1), 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: rr(19.4, 11.9, 21.6, 18.9, 0.8), fill: url(1), class: 'wm-a' }],
    ['path', { d: BODY(0), fill: url(0), class: 'wm-k' }],
    // visor
    ['path', { d: 'M4.6 4.4H17.2Q18.4 4.4 18.4 5.6V7H4.2Q3.6 7 3.9 6Q4.2 4.4 4.6 4.4Z', fill: url(1), class: 'wm-k' }],
    // lens
    ['circle', { cx: 6.4, cy: 9.9, r: 3.3, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 6.4, cy: 9.9, r: 1.9, fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: 5.75, cy: 9.25, r: 0.6, fill: col('shine'), class: 'wm-shine' }],
    // recording light + shine
    ['circle', { cx: 15.6, cy: 8.6, r: 0.75, fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: 'M10.6 7.9H14', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
