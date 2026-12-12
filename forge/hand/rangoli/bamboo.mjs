// forge/hand/rangoli/bamboo.mjs — two tapered bamboo stems in the festive glow, split into segments by bold node rings,
// with three kumkum-to-violet leaf blades, replacing the generated jumble of mismatched blocks. Motion: the grove sways
// from its base (origin 12 21.5); leaves wm-a.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'bamboo'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const rr = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${r2(y0)}H${r2(x1 - r)}Q${r2(x1)} ${r2(y0)} ${r2(x1)} ${r2(y0 + r)}V${r2(y1 - r)}Q${r2(x1)} ${r2(y1)} ${r2(x1 - r)} ${r2(y1)}H${r2(x0 + r)}Q${r2(x0)} ${r2(y1)} ${r2(x0)} ${r2(y1 - r)}V${r2(y0 + r)}Q${r2(x0)} ${r2(y0)} ${r2(x0 + r)} ${r2(y0)}Z`
// stem centred on cx: segments [y0, y1, width]
const stem = (cx, segs, dy = 0) => segs.map(([a, b, w]) => rr(cx - w / 2, a + dy, cx + w / 2, b + dy, 0.7)).join('')
const S1 = [[2.6, 8.4, 2.7], [9.3, 14.9, 2.9], [15.8, 21.5, 3.1]]
const S2 = [[6.6, 11.7, 2.4], [12.6, 16.9, 2.6], [17.8, 21.5, 2.8]]
const rings = (cx, ys) => ys.map(([y, w]) => rr(cx - w / 2, y - 0.55, cx + w / 2, y + 0.55, 0.55)).join('')

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 6, r: 18, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 5, x2: 21, y2: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: stem(9, S1, 0.55) + stem(15, S2, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // leaves behind the stems
    ['path', { d: 'M8.2 9.3C6.4 6.9 4.4 5.7 1.8 5.4C2.9 7.9 5.2 9.4 8.2 9.3Z' +
      'M15.8 12.6C17.5 10.2 19.5 9 22.2 8.7C21.1 11.2 18.8 12.7 15.8 12.6Z' +
      'M8.2 16.2C6.7 14.7 5 14.1 2.8 14.2C3.9 16 5.8 16.7 8.2 16.2Z', fill: url(1), class: 'wm-a' }],
    ['path', { d: stem(9, S1) + stem(15, S2), fill: url(0), class: 'wm-k' }],
    // node rings
    ['path', { d: rings(9, [[8.85, 3.6], [15.35, 3.8]]) + rings(15, [[12.15, 3.3], [17.35, 3.5]]), fill: col('c2'), class: 'wm-k' }],
    ['path', { d: rings(9, [[8.85, 3.6], [15.35, 3.8]]) + rings(15, [[12.15, 3.3], [17.35, 3.5]]), fill: col('shadow'), 'fill-opacity': 0.35, class: 'wm-k' }],
    ['path', { d: 'M8.25 3.6V7.4M8.15 10.3V13.9M14.4 7.6V10.7M14.3 13.6V15.9', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
