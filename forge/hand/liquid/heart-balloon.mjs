// forge/hand/liquid/heart-balloon.mjs: a symmetric heart balloon in accent glass with the style's soft lens highlight,
// a tiny knot and a thin curved string. The generated heart was lopsided with a curl and a dripping tail (a melting drop).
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
const HEART = 'M12 16.75C6.5 14 3 10.5 3 6.75C3 3.75 5.25 1.75 8 1.75C9.75 1.75 11.25 2.5 12 4.5C12.75 2.5 14.25 1.75 16 1.75C18.75 1.75 21 3.75 21 6.75C21 10.5 17.5 14 12 16.75Z'
export default function render(icon) {
  const g = glass()
  g.piece(HEART, 'S')
  g.piece('M12 16L13.5 19H10.5Z', 'S')
  const out = g.build((icon && icon.name) || 'heart-balloon')
  out.push(['path', { d: 'M12 19.75C13 20.75 11 21.5 12.25 23', fill: 'none', stroke: col('c2'), 'stroke-width': 0.8, 'stroke-linecap': 'round' }])
  return out
}
