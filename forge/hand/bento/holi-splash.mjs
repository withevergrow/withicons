// forge/hand/bento/holi-splash.mjs — an irregular paint splat (smooth closed curve through lobes of uneven reach), a second colour splashed inside it, six droplets flung out and a small star, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'holi-splash'

// glyph, on the 24 grid: an irregular paint splat (smooth closed curve through lobes of uneven reach), a second
// colour splashed inside it, six droplets flung out and a small star. Curves are Catmull-Rom through the points.
const smooth = pts => {
  const n = pts.length, P = i => pts[(i + n) % n]
  let d = `M${r2(P(0)[0])} ${r2(P(0)[1])}`
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2)
    d += `C${r2(p1[0] + (p2[0] - p0[0]) / 6)} ${r2(p1[1] + (p2[1] - p0[1]) / 6)} ${r2(p2[0] - (p3[0] - p1[0]) / 6)} ${r2(p2[1] - (p3[1] - p1[1]) / 6)} ${r2(p2[0])} ${r2(p2[1])}`
  }
  return d + 'Z'
}
const ring = (cx, cy, radii, rot = 0) => radii.map((r, i) => {
  const a = (i / radii.length) * Math.PI * 2 + rot
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
})
const SPLAT = smooth(ring(11.75, 12.25, [7.2, 4.9, 6.4, 4.6, 7.6, 5, 6.2, 4.4, 7, 4.8, 6.6, 4.5], -0.3))
const INNER = smooth(ring(12, 12, [3.6, 2.5, 3.3, 2.4, 3.8, 2.6, 3.2, 2.4], 0.4))
const DROPS = dot(20.25, 7.25, 1.1) + dot(21, 15.5, 0.85) + dot(15.75, 21.25, 1.05) + dot(6, 20.25, 0.9) + dot(2.75, 13.75, 1.1) + dot(5, 4.75, 0.8)
const STAR = 'M17.5 1.75C17.7 2.9 18 3.2 19.15 3.4C18 3.6 17.7 3.9 17.5 5.05C17.3 3.9 17 3.6 15.85 3.4C17 3.2 17.3 2.9 17.5 1.75Z'

export default function render() {
  const out = tile()
  shadow(out, SPLAT + DROPS)
  // the splat: accent, with the deep outline
  out.push(['path', { d: M(SPLAT), fill: col('shine') }])
  out.push(['path', { d: M(SPLAT), fill: col('accent'), 'fill-opacity': 0.85 }])
  out.push(['path', { d: M(SPLAT), stroke: col('shadow'), 'stroke-width': T.SW }])
  // a second colour splashed into the middle (A part: it turns)
  out.push(['path', { d: M(INNER), fill: col('c1'), class: 'wm-a' }])
  out.push(['path', { d: M(dot(10.9, 10.9, 0.9)), fill: col('tint'), class: 'wm-a' }])
  // droplets in c1 and the accent, and a star in the tint (S part: they twinkle)
  out.push(['path', { d: M(DROPS), fill: col('c1'), stroke: col('shadow'), 'stroke-width': T.SW * 0.55, class: 'wm-s' }])
  out.push(['path', { d: M(STAR), fill: col('tint'), stroke: col('shadow'), 'stroke-width': T.SW * 0.55, class: 'wm-s' }])
  return out
}
