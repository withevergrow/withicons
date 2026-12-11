// forge/hand/anime/jalebi.mjs - a thick, syrup-glazed orange jalebi coil filling the canvas, with wet white glints
// along the loops.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c3: '#FFA024', accent: '#D2560A' }
export default function render(icon) {
  const pts = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120, a = -Math.PI / 2 + t * Math.PI * 4.4, r = 1.6 + t * 7.2
    pts.push([12 + r * Math.cos(a), 12.2 + r * Math.sin(a)])
  }
  const ops = [
    k.tube([pts], 'c3', { w: 2.6 }),
    k.shine(k.join(k.lens(5, 10.6, 6.6, 7, 0.5), k.lens(8.6, 11.8, 9.4, 9.8, 0.4), k.circle(15.4, 5.4, 0.55), k.circle(17.6, 15.6, 0.45))),
    k.sparkleAt(20.4, 3.8, 1.6, { mx: -1, my: 1 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
