// forge/hand/bento/nutcracker.mjs — a toy soldier front on, on the house bento tile (replaces the generated drawing, which read badly at 24px).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const M = (d, dy = 0) => mapPath(d, T.S, [12, 12], 0, T.CY - 12 + dy)
const Y = y => +(T.CY + (y - 12) * T.S).toFixed(2)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const dot = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const r2 = v => Math.round(v * 100) / 100

// the house tile (tint squircle, c1 wash, faint edge, hairline top highlight), plus the glyph-mass gradient over y0..y1
// when the drawing uses it
function tile(y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  return [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 === undefined ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
    ]],
    ['path', { d: TILE, fill: col('tint'), class: 'wm-deco' }],
    ['path', { d: TILE, fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }],
    ['path', { d: TOP, stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }],
  ]
}
// soft drop shadow, then a tight contact shadow, under the glyph silhouette
function shadow(out, sil) {
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    out.push(['path', { d: M(sil, dy), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }])
  }
}

const NAME = 'nutcracker'

// glyph, on the 24 grid: a toy soldier front on. A tall black shako with a badge, a pale face with eyes and a big
// moustache over a hinged jaw, a red coat with a belt and two buttons, and two boots. Inner joins use a finer line
// than the silhouette so the small face still reads at 24px.
const HAT = 'M8.75 6.75L8.3 2.5C8.3 1.9 8.7 1.5 9.3 1.5H14.7C15.3 1.5 15.7 1.9 15.7 2.5L15.25 6.75Z'
const BADGE = dot(12, 4, 1.15)
const FACE = 'M8.75 6.75H15.25V13.25H8.75Z'
const EYES = dot(10.4, 8.75, 0.7) + dot(13.6, 8.75, 0.7)
const MOUSTACHE = 'M12 10.25C10.75 9.5 9.1 9.75 8.75 11.25C10 11.75 11.25 11.4 12 10.75C12.75 11.4 14 11.75 15.25 11.25C14.9 9.75 13.25 9.5 12 10.25Z'
const JAW = 'M10 12.25H14'
const COAT = 'M8.75 13.25H15.25C16.5 13.25 17.25 14 17.25 15.25V19.5H6.75V15.25C6.75 14 7.5 13.25 8.75 13.25Z'
const BELT = 'M6.75 16.75H17.25'
const BUTTONS = dot(12, 15, 0.6) + dot(12, 18.25, 0.6)
const BOOTS = 'M8 19.5H11.25V22H8Z' + 'M12.75 19.5H16V22H12.75Z'
const SW = T.SW * 0.75

export default function render() {
  const out = tile()
  shadow(out, HAT + FACE + COAT + BOOTS)
  out.push(['path', { d: M(BOOTS), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': SW }])
  // the coat: accent red, a deep belt and light buttons
  out.push(['path', { d: M(COAT), fill: col('shine') }])
  out.push(['path', { d: M(COAT), fill: col('accent'), 'fill-opacity': 0.9 }])
  out.push(['path', { d: M(BELT), stroke: col('shadow'), 'stroke-width': SW }])
  out.push(['path', { d: M(COAT), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['path', { d: M(BUTTONS), fill: col('shine'), stroke: col('shadow'), 'stroke-width': 0.3 }])
  // the face: pale, eyes, a full moustache and the jaw line
  out.push(['path', { d: M(FACE), fill: col('shine') }])
  out.push(['path', { d: M(FACE), fill: col('c4'), 'fill-opacity': 0.3 }])
  out.push(['path', { d: M(EYES), fill: col('shadow') }])
  out.push(['path', { d: M(MOUSTACHE), fill: col('shadow') }])
  out.push(['path', { d: M(JAW), stroke: col('shadow'), 'stroke-width': SW * 0.7 }])
  out.push(['path', { d: M(FACE), stroke: col('shadow'), 'stroke-width': SW }])
  // the shako: deep, with a c1 lit side and an accent badge
  out.push(['path', { d: M(HAT), fill: col('shadow'), stroke: col('shadow'), 'stroke-width': SW }])
  out.push(['path', { d: M('M9.75 2.75L10 5.75'), stroke: col('c1'), 'stroke-opacity': 0.8, 'stroke-width': 0.45, class: 'wm-shine' }])
  out.push(['path', { d: M(BADGE), fill: col('accent'), stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.35, class: 'wm-deco' }])
  return out
}
