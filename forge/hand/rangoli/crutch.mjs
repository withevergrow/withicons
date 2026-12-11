// forge/hand/rangoli/crutch.mjs — an underarm crutch leaning on a long diagonal: a violet underarm pad on top, two
// saffron-glow side rails narrowing into one leg, a violet hand grip across the rails and a violet rubber foot with a
// cream tread; the generated drawing was a narrow T that read as a bone or hourglass. Motion: it rocks on its foot (wm-k).
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const r2 = v => Math.round(v * 100) / 100
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// drawn upright round (12, 12), then leaned 24deg clockwise (top to the right)
const A = 24 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A)
const T = ([x, y], dy = 0) => {
  const u = x - 12, v = y - 12
  return `${r2(12 + u * ca - v * sa)} ${r2(12 + u * sa + v * ca + dy)}`
}
const path = (segs, dy = 0) => segs.map(s => typeof s === 'string' ? s : s[0] + s.slice(1).map(p => T(p, dy)).join(' ')).join('')
// upright geometry
const PAD = [['M', [8.8, 2.9]], ['Q', [12, 1.3], [15.2, 2.9]]]
const RAILS = [['M', [9.7, 3]], ['L', [10.3, 10]], ['Q', [10.7, 13.4], [12, 14.4]], ['Q', [13.3, 13.4], [13.7, 10]], ['L', [14.3, 3]],
  ['M', [12, 14.4]], ['L', [12, 18.4]]]
const GRIP = [['M', [10.4, 8.6]], ['L', [13.6, 8.6]]]
const FOOT = [['M', [10.5, 18.6]], ['Q', [10.5, 17.8], [11.3, 17.8]], ['L', [12.7, 17.8]], ['Q', [13.5, 17.8], [13.5, 18.6]],
  ['L', [13.5, 20.6]], ['Q', [13.5, 22], [12, 22]], ['Q', [10.5, 22], [10.5, 20.6]], 'Z']

export default function render(icon) {
  const name = (icon && icon.name) || 'crutch'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const ln = w => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 12, cy: 5, r: 18, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 8, y1: 2, x2: 18, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: path(RAILS, 0.5) + path(PAD, 0.5), ...ln(1.9), stroke: col('shadow'), 'stroke-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: path(FOOT, 0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: path(RAILS), ...ln(1.9), stroke: url(0), class: 'wm-k' }],
    ['path', { d: path(GRIP), ...ln(2), stroke: url(1), class: 'wm-k' }],
    ['path', { d: path(PAD), ...ln(2.4), stroke: url(1), class: 'wm-k' }],
    ['path', { d: path(FOOT), fill: col('c4'), class: 'wm-k' }],
    ['path', { d: path([['M', [9.95, 4.6]], ['L', [10.2, 7.2]], ['M', [11.75, 15.2]], ['L', [11.75, 17.4]]]), ...ln(0.5), stroke: col('shine'), 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: path([['M', [11.2, 20.1]], ['L', [12.8, 20.1]]]), ...ln(0.5), stroke: col('tint'), 'stroke-opacity': 0.8, class: 'wm-k' }],
    ['path', { d: sparkle(5.4, 5.2, 1.8), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(19.4, 17.6, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
