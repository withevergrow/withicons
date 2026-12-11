// forge/hand/pastel/shrimp.mjs — the pastel shrimp: a curled C-shaped peach body tapering from a big head to a blush tail fan, ink segment lines across the back, a dark eye, two long sweeping antennae and little legs inside the curl.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


const RAD = Math.PI / 180
const r2 = v => Math.round(v * 100) / 100
// a tapered arc band: centre (cx, cy), radius r, from angle a0 (half-width w0) to a1 (half-width w1)
function taper(cx, cy, r, a0, a1, w0, w1, n = 24) {
  const o = [], i = []
  for (let k = 0; k <= n; k++) {
    const t = k / n, a = (a0 + (a1 - a0) * t) * RAD, w = w0 + (w1 - w0) * t
    o.push([r2(cx + (r + w) * Math.cos(a)), r2(cy + (r + w) * Math.sin(a))])
    i.push([r2(cx + (r - w) * Math.cos(a)), r2(cy + (r - w) * Math.sin(a))])
  }
  return Prim.path('M' + [...o, ...i.reverse()].map(p => p.join(' ')).join(' L') + ' Z')
}
const at = (cx, cy, r, a) => [r2(cx + r * Math.cos(a * RAD)), r2(cy + r * Math.sin(a * RAD))]

export default function render(icon) {
  const { circle, seg2, stroke, poly, unite, join } = Prim
  const cx = 11, cy = 12.5, r = 5.75
  // head at the top right, curling counter-clockwise round the left to the tail at the bottom right
  const body = unite(taper(cx, cy, r, -40, -300, 3.6, 1.6), circle(...at(cx, cy, r, -40), 3.6))
  const segs = join(...[-105, -140, -175, 150, 120, 90].map(a => seg2(...at(cx, cy, r + 2.6, a), ...at(cx, cy, r + 0.2, a), 0.95)))
  const legs = join(...[-110, -150, 170, 135].map(a => seg2(...at(cx, cy, r - 2.2, a), ...at(cx, cy, r - 3.6, a + 8), 0.9)))
  const [tx, ty] = at(cx, cy, r, -300)
  const fan = unite(poly([[tx - 0.5, ty + 0.25], [tx + 4.5, ty - 2.5], [tx + 4.25, ty + 1.75]], 0.9), poly([[tx - 0.5, ty + 0.5], [tx + 2.5, ty + 4.25], [tx + 4.75, ty + 2]], 0.9))
  const E = entriesOf([
    ['peach.flat@K', stroke('M16 6 C17.5 3.5 19.5 2.5 22 2.5', 1.1), stroke('M16.75 7.25 C18.75 5.5 20.5 5.25 22.25 6', 1.1)],
    ['blush@K', fan],
    ['peach@K', body],
    ['ink@K', segs, legs],
    ['ink@K', circle(14.75, 7.5, 0.95)],
  ], icon)
  return finish(E, ['peach', 'blush'])
}
