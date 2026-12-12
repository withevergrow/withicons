// forge/hand/rangoli/shankh.mjs — a shankh (conch) lying on a diagonal: a pointed spire with three spiral ridges at the
// top right, a full glowing body, a flared lip opening in the contrasting kumkum-violet with a light inner mouth, and
// the siphon tapering to the bottom left (the generated drawing was a smooth bean). Motion: body wm-k, lip wm-a.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'shankh'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const f = v => +v.toFixed(2)
// local frame: u along the shell axis (siphon -> spire, up-right), v across it (+v down-right)
const A = [Math.SQRT1_2, -Math.SQRT1_2], B = [Math.SQRT1_2, Math.SQRT1_2], O = [11.4, 12.6]
const T = ([u, v], dy = 0) => [O[0] + u * A[0] + v * B[0], O[1] + u * A[1] + v * B[1] + dy]
const P = p => `${f(p[0])} ${f(p[1])}`
// smooth closed curve through points (Catmull-Rom -> cubic), sharp at indices in `corners`
function smooth(pts, dy = 0, corners = [], closed = true) {
  const q = pts.map(p => T(p, dy)), n = q.length
  const g = i => q[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))]
  let d = 'M' + P(q[0])
  const last = closed ? n : n - 1
  for (let i = 0; i < last; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2)
    const k1 = corners.includes(i % n) ? 0 : 1 / 6, k2 = corners.includes((i + 1) % n) ? 0 : 1 / 6
    const c1 = [p1[0] + (p2[0] - p0[0]) * k1, p1[1] + (p2[1] - p0[1]) * k1]
    const c2 = [p2[0] - (p3[0] - p1[0]) * k2, p2[1] - (p3[1] - p1[1]) * k2]
    d += 'C' + P(c1) + ' ' + P(c2) + ' ' + P(p2)
  }
  return d + (closed ? 'Z' : '')
}
const BODY = [[11.2, 0], [9.4, -0.9], [8.2, -1.2], [7.3, -2.1], [5.9, -2.4], [4.8, -3.4], [3.6, -5.3], [1.6, -5.6],
  [-1.8, -5.4], [-5, -3.4], [-7.8, -1.3], [-10.4, -0.2], [-10.1, 0.7], [-7, 1.6], [-3.6, 3.2], [0.4, 4.6], [3.6, 4.3],
  [4.8, 2.8], [6, 2.2], [7.4, 1.6], [8.4, 1], [9.6, 0.6]]
const LIP = [[-7.4, 1.4], [-4.8, 4.6], [-1, 7], [2.8, 6.8], [4.8, 4.6], [2, 2.9], [-2.8, 2]]
const MOUTH = [[-5.4, 2.3], [-3, 4.3], [0.2, 5.6], [2.4, 4.6], [0.4, 3.2], [-3, 2.6]]

export default function render() {
  const ridge = (u, w) => `M${P(T([u + 0.5, -w]))}Q${P(T([u - 0.5, 0]))} ${P(T([u + 0.5, w]))}`
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 8, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 5, y1: 13, x2: 17, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: smooth(BODY, 0.6, [0, 11]) + smooth(LIP, 0.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: smooth(BODY, 0, [0, 11]), fill: url(0), class: 'wm-k' }],
    ['path', { d: ridge(8.4, 1.05) + ridge(6.6, 2.2) + ridge(4.3, 3.6), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: smooth(LIP), fill: url(1), class: 'wm-a' }],
    ['path', { d: smooth(MOUTH), fill: col('tint'), class: 'wm-a' }],
    ['path', { d: `M${P(T([1.5, -4.2]))}Q${P(T([-2.5, -4.6]))} ${P(T([-5.4, -2.6]))}`, fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
