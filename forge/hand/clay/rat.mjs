// forge/hand/clay/rat.mjs — a violet clay rat side-on facing right: an arched egg body tapering to a pointed snout with a
// pink nose, a round ear standing up behind the head, a big glossy dark eye, two stubby feet and a long thin tail curling
// out behind and under it. The generated rat lost its eye (a faint pit) and swelled the tail into a lump behind the body;
// here the body, ear and feet go through the clay model (_clay-core build) and the eye, nose and slim tail are drawn on.
import { parsePath, circle } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { colorsFor } from '../../styles/_clay-color.mjs'
import { K } from '../../styles/_clay-model.mjs'

const r2 = n => Math.round(n * 100) / 100
// skeleton space -> the clay model's drawing space (scale about the centre, lifted for wall + shadow)
// drawn at 1:1, then grown about the body's middle to the family's optical size
const G = 1.1, gp = (x, y) => [r2(12.6 + (x - 12.6) * G), r2(13.4 + (y - 13.4) * G)]
const gd = d => d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (m, a, b) => gp(+a, +b).join(' '))
const tf = (x, y) => { const [u, v] = gp(x, y); return [r2((u - 12) * K.SCALE + 12 + K.TX), r2((v - 12) * K.SCALE + 12 + K.TY)] }
const T = d => d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (m, a, b) => tf(+a, +b).join(' '))
const S = w => r2(w * K.SCALE * G)
const rings = d => parsePath(d).map(s => s.pts)
// a tiny closed loop: tells the model which plate a fill belongs to (its tube is a disc hidden inside that fill)
const pin = (x0, y0, plate = 'K') => { const [x, y] = gp(x0, y0); return { pts: [[x, y], [x + 0.04, y], [x, y + 0.04]], closed: true, plate } }
function skeleton(name, lines, fills) {
  return { name, paths: [], lines: lines.map((l, i) => ({ ...l, pathId: 'p' + i })), fills: fills.map(set => ({ set })), cutouts: [] }
}

const BODY = 'M9.5 18C6 18 4.5 15.75 4.5 13C4.5 9 7.5 6.25 11.75 6.25C14.75 6.25 16.75 8 18.25 10L21.6 14C22.05 14.85 21.4 15.9 20.25 16C18.75 16.1 17.75 18 15.75 18Z'
const TAIL = 'M5.6 16.6C3.1 17.1 2.1 18.9 2.9 20.1C3.8 21.4 6.6 21.1 9.4 20.6'

export default function render(icon) {
  const name = (icon && icon.name) || 'rat'
  const sk = skeleton(name, [
    pin(10.5, 12), pin(6.25, 13), pin(11.5, 8), pin(16.25, 10.5), pin(18.75, 13.25), pin(12, 16.25), pin(7, 16.25), pin(15.25, 5.6, 'A'), pin(9.5, 19.1, 'A'), pin(15.25, 19.1, 'A'),
  ], [
    setOf(rings(gd(BODY))),
    setOf([circle(...gp(15.25, 5.6), 2.35 * G, 0.2)]),
  ])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor({ name, fills: [1] })
  const defs = nodes[0][0] === 'defs' ? nodes[0][2] : null
  const gid = n => `wg-clay-${name}-${n}`
  let g = defs ? defs.length : 0
  const tailG = gid(g++)
  if (defs) defs.push(['linearGradient', { id: tailG, x1: 2, y1: 15, x2: 8.5, y2: 21.5, gradientUnits: 'userSpaceOnUse' }, [
    ['stop', { offset: 0, 'stop-color': col('c2') }], ['stop', { offset: 1, 'stop-color': col('c3') }],
  ]])
  const round = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  const tail = T(TAIL)
  const down = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (m, a, b) => `${r2(+a + 0.08)} ${r2(+b + 0.32)}`)
  const up = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (m, a, b) => `${r2(+a - 0.08)} ${r2(+b - 0.16)}`)
  const tailNodes = [
    ['path', { d: down(tail), stroke: col('shadow'), 'stroke-opacity': 0.55, 'stroke-width': S(1.35), ...round, class: 'wm-a' }],
    ['path', { d: tail, stroke: defs ? `url(#${tailG})` : col('c2'), 'stroke-width': S(1.35), ...round, class: 'wm-a' }],
    ['path', { d: up(tail), stroke: col('shine'), 'stroke-opacity': 0.55, 'stroke-width': S(0.4), ...round, class: 'wm-shine' }],
  ]
  // the tail lies behind everything (after the ground shadow)
  const at = nodes.findIndex(nd => nd[1] && nd[1].class && nd[1].class !== 'wm-shadow' && nd[0] !== 'defs')
  nodes.splice(at < 0 ? nodes.length : at, 0, ...tailNodes)
  // pink inner ear, glossy eye, pink nose
  const [ex, ey] = tf(15.25, 5.5), [yx, yy] = tf(17.5, 11.9), [nx, ny] = tf(21.2, 14.75)
  nodes.push(
    ['path', { d: ellD(ex, ey, S(1.15), S(1.15)), fill: col('c3'), 'fill-opacity': 0.6, class: 'wm-a' }],
    ['path', { d: ellD(ex - 0.3, ey - 0.35, S(0.45), S(0.3), -40), fill: col('shine'), 'fill-opacity': 0.6, class: 'wm-shine' }],
    ['path', { d: ellD(yx, yy, S(0.9), S(1.02)), fill: col('ink'), class: 'wm-k' }],
    ['path', { d: ellD(yx - 0.22, yy - 0.3, S(0.32), S(0.32)), fill: col('shine'), 'fill-opacity': 0.95, class: 'wm-shine' }],
    ['path', { d: ellD(nx, ny, S(0.85), S(0.8)), fill: col('c3'), class: 'wm-k' }],
    ['path', { d: ellD(nx - 0.2, ny - 0.25, S(0.3), S(0.22), -40), fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-shine' }],
  )
  return nodes
}
