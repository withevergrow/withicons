// forge/hand/gloss/hand-helping.mjs — two glossy hands reaching for each other: an open hand palm up from the lower left
// and a second hand reaching down from the upper right (the same vinyl hand as hand-heart, turned half a turn), so the
// helping gesture reads at once. The generated drawing was a single wedge with a hook that read as a glove or a hairdryer.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- the gloss kit: a skeleton (tubes, fills, cutouts) inflated and lit by the style's own renderer ----
// fills may be path data or ready region sets ({ set })
function prep(name, paths, fills = [], cutouts = []) {
  const P = paths.map((p, i) => ({ id: `p${i}`, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const F = fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.set.map(r => ({ pts: r, closed: true })), set: f.set }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(s => s.pts)) }
  })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return {
    name, paths: P, fills: F, cutouts: C,
    lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: F.length ? unionSets(F.map(f => f.set)) : [],
  }
}
// one part: tubes (2.7u, the style's weight), fills and cutouts -> lit nodes tagged with the part's motion class
const draw = (name, cls, { paths = [], fills = [], cuts = [] }) =>
  gloss.render(prep(name, paths.map(d => ({ d, plate: 'K' })), fills, cuts)).map(([t, a]) => [t, { ...a, class: cls }])
const f2 = v => Math.round(v * 100) / 100
const rr = (x0, y0, x1, y1, r) => `M${f2(x0 + r)} ${y0}H${f2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${f2(y0 + r)}V${f2(y1 - r)}A${r} ${r} 0 0 1 ${f2(x1 - r)} ${y1}H${f2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${f2(y1 - r)}V${f2(y0 + r)}A${r} ${r} 0 0 1 ${f2(x0 + r)} ${y0}Z`
const circ = (cx, cy, r) => `M${f2(cx + r)} ${cy}A${r} ${r} 0 1 1 ${f2(cx - r)} ${cy}A${r} ${r} 0 1 1 ${f2(cx + r)} ${cy}Z`

// the open hand of hand-heart / hand-coins: a cuff, a palm with the thumb pad on top, fingers curling up to the right
const CUFF = 'M2 14 A1.25 1.25 0 0 1 4.5 14 V20.5 A1.25 1.25 0 0 1 2 20.5 Z'
const PALM = 'M6.4 13.25 H10.75 C12.35 13.25 13.5 14.2 13.8 15.4 L17.7 12.85 C18.9 12.05 20.6 12.4 21.35 13.55 C22 14.6 21.75 15.9 20.9 16.6 L15.4 20.9 C14.5 21.55 13.5 21.9 12.4 21.9 H6.4 A1 1 0 0 1 5.4 20.9 V14.25 A1 1 0 0 1 6.4 13.25 Z'
const THUMB = 'M8.25 17.75 H11.75 C12.9 17.75 13.75 17 13.9 15.9'
// half a turn about (12, 12): every coordinate pair x y -> 24-x 24-y (arc flags and radii unchanged)
const turn = d => d.replace(/([MLHVCA])([^MLHVCAZ]*)/g, (_, c, args) => {
  const v = args.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  if (c === 'H' || c === 'V') return c + v.map(x => f2(24 - x)).join(' ')
  if (c === 'A') { const o = []; for (let i = 0; i < v.length; i += 7) o.push(...v.slice(i, i + 5), f2(24 - v[i + 5]), f2(24 - v[i + 6])); return c + o.join(' ') }
  return c + v.map(x => f2(24 - x)).join(' ')
})
export default function render(icon) {
  const n = (icon && icon.name) || 'hand-helping'
  return [
    ...draw(n, 'wm-k', { fills: [CUFF, PALM], cuts: [THUMB] }),
    ...draw(n, 'wm-k', { fills: [turn(CUFF), turn(PALM)], cuts: [turn(THUMB)] }),
  ]
}
