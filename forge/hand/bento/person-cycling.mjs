// forge/hand/bento/person-cycling.mjs — a cyclist in side view: a big solid rider (round head, forward-leaning torso, bent arm on the bars, a leg down to the pedal) over a simple bike triangle on two modest wheels, so the person reads first and the wheels no longer dominate.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const r2 = v => +v.toFixed(2)
const M = (d, dy = 0) => mapPath(d, SC, [12, 12], 0, T.CY - 12 + DY + dy)
const Y = y => r2(T.CY + DY + (y - 12) * SC)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const O = (x, y, r) => `M${r2(x - r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x + r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x - r)} ${r2(y)}Z`
const P = (d, a) => ['path', { d, ...a }]
const C = cls => (cls ? { class: cls } : {})

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2: y0 -> y1)
function base(fillSil, lineSil, y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 == null ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fillSil) out.push(P(M(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    if (lineSil) out.push(P(M(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}
// a mass: the shine ground, then a role at an opacity over it ('grad': the house c1 gradient)
const mass = (d, fill, cls) => [P(M(d), { fill: col('shine'), ...C(cls) }),
  P(M(d), fill === 'grad' ? { fill: url(2), ...C(cls) } : { fill: col(fill[0]), 'fill-opacity': fill[1], ...C(cls) })]
// the deep outline (house weight unless given)
const ink = (d, cls, w = T.SW) => P(M(d), { stroke: col('shadow'), 'stroke-width': w, ...C(cls) })
// an A/S line: its colour over a dark underline, as the generated strokes
const tone = (d, cls, role = 'c1', w = T.SW) => [P(M(d), { stroke: col(role === 'accent' ? 'ink' : 'shadow'), 'stroke-width': w, ...C(cls) }),
  P(M(d), { stroke: col(role), 'stroke-opacity': role === 'accent' ? 0.8 : 0.72, 'stroke-width': w, ...C(cls) })]

const NAME = 'person-cycling', SC = 0.62, DY = 0.1

// bike: two wheels, a frame triangle (rear hub - saddle - crank) with a top tube to the head and a fork to the front hub
const WR = 3.3, WL = [5.75, 17.25], WF = [18.25, 17.25]
const WHEELS = O(WL[0], WL[1], WR) + O(WF[0], WF[1], WR)
const HUBS = O(WL[0], WL[1], 0.55) + O(WF[0], WF[1], 0.55)
const FRAME = 'M5.75 17.25L9 11.75L12 17.25ZM9 11.75H15.75L18.25 17.25M15.75 11.75L15.25 9.75H17.25M7.75 11.25H10.25'
// rider: hip on the saddle, torso leaning to the bars, head ahead of the shoulders
const TORSO = 'M9.5 10.25L13.75 6.25'
const ARM = 'M13.75 6.25L16 8.25L16.75 9.75'
const LEG = 'M9.5 10.25L13.25 12.75L12 17.25'
const HEAD = O(15.75, 3.75, 2.05)

export default function render() {
  const out = base(WHEELS + HEAD, FRAME + TORSO + ARM + LEG)
  // wheels: pale discs under a deep tyre, a hub dot
  out.push(...mass(WHEELS, ['c1', 0.16]))
  out.push(ink(WHEELS))
  out.push(P(M(HUBS), { fill: col('shadow') }))
  // the bike frame: the house colour over a deep underline
  out.push(...tone(FRAME))
  // the rider: one deep solid figure (thick torso, limbs at a heavier pen, round head)
  out.push(P(M(LEG), { stroke: col('shadow'), 'stroke-width': 1.5 }))
  out.push(P(M(ARM), { stroke: col('shadow'), 'stroke-width': 1.35 }))
  out.push(P(M(TORSO), { stroke: col('shadow'), 'stroke-width': 2.1 }))
  out.push(P(M(HEAD), { fill: col('shadow') }))
  out.push(P(M('M9.9 9.4L13 6.5'), { stroke: col('c1'), 'stroke-opacity': 0.55, 'stroke-width': 0.5, class: 'wm-shine' }))
  return out
}
