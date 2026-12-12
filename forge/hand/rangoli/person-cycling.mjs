// forge/hand/rangoli/person-cycling.mjs — a rider on a bicycle heading right: two equal violet wheels with hubs, a thin
// violet frame (seat tube, top tube, down tube, fork, bars), and a festive-glow rider whose torso leans to the bars,
// arm reaching the handlebar and leg pushing the pedal (the generated drawing was a ball head on a stick between two
// mismatched discs). Motion: the whole ride floats (wm-k).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'person-cycling'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const W = [[5.6, 16.6], [18.4, 16.6]], WR = 3.6
const ring = ([x, y], r, dy = 0) => `M${r2(x - r)} ${r2(y + dy)}C${r2(x - r)} ${r2(y - r * 0.55 + dy)} ${r2(x - r * 0.55)} ${r2(y - r + dy)} ${x} ${r2(y - r + dy)}C${r2(x + r * 0.55)} ${r2(y - r + dy)} ${r2(x + r)} ${r2(y - r * 0.55 + dy)} ${r2(x + r)} ${r2(y + dy)}C${r2(x + r)} ${r2(y + r * 0.55 + dy)} ${r2(x + r * 0.55)} ${r2(y + r + dy)} ${x} ${r2(y + r + dy)}C${r2(x - r * 0.55)} ${r2(y + r + dy)} ${r2(x - r)} ${r2(y + r * 0.55 + dy)} ${r2(x - r)} ${r2(y + dy)}Z`
const FRAME = 'M5.6 16.6L11.4 16.6L9.4 11.2M8.4 11.2H10.6M9.9 12.4H16M11.4 16.6L16 12.4M16.4 10.2L18.4 16.6M15.4 10.2H17.4'
const RIDER = 'M9.9 10.6L13.4 7.2M13.6 7.4L16.2 10.2M10 10.6L13.6 12.6L11.6 16.4'
export default function render() {
  const wheels = dy => ring(W[0], WR, dy) + ring(W[1], WR, dy)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 11, cy: 4, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 2, y1: 10, x2: 22, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: wheels(0.55), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 1.9, class: 'wm-shadow' }],
    ['path', { d: wheels(0), fill: 'none', stroke: url(1), 'stroke-width': 1.9, class: 'wm-k' }],
    ['circle', { cx: W[0][0], cy: W[0][1], r: 0.8, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: W[1][0], cy: W[1][1], r: 0.8, fill: url(1), class: 'wm-k' }],
    ['path', { d: FRAME, fill: 'none', stroke: url(1), 'stroke-width': 1.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: RIDER, fill: 'none', stroke: url(0), 'stroke-width': 2.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.9 10.6L13.4 7.2', fill: 'none', stroke: url(0), 'stroke-width': 3, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 15.6, cy: 4.4, r: 2.1, fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M14.4 3.8Q14.7 3 15.5 2.8', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['circle', { cx: 11.4, cy: 16.6, r: 0.75, fill: col('accent'), class: 'wm-k' }],
  ]
}
