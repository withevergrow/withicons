// forge/hand/gothic/brain-circuit.mjs — a whole ruby glass brain (the brain icon's fill, shrunk to the left) in its stone
// frame with leaded folds, and three gilt circuit traces running off its right side to sapphire jewel nodes.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const BRAIN = 'M9.2 6.48 A2.55 2.55 0 0 0 4.53 6.9 A2.98 2.98 0 0 0 2 12 A2.98 2.98 0 0 0 4.1 17.1 A2.76 2.76 0 0 0 9.2 17.95 A2.76 2.76 0 0 0 14.3 17.1 A2.98 2.98 0 0 0 16.4 12 A2.98 2.98 0 0 0 13.88 6.9 A2.55 2.55 0 0 0 9.2 6.48 Z'

const NODES = [[19.3, 6.5], [20.4, 12], [19.3, 17.5]]

export default function render() {
  const traces = g.stroke([
    [[14.6, 8.6], [17.2, 8.6], [18.6, 7.2]],
    [[15.6, 12], [19.4, 12]],
    [[14.6, 15.4], [17.2, 15.4], [18.6, 16.8]],
  ], 1.1)
  const folds = g.union(
    g.seg(9.2, 6.7, 9.2, 17.7, 1),
    g.stroke('M4.95 7.41 C5.63 7.92 5.8 8.6 5.8 9.45', 1),
    g.stroke('M3.1 12 C4.1 12.17 4.95 12.68 5.38 14.04', 1),
    g.stroke('M13.45 7.41 C12.77 7.92 12.6 8.6 12.6 9.45', 1),
    g.stroke('M15.3 12 C14.3 12.17 13.45 12.68 13.03 14.04', 1),
  )
  const parts = [
    g.gilt(g.union(traces, ...NODES.map(([x, y]) => g.circle(x, y, 1.5))), { plate: 'A', thin: true, outline: 0.32, glint: false }),
    ...g.pane(g.path(BRAIN), 'c1', { frame: 1.3, tracery: 'none' }),
    g.stone(folds, { thin: true, outline: 0.3 }),
    g.glass(g.union(...NODES.map(([x, y]) => g.circle(x, y, 0.95))), 'c2', { plate: 'A', outline: 0.18, glow: 0.3, glint: false }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
