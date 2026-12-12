// forge/hand/liquid/wreath.mjs: a glass wreath: a clear glass ring whose edges are a run of pointed leaf tips all
// swept the same way round, with a groove marking where each leaf overlaps the next, three accent-glass berries at the
// top and a coloured-glass ribbon bow (wm-a) at the bottom. The generated drawing was an evenly scalloped ring that read
// as a cog or a badge.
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
const D = Math.PI / 180
const CY = 11
const at = (r, a) => [12 + r * Math.cos(a * D), CY + r * Math.sin(a * D)]
const P = p => r2(p[0]) + ' ' + r2(p[1])
const N = 11
// a leaf's profile along the ring: swells from its base to a point, then drops to the next leaf's base
const tip = u => { const k = 0.78; return u < k ? Math.sin(u / k * Math.PI / 2) ** 1.6 : (1 - u) / (1 - k) }
function ringPath() {
  const out = [], inn = []
  for (let i = 0; i <= 330; i++) {
    const a = i * 360 / 330, u = ((a / (360 / N)) % 1 + 1) % 1
    out.push(at(7.9 + 1.7 * tip(u), a - 90))
    inn.push(at(4.9 - 1 * tip((u + 0.5) % 1), a - 90))
  }
  return 'M' + out.map(P).join('L') + 'Z' + 'M' + inn.reverse().map(P).join('L') + 'Z'
}
export default function render(icon) {
  const g = glass()
  g.piece(ringPath(), 'K', true)
  // the overlaps: a short groove from each leaf tip back into the ring
  for (let i = 0; i < N; i++) {
    const a = -90 + (i + 0.78) * 360 / N
    g.cut(`M${P(at(8.7, a))}Q${P(at(7.7, a - 8))} ${P(at(6.7, a - 20))}`, 0.45)
  }
  for (const [a, r] of [[-116, 6.9], [-64, 6.9], [-90, 9.4]]) g.piece(E(...at(r, a).map(r2), 1.35), 'S')
  g.piece('M12 18.25L8.25 16C7.25 15.5 6.25 16.25 6.25 17.25V20C6.25 21 7.25 21.75 8.25 21.25Z', 'A', true)
  g.piece('M12 18.25L15.75 16C16.75 15.5 17.75 16.25 17.75 17.25V20C17.75 21 16.75 21.75 15.75 21.25Z', 'A', true)
  g.piece(E(12, 18.25, 1.6), 'A')
  return g.build((icon && icon.name) || 'wreath')
}
