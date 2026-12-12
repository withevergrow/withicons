// forge/hand/gothic/regex.mjs — the ".*" glyph as one tight pair: a large six-armed ruby glass asterisk in a stone frame
// with a gilt boss, and a big sapphire jewel dot beside it on the baseline (the moving part), one weight, one cluster.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const cx = 15, cy = 9.4, L = 6.4
const RAD = Math.PI / 180
const arm = a => g.seg(cx - L * Math.cos(a * RAD), cy - L * Math.sin(a * RAD), cx + L * Math.cos(a * RAD), cy + L * Math.sin(a * RAD), 3.4)

export default function render(icon) {
  return paint([
    ...g.pane(g.union(arm(90), arm(30), arm(-30)), 'c1', { frame: 1.1, tracery: 'none' }),
    g.gilt(g.circle(cx, cy, 2.1), { glint: false }),
    g.glass(g.circle(cx, cy, 1.1), 'c3', { outline: 0.25, glint: false }),
    g.gilt(g.circle(6, 17.6, 3), { plate: 'A', glint: false }),
    g.glass(g.circle(6, 17.6, 2.15), 'c2', { plate: 'A', outline: 0.25, glow: 0.3 }),
  ].flat(Infinity).filter(Boolean))
}
