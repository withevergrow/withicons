// forge/hand/liquid/dhak.mjs: a dhak lying on its side: a clear glass barrel with two coloured-glass ellipse heads at its
// ends (wm-a), three lacing zigzags grooved across the belly, and two crossed drumsticks floating clear above it.
// The generated drawing was a barrel with a messy X lacing and a tuft on top, muddy at 24px.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, erode, roundStrokeSet } from '../../kernel/bool.mjs'
import { build, col } from '../../styles/_liquid-core.mjs'

const r2 = n => Math.round(n * 100) / 100
// Same glass model and light as the generator (_liquid-core.mjs); only the geometry is drawn here, on the 24 grid.
// piece(d): d is where the glass should end; the model grows a tube (K 2.6u, A 2.3u, S 2.2u, after its 0.88 scale)
// along a ring, so the ring is d pulled in by half a tube. tube(d): a centre line grown into a tube. cut(d, w): a
// groove w wide cut through K (and through A where it lies inside an A piece).
const PULL = { K: 1.48, A: 1.31, S: 1.25 }
function glass() {
  const lines = [], fills = [], cutouts = []
  const subs = set => set.map(r => ({ pts: r, closed: true }))
  return {
    piece(d, plate = 'K') {
      const set = erode(setOf(parsePath(d, 0.04).map(s => s.pts)), PULL[plate])
      for (const r of set) lines.push({ pts: r, closed: true, plate, pathId: 'p' })
      fills.push({ subs: subs(set), set })
    },
    tube(d, plate = 'K') { for (const s of parsePath(d, 0.04)) lines.push({ pts: s.pts, closed: s.closed, plate, pathId: 't' }) },
    cut(d, w) { for (const s of parsePath(d, 0.04)) cutouts.push({ subs: s.closed ? [s] : subs(roundStrokeSet(s.pts, w)) }) },
    build(name) { return build({ name, paths: [], lines, fills, cutouts }) || [] },
  }
}
const E = (cx, cy, rx, ry = rx) => `M${r2(cx - rx)} ${r2(cy)}A${rx} ${ry} 0 1 0 ${r2(cx + rx)} ${r2(cy)}A${rx} ${ry} 0 1 0 ${r2(cx - rx)} ${r2(cy)}Z`
const RR = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
export default function render(icon) {
  const g = glass()
  g.piece('M4.5 10.75C9 8.75 15 8.75 19.5 10.75V20.25C15 22.25 9 22.25 4.5 20.25Z')
  g.piece(E(4.5, 15.5, 2.25, 5.25), 'A')
  g.piece(E(19.5, 15.5, 2.25, 5.25), 'A')
  g.cut('M7.75 11.75L9.25 19.25L10.75 11.75L12.25 19.25L13.75 11.75L15.25 19.25L16.75 11.75', 0.7)
  g.tube('M5.5 2.5L15.5 7.75', 'K')
  g.tube('M18.5 2.5L8.5 7.75', 'K')
  return g.build((icon && icon.name) || 'dhak')
}
