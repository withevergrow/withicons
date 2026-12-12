// forge/hand/gothic/wifi-low.mjs — wifi at full wifi scale: the inner gold glass archivolt and the ruby jewel lit, the two
// outer pointed arches left as bare unglazed stone, so it reads as wifi with one bar (the generated one was a tiny arc + dot).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const RAD = Math.PI / 180
const f2 = v => Math.round(v * 100) / 100
const polar = (cx, cy, r, a) => [f2(cx + r * Math.cos(a * RAD)), f2(cy + r * Math.sin(a * RAD))]
function arcPts(cx, cy, r, a0, a1) {
  const n = Math.max(3, Math.ceil(Math.abs(a1 - a0) * RAD * r / 0.5)), out = []
  for (let k = 0; k <= n; k++) out.push(polar(cx, cy, r, a0 + (a1 - a0) * k / n))
  return out
}
// the same pointed (ogival) arc as wifi: two arcs struck from centres e either side
function ogive(cx, cy, r, a0 = -141, e = r * 0.2) {
  const R = r + e, aT = -180 + Math.acos(e / R) / RAD
  const left = arcPts(cx + e, cy, R, a0, aT)
  return [...left, ...left.slice(0, -1).reverse().map(([x, y]) => [f2(2 * cx - x), y])]
}

export default function render() {
  return paint([
    g.stone(g.stroke(ogive(12, 19.2, 11), 2.2), { thin: true, plate: 'deco' }),
    g.stone(g.stroke(ogive(12, 19.2, 7.2), 2.2), { thin: true, plate: 'deco' }),
    g.stone(g.stroke(ogive(12, 19.2, 3.5), 3), { thin: true }),
    g.glass(g.stroke(ogive(12, 19.2, 3.5), 1.25), 'c3', { outline: 0.34, glow: 0.34, glint: false }),
    g.gilt(g.circle(12, 19.2, 1.65), { glint: false }),
    g.glass(g.circle(12, 19.2, 0.95), 'c1', { outline: 0.25, glow: 0.3 }),
  ])
}
