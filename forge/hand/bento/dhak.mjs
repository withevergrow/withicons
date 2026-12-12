// forge/hand/bento/dhak.mjs — a big barrel dhak on its side: a deep c1 shell with a pale head at each end, pale
// V-lacing zigzag across it (the pulsing A part) and one stick resting on top. Replaces the generated drawing, a
// muddy cluster of crossing laces with a grass-like tuft that read as a plant.

import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const r2 = n => +n.toFixed(2)
const ell = (cx, cy, rx, ry = rx) => `M${r2(cx + rx)} ${cy}A${rx} ${ry} 0 1 1 ${r2(cx - rx)} ${cy}A${rx} ${ry} 0 1 1 ${r2(cx + rx)} ${cy}Z`
// mirror an absolute M/L/C/Q/Z path across x = 12
const mir = d => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${r2(24 - x)} ${y}`)

const NAME = 'dhak', S = 0.62, DY = 0.5
const SHELL = 'M5.5 7.25C9.5 6.25 14.5 6.25 18.5 7.25V18.25C14.5 19.25 9.5 19.25 5.5 18.25Z'
const HEAD_L = ell(5.5, 12.75, 2.25, 5.5)
const HEAD_R = 'M18.5 7.25C20.75 8.5 20.75 17 18.5 18.25'
const LACE = 'M8.75 7.75L11 17.75L13.25 7.75L15.5 17.75'
const STICK = 'M13.75 5.5L20.5 2'
const LAYERS = [
  ['m', SHELL, 'D'], ['l', SHELL, 'K'],
  ['l', LACE, 'W', 'A', 0.75],
  ['m', HEAD_R + 'Z', 'P'], ['l', HEAD_R, 'K'],
  ['m', HEAD_L, 'P'], ['l', HEAD_L, 'K'],
  ['l', STICK, 'B', 'K', 1.9],
]

// house bento recipe: tile, two-step drop shadow, duotone masses under one deep outline
const id = n => `wg-bento-${NAME}-${n}`, url = n => `url(#${id(n)})`
const M = (d, dy = 0) => mapPath(d, S, [12, 12], 0, T.CY - 12 + DY + dy)
const Y = y => r2(T.CY + DY + (y - 12) * S)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, s) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, s]
const CLS = { K: undefined, A: 'wm-a', S: 'wm-s', shine: 'wm-shine' }

// layers: ['m', d, tone, plate] mass: K pale c1 gradient, F deep c1 gradient, A c1 wash, C c2 wash, S accent wash,
//   D deep solid, P pale pane, W lit pane, E ink, X accent solid
// ['l', d, tone, plate, width] line: K deep outline, E ink, W lit, A c1, C c2, S accent,
//   O outlined c1 limb, B outlined pale bar (bone, fat), Q outlined accent limb
export default function render() {
  const out = [['defs', {}, [
    lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
    lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
    ...(LAYERS.some(l => l[0] === 'm' && l[2] === 'K') ? [lin(2, 0, Y(3), 0, Y(21), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.55)])] : []),
    ...(LAYERS.some(l => l[0] === 'm' && l[2] === 'F') ? [lin(3, 0, Y(3), 0, Y(21), [stop(0, 'c1', 0.5), stop(1, 'c1', 0.82)])] : []),
  ]]]
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  out.push(['path', { d: TILE, fill: col('tint'), class: 'wm-deco' }])
  out.push(['path', { d: TILE, fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }])
  out.push(['path', { d: 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62', stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }])
  const fd = LAYERS.filter(l => l[0] === 'm' && l[2] !== 'W').map(l => l[1])
  const sd = LAYERS.filter(l => l[0] === 'l' && l[2] !== 'W')
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    out.push(['path', { d: fd.map(d => M(d, dy)).join(''), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }])
    for (const sw of [...new Set(sd.map(l => l[4] || T.SW))]) {
      out.push(['path', { d: sd.filter(l => (l[4] || T.SW) === sw).map(l => M(l[1], dy)).join(''), stroke: col('shadow'), 'stroke-width': r2(sw + w), 'stroke-opacity': op, class: 'wm-shadow' }])
    }
  }
  for (const [k, d0, tone, pl = 'K', w = T.SW] of LAYERS) {
    const d = M(d0), c = CLS[pl] || (tone === 'W' ? 'wm-shine' : undefined), a = o => (c ? { ...o, class: c } : o)
    if (k === 'm') {
      if (tone === 'W') out.push(['path', a({ d, fill: col('shine'), 'fill-opacity': 0.85 })])
      else if (tone === 'D') out.push(['path', a({ d, fill: col('shadow') })], ['path', a({ d, fill: col('c1'), 'fill-opacity': 0.72 })])
      else if (tone === 'P') out.push(['path', a({ d, fill: col('shine'), 'fill-opacity': 0.92 })])
      else if (tone === 'E') out.push(['path', a({ d, fill: col('ink') })])
      else if (tone === 'X') out.push(['path', a({ d, fill: col('ink') })], ['path', a({ d, fill: col('accent'), 'fill-opacity': 0.85 })])
      else {
        out.push(['path', a({ d, fill: col('shine') })])
        if (tone === 'K' || tone === 'F') out.push(['path', a({ d, fill: url(tone === 'F' ? 3 : 2) })])
        else out.push(['path', a({ d, fill: col({ S: 'accent', C: 'c2', A: 'c1' }[tone]), 'fill-opacity': { S: 0.35, C: 0.55, A: 0.42 }[tone] })])
      }
    } else if (tone === 'K' || tone === 'E') out.push(['path', a({ d, stroke: col(tone === 'E' ? 'ink' : 'shadow'), 'stroke-width': w })])
    else if (tone === 'W') out.push(['path', a({ d, stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': w })])
    else if (tone === 'O' || tone === 'B' || tone === 'Q') {
      const iw = r2(Math.max(w - 1.5, 0.3))
      out.push(['path', a({ d, stroke: col('shadow'), 'stroke-width': w })])
      out.push(['path', a({ d, stroke: col('shine'), 'stroke-width': iw })])
      if (tone === 'O') out.push(['path', a({ d, stroke: col('c1'), 'stroke-opacity': 0.5, 'stroke-width': iw })])
      if (tone === 'Q') out.push(['path', a({ d, stroke: col('accent'), 'stroke-opacity': 0.85, 'stroke-width': iw })])
    } else {
      const [u, cc, o] = { S: ['ink', 'accent', 0.85], C: ['shadow', 'c2', 0.8], A: ['shadow', 'c1', 0.72] }[tone]
      out.push(['path', a({ d, stroke: col(u), 'stroke-width': w })])
      out.push(['path', a({ d, stroke: col(cc), 'stroke-opacity': o, 'stroke-width': w })])
    }
  }
  return out
}
