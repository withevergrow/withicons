// forge/hand/rangoli/rugby.mjs — a rugby ball tilted up to the right: pointed saffron-glow oval with two curved panel
// seams and a white lace row across the middle, and one small marigold in the free top-left corner; the generated
// drawing buried the ball in a ring of petals so it read as a flower. Motion: the ball spins, the laces pulse (wm-a).
import { col } from '../../styles/_rangoli-core.mjs'
import { marigold, sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const A = -40 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A)
const T = ([x, y], dy = 0) => `${r2(13 + x * ca - y * sa)} ${r2(12.6 + x * sa + y * ca + dy)}`
const path = (segs, dy = 0) => segs.map(s => typeof s === 'string' ? s : s[0] + s.slice(1).map(p => T(p, dy)).join(' ')).join('')
const BALL = [['M', [-9.8, 0]], ['C', [-7.4, -7], [7.4, -7], [9.8, 0]], ['C', [7.4, 7], [-7.4, 7], [-9.8, 0]], 'Z']
const SEAMS = [['M', [-5.6, -4.3]], ['Q', [-3.6, 0], [-5.6, 4.3]], ['M', [5.6, -4.3]], ['Q', [3.6, 0], [5.6, 4.3]]]
const LACE = [['M', [-2.6, 0]], ['L', [2.6, 0]], ...[-1.95, -0.65, 0.65, 1.95].flatMap(x => [['M', [x, -1.15]], ['L', [x, 1.15]]])]

export default function render(icon) {
  const name = (icon && icon.name) || 'rugby'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const ln = w => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  const [o, i, h] = marigold(4.6, 4.4, 2.2)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9.5, cy: 8.5, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 2, y1: 2, x2: 8, y2: 7, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: path(BALL, 0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: path(BALL), fill: url(0), class: 'wm-k' }],
    ['path', { d: path(SEAMS), ...ln(0.8), stroke: col('shadow'), 'stroke-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: path([['M', [-6.8, -3.4]], ['Q', [-3, -5.3], [1.5, -4.8]]]), ...ln(0.6), stroke: col('shine'), 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: path(LACE), ...ln(0.85), stroke: col('shine'), class: 'wm-a' }],
    ['path', { d: o, fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: i, fill: url(1), class: 'wm-deco' }],
    ['path', { d: h, fill: col('shadow'), class: 'wm-deco' }],
    ['path', { d: sparkle(20.4, 19.8, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
