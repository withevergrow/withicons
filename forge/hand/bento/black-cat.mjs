// forge/hand/bento/black-cat.mjs — a sitting black cat as one filled deep silhouette: pointed ears, a round head over a
// pear body, a thick curled tail on the left (the swaying A part) and two accent eyes. Replaces the generated
// hair-thin outline with a scribbly tail, which faded to a ghost at 24px.

import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const r2 = n => +n.toFixed(2)
const ell = (cx, cy, rx, ry = rx) => `M${r2(cx + rx)} ${cy}A${rx} ${ry} 0 1 1 ${r2(cx - rx)} ${cy}A${rx} ${ry} 0 1 1 ${r2(cx + rx)} ${cy}Z`
// mirror an absolute M/L/C/Q/Z path across x = 12
const mir = d => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${r2(24 - x)} ${y}`)

const NAME = 'black-cat', S = 0.62, DY = 0
const HEAD = 'M8.5 8.75V3.75L11 5.75H14L16.5 3.75V8.75C16.5 11 14.75 12.5 12.5 12.5C10.25 12.5 8.5 11 8.5 8.75Z'
const BODY = 'M9.75 11.5C7.75 13.5 7 16.5 7.5 19C7.75 20.5 8.75 21.25 10 21.25H15C16.25 21.25 17.25 20.5 17.5 19C18 16.5 17.25 13.5 15.25 11.5Z'
const TAIL = 'M8.5 20C5.5 20.25 3.5 18.25 3.75 15.5C4 13 3.25 11.25 2 10.75'
const EYES = 'M9.5 8.25Q10.9 7.4 11.9 8.6Q10.9 10 9.5 8.25ZM15.5 8.25Q14.1 7.4 13.1 8.6Q14.1 10 15.5 8.25Z'
const EARS = 'M9.75 5.5V7.25L10.9 6.4ZM15.25 5.5V7.25L14.1 6.4Z'
const NOSE = 'M11.9 10.25H13.1L12.5 10.9Z'
const PAWS = 'M11 21.25V18.5M14 21.25V18.5'
const LAYERS = [
  ['l', TAIL, 'K', 'A', 3], ['l', TAIL, 'A', 'A', 1.5],
  ['m', BODY, 'D'], ['l', BODY, 'K'],
  ['l', PAWS, 'K', 'K', 0.7],
  ['m', HEAD, 'D'], ['l', HEAD, 'K'],
  ['m', EARS, 'A'],
  ['m', EYES, 'X'], ['m', NOSE, 'A'],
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
