// forge/hand/gothic/pinata.mjs: a donkey pinata in side view hanging from a gilt cord, its body glazed in three
// stripes (gold, sapphire, ruby) with zigzag fringe leads between the tiers, stone ears, legs and a tufted tail.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'
import { enamel } from '../../styles/_gothic-render.mjs'
const out = (parts, icon) => paint(enamel(parts.flat(Infinity).filter(Boolean), icon))

const zig = (x0, x1, y, h = 0.9, n = 0.8) => { const p = []; for (let x = x0, k = 0; x <= x1 + 0.01; x += n, k++) p.push([+x.toFixed(2), y + (k % 2 ? h : -h) / 2]); return p }

export default function render(icon) {
  const body = g.union(g.rr(3.6, 10, 15.6, 16.6, 2), g.rr(12.4, 6.4, 16.4, 12, 1.2), g.rr(13.2, 5, 21.2, 9.6, 2))
  const band = (y0, y1) => g.inter(body, g.rect(0, y0, 24, y1))
  return out([
    g.gilt(g.seg(9, 2.4, 9, 10.6, 0.8), { thin: true, outline: 0.3, glint: false, plate: 'A' }),
    g.stone(g.union(g.rr(5, 15, 7.4, 21, 1), g.rr(12.2, 15, 14.6, 21, 1)), { ticks: [[[4, 19], [16, 19]]] }),
    g.stone(g.union(g.stroke([[4, 12.2], [2.4, 15.4]], 1), g.circle(2.3, 16.2, 1.1)), { thin: true }),
    g.stone(g.union(g.lancet(13.4, 2.2, 15.2, 6.4, 1), g.lancet(15.8, 2.4, 17.6, 6.4, 1)), { thin: true }),
    g.glass(band(0, 10), 'c1', { outline: 0.42, glint: false }),
    g.glass(band(10, 12.2), 'c3', { outline: 0.42, glint: false }),
    g.glass(band(12.2, 14.4), 'c2', { outline: 0.42, glint: false }),
    g.glass(band(14.4, 24), 'c1', { outline: 0.42, glint: false }),
    g.lead([zig(4, 15.2, 12.2), zig(4, 15.2, 14.4)], { w: 0.32, role: 'ink' }),
    g.recess(g.circle(17.6, 7, 0.6), { outline: 0 }),
    g.shine(g.dot(17.4, 6.8, 0.2), { op: 0.9 }),
  ], icon)
}
