// forge/hand/gothic/rotate-3d.mjs: rotate in 3D: an isometric cube of sapphire glass with a bright top, a mid left face
// and a dark right face (A), inside a gilt ring arrow turning round it.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const RAD = Math.PI / 180
const pt = (a, r = 8.6) => [+(12 + r * Math.cos(a * RAD)).toFixed(2), +(12 + r * Math.sin(a * RAD)).toFixed(2)]

export default function render() {
  const R = 4.9, h = R * Math.cos(30 * RAD)
  const c = [12, 12], top = [12, 12 - R], ur = [12 + h, 12 - R / 2], lr = [12 + h, 12 + R / 2], bot = [12, 12 + R], ll = [12 - h, 12 + R / 2], ul = [12 - h, 12 - R / 2]
  return paint([
    g.gilt(g.union(g.arc(12, 12, 8.6, -146, 172, 2.3), g.spear(...pt(-148), 122, 1.35))),
    g.glass(g.arc(12, 12, 8.6, -140, 168, 0.8), 'c1', { outline: 0.2, glint: false, glow: 0.3 }),
    g.glass(g.poly([top, ur, c, ul]), 'c2', { plate: 'A', outline: 0.4, glow: 0.55, glint: false }),
    g.glass(g.poly([ul, c, bot, ll]), 'c2', { plate: 'A', outline: 0.4, glow: 0.2, glint: false }),
    g.glass(g.poly([c, ur, lr, bot]), 'c2', { plate: 'A', outline: 0.4, deep: 0.35, glint: false }),
  ].flat(Infinity).filter(Boolean))
}
