// forge/hand/anime/lasso.mjs - a cowboy rope lasso: a thick gold rope loop tilted across the top, a chunky knot (honda)
// at its lower left and a wavy tail trailing down, with twist ticks along the rope so it reads as rope, not a selection tool.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const CX = 13.2, CY = 8.4, RX = 8.2, RY = 5, DEG = -8
const onLoop = (t, d = 0) => {
  const a = t * Math.PI / 180, r = DEG * Math.PI / 180
  const x = (RX + d) * Math.cos(a), y = (RY + d) * Math.sin(a)
  return [CX + x * Math.cos(r) - y * Math.sin(r), CY + x * Math.sin(r) + y * Math.cos(r)]
}
export default function render(icon) {
  const loop = k.cut(k.ellipse(CX, CY, RX + 1.2, RY + 1.2, DEG), k.ellipse(CX, CY, RX - 1.2, RY - 1.2, DEG))
  const tail = k.stroke(k.curve([[6.4, 13], [5.6, 16.2], [8.2, 18.2], [7.2, 21.4]]), 2.3)
  const knot = k.rot(k.rr(4.2, 11, 8.8, 14.6, 1.6), -25, 6.5, 12.8)
  const ticks = []
  for (let t = -150; t <= 140; t += 26) {
    if (t > 110 && t < 160) continue
    ticks.push([onLoop(t - 5, -0.85), onLoop(t + 5, 0.85)])
  }
  const tailTicks = [[[5.1, 15.6], [7.1, 15.9]], [[6.8, 17.9], [8.9, 17.6]]]
  const ops = [
    k.surf(tail, 'c3', { shine: 'none' }),
    k.surf(loop, 'c3', { shineSize: 0.7 }),
    k.ink([...ticks, ...tailTicks], { w: 0.55, taper: false, shift: 0, role: 'accent', op: 0.85 }),
    k.surf(knot, 'c3', { shine: 'none', ol: 0.45 }),
    k.ink([[[5.3, 12.4], [7.9, 13.6]]], { w: 0.55, taper: false, shift: 0 }),
  ]
  return compose(ops, { seed: icon.name })
}
