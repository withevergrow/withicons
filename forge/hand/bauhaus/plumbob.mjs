// forge/hand/bauhaus/plumbob.mjs — a floating crystal plumbob as a Bauhaus split body: a tall slim double pyramid
// (taller upper point) turned a little, four flat green facets (lime lit left, mid green, deep green shadow lower right)
// meeting at a centre ridge and a girdle, a cream highlight edge, and a small green sparkle beside it.
import { poly, seg2, star } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'

// green by default; the roles still take any palette (classic-green maps c2 lime, c1 mid, c3 deep, tint highlight)
const GREEN = { c1: '#2FB33A', c2: '#B6F24A', c3: '#0B6B1E', tint: '#E6FBD8' }
const tag = (cls, layers) => compose(layers, null).map(([t, a]) => {
  const m = /^var\(--with-bauhaus-(\w+), /.exec(a.fill || '')
  return [t, { ...a, ...(m && GREEN[m[1]] ? { fill: `var(--with-bauhaus-${m[1]}, ${GREEN[m[1]]})` } : {}), class: cls }]
})

export default function render() {
  const T = [12, 1.5], L = [6.25, 13.75], R = [17.75, 13.25], G = [13, 14.5], B = [12, 22.5]
  const f = pts => poly(pts, 0)
  return [
    ...tag('wm-k', [
      ['c2', f([T, L, G])],
      ['c1', f([T, G, R]), f([L, B, G])],
      ['c3', f([G, B, R])],
    ]),
    ...tag('wm-shine', [['tint', seg2(11.1, 4.5, 7.75, 12.5, 0.9)]]),
    ...tag('wm-deco', [['c1', poly(star(19.5, 4.5, 2.25, 0.75, 4, -90), 0)]]),
  ]
}
