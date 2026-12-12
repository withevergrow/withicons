// forge/hand/liquid/firecracker-string.mjs: a string of firecrackers: a sagging clear-glass cord with three small
// cylindrical crackers of coloured glass hanging from it, each with grooved end bands and a thin fuse below, and a spark of
// accent glass (wm-s, it flickers) at the last fuse. The generated drawing read as icicles or slime dripping from a bar.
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
export default function render(icon) {
  const g = glass()
  g.tube('M2 3Q12 7 22 3', 'K')
  const C = [[5, 4.25, 9], [12, 5.25, 9], [19, 4.25, 8.5]]
  for (const [x, y, h] of C) {
    g.piece(RR(x - 2.1, y, 4.2, h, 1.4), 'A', true)
    g.cut(RR(x - 1.4, y + 1.6, 2.8, 0.8, 0.4))
    g.cut(RR(x - 1.4, y + h - 2.4, 2.8, 0.8, 0.4))
  }
  g.piece('M19.25 16.25L20.15 18.1L22.1 18.35L20.65 19.7L21.05 21.75L19.25 20.7L17.45 21.75L17.85 19.7L16.4 18.35L18.35 18.1Z', 'S', true)
  const out = g.build((icon && icon.name) || 'firecracker-string')
  out.push(['path', { d: 'M5 13.5Q6 15 5.25 16.5M12 14.5Q13 16 12.25 17.5M19 13Q19.75 14.25 19.25 15.75', fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.6, 'stroke-width': 0.75, 'stroke-linecap': 'round' }])
  return out
}
