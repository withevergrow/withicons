// forge/hand/rangoli/ant.mjs — an ant from above: three clearly separate festive-glow segments (round head, small
// thorax, big oval abdomen with cream bands), six jointed violet legs, three to a side, and two curled violet antennae
// (the generated side view read as a dog or a spider). Motion: antennae wiggle (wm-a); the ant scurries (wm-k).
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'ant'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const mirror = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (m, x, y) => `${r2(24 - x)} ${y}`)
const LEGS_L = 'M10.8 9.6L8.4 8.2L6.8 5.6M10.6 10.6L7.6 11L5.4 13.4M10.8 11.6L8.8 14.4L7.8 18.4'
const LEGS = LEGS_L + mirror(LEGS_L)
const ANT_L = 'M11 4.2C10.4 2.8 9.2 2.2 8 2.6C7.2 2.9 7 3.8 7.6 4.2'
const ANT = ANT_L + mirror(ANT_L)
const ell = (cx, cy, rx, ry, dy = 0) => `M${r2(cx - rx)} ${r2(cy + dy)}C${r2(cx - rx)} ${r2(cy - ry * 0.55 + dy)} ${r2(cx - rx * 0.55)} ${r2(cy - ry + dy)} ${cx} ${r2(cy - ry + dy)}C${r2(cx + rx * 0.55)} ${r2(cy - ry + dy)} ${r2(cx + rx)} ${r2(cy - ry * 0.55 + dy)} ${r2(cx + rx)} ${r2(cy + dy)}C${r2(cx + rx)} ${r2(cy + ry * 0.55 + dy)} ${r2(cx + rx * 0.55)} ${r2(cy + ry + dy)} ${cx} ${r2(cy + ry + dy)}C${r2(cx - rx * 0.55)} ${r2(cy + ry + dy)} ${r2(cx - rx)} ${r2(cy + ry * 0.55 + dy)} ${r2(cx - rx)} ${r2(cy + dy)}Z`
const SEGS = (dy = 0) => ell(12, 5.7, 2.3, 2.1, dy) + ell(12, 10.6, 1.65, 1.9, dy) + ell(12, 17.3, 3.5, 4.2, dy)
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 10, cy: 6, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 5, y1: 2, x2: 19, y2: 20, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: ANT, fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: LEGS, fill: 'none', stroke: url(1), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M12 7.6V9M12 12.4V13.4', fill: 'none', stroke: col('c2'), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: SEGS(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: SEGS(), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M9.2 16.2Q12 17 14.8 16.2M9.1 18.6Q12 19.4 14.9 18.6', fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.8, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 10.9, cy: 5.3, r: 0.55, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 13.1, cy: 5.3, r: 0.55, fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: 'M9.5 15C9.9 14.2 10.6 13.7 11.4 13.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
