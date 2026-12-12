// forge/hand/anime/cctv.mjs - a security camera on a wall mount: a cream box body angled slightly down to the left with
// a big dark round lens (sky glass, white glint) on its front, a red rec light, and a jointed arm to a wall plate.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#FFF5EC', c2: '#3A3560', c3: '#FF5D78', c4: '#8C9ACB' }
export default function render(icon) {
  const ops = [
    k.surf(k.rr(19.2, 9.6, 22, 20.4, 1.1), 'c4', { shine: 'none', shade: 0.6 }),
    k.tube([[[15.4, 10.4], [15.4, 15], [19.2, 15]]], 'c4', { w: 1.6 }),
    k.surf(k.rot(k.rr(5.4, 4.6, 18.6, 11.4, 2), -14, 12, 8), 'c1', { shineSize: 0.85 }),
    k.surf(k.rot(k.rr(4.4, 3.6, 18.2, 5.4, 0.9), -14, 12, 8), 'c4', { shine: 'none', shade: 0.4 }),
    k.paint(k.circle(16.2, 6.2, 0.75), 'c3'),
    k.surf(k.circle(6.4, 10.4, 3.5), 'c2', { shine: 'none', shade: 0.4 }),
    k.surf(k.circle(6.4, 10.4, 1.9), 'c1', { shine: 'none', shade: 0, ol: 0.3, cast: false, role: 'edge' }),
    k.paint(k.circle(6.4, 10.4, 0.85), 'c2'),
    k.shine(k.circle(5.5, 9.5, 0.55)),
  ]
  return compose(ops, { seed: icon.name, hex })
}
