// forge/hand/liquid/holi-splash.mjs: a burst of holi colour: a round clear-glass splat with three fingers of colour flung
// out of it, flying drops of coloured glass between them (wm-a, they spin) and accent beads off the long fingers (wm-s).
// The generated drawing was an amorphous blob with three loose dots and no clear subject.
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
const at = (r, a) => [12 + r * Math.cos(a * D), 12 + r * Math.sin(a * D)]
const P = p => r2(p[0]) + ' ' + r2(p[1])
// the splat: a soft round body
const splat = () => { const pts = []; for (let i = 0; i < 72; i++) { const a = i * 5; pts.push(at(5.9 + 0.45 * Math.cos(3 * a * D + 1) + 0.35 * Math.cos(7 * a * D + 2), a)) } return 'M' + pts.map(P).join('L') + 'Z' }
// fingers of colour flung out of it (angle, length)
const FINGERS = [[-62, 8.6], [70, 8.6], [188, 8.4]]
export default function render(icon) {
  const g = glass()
  g.piece(splat())
  for (const [a, r] of FINGERS) g.tube(`M${P(at(4, a))}L${P(at(r, a))}`, 'K')
  const DROPS = [[-62, 11.1, 1.15], [70, 11.1, 1.15], [188, 10.9, 1.15], [-5, 9.3, 1.6], [128, 9.3, 1.5], [242, 9.4, 1.5], [-118, 9.6, 1.2]]
  for (const [a, r, w] of DROPS) g.piece(E(...at(r, a).map(r2), w), w < 1.2 ? 'S' : 'A')
  return g.build((icon && icon.name) || 'holi-splash')
}
