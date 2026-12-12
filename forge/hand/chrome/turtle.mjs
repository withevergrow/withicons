// forge/hand/chrome/turtle.mjs: a turtle in side view, drawn big. A bold chrome dome of a shell across the grid, a large
// gunmetal hexagon scute set into its crown with a curved side scute either side (all parted by seams), so the shell
// reads as a plate pattern; behind it in gunmetal a round head on a neck at the right with an eye, and four stout legs
// standing well apart in two pairs. The earlier shell, legs and head were small and merged (a bug at 24px). Painted with
// the style's own layer recipe.
import * as F from '../../styles/_chrome-field.mjs'
import { parsePath } from '../../kernel/geom.mjs'
import { layers, emit } from '../../styles/_chrome-core.mjs'

const S = 0.88, OX = -0.2, OY = -0.55, M0 = 0.7
const tf = p => [(p[0] - 12) * S + 12 + OX, (p[1] - 12) * S + 12 + OY]
const subs = d => parsePath(d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
const rings = d => subs(d).map(s => s.pts)
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)
const disc = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`

// the dome, flat underneath
const SHELL = 'M2.25 14.5C2.25 7.5 5.75 3.25 10.5 3.25C15.25 3.25 18.75 7.5 18.75 14.5Z'
// the hexagon scute on its crown, and the seams from its points out to the rim
const HEX = 'M9 6H12L13.75 9.25L12 12.5H9L7.25 9.25Z'
const SIDES = ['M3.25 12.75Q3.25 8.5 5.5 5.75L6.25 9.25L5.25 12.75Z', 'M17.75 12.75Q17.75 8.5 15.5 5.75L14.75 9.25L15.75 12.75Z']
// behind the shell: head and neck at the right, four legs, a tail at the left
const HEAD = disc(19.5, 10, 2.75)
const NECK = 'M17 14.5C17.25 12.5 18 11.25 19 10.5L21.25 12.5C20.5 13.75 19.75 14.5 19 15Z'
// four stout legs below the rim, in two pairs
const LEGS = [2.5, 6, 12.5, 16].map(x => `M${x} 13H${x + 2.75}V17.5A1.38 1.38 0 0 1 ${x + 1.38} 18.88A1.38 1.38 0 0 1 ${x} 17.5Z`)
const EYE = disc(20.25, 9.5, 0.7)

export default function render(icon) {
  const name = (icon && icon.name) || 'turtle'
  const fK = F.region(rings(SHELL), M0)
  const fAb = F.field(M0)
  for (const d of [HEAD, NECK, ...LEGS]) F.region(rings(d), M0, fAb)
  const eye = F.region(rings(EYE), M0)
  F.subtract(fAb, eye)
  // the scutes sit in front of the shell, parted by a seam
  const fAf = F.region(rings(HEX), M0)
  for (const d of SIDES) F.region(rings(d), M0, fAf)
  const gap = F.offset(F.copy(fAf), -0.4)
  const seam = F.intersect(F.copy(gap), fK)
  const K0 = F.subtract(F.copy(fK), gap)
  const Ab = fAb
  const sil = F.union(F.union(F.copy(fK), fAb), F.copy(fAf))
  const M = { T: {}, K: F.open(K0, 0.32), Af: F.open(F.copy(fAf), 0.32), Ab: F.open(Ab, 0.32), S: null, sil, txt: null, seam }
  const Ls = layers(M)
  for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}
