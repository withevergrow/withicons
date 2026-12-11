// forge/hand/gothic/plumbob.mjs: a floating emerald crystal, a slim double pyramid in a gilt bezel with the upper half
// taller; four leaded glass facets split by the centre ridge and the girdle, lime-lit on the left, deep green on the right.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint, setDefaults } from '../../styles/_gothic-paint.mjs'

const T = [12, 1.5], B = [12, 22.5], L = [5.9, 13.4], R = [18.1, 13.4], M = [11.1, 14.5]

export default function render() {
  // vivid green by default (lime light, mid green, deep green); palettes still recolour c4 / c3
  setDefaults({ c4: '#2BAE45', c3: '#B8E04A' })
  try {
    const all = g.poly([T, R, B, L])
    const inner = g.shrink(all, 0.85)
    const facet = pts => g.inter(g.poly(pts), inner)
    return paint([
      g.gilt(all, { thin: true, glint: false, outline: 0.42 }),
      g.glass(facet([T, M, L]), 'c4', { outline: 0.3, glow: 0.55, dark: 0.12, glint: false }),
      g.glass(facet([T, R, M]), 'c4', { outline: 0.3, glow: 0.12, dark: 0.3, deep: 0.18, glint: false }),
      g.glass(facet([L, M, B]), 'c4', { outline: 0.3, glow: 0.25, dark: 0.25, deep: 0.08, glint: false }),
      g.glass(facet([M, R, B]), 'c4', { outline: 0.3, glow: 0.05, dark: 0.4, deep: 0.42, glint: false }),
      g.glass(g.inter(g.poly([[12, 3.4], [10.9, 13.3], [7.9, 12.9]]), g.shrink(all, 1.4)), 'c3', { outline: 0, glow: 0.4, dark: 0, glint: false }),
      g.shine(g.stroke([[11.6, 4.3], [8.5, 11.7]], 0.45), { op: 0.85 }),
    ].flat(Infinity).filter(Boolean))
  } finally { setDefaults(null) }
}
