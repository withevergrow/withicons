// forge/hand/bento/taco.mjs — a taco from the front: a half-moon shell standing on its flat fold, a second shell rim showing the fold, with ruffled lettuce (c2) and two tomato bits (accent) peeking out over the top (the A plate).
const NAME = 'taco'
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const P = (d, a) => ['path', { d, ...a }]
const down = (d, dy) => mapPath(d, 1, [12, 12], 0, dy)

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2)
function base(fillSil, lineSil, y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      lin(2, 0, y0, 0, y1, [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)]),
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fillSil) out.push(P(down(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    if (lineSil) out.push(P(down(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}
// a mass: the shine ground, then a role at an opacity over it (no role: the house c1 gradient)
const mass = (d, role, op, cls) => {
  const c = cls ? { class: cls } : {}
  return [P(d, { fill: col('shine'), ...c }), P(d, role ? { fill: col(role), 'fill-opacity': op, ...c } : { fill: url(2), ...c })]
}
// the deep house line, and the accent line (ink under accent, as the generated S plates)
const ink = (d, a = {}) => P(d, { stroke: col('shadow'), 'stroke-width': T.SW, ...a })
const acc = (d, cls, w = T.SW) => {
  const c = cls ? { class: cls } : {}
  return [P(d, { stroke: col('ink'), 'stroke-width': w, ...c }), P(d, { stroke: col('accent'), 'stroke-opacity': 0.8, 'stroke-width': w, ...c })]
}

const SHELL = 'M3.75 18A8.25 8.25 0 0 1 20.25 18Z'
const RIM = 'M6.5 18A5.5 5.5 0 0 1 17.5 18'
// lettuce ruffle: scallops along an arc just outside the shell
function ruffle() {
  const cx = 12, cy = 18, n = 9, r0 = 8.25, r1 = 10.25
  const a0 = Math.PI * 1.06, a1 = Math.PI * 1.94
  const pt = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)].map(v => +v.toFixed(2))
  let d = 'M' + pt(a0, r0 - 0.5).join(' ')
  for (let i = 0; i < n; i++) {
    const a = a0 + (a1 - a0) * (i + 0.5) / n, b = a0 + (a1 - a0) * (i + 1) / n
    const [px, py] = pt(a, r1), [qx, qy] = pt(b, i === n - 1 ? r0 - 0.5 : r0 + 0.6)
    d += `Q${px} ${py} ${qx} ${qy}`
  }
  return d + 'A' + (r0 - 0.5) + ' ' + (r0 - 0.5) + ' 0 0 0 ' + pt(a0, r0 - 0.5).join(' ') + 'Z'
}

export default function render() {
  const LET = ruffle()
  const out = base(SHELL + LET, '', 9.75, 18)
  out.push(...mass(LET, 'c2', 0.75, 'wm-a'))
  out.push(ink(LET, { 'stroke-width': 0.9, class: 'wm-a' }))
  for (const [x, y] of [[8.6, 9.4], [15.4, 9.4]]) {
    out.push(['circle', { cx: x, cy: y, r: 1.25, fill: col('accent'), stroke: col('ink'), 'stroke-width': 0.8, class: 'wm-a' }])
  }
  out.push(...mass(SHELL))
  out.push(P(RIM, { stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.9 }))
  for (const [x, y] of [[9.25, 14.25], [12.75, 13], [14.75, 15.5], [11, 16.25]]) {
    out.push(['circle', { cx: x, cy: y, r: 0.45, fill: col('shadow'), 'fill-opacity': 0.45 }])
  }
  out.push(ink(SHELL))
  out.push(P('M7 12.9C7.75 11.9 8.75 11.1 9.9 10.65', { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.6, class: 'wm-shine' }))
  return out
}
