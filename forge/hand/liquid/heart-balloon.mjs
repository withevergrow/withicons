// forge/hand/liquid/heart-balloon.mjs: a symmetric heart balloon in accent glass with the style's soft lens highlight,
// a tiny knot and a thin curved string. The generated heart was lopsided with a curl and a dripping tail (a melting drop).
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
const HEART = 'M12 17C6 13.5 2.75 10.25 2.75 6.5C2.75 3.75 4.75 1.75 7.5 1.75C9.5 1.75 11.25 3 12 5.5C12.75 3 14.5 1.75 16.5 1.75C19.25 1.75 21.25 3.75 21.25 6.5C21.25 10.25 18 13.5 12 17Z'
export default function render(icon) {
  const g = glass()
  g.piece(HEART, 'S')
  g.piece('M12 16L13.5 19H10.5Z', 'S')
  // the balloon is the whole icon (wm-k), not a badge; drop the unused clear-glass gradient
  const out = g.build((icon && icon.name) || 'heart-balloon').map(n => n[0] === 'defs'
    ? ['defs', {}, n[2].filter(gr => !/-0$/.test(gr[1].id))]
    : n[1].class === 'wm-s' ? [n[0], { ...n[1], class: 'wm-k' }] : n)
  out.push(['path', { d: 'M12 19.75C13 20.75 11 21.5 12.25 23', fill: 'none', stroke: col('c2'), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }])
  return out
}
