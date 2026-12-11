// forge/hand/liquid/mistletoe.mjs: a glass mistletoe sprig hanging from a short stem: two pairs of oval leaves (a small
// pair of leaves on each of two nodes, splaying out) with clear gaps between them and three round accent-glass berries (wm-s) at the
// foot of the sprig. The generated drawing was overlapping blobs and triangles that massed together at 24px.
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
// an oval leaf from its base (bx, by) to its tip (tx, ty), w its half-width
const leaf = (bx, by, tx, ty, w) => {
  const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy), nx = -dy / L * w * 1.33, ny = dx / L * w * 1.33
  const P = (x, y) => `${r2(x)} ${r2(y)}`
  return `M${P(bx, by)}C${P(bx + dx * 0.2 + nx, by + dy * 0.2 + ny)} ${P(bx + dx * 0.85 + nx, by + dy * 0.85 + ny)} ${P(tx, ty)}` +
    `C${P(bx + dx * 0.85 - nx, by + dy * 0.85 - ny)} ${P(bx + dx * 0.2 - nx, by + dy * 0.2 - ny)} ${P(bx, by)}Z`
}
export default function render(icon) {
  const g = glass()
  g.tube('M12 1.5V15.5', 'K')
  g.piece(leaf(11.5, 6.25, 3.5, 4, 2.4), 'A')
  g.piece(leaf(12.5, 6.25, 20.5, 4, 2.4), 'A')
  g.piece(leaf(11.5, 11, 3.75, 14.25, 2.5), 'A')
  g.piece(leaf(12.5, 11, 20.25, 14.25, 2.5), 'A')
  g.piece(E(9.4, 17.75, 1.75), 'S')
  g.piece(E(14.6, 17.75, 1.75), 'S')
  g.piece(E(12, 21.6, 1.75), 'S')
  return g.build((icon && icon.name) || 'mistletoe')
}
