// forge/hand/rangoli/weight.mjs — a kettlebell: a round glow bell with a flat base and a thick arched handle with an open
// window, a deep band at its waist and a top-left shine. Replaces the generated rounded
// tile that read as a scale. Motion: bounces from the base (origin 12 21).
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'weight'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const bell = (dy = 0) => `M8.9 ${r2(20.6 + dy)}A7.2 7.2 0 1 1 15.1 ${r2(20.6 + dy)}Z`
const HANDLE = 'M7.1 11.4C5.9 6.6 7.6 2.9 12 2.9C16.4 2.9 18.1 6.6 16.9 11.4'

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.5, cy: 8.5, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: bell(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: HANDLE, fill: 'none', stroke: url(0), 'stroke-width': 2.8, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: bell(), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M6.4 17.8Q12 18.9 17.6 17.8', fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M6.2 15.2C6.1 12.6 7.6 10.4 9.9 9.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(20.2, 4.2, 1.6), fill: col('accent'), class: 'wm-deco' }],
  ]
}
