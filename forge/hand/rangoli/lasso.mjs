// forge/hand/rangoli/lasso.mjs — a rope lasso: a wide tilted loop of thick twisted rope in festive glow, a knot (honda)
// where the loop closes, and the trailing rope tail trailing down in a loose S; twist marks give the rope texture
// (the generated drawing was a thin loop with a cursor arrow). Motion: the whole lasso tilts; loop wm-k, knot wm-a.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'lasso'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const W = 2.3
const rope = (d, paint, cls, extra = {}) => ['path', { d, fill: 'none', stroke: paint, 'stroke-width': W, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...extra }]
const LOOP = 'M12.6 13.4C7.4 14.2 2.8 12.6 2.8 9.2C2.8 5.6 7.4 3 12.6 3C17.6 3 21.2 5.2 21.2 8.2C21.2 11 18.4 12.6 14.8 13.2'
const TAIL = 'M13.6 15.2C14 17.6 12.6 19.2 10.2 19.4C7.8 19.6 6.6 18.4 5 19.2C4.2 19.6 3.8 20.4 3.6 21'

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 5, r: 19, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 11, y1: 11, x2: 16, y2: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: (LOOP + TAIL).replace(/(\d+\.?\d*) (\d+\.?\d*)/g, (m, x, y) => `${x} ${+(+y + 0.6).toFixed(2)}`), fill: 'none', stroke: col('shadow'), 'stroke-width': W, 'stroke-linecap': 'round', 'stroke-opacity': 0.4, class: 'wm-shadow' }],
    rope(LOOP, url(0), 'wm-k'),
    rope(TAIL, url(0), 'wm-k'),
    rope(LOOP, col('shadow'), 'wm-k', { 'stroke-dasharray': '0.5 1.3', 'stroke-linecap': 'butt', 'stroke-opacity': 0.35 }),
    rope(TAIL, col('shadow'), 'wm-k', { 'stroke-dasharray': '0.5 1.3', 'stroke-linecap': 'butt', 'stroke-opacity': 0.35 }),
    ['path', { d: 'M12.2 12.2H15A1.3 1.3 0 0 1 16.3 13.5V14.4A1.3 1.3 0 0 1 15 15.7H12.2A1.3 1.3 0 0 1 10.9 14.4V13.5A1.3 1.3 0 0 1 12.2 12.2Z', fill: url(1), class: 'wm-a' }],
    ['path', { d: 'M12.4 12.6L13.8 15.3M14.1 12.6L15.4 15', stroke: col('edge'), 'stroke-opacity': 0.7, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M4.6 7.4C5.6 5.6 7.8 4.6 10.2 4.3', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
