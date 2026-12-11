// forge/hand/gloss/holi-splash.mjs — one bold colour splat: a lobed blob with three clean drips running down and two round
// droplets flying off (wm-s, they twinkle); no interior detail. The splat itself (wm-a) carries the spin. The earlier
// ragged splat with beaded tendrils and an inner splat was too busy at 24px.
import { parsePath, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, dilate, roundStrokeSet } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- kit: region sets lit by the gloss renderer itself (same vinyl mass, same carved light) ----------------
const f2 = v => Math.round(v * 100) / 100
const dedupe = r => r.filter((p, i) => { const q = r[(i + r.length - 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-3 })
const S = d => setOf(parsePath(d, 0.1).map(s => dedupe(s.pts)).filter(r => r.length > 2))
const disc = (x, y, r) => setOf([circle(x, y, r, 0.1)])
const bar = (pts, w) => roundStrokeSet(pts, w)
const U = (...s) => unionSets(s.filter(x => x && x.length))
const minus = (a, b, gap = 0) => differenceSets(a, gap ? dilate(b, gap) : b)
const rot = (p, c, deg) => { const a = deg * Math.PI / 180, x = p[0] - c[0], y = p[1] - c[1]; return [f2(c[0] + x * Math.cos(a) - y * Math.sin(a)), f2(c[1] + x * Math.sin(a) + y * Math.cos(a))] }
// one plate: region sets as fills, optional stroke paths (2.7u tubes), closed/open cutouts as path data or sets
// (ring vertices are nudged off the field's grid rows: a vertex exactly on a scanline flips its even-odd fill)
const nudge = set => set.map(r => r.map(p => [p[0] + 0.0031, p[1] + 0.0037]))
function lit(name, cls, fills, { lines = [], cuts = [] } = {}) {
  const F = fills.filter(s => s && s.length).map(nudge).map(set => ({ d: '', subs: set.map(r => ({ pts: r, closed: true })), set }))
  const P = lines.map((d, i) => ({ id: 'p' + i, d, plate: 'K', subs: parsePath(d) }))
  const C = cuts.map(c => typeof c === 'string' ? { d: c, subs: parsePath(c, 0.1) } : { d: '', subs: nudge(c).map(r => ({ pts: r, closed: true })) })
  const sk = { name, paths: P, fills: F, cutouts: C, lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: 'K', pathId: p.id }))), fillSet: U(...F.map(f => f.set)) }
  return gloss.render(sk).map(([t, a]) => [t, { ...a, class: cls }])
}

const LOBES = [[12, 10.5, 6.4], [6.9, 8.6, 2.6], [10.6, 4.4, 2.3], [16.6, 5.9, 2.5], [18.2, 11.4, 2.3], [5.6, 13.4, 2.2], [15.9, 15.2, 2.4]]
const DRIPS = [[8.5, 15.5, 19.25, 1.35], [12.25, 15.5, 21.25, 1.5], [15, 17, 18.6, 1.15]]
const DOTS = [[3, 4.6, 1.2], [21.1, 17.1, 1.05], [20.75, 3.75, 0.8]]

export default function render(icon) {
  const name = (icon && icon.name) || 'holi-splash'
  const splat = U(...LOBES.map(([x, y, r]) => disc(x, y, r)), ...DRIPS.flatMap(([x, y0, y1, r]) => [bar([[x, y0], [x, y1]], r * 1.2), disc(x, y1, r)]))
  return [
    ...lit(name, 'wm-a', [splat]),
    ...lit(name, 'wm-s', DOTS.map(([x, y, r]) => disc(x, y, r))),
  ]
}
