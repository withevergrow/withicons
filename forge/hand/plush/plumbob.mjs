// forge/hand/plush/plumbob.mjs: a stuffed felt plumbob, a tall slim double pyramid turned a little: lit lime upper-left facet, mid green faces and a deep green lower-right facet split by a stitched ridge and girdle, a shine edge and a twinkle.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

// green by default: each role keeps its variable, only the fallback hex turns green
const GREEN = { ink: '#173A1E', c1: '#2FB33A', c2: '#C8F56A', c3: '#0F6B22', c4: '#7EE05A' }
const T = [12, 1.5], L = [6, 13.75], C = [11, 14.75], R = [18, 13.25], B = [12, 22.5]

export default function render(icon) {
  const P = ctxOf(icon)
  const gem = P.poly([T, L, B, R], [0.6, 0.9, 0.6, 0.9])
  const pieces = [
    P.felt('c1', gem, { part: 'K', stitch: false, hi: false }),
    P.flat('c4', P.clip(P.poly([T, L, C]), gem), { part: 'K' }),
    P.flat('c3', P.clip(P.poly([C, R, B]), gem), { part: 'K', op: 0.9 }),
    P.thread([[[11.3, 4], [7.6, 12.6]]], { w: 0.8, role: 'c2', part: 'K' }),
    P.flat('shine', P.poly([[11.6, 3.6], [9, 10.2], [10.4, 10.8]], 0.2), { part: 'K', op: 0.35 }),
    P.thread([[[7.8, 15.4], [10.6, 19.6]]], { w: 0.55, role: 'c2', op: 0.7, part: 'K' }),
    P.thread([[[12, 2.75], C, [12, 21.25]], [L, C, R]], { w: 0.55, role: 'ink', op: 0.55, part: 'K' }),
    P.flat('c2', P.star(19, 5, 2.2, 0.75, 4, 0.2), { part: 'deco' }),
    P.flat('c2', P.star(5.2, 19.2, 1.4, 0.5, 4, 0.15), { part: 'deco', op: 0.85 }),
  ]
  const out = compose(restoreParts(pieces, icon), icon)
  const fix = s => typeof s === 'string' ? s.replace(/var\(--with-plush-(ink|c1|c2|c3|c4), #[0-9A-F]{6}\)/g, (m, r) => `var(--with-plush-${r}, ${GREEN[r]})`) : s
  return out.map(([t, a]) => [t, Object.fromEntries(Object.entries(a).map(([k, v]) => [k, fix(v)]))])
}
