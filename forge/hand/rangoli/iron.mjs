// forge/hand/rangoli/iron.mjs — a clothes iron in side view: saffron-glow body sweeping down to a pointed nose on the
// left, a magenta-violet soleplate under it, a violet handle loop on top, a cream steam dial on the back and two steam
// wisps rising ahead of the nose; the generated drawing was a flat blob. Motion: the steam rises (wm-a).
import { col } from '../../styles/_rangoli-core.mjs'
import { disc } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const sh = (d, dy) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${x} ${r2(+y + dy)}`)
const BODY = 'M3 16.4C6 12.7 10.6 10.4 15.6 10.4H19.9Q21.6 10.4 21.6 12.1V14.7Q21.6 16.4 19.9 16.4Z'
const PLATE = 'M1.8 18.9Q1.9 17.6 3 17.1H21.6V17.9Q21.6 18.9 20.6 18.9Z'
const HANDLE = 'M9.8 11.2L8.9 7.7Q8.5 6 10.2 6H18.1Q19.7 6 19.7 7.6V10.4'

export default function render(icon) {
  const name = (icon && icon.name) || 'iron'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const ln = w => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 11, cy: 10, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 4, x2: 21, y2: 19, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: sh(BODY, 0.5) + sh(PLATE, 0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: HANDLE, ...ln(2.2), stroke: url(1), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-k' }],
    ['path', { d: PLATE, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M6.2 14.4C8.6 12.4 11.6 11.2 15 11.1', ...ln(0.55), stroke: col('shine'), 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: disc(18, 13.4, 1.7), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M18 13.4L18.9 12.5', ...ln(0.7), stroke: col('c4'), class: 'wm-k' }],
    ['path', { d: 'M3.6 12Q2.6 10.8 3.6 9.6Q4.6 8.4 3.6 7.2M6.6 10.6Q5.6 9.4 6.6 8.2Q7.6 7 6.6 5.8', ...ln(1.1), stroke: url(1), 'stroke-opacity': 0.85, class: 'wm-a' }],
  ]
}
