// forge/hand/bento/loader-pinwheel.mjs — a paper pinwheel: four separate sail-shaped blades turning around a centre pin, alternating pale and deep c1 so the blades stay apart at 16px, with even gaps between them.
const NAME = 'loader-pinwheel'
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

const r2 = v => +v.toFixed(2)
// one blade (top right), rotated a quarter turn at a time about the centre
const BLADE = [['M', 13, 10.9], ['L', 13, 4.25], ['C', 16.4, 4.4, 18.8, 6.6, 19.5, 9.75], ['C', 17.4, 8.4, 15.1, 9, 13, 10.9]]
function blade(k) {
  const rot = (x, y) => { let dx = x - 12, dy = y - 12; for (let i = 0; i < k; i++) [dx, dy] = [-dy, dx]; return [r2(12 + dx), r2(12 + dy)] }
  return BLADE.map(([c, ...v]) => { const o = []; for (let i = 0; i < v.length; i += 2) o.push(...rot(v[i], v[i + 1])); return c + o.join(' ') }).join('') + 'Z'
}

export default function render() {
  const B = [0, 1, 2, 3].map(blade)
  const out = base(B.join(''), '', 4.25, 19.75)
  B.forEach((d, k) => {
    out.push(...(k % 2 ? mass(d, 'c1', 0.8) : mass(d)))
    out.push(ink(d))
  })
  out.push(['circle', { cx: 12, cy: 12, r: 1.6, fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['circle', { cx: 12, cy: 12, r: 0.55, fill: col('shine') }])
  return out
}
