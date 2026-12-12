// forge/hand/anime/plumbob.mjs - a floating green crystal in anime cel shading: a tall slim double pyramid turned a
// little, lime lit upper-left facet, mid green faces, a deep green lower-right facet, ink ridge and girdle, a white
// edge glint and a sparkle.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c4: '#34BF55', tint: '#B4F25A', shadow: '#0F6431' }
export default function render(icon) {
  const T = [12, 1.6], B = [12, 22.4], L = [6.4, 14], R = [17.6, 14], F = [11, 14.9]
  const gem = k.poly([T, R, B, L], [0.45, 0.6, 0.45, 0.6])
  const f = pts => k.clip(k.poly(pts), gem)
  return compose([
    k.surf(gem, 'c4', { shine: 'none', shade: 0 }),
    k.paint(f([T, F, L]), 'tint'),
    k.paint(f([L, F, B]), 'shadow', { op: 0.32 }),
    k.paint(f([F, R, B]), 'shadow', { op: 0.7 }),
    k.paint(f([T, R, [15.6, 9.4], F]), 'tint', { op: 0.22 }),
    k.ink([[T, F, B], [L, F, R]], { w: 0.55, taper: false, shift: 0 }),
    k.shine(k.seg(10.9, 4.4, 8, 11.6, 0.7)),
    k.sparkleAt(19.4, 5.6, 1.8, { role: 'c3' }),
  ], { seed: icon.name, hex })
}
