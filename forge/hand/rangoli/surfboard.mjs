// forge/hand/rangoli/surfboard.mjs — a surfboard tilted nose-up to the top right: saffron-glow board with a pointed
// nose, a swallow tail, a centre stringer, two magenta-violet racing bands near the nose and a fin peeking out at the
// tail; the generated drawing read as a leaf. Motion: the bands pulse (wm-a), the board rocks (wm-k).
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// drawn along +x round (0, 0), then turned 40deg anticlockwise and centred on (12, 12)
const A = -40 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A)
const T = ([x, y], dy = 0) => `${r2(12 + x * ca - y * sa)} ${r2(12 + x * sa + y * ca + dy)}`
const path = (segs, dy = 0) => segs.map(s => typeof s === 'string' ? s : s[0] + s.slice(1).map(p => T(p, dy)).join(' ')).join('')
const BOARD = [['M', [11, 0]], ['C', [8, -2.3], [2.5, -3.5], [-3, -3.4]], ['C', [-7.2, -3.3], [-9.7, -2.6], [-10.3, -1.9]],
  ['Q', [-10.6, -1.5], [-10.2, -1.2]], ['L', [-8.6, 0]], ['L', [-10.2, 1.2]], ['Q', [-10.6, 1.5], [-10.3, 1.9]],
  ['C', [-9.7, 2.6], [-7.2, 3.3], [-3, 3.4]], ['C', [2.5, 3.5], [8, 2.3], [11, 0]], 'Z']
const FIN = [['M', [-5, 3]], ['Q', [-6.2, 4.9], [-8.6, 5.6]], ['Q', [-8.3, 4.3], [-7.8, 2.8]], 'Z']

export default function render(icon) {
  const name = (icon && icon.name) || 'surfboard'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const ln = w => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 8, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 6, y1: 4, x2: 20, y2: 20, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: path(FIN), fill: url(1), class: 'wm-k' }],
    ['path', { d: path(BOARD, 0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: path(BOARD), fill: url(0), class: 'wm-k' }],
    ['path', { d: path([['M', [-8, 0]], ['L', [3.4, 0]], ['M', [7, 0]], ['L', [9.6, 0]]]), ...ln(0.5), stroke: col('shadow'), 'stroke-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: path([['M', [4.4, -2.2]], ['L', [4.4, 2.2]], ['M', [6, -1.75]], ['L', [6, 1.75]]]), ...ln(0.95), stroke: url(1), class: 'wm-a' }],
    ['path', { d: path([['M', [-6.5, -2.4]], ['Q', [-2, -2.9], [2, -2.5]]]), ...ln(0.55), stroke: col('shine'), 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: sparkle(5.4, 5.6, 1.8), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(19.2, 18.6, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
