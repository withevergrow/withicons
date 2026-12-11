// forge/hand/liquid/dholak.mjs: a dholak on its side, tilted: one long clear-glass barrel that swells in the middle and
// tapers to two distinct coloured-glass heads (wm-a), with three bold lacing grooves across the belly. Longer, tilted
// and without sticks, so it stays apart from the dhak. The generated drawing collapsed into ovals and X lacing at 24px.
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
const rot = (pts, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [12 + (x - 12) * c - (y - 12) * s, 12 + (x - 12) * s + (y - 12) * c]) }
const P = p => r2(p[0]) + ' ' + r2(p[1])
// a path of absolute M/L/C/Z points, rotated about the centre
const turn = (cmds, deg) => cmds.map(([c, ...n]) => c + rot(Array.from({ length: n.length / 2 }, (_, i) => [n[2 * i], n[2 * i + 1]]), deg).map(P).join(' ')).join('')
const ell = (cx, cy, rx, ry, deg) => { const pts = []; for (let i = 0; i < 48; i++) { const t = i / 48 * Math.PI * 2; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]) } return 'M' + rot(pts, deg).map(P).join('L') + 'Z' }
const T = -22
export default function render(icon) {
  const g = glass()
  g.piece(turn([['M', 2.75, 8.5], ['C', 8, 4.25, 16, 4.25, 21.25, 8.5], ['L', 21.25, 15.5], ['C', 16, 19.75, 8, 19.75, 2.75, 15.5], ['Z']], T))
  g.piece(ell(2.75, 12, 1.9, 4.4, T), 'A')
  g.piece(ell(21.25, 12, 1.9, 4.4, T), 'A')
  g.cut(turn([['M', 7.25, 8], ['L', 9.25, 16]], T), 1)
  g.cut(turn([['M', 11, 7.25], ['L', 13, 16.75]], T), 1)
  g.cut(turn([['M', 14.75, 8], ['L', 16.75, 16]], T), 1)
  return g.build((icon && icon.name) || 'dholak')
}
