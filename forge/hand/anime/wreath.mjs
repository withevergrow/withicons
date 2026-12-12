// forge/hand/anime/wreath.mjs - a round green wreath of pointed leaves with clusters of red berries and a red bow
// tied at the bottom.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c4: '#3FAE5A', accent: '#E8352E', c3: '#FFC233' }
export default function render(icon) {
  const R = 7.4, cx = 12, cy = 11.4
  const leaves = []
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 + 10) * Math.PI / 180, b = a + 0.55
    const p0 = [cx + R * Math.cos(a), cy + R * Math.sin(a)], p1 = [cx + R * Math.cos(b) * 1.05, cy + R * Math.sin(b) * 1.05]
    leaves.push(k.lens(p0[0] - (p1[0] - p0[0]) * 0.6, p0[1] - (p1[1] - p0[1]) * 0.6, p1[0] + (p1[0] - p0[0]) * 0.7, p1[1] + (p1[1] - p0[1]) * 0.7, 1.5))
  }
  const berries = k.join(k.circle(6.4, 7, 0.95), k.circle(7.8, 5.8, 0.85), k.circle(17.6, 7, 0.95), k.circle(16.2, 5.8, 0.85), k.circle(4.8, 13.4, 0.9), k.circle(19.2, 13.4, 0.9))
  const ops = [
    k.surf(k.ring(cx, cy, 8.6, 5.2), 'c4', { shine: 'none' }),
    k.surf(k.join(...leaves), 'c4', { shine: 'none', shade: 0.6 }),
    k.surf(berries, 'accent', { part: 'a', shine: 'dot' }),
    k.surf(k.join(k.path('M12 19 L8.4 22 L7.6 20.6 Z'), k.path('M12 19 L15.6 22 L16.4 20.6 Z')), 'accent', { shine: 'none' }),
    k.surf(k.join(k.ellipse(9.2, 18, 2.6, 1.6, -20), k.ellipse(14.8, 18, 2.6, 1.6, 20)), 'accent', { shine: 'none' }),
    k.surf(k.circle(12, 18.8, 1.15), 'accent', { shine: 'dot' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
