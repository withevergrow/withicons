// forge/hand/gothic/remote-control.mjs — a slim carved stone remote: a sunken d-pad with a gilt cross and ruby centre,
// two sapphire jewel buttons, a ruby emitter at the tip and two gilt signal arcs well inside the canvas.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const body = g.rr(7.75, 8, 16.25, 22, 2.6)
  const cross = g.union(g.seg(10, 13.4, 14, 13.4, 1.3), g.seg(12, 11.4, 12, 15.4, 1.3))
  const parts = [
    g.gilt(g.union(g.arc(12, 9.2, 3, 225, 315, 1.2), g.arc(12, 9.2, 5.6, 228, 312, 1.2)), { plate: 'S', thin: true, outline: 0.3, glint: false }),
    g.stone(body),
    g.glass(g.rr(10.4, 9.3, 13.6, 10.5, 0.6), 'c1', { outline: 0.25, glow: 0.4, glint: false }),
    g.recess(g.circle(12, 13.4, 2.85), { plate: 'A' }),
    g.gilt(cross, { plate: 'A', thin: true, outline: 0.3, glint: false }),
    ...g.bead(12, 13.4, 0.75, 'c1', { plate: 'A' }),
    ...g.bead(10.2, 18.2, 1.15, 'c2', { plate: 'A' }),
    ...g.bead(13.8, 18.2, 1.15, 'c2', { plate: 'A' }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
