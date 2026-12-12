// forge/hand/gothic/ungroup.mjs — two stone-framed glass panes pulled apart on the diagonal (sapphire top-left, ruby
// bottom-right as the moving part), each with gilt selection studs at its corners, so the pair reads as two objects
// released from a group (the generated one was a bordered square and a plain gold blob).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const sq = (x0, y0, x1, y1, role, plate) => [
  ...g.pane(g.rr(x0, y0, x1, y1, 1.6), role, { frame: 1.3, tracery: 'quarry', plate, glass: { medallion: false, s: 2.4 } }),
  g.studs([[x0, y0], [x1, y0], [x0, y1], [x1, y1]], 0.85, { plate }),
]

export default function render() {
  return paint([
    ...sq(3, 3, 11.4, 11.4, 'c2', 'K'),
    ...sq(12.6, 12.6, 21, 21, 'c1', 'A'),
  ].flat(Infinity).filter(Boolean))
}
