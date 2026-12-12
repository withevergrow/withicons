// forge/hand/bento/champagne-toast.mjs — two flutes leaning in towards each other with a clear gap between the rims, bowls filled with wine, straight stems and feet, and a single spark above, on the house bento tile (replaces the generated drawing, which read badly at 24px).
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

const NAME = 'champagne-toast'

// glyph, on the 24 grid: two flutes leaning in towards each other with a clear gap between the rims, bowls filled
// with wine, straight stems and feet, and a single spark above. Each flute is drawn upright about its foot and
// rotated about it here (baked geometry, rounded to 2 decimals).
const flute = (fx, fy, deg) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const P = (x, y) => `${r2(fx + x * c - y * s)} ${r2(fy + x * s + y * c)}`
  return {
    bowl: `M${P(-2.6, -16)}L${P(2.6, -16)}C${P(2.7, -12)} ${P(2.1, -9)} ${P(0, -8)}C${P(-2.1, -9)} ${P(-2.7, -12)} ${P(-2.6, -16)}Z`,
    wine: `M${P(-2.62, -13)}L${P(2.62, -13)}C${P(2.5, -10.8)} ${P(1.9, -8.9)} ${P(0, -8)}C${P(-1.9, -8.9)} ${P(-2.5, -10.8)} ${P(-2.62, -13)}Z`,
    stem: `M${P(0, -8)}L${P(0, -0.5)}M${P(-2.6, 0)}L${P(2.6, 0)}`,
    lit: `M${P(-1.6, -15)}L${P(-1.7, -11.5)}`,
  }
}
const L = flute(6, 21.25, 9), R = flute(18, 21.25, -9)
const SPARK = 'M12 1.5C12.25 3 12.6 3.4 13.9 3.65C12.6 3.9 12.25 4.3 12 5.8C11.75 4.3 11.4 3.9 10.1 3.65C11.4 3.4 11.75 3 12 1.5Z'

export default function render() {
  const out = tile()
  shadow(out, L.bowl + R.bowl + L.stem + R.stem)
  for (const F of [L, R]) {
    out.push(['path', { d: M(F.stem), stroke: col('shadow'), 'stroke-width': T.SW }])
    out.push(['path', { d: M(F.bowl), fill: col('shine') }])
    out.push(['path', { d: M(F.bowl), fill: col('c1'), 'fill-opacity': 0.18 }])
    out.push(['path', { d: M(F.wine), fill: col('accent'), 'fill-opacity': 0.85 }])
    out.push(['path', { d: M(F.lit), stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.5, class: 'wm-shine' }])
    out.push(['path', { d: M(F.bowl), stroke: col('shadow'), 'stroke-width': T.SW }])
  }
  // the spark (S part: it twinkles above the toast)
  out.push(['path', { d: M(SPARK), fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.3, class: 'wm-s' }])
  return out
}
