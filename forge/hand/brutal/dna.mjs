// forge/hand/brutal/dna.mjs — a double helix: pink and blue strands with coloured rungs
import { T, draw } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    [[4.6, 'Y'], [19.4, 'Y'], [12, 'G']].map(([y, c]) => T(c, `M8 ${y}H16`, { t: 2.6, p: 0.8 })),
    T('B', 'M17.2 2.6C17.2 7.6 6.8 7.4 6.8 12C6.8 16.6 17.2 16.4 17.2 21.4', { t: 3.6 }),
    T('P', 'M6.8 2.6C6.8 7.6 17.2 7.4 17.2 12C17.2 16.6 6.8 16.4 6.8 21.4', { t: 3.6, cls: 'wm-a' }),
  ], { order: 'BPYG' })
}
