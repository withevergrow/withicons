// forge/hand/rangoli/door-open.mjs — an open door: a kumkum-violet frame around a dark opening, a light saffron door leaf
// swung in on its left hinge with a dark handle, a soft floor shadow, and the marigold kept outside the frame (top
// right). The generated drawing let frame, leaf and floor overlap in one orange. Motion: handle wm-a, marigold wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { marigold } from '../../styles/_rangoli-motifs.mjs'

const N = 'door-open'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const leaf = dy => `M5.6 ${4.4 + dy}L10.6 ${6.1 + dy}A0.9 0.9 0 0 1 11.2 ${6.95 + dy}V${21.2 + dy}A0.6 0.6 0 0 1 10.4 ${21.8 + dy}L5.6 ${20.4 + dy}Z`

export default function render() {
  const [o, i, h] = marigold(19.4, 4.6, 1.75)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6.5, cy: 7, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 17, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: 'M3 21.3H20', stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 1.3, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: 'M5 3.6H16V20.5H5Z', fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: 'M11.6 20.5L16 20.5L19.5 21.5L12 22Z', fill: col('accent'), 'fill-opacity': 0.35, class: 'wm-shadow' }],
    ['path', { d: 'M5 20.8V4.8A1.3 1.3 0 0 1 6.3 3.5H14.7A1.3 1.3 0 0 1 16 4.8V20.8', fill: 'none', stroke: url(1), 'stroke-width': 1.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: leaf(0.5), fill: col('shadow'), 'fill-opacity': 0.4, class: 'wm-shadow' }],
    ['path', { d: leaf(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M7 7.9L9.6 8.75V12.4L7 11.8Z', fill: col('shadow'), 'fill-opacity': 0.18, class: 'wm-k' }],
    ['path', { d: 'M7 14.6L9.6 15.1V18.9L7 18.3Z', fill: col('shadow'), 'fill-opacity': 0.18, class: 'wm-k' }],
    ['path', { d: 'M9.6 13.2V14.6', stroke: col('ink'), 'stroke-width': 1.3, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M6.2 18V5.6', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: o, fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: i, fill: url(1), class: 'wm-deco' }],
    ['path', { d: h, fill: col('shadow'), class: 'wm-deco' }],
  ]
}
