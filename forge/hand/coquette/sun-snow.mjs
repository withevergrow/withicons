// forge/hand/coquette/sun-snow.mjs — a small gold sun with gold rays at the top-left, overlapped by a larger blush satin
// snowflake (six arms with V branches and a pearl centre) at the bottom-right in its own moat; no bow, so it reads as weather.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180
const SX = 7.4, SY = 7.4, FX = 16.4, FY = 16.2, FR = 5.6
const pt = (r, a, l = 0) => [FX + r * Math.cos(a) - l * Math.sin(a), FY + r * Math.sin(a) + l * Math.cos(a)]

export default function render() {
  const arms = []
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 - 90) * D
    const tip = pt(FR, a)
    arms.push(k.seg(FX, FY, tip[0], tip[1], 1.9))
    arms.push(k.tube([pt(FR * 0.84, a, 1.75), pt(FR * 0.52, a), pt(FR * 0.84, a, -1.75)], 1.5))
  }
  const flake = k.union(arms)
  const rays = []
  for (const deg of [0, 90, 135, 180, 225, 270, 315]) {
    const a = deg * D
    rays.push(k.seg(SX + 4.9 * Math.cos(a), SY + 4.9 * Math.sin(a), SX + 6.4 * Math.cos(a), SY + 6.4 * Math.sin(a), 1.7))
  }
  const sun = k.disc(SX, SY, 3.6)
  return paint([
    k.gold(k.moat(k.union(rays), flake, 0.8), { plate: 'K' }),
    k.gold(k.moat(sun, flake, 0.8), { plate: 'K' }),
    k.body(flake, { plate: 'A', ow: 0.5 }),
    k.pearl(FX, FY, 1.2, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
