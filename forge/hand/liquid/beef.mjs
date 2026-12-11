// forge/hand/liquid/beef.mjs: a clear glass steak: a rounded cut with a coloured-glass fat edge (wm-a) along its top,
// a round bone eye and one marbling groove. The generated drawing was a swirl with a spiral (a snail shell or a roll).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, roundStrokeSet } from '../../kernel/bool.mjs'
import * as F from '../../styles/_liquid-field.mjs'
import { build, col } from '../../styles/_liquid-core.mjs'

const r2 = n => Math.round(n * 100) / 100
// Same glass model and light as the generator (_liquid-core.mjs); only the geometry is drawn here, on the 24 grid.
// piece(d): d is where the glass should end; the model grows a tube (K 2.6u, A 2.3u, S 2.2u, after its 0.88 scale)
// along a ring, so the ring is d pulled in by half a tube
// (whole: d itself is the fill too, sharp tips and all, and a groove cut inside a coloured piece clears it).
// tube(d): a centre line grown into a tube. cut(d, w): a groove w wide cut through K (and through A where it lies
// inside an A piece).
const PULL = { K: 1.48, A: 1.31, S: 1.25 }
function glass() {
  const lines = [], fills = [], cutouts = []
  const subs = set => set.map(r => ({ pts: r, closed: true }))
  // outline points at least 0.03 apart (the boolean ops reject near-zero segments)
  const ring = pts => pts.filter((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.03 })
  return {
    piece(d, plate = 'K', whole = false) {
      const full = setOf(parsePath(d, 0.04).map(s => ring(s.pts)))
      // pulled in on the distance field (robust where the outline curves tighter than the pull); a part thinner
      // than a tube is pulled in less, so it keeps a spine (and comes out a little fuller than d)
      const fd = F.region(full, PULL[plate] + 0.6)
      let deep = 0
      for (let i = 0; i < fd.length; i++) if (fd[i] < deep) deep = fd[i]
      const set = F.trace(F.offset(fd, Math.min(PULL[plate], -deep - 0.3)), 0.01, 0.02)
      if (!set.length) return
      const f = whole ? full : set
      for (const r of set) lines.push({ pts: r, closed: true, plate, pathId: 'p' })
      fills.push({ subs: subs(f), set: f })
    },
    tube(d, plate = 'K') { for (const s of parsePath(d, 0.04)) lines.push({ pts: s.pts, closed: s.closed, plate, pathId: 't' }) },
    cut(d, w) { for (const s of parsePath(d, 0.04)) cutouts.push({ subs: s.closed ? [s] : subs(roundStrokeSet(s.pts, w)) }) },
    build(name) { return build({ name, paths: [], lines, fills, cutouts }) || [] },
  }
}
const E = (cx, cy, rx, ry = rx) => `M${r2(cx - rx)} ${r2(cy)}A${rx} ${ry} 0 1 0 ${r2(cx + rx)} ${r2(cy)}A${rx} ${ry} 0 1 0 ${r2(cx - rx)} ${r2(cy)}Z`
const RR = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
const STEAK = 'M4.5 7.5C7 4 12.5 3.75 16.5 4.5C20.5 5.25 22 8.5 21.25 12C20.5 16 17.5 17.25 15 18.75C12 20.5 8 21 5 19C2 17 1.75 11.25 4.5 7.5Z'
export default function render(icon) {
  const g = glass()
  g.piece(STEAK)
  g.tube('M4.75 8.75C7 5.5 12.25 5.25 16.25 6C19.25 6.5 20.25 9 20 11.5', 'A')
  g.cut(E(15.25, 12.25, 2.1), 0)
  g.cut('M5.5 15.5C7.5 13 9 16.5 11.5 14', 0.75)
  return g.build((icon && icon.name) || 'beef')
}
